var Vh=0,Zl=1,Gh=2;var Jl=1,Wh=2,zn=3,jn=0,je=1,He=2,ei=0,Fi=1,Ti=2,Kl=3,jl=4,Xh=5,gi=100,qh=101,Yh=102,$h=103,Zh=104,Jh=200,Kh=201,jh=202,Qh=203,Sa=204,Ea=205,tu=206,eu=207,nu=208,iu=209,su=210,ru=211,au=212,ou=213,lu=214,Za=0,Ja=1,Ka=2,Oi=3,ja=4,Qa=5,to=6,eo=7,no=0,cu=1,hu=2,ni=0,uu=1,fu=2,du=3,io=4,pu=5,mu=6,gu=7;var Ql=300,Wi=301,Xi=302,so=303,ro=304,Dr=306,xi=1e3,pi=1001,wa=1002,en=1003,xu=1004;var Ur=1005;var fn=1006,ao=1007;var kn=1008;var Ln=1009,tc=1010,ec=1011,Ds=1012,oo=1013,Ai=1014,Dn=1015,Us=1016,lo=1017,co=1018,Ns=1020,nc=35902,ic=35899,sc=1021,rc=1022,bn=1023,Ms=1026,Fs=1027,ho=1028,uo=1029,ac=1030,fo=1031;var po=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,mo=35840,go=35841,xo=35842,_o=35843,yo=36196,vo=37492,Mo=37496,bo=37808,So=37809,Eo=37810,wo=37811,To=37812,Ao=37813,Ro=37814,Co=37815,Io=37816,Po=37817,Lo=37818,Do=37819,Uo=37820,No=37821,Fo=36492,Oo=36494,Bo=36495,zo=36283,ko=36284,Ho=36285,Vo=36286;var hr=2300,Ta=2301,Ma=2302,kl=2400,Hl=2401,Vl=2402;var _u=3200,yu=3201;var Go=0,vu=1,ii="",Pe="srgb",Bi="srgb-linear",ur="linear",le="srgb";var Ni=7680;var Gl=519,Mu=512,bu=513,Su=514,oc=515,Eu=516,wu=517,Tu=518,Au=519,Aa=35044;var lc="300 es",An=2e3,fr=2001;var Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,Ra=180/Math.PI;function mi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function ad(n,t){return(n%t+t)%t}function ml(n,t,e){return(1-e)*n+e*t}function Bn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function he(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,c){let h=i[s+0],u=i[s+1],f=i[s+2],d=i[s+3],o=r[a+0],l=r[a+1],p=r[a+2],x=r[a+3];if(c===0){t[e+0]=h,t[e+1]=u,t[e+2]=f,t[e+3]=d;return}if(c===1){t[e+0]=o,t[e+1]=l,t[e+2]=p,t[e+3]=x;return}if(d!==x||h!==o||u!==l||f!==p){let g=1-c,m=h*o+u*l+f*p+d*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),E=Math.atan2(w,m*y);g=Math.sin(g*E)/w,c=Math.sin(c*E)/w}let v=c*y;if(h=h*g+o*v,u=u*g+l*v,f=f*g+p*v,d=d*g+x*v,g===1-c){let w=1/Math.sqrt(h*h+u*u+f*f+d*d);h*=w,u*=w,f*=w,d*=w}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let c=i[s],h=i[s+1],u=i[s+2],f=i[s+3],d=r[a],o=r[a+1],l=r[a+2],p=r[a+3];return t[e]=c*p+f*d+h*l-u*o,t[e+1]=h*p+f*o+u*d-c*l,t[e+2]=u*p+f*l+c*o-h*d,t[e+3]=f*p-c*d-h*o-u*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,c=Math.cos,h=Math.sin,u=c(i/2),f=c(s/2),d=c(r/2),o=h(i/2),l=h(s/2),p=h(r/2);switch(a){case"XYZ":this._x=o*f*d+u*l*p,this._y=u*l*d-o*f*p,this._z=u*f*p+o*l*d,this._w=u*f*d-o*l*p;break;case"YXZ":this._x=o*f*d+u*l*p,this._y=u*l*d-o*f*p,this._z=u*f*p-o*l*d,this._w=u*f*d+o*l*p;break;case"ZXY":this._x=o*f*d-u*l*p,this._y=u*l*d+o*f*p,this._z=u*f*p+o*l*d,this._w=u*f*d-o*l*p;break;case"ZYX":this._x=o*f*d-u*l*p,this._y=u*l*d+o*f*p,this._z=u*f*p-o*l*d,this._w=u*f*d+o*l*p;break;case"YZX":this._x=o*f*d+u*l*p,this._y=u*l*d+o*f*p,this._z=u*f*p-o*l*d,this._w=u*f*d-o*l*p;break;case"XZY":this._x=o*f*d-u*l*p,this._y=u*l*d-o*f*p,this._z=u*f*p+o*l*d,this._w=u*f*d+o*l*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],c=e[5],h=e[9],u=e[2],f=e[6],d=e[10],o=i+c+d;if(o>0){let l=.5/Math.sqrt(o+1);this._w=.25/l,this._x=(f-h)*l,this._y=(r-u)*l,this._z=(a-s)*l}else if(i>c&&i>d){let l=2*Math.sqrt(1+i-c-d);this._w=(f-h)/l,this._x=.25*l,this._y=(s+a)/l,this._z=(r+u)/l}else if(c>d){let l=2*Math.sqrt(1+c-i-d);this._w=(r-u)/l,this._x=(s+a)/l,this._y=.25*l,this._z=(h+f)/l}else{let l=2*Math.sqrt(1+d-i-c);this._w=(a-s)/l,this._x=(r+u)/l,this._y=(h+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,c=e._x,h=e._y,u=e._z,f=e._w;return this._x=i*f+a*c+s*u-r*h,this._y=s*f+a*h+r*c-i*u,this._z=r*f+a*u+i*h-s*c,this._w=a*f-i*c-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,c=a*t._w+i*t._x+s*t._y+r*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let h=1-c*c;if(h<=Number.EPSILON){let l=1-e;return this._w=l*a+e*this._w,this._x=l*i+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let u=Math.sqrt(h),f=Math.atan2(u,c),d=Math.sin((1-e)*f)/u,o=Math.sin(e*f)/u;return this._w=a*d+this._w*o,this._x=i*d+this._x*o,this._y=s*d+this._y*o,this._z=r*d+this._z*o,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ph.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,c=t.z,h=t.w,u=2*(a*s-c*i),f=2*(c*e-r*s),d=2*(r*i-a*e);return this.x=e+h*u+a*d-c*f,this.y=i+h*f+c*u-r*d,this.z=s+h*d+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,c=e.y,h=e.z;return this.x=s*h-r*c,this.y=r*a-i*h,this.z=i*c-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gl.copy(this).projectOnVector(t),this.sub(gl)}reflect(t){return this.sub(gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new U,ph=new nn,Vt=class n{constructor(t,e,i,s,r,a,c,h,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,c,h,u)}set(t,e,i,s,r,a,c,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=c,f[3]=e,f[4]=r,f[5]=h,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],c=i[3],h=i[6],u=i[1],f=i[4],d=i[7],o=i[2],l=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],w=s[2],E=s[5],T=s[8];return r[0]=a*x+c*y+h*w,r[3]=a*g+c*_+h*E,r[6]=a*m+c*v+h*T,r[1]=u*x+f*y+d*w,r[4]=u*g+f*_+d*E,r[7]=u*m+f*v+d*T,r[2]=o*x+l*y+p*w,r[5]=o*g+l*_+p*E,r[8]=o*m+l*v+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],c=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*c*u-i*r*f+i*c*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],c=t[5],h=t[6],u=t[7],f=t[8],d=f*a-c*u,o=c*h-f*r,l=u*r-a*h,p=e*d+i*o+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*u-f*i)*x,t[2]=(c*i-s*a)*x,t[3]=o*x,t[4]=(f*e-s*h)*x,t[5]=(s*r-c*e)*x,t[6]=l*x,t[7]=(i*h-u*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,c){let h=Math.cos(r),u=Math.sin(r);return this.set(i*h,i*u,-i*(h*a+u*c)+a+t,-s*u,s*h,-s*(-u*a+h*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(xl.makeScale(t,e)),this}rotate(t){return this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xl=new Vt;function cc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ru(){let n=bs("canvas");return n.style.display="block",n}var mh={};function Ss(n){n in mh||(mh[n]=!0,console.warn(n))}function Cu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gh=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let n={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bi]:{primaries:t,whitePoint:i,transfer:ur,toXYZ:gh,fromXYZ:xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:i,transfer:le,toXYZ:gh,fromXYZ:xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),n}var ne=od();function Kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ns,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ns===void 0&&(ns=bs("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ns}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Kn(e[i]/255)*255):e[i]=Kn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ld=0,Es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ca.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cd=0,yl=new U,Ye=class n extends Qn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=pi,s=pi,r=fn,a=kn,c=bn,h=Ln,u=n.DEFAULT_ANISOTROPY,f=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=mi(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Ql;Ye.DEFAULT_ANISOTROPY=1;var oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,u=h[0],f=h[4],d=h[8],o=h[1],l=h[5],p=h[9],x=h[2],g=h[6],m=h[10];if(Math.abs(f-o)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+o)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(u+l+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(u+1)/2,v=(l+1)/2,w=(m+1)/2,E=(f+o)/4,T=(d+x)/4,C=(p+g)/4;return _>v&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=T/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=C/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(o-f)*(o-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-x)/y,this.z=(o-f)/y,this.w=Math.acos((u+l+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Qn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Ye(s);this.textures=[];let a=i.count;for(let c=0;c<a;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ia{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},dr=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=r.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kr.copy(i.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),jr.subVectors(this.max,tr),is.subVectors(t.a,tr),ss.subVectors(t.b,tr),rs.subVectors(t.c,tr),li.subVectors(ss,is),ci.subVectors(rs,ss),Pi.subVectors(is,rs);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Pi.z,Pi.y,li.z,0,-li.x,ci.z,0,-ci.x,Pi.z,0,-Pi.x,-li.y,li.x,0,-ci.y,ci.x,0,-Pi.y,Pi.x,0];return!vl(e,is,ss,rs,jr)||(e=[1,0,0,0,1,0,0,0,1],!vl(e,is,ss,rs,jr))?!1:(Qr.crossVectors(li,ci),e=[Qr.x,Qr.y,Qr.z],vl(e,is,ss,rs,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new U,new U,new U,new U,new U,new U,new U,new U],En=new U,Kr=new sn,is=new U,ss=new U,rs=new U,li=new U,ci=new U,Pi=new U,tr=new U,jr=new U,Qr=new U,Li=new U;function vl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Li.fromArray(n,r);let c=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),h=t.dot(Li),u=e.dot(Li),f=i.dot(Li);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>c)return!1}return!0}var hd=new sn,er=new U,Ml=new U,Rn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Ml)),this.expandByPoint(er.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qn=new U,bl=new U,ta=new U,hi=new U,Sl=new U,ea=new U,El=new U,ws=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bl.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ta),c=hi.dot(this.direction),h=-hi.dot(ta),u=hi.lengthSq(),f=Math.abs(1-a*a),d,o,l,p;if(f>0)if(d=a*h-c,o=a*c-h,p=r*f,d>=0)if(o>=-p)if(o<=p){let x=1/f;d*=x,o*=x,l=d*(d+a*o+2*c)+o*(a*d+o+2*h)+u}else o=r,d=Math.max(0,-(a*o+c)),l=-d*d+o*(o+2*h)+u;else o=-r,d=Math.max(0,-(a*o+c)),l=-d*d+o*(o+2*h)+u;else o<=-p?(d=Math.max(0,-(-a*r+c)),o=d>0?-r:Math.min(Math.max(-r,-h),r),l=-d*d+o*(o+2*h)+u):o<=p?(d=0,o=Math.min(Math.max(-r,-h),r),l=o*(o+2*h)+u):(d=Math.max(0,-(a*r+c)),o=d>0?r:Math.min(Math.max(-r,-h),r),l=-d*d+o*(o+2*h)+u);else o=a>0?-r:r,d=Math.max(0,-(a*o+c)),l=-d*d+o*(o+2*h)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bl).addScaledVector(ta,o),l}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=i-a,h=i+a;return h<0?null:c<0?this.at(h,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,c,h,u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,o=this.origin;return u>=0?(i=(t.min.x-o.x)*u,s=(t.max.x-o.x)*u):(i=(t.max.x-o.x)*u,s=(t.min.x-o.x)*u),f>=0?(r=(t.min.y-o.y)*f,a=(t.max.y-o.y)*f):(r=(t.max.y-o.y)*f,a=(t.min.y-o.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(c=(t.min.z-o.z)*d,h=(t.max.z-o.z)*d):(c=(t.max.z-o.z)*d,h=(t.min.z-o.z)*d),i>h||c>s)||((c>i||i!==i)&&(i=c),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){Sl.subVectors(e,t),ea.subVectors(i,t),El.crossVectors(Sl,ea);let a=this.direction.dot(El),c;if(a>0){if(s)return null;c=1}else if(a<0)c=-1,a=-a;else return null;hi.subVectors(this.origin,t);let h=c*this.direction.dot(ea.crossVectors(hi,ea));if(h<0)return null;let u=c*this.direction.dot(Sl.cross(hi));if(u<0||h+u>a)return null;let f=-c*hi.dot(El);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class n{constructor(t,e,i,s,r,a,c,h,u,f,d,o,l,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,c,h,u,f,d,o,l,p,x,g)}set(t,e,i,s,r,a,c,h,u,f,d,o,l,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=c,m[13]=h,m[2]=u,m[6]=f,m[10]=d,m[14]=o,m[3]=l,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let o=a*f,l=a*d,p=c*f,x=c*d;e[0]=h*f,e[4]=-h*d,e[8]=u,e[1]=l+p*u,e[5]=o-x*u,e[9]=-c*h,e[2]=x-o*u,e[6]=p+l*u,e[10]=a*h}else if(t.order==="YXZ"){let o=h*f,l=h*d,p=u*f,x=u*d;e[0]=o+x*c,e[4]=p*c-l,e[8]=a*u,e[1]=a*d,e[5]=a*f,e[9]=-c,e[2]=l*c-p,e[6]=x+o*c,e[10]=a*h}else if(t.order==="ZXY"){let o=h*f,l=h*d,p=u*f,x=u*d;e[0]=o-x*c,e[4]=-a*d,e[8]=p+l*c,e[1]=l+p*c,e[5]=a*f,e[9]=x-o*c,e[2]=-a*u,e[6]=c,e[10]=a*h}else if(t.order==="ZYX"){let o=a*f,l=a*d,p=c*f,x=c*d;e[0]=h*f,e[4]=p*u-l,e[8]=o*u+x,e[1]=h*d,e[5]=x*u+o,e[9]=l*u-p,e[2]=-u,e[6]=c*h,e[10]=a*h}else if(t.order==="YZX"){let o=a*h,l=a*u,p=c*h,x=c*u;e[0]=h*f,e[4]=x-o*d,e[8]=p*d+l,e[1]=d,e[5]=a*f,e[9]=-c*f,e[2]=-u*f,e[6]=l*d+p,e[10]=o-x*d}else if(t.order==="XZY"){let o=a*h,l=a*u,p=c*h,x=c*u;e[0]=h*f,e[4]=-d,e[8]=u*f,e[1]=o*d+x,e[5]=a*f,e[9]=l*d-p,e[2]=p*d-l,e[6]=c*f,e[10]=x*d+o}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,fd)}lookAt(t,e,i){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ui.crossVectors(i,hn),ui.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ui.crossVectors(i,hn)),ui.normalize(),na.crossVectors(hn,ui),s[0]=ui.x,s[4]=na.x,s[8]=hn.x,s[1]=ui.y,s[5]=na.y,s[9]=hn.y,s[2]=ui.z,s[6]=na.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],c=i[4],h=i[8],u=i[12],f=i[1],d=i[5],o=i[9],l=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],_=i[7],v=i[11],w=i[15],E=s[0],T=s[4],C=s[8],M=s[12],b=s[1],R=s[5],D=s[9],O=s[13],V=s[2],X=s[6],L=s[10],q=s[14],k=s[3],Y=s[7],j=s[11],yt=s[15];return r[0]=a*E+c*b+h*V+u*k,r[4]=a*T+c*R+h*X+u*Y,r[8]=a*C+c*D+h*L+u*j,r[12]=a*M+c*O+h*q+u*yt,r[1]=f*E+d*b+o*V+l*k,r[5]=f*T+d*R+o*X+l*Y,r[9]=f*C+d*D+o*L+l*j,r[13]=f*M+d*O+o*q+l*yt,r[2]=p*E+x*b+g*V+m*k,r[6]=p*T+x*R+g*X+m*Y,r[10]=p*C+x*D+g*L+m*j,r[14]=p*M+x*O+g*q+m*yt,r[3]=y*E+_*b+v*V+w*k,r[7]=y*T+_*R+v*X+w*Y,r[11]=y*C+_*D+v*L+w*j,r[15]=y*M+_*O+v*q+w*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],c=t[5],h=t[9],u=t[13],f=t[2],d=t[6],o=t[10],l=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*h*d-s*u*d-r*c*o+i*u*o+s*c*l-i*h*l)+x*(+e*h*l-e*u*o+r*a*o-s*a*l+s*u*f-r*h*f)+g*(+e*u*d-e*c*l-r*a*d+i*a*l+r*c*f-i*u*f)+m*(-s*c*f-e*h*d+e*c*o+s*a*d-i*a*o+i*h*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],c=t[5],h=t[6],u=t[7],f=t[8],d=t[9],o=t[10],l=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=d*g*u-x*o*u+x*h*l-c*g*l-d*h*m+c*o*m,_=p*o*u-f*g*u-p*h*l+a*g*l+f*h*m-a*o*m,v=f*x*u-p*d*u+p*c*l-a*x*l-f*c*m+a*d*m,w=p*d*h-f*x*h-p*c*o+a*x*o+f*c*g-a*d*g,E=e*y+i*_+s*v+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(x*o*r-d*g*r-x*s*l+i*g*l+d*s*m-i*o*m)*T,t[2]=(c*g*r-x*h*r+x*s*u-i*g*u-c*s*m+i*h*m)*T,t[3]=(d*h*r-c*o*r-d*s*u+i*o*u+c*s*l-i*h*l)*T,t[4]=_*T,t[5]=(f*g*r-p*o*r+p*s*l-e*g*l-f*s*m+e*o*m)*T,t[6]=(p*h*r-a*g*r-p*s*u+e*g*u+a*s*m-e*h*m)*T,t[7]=(a*o*r-f*h*r+f*s*u-e*o*u-a*s*l+e*h*l)*T,t[8]=v*T,t[9]=(p*d*r-f*x*r-p*i*l+e*x*l+f*i*m-e*d*m)*T,t[10]=(a*x*r-p*c*r+p*i*u-e*x*u-a*i*m+e*c*m)*T,t[11]=(f*c*r-a*d*r-f*i*u+e*d*u+a*i*l-e*c*l)*T,t[12]=w*T,t[13]=(f*x*s-p*d*s+p*i*o-e*x*o-f*i*g+e*d*g)*T,t[14]=(p*c*s-a*x*s-p*i*h+e*x*h+a*i*g-e*c*g)*T,t[15]=(a*d*s-f*c*s+f*i*h-e*d*h-a*i*o+e*c*o)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,c=t.y,h=t.z,u=r*a,f=r*c;return this.set(u*a+i,u*c-s*h,u*h+s*c,0,u*c+s*h,f*c+i,f*h-s*a,0,u*h-s*c,f*h+s*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,c=e._z,h=e._w,u=r+r,f=a+a,d=c+c,o=r*u,l=r*f,p=r*d,x=a*f,g=a*d,m=c*d,y=h*u,_=h*f,v=h*d,w=i.x,E=i.y,T=i.z;return s[0]=(1-(x+m))*w,s[1]=(l+v)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(l-v)*E,s[5]=(1-(o+m))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(p+_)*T,s[9]=(g-y)*T,s[10]=(1-(o+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),c=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let u=1/r,f=1/a,d=1/c;return wn.elements[0]*=u,wn.elements[1]*=u,wn.elements[2]*=u,wn.elements[4]*=f,wn.elements[5]*=f,wn.elements[6]*=f,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,e.setFromRotationMatrix(wn),i.x=r,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,a,c=An,h=!1){let u=this.elements,f=2*r/(e-t),d=2*r/(i-s),o=(e+t)/(e-t),l=(i+s)/(i-s),p,x;if(h)p=r/(a-r),x=a*r/(a-r);else if(c===An)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(c===fr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=f,u[4]=0,u[8]=o,u[12]=0,u[1]=0,u[5]=d,u[9]=l,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,r,a,c=An,h=!1){let u=this.elements,f=2/(e-t),d=2/(i-s),o=-(e+t)/(e-t),l=-(i+s)/(i-s),p,x;if(h)p=1/(a-r),x=a/(a-r);else if(c===An)p=-2/(a-r),x=-(a+r)/(a-r);else if(c===fr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=f,u[4]=0,u[8]=0,u[12]=o,u[1]=0,u[5]=d,u[9]=0,u[13]=l,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},as=new U,wn=new ie,ud=new U(0,0,0),fd=new U(1,1,1),ui=new U,na=new U,hn=new U,_h=new ie,yh=new nn,ke=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],c=s[8],h=s[1],u=s[5],f=s[9],d=s[2],o=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,u),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,l),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(o,l),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,l));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-f,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _h.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_h,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yh.setFromEuler(this),this.setFromQuaternion(yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ke.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dd=0,vh=new U,os=new nn,Yn=new ie,ia=new U,nr=new U,pd=new U,md=new nn,Mh=new U(1,0,0),bh=new U(0,1,0),Sh=new U(0,0,1),Eh={type:"added"},gd={type:"removed"},ls={type:"childadded",child:null},wl={type:"childremoved",child:null},ze=class n extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new ke,i=new nn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Vt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Mh,t)}rotateY(t){return this.rotateOnAxis(bh,t)}rotateZ(t){return this.rotateOnAxis(Sh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mh,t)}translateY(t){return this.translateOnAxis(bh,t)}translateZ(t){return this.translateOnAxis(Sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ia.copy(t):ia.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(nr,ia,this.up):Yn.lookAt(ia,nr,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Yn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eh),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eh),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let d=h[u];r(t.shapes,d)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(r(t.materials,this.material[h]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(r(t.animations,h))}}if(e){let c=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),d=a(t.shapes),o=a(t.skeletons),l=a(t.animations),p=a(t.nodes);c.length>0&&(i.geometries=c),h.length>0&&(i.materials=h),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),o.length>0&&(i.skeletons=o),l.length>0&&(i.animations=l),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(c){let h=[];for(let u in c){let f=c[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ze.DEFAULT_UP=new U(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new U,$n=new U,Tl=new U,Zn=new U,cs=new U,hs=new U,wh=new U,Al=new U,Rl=new U,Cl=new U,Il=new oe,Pl=new oe,Ll=new oe,Jn=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Tn.subVectors(s,e),$n.subVectors(i,e),Tl.subVectors(t,e);let a=Tn.dot(Tn),c=Tn.dot($n),h=Tn.dot(Tl),u=$n.dot($n),f=$n.dot(Tl),d=a*u-c*c;if(d===0)return r.set(0,0,0),null;let o=1/d,l=(u*h-c*f)*o,p=(a*f-c*h)*o;return r.set(1-l-p,p,l)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,s,r,a,c,h){return this.getBarycoord(t,e,i,s,Zn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Zn.x),h.addScaledVector(a,Zn.y),h.addScaledVector(c,Zn.z),h)}static getInterpolatedAttribute(t,e,i,s,r,a){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,i),Ll.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(t,e,i,s){return Tn.subVectors(i,e),$n.subVectors(t,e),Tn.cross($n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,c;cs.subVectors(s,i),hs.subVectors(r,i),Al.subVectors(t,i);let h=cs.dot(Al),u=hs.dot(Al);if(h<=0&&u<=0)return e.copy(i);Rl.subVectors(t,s);let f=cs.dot(Rl),d=hs.dot(Rl);if(f>=0&&d<=f)return e.copy(s);let o=h*d-f*u;if(o<=0&&h>=0&&f<=0)return a=h/(h-f),e.copy(i).addScaledVector(cs,a);Cl.subVectors(t,r);let l=cs.dot(Cl),p=hs.dot(Cl);if(p>=0&&l<=p)return e.copy(r);let x=l*u-h*p;if(x<=0&&u>=0&&p<=0)return c=u/(u-p),e.copy(i).addScaledVector(hs,c);let g=f*p-l*d;if(g<=0&&d-f>=0&&l-p>=0)return wh.subVectors(r,s),c=(d-f)/(d-f+(l-p)),e.copy(s).addScaledVector(wh,c);let m=1/(g+x+o);return a=x*m,c=o*m,e.copy(i).addScaledVector(cs,a).addScaledVector(hs,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Dl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=ad(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Dl(a,r,t+1/3),this.g=Dl(a,r,t),this.b=Dl(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let i=Iu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ne.workingToColorSpace(qe.copy(this),t),Math.round(jt(qe.r*255,0,255))*65536+Math.round(jt(qe.g*255,0,255))*256+Math.round(jt(qe.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,a=Math.max(i,s,r),c=Math.min(i,s,r),h,u,f=(c+a)/2;if(c===a)h=0,u=0;else{let d=a-c;switch(u=f<=.5?d/(a+c):d/(2-a-c),a){case i:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-i)/d+2;break;case r:h=(i-s)/d+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Pe){ne.workingToColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(sa);let i=ml(fi.h,sa.h,e),s=ml(fi.s,sa.s,e),r=ml(fi.l,sa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Ut;Ut.NAMES=Iu;var xd=0,Cn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Fi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=Ea,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(i.blending=this.blending),this.side!==jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ea&&(i.blendDst=this.blendDst),this.blendEquation!==gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let c in r){let h=r[c];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_i=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=no,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new U,ra=new zt,_d=0,Ee=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_d++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Aa,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Aa&&(t.usage=this.usage),t}};var pr=class extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mr=class extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},yd=0,yn=new ie,Ul=new ze,us=new U,un=new sn,ir=new sn,Be=new U,Re=class n extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cc(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,i){return yn.makeTranslation(t,e,i),this.applyMatrix4(yn),this}scale(t,e,i){return yn.makeScale(t,e,i),this.applyMatrix4(yn),this}lookAt(t){return Ul.lookAt(t),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let c=e[r];ir.setFromBufferAttribute(c),this.morphTargetsRelative?(Be.addVectors(un.min,ir.min),un.expandByPoint(Be),Be.addVectors(un.max,ir.max),un.expandByPoint(Be)):(un.expandByPoint(ir.min),un.expandByPoint(ir.max))}un.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let c=e[r],h=this.morphTargetsRelative;for(let u=0,f=c.count;u<f;u++)Be.fromBufferAttribute(c,u),h&&(us.fromBufferAttribute(t,u),Be.add(us)),s=Math.max(s,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),c=[],h=[];for(let C=0;C<i.count;C++)c[C]=new U,h[C]=new U;let u=new U,f=new U,d=new U,o=new zt,l=new zt,p=new zt,x=new U,g=new U;function m(C,M,b){u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,M),d.fromBufferAttribute(i,b),o.fromBufferAttribute(r,C),l.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),f.sub(u),d.sub(u),l.sub(o),p.sub(o);let R=1/(l.x*p.y-p.x*l.y);isFinite(R)&&(x.copy(f).multiplyScalar(p.y).addScaledVector(d,-l.y).multiplyScalar(R),g.copy(d).multiplyScalar(l.x).addScaledVector(f,-p.x).multiplyScalar(R),c[C].add(x),c[M].add(x),c[b].add(x),h[C].add(g),h[M].add(g),h[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,M=y.length;C<M;++C){let b=y[C],R=b.start,D=b.count;for(let O=R,V=R+D;O<V;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new U,v=new U,w=new U,E=new U;function T(C){w.fromBufferAttribute(s,C),E.copy(w);let M=c[C];_.copy(M),_.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(E,M);let R=v.dot(h[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,R)}for(let C=0,M=y.length;C<M;++C){let b=y[C],R=b.start,D=b.count;for(let O=R,V=R+D;O<V;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let o=0,l=i.count;o<l;o++)i.setXYZ(o,0,0,0);let s=new U,r=new U,a=new U,c=new U,h=new U,u=new U,f=new U,d=new U;if(t)for(let o=0,l=t.count;o<l;o+=3){let p=t.getX(o+0),x=t.getX(o+1),g=t.getX(o+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),c.fromBufferAttribute(i,p),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),c.add(f),h.add(f),u.add(f),i.setXYZ(p,c.x,c.y,c.z),i.setXYZ(x,h.x,h.y,h.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let o=0,l=e.count;o<l;o+=3)s.fromBufferAttribute(e,o+0),r.fromBufferAttribute(e,o+1),a.fromBufferAttribute(e,o+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(o+0,f.x,f.y,f.z),i.setXYZ(o+1,f.x,f.y,f.z),i.setXYZ(o+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(c,h){let u=c.array,f=c.itemSize,d=c.normalized,o=new u.constructor(h.length*f),l=0,p=0;for(let x=0,g=h.length;x<g;x++){c.isInterleavedBufferAttribute?l=h[x]*c.data.stride+c.offset:l=h[x]*f;for(let m=0;m<f;m++)o[p++]=u[l++]}return new Ee(o,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let c in s){let h=s[c],u=t(h,i);e.setAttribute(c,u)}let r=this.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++){let o=u[f],l=t(o,i);h.push(l)}e.morphAttributes[c]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let u=i[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let d=0,o=u.length;d<o;d++){let l=u[d];f.push(l.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],d=r[u];for(let o=0,l=d.length;o<l;o++)f.push(d[o].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Th=new ie,Di=new ws,aa=new Rn,Ah=new U,oa=new U,la=new U,ca=new U,Nl=new U,ha=new U,Rh=new U,ua=new U,ue=class extends ze{constructor(t=new Re,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){ha.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=c[h],d=r[h];f!==0&&(Nl.fromBufferAttribute(d,t),a?ha.addScaledVector(Nl,f):ha.addScaledVector(Nl.sub(e),f))}e.add(ha)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(aa.containsPoint(Di.origin)===!1&&(Di.intersectSphere(aa,Ah)===null||Di.origin.distanceToSquared(Ah)>(t.far-t.near)**2))&&(Th.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Th),!(i.boundingBox!==null&&Di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,c=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,o=r.groups,l=r.drawRange;if(c!==null)if(Array.isArray(a))for(let p=0,x=o.length;p<x;p++){let g=o[p],m=a[g.materialIndex],y=Math.max(g.start,l.start),_=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let v=y,w=_;v<w;v+=3){let E=c.getX(v),T=c.getX(v+1),C=c.getX(v+2);s=fa(this,m,t,i,u,f,d,E,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let y=c.getX(g),_=c.getX(g+1),v=c.getX(g+2);s=fa(this,a,t,i,u,f,d,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let p=0,x=o.length;p<x;p++){let g=o[p],m=a[g.materialIndex],y=Math.max(g.start,l.start),_=Math.min(h.count,Math.min(g.start+g.count,l.start+l.count));for(let v=y,w=_;v<w;v+=3){let E=v,T=v+1,C=v+2;s=fa(this,m,t,i,u,f,d,E,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(h.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=fa(this,a,t,i,u,f,d,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function vd(n,t,e,i,s,r,a,c){let h;if(t.side===je?h=i.intersectTriangle(a,r,s,!0,c):h=i.intersectTriangle(s,r,a,t.side===jn,c),h===null)return null;ua.copy(c),ua.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(ua);return u<e.near||u>e.far?null:{distance:u,point:ua.clone(),object:n}}function fa(n,t,e,i,s,r,a,c,h,u){n.getVertexPosition(c,oa),n.getVertexPosition(h,la),n.getVertexPosition(u,ca);let f=vd(n,t,e,i,oa,la,ca,Rh);if(f){let d=new U;Jn.getBarycoord(Rh,oa,la,ca,d),s&&(f.uv=Jn.getInterpolatedAttribute(s,c,h,u,d,new zt)),r&&(f.uv1=Jn.getInterpolatedAttribute(r,c,h,u,d,new zt)),a&&(f.normal=Jn.getInterpolatedAttribute(a,c,h,u,d,new U),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let o={a:c,b:h,c:u,normal:new U,materialIndex:0};Jn.getNormal(oa,la,ca,o.normal),f.face=o,f.barycoord=d}return f}var In=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],d=[],o=0,l=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function p(x,g,m,y,_,v,w,E,T,C,M){let b=v/T,R=w/C,D=v/2,O=w/2,V=E/2,X=T+1,L=C+1,q=0,k=0,Y=new U;for(let j=0;j<L;j++){let yt=j*R-O;for(let Pt=0;Pt<X;Pt++){let wt=Pt*b-D;Y[x]=wt*y,Y[g]=yt*_,Y[m]=V,u.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[m]=E>0?1:-1,f.push(Y.x,Y.y,Y.z),d.push(Pt/T),d.push(1-j/C),q+=1}}for(let j=0;j<C;j++)for(let yt=0;yt<T;yt++){let Pt=o+yt+X*j,wt=o+yt+X*(j+1),Qt=o+(yt+1)+X*(j+1),ee=o+(yt+1)+X*j;h.push(Pt,wt,ee),h.push(wt,Qt,ee),k+=6}c.addGroup(l,k,M),l+=k,o+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $e(n){let t={};for(let e=0;e<n.length;e++){let i=qi(n[e]);for(let s in i)t[s]=i[s]}return t}function Md(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Pu={clone:qi,merge:$e},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},gr=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new U,Ch=new zt,Ih=new zt,Le=class extends gr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ih),e.subVectors(Ih,Ch)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*i/u,s*=a.width/h,i*=a.height/u}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fs=-90,ds=1,La=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(fs,ds,t,e);s.layers=this.layers,this.add(s);let r=new Le(fs,ds,t,e);r.layers=this.layers,this.add(r);let a=new Le(fs,ds,t,e);a.layers=this.layers,this.add(a);let c=new Le(fs,ds,t,e);c.layers=this.layers,this.add(c);let h=new Le(fs,ds,t,e);h.layers=this.layers,this.add(h);let u=new Le(fs,ds,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,c,h]=e;for(let u of e)this.remove(u);if(t===An)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,h,u,f]=this.children,d=t.getRenderTarget(),o=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,c),t.setRenderTarget(i,3,s),t.render(e,h),t.setRenderTarget(i,4,s),t.render(e,u),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(d,o,l),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},xr=class extends Ye{constructor(t=[],e=Wi,i,s,r,a,c,h,u,f){super(t,e,i,s,r,a,c,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Da=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:ei});r.uniforms.tEquirect.value=e;let a=new ue(s,r),c=e.minFilter;return e.minFilter===kn&&(e.minFilter=fn),new La(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},De=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(u,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],o=f.position.distanceTo(d.position),l=.02,p=.005;u.inputState.pinching&&o>l+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&o<=l-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return c!==null&&(c.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_r=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var yi=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Aa,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new U,yr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Bn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vi=class extends Cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ps,sr=new U,ms=new U,gs=new U,xs=new zt,rr=new zt,Lu=new ie,da=new U,ar=new U,pa=new U,Ph=new zt,Fl=new zt,Lh=new zt,zi=class extends ze{constructor(t=new vi){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ua(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new yr(i,3,0,!1)),ps.setAttribute("uv",new yr(i,2,3,!1))}this.geometry=ps,this.material=t,this.center=new zt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Lu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ma(da.set(-.5,-.5,0),gs,a,ms,s,r),ma(ar.set(.5,-.5,0),gs,a,ms,s,r),ma(pa.set(.5,.5,0),gs,a,ms,s,r),Ph.set(0,0),Fl.set(1,0),Lh.set(1,1);let c=t.ray.intersectTriangle(da,ar,pa,!1,sr);if(c===null&&(ma(ar.set(-.5,.5,0),gs,a,ms,s,r),Fl.set(0,1),c=t.ray.intersectTriangle(da,pa,ar,!1,sr),c===null))return;let h=t.ray.origin.distanceTo(sr);h<t.near||h>t.far||e.push({distance:h,point:sr.clone(),uv:Jn.getInterpolation(sr,da,ar,pa,Ph,Fl,Lh,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ma(n,t,e,i,s,r){xs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(rr.x=r*xs.x-s*xs.y,rr.y=s*xs.x+r*xs.y):rr.copy(xs),n.copy(t),n.x+=rr.x,n.y+=rr.y,n.applyMatrix4(Lu)}var Rs=class extends Ye{constructor(t=null,e=1,i=1,s,r,a,c,h,u=en,f=en,d,o){super(null,a,c,h,u,f,s,r,d,o),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Ee{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new ie,Dh=new ie,ga=[],Uh=new sn,wd=new ie,or=new ue,lr=new Rn,Mr=class extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),Uh.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Uh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),lr.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(i),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Dh.multiplyMatrices(i,_s),or.matrixWorld=Dh,or.raycast(t,ga);for(let a=0,c=ga.length;a<c;a++){let h=ga[a];h.instanceId=r,h.object=this,e.push(h)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,ho,Dn));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let c=this.geometry.morphTargetsRelative?1:1-a,h=s*t;r[h]=c,r.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ol=new U,Td=new U,Ad=new Vt,On=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ol.subVectors(i,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ol),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ad.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Rn,Rd=new zt(.5,.5),xa=new U,Cs=class{constructor(t=new On,e=new On,i=new On,s=new On,r=new On,a=new On){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=An,i=!1){let s=this.planes,r=t.elements,a=r[0],c=r[1],h=r[2],u=r[3],f=r[4],d=r[5],o=r[6],l=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],w=r[15];if(s[0].setComponents(u-a,l-f,m-p,w-y).normalize(),s[1].setComponents(u+a,l+f,m+p,w+y).normalize(),s[2].setComponents(u+c,l+d,m+x,w+_).normalize(),s[3].setComponents(u-c,l-d,m-x,w-_).normalize(),i)s[4].setComponents(h,o,g,v).normalize(),s[5].setComponents(u-h,l-o,m-g,w-v).normalize();else if(s[4].setComponents(u-h,l-o,m-g,w-v).normalize(),e===An)s[5].setComponents(u+h,l+o,m+g,w+v).normalize();else if(e===fr)s[5].setComponents(h,o,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);let e=Rd.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Is=class extends Cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nh=new ie,Wl=new ws,_a=new Rn,ya=new U,br=class extends ze{constructor(t=new Re,e=new Is){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Nh.copy(s).invert(),Wl.copy(t.ray).applyMatrix4(Nh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=i.index,d=i.attributes.position;if(u!==null){let o=Math.max(0,a.start),l=Math.min(u.count,a.start+a.count);for(let p=o,x=l;p<x;p++){let g=u.getX(p);ya.fromBufferAttribute(d,g),Fh(ya,g,h,s,t,e,this)}}else{let o=Math.max(0,a.start),l=Math.min(d.count,a.start+a.count);for(let p=o,x=l;p<x;p++)ya.fromBufferAttribute(d,p),Fh(ya,p,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Fh(n,t,e,i,s,r,a){let c=Wl.distanceSqToPoint(n);if(c<e){let h=new U;Wl.closestPointToPoint(n,h),h.applyMatrix4(i);let u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(c),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ti=class extends Ye{constructor(t,e,i,s,r,a,c,h,u){super(t,e,i,s,r,a,c,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sr=class extends Ye{constructor(t,e,i=Ai,s,r,a,c=en,h=en,u,f=Ms,d=1){if(f!==Ms&&f!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:t,height:e,depth:d};super(o,s,r,a,c,h,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Er=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Mi=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],o=[],l=[],p=0,x=[],g=i/2,m=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2));function y(){let v=new U,w=new U,E=0,T=(e-t)/i;for(let C=0;C<=r;C++){let M=[],b=C/r,R=b*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,V=O*h+c,X=Math.sin(V),L=Math.cos(V);w.x=R*X,w.y=-b*i+g,w.z=R*L,d.push(w.x,w.y,w.z),v.set(X,T,L).normalize(),o.push(v.x,v.y,v.z),l.push(O,1-b),M.push(p++)}x.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let b=x[M][C],R=x[M+1][C],D=x[M+1][C+1],O=x[M][C+1];(t>0||M!==0)&&(f.push(b,R,O),E+=3),(e>0||M!==r-1)&&(f.push(R,D,O),E+=3)}u.addGroup(m,E,0),m+=E}function _(v){let w=p,E=new zt,T=new U,C=0,M=v===!0?t:e,b=v===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*b,0),o.push(0,b,0),l.push(.5,.5),p++;let R=p;for(let D=0;D<=s;D++){let V=D/s*h+c,X=Math.cos(V),L=Math.sin(V);T.x=M*L,T.y=g*b,T.z=M*X,d.push(T.x,T.y,T.z),o.push(0,b,0),E.x=X*.5+.5,E.y=L*.5*b+.5,l.push(E.x,E.y),p++}for(let D=0;D<s;D++){let O=w+D,V=R+D;v===!0?f.push(V,V+1,O):f.push(V+1,V,O),C+=3}u.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Na=class n extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];c(s),u(i),f(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(y){let _=new U,v=new U,w=new U;for(let E=0;E<e.length;E+=3)l(e[E+0],_),l(e[E+1],v),l(e[E+2],w),h(_,v,w,y)}function h(y,_,v,w){let E=w+1,T=[];for(let C=0;C<=E;C++){T[C]=[];let M=y.clone().lerp(v,C/E),b=_.clone().lerp(v,C/E),R=E-C;for(let D=0;D<=R;D++)D===0&&C===E?T[C][D]=M:T[C][D]=M.clone().lerp(b,D/R)}for(let C=0;C<E;C++)for(let M=0;M<2*(E-C)-1;M++){let b=Math.floor(M/2);M%2===0?(o(T[C][b+1]),o(T[C+1][b]),o(T[C][b])):(o(T[C][b+1]),o(T[C+1][b+1]),o(T[C+1][b]))}}function u(y){let _=new U;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function f(){let y=new U;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(v,1-w)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],w=a[y+4],E=Math.max(_,v,w),T=Math.min(_,v,w);E>.9&&T<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function o(y){r.push(y.x,y.y,y.z)}function l(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new U,_=new U,v=new U,w=new U,E=new zt,T=new zt,C=new zt;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),E.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),w.copy(y).add(_).add(v).divideScalar(3);let R=g(w);x(E,b+0,y,R),x(T,b+2,_,R),x(C,b+4,v,R)}}function x(y,_,v,w){w<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ki=class n extends Na{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Hi=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,c=Math.floor(i),h=Math.floor(s),u=c+1,f=h+1,d=t/c,o=e/h,l=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let y=m*o-a;for(let _=0;_<u;_++){let v=_*d-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/c),g.push(1-m/h)}}for(let m=0;m<h;m++)for(let y=0;y<c;y++){let _=y+u*m,v=y+u*(m+1),w=y+1+u*(m+1),E=y+1+u*m;l.push(_,v,E),l.push(v,w,E)}this.setIndex(l),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var wr=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(a+c,Math.PI),u=0,f=[],d=new U,o=new U,l=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],_=m/i,v=0;m===0&&a===0?v=.5/e:m===i&&h===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let E=w/e;d.x=-t*Math.cos(s+E*r)*Math.sin(a+_*c),d.y=t*Math.cos(a+_*c),d.z=t*Math.sin(s+E*r)*Math.sin(a+_*c),p.push(d.x,d.y,d.z),o.copy(d).normalize(),x.push(o.x,o.y,o.z),g.push(E+v,1-_),y.push(u++)}f.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let _=f[m][y+1],v=f[m][y],w=f[m+1][y],E=f[m+1][y+1];(m!==0||a>0)&&l.push(_,v,E),(m!==i-1||h<Math.PI)&&l.push(v,w,E)}this.setIndex(l),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tr=class n extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new U,d=new U,o=new U;for(let l=0;l<=i;l++)for(let p=0;p<=s;p++){let x=p/s*r,g=l/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),o.subVectors(d,f).normalize(),h.push(o.x,o.y,o.z),u.push(p/s),u.push(l/i)}for(let l=1;l<=i;l++)for(let p=1;p<=s;p++){let x=(s+1)*l+p-1,g=(s+1)*(l-1)+p-1,m=(s+1)*(l-1)+p,y=(s+1)*l+p;a.push(x,g,y),a.push(g,m,y)}this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ar=class extends Cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Mn=class extends Cn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=no,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fa=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function va(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Cd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(i=2,r=c);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let c=i+a>>>1;t<e[c]?a=c:i=c+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends Vi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,c=s[r],h=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Hl:r=t,c=2*e-i;break;case Vl:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Hl:a=t,h=2*i-e;break;case Vl:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=e}let u=(i-e)*.5,f=this.valueSize;this._weightPrev=u/(e-c),this._weightNext=u/(h-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=this._offsetPrev,d=this._offsetNext,o=this._weightPrev,l=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-o*g+2*o*x-o*p,y=(1+o)*g+(-1.5-2*o)*x+(-.5+o)*p+1,_=(-1-l)*g+(1.5+l)*x+.5*p,v=l*g-l*x;for(let w=0;w!==c;++w)r[w]=m*a[f+w]+y*a[u+w]+_*a[h+w]+v*a[d+w];return r}},za=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=(i-e)/(s-e),d=1-f;for(let o=0;o!==c;++o)r[o]=a[u+o]*d+a[h+o]*f;return r}},ka=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==r;c++){let h=i[c];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,a),t=!1;break}a=h}if(s!==void 0&&Cd(s))for(let c=0,h=s.length;c!==h;++c){let u=s[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,a=1;for(let c=1;c<r;++c){let h=!1,u=t[c],f=t[c+1];if(u!==f&&(c!==1||u!==t[0]))if(s)h=!0;else{let d=c*i,o=d-i,l=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[o+p]||x!==e[l+p]){h=!0;break}}}if(h){if(c!==a){t[a]=t[c];let d=c*i,o=a*i;for(let l=0;l!==i;++l)e[o+l]=e[d+l]}++a}}if(r>0){t[a]=t[r];for(let c=r*i,h=a*i,u=0;u!==i;++u)e[h+u]=e[c+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Ta;var bi=class extends dn{constructor(t,e,i){super(t,e,i)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=hr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};Ha.prototype.ValueTypeName="color";var Va=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};Va.prototype.ValueTypeName="number";var Ga=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=(i-e)/(s-e),u=t*c;for(let f=u+c;u!==f;u+=4)nn.slerpFlat(r,0,a,u-c,a,u,h);return r}},Rr=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends dn{constructor(t,e,i){super(t,e,i)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=hr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};Wa.prototype.ValueTypeName="vector";var ba={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Xa=class{constructor(t,e,i){let s=this,r=!1,a=0,c=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){c++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,c),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){let d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,o=u.length;d<o;d+=2){let l=u[d],p=u[d+1];if(l.global&&(l.lastIndex=0),l.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Du=new Xa,Ps=class{constructor(t){this.manager=t!==void 0?t:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,qa=class extends Ps{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ba.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=ys.get(a);d===void 0&&(d=[],ys.set(a,d)),d.push({onLoad:e,onError:s})}return a}let c=bs("img");function h(){f(),e&&e(this);let d=ys.get(this)||[];for(let o=0;o<d.length;o++){let l=d[o];l.onLoad&&l.onLoad(this)}ys.delete(this),r.manager.itemEnd(t)}function u(d){f(),s&&s(d),ba.remove(`image:${t}`);let o=ys.get(this)||[];for(let l=0;l<o.length;l++){let p=o[l];p.onError&&p.onError(d)}ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}return c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ba.add(`image:${t}`,c),r.manager.itemStart(t),c.src=t,c}};var Cr=class extends Ps{constructor(t){super(t)}load(t,e,i,s){let r=new Ye,a=new qa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){r.image=c,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Gi=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ei=class extends Gi{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Bl=new ie,Oh=new U,Bh=new U,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),Bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bh),e.updateMatrixWorld(),Bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zh=new ie,cr=new U,zl=new U,Xl=class extends Ya{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),cr.setFromMatrixPosition(t.matrixWorld),i.position.copy(cr),zl.copy(i.position),zl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(zl),i.updateMatrixWorld(),s.makeTranslation(-cr.x,-cr.y,-cr.z),zh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh,i.coordinateSystem,i.reversedDepth)}},wi=class extends Gi{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ir=class extends gr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,c=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,c-=f*this.view.offsetY,h=c-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ql=class extends Ya{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Gi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Pr=class extends Gi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var $a=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var uc="\\[\\]\\.:\\/",Id=new RegExp("["+uc+"]","g"),fc="[^"+uc+"]",Pd="[^"+uc.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",fc),Dd=/(WCOD+)?/.source.replace("WCOD",Pd),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),Fd=new RegExp("^"+Ld+Dd+Ud+Nd+"$"),Od=["material","materials","bones","map"],Yl=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(t){let e=Fd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Od.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===e||c.uuid===e)return c;let h=i(c.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Yl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xx=new Float32Array(1);var kh=new ie,Lr=class{constructor(t,e,i=0,s=1/0){this.ray=new ws(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(t,e=!0,i=[]){return $l(t,this,i,e),i.sort(Hh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)$l(t[s],this,i,e);return i.sort(Hh),i}};function Hh(n,t){return n.distance-t.distance}function $l(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,c=r.length;a<c;a++)$l(r[a],t,e,!0)}}function dc(n,t,e,i){let s=Bd(i);switch(e){case sc:return n*t;case ho:return n*t/s.components*s.byteLength;case uo:return n*t/s.components*s.byteLength;case ac:return n*t*2/s.components*s.byteLength;case fo:return n*t*2/s.components*s.byteLength;case rc:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case po:return n*t*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Or:case Br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case go:case _o:return Math.max(n,16)*Math.max(t,8)/4;case mo:case xo:return Math.max(n,8)*Math.max(t,8)/2;case yo:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case To:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Io:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Po:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case No:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fo:case Oo:case Bo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zo:case ko:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ho:case Vo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bd(n){switch(n){case Ln:case tc:return{byteLength:1,components:1};case Ds:case ec:case Us:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Ai:case oo:case Dn:return{byteLength:4,components:1};case nc:case ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function kd(n){let t=new WeakMap;function e(c,h){let u=c.array,f=c.usage,d=u.byteLength,o=n.createBuffer();n.bindBuffer(h,o),n.bufferData(h,u,f),c.onUploadCallback();let l;if(u instanceof Float32Array)l=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=n.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?l=n.HALF_FLOAT:l=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=n.SHORT;else if(u instanceof Uint32Array)l=n.UNSIGNED_INT;else if(u instanceof Int32Array)l=n.INT;else if(u instanceof Int8Array)l=n.BYTE;else if(u instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:o,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,h,u){let f=h.array,d=h.updateRanges;if(n.bindBuffer(u,c),d.length===0)n.bufferSubData(u,0,f);else{d.sort((l,p)=>l.start-p.start);let o=0;for(let l=1;l<d.length;l++){let p=d[o],x=d[l];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++o,d[o]=x)}d.length=o+1;for(let l=0,p=d.length;l<p;l++){let x=d[l];n.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(n.deleteBuffer(h.buffer),t.delete(c))}function a(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,h),u.version=c.version}}return{get:s,remove:r,update:a}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,zp=`struct PhysicalMaterial {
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
}`,kp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,d0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Hd,alphahash_pars_fragment:Vd,alphamap_fragment:Gd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:$d,batching_pars_vertex:Zd,batching_vertex:Jd,begin_vertex:Kd,beginnormal_vertex:jd,bsdfs:Qd,iridescence_fragment:tp,bumpmap_pars_fragment:ep,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:ap,color_pars_fragment:op,color_pars_vertex:lp,color_vertex:cp,common:hp,cube_uv_reflection_fragment:up,defaultnormal_vertex:fp,displacementmap_pars_vertex:dp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:yp,envmap_common_pars_fragment:vp,envmap_pars_fragment:Mp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Dp,envmap_vertex:Sp,fog_vertex:Ep,fog_pars_vertex:wp,fog_fragment:Tp,fog_pars_fragment:Ap,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Up,lights_toon_pars_fragment:Np,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:zp,lights_fragment_begin:kp,lights_fragment_maps:Hp,lights_fragment_end:Vp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:$p,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:jp,morphinstance_vertex:Qp,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:xm,dithering_fragment:_m,dithering_pars_fragment:ym,roughnessmap_fragment:vm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Sm,shadowmap_vertex:Em,shadowmask_pars_fragment:wm,skinbase_vertex:Tm,skinning_pars_vertex:Am,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Im,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Um,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:zm,background_vert:km,background_frag:Hm,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distanceRGBA_vert:$m,distanceRGBA_frag:Zm,equirect_vert:Jm,equirect_frag:Km,linedashed_vert:jm,linedashed_frag:Qm,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:f0,meshtoon_frag:d0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:x0,sprite_vert:_0,sprite_frag:y0},ht={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Hn={basic:{uniforms:$e([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:$e([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:$e([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:$e([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:$e([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:$e([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:$e([ht.points,ht.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:$e([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:$e([ht.common,ht.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:$e([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:$e([ht.sprite,ht.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:$e([ht.common,ht.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:$e([ht.lights,ht.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Hn.physical={uniforms:$e([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Wo={r:0,b:0,g:0},Yi=new ke,v0=new ie;function M0(n,t,e,i,s,r,a){let c=new Ut(0),h=r===!0?0:1,u,f,d=null,o=0,l=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,w=p(_);w===null?m(c,h):w&&w.isColor&&(m(w,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,v){let w=p(v);w&&(w.isCubeTexture||w.mapping===Dr)?(f===void 0&&(f=new ue(new In(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:qi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Yi.copy(v.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(Yi)),f.material.toneMapped=ne.getTransfer(w.colorSpace)!==le,(d!==w||o!==w.version||l!==n.toneMapping)&&(f.material.needsUpdate=!0,d=w,o=w.version,l=n.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(u===void 0&&(u=new ue(new Hi(2,2),new Pn({name:"BackgroundMaterial",uniforms:qi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=w,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=ne.getTransfer(w.colorSpace)!==le,w.matrixAutoUpdate===!0&&w.updateMatrix(),u.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||o!==w.version||l!==n.toneMapping)&&(u.material.needsUpdate=!0,d=w,o=w.version,l=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function m(_,v){_.getRGB(Wo,hc(n)),i.buffers.color.setClear(Wo.r,Wo.g,Wo.b,v,a)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return c},setClearColor:function(_,v=1){c.set(_),h=v,m(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,m(c,h)},render:x,addToRenderList:g,dispose:y}}function b0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=o(null),r=s,a=!1;function c(b,R,D,O,V){let X=!1,L=d(O,D,R);r!==L&&(r=L,u(r.object)),X=l(b,O,D,V),X&&p(b,O,D,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(b,R,D,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function h(){return n.createVertexArray()}function u(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function d(b,R,D){let O=D.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let X=V[R.id];X===void 0&&(X={},V[R.id]=X);let L=X[O];return L===void 0&&(L=o(h()),X[O]=L),L}function o(b){let R=[],D=[],O=[];for(let V=0;V<e;V++)R[V]=0,D[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:O,object:b,attributes:{},index:null}}function l(b,R,D,O){let V=r.attributes,X=R.attributes,L=0,q=D.getAttributes();for(let k in q)if(q[k].location>=0){let j=V[k],yt=X[k];if(yt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),j===void 0||j.attribute!==yt||yt&&j.data!==yt.data)return!0;L++}return r.attributesNum!==L||r.index!==O}function p(b,R,D,O){let V={},X=R.attributes,L=0,q=D.getAttributes();for(let k in q)if(q[k].location>=0){let j=X[k];j===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(j=b.instanceColor));let yt={};yt.attribute=j,j&&j.data&&(yt.data=j.data),V[k]=yt,L++}r.attributes=V,r.attributesNum=L,r.index=O}function x(){let b=r.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function g(b){m(b,0)}function m(b,R){let D=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;D[b]=1,O[b]===0&&(n.enableVertexAttribArray(b),O[b]=1),V[b]!==R&&(n.vertexAttribDivisor(b,R),V[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let D=0,O=R.length;D<O;D++)R[D]!==b[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function _(b,R,D,O,V,X,L){L===!0?n.vertexAttribIPointer(b,R,D,V,X):n.vertexAttribPointer(b,R,D,O,V,X)}function v(b,R,D,O){x();let V=O.attributes,X=D.getAttributes(),L=R.defaultAttributeValues;for(let q in X){let k=X[q];if(k.location>=0){let Y=V[q];if(Y===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){let j=Y.normalized,yt=Y.itemSize,Pt=t.get(Y);if(Pt===void 0)continue;let wt=Pt.buffer,Qt=Pt.type,ee=Pt.bytesPerElement,J=Qt===n.INT||Qt===n.UNSIGNED_INT||Y.gpuType===oo;if(Y.isInterleavedBufferAttribute){let tt=Y.data,xt=tt.stride,kt=Y.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<k.locationSize;Ct++)m(k.location+Ct,tt.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<k.locationSize;Ct++)g(k.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let Ct=0;Ct<k.locationSize;Ct++)_(k.location+Ct,yt/k.locationSize,Qt,j,xt*ee,(kt+yt/k.locationSize*Ct)*ee,J)}else{if(Y.isInstancedBufferAttribute){for(let tt=0;tt<k.locationSize;tt++)m(k.location+tt,Y.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let tt=0;tt<k.locationSize;tt++)g(k.location+tt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let tt=0;tt<k.locationSize;tt++)_(k.location+tt,yt/k.locationSize,Qt,j,yt*ee,yt/k.locationSize*tt*ee,J)}}else if(L!==void 0){let j=L[q];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(k.location,j);break;case 3:n.vertexAttrib3fv(k.location,j);break;case 4:n.vertexAttrib4fv(k.location,j);break;default:n.vertexAttrib1fv(k.location,j)}}}}y()}function w(){C();for(let b in i){let R=i[b];for(let D in R){let O=R[D];for(let V in O)f(O[V].object),delete O[V];delete R[D]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let D in R){let O=R[D];for(let V in O)f(O[V].object),delete O[V];delete R[D]}delete i[b.id]}function T(b){for(let R in i){let D=i[R];if(D[b.id]===void 0)continue;let O=D[b.id];for(let V in O)f(O[V].object),delete O[V];delete D[b.id]}}function C(){M(),a=!0,r!==s&&(r=s,u(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function S0(n,t,e){let i;function s(u){i=u}function r(u,f){n.drawArrays(i,u,f),e.update(f,i,1)}function a(u,f,d){d!==0&&(n.drawArraysInstanced(i,u,f,d),e.update(f,i,d))}function c(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,d);let l=0;for(let p=0;p<d;p++)l+=f[p];e.update(l,i,1)}function h(u,f,d,o){if(d===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let p=0;p<u.length;p++)a(u[p],f[p],o[p]);else{l.multiDrawArraysInstancedWEBGL(i,u,0,f,0,o,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x]*o[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function E0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==bn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(T){let C=T===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ln&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Dn&&!C)}function h(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let d=e.logarithmicDepthBuffer===!0,o=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),l=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:o,maxTextures:l,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function w0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new On,c=new Vt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,o){let l=d.length!==0||o||i!==0||s;return s=o,i=d.length,l},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,o){e=f(d,o,0)},this.setState=function(d,o,l){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?f(null):u();else{let y=r?0:i,_=y*4,v=m.clippingState||null;h.value=v,v=f(p,o,_,l);for(let w=0;w!==_;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(d,o,l,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=h.value,p!==!0||g===null){let m=l+x*4,y=o.matrixWorldInverse;c.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=l;_!==x;++_,v+=4)a.copy(d[_]).applyMatrix4(y,c),a.normal.toArray(g,v),g[v+3]=a.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function T0(n){let t=new WeakMap;function e(a,c){return c===so?a.mapping=Wi:c===ro&&(a.mapping=Xi),a}function i(a){if(a&&a.isTexture){let c=a.mapping;if(c===so||c===ro)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let u=new Da(h.height);return u.fromEquirectangularTexture(n,a),t.set(a,u),a.addEventListener("dispose",s),e(u.texture,a.mapping)}else return null}}return a}function s(a){let c=a.target;c.removeEventListener("dispose",s);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Bs=4,Uu=[.125,.215,.35,.446,.526,.582],Ji=20,pc=new Ir,Nu=new Ut,mc=null,gc=0,xc=0,_c=!1,Zi=(1+Math.sqrt(5))/2,Os=1/Zi,Fu=[new U(-Zi,Os,0),new U(Zi,Os,0),new U(-Os,0,Zi),new U(Os,0,Zi),new U(0,Zi,-Os),new U(0,Zi,Os),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],A0=new U,Yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:c=A0}=r;mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,c),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mc,gc,xc),this._renderer.xr.enabled=_c,t.scissorTest=!1,Xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Us,format:bn,colorSpace:Bi,depthBuffer:!1},s=Ou(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R0(r)),this._blurMaterial=C0(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,pc)}_sceneToCubeUV(t,e,i,s,r){let h=new Le(90,1,e,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,o=d.autoClear,l=d.toneMapping;d.getClearColor(Nu),d.toneMapping=ni,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new _i({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new ue(new In,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(Nu),m=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(h.up.set(0,u[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+f[_],r.y,r.z)):v===1?(h.up.set(0,0,u[_]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+f[_],r.z)):(h.up.set(0,u[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+f[_]));let w=this._cubeSize;Xo(s,v*w,_>2?w:0,w,w),d.setRenderTarget(s),m&&d.render(g,h),d.render(t,h)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=l,d.autoClear=o,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Wi||t.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],r),c=r.uniforms;c.envMap.value=t;let h=this._cubeSize;Xo(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(a,pc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),c=Fu[(s-r-1)%Fu.length];this._blur(t,r-1,r,a,c)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,c){let h=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new ue(this._lodPlanes[s],u),o=u.uniforms,l=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*Ji-1),x=r/p,g=isFinite(r)?1+Math.floor(f*x):Ji;g>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ji}`);let m=[],y=0;for(let T=0;T<Ji;++T){let C=T/x,M=Math.exp(-C*C/2);m.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;o.envMap.value=t.texture,o.samples.value=g,o.weights.value=m,o.latitudinal.value=a==="latitudinal",c&&(o.poleAxis.value=c);let{_lodMax:_}=this;o.dTheta.value=p,o.mipInt.value=_-i;let v=this._sizeLods[s],w=3*v*(s>_-Bs?s-_+Bs:0),E=4*(this._cubeSize-v);Xo(e,w,E,3*v,2*v),h.setRenderTarget(e),h.render(d,pc)}};function R0(n){let t=[],e=[],i=[],s=n,r=n-Bs+1+Uu.length;for(let a=0;a<r;a++){let c=Math.pow(2,s);e.push(c);let h=1/c;a>n-Bs?h=Uu[a-n+Bs-1]:a===0&&(h=0),i.push(h);let u=1/(c-2),f=-u,d=1+u,o=[f,f,d,f,d,d,f,f,d,d,f,d],l=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*l),_=new Float32Array(g*p*l),v=new Float32Array(m*p*l);for(let E=0;E<l;E++){let T=E%3*2/3-1,C=E>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(M,x*p*E),_.set(o,g*p*E);let b=[E,E,E,E,E,E];v.set(b,m*p*E)}let w=new Re;w.setAttribute("position",new Ee(y,x)),w.setAttribute("uv",new Ee(_,g)),w.setAttribute("faceIndex",new Ee(v,m)),t.push(w),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ou(n,t,e){let i=new vn(n,t,e);return i.texture.mapping=Dr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function C0(n,t,e){let i=new Float32Array(Ji),s=new U(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Bu(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function zu(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function I0(n){let t=new WeakMap,e=null;function i(c){if(c&&c.isTexture){let h=c.mapping,u=h===so||h===ro,f=h===Wi||h===Xi;if(u||f){let d=t.get(c),o=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==o)return e===null&&(e=new Yo(n)),d=u?e.fromEquirectangular(c,d):e.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),d.texture;if(d!==void 0)return d.texture;{let l=c.image;return u&&l&&l.height>0||f&&l&&s(l)?(e===null&&(e=new Yo(n)),d=u?e.fromEquirectangular(c):e.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),c.addEventListener("dispose",r),d.texture):null}}}return c}function s(c){let h=0,u=6;for(let f=0;f<u;f++)c[f]!==void 0&&h++;return h===u}function r(c){let h=c.target;h.removeEventListener("dispose",r);let u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function P0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ss("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function L0(n,t,e,i){let s={},r=new WeakMap;function a(d){let o=d.target;o.index!==null&&t.remove(o.index);for(let p in o.attributes)t.remove(o.attributes[p]);o.removeEventListener("dispose",a),delete s[o.id];let l=r.get(o);l&&(t.remove(l),r.delete(o)),i.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,e.memory.geometries--}function c(d,o){return s[o.id]===!0||(o.addEventListener("dispose",a),s[o.id]=!0,e.memory.geometries++),o}function h(d){let o=d.attributes;for(let l in o)t.update(o[l],n.ARRAY_BUFFER)}function u(d){let o=[],l=d.index,p=d.attributes.position,x=0;if(l!==null){let y=l.array;x=l.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],E=y[_+1],T=y[_+2];o.push(w,E,E,T,T,w)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,E=_+1,T=_+2;o.push(w,E,E,T,T,w)}}else return;let g=new(cc(o)?mr:pr)(o,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function f(d){let o=r.get(d);if(o){let l=d.index;l!==null&&o.version<l.version&&u(d)}else u(d);return r.get(d)}return{get:c,update:h,getWireframeAttribute:f}}function D0(n,t,e){let i;function s(o){i=o}let r,a;function c(o){r=o.type,a=o.bytesPerElement}function h(o,l){n.drawElements(i,l,r,o*a),e.update(l,i,1)}function u(o,l,p){p!==0&&(n.drawElementsInstanced(i,l,r,o*a,p),e.update(l,i,p))}function f(o,l,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,p);let g=0;for(let m=0;m<p;m++)g+=l[m];e.update(g,i,1)}function d(o,l,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<o.length;m++)u(o[m]/a,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=l[y]*x[y];e.update(m,i,1)}}this.setMode=s,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function U0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,c){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=c*(r/3);break;case n.LINES:e.lines+=c*(r/2);break;case n.LINE_STRIP:e.lines+=c*(r-1);break;case n.LINE_LOOP:e.lines+=c*r;break;case n.POINTS:e.points+=c*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function N0(n,t,e){let i=new WeakMap,s=new oe;function r(a,c,h){let u=a.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=f!==void 0?f.length:0,o=i.get(c);if(o===void 0||o.count!==d){let M=function(){T.dispose(),i.delete(c),c.removeEventListener("dispose",M)};o!==void 0&&o.texture.dispose();let l=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],_=0;l===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=c.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*w*4*d),T=new dr(E,v,w,d);T.type=Dn,T.needsUpdate=!0;let C=_*4;for(let b=0;b<d;b++){let R=g[b],D=m[b],O=y[b],V=v*w*4*b;for(let X=0;X<R.count;X++){let L=X*C;l===!0&&(s.fromBufferAttribute(R,X),E[V+L+0]=s.x,E[V+L+1]=s.y,E[V+L+2]=s.z,E[V+L+3]=0),p===!0&&(s.fromBufferAttribute(D,X),E[V+L+4]=s.x,E[V+L+5]=s.y,E[V+L+6]=s.z,E[V+L+7]=0),x===!0&&(s.fromBufferAttribute(O,X),E[V+L+8]=s.x,E[V+L+9]=s.y,E[V+L+10]=s.z,E[V+L+11]=O.itemSize===4?s.w:1)}}o={count:d,texture:T,size:new zt(v,w)},i.set(c,o),c.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let l=0;for(let x=0;x<u.length;x++)l+=u[x];let p=c.morphTargetsRelative?1:1-l;h.getUniforms().setValue(n,"morphTargetBaseInfluence",p),h.getUniforms().setValue(n,"morphTargetInfluences",u)}h.getUniforms().setValue(n,"morphTargetsTexture",o.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",o.size)}return{update:r}}function F0(n,t,e,i){let s=new WeakMap;function r(h){let u=i.render.frame,f=h.geometry,d=t.get(h,f);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){let o=h.skeleton;s.get(o)!==u&&(o.update(),s.set(o,u))}return d}function a(){s=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:a}}var rf=new Ye,ku=new Sr(1,1),af=new dr,of=new Pa,lf=new xr,Hu=[],Vu=[],Gu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),t!==0){i.toArray(r,0);for(let a=1,c=0;a!==t;++a)c+=e,n[a].toArray(r,c)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zo(n,t){let e=Vu[t];e===void 0&&(e=new Int32Array(t),Vu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function O0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function k0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function H0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Xu.set(i),n.uniformMatrix2fv(this.addr,!1,Xu),Ne(e,i)}}function V0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Wu.set(i),n.uniformMatrix3fv(this.addr,!1,Wu),Ne(e,i)}}function G0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Gu.set(i),n.uniformMatrix4fv(this.addr,!1,Gu),Ne(e,i)}}function W0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function Y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function $0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function j0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ku.compareFunction=oc,r=ku):r=rf,e.setTexture2D(t||r,s)}function Q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||of,s)}function tg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||lf,s)}function eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||af,s)}function ng(n){switch(n){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return H0;case 35675:return V0;case 35676:return G0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return $0;case 36294:return Z0;case 36295:return J0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(n,t){n.uniform1fv(this.addr,t)}function sg(n,t){let e=ks(t,this.size,2);n.uniform2fv(this.addr,e)}function rg(n,t){let e=ks(t,this.size,3);n.uniform3fv(this.addr,e)}function ag(n,t){let e=ks(t,this.size,4);n.uniform4fv(this.addr,e)}function og(n,t){let e=ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lg(n,t){let e=ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cg(n,t){let e=ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hg(n,t){n.uniform1iv(this.addr,t)}function ug(n,t){n.uniform2iv(this.addr,t)}function fg(n,t){n.uniform3iv(this.addr,t)}function dg(n,t){n.uniform4iv(this.addr,t)}function pg(n,t){n.uniform1uiv(this.addr,t)}function mg(n,t){n.uniform2uiv(this.addr,t)}function gg(n,t){n.uniform3uiv(this.addr,t)}function xg(n,t){n.uniform4uiv(this.addr,t)}function _g(n,t,e){let i=this.cache,s=t.length,r=Zo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||rf,r[a])}function yg(n,t,e){let i=this.cache,s=t.length,r=Zo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||of,r[a])}function vg(n,t,e){let i=this.cache,s=t.length,r=Zo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||lf,r[a])}function Mg(n,t,e){let i=this.cache,s=t.length,r=Zo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||af,r[a])}function bg(n){switch(n){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return fg;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return Mg}}var vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}},Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}},bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(t,e[c.id],i)}}},yc=/(\w+)(\])?(\[|\.)?/g;function qu(n,t){n.seq.push(t),n.map[t.id]=t}function Sg(n,t,e){let i=n.name,s=i.length;for(yc.lastIndex=0;;){let r=yc.exec(i),a=yc.lastIndex,c=r[1],h=r[2]==="]",u=r[3];if(h&&(c=c|0),u===void 0||u==="["&&a+2===s){qu(e,u===void 0?new vc(c,n,t):new Mc(c,n,t));break}else{let d=e.map[c];d===void 0&&(d=new bc(c),qu(e,d)),e=d}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Sg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let c=e[r],h=i[c.id];h.needsUpdate!==!1&&c.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Yu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Eg=37297,wg=0;function Tg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return i.join(`
`)}var $u=new Vt;function Ag(n){ne._getMatrix($u,ne.workingColorSpace,n);let t=`mat3( ${$u.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case ur:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Tg(n.getShaderSource(t),c)}else return r}function Rg(n,t){let e=Ag(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cg(n,t){let e;switch(t){case uu:e="Linear";break;case fu:e="Reinhard";break;case du:e="Cineon";break;case io:e="ACESFilmic";break;case mu:e="AgX";break;case gu:e="Neutral";break;case pu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qo=new U;function Ig(){ne.getLuminanceCoefficients(qo);let n=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Lg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Dg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:c}}return e}function zr(n){return n!==""}function Ju(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ku(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(n){return n.replace(Ug,Fg)}var Ng=new Map;function Fg(n,t){let e=$t[t];if(e===void 0){let i=Ng.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Sc(e)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(n){return n.replace(Og,Bg)}function Bg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function kg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Wi:case Xi:t="ENVMAP_TYPE_CUBE";break;case Dr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xi&&(t="ENVMAP_MODE_REFRACTION"),t}function Vg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case no:t="ENVMAP_BLENDING_MULTIPLY";break;case cu:t="ENVMAP_BLENDING_MIX";break;case hu:t="ENVMAP_BLENDING_ADD";break}return t}function Gg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Wg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,c=e.fragmentShader,h=zg(e),u=kg(e),f=Hg(e),d=Vg(e),o=Gg(e),l=Pg(e),p=Lg(r),x=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),m.length>0&&(m+=`
`)):(g=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),m=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",o?"#define CUBEUV_TEXEL_WIDTH "+o.texelWidth:"",o?"#define CUBEUV_TEXEL_HEIGHT "+o.texelHeight:"",o?"#define CUBEUV_MAX_MIP "+o.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?$t.tonemapping_pars_fragment:"",e.toneMapping!==ni?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=Sc(a),a=Ju(a,e),a=Ku(a,e),c=Sc(c),c=Ju(c,e),c=Ku(c,e),a=ju(a),c=ju(c),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+a,v=y+m+c,w=Yu(s,s.VERTEX_SHADER,_),E=Yu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(w)||"",V=s.getShaderInfoLog(E)||"",X=D.trim(),L=O.trim(),q=V.trim(),k=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,E);else{let j=Zu(s,w,"vertex"),yt=Zu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+j+`
`+yt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(L===""||q==="")&&(Y=!1);Y&&(R.diagnostics={runnable:k,programLog:X,vertexShader:{log:L,prefix:g},fragmentShader:{log:q,prefix:m}})}s.deleteShader(w),s.deleteShader(E),C=new zs(s,x),M=Dg(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Eg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var Xg=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wc(t),e.set(t,i)),i}},wc=class{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}};function qg(n,t,e,i,s,r,a){let c=new Ts,h=new Ec,u=new Set,f=[],d=s.logarithmicDepthBuffer,o=s.vertexTextures,l=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return u.add(M),M===0?"uv":`uv${M}`}function g(M,b,R,D,O){let V=D.fog,X=O.geometry,L=M.isMeshStandardMaterial?D.environment:null,q=(M.isMeshStandardMaterial?e:t).get(M.envMap||L),k=q&&q.mapping===Dr?q.image.height:null,Y=p[M.type];M.precision!==null&&(l=s.getMaxPrecision(M.precision),l!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",l,"instead."));let j=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,yt=j!==void 0?j.length:0,Pt=0;X.morphAttributes.position!==void 0&&(Pt=1),X.morphAttributes.normal!==void 0&&(Pt=2),X.morphAttributes.color!==void 0&&(Pt=3);let wt,Qt,ee,J;if(Y){let ae=Hn[Y];wt=ae.vertexShader,Qt=ae.fragmentShader}else wt=M.vertexShader,Qt=M.fragmentShader,h.update(M),ee=h.getVertexShaderID(M),J=h.getFragmentShaderID(M);let tt=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),kt=O.isInstancedMesh===!0,Ct=O.isBatchedMesh===!0,te=!!M.map,We=!!M.matcap,P=!!q,ye=!!M.aoMap,Xt=!!M.lightMap,Ot=!!M.bumpMap,bt=!!M.normalMap,ve=!!M.displacementMap,St=!!M.emissiveMap,Yt=!!M.metalnessMap,Oe=!!M.roughnessMap,Ae=M.anisotropy>0,I=M.clearcoat>0,S=M.dispersion>0,H=M.iridescence>0,Z=M.sheen>0,et=M.transmission>0,$=Ae&&!!M.anisotropyMap,Rt=I&&!!M.clearcoatMap,ot=I&&!!M.clearcoatNormalMap,Et=I&&!!M.clearcoatRoughnessMap,Tt=H&&!!M.iridescenceMap,st=H&&!!M.iridescenceThicknessMap,dt=Z&&!!M.sheenColorMap,Ft=Z&&!!M.sheenRoughnessMap,At=!!M.specularMap,ut=!!M.specularColorMap,qt=!!M.specularIntensityMap,F=et&&!!M.transmissionMap,rt=et&&!!M.thicknessMap,ct=!!M.gradientMap,_t=!!M.alphaMap,nt=M.alphaTest>0,Q=!!M.alphaHash,Mt=!!M.extensions,Gt=ni;M.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Gt=n.toneMapping);let pe={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:wt,fragmentShader:Qt,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:l,batching:Ct,batchingColor:Ct&&O._colorsTexture!==null,instancing:kt,instancingColor:kt&&O.instanceColor!==null,instancingMorph:kt&&O.morphTexture!==null,supportsVertexTextures:o,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Bi,alphaToCoverage:!!M.alphaToCoverage,map:te,matcap:We,envMap:P,envMapMode:P&&q.mapping,envMapCubeUVHeight:k,aoMap:ye,lightMap:Xt,bumpMap:Ot,normalMap:bt,displacementMap:o&&ve,emissiveMap:St,normalMapObjectSpace:bt&&M.normalMapType===vu,normalMapTangentSpace:bt&&M.normalMapType===Go,metalnessMap:Yt,roughnessMap:Oe,anisotropy:Ae,anisotropyMap:$,clearcoat:I,clearcoatMap:Rt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Et,dispersion:S,iridescence:H,iridescenceMap:Tt,iridescenceThicknessMap:st,sheen:Z,sheenColorMap:dt,sheenRoughnessMap:Ft,specularMap:At,specularColorMap:ut,specularIntensityMap:qt,transmission:et,transmissionMap:F,thicknessMap:rt,gradientMap:ct,opaque:M.transparent===!1&&M.blending===Fi&&M.alphaToCoverage===!1,alphaMap:_t,alphaTest:nt,alphaHash:Q,combine:M.combine,mapUv:te&&x(M.map.channel),aoMapUv:ye&&x(M.aoMap.channel),lightMapUv:Xt&&x(M.lightMap.channel),bumpMapUv:Ot&&x(M.bumpMap.channel),normalMapUv:bt&&x(M.normalMap.channel),displacementMapUv:ve&&x(M.displacementMap.channel),emissiveMapUv:St&&x(M.emissiveMap.channel),metalnessMapUv:Yt&&x(M.metalnessMap.channel),roughnessMapUv:Oe&&x(M.roughnessMap.channel),anisotropyMapUv:$&&x(M.anisotropyMap.channel),clearcoatMapUv:Rt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(M.sheenRoughnessMap.channel),specularMapUv:At&&x(M.specularMap.channel),specularColorMapUv:ut&&x(M.specularColorMap.channel),specularIntensityMapUv:qt&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:rt&&x(M.thicknessMap.channel),alphaMapUv:_t&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(bt||Ae),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(te||_t),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:te&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:St&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===He,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Mt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&M.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=u.has(1),pe.vertexUv2s=u.has(2),pe.vertexUv3s=u.has(3),u.clear(),pe}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){c.disableAll(),b.supportsVertexTextures&&c.enable(0),b.instancing&&c.enable(1),b.instancingColor&&c.enable(2),b.instancingMorph&&c.enable(3),b.matcap&&c.enable(4),b.envMap&&c.enable(5),b.normalMapObjectSpace&&c.enable(6),b.normalMapTangentSpace&&c.enable(7),b.clearcoat&&c.enable(8),b.iridescence&&c.enable(9),b.alphaTest&&c.enable(10),b.vertexColors&&c.enable(11),b.vertexAlphas&&c.enable(12),b.vertexUv1s&&c.enable(13),b.vertexUv2s&&c.enable(14),b.vertexUv3s&&c.enable(15),b.vertexTangents&&c.enable(16),b.anisotropy&&c.enable(17),b.alphaHash&&c.enable(18),b.batching&&c.enable(19),b.dispersion&&c.enable(20),b.batchingColor&&c.enable(21),b.gradientMap&&c.enable(22),M.push(c.mask),c.disableAll(),b.fog&&c.enable(0),b.useFog&&c.enable(1),b.flatShading&&c.enable(2),b.logarithmicDepthBuffer&&c.enable(3),b.reversedDepthBuffer&&c.enable(4),b.skinning&&c.enable(5),b.morphTargets&&c.enable(6),b.morphNormals&&c.enable(7),b.morphColors&&c.enable(8),b.premultipliedAlpha&&c.enable(9),b.shadowMapEnabled&&c.enable(10),b.doubleSided&&c.enable(11),b.flipSided&&c.enable(12),b.useDepthPacking&&c.enable(13),b.dithering&&c.enable(14),b.transmission&&c.enable(15),b.sheen&&c.enable(16),b.opaque&&c.enable(17),b.pointsUvs&&c.enable(18),b.decodeVideoTexture&&c.enable(19),b.decodeVideoTextureEmissive&&c.enable(20),b.alphaToCoverage&&c.enable(21),M.push(c.mask)}function v(M){let b=p[M.type],R;if(b){let D=Hn[b];R=Pu.clone(D.uniforms)}else R=M.uniforms;return R}function w(M,b){let R;for(let D=0,O=f.length;D<O;D++){let V=f[D];if(V.cacheKey===b){R=V,++R.usedTimes;break}}return R===void 0&&(R=new Wg(n,b,M,r),f.push(R)),R}function E(M){if(--M.usedTimes===0){let b=f.indexOf(M);f[b]=f[f.length-1],f.pop(),M.destroy()}}function T(M){h.remove(M)}function C(){h.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:f,dispose:C}}function Yg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function s(a,c,h){n.get(a)[c]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $g(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function tf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ef(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,o,l,p,x,g){let m=n[t];return m===void 0?(m={id:d.id,object:d,geometry:o,material:l,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},n[t]=m):(m.id=d.id,m.object=d,m.geometry=o,m.material=l,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function c(d,o,l,p,x,g){let m=a(d,o,l,p,x,g);l.transmission>0?i.push(m):l.transparent===!0?s.push(m):e.push(m)}function h(d,o,l,p,x,g){let m=a(d,o,l,p,x,g);l.transmission>0?i.unshift(m):l.transparent===!0?s.unshift(m):e.unshift(m)}function u(d,o){e.length>1&&e.sort(d||$g),i.length>1&&i.sort(o||tf),s.length>1&&s.sort(o||tf)}function f(){for(let d=t,o=n.length;d<o;d++){let l=n[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:f,sort:u}}function Zg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ef,n.set(i,[a])):s>=r.length?(a=new ef,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ut};break;case"SpotLight":e={position:new U,direction:new U,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Kg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var jg=0;function Qg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function t1(n){let t=new Jg,e=Kg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new U);let s=new U,r=new ie,a=new ie;function c(u){let f=0,d=0,o=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let l=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,w=0,E=0,T=0;u.sort(Qg);for(let M=0,b=u.length;M<b;M++){let R=u[M],D=R.color,O=R.intensity,V=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=D.r*O,d+=D.g*O,o+=D.b*O;else if(R.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(R.sh.coefficients[L],O);T++}else if(R.isDirectionalLight){let L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,k=e.get(R);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.directionalShadow[l]=k,i.directionalShadowMap[l]=X,i.directionalShadowMatrix[l]=R.shadow.matrix,y++}i.directional[l]=L,l++}else if(R.isSpotLight){let L=t.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(D).multiplyScalar(O),L.distance=V,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,i.spot[x]=L;let q=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,q.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=q.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=X,v++}x++}else if(R.isRectAreaLight){let L=t.get(R);L.color.copy(D).multiplyScalar(O),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=L,g++}else if(R.isPointLight){let L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let q=R.shadow,k=e.get(R);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,i.pointShadow[p]=k,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=R.shadow.matrix,_++}i.point[p]=L,p++}else if(R.isHemisphereLight){let L=t.get(R);L.skyColor.copy(R.color).multiplyScalar(O),L.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[m]=L,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=o;let C=i.hash;(C.directionalLength!==l||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==T)&&(i.directional.length=l,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,C.directionalLength=l,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=T,i.version=jg++)}function h(u,f){let d=0,o=0,l=0,p=0,x=0,g=f.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){let _=u[m];if(_.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isSpotLight){let v=i.spot[l];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),l++}else if(_.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let v=i.point[o];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:c,setupView:h,state:i}}function nf(n){let t=new t1(n),e=[],i=[];function s(f){u.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function a(f){i.push(f)}function c(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:a}}function e1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),c;return a===void 0?(c=new nf(n),t.set(s,[c])):r>=a.length?(c=new nf(n),a.push(c)):c=a[r],c}function i(){t=new WeakMap}return{get:e,dispose:i}}var n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
}`;function s1(n,t,e){let i=new Cs,s=new zt,r=new zt,a=new oe,c=new Fa({depthPacking:yu}),h=new Oa,u={},f=e.maxTextureSize,d={[jn]:je,[je]:jn,[He]:He},o=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),l=o.clone();l.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(p,o),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let m=this.type;this.render=function(E,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ei),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=m!==zn&&this.type===zn,V=m===zn&&this.type!==zn;for(let X=0,L=E.length;X<L;X++){let q=E[X],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||O===!0||V===!0){let yt=this.type!==zn?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new vn(s.x,s.y,yt),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let j=k.getViewportCount();for(let yt=0;yt<j;yt++){let Pt=k.getViewport(yt);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),D.viewport(a),k.updateMatrices(q,yt),i=k.getFrustum(),v(T,C,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===zn&&y(k,C),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,R)};function y(E,T){let C=t.update(x);o.defines.VSM_SAMPLES!==E.blurSamples&&(o.defines.VSM_SAMPLES=E.blurSamples,l.defines.VSM_SAMPLES=E.blurSamples,o.needsUpdate=!0,l.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vn(s.x,s.y)),o.uniforms.shadow_pass.value=E.map.texture,o.uniforms.resolution.value=E.mapSize,o.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,C,o,x,null),l.uniforms.shadow_pass.value=E.mapPass.texture,l.uniforms.resolution.value=E.mapSize,l.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,C,l,x,null)}function _(E,T,C,M){let b=null,R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=C.isPointLight===!0?h:c,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=b.uuid,O=T.uuid,V=u[D];V===void 0&&(V={},u[D]=V);let X=V[O];X===void 0&&(X=b.clone(),V[O]=X,T.addEventListener("dispose",w)),b=X}if(b.visible=T.visible,b.wireframe=T.wireframe,M===zn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=n.properties.get(b);D.light=C}return b}function v(E,T,C,M,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===zn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let O=t.update(E),V=E.material;if(Array.isArray(V)){let X=O.groups;for(let L=0,q=X.length;L<q;L++){let k=X[L],Y=V[k.materialIndex];if(Y&&Y.visible){let j=_(E,Y,M,b);E.onBeforeShadow(n,E,T,C,O,j,k),n.renderBufferDirect(C,null,O,j,E,k),E.onAfterShadow(n,E,T,C,O,j,k)}}}else if(V.visible){let X=_(E,V,M,b);E.onBeforeShadow(n,E,T,C,O,X,null),n.renderBufferDirect(C,null,O,X,E,null),E.onAfterShadow(n,E,T,C,O,X,null)}}let D=E.children;for(let O=0,V=D.length;O<V;O++)v(D[O],T,C,M,b)}function w(E){E.target.removeEventListener("dispose",w);for(let C in u){let M=u[C],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var r1={[Za]:Ja,[Ka]:to,[ja]:eo,[Oi]:Qa,[Ja]:Za,[to]:Ka,[eo]:ja,[Qa]:Oi};function a1(n,t){function e(){let F=!1,rt=new oe,ct=null,_t=new oe(0,0,0,0);return{setMask:function(nt){ct!==nt&&!F&&(n.colorMask(nt,nt,nt,nt),ct=nt)},setLocked:function(nt){F=nt},setClear:function(nt,Q,Mt,Gt,pe){pe===!0&&(nt*=Gt,Q*=Gt,Mt*=Gt),rt.set(nt,Q,Mt,Gt),_t.equals(rt)===!1&&(n.clearColor(nt,Q,Mt,Gt),_t.copy(rt))},reset:function(){F=!1,ct=null,_t.set(-1,0,0,0)}}}function i(){let F=!1,rt=!1,ct=null,_t=null,nt=null;return{setReversed:function(Q){if(rt!==Q){let Mt=t.get("EXT_clip_control");Q?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),rt=Q;let Gt=nt;nt=null,this.setClear(Gt)}},getReversed:function(){return rt},setTest:function(Q){Q?tt(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(Q){ct!==Q&&!F&&(n.depthMask(Q),ct=Q)},setFunc:function(Q){if(rt&&(Q=r1[Q]),_t!==Q){switch(Q){case Za:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case Ka:n.depthFunc(n.LESS);break;case Oi:n.depthFunc(n.LEQUAL);break;case ja:n.depthFunc(n.EQUAL);break;case Qa:n.depthFunc(n.GEQUAL);break;case to:n.depthFunc(n.GREATER);break;case eo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Q}},setLocked:function(Q){F=Q},setClear:function(Q){nt!==Q&&(rt&&(Q=1-Q),n.clearDepth(Q),nt=Q)},reset:function(){F=!1,ct=null,_t=null,nt=null,rt=!1}}}function s(){let F=!1,rt=null,ct=null,_t=null,nt=null,Q=null,Mt=null,Gt=null,pe=null;return{setTest:function(ae){F||(ae?tt(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(ae){rt!==ae&&!F&&(n.stencilMask(ae),rt=ae)},setFunc:function(ae,Wn,Fn){(ct!==ae||_t!==Wn||nt!==Fn)&&(n.stencilFunc(ae,Wn,Fn),ct=ae,_t=Wn,nt=Fn)},setOp:function(ae,Wn,Fn){(Q!==ae||Mt!==Wn||Gt!==Fn)&&(n.stencilOp(ae,Wn,Fn),Q=ae,Mt=Wn,Gt=Fn)},setLocked:function(ae){F=ae},setClear:function(ae){pe!==ae&&(n.clearStencil(ae),pe=ae)},reset:function(){F=!1,rt=null,ct=null,_t=null,nt=null,Q=null,Mt=null,Gt=null,pe=null}}}let r=new e,a=new i,c=new s,h=new WeakMap,u=new WeakMap,f={},d={},o=new WeakMap,l=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,E=null,T=new Ut(0,0,0),C=0,M=!1,b=null,R=null,D=null,O=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=q>=2);let Y=null,j={},yt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),wt=new oe().fromArray(yt),Qt=new oe().fromArray(Pt);function ee(F,rt,ct,_t){let nt=new Uint8Array(4),Q=n.createTexture();n.bindTexture(F,Q),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<ct;Mt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(rt+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return Q}let J={};J[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),tt(n.DEPTH_TEST),a.setFunc(Oi),Ot(!1),bt(Zl),tt(n.CULL_FACE),ye(ei);function tt(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function xt(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function kt(F,rt){return d[F]!==rt?(n.bindFramebuffer(F,rt),d[F]=rt,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=rt),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ct(F,rt){let ct=l,_t=!1;if(F){ct=o.get(rt),ct===void 0&&(ct=[],o.set(rt,ct));let nt=F.textures;if(ct.length!==nt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Mt=nt.length;Q<Mt;Q++)ct[Q]=n.COLOR_ATTACHMENT0+Q;ct.length=nt.length,_t=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,_t=!0);_t&&n.drawBuffers(ct)}function te(F){return p!==F?(n.useProgram(F),p=F,!0):!1}let We={[gi]:n.FUNC_ADD,[qh]:n.FUNC_SUBTRACT,[Yh]:n.FUNC_REVERSE_SUBTRACT};We[$h]=n.MIN,We[Zh]=n.MAX;let P={[Jh]:n.ZERO,[Kh]:n.ONE,[jh]:n.SRC_COLOR,[Sa]:n.SRC_ALPHA,[su]:n.SRC_ALPHA_SATURATE,[nu]:n.DST_COLOR,[tu]:n.DST_ALPHA,[Qh]:n.ONE_MINUS_SRC_COLOR,[Ea]:n.ONE_MINUS_SRC_ALPHA,[iu]:n.ONE_MINUS_DST_COLOR,[eu]:n.ONE_MINUS_DST_ALPHA,[ru]:n.CONSTANT_COLOR,[au]:n.ONE_MINUS_CONSTANT_COLOR,[ou]:n.CONSTANT_ALPHA,[lu]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(F,rt,ct,_t,nt,Q,Mt,Gt,pe,ae){if(F===ei){x===!0&&(xt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),F!==Xh){if(F!==g||ae!==M){if((m!==gi||v!==gi)&&(n.blendEquation(n.FUNC_ADD),m=gi,v=gi),ae)switch(F){case Fi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFunc(n.ONE,n.ONE);break;case Kl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,w=null,E=null,T.set(0,0,0),C=0,g=F,M=ae}return}nt=nt||rt,Q=Q||ct,Mt=Mt||_t,(rt!==m||nt!==v)&&(n.blendEquationSeparate(We[rt],We[nt]),m=rt,v=nt),(ct!==y||_t!==_||Q!==w||Mt!==E)&&(n.blendFuncSeparate(P[ct],P[_t],P[Q],P[Mt]),y=ct,_=_t,w=Q,E=Mt),(Gt.equals(T)===!1||pe!==C)&&(n.blendColor(Gt.r,Gt.g,Gt.b,pe),T.copy(Gt),C=pe),g=F,M=!1}function Xt(F,rt){F.side===He?xt(n.CULL_FACE):tt(n.CULL_FACE);let ct=F.side===je;rt&&(ct=!ct),Ot(ct),F.blending===Fi&&F.transparent===!1?ye(ei):ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let _t=F.stencilWrite;c.setTest(_t),_t&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),St(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function bt(F){F!==Vh?(tt(n.CULL_FACE),F!==R&&(F===Zl?n.cullFace(n.BACK):F===Gh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),R=F}function ve(F){F!==D&&(L&&n.lineWidth(F),D=F)}function St(F,rt,ct){F?(tt(n.POLYGON_OFFSET_FILL),(O!==rt||V!==ct)&&(n.polygonOffset(rt,ct),O=rt,V=ct)):xt(n.POLYGON_OFFSET_FILL)}function Yt(F){F?tt(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function Oe(F){F===void 0&&(F=n.TEXTURE0+X-1),Y!==F&&(n.activeTexture(F),Y=F)}function Ae(F,rt,ct){ct===void 0&&(Y===null?ct=n.TEXTURE0+X-1:ct=Y);let _t=j[ct];_t===void 0&&(_t={type:void 0,texture:void 0},j[ct]=_t),(_t.type!==F||_t.texture!==rt)&&(Y!==ct&&(n.activeTexture(ct),Y=ct),n.bindTexture(F,rt||J[F]),_t.type=F,_t.texture=rt)}function I(){let F=j[Y];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(F){wt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),wt.copy(F))}function Ft(F){Qt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Qt.copy(F))}function At(F,rt){let ct=u.get(rt);ct===void 0&&(ct=new WeakMap,u.set(rt,ct));let _t=ct.get(F);_t===void 0&&(_t=n.getUniformBlockIndex(rt,F.name),ct.set(F,_t))}function ut(F,rt){let _t=u.get(rt).get(F);h.get(rt)!==_t&&(n.uniformBlockBinding(rt,_t,F.__bindingPointIndex),h.set(rt,_t))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},Y=null,j={},d={},o=new WeakMap,l=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,E=null,T=new Ut(0,0,0),C=0,M=!1,b=null,R=null,D=null,O=null,V=null,wt.set(0,0,n.canvas.width,n.canvas.height),Qt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:tt,disable:xt,bindFramebuffer:kt,drawBuffers:Ct,useProgram:te,setBlending:ye,setMaterial:Xt,setFlipSided:Ot,setCullFace:bt,setLineWidth:ve,setPolygonOffset:St,setScissorTest:Yt,activeTexture:Oe,bindTexture:Ae,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:H,texImage2D:Tt,texImage3D:st,updateUBOMapping:At,uniformBlockBinding:ut,texStorage2D:ot,texStorage3D:Et,texSubImage2D:Z,texSubImage3D:et,compressedTexSubImage2D:$,compressedTexSubImage3D:Rt,scissor:dt,viewport:Ft,reset:qt}}function o1(n,t,e,i,s,r,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new zt,f=new WeakMap,d,o=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,S){return l?new OffscreenCanvas(I,S):bs("canvas")}function x(I,S,H){let Z=1,et=Ae(I);if((et.width>H||et.height>H)&&(Z=H/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(Z*et.width),Rt=Math.floor(Z*et.height);d===void 0&&(d=p($,Rt));let ot=S?p($,Rt):d;return ot.width=$,ot.height=Rt,ot.getContext("2d").drawImage(I,0,0,$,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Rt+")."),ot}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,S,H,Z,et=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=S;if(S===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),S===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let Rt=et?ur:ne.getTransfer(Z);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Rt===le?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(I,S){let H;return I?S===null||S===Ai||S===Ns?H=n.DEPTH24_STENCIL8:S===Dn?H=n.DEPTH32F_STENCIL8:S===Ds&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ai||S===Ns?H=n.DEPTH_COMPONENT24:S===Dn?H=n.DEPTH_COMPONENT32F:S===Ds&&(H=n.DEPTH_COMPONENT16),H}function w(I,S){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){let S=I.target;S.removeEventListener("dispose",E),C(S),S.isVideoTexture&&f.delete(S)}function T(I){let S=I.target;S.removeEventListener("dispose",T),b(S)}function C(I){let S=i.get(I);if(S.__webglInit===void 0)return;let H=I.source,Z=o.get(H);if(Z){let et=Z[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(I),Object.keys(Z).length===0&&o.delete(H)}i.remove(I)}function M(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let H=I.source,Z=o.get(H);delete Z[S.__cacheKey],a.memory.textures--}function b(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let et=0;et<S.__webglFramebuffer[Z].length;et++)n.deleteFramebuffer(S.__webglFramebuffer[Z][et]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=I.textures;for(let Z=0,et=H.length;Z<et;Z++){let $=i.get(H[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(H[Z])}i.remove(I)}let R=0;function D(){R=0}function O(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function V(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function X(I,S){let H=i.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,I,S);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function L(I,S){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){J(H,I,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function q(I,S){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){J(H,I,S);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function k(I,S){let H=i.get(I);if(I.version>0&&H.__version!==I.version){tt(H,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let Y={[xi]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[wa]:n.MIRRORED_REPEAT},j={[en]:n.NEAREST,[xu]:n.NEAREST_MIPMAP_NEAREST,[Ur]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[ao]:n.LINEAR_MIPMAP_NEAREST,[kn]:n.LINEAR_MIPMAP_LINEAR},yt={[Mu]:n.NEVER,[Au]:n.ALWAYS,[bu]:n.LESS,[oc]:n.LEQUAL,[Su]:n.EQUAL,[Tu]:n.GEQUAL,[Eu]:n.GREATER,[wu]:n.NOTEQUAL};function Pt(I,S){if(S.type===Dn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fn||S.magFilter===ao||S.magFilter===Ur||S.magFilter===kn||S.minFilter===fn||S.minFilter===ao||S.minFilter===Ur||S.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Y[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Y[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Y[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,j[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,j[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==Ur&&S.minFilter!==kn||S.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function wt(I,S){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",E));let Z=S.source,et=o.get(Z);et===void 0&&(et={},o.set(Z,et));let $=V(S);if($!==I.__cacheKey){et[$]===void 0&&(et[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[$].usedTimes++;let Rt=et[I.__cacheKey];Rt!==void 0&&(et[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(S)),I.__cacheKey=$,I.__webglTexture=et[$].texture}return H}function Qt(I,S,H){return Math.floor(Math.floor(I/H)/S)}function ee(I,S,H,Z){let $=I.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,Z,S.data);else{$.sort((st,dt)=>st.start-dt.start);let Rt=0;for(let st=1;st<$.length;st++){let dt=$[Rt],Ft=$[st],At=dt.start+dt.count,ut=Qt(Ft.start,S.width,4),qt=Qt(dt.start,S.width,4);Ft.start<=At+1&&ut===qt&&Qt(Ft.start+Ft.count-1,S.width,4)===ut?dt.count=Math.max(dt.count,Ft.start+Ft.count-dt.start):(++Rt,$[Rt]=Ft)}$.length=Rt+1;let ot=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),Tt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let st=0,dt=$.length;st<dt;st++){let Ft=$[st],At=Math.floor(Ft.start/4),ut=Math.ceil(Ft.count/4),qt=At%S.width,F=Math.floor(At/S.width),rt=ut,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,qt,F,rt,ct,H,Z,S.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function J(I,S,H){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);let et=wt(I,S),$=S.source;e.bindTexture(Z,I.__webglTexture,n.TEXTURE0+H);let Rt=i.get($);if($.version!==Rt.__version||et===!0){e.activeTexture(n.TEXTURE0+H);let ot=ne.getPrimaries(ne.workingColorSpace),Et=S.colorSpace===ii?null:ne.getPrimaries(S.colorSpace),Tt=S.colorSpace===ii||ot===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let st=x(S.image,!1,s.maxTextureSize);st=Oe(S,st);let dt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),At=_(S.internalFormat,dt,Ft,S.colorSpace,S.isVideoTexture);Pt(Z,S);let ut,qt=S.mipmaps,F=S.isVideoTexture!==!0,rt=Rt.__version===void 0||et===!0,ct=$.dataReady,_t=w(S,st);if(S.isDepthTexture)At=v(S.format===Fs,S.type),rt&&(F?e.texStorage2D(n.TEXTURE_2D,1,At,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,At,st.width,st.height,0,dt,Ft,null));else if(S.isDataTexture)if(qt.length>0){F&&rt&&e.texStorage2D(n.TEXTURE_2D,_t,At,qt[0].width,qt[0].height);for(let nt=0,Q=qt.length;nt<Q;nt++)ut=qt[nt],F?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,nt,At,ut.width,ut.height,0,dt,Ft,ut.data);S.generateMipmaps=!1}else F?(rt&&e.texStorage2D(n.TEXTURE_2D,_t,At,st.width,st.height),ct&&ee(S,st,dt,Ft)):e.texImage2D(n.TEXTURE_2D,0,At,st.width,st.height,0,dt,Ft,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){F&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,At,qt[0].width,qt[0].height,st.depth);for(let nt=0,Q=qt.length;nt<Q;nt++)if(ut=qt[nt],S.format!==bn)if(dt!==null)if(F){if(ct)if(S.layerUpdates.size>0){let Mt=dc(ut.width,ut.height,S.format,S.type);for(let Gt of S.layerUpdates){let pe=ut.data.subarray(Gt*Mt/ut.data.BYTES_PER_ELEMENT,(Gt+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Gt,ut.width,ut.height,1,dt,pe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,st.depth,dt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,At,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,st.depth,dt,Ft,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,At,ut.width,ut.height,st.depth,0,dt,Ft,ut.data)}else{F&&rt&&e.texStorage2D(n.TEXTURE_2D,_t,At,qt[0].width,qt[0].height);for(let nt=0,Q=qt.length;nt<Q;nt++)ut=qt[nt],S.format!==bn?dt!==null?F?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,At,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,nt,At,ut.width,ut.height,0,dt,Ft,ut.data)}else if(S.isDataArrayTexture)if(F){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,At,st.width,st.height,st.depth),ct)if(S.layerUpdates.size>0){let nt=dc(st.width,st.height,S.format,S.type);for(let Q of S.layerUpdates){let Mt=st.data.subarray(Q*nt/st.data.BYTES_PER_ELEMENT,(Q+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,dt,Ft,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,Ft,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,st.width,st.height,st.depth,0,dt,Ft,st.data);else if(S.isData3DTexture)F?(rt&&e.texStorage3D(n.TEXTURE_3D,_t,At,st.width,st.height,st.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,Ft,st.data)):e.texImage3D(n.TEXTURE_3D,0,At,st.width,st.height,st.depth,0,dt,Ft,st.data);else if(S.isFramebufferTexture){if(rt)if(F)e.texStorage2D(n.TEXTURE_2D,_t,At,st.width,st.height);else{let nt=st.width,Q=st.height;for(let Mt=0;Mt<_t;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,At,nt,Q,0,dt,Ft,null),nt>>=1,Q>>=1}}else if(qt.length>0){if(F&&rt){let nt=Ae(qt[0]);e.texStorage2D(n.TEXTURE_2D,_t,At,nt.width,nt.height)}for(let nt=0,Q=qt.length;nt<Q;nt++)ut=qt[nt],F?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,dt,Ft,ut):e.texImage2D(n.TEXTURE_2D,nt,At,dt,Ft,ut);S.generateMipmaps=!1}else if(F){if(rt){let nt=Ae(st);e.texStorage2D(n.TEXTURE_2D,_t,At,nt.width,nt.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ft,st)}else e.texImage2D(n.TEXTURE_2D,0,At,dt,Ft,st);g(S)&&m(Z),Rt.__version=$.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function tt(I,S,H){if(S.image.length!==6)return;let Z=wt(I,S),et=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let $=i.get(et);if(et.version!==$.__version||Z===!0){e.activeTexture(n.TEXTURE0+H);let Rt=ne.getPrimaries(ne.workingColorSpace),ot=S.colorSpace===ii?null:ne.getPrimaries(S.colorSpace),Et=S.colorSpace===ii||Rt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Tt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let Q=0;Q<6;Q++)!Tt&&!st?dt[Q]=x(S.image[Q],!0,s.maxCubemapSize):dt[Q]=st?S.image[Q].image:S.image[Q],dt[Q]=Oe(S,dt[Q]);let Ft=dt[0],At=r.convert(S.format,S.colorSpace),ut=r.convert(S.type),qt=_(S.internalFormat,At,ut,S.colorSpace),F=S.isVideoTexture!==!0,rt=$.__version===void 0||Z===!0,ct=et.dataReady,_t=w(S,Ft);Pt(n.TEXTURE_CUBE_MAP,S);let nt;if(Tt){F&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,qt,Ft.width,Ft.height);for(let Q=0;Q<6;Q++){nt=dt[Q].mipmaps;for(let Mt=0;Mt<nt.length;Mt++){let Gt=nt[Mt];S.format!==bn?At!==null?F?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,Gt.width,Gt.height,At,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,qt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,Gt.width,Gt.height,At,ut,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,qt,Gt.width,Gt.height,0,At,ut,Gt.data)}}}else{if(nt=S.mipmaps,F&&rt){nt.length>0&&_t++;let Q=Ae(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,dt[Q].width,dt[Q].height,At,ut,dt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,dt[Q].width,dt[Q].height,0,At,ut,dt[Q].data);for(let Mt=0;Mt<nt.length;Mt++){let pe=nt[Mt].image[Q].image;F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,pe.width,pe.height,At,ut,pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,qt,pe.width,pe.height,0,At,ut,pe.data)}}else{F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,At,ut,dt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,At,ut,dt[Q]);for(let Mt=0;Mt<nt.length;Mt++){let Gt=nt[Mt];F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,At,ut,Gt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,qt,At,ut,Gt.image[Q])}}}g(S)&&m(n.TEXTURE_CUBE_MAP),$.__version=et.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function xt(I,S,H,Z,et,$){let Rt=r.convert(H.format,H.colorSpace),ot=r.convert(H.type),Et=_(H.internalFormat,Rt,ot,H.colorSpace),Tt=i.get(S),st=i.get(H);if(st.__renderTarget=S,!Tt.__hasExternalTextures){let dt=Math.max(1,S.width>>$),Ft=Math.max(1,S.height>>$);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,$,Et,dt,Ft,S.depth,0,Rt,ot,null):e.texImage2D(et,$,Et,dt,Ft,0,Rt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),St(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,et,st.__webglTexture,0,ve(S)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,et,st.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(I,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let Z=S.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,$=v(S.stencilBuffer,et),Rt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=ve(S);St(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,$,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,$,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,I)}else{let Z=S.textures;for(let et=0;et<Z.length;et++){let $=Z[et],Rt=r.convert($.format,$.colorSpace),ot=r.convert($.type),Et=_($.internalFormat,Rt,ot,$.colorSpace),Tt=ve(S);H&&St(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,Et,S.width,S.height):St(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,Et,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Et,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let et=Z.__webglTexture,$=ve(S);if(S.depthTexture.format===Ms)St(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(S.depthTexture.format===Fs)St(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function te(I){let S=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=Z}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?Ct(S.__webglFramebuffer[0],I):Ct(S.__webglFramebuffer,I)}else if(H){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),kt(S.__webglDepthbuffer[Z],I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,$)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),kt(S.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function We(I,S,H){let Z=i.get(I);S!==void 0&&xt(Z.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&te(I)}function P(I){let S=I.texture,H=i.get(I),Z=i.get(S);I.addEventListener("dispose",T);let et=I.textures,$=I.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,a.memory.textures++),$){H.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[ot]=[];for(let Et=0;Et<S.mipmaps.length;Et++)H.__webglFramebuffer[ot][Et]=n.createFramebuffer()}else H.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)H.__webglFramebuffer[ot]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let ot=0,Et=et.length;ot<Et;ot++){let Tt=i.get(et[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&St(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ot=0;ot<et.length;ot++){let Et=et[ot];H.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ot]);let Tt=r.convert(Et.format,Et.colorSpace),st=r.convert(Et.type),dt=_(Et.internalFormat,Tt,st,Et.colorSpace,I.isXRRenderTarget===!0),Ft=ve(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,dt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,H.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Pt(n.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)xt(H.__webglFramebuffer[ot][Et],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et);else xt(H.__webglFramebuffer[ot],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(S)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ot=0,Et=et.length;ot<Et;ot++){let Tt=et[ot],st=i.get(Tt),dt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),Pt(dt,Tt),xt(H.__webglFramebuffer,I,Tt,n.COLOR_ATTACHMENT0+ot,dt,0),g(Tt)&&m(dt)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),Pt(ot,S),S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)xt(H.__webglFramebuffer[Et],I,S,n.COLOR_ATTACHMENT0,ot,Et);else xt(H.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,ot,0);g(S)&&m(ot),e.unbindTexture()}I.depthBuffer&&te(I)}function ye(I){let S=I.textures;for(let H=0,Z=S.length;H<Z;H++){let et=S[H];if(g(et)){let $=y(I),Rt=i.get(et).__webglTexture;e.bindTexture($,Rt),m($),e.unbindTexture()}}}let Xt=[],Ot=[];function bt(I){if(I.samples>0){if(St(I)===!1){let S=I.textures,H=I.width,Z=I.height,et=n.COLOR_BUFFER_BIT,$=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(I),ot=S.length>1;if(ot)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Et=I.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let st=i.get(S[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,H,Z,0,0,H,Z,et,n.NEAREST),h===!0&&(Xt.length=0,Ot.length=0,Xt.push(n.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Xt.push($),Ot.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let st=i.get(S[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ve(I){return Math.min(s.maxSamples,I.samples)}function St(I){let S=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Yt(I){let S=a.render.frame;f.get(I)!==S&&(f.set(I,S),I.update())}function Oe(I,S){let H=I.colorSpace,Z=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Bi&&H!==ii&&(ne.getTransfer(H)===le?(Z!==bn||et!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=L,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=We,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=St}function l1(n,t){function e(i,s=ii){let r,a=ne.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===lo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===co)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ic)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tc)return n.BYTE;if(i===ec)return n.SHORT;if(i===Ds)return n.UNSIGNED_SHORT;if(i===oo)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===Us)return n.HALF_FLOAT;if(i===sc)return n.ALPHA;if(i===rc)return n.RGB;if(i===bn)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===ho)return n.RED;if(i===uo)return n.RED_INTEGER;if(i===ac)return n.RG;if(i===fo)return n.RG_INTEGER;if(i===po)return n.RGBA_INTEGER;if(i===Nr||i===Fr||i===Or||i===Br)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mo||i===go||i===xo||i===_o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yo||i===vo||i===Mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yo||i===vo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bo||i===So||i===Eo||i===wo||i===To||i===Ao||i===Ro||i===Co||i===Io||i===Po||i===Lo||i===Do||i===Uo||i===No)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===So)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===To)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ro)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Co)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Io)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Do)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===No)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===Oo||i===Bo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fo)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zo||i===ko||i===Ho||i===Vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pn({vertexShader:c1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends Qn{constructor(t,e){super();let i=this,s=null,r=1,a=null,c="local-floor",h=1,u=null,f=null,d=null,o=null,l=null,p=null,x=typeof XRWebGLBinding<"u",g=new Tc,m={},y=e.getContextAttributes(),_=null,v=null,w=[],E=[],T=new zt,C=null,M=new Le;M.viewport=new oe;let b=new Le;b.viewport=new oe;let R=[M,b],D=new $a,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=w[J];return tt===void 0&&(tt=new As,w[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=w[J];return tt===void 0&&(tt=new As,w[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=w[J];return tt===void 0&&(tt=new As,w[J]=tt),tt.getHandSpace()};function X(J){let tt=E.indexOf(J.inputSource);if(tt===-1)return;let xt=w[tt];xt!==void 0&&(xt.update(J.inputSource,J.frame,u||a),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",q);for(let J=0;J<w.length;J++){let tt=E[J];tt!==null&&(E[J]=null,w[J].disconnect(tt))}O=null,V=null,g.reset();for(let J in m)delete m[J];t.setRenderTarget(_),l=null,o=null,d=null,s=null,v=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){c=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return o!==null?o:l},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",L),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,kt=null,Ct=null;y.depth&&(Ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?Fs:Ms,kt=y.stencil?Ns:Ai);let te={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};d=this.getBinding(),o=d.createProjectionLayer(te),s.updateRenderState({layers:[o]}),t.setPixelRatio(1),t.setSize(o.textureWidth,o.textureHeight,!1),v=new vn(o.textureWidth,o.textureHeight,{format:bn,type:Ln,depthTexture:new Sr(o.textureWidth,o.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new vn(l.framebufferWidth,l.framebufferHeight,{format:bn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(c),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(J){for(let tt=0;tt<J.removed.length;tt++){let xt=J.removed[tt],kt=E.indexOf(xt);kt>=0&&(E[kt]=null,w[kt].disconnect(xt))}for(let tt=0;tt<J.added.length;tt++){let xt=J.added[tt],kt=E.indexOf(xt);if(kt===-1){for(let te=0;te<w.length;te++)if(te>=E.length){E.push(xt),kt=te;break}else if(E[te]===null){E[te]=xt,kt=te;break}if(kt===-1)break}let Ct=w[kt];Ct&&Ct.connect(xt)}}let k=new U,Y=new U;function j(J,tt,xt){k.setFromMatrixPosition(tt.matrixWorld),Y.setFromMatrixPosition(xt.matrixWorld);let kt=k.distanceTo(Y),Ct=tt.projectionMatrix.elements,te=xt.projectionMatrix.elements,We=Ct[14]/(Ct[10]-1),P=Ct[14]/(Ct[10]+1),ye=(Ct[9]+1)/Ct[5],Xt=(Ct[9]-1)/Ct[5],Ot=(Ct[8]-1)/Ct[0],bt=(te[8]+1)/te[0],ve=We*Ot,St=We*bt,Yt=kt/(-Ot+bt),Oe=Yt*-Ot;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Oe),J.translateZ(Yt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ct[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Ae=We+Yt,I=P+Yt,S=ve-Oe,H=St+(kt-Oe),Z=ye*P/I*Ae,et=Xt*P/I*Ae;J.projectionMatrix.makePerspective(S,H,Z,et,Ae,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function yt(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,xt=J.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),D.near=b.near=M.near=tt,D.far=b.far=M.far=xt,(O!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,V=D.far),D.layers.mask=J.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let kt=J.parent,Ct=D.cameras;yt(D,kt);for(let te=0;te<Ct.length;te++)yt(Ct[te],kt);Ct.length===2?j(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),Pt(J,D,kt)};function Pt(J,tt,xt){xt===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ra*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(o===null&&l===null))return h},this.setFoveation=function(J){h=J,o!==null&&(o.fixedFoveation=J),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(J){return m[J]};let wt=null;function Qt(J,tt){if(f=tt.getViewerPose(u||a),p=tt,f!==null){let xt=f.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let kt=!1;xt.length!==D.cameras.length&&(D.cameras.length=0,kt=!0);for(let P=0;P<xt.length;P++){let ye=xt[P],Xt=null;if(l!==null)Xt=l.getViewport(ye);else{let bt=d.getViewSubImage(o,ye);Xt=bt.viewport,P===0&&(t.setRenderTargetTextures(v,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(v))}let Ot=R[P];Ot===void 0&&(Ot=new Le,Ot.layers.enable(P),Ot.viewport=new oe,R[P]=Ot),Ot.matrix.fromArray(ye.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(ye.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),P===0&&(D.matrix.copy(Ot.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),kt===!0&&D.cameras.push(Ot)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let P=d.getDepthInformation(xt[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let P=0;P<xt.length;P++){let ye=xt[P].camera;if(ye){let Xt=m[ye];Xt||(Xt=new Er,m[ye]=Xt);let Ot=d.getCameraImage(ye);Xt.sourceTexture=Ot}}}}for(let xt=0;xt<w.length;xt++){let kt=E[xt],Ct=w[xt];kt!==null&&Ct!==void 0&&Ct.update(kt,tt,u||a)}wt&&wt(J,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),p=null}let ee=new sf;ee.setAnimationLoop(Qt),this.setAnimationLoop=function(J){wt=J},this.dispose=function(){}}},$i=new ke,u1=new ie;function f1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,hc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),o(g,m),m.isMeshPhysicalMaterial&&l(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?h(g,m,y,_):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,$i.copy(v),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),g.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler($i)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function h(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function o(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function d1(n,t,e,i){let s={},r={},a=[],c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function u(y,_){let v=s[y.id];v===void 0&&(p(y),v=f(y),s[y.id]=v,y.addEventListener("dispose",g));let w=_.program;i.updateUBOMapping(y,w);let E=t.render.frame;r[y.id]!==E&&(o(y),r[y.id]=E)}function f(y){let _=d();y.__bindingPointIndex=_;let v=n.createBuffer(),w=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function d(){for(let y=0;y<c;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function o(y){let _=s[y.id],v=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,b=C.length;M<b;M++){let R=C[M];if(l(R,E,M,w)===!0){let D=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],V=0;for(let X=0;X<O.length;X++){let L=O[X],q=x(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,D+V,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(y,_,v,w){let E=y.value,T=_+"_"+v;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{let C=w[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return w[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function p(y){let _=y.uniforms,v=0,w=16;for(let T=0,C=_.length;T<C;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,R=M.length;b<R;b++){let D=M[b],O=Array.isArray(D.value)?D.value:[D.value];for(let V=0,X=O.length;V<X;V++){let L=O[V],q=x(L),k=v%w,Y=k%q.boundary,j=k+Y;v+=Y,j!==0&&w-j<q.storage&&(v+=w-j),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=q.storage}}}let E=v%w;return E>0&&(v+=w-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:h,update:u,dispose:m}}var $o=class{constructor(t={}){let{canvas:e=Ru(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:o=!1}=t;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=Pe;let E=0,T=0,C=null,M=-1,b=null,R=new oe,D=new oe,O=null,V=new Ut(0),X=0,L=e.width,q=e.height,k=1,Y=null,j=null,yt=new oe(0,0,L,q),Pt=new oe(0,0,L,q),wt=!1,Qt=new Cs,ee=!1,J=!1,tt=new ie,xt=new U,kt=new oe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function We(){return C===null?k:1}let P=i;function ye(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",nt,!1),P===null){let B="webgl2";if(P=ye(B,A),P===null)throw ye(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Xt,Ot,bt,ve,St,Yt,Oe,Ae,I,S,H,Z,et,$,Rt,ot,Et,Tt,st,dt,Ft,At,ut,qt;function F(){Xt=new P0(P),Xt.init(),At=new l1(P,Xt),Ot=new E0(P,Xt,t,At),bt=new a1(P,Xt),Ot.reversedDepthBuffer&&o&&bt.buffers.depth.setReversed(!0),ve=new U0(P),St=new Yg,Yt=new o1(P,Xt,bt,St,Ot,At,ve),Oe=new T0(v),Ae=new I0(v),I=new kd(P),ut=new b0(P,I),S=new L0(P,I,ve,ut),H=new F0(P,S,I,ve),st=new N0(P,Ot,Yt),ot=new w0(St),Z=new qg(v,Oe,Ae,Xt,Ot,ut,ot),et=new f1(v,St),$=new Zg,Rt=new e1(Xt),Tt=new M0(v,Oe,Ae,bt,H,l,h),Et=new s1(v,H,Ot),qt=new d1(P,ve,Ot,bt),dt=new S0(P,Xt,ve),Ft=new D0(P,Xt,ve),ve.programs=Z.programs,v.capabilities=Ot,v.extensions=Xt,v.properties=St,v.renderLists=$,v.shadowMap=Et,v.state=bt,v.info=ve}F();let rt=new Ac(v,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=Xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(L,q,!1))},this.getSize=function(A){return A.set(L,q)},this.setSize=function(A,B,G=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=A,q=B,e.width=Math.floor(A*k),e.height=Math.floor(B*k),G===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(L*k,q*k).floor()},this.setDrawingBufferSize=function(A,B,G){L=A,q=B,k=G,e.width=Math.floor(A*G),e.height=Math.floor(B*G),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(yt)},this.setViewport=function(A,B,G,W){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,B,G,W),bt.viewport(R.copy(yt).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(Pt)},this.setScissor=function(A,B,G,W){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,B,G,W),bt.scissor(D.copy(Pt).multiplyScalar(k).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(A){bt.setScissorTest(wt=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){j=A},this.getClearColor=function(A){return A.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,G=!0){let W=0;if(A){let z=!1;if(C!==null){let it=C.texture.format;z=it===po||it===fo||it===uo}if(z){let it=C.texture.type,ft=it===Ln||it===Ai||it===Ds||it===Ns||it===lo||it===co,vt=Tt.getClearColor(),mt=Tt.getClearAlpha(),Nt=vt.r,Bt=vt.g,Lt=vt.b;ft?(p[0]=Nt,p[1]=Bt,p[2]=Lt,p[3]=mt,P.clearBufferuiv(P.COLOR,0,p)):(x[0]=Nt,x[1]=Bt,x[2]=Lt,x[3]=mt,P.clearBufferiv(P.COLOR,0,x))}else W|=P.COLOR_BUFFER_BIT}B&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Tt.dispose(),$.dispose(),Rt.dispose(),St.dispose(),Oe.dispose(),Ae.dispose(),H.dispose(),ut.dispose(),qt.dispose(),Z.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Fn),rt.removeEventListener("sessionend",lh),Ci.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=ve.autoReset,B=Et.enabled,G=Et.autoUpdate,W=Et.needsUpdate,z=Et.type;F(),ve.autoReset=A,Et.enabled=B,Et.autoUpdate=G,Et.needsUpdate=W,Et.type=z}function nt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Q(A){let B=A.target;B.removeEventListener("dispose",Q),Mt(B)}function Mt(A){Gt(A),St.remove(A)}function Gt(A){let B=St.get(A).programs;B!==void 0&&(B.forEach(function(G){Z.releaseProgram(G)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,G,W,z,it){B===null&&(B=Ct);let ft=z.isMesh&&z.matrixWorld.determinant()<0,vt=td(A,B,G,W,z);bt.setMaterial(W,ft);let mt=G.index,Nt=1;if(W.wireframe===!0){if(mt=S.getWireframeAttribute(G),mt===void 0)return;Nt=2}let Bt=G.drawRange,Lt=G.attributes.position,Zt=Bt.start*Nt,ce=(Bt.start+Bt.count)*Nt;it!==null&&(Zt=Math.max(Zt,it.start*Nt),ce=Math.min(ce,(it.start+it.count)*Nt)),mt!==null?(Zt=Math.max(Zt,0),ce=Math.min(ce,mt.count)):Lt!=null&&(Zt=Math.max(Zt,0),ce=Math.min(ce,Lt.count));let Te=ce-Zt;if(Te<0||Te===1/0)return;ut.setup(z,W,vt,G,mt);let ge,fe=dt;if(mt!==null&&(ge=I.get(mt),fe=Ft,fe.setIndex(ge)),z.isMesh)W.wireframe===!0?(bt.setLineWidth(W.wireframeLinewidth*We()),fe.setMode(P.LINES)):fe.setMode(P.TRIANGLES);else if(z.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),bt.setLineWidth(Dt*We()),z.isLineSegments?fe.setMode(P.LINES):z.isLineLoop?fe.setMode(P.LINE_LOOP):fe.setMode(P.LINE_STRIP)}else z.isPoints?fe.setMode(P.POINTS):z.isSprite&&fe.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))fe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Dt=z._multiDrawStarts,be=z._multiDrawCounts,re=z._multiDrawCount,ln=mt?I.get(mt).bytesPerElement:1,es=St.get(W).currentProgram.getUniforms();for(let cn=0;cn<re;cn++)es.setValue(P,"_gl_DrawID",cn),fe.render(Dt[cn]/ln,be[cn])}else if(z.isInstancedMesh)fe.renderInstances(Zt,Te,z.count);else if(G.isInstancedBufferGeometry){let Dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,be=Math.min(G.instanceCount,Dt);fe.renderInstances(Zt,Te,be)}else fe.render(Zt,Te)};function pe(A,B,G){A.transparent===!0&&A.side===He&&A.forceSinglePass===!1?(A.side=je,A.needsUpdate=!0,Jr(A,B,G),A.side=jn,A.needsUpdate=!0,Jr(A,B,G),A.side=He):Jr(A,B,G)}this.compile=function(A,B,G=null){G===null&&(G=A),m=Rt.get(G),m.init(B),_.push(m),G.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),A!==G&&A.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();let W=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let it=z.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let vt=it[ft];pe(vt,G,z),W.add(vt)}else pe(it,G,z),W.add(it)}),m=_.pop(),W},this.compileAsync=function(A,B,G=null){let W=this.compile(A,B,G);return new Promise(z=>{function it(){if(W.forEach(function(ft){St.get(ft).currentProgram.isReady()&&W.delete(ft)}),W.size===0){z(A);return}setTimeout(it,10)}Xt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ae=null;function Wn(A){ae&&ae(A)}function Fn(){Ci.stop()}function lh(){Ci.start()}let Ci=new sf;Ci.setAnimationLoop(Wn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(A){ae=A,rt.setAnimationLoop(A),A===null?Ci.stop():Ci.start()},rt.addEventListener("sessionstart",Fn),rt.addEventListener("sessionend",lh),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,B,C),m=Rt.get(A,_.length),m.init(B),_.push(m),tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Qt.setFromProjectionMatrix(tt,An,B.reversedDepth),J=this.localClippingEnabled,ee=ot.init(this.clippingPlanes,J),g=$.get(A,y.length),g.init(),y.push(g),rt.enabled===!0&&rt.isPresenting===!0){let it=v.xr.getDepthSensingMesh();it!==null&&fl(it,B,-1/0,v.sortObjects)}fl(A,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Y,j),te=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,te&&Tt.addToRenderList(g,A),this.info.render.frame++,ee===!0&&ot.beginShadows();let G=m.state.shadowsArray;Et.render(G,A,B),ee===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,z=g.transmissive;if(m.setupLights(),B.isArrayCamera){let it=B.cameras;if(z.length>0)for(let ft=0,vt=it.length;ft<vt;ft++){let mt=it[ft];hh(W,z,A,mt)}te&&Tt.render(A);for(let ft=0,vt=it.length;ft<vt;ft++){let mt=it[ft];ch(g,A,mt,mt.viewport)}}else z.length>0&&hh(W,z,A,B),te&&Tt.render(A),ch(g,A,B);C!==null&&T===0&&(Yt.updateMultisampleRenderTarget(C),Yt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,B),ut.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],ee===!0&&ot.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function fl(A,B,G,W){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Qt.intersectsSprite(A)){W&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(tt);let ft=H.update(A),vt=A.material;vt.visible&&g.push(A,ft,vt,G,kt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Qt.intersectsObject(A))){let ft=H.update(A),vt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),kt.copy(ft.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(tt)),Array.isArray(vt)){let mt=ft.groups;for(let Nt=0,Bt=mt.length;Nt<Bt;Nt++){let Lt=mt[Nt],Zt=vt[Lt.materialIndex];Zt&&Zt.visible&&g.push(A,ft,Zt,G,kt.z,Lt)}}else vt.visible&&g.push(A,ft,vt,G,kt.z,null)}}let it=A.children;for(let ft=0,vt=it.length;ft<vt;ft++)fl(it[ft],B,G,W)}function ch(A,B,G,W){let z=A.opaque,it=A.transmissive,ft=A.transparent;m.setupLightsView(G),ee===!0&&ot.setGlobalState(v.clippingPlanes,G),W&&bt.viewport(R.copy(W)),z.length>0&&Zr(z,B,G),it.length>0&&Zr(it,B,G),ft.length>0&&Zr(ft,B,G),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function hh(A,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new vn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Us:Ln,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let it=m.state.transmissionRenderTarget[W.id],ft=W.viewport||R;it.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);let vt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Nt=v.getActiveMipmapLevel();v.setRenderTarget(it),v.getClearColor(V),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),te&&Tt.render(G);let Bt=v.toneMapping;v.toneMapping=ni;let Lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),ee===!0&&ot.setGlobalState(v.clippingPlanes,W),Zr(A,G,W),Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ce=0,Te=B.length;ce<Te;ce++){let ge=B[ce],fe=ge.object,Dt=ge.geometry,be=ge.material,re=ge.group;if(be.side===He&&fe.layers.test(W.layers)){let ln=be.side;be.side=je,be.needsUpdate=!0,uh(fe,G,W,Dt,be,re),be.side=ln,be.needsUpdate=!0,Zt=!0}}Zt===!0&&(Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it))}v.setRenderTarget(vt,mt,Nt),v.setClearColor(V,X),Lt!==void 0&&(W.viewport=Lt),v.toneMapping=Bt}function Zr(A,B,G){let W=B.isScene===!0?B.overrideMaterial:null;for(let z=0,it=A.length;z<it;z++){let ft=A[z],vt=ft.object,mt=ft.geometry,Nt=ft.group,Bt=ft.material;Bt.allowOverride===!0&&W!==null&&(Bt=W),vt.layers.test(G.layers)&&uh(vt,B,G,mt,Bt,Nt)}}function uh(A,B,G,W,z,it){A.onBeforeRender(v,B,G,W,z,it),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(v,B,G,W,A,it),z.transparent===!0&&z.side===He&&z.forceSinglePass===!1?(z.side=je,z.needsUpdate=!0,v.renderBufferDirect(G,B,W,z,A,it),z.side=jn,z.needsUpdate=!0,v.renderBufferDirect(G,B,W,z,A,it),z.side=He):v.renderBufferDirect(G,B,W,z,A,it),A.onAfterRender(v,B,G,W,z,it)}function Jr(A,B,G){B.isScene!==!0&&(B=Ct);let W=St.get(A),z=m.state.lights,it=m.state.shadowsArray,ft=z.state.version,vt=Z.getParameters(A,z.state,it,B,G),mt=Z.getProgramCacheKey(vt),Nt=W.programs;W.environment=A.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(A.isMeshStandardMaterial?Ae:Oe).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Nt===void 0&&(A.addEventListener("dispose",Q),Nt=new Map,W.programs=Nt);let Bt=Nt.get(mt);if(Bt!==void 0){if(W.currentProgram===Bt&&W.lightsStateVersion===ft)return dh(A,vt),Bt}else vt.uniforms=Z.getUniforms(A),A.onBeforeCompile(vt,v),Bt=Z.acquireProgram(vt,mt),Nt.set(mt,Bt),W.uniforms=vt.uniforms;let Lt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=ot.uniform),dh(A,vt),W.needsLights=nd(A),W.lightsStateVersion=ft,W.needsLights&&(Lt.ambientLightColor.value=z.state.ambient,Lt.lightProbe.value=z.state.probe,Lt.directionalLights.value=z.state.directional,Lt.directionalLightShadows.value=z.state.directionalShadow,Lt.spotLights.value=z.state.spot,Lt.spotLightShadows.value=z.state.spotShadow,Lt.rectAreaLights.value=z.state.rectArea,Lt.ltc_1.value=z.state.rectAreaLTC1,Lt.ltc_2.value=z.state.rectAreaLTC2,Lt.pointLights.value=z.state.point,Lt.pointLightShadows.value=z.state.pointShadow,Lt.hemisphereLights.value=z.state.hemi,Lt.directionalShadowMap.value=z.state.directionalShadowMap,Lt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Lt.spotShadowMap.value=z.state.spotShadowMap,Lt.spotLightMatrix.value=z.state.spotLightMatrix,Lt.spotLightMap.value=z.state.spotLightMap,Lt.pointShadowMap.value=z.state.pointShadowMap,Lt.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Bt,W.uniformsList=null,Bt}function fh(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=zs.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function dh(A,B){let G=St.get(A);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function td(A,B,G,W,z){B.isScene!==!0&&(B=Ct),Yt.resetTextureUnits();let it=B.fog,ft=W.isMeshStandardMaterial?B.environment:null,vt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Bi,mt=(W.isMeshStandardMaterial?Ae:Oe).get(W.envMap||ft),Nt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,ce=!!G.morphAttributes.color,Te=ni;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=v.toneMapping);let ge=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,fe=ge!==void 0?ge.length:0,Dt=St.get(W),be=m.state.lights;if(ee===!0&&(J===!0||A!==b)){let Je=A===b&&W.id===M;ot.setState(W,A,Je)}let re=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==be.state.version||Dt.outputColorSpace!==vt||z.isBatchedMesh&&Dt.batching===!1||!z.isBatchedMesh&&Dt.batching===!0||z.isBatchedMesh&&Dt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Dt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Dt.instancing===!1||!z.isInstancedMesh&&Dt.instancing===!0||z.isSkinnedMesh&&Dt.skinning===!1||!z.isSkinnedMesh&&Dt.skinning===!0||z.isInstancedMesh&&Dt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Dt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Dt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Dt.instancingMorph===!1&&z.morphTexture!==null||Dt.envMap!==mt||W.fog===!0&&Dt.fog!==it||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ot.numPlanes||Dt.numIntersection!==ot.numIntersection)||Dt.vertexAlphas!==Nt||Dt.vertexTangents!==Bt||Dt.morphTargets!==Lt||Dt.morphNormals!==Zt||Dt.morphColors!==ce||Dt.toneMapping!==Te||Dt.morphTargetsCount!==fe)&&(re=!0):(re=!0,Dt.__version=W.version);let ln=Dt.currentProgram;re===!0&&(ln=Jr(W,B,z));let es=!1,cn=!1,Qs=!1,Se=ln.getUniforms(),xn=Dt.uniforms;if(bt.useProgram(ln.program)&&(es=!0,cn=!0,Qs=!0),W.id!==M&&(M=W.id,cn=!0),es||b!==A){bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Se.setValue(P,"projectionMatrix",A.projectionMatrix),Se.setValue(P,"viewMatrix",A.matrixWorldInverse);let tn=Se.map.cameraPosition;tn!==void 0&&tn.setValue(P,xt.setFromMatrixPosition(A.matrixWorld)),Ot.logarithmicDepthBuffer&&Se.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Se.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,cn=!0,Qs=!0)}if(z.isSkinnedMesh){Se.setOptional(P,z,"bindMatrix"),Se.setOptional(P,z,"bindMatrixInverse");let Je=z.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Se.setValue(P,"boneTexture",Je.boneTexture,Yt))}z.isBatchedMesh&&(Se.setOptional(P,z,"batchingTexture"),Se.setValue(P,"batchingTexture",z._matricesTexture,Yt),Se.setOptional(P,z,"batchingIdTexture"),Se.setValue(P,"batchingIdTexture",z._indirectTexture,Yt),Se.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Se.setValue(P,"batchingColorTexture",z._colorsTexture,Yt));let _n=G.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&st.update(z,G,ln),(cn||Dt.receiveShadow!==z.receiveShadow)&&(Dt.receiveShadow=z.receiveShadow,Se.setValue(P,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(xn.envMap.value=mt,xn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(xn.envMapIntensity.value=B.environmentIntensity),cn&&(Se.setValue(P,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&ed(xn,Qs),it&&W.fog===!0&&et.refreshFogUniforms(xn,it),et.refreshMaterialUniforms(xn,W,k,q,m.state.transmissionRenderTarget[A.id]),zs.upload(P,fh(Dt),xn,Yt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(zs.upload(P,fh(Dt),xn,Yt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Se.setValue(P,"center",z.center),Se.setValue(P,"modelViewMatrix",z.modelViewMatrix),Se.setValue(P,"normalMatrix",z.normalMatrix),Se.setValue(P,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Je=W.uniformsGroups;for(let tn=0,dl=Je.length;tn<dl;tn++){let Ii=Je[tn];qt.update(Ii,ln),qt.bind(Ii,ln)}}return ln}function ed(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function nd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,B,G){let W=St.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),St.get(A.texture).__webglTexture=B,St.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let G=St.get(A);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};let id=P.createFramebuffer();this.setRenderTarget=function(A,B=0,G=0){C=A,E=B,T=G;let W=!0,z=null,it=!1,ft=!1;if(A){let mt=St.get(A);if(mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(mt.__webglFramebuffer===void 0)Yt.setupRenderTarget(A);else if(mt.__hasExternalTextures)Yt.rebindTextures(A,St.get(A.texture).__webglTexture,St.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Lt=A.depthTexture;if(mt.__boundDepthTexture!==Lt){if(Lt!==null&&St.has(Lt)&&(A.width!==Lt.image.width||A.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(A)}}let Nt=A.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ft=!0);let Bt=St.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?z=Bt[B][G]:z=Bt[B],it=!0):A.samples>0&&Yt.useMultisampledRTT(A)===!1?z=St.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[G]:z=Bt,R.copy(A.viewport),D.copy(A.scissor),O=A.scissorTest}else R.copy(yt).multiplyScalar(k).floor(),D.copy(Pt).multiplyScalar(k).floor(),O=wt;if(G!==0&&(z=id),bt.bindFramebuffer(P.FRAMEBUFFER,z)&&W&&bt.drawBuffers(A,z),bt.viewport(R),bt.scissor(D),bt.setScissorTest(O),it){let mt=St.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,mt.__webglTexture,G)}else if(ft){let mt=B;for(let Nt=0;Nt<A.textures.length;Nt++){let Bt=St.get(A.textures[Nt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Nt,Bt.__webglTexture,G,mt)}}else if(A!==null&&G!==0){let mt=St.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(A,B,G,W,z,it,ft,vt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){bt.bindFramebuffer(P.FRAMEBUFFER,mt);try{let Nt=A.textures[vt],Bt=Nt.format,Lt=Nt.type;if(!Ot.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-W&&G>=0&&G<=A.height-z&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt),P.readPixels(B,G,W,z,At.convert(Bt),At.convert(Lt),it))}finally{let Nt=C!==null?St.get(C).__webglFramebuffer:null;bt.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(A,B,G,W,z,it,ft,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(B>=0&&B<=A.width-W&&G>=0&&G<=A.height-z){bt.bindFramebuffer(P.FRAMEBUFFER,mt);let Nt=A.textures[vt],Bt=Nt.format,Lt=Nt.type;if(!Ot.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt),P.readPixels(B,G,W,z,At.convert(Bt),At.convert(Lt),0);let ce=C!==null?St.get(C).__webglFramebuffer:null;bt.bindFramebuffer(P.FRAMEBUFFER,ce);let Te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Cu(P,Te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(Zt),P.deleteSync(Te),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,G=0){let W=Math.pow(2,-G),z=Math.floor(A.image.width*W),it=Math.floor(A.image.height*W),ft=B!==null?B.x:0,vt=B!==null?B.y:0;Yt.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,ft,vt,z,it),bt.unbindTexture()};let sd=P.createFramebuffer(),rd=P.createFramebuffer();this.copyTextureToTexture=function(A,B,G=null,W=null,z=0,it=null){it===null&&(z!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let ft,vt,mt,Nt,Bt,Lt,Zt,ce,Te,ge=A.isCompressedTexture?A.mipmaps[it]:A.image;if(G!==null)ft=G.max.x-G.min.x,vt=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,Nt=G.min.x,Bt=G.min.y,Lt=G.isBox3?G.min.z:0;else{let _n=Math.pow(2,-z);ft=Math.floor(ge.width*_n),vt=Math.floor(ge.height*_n),A.isDataArrayTexture?mt=ge.depth:A.isData3DTexture?mt=Math.floor(ge.depth*_n):mt=1,Nt=0,Bt=0,Lt=0}W!==null?(Zt=W.x,ce=W.y,Te=W.z):(Zt=0,ce=0,Te=0);let fe=At.convert(B.format),Dt=At.convert(B.type),be;B.isData3DTexture?(Yt.setTexture3D(B,0),be=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Yt.setTexture2DArray(B,0),be=P.TEXTURE_2D_ARRAY):(Yt.setTexture2D(B,0),be=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let re=P.getParameter(P.UNPACK_ROW_LENGTH),ln=P.getParameter(P.UNPACK_IMAGE_HEIGHT),es=P.getParameter(P.UNPACK_SKIP_PIXELS),cn=P.getParameter(P.UNPACK_SKIP_ROWS),Qs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ge.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ge.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Lt);let Se=A.isDataArrayTexture||A.isData3DTexture,xn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let _n=St.get(A),Je=St.get(B),tn=St.get(_n.__renderTarget),dl=St.get(Je.__renderTarget);bt.bindFramebuffer(P.READ_FRAMEBUFFER,tn.__webglFramebuffer),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,dl.__webglFramebuffer);for(let Ii=0;Ii<mt;Ii++)Se&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(A).__webglTexture,z,Lt+Ii),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(B).__webglTexture,it,Te+Ii)),P.blitFramebuffer(Nt,Bt,ft,vt,Zt,ce,ft,vt,P.DEPTH_BUFFER_BIT,P.NEAREST);bt.bindFramebuffer(P.READ_FRAMEBUFFER,null),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||St.has(A)){let _n=St.get(A),Je=St.get(B);bt.bindFramebuffer(P.READ_FRAMEBUFFER,sd),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,rd);for(let tn=0;tn<mt;tn++)Se?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_n.__webglTexture,z,Lt+tn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_n.__webglTexture,z),xn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Je.__webglTexture,it,Te+tn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Je.__webglTexture,it),z!==0?P.blitFramebuffer(Nt,Bt,ft,vt,Zt,ce,ft,vt,P.COLOR_BUFFER_BIT,P.NEAREST):xn?P.copyTexSubImage3D(be,it,Zt,ce,Te+tn,Nt,Bt,ft,vt):P.copyTexSubImage2D(be,it,Zt,ce,Nt,Bt,ft,vt);bt.bindFramebuffer(P.READ_FRAMEBUFFER,null),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else xn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(be,it,Zt,ce,Te,ft,vt,mt,fe,Dt,ge.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(be,it,Zt,ce,Te,ft,vt,mt,fe,ge.data):P.texSubImage3D(be,it,Zt,ce,Te,ft,vt,mt,fe,Dt,ge):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,Zt,ce,ft,vt,fe,Dt,ge.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,Zt,ce,ge.width,ge.height,fe,ge.data):P.texSubImage2D(P.TEXTURE_2D,it,Zt,ce,ft,vt,fe,Dt,ge);P.pixelStorei(P.UNPACK_ROW_LENGTH,re),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ln),P.pixelStorei(P.UNPACK_SKIP_PIXELS,es),P.pixelStorei(P.UNPACK_SKIP_ROWS,cn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qs),it===0&&B.generateMipmaps&&P.generateMipmap(be),bt.unbindTexture()},this.initRenderTarget=function(A){St.get(A).__webglFramebuffer===void 0&&Yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Yt.setTextureCube(A,0):A.isData3DTexture?Yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Yt.setTexture2DArray(A,0):Yt.setTexture2D(A,0),bt.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,bt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var p1={ashlar:8,plaster:12,granite:8,pebble:7,octa:12,rock:14,flag:12,tile:10,dirt:14,relief:8,wood:8,water:22,slime:10,grass:18,cobble:13},m1=80,Cc={},g1=new Cr;function Pc(n){if(!Cc[n]){let t=Cc[n]=g1.load(window.FILES?`data:image/jpeg;base64,${window.FILES[`tex/${n}.jpg`]}`:`tex/${n}.jpg`);t.wrapS=t.wrapT=xi,t.colorSpace=Pe,t.anisotropy=4,t.repeat.setScalar(1/8/p1[n])}return Cc[n]}async function cf(n){let t=await fetch(`data/${n}.bin`);if(!t.ok)throw new Error(`Level ${n} did not load (${t.status})`);let e=await t.arrayBuffer(),i=new Uint8Array(e);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),new Ic(e)}var x1=new Uint16Array(256).map((n,t)=>{let e=t/255;return Math.round((e<=.04045?e/12.92:((e+.055)/1.055)**2.4)*65535)}),Lc=(n,t,e)=>Math.abs(e.h-n)>3.1&&(e.h+e.reg[1]<n+6||e.h>n+t-1),Ic=class{constructor(t){let e=new DataView(t).getUint32(0,!0),i=this.J=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e;this.key=i.key,this.rooms=i.rooms,this.regs=i.regs;let r=(a,c)=>{let[h,u]=i.blobs[c];return new a(t,s+h,u/a.BYTES_PER_ELEMENT)};this.pieces=i.pieces.map(a=>({...a,reg:r(Uint16Array,a.grid),fl:r(Uint8Array,a.grid+1),z16:a.zg?r(Int16Array,a.zg[0]):null})),this.group=new De,this.ceil=new De,this.group.add(this.ceil);for(let[a,c]of Object.entries(i.mesh))this.addMesh(a,c,r)}addMesh(t,e,i){let s=i(Int16Array,e.v),r=i(Int16Array,e.v+1),a=i(Uint8Array,e.v+2),c=i(Uint32Array,e.i),h=new Uint16Array(a.length);for(let _=0;_<a.length;_++)h[_]=x1[a[_]];let u=new Ee(s,3),f=new Ee(r,2),d=new Ee(h,3,!0),o=new Uint32Array(c.length),l=new Ee(o,1),p=m1*16,x=0,g=[];for(let[_,v,w]of e.g){let E=new Map;for(let T=v;T<v+w;T+=3){let C=c[T]*3,M=Math.floor(s[C]/p)*4096+Math.floor(s[C+2]/p),b=E.get(M);b||E.set(M,b=[]),b.push(c[T],c[T+1],c[T+2])}for(let T of E.values())o.set(T,x),g.push([_,x,T.length]),x+=T.length}let m=this.J.org,y=t==="water";for(let[_,v,w]of g){let E=new Re;E.setAttribute("position",u),E.setAttribute("uv",f),E.setAttribute("color",d),E.setIndex(l),E.setDrawRange(v,w);let T=new sn,C=new U;for(let b=v;b<v+w;b++){let R=o[b]*3;T.expandByPoint(C.set(s[R],s[R+1],s[R+2]))}E.boundingBox=T,E.boundingSphere=T.getBoundingSphere(new Rn);let M=new ue(E,y1(this.J.mats[_],y));M.scale.setScalar(1/16),M.position.set(m[0],m[1],m[2]),M.updateMatrixWorld(),M.matrixAutoUpdate=!1,(t==="ceil"?this.ceil:this.group).add(M),y&&(M.renderOrder=2)}}at(t,e,i,s=this._o||={}){let r=Math.floor((e-t.x)/t.cell),a=Math.floor((i-t.z)/t.cell);if(r<0||a<0||r>=t.w||a>=t.h)return null;let c=a*t.w+r,h=t.reg[c];if(!h)return null;let u=this.regs[h-1];if(s.reg=u,s.f=t.fl[c],s.room=u[2],s.h=u[0],u[4]&&t.z16){let[,f,d,o]=t.zg,l=Math.min(Math.max((e-t.x)/o,0),f-1.001),p=Math.min(Math.max((i-t.z)/o,0),d-1.001),x=Math.floor(l),g=Math.floor(p),m=l-x,y=p-g,_=t.z16,v=g*f+x;s.h=((_[v]*(1-m)+_[v+1]*m)*(1-y)+(_[v+f]*(1-m)+_[v+f+1]*m)*y)/16}return s}settle(t,e,i,s=30){let r=null,a=1e9;for(let c of this.pieces)if(!(t<c.x-s||i<c.z-s||t>c.x+c.w*c.cell+s||i>c.z+c.h*c.cell+s))for(let h=0;h<=s;h+=h<6?1:2){let u=h?Math.ceil(h*3):1;for(let f=0;f<u;f++){let d=f/u*6.283,o=t+Math.cos(d)*h,l=i+Math.sin(d)*h,p=this.at(c,o,l);if(!p)continue;let x=h+Math.abs(p.h-e)*.6;x<a&&this.clear(c,o,l,1.2)&&(a=x,r={p:c,x:o,y:this.at(c,o,l).h,z:l})}if(a<h)break}return r}clear(t,e,i,s){let r=this.at(t,e,i,{});if(!r)return!1;for(let a=0;a<8;a++){let c=this.at(t,e+Math.cos(a*.785)*s,i+Math.sin(a*.785)*s,this._c||={});if(!c||Lc(r.h,r.reg[1],c))return!1}return!0}dispose(){this.group.traverse(t=>t.geometry?.dispose())}},_1={};function y1(n,t){return _1[n]||=new Mn({map:Pc(n),vertexColors:!0,flatShading:!0,...t?{transparent:!0,opacity:.8,depthWrite:!1}:{},...n==="slime"?{polygonOffset:!0,polygonOffsetFactor:-1}:{}})}var kr=class{constructor(t,e){this.scene=t,this.mats=e,this.map=new Map}begin(){for(let t of this.map.values())t.n=0}add(t,e,i){let s=this.map.get(t);if(!s){let r=e();this.map.set(t,s={geo:r,n:0,cap:0,mesh:null,mat:r.groups.length>1?this.mats:this.mats[0]})}if(s.n===s.cap){let r=Math.max(4,s.cap*2),a=new Mr(s.geo,s.mat,r);a.frustumCulled=!1,s.mesh&&(a.instanceMatrix.array.set(s.mesh.instanceMatrix.array),this.scene.remove(s.mesh),s.mesh.dispose()),this.scene.add(a),s.mesh=a,s.cap=r}s.mesh.setMatrixAt(s.n++,i)}end(){for(let t of this.map.values())t.mesh&&(t.mesh.count=t.n,t.mesh.visible=t.n>0,t.mesh.instanceMatrix.needsUpdate=!0)}clear(){for(let t of this.map.values())t.mesh&&(this.scene.remove(t.mesh),t.mesh.dispose()),t.geo.dispose();this.map.clear()}};var Jo=new Ut,hf=n=>(Jo.set(n),[Jo.r,Jo.g,Jo.b]),lt=(n,t,e)=>"#"+new Ut(n).lerp(new Ut(t),e).getHexString();var v1=new Set(["#9aa0a4","#a8813c","#8a6a30","#c9a040","#d8b040","#4a4c50","#44464a","#55575c","#4a4c52","#55575e","#8a8e92","#8a9098","#b08a3c","#5a5c60","#8f6a34","#d2a53a","#b8bcc2","#a5623a","#7a7c80","#d8ac3e","#60646c","#8a8e92","#7a7e84"]),M1=new Set(["#6a4a2a","#5e4228","#4e3820","#7a5634","#6e4a2a","#4e3420","#4a3424","#3a2a20","#7a4b2a"]),Dc=new Map,Vs=(n,t)=>{if(!Dc.has(n)){let e=t();e.index&&(e=e.toNonIndexed()),Dc.set(n,e)}return Dc.get(n)},Uc=n=>(n=n.index?n.toNonIndexed():n,n.computeVertexNormals(),n),Oc=()=>new U,pt=Oc(),Ve=Oc(),Ko=Oc(),Hr=new nn,jo=new ke,Nc=new ie,Fc=new Vt,b1=new U(0,1,0),Sn=class{constructor(t=!1){this.lo=t,this.t=null,this.mono=null,this.p=[],this.n=[],this.c=[],this.a=[],this.leafP=[],this.leafN=[],this.leafC=[],this.leafA=[],this.m=new ie,this.stack=[]}push(t=0,e=0,i=0,s=0,r=1,a=0,c=0){return this.stack.push(this.m.clone()),this.m.multiply(Nc.compose(pt.set(t,e,i),Hr.setFromEuler(jo.set(a,s,c,"YXZ")),Ve.set(r,r,r))),this}pop(){return this.m=this.stack.pop(),this}tint(t){let e=hf(t),i=this.t,s=typeof t=="string"?t.toLowerCase():"";if(this.mono){let r=Math.sqrt(e[0]*.3+e[1]*.6+e[2]*.1),a=hf(this.mono),c=.74+.4*Math.min(1,r);return[a[0]*c,a[1]*c,a[2]*c,this.monoT??0]}return v1.has(s)?i=2:M1.has(s)&&i!==0&&(i=1),[...e,i??0]}add(t,e,i,s,r,a,c,h,u=0,f=0,d=0){let o=this.m.clone().multiply(Nc.compose(pt.set(i,s,r),Hr.setFromEuler(jo.set(u,f,d,"YXZ")),Ve.set(a,c,h))),l=Fc.getNormalMatrix(o),p=t.attributes.position,x=t.attributes.normal,[g,m,y,_]=this.tint(e);for(let v=0;v<p.count;v++)pt.fromBufferAttribute(p,v).applyMatrix4(o),this.p.push(pt.x,pt.y,pt.z),pt.fromBufferAttribute(x,v).applyMatrix3(l).normalize(),this.n.push(pt.x,pt.y,pt.z),this.c.push(g,m,y),this.a.push(0,0,_);return this}box(t,e,i,s,r=0,a=0,c=0,h=0,u=0,f=0){e=Math.abs(e),i=Math.abs(i),s=Math.abs(s);let d=Math.min(e,i,s);if(this.lo||d<.13)return this.add(Vs("b",()=>Uc(new In(1,1,1))),t,r,a+i/2,c,e,i,s,h,u,f);let o=Math.min(.07,d*.16),[l,p,x,g]=this.tint(t),m=this.m.clone().multiply(Nc.compose(pt.set(r,a+i/2,c),Hr.setFromEuler(jo.set(h,u,f,"YXZ")),Ve.set(1,1,1))),y=Fc.getNormalMatrix(m),_=[e/2,i/2,s/2],v=(E,T)=>{pt.set(...E).applyMatrix4(m),this.p.push(pt.x,pt.y,pt.z),pt.set(...T).applyMatrix3(y).normalize(),this.n.push(pt.x,pt.y,pt.z),this.c.push(l,p,x),this.a.push(0,0,g)},w=(E,T)=>{let C=Ve.subVectors(new U(...E[1]),new U(...E[0])).cross(Ko.subVectors(new U(...E[2]),new U(...E[0]))),M=C.x*T[0][0]+C.y*T[0][1]+C.z*T[0][2]>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let b of M)E[b]&&v(E[b],T[b])};for(let E=0;E<3;E++)for(let T of[-1,1]){let C=(E+1)%3,M=(E+2)%3,b=[0,0,0];b[E]=T,w([[-1,-1],[1,-1],[1,1],[-1,1]].map(([R,D])=>{let O=[0,0,0];return O[E]=T*_[E],O[C]=R*(_[C]-o),O[M]=D*(_[M]-o),O}),[b,b,b,b]);for(let R of[-1,1]){let D=[0,0,0],O=[0,0,0];D[E]=T,O[C]=R;let V=(X,L)=>{let q=[0,0,0];return q[M]=L*(_[M]-o),X?(q[E]=T*_[E],q[C]=R*(_[C]-o)):(q[E]=T*(_[E]-o),q[C]=R*_[C]),q};w([V(1,-1),V(1,1),V(0,1),V(0,-1)],[D,D,O,O])}}for(let E of[-1,1])for(let T of[-1,1])for(let C of[-1,1]){let M=[[E*_[0],T*(_[1]-o),C*(_[2]-o)],[E*(_[0]-o),T*_[1],C*(_[2]-o)],[E*(_[0]-o),T*(_[1]-o),C*_[2]]],b=[E,T,C],R=E*T*C>0?[0,1,2]:[0,2,1];for(let D of R)v(M[D],b)}return this}cyl(t,e,i,s,r=0,a=0,c=0,h=8,u=0,f=0,d=0){let o=Math.max(e,i)||1,l=Math.round(i/o*20)/20,p=Math.round(e/o*20)/20,x=h<=4?h:this.lo?Math.min(h,8):o<.12?Math.max(6,h):Math.max(12,Math.round(h*1.6));return this.add(Vs(`c${x}|${p}|${l}`,()=>{let g=new Mi(l,p,1,x);return x<=4?Uc(g):g}),t,r,a+s/2,c,o,s,o,u,f,d)}ball(t,e,i,s,r=0,a=0,c=0,h=1,u=0,f=0,d=0){let o=Math.max(e,i??0,s??0),l=h<0||h===0&&o>.3&&!this.round?0:this.lo?1:o>.9?3:o>.16?2:1;return this.add(Vs("s"+l+(h<0),()=>l===0?Uc(new ki(1,0)):S1(l)),t,r,a,c,e,i??e,s??e,u,f,d)}rock(t,e,i,s,r=0,a=0,c=0,h=1,u=.22){let f=this.lo?1:Math.max(e,i,s)>.7?3:2;return this.add(Vs(`r${f}|${h%7}|${u}`,()=>{let d=new ki(1,f),o=d.attributes.position,l=h%7*5.1;for(let p=0;p<o.count;p++){pt.fromBufferAttribute(o,p).normalize();let g=1+(Math.sin(pt.x*3.1+l)*Math.cos(pt.y*2.7-l)+Math.sin(pt.z*4.3+l*2)*.7+Math.sin(pt.x*9+pt.y*7+l)*.25)*u,m=pt.x*Math.cos(l)+pt.z*Math.sin(l)+pt.y*.4;m>.55&&(g*=.55/m*.3+.7),o.setXYZ(p,pt.x*g,pt.y*g,pt.z*g)}return E1(d,.5)}),t,r,a,c,e,i,s,0,h*1.3,0)}ring(t,e,i,s=0,r=0,a=0,c=Math.PI/2,h=0,u=14){let f=this.lo?Math.min(12,u):Math.max(18,Math.round(u*1.5)),d=this.lo?5:i/e<.06?6:9;return this.add(Vs(`t${f}|${d}|${(i/e).toFixed(2)}`,()=>new Tr(1,i/e,d,f)),t,s,r,a,e,e,e,c,h)}limb(t,e,i,s,r=s,a=6){if(Math.max(s,r)<.05||this.lo&&Math.max(s,r)<.2){pt.set(...e),Ve.set(...i);let x=Ko.subVectors(Ve,pt),g=x.length()||.01,m=Math.max(s,r),y=Math.round(r/m*10)/10,_=Math.round(s/m*10)/10,v=this.lo?4:5,w=Vs(`l${v}|${_}|${y}`,()=>new Mi(y,_,1,v)),E=new ke().setFromQuaternion(new nn().setFromUnitVectors(b1,x.normalize()),"YXZ");return this.add(w,t,(e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2,m,g,m,E.x,E.y,E.z)}let h=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],u=Math.hypot(...h)||.01,f=h.map(x=>x/u),d=[],o=Math.max(s,r)<.17,l=this.lo?[0]:o?[.7]:[.35,.8],p=(x,g)=>[e[0]+f[0]*x,e[1]+f[1]*x,e[2]+f[2]*x,g,g];d.push(p(-s*.98,s*.12));for(let x of l)d.push(p(-s*Math.sqrt(1-(x*.95+.05)**2)*.98,s*(x*.95+.05)));d.push(p(0,s),p(u,r));for(let x of[...l].reverse())d.push(p(u+r*Math.sqrt(1-(x*.95+.05)**2)*.98,r*(x*.95+.05)));return d.push(p(u+r*.98,r*.12)),this.tube(t,d,this.lo?6:o?7:Math.max(9,a+3),{},f)}loft(t,e,i=14,s={}){return this.tube(t,e,this.lo?Math.max(6,Math.round(i*.55)):i,s,s.axis==="z"?[0,0,1]:[0,1,0])}tube(t,e,i,s,r){let[a,c,h,u]=this.tint(t),f=Math.abs(r[1])>.9?[1,0,0]:[0,1,0],d=s.axis==="z",o,l;d?(o=[1,0,0],l=[0,1,0]):r[1]===1&&!r[0]?(o=[1,0,0],l=[0,0,1]):(pt.set(...r).cross(Ve.set(...f)).normalize(),o=[pt.x,pt.y,pt.z],Ve.set(...r).cross(pt),l=[Ve.x,Ve.y,Ve.z]);let p=e.length,x=[],g=s.sq||1,m=s.rough||0;for(let T=0;T<p;T++)for(let C=0;C<i;C++){let M=C/i*6.28319,b=Math.cos(M),R=Math.sin(M),[D,O,V,X,L=X,q]=e[T],k=1+(q??s.fold??0)*Math.cos(M*(s.n||6)+(s.ph||0)+(s.twist||0)*T)+(m?m*(Math.sin(M*3+T*1.7+(s.ph||0))+Math.sin(M*5-T*2.3))*.5:0),Y=Math.sign(b)*Math.abs(b)**g*X*k,j=Math.sign(R)*Math.abs(R)**g*L*k;x.push([D+o[0]*Y+l[0]*j,O+o[1]*Y+l[1]*j,V+o[2]*Y+l[2]*j])}let y=(T,C)=>x[Math.max(0,Math.min(p-1,T))*i+(C+i)%i],_=[],v=Math.sign((o[1]*l[2]-o[2]*l[1])*r[0]+(o[2]*l[0]-o[0]*l[2])*r[1]+(o[0]*l[1]-o[1]*l[0])*r[2])*Math.sign((e[p-1][0]-e[0][0])*r[0]+(e[p-1][1]-e[0][1])*r[1]+(e[p-1][2]-e[0][2])*r[2]||1);for(let T=0;T<p;T++)for(let C=0;C<i;C++)pt.set(...y(T,C+1)).sub(Ve.set(...y(T,C-1))),Ko.set(...y(T+1,C)).sub(Ve.set(...y(T-1,C))),pt.cross(Ko).multiplyScalar(v),pt.lengthSq()<1e-14&&pt.set(...r).multiplyScalar(T?1:-1),_.push([pt.x,pt.y,pt.z]);let w=Fc.getNormalMatrix(this.m).clone(),E=(T,C)=>{pt.set(...T).applyMatrix4(this.m),this.p.push(pt.x,pt.y,pt.z),pt.set(...C).applyMatrix3(w).normalize(),this.n.push(pt.x,pt.y,pt.z),this.c.push(a,c,h),this.a.push(0,0,u)};for(let T=0;T<p-1;T++)for(let C=0;C<i;C++){let M=T*i+C,b=T*i+(C+1)%i,R=M+i,D=b+i;for(let O of v>0?[M,b,D,M,D,R]:[M,D,b,M,R,D])E(x[O],_[O])}for(let[T,C]of[[0,-1],[p-1,1]]){if(s.open||Math.max(e[T][3],e[T][4]??e[T][3])<.004)continue;let M=e[T].slice(0,3),b=Math.sign((e[p-1][0]-e[0][0])*r[0]+(e[p-1][1]-e[0][1])*r[1]+(e[p-1][2]-e[0][2])*r[2]||1)*C,R=r.map(D=>D*b);for(let D=0;D<i;D++){let O=x[T*i+D],V=x[T*i+(D+1)%i];for(let X of v*C>0?[M,O,V]:[M,V,O])E(X,R)}}return this}leaf(t,e,i,s,r,a,c,h,u=0,f=0,d=i,o=s-3,l=r){let[p,x,g]=this.tint(t),m=e%2*.5,y=Math.floor(e/2)*.5;Hr.setFromEuler(jo.set(u,h,f,"YXZ"));for(let[_,v]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){pt.set(_*a/2,e===3?v*c:(v-.5)*c,0).applyQuaternion(Hr),pt.x+=i,pt.y+=s,pt.z+=r,Ve.set(pt.x-d,(pt.y-o)*.9+.6,pt.z-l).normalize(),pt.applyMatrix4(this.m),this.leafP.push(pt.x,pt.y,pt.z),this.leafN.push(Ve.x,Ve.y,Ve.z);let w=e===3?.55+v*.6:1;this.leafC.push(p*w,x*w,g*w),this.leafA.push(m+(_+1)/2*.5,y+v*.5,5)}return this}geo(){let t=new Re,e=(r,a,c)=>new de(a.length?r.concat(a):r,c),i=this.p.length/3,s=this.leafP.length/3;return t.setAttribute("position",e(this.p,this.leafP,3)),t.setAttribute("normal",e(this.n,this.leafN,3)),t.setAttribute("color",e(this.c,this.leafC,3)),t.setAttribute("aux",e(this.a,this.leafA,3)),t.addGroup(0,i,0),s&&t.addGroup(i,s,1),t}};function S1(n){let t=new ki(1,n),e=t.attributes.position,i=t.attributes.normal;for(let s=0;s<e.count;s++)i.setXYZ(s,e.getX(s),e.getY(s),e.getZ(s));return t}function E1(n,t){n.computeVertexNormals();let e=n.attributes.position,i=n.attributes.normal,s=new Map,r=a=>`${e.getX(a).toFixed(3)},${e.getY(a).toFixed(3)},${e.getZ(a).toFixed(3)}`;for(let a=0;a<e.count;a++){let c=s.get(r(a))||s.set(r(a),[0,0,0]).get(r(a));c[0]+=i.getX(a),c[1]+=i.getY(a),c[2]+=i.getZ(a)}for(let a=0;a<e.count;a++){let c=s.get(r(a)),h=Math.hypot(...c)||1;pt.set(i.getX(a)*t+c[0]/h*(1-t),i.getY(a)*t+c[1]/h*(1-t),i.getZ(a)*t+c[2]/h*(1-t)).normalize(),i.setXYZ(a,pt.x,pt.y,pt.z)}return n}var Un=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},uf=n=>{let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0};var Qo=["#c99a72","#a97850","#8a5c3c","#d8b08c","#6e4a32"],Gs=["#6b4a2e","#4a5560","#7a3b2e","#50603a","#8a7a58","#3f3a4c","#94602e","#2f5560"],se=(n,t)=>t.test(n),w1=Math.PI,rn=(n,t,e,i,s,r="#3a2a1a",a="#e9e2d2",c)=>{if(n.lo)return;let h=n.t;for(let u of[-1,1])n.t=7,n.ball(a,s,s,s*.8,u*t,e,i),n.ball(r,s*(c?.3:.55),s*(c?.75:.55),s*.4,u*t*1.03,e,i+s*.55);n.t=h},Nn=(n,t,e,i,s,r=4,a=0)=>{if(n.lo)return;let c=n.t;n.t=0;for(let h=0;h<r;h++)n.cyl("#e4dcc0",a?s*.3:0,a?0:s*.3,s,(h/(r-1)-.5)*i,t,e-Math.abs(h/(r-1)-.5)*i*.25,5);n.t=c};function pn(n,t,e,i,s,r="#2a2320",a="#3a2a1c",c=4){let h=(...d)=>n.ball(...d),u=n.t,f=d=>{let o=n.t;n.t=8,d(),n.t=o};switch(n.push(0,e,0,0,i),n.t=c,t){case"ibis":n.loft(s,[[0,-.25,-.12,.2,.2],[0,.05,-.05,.16,.17],[0,.3,.02,.24,.3],[0,.5,.04,.25,.31],[0,.66,.02,.15,.2],[0,.71,0,.04,.05]]),n.limb(r,[0,.4,.24],[0,.3,.62],.1,.07),n.limb(r,[0,.3,.62],[0,.08,.9],.07,.05),n.limb(r,[0,.08,.9],[0,-.2,1.02],.05,.02),rn(n,.21,.46,.16,.05,"#1a1410","#c8a060"),n.t=3,n.loft(a,[[0,-.5,-.12,.42,.2],[0,-.1,-.18,.42,.2],[0,.4,-.14,.33,.24],[0,.7,-.06,.2,.22],[0,.78,-.04,.04,.05]],16,{fold:.04,n:14});break;case"baboon":f(()=>{n.loft(a,[[0,-.3,-.15,.5,.36],[0,.05,-.2,.62,.42],[0,.4,-.22,.62,.4],[0,.7,-.18,.44,.32],[0,.85,-.12,.1,.1]],16,{fold:.07,n:11}),h(s,.4,.42,.36,0,.42,.05)}),n.loft(lt(s,"#aa5544",.4),[[0,.3,.2,.24,.24],[0,.24,.5,.2,.19],[0,.2,.78,.17,.16],[0,.18,.86,.1,.09]],12,{axis:"z"}),n.box(a,.46,.09,.14,0,.5,.32);for(let d of[-.06,.06])h(r,.025,.03,.02,d,.26,.87);rn(n,.13,.46,.4,.05,"#6a3a14","#d8b060"),Nn(n,.05,.82,.18,.1,2);break;case"jackal":case"set":case"bear":case"wolf":{let d=t==="bear",o=d||t==="wolf";n.t=o?8:c,n.loft(s,[[0,.05,-.3,.22,.26],[0,.36,-.18,.33,.34],[0,.42,.06,.33,.33],[0,.36,.28,.24,.25],[0,.24,.5,.16,.17],[0,.17,.82,.12,.12],[0,.15,.98,.08,.08]],14,{axis:"z"}),n.loft(lt(s,"#000",.2),[[0,.08,.2,.15,.06],[0,.06,.5,.11,.06],[0,.05,.85,.07,.04]],8,{axis:"z"}),n.t=7,h(r,.07,.055,.05,0,.2,1),n.t=o?8:c;for(let l of[-1,1])d?n.ball(s,.13,.14,.07,l*.27,.68,-.1):(n.push(l*.19,.62,-.1,0,1,o?0:-.05,-l*.12),n.loft(s,[[0,0,0,.13,.08],[0,.28,.01,t==="set"?.13:.1,.05],[0,t==="set"?.62:.5,0,t==="set"?.12:.02,.02]],8),n.pop());rn(n,.17,.46,.26,.05,"#1a1208","#d8a83a"),o&&Nn(n,.02,.92,.14,.1,2);break}case"lion":f(()=>{for(let d=0;d<(n.lo?7:15);d++){let o=d/(n.lo?7:15)*6.28;n.limb(a,[Math.cos(o)*.3,.36+Math.sin(o)*.3,-.05],[Math.cos(o)*.64,.32+Math.sin(o)*.64,-.3],.22,.07)}h(a,.55,.58,.4,0,.35,-.16),h(s,.38,.4,.36,0,.4,.14)}),n.t=8,n.loft(s,[[0,.28,.3,.22,.2],[0,.22,.52,.2,.17],[0,.2,.62,.13,.1]],12,{axis:"z"}),n.t=7,h(r,.1,.06,.05,0,.33,.62),n.t=8;for(let d of[-1,1])h(s,.12,.12,.06,d*.32,.74,.02);rn(n,.16,.47,.44,.055,"#1a1208","#d8a83a"),Nn(n,.03,.58,.18,.11,2);break;case"frog":n.loft(s,[[0,.2,-.45,.3,.24],[0,.26,-.1,.54,.36],[0,.24,.25,.52,.3],[0,.18,.5,.36,.2],[0,.16,.62,.12,.08]],16,{axis:"z"}),n.loft(lt(s,"#f0e8b0",.5),[[0,.02,-.3,.3,.16],[0,.03,.1,.47,.18],[0,.06,.48,.3,.1]],12,{axis:"z"}),n.t=7;for(let d of[-1,1])h(s,.17,.17,.17,d*.33,.52,.12),h("#d8c840",.13,.13,.1,d*.36,.56,.22),h("#14100c",.09,.035,.06,d*.37,.56,.29);n.t=c,n.lo||n.loft(r,[[-.46,.14,.3,.02,.015],[-.3,.13,.5,.02,.015],[0,.12,.61,.02,.015],[.3,.13,.5,.02,.015],[.46,.14,.3,.02,.015]],6);break;case"snake":if(n.loft(s,[[0,-.5,-.05,.24,.22],[0,-.2,-.1,.62,.12],[0,.1,-.08,.68,.12],[0,.32,-.02,.4,.16],[0,.45,.05,.28,.2],[0,.52,.1,.1,.1]],18),n.loft(s,[[0,.36,-.05,.27,.18],[0,.38,.2,.27,.18],[0,.34,.5,.19,.12],[0,.32,.66,.07,.05]],14,{axis:"z"}),n.loft(lt(s,"#fff0b0",.4),[[0,-.5,.08,.17,.1],[0,-.1,.02,.28,.06],[0,.2,.05,.2,.08]],10),rn(n,.2,.42,.4,.055,"#100c08","#e0c030",1),Nn(n,.14,.55,.16,.14,2),!n.lo)for(let d of[-.04,.04])n.limb("#a02a2a",[0,.27,.62],[d,.22,.95],.012,.008);break;case"falcon":case"eagle":n.loft(s,[[0,-.25,-.1,.28,.26],[0,.1,-.04,.27,.28],[0,.42,.02,.32,.36],[0,.62,0,.24,.28],[0,.72,-.02,.06,.07]],14),n.t=7,n.limb("#d0a040",[0,.42,.3],[0,.34,.5],.11,.08),n.limb("#3a3028",[0,.34,.5],[0,.18,.56],.07,.015),rn(n,.24,.46,.2,.065,"#100c08","#e0b030");break;case"goat":case"horned":{let d=t==="goat";n.t=d?8:c,d?(n.loft(s,[[0,.08,-.28,.22,.26],[0,.4,-.1,.31,.34],[0,.36,.18,.25,.26],[0,.2,.45,.17,.17],[0,.1,.66,.15,.13],[0,.08,.74,.08,.07]],14,{axis:"z"}),rn(n,.2,.43,.2,.05,"#100c08","#d8b040")):(ff(n,s,r),rn(n,.125,.5,.29,.05,"#200808","#f0c030"));for(let o of[-1,1]){n.t=0;let l=[[.15,.7,.02],[.32,.98,-.08],[.5,1.12,-.28],[.6,1.05,-.5],[.6,.86,-.6]];for(let p=0;p<4;p++)n.limb("#c5b78f",[l[p][0]*o,l[p][1],l[p][2]],[l[p+1][0]*o,l[p+1][1],l[p+1][2]],.115-p*.025,.095-p*.027);n.t=8,d&&n.limb(s,[o*.28,.52,-.05],[o*.52,.42,-.08],.08,.03)}d?(n.t=8,n.cyl(a,.02,.1,.36,0,-.32,.56,6)):Nn(n,.13,.33,.16,.09,2,1);break}case"horse":n.t=8,n.loft(s,[[0,.1,-.35,.2,.3],[0,.48,-.12,.26,.34],[0,.44,.15,.24,.28],[0,.24,.5,.16,.19],[0,.08,.82,.15,.15],[0,.04,.94,.08,.08]],14,{axis:"z"});for(let d of[-1,1])n.loft(s,[[d*.13,.74,-.12,.07,.06],[d*.15,.92,-.1,.06,.03],[d*.14,1.04,-.1,.01,.01]],8);for(let d=0;d<5;d++)n.limb(a,[0,.76-d*.16,-.26-d*.1],[.1,.6-d*.18,-.4-d*.1],.1,.04);rn(n,.22,.5,.16,.055);break;case"croc":case"dragon":case"lizard":if(n.loft(s,[[0,.16,-.4,.32,.26],[0,.32,-.1,.38,.3],[0,.3,.15,.33,.23],[0,.25,.5,.22,.14],[0,.23,.95,.17,.11],[0,.23,1.2,.15,.1],[0,.22,1.27,.07,.04]],14,{axis:"z"}),n.loft(lt(s,"#efe6c0",.4),[[0,.06,-.2,.28,.12],[0,.08,.3,.22,.08],[0,.1,.9,.15,.06],[0,.12,1.2,.1,.04]],10,{axis:"z"}),rn(n,.24,.53,.12,.075,"#100c08","#d8b030",1),!n.lo)for(let d of[-1,1])for(let o=0;o<6;o++)n.t=0,n.cyl("#e8e0c4",.003,.026,.1,d*(.2-o*.008),.1,.4+o*.14,5);if(n.t=c,t==="dragon")for(let d of[-1,1])n.t=0,n.limb("#c5b78f",[d*.2,.55,-.15],[d*.36,.86,-.5],.1,.06),n.limb("#c5b78f",[d*.36,.86,-.5],[d*.34,1.02,-.85],.06,.015);else for(let d=0;d<4;d++)n.cyl(lt(s,"#000",.3),.07,.01,.16,0,.53-d*.02,-.05-d*.14,5);break;case"rat":n.t=8,n.loft(s,[[0,.2,-.35,.26,.28],[0,.32,-.05,.3,.31],[0,.28,.25,.22,.22],[0,.18,.55,.12,.12],[0,.14,.76,.06,.06]],12,{axis:"z"}),n.t=4,h("#b07a74",.05,.045,.05,0,.15,.78);for(let d of[-1,1])h(lt(s,"#d99",.5),.15,.17,.04,d*.25,.58,-.08,1,0,d*.4);if(rn(n,.17,.38,.3,.045,"#100808","#1a1010"),Nn(n,.02,.7,.06,.1,2),!n.lo)for(let d of[-1,1])for(let o=0;o<3;o++)n.limb("#cfc6b8",[d*.06,.16,.66],[d*.4,.1+o*.07,.6],.006,.004);break;case"fish":n.loft(s,[[0,.2,-.45,.3,.38],[0,.34,-.1,.42,.46],[0,.32,.25,.36,.38],[0,.24,.5,.24,.24],[0,.2,.6,.1,.1]],16,{axis:"z"}),n.t=7;for(let d of[-1,1])h("#e8e4d0",.15,.16,.16,d*.3,.45,.2),h("#101418",.08,.09,.08,d*.38,.46,.29);n.t=4;for(let d=0;d<5;d++)n.limb(lt(s,"#c05a4a",.35),[0,.62-Math.abs(d-2)*.02,.15-d*.16],[0,1.02-Math.abs(d-1.5)*.08,-.05-d*.2],.04,.015);for(let d of[-1,1])for(let o=0;o<3;o++)n.limb(lt(s,"#c05a4a",.35),[d*.33,.25-o*.12,-.1],[d*.72,.3-o*.2,-.35],.05,.015);n.lo||n.loft(r,[[-.24,.12,.44,.025,.03],[0,.13,.585,.03,.035],[.24,.12,.44,.025,.03]],6);break;case"skull":if(n.t=0,n.loft(s,[[0,.2,.02,.24,.27],[0,.36,-.02,.33,.38],[0,.56,-.03,.36,.42],[0,.74,-.05,.3,.36],[0,.87,-.06,.14,.18],[0,.9,-.06,.03,.04]],18),n.loft(s,[[0,.02,.2,.2,.13],[0,.14,.22,.19,.13],[0,.26,.22,.21,.14]],12,{sq:.8}),n.loft(s,[[0,-.12,.2,.14,.11],[0,-.02,.18,.2,.15]],12),!n.lo)for(let d of[-1,1])h("#0c0a08",.095,.085,.07,d*.145,.45,.3),n.limb(s,[d*.24,.32,.22],[d*.31,.3,-.05],.035,.03);if(h("#0c0a08",.045,.07,.04,0,.3,.345),!n.lo)for(let d=0;d<6;d++)n.box("#efe6cc",.042,.075,.035,(d-2.5)*.052,-.01,.32-Math.abs(d-2.5)*.018);break;case"troll":n.loft(s,[[0,-.12,.02,.26,.26],[0,.06,.16,.32,.32],[0,.22,.16,.34,.36],[0,.44,.06,.36,.4],[0,.7,-.02,.3,.36],[0,.84,-.05,.06,.08]],16),n.limb(s,[0,.42,.4],[0,.2,.78],.1,.13),n.limb(s,[0,.2,.78],[0,.06,.84],.13,.05),n.box(lt(s,"#000",.2),.5,.13,.16,0,.5,.36),f(()=>{for(let d=0;d<(n.lo?5:13);d++){let o=d*2.4,l=Math.sin(o)*.28;n.limb(a,[l,.72,-.1-d%4*.08],[l*1.9,.25-d%3*.25,-.3-d%3*.1],.11,.02)}});for(let d of[-1,1])n.loft(s,[[d*.34,.28,0,.05,.1],[d*.6,.42,-.08,.04,.1],[d*.85,.6,-.18,.01,.015]],8);rn(n,.15,.44,.4,.055,"#1a0c04","#e8c030"),Nn(n,.05,.46,.3,.2,2,1);break;case"goblin":n.loft(s,[[0,-.08,0,.18,.2],[0,.08,.12,.26,.28],[0,.3,.06,.37,.38],[0,.52,0,.36,.38],[0,.7,-.03,.22,.25],[0,.76,-.03,.04,.05]],16),n.limb(s,[0,.3,.38],[0,.16,.68],.08,.04);for(let d of[-1,1])n.loft(s,[[d*.3,.32,0,.06,.1],[d*.58,.45,-.06,.04,.11],[d*.95,.66,-.16,.01,.015]],8);rn(n,.15,.4,.33,.075,"#200c04","#ffcf4a",1),n.box(lt(s,"#000",.25),.42,.06,.1,0,.49,.34,.1),Nn(n,.1,.38,.22,.08,4,1);break;default:{if(ff(n,s,r),rn(n,.118,.5,.3,.042,t==="woman"?"#3a5a4a":"#3a2a1a"),!n.lo){for(let d of[-1,1])n.box(a,.13,.03,.04,d*.12,.575,.325,0,d*.2),h(s,.045,.09,.06,d*.325,.46,-.01);n.t=4,h(lt(s,"#a03a34",.4),.09,.028,.03,0,.25,.315)}if(t!=="bald"&&f(()=>n.loft(a,[[0,.38,-.16,.33,.22],[0,.58,-.1,.355,.32],[0,.74,-.06,.34,.37],[0,.9,-.05,.25,.28],[0,.99,-.05,.05,.06]],16,{fold:.025,n:13})),t==="woman"&&f(()=>n.loft(a,[[0,-.5,-.2,.3,.1],[0,-.1,-.22,.36,.15],[0,.4,-.18,.37,.24],[0,.7,-.1,.34,.3]],14,{fold:.06,n:10})),t==="king"){n.t=2,n.cyl("#d8b040",.36,.39,.16,0,.7,-.03,16);for(let d=0;d<8;d++)n.cyl("#d8b040",.06,.005,.2,Math.cos(d*.785)*.37,.84,Math.sin(d*.785)*.37-.03,5);n.t=7,h("#a02a2a",.05,.05,.03,0,.78,.36)}if((t==="king"||t==="man"&&s.charCodeAt(2)%2)&&f(()=>n.loft(a,[[0,-.22,.24,.06,.05],[0,-.02,.2,.18,.12],[0,.16,.14,.27,.2],[0,.3,.06,.3,.24]],12,{fold:.06,n:9})),t==="soldier"){n.t=2,n.loft("#a8813c",[[0,.36,-.08,.37,.36],[0,.62,-.04,.4,.42],[0,.82,-.04,.35,.38],[0,1,-.05,.16,.18],[0,1.05,-.05,.03,.03]],18),n.box("#a8813c",.07,.34,.05,0,.34,.37);for(let d of[-1,1])n.box("#a8813c",.06,.34,.22,d*.33,.12,.12,0,0,-d*.08);n.t=8;for(let d=0;d<9;d++)n.limb("#8c2f26",[0,1-Math.abs(d-3)*.035,.28-d*.1],[0,1.3-Math.abs(d-3.5)*.05,.3-d*.12],.05,.035)}t==="priest"&&(n.t=3,n.loft("#e4dcc4",[[0,.64,-.02,.36,.38],[0,.8,-.04,.36,.38],[0,1.15,-.08,.3,.3],[0,1.42,-.1,.16,.16],[0,1.48,-.1,.03,.03]],16))}}n.t=u,n.pop()}function ff(n,t,e){if(n.loft(t,[[0,-.2,-.03,.17,.17],[0,.04,-.01,.17,.18],[0,.1,.08,.16,.2],[0,.18,.07,.235,.25],[0,.32,.03,.285,.3],[0,.46,.01,.31,.325],[0,.62,-.02,.32,.34],[0,.78,-.05,.285,.32],[0,.9,-.06,.16,.19],[0,.95,-.06,.03,.04]],20),!n.lo){n.limb(t,[0,.53,.3],[0,.37,.39],.028,.052);for(let i of[-1,1])n.ball(t,.032,.03,.035,i*.045,.355,.365);n.ball(t,.1,.07,.08,0,.12,.24);for(let i of[-1,1])n.ball(t,.1,.08,.08,i*.16,.37,.21)}}function Ws(n,t){let{skin:e=Qo[0],cloth:i=Gs[0],kind:s="man",bulk:r=1,robe:a=!1,hold:c=null,h=5.8,hair:u,pose:f=0,tail:d,legs:o=lt(i,"#000",.35),armour:l,wings:p,bone:x,skinT:g=4,cloak:m}=t,y=h/5.8,_=r,v=n.lo;n.push(0,0,0,0,y);let w=.74*_,E="#5b3f22",T=/troll|goat|croc|frog|horned|fish/.test(s),C=L=>{let q=n.t;n.t=x?0:g,L(),n.t=q},M=(L,q=3)=>{let k=n.t;n.t=q,L(),n.t=k};if(a)M(()=>{if(n.loft(i,[[0,.02,0,.92*_,.8*_,.09],[0,.5,0,.8*_,.68*_,.08],[0,1.6,0,.62*_,.5*_,.055],[0,2.8,0,.5*_,.37*_,.02],[0,3.1,.01,.5*_,.36*_,.01],[0,3.9,.03,.6*_,.4*_,.012],[0,4.45,0,.7*_,.36*_,0],[0,4.72,-.02,.4*_,.27*_,0],[0,4.9,-.02,.2*_,.19*_,0]],28,{n:9}),n.loft(lt(i,"#d8b060",.55),[[0,2.86,0,.525*_,.395*_],[0,3.06,0,.525*_,.395*_]],20,{open:1}),!v){n.box(lt(i,"#d8b060",.55),.17,1.7,.04,.08,1.2,.5*_,-.1);for(let L of[-1,1])n.box(lt(o,"#000",.3),.2,.13,.5,L*.24,0,.62*_)}});else for(let L of[-1,1]){let q=[L*.27*_,2.8,0],k=[L*.33*_,1.52,.08],Y=[L*.35*_,.3,-.04];if(x){n.t=0,n.limb(e,q,k,.085,.075),n.limb(e,k,Y,.08,.05),n.ball(e,.12,.12,.12,...k),n.limb(e,[Y[0],.1,-.1],[Y[0],.06,.45],.08,.09);continue}let j=!!(T&&!l);(j?C:M)(()=>{n.loft(j?e:o,[[q[0],2.95,0,.29*_,.31*_],[L*.29*_,2.45,.02,.29*_,.31*_],[L*.31*_,1.95,.06,.225*_,.24*_],[k[0],1.52,.08,.175*_,.19*_],[L*.34*_,1.36,.05,.165*_,.17*_]],14)}),(j?C:M)(()=>n.loft(j?e:lt(o,"#3a2a1c",.5),[[L*.34*_,1.45,.06,.17*_,.18*_],[L*.35*_,1.05,-.03,.195*_,.21*_],[L*.35*_,.6,-.04,.135*_,.14*_],[Y[0],.25,-.04,.125*_,.14*_]],14),1);let yt=j?e:"#3f2c1c",Pt=()=>{if(n.loft(yt,[[Y[0],.13,-.2,.1*_,.12],[Y[0],.16,.02,.15*_,.17],[Y[0],.11,.3,.17*_,.11],[Y[0],.07,.5,.13*_,.07],[Y[0],.06,.57,.05,.03]],12,{axis:"z"}),j&&!v)for(let wt=-1;wt<2;wt++)n.t=0,n.limb("#3a3024",[Y[0]+wt*.1*_,.07,.5],[Y[0]+wt*.13*_,.03,.72],.04,.01),n.t=g};j?C(Pt):M(Pt,1)}if(x){n.t=0;for(let L=0;L<(v?1:9);L++)v?n.limb(e,[0,2.7,-.08],[0,4.8,-.05],.09,.08):n.ball(e,.085,.1,.1,0,2.95+L*.225,-.1);for(let L=0;L<(v?3:6);L++){let q=v?L*2:L;n.push(0,3.42+q*.2,0,0,1,.22),n.ring(e,.34+.09*Math.sin((q+1)*.5),.032,0,0,.04,w1/2,0,16),n.pop()}n.box(e,.08,1,.05,0,3.45,.42),n.loft(e,[[0,2.62,0,.22,.16],[0,2.8,0,.4,.22],[0,2.98,-.03,.46,.2]],14,{fold:.08,n:2});for(let L of[-1,1])n.limb(e,[L*.08,4.62,.25],[L*.66,4.62,.02],.045,.05),n.loft(e,[[L*.4,3.9,-.3,.05,.02],[L*.42,4.5,-.3,.2,.035]],8);!a&&t.cloth&&M(()=>{n.loft(i,[[0,1.9,.03,.5,.36,.1],[0,2.5,0,.46,.32,.06],[0,2.95,0,.47,.3,.02]],18,{n:7,open:1})})}else if(!a){let L=l||(T&&s!=="fish"&&r>1.1?null:i),q=[[0,2.72,0,.46*_,.34*_],[0,3.1,.01,.44*_,.32*_],[0,3.5,.03,.5*_,.36*_],[0,3.95,.05,.6*_,.41*_],[0,4.3,.02,.68*_,.4*_],[0,4.55,-.02,.62*_,.33*_],[0,4.72,-.03,.38*_,.26*_],[0,4.92,-.03,.19*_,.19*_]];if(L?M(()=>n.loft(L,q,22,{sq:.9}),l?2:3):C(()=>n.loft(e,q,22,{sq:.9})),!L&&!v&&C(()=>{for(let k of[-1,1]){n.ball(e,.27*_,.2*_,.14*_,k*.26*_,4.12,.33*_);for(let Y=0;Y<3;Y++)n.ball(e,.13*_,.1*_,.07*_,k*.13*_,3.76-Y*.23,.34*_)}}),M(()=>{n.loft(L&&!l?i:lt(i,"#000",.15),[[0,1.95,.02,.6*_,.5*_,.08],[0,2.4,0,.54*_,.43*_,.05],[0,2.95,0,.47*_,.35*_,.01]],24,{n:9,open:1})}),l&&!v){for(let k=0;k<10;k++){let Y=k*.628;n.t=1,n.box(E,.2*_,.85,.05,Math.sin(Y)*.5*_,2,Math.cos(Y)*.4*_,.1,Y)}for(let k of[-1,1])n.t=2,n.ball(l,.27*_,.2*_,.29*_,k*w,4.55,0),n.ball(l,.22*_,.17*_,.13*_,k*.24*_,4.12,.33*_);n.t=null}M(()=>{n.loft(E,[[0,2.88,0,.49*_,.37*_],[0,3.06,0,.49*_,.37*_]],20,{open:1})},1),v||(n.t=2,n.box("#b08a3c",.17,.17,.05,0,2.89,.38*_),n.t=1,n.box(E,.24,.28,.14,.34*_,2.62,.3*_,0,.6),n.t=null)}m&&!x&&M(()=>n.loft(m,[[0,.7,-.5*_,.72*_,.16,.14],[0,2.5,-.42*_,.64*_,.13,.1],[0,4.2,-.34*_,.66*_,.12,.04],[0,4.72,-.16*_,.5*_,.18,.01]],22,{n:9}));let b=(L,q)=>{let k=[L*w,4.46,-.01],Y=[L*(w+.17),3.6,q?.1:-.08],j=q?[L*(w+.06),3.38,.92]:[L*(w+.16),2.72,.16],yt=j.map((Pt,wt)=>Y[wt]+(Pt-Y[wt])*.86);if(x)n.t=0,n.limb(e,k,Y,.07,.06),n.limb(e,Y,j,.055,.045),n.ball(e,.085,.085,.085,...Y);else{let Pt=a||l||!T;(Pt?M:C)(()=>{n.limb(Pt?i:e,k,Y,(a?.22:.2)*_,.155*_,9),a&&n.limb(i,Y,yt,.17*_,.26*_,9)}),a||C(()=>{n.limb(e,Y,Y.map((wt,Qt)=>wt+(j[Qt]-wt)*.35),.15*_,.155*_,8),n.limb(e,Y.map((wt,Qt)=>wt+(j[Qt]-wt)*.35),j,.155*_,.09*_,8)}),l&&!v&&(n.t=1,n.limb("#4a3020",Y.map((wt,Qt)=>wt+(j[Qt]-wt)*.4),yt,.165*_,.125*_,8),n.t=null)}return C(()=>{if(v)return n.ball(e,.13*_,.13*_,.13*_,...j);let Pt=q?[0,0,1]:[0,-1,.15],wt=x?.035:.042*_;x||n.ball(e,.095*_,.11*_,.11*_,...j);for(let Qt=0;Qt<4;Qt++){let ee=(Qt-1.5)*.065*_,J=q?[j[0]+.03*L,j[1]+ee,j[2]+.06]:[j[0],j[1]-.06,j[2]+ee],tt=[J[0]+Pt[0]*.13,J[1]+Pt[1]*.13,J[2]+Pt[2]*.1],xt=q?[tt[0]-L*.12,tt[1],tt[2]-.02]:[tt[0]-L*.05,tt[1]-.11,tt[2]+.02];n.limb(e,J,tt,wt,wt),n.limb(T?lt(e,"#000",.4):e,tt,xt,wt,wt*(T?.3:.8))}n.limb(e,[j[0]-L*.05,j[1],j[2]],q?[j[0]-L*.13,j[1]+.08,j[2]+.12]:[j[0]-L*.08,j[1]-.12,j[2]+.14],wt*1.1,wt*.8)}),j},R=b(1,!!c||f),D=b(-1,c==="shield"||c==="book"||f>1),O="#6a4a2a",V="#9aa0a4";if(n.t=null,(c==="spear"||c==="staff")&&(n.t=1,n.cyl(O,.055,.05,7,R[0],.1,R[2]+.08,8),c==="spear"?(n.t=2,n.loft(V,[[R[0],6.9,R[2]+.08,.05,.05],[R[0],7.08,R[2]+.08,.055,.05],[R[0],7.2,R[2]+.08,.16,.035],[R[0],7.4,R[2]+.08,.13,.03],[R[0],7.95,R[2]+.08,.005,.005]],8),n.cyl("#8a6a30",.075,.075,.14,R[0],6.8,R[2]+.08,8)):(n.t=2,n.ring("#c9a040",.24,.045,R[0],7.32,R[2]+.08,0),n.t=7,n.ball("#7ab8d0",.15,.15,.15,R[0],7.32,R[2]+.08))),(c==="sword"||c==="shield")&&(n.push(R[0],R[1],R[2]+.1,0,1,.5),n.t=2,n.loft(V,[[0,.22,0,.085,.022],[0,1.9,0,.07,.02],[0,2.35,0,.035,.015],[0,2.55,0,.004,.004]],8,{sq:1.4}),n.box("#8a6a30",.5,.08,.12,0,.16,0),n.ball("#8a6a30",.075,.075,.075,0,-.26,0),n.t=1,n.cyl("#4a3020",.042,.042,.38,0,-.2,0,8),n.pop()),c==="shield"){if(n.push(D[0]-.1,D[1]+.1,D[2]+.16,-.25,1,0),n.t=1,n.loft("#7a4b2a",[[0,0,-.04,.98,.98],[0,0,.03,1,1],[0,0,.09,.8,.8],[0,0,.16,.4,.4],[0,0,.18,.1,.1]],26,{axis:"z"}),n.t=2,n.ring("#8a6a30",.97,.055,0,0,.03,0,0,24),n.ball(V,.24,.24,.15,0,0,.17),!v)for(let L=0;L<8;L++)n.ball(V,.045,.045,.04,Math.cos(L*.785)*.72,Math.sin(L*.785)*.72,.11);n.pop()}if(c==="club"&&(n.t=1,n.loft(O,[[R[0],R[1]-.35,R[2]+.02,.08,.08],[R[0],R[1]+.2,R[2]+.14,.09,.09],[R[0]+.1,R[1]+1.2,R[2]+.32,.2,.2],[R[0]+.14,R[1]+1.8,R[2]+.42,.29,.27],[R[0]+.16,R[1]+2.12,R[2]+.48,.2,.19],[R[0]+.16,R[1]+2.2,R[2]+.5,.05,.05]],12,{rough:.12}),!v))for(let L=0;L<7;L++){let q=L*2.2;n.cyl("#5a5c60",.05,.004,.22,R[0]+.13+Math.cos(q)*.28,R[1]+1.35+L*.1,R[2]+.38+Math.sin(q)*.28,5,Math.sin(q)*1.5,0,-Math.cos(q)*1.5)}if(c==="axe"&&(n.t=1,n.cyl(O,.06,.055,3.4,R[0],R[1]-1,R[2]+.1,8),n.t=2,n.push(R[0],R[1]+1.95,R[2]+.1),n.loft(V,[[0,0,-.12,.09,.13],[0,0,.1,.08,.14],[0,-.02,.4,.05,.3],[0,-.05,.62,.012,.5]],12,{axis:"z"}),n.pop()),c==="book"){n.t=1,n.push(0,3.38,1.02,0,1,.4),n.box("#7a3b2e",1,.05,.72),n.t=3;for(let L of[-1,1])n.box("#e6dcc0",.46,.07,.64,L*.24,.05,0,0,0,L*.06);n.pop()}if(n.t=g,d){let L=[[0,2.7,-.3,.26],[0,2,-.75,.22],[0,1.1,-1.2,.16],[.1,.45,-1.75,.1],[.25,.2,-2.4,.03]];for(let q=0;q<4;q++)n.limb(e,L[q],L[q+1],L[q][3]*_,L[q+1][3]*_,9)}if(p)for(let L of[-1,1]){let q=[L*.3,4.4,-.35],k=[L*1.5,5.9,-.8],Y=[[L*3.3,5.3,-1.2],[L*3.1,3.6,-1.1],[L*2.2,2.5,-.95],[L*1.1,2.3,-.7]],j=lt(e,"#000",.3);n.limb(j,q,k,.13,.09),Y.forEach(wt=>n.limb(j,k,wt,.07,.02));let yt=lt(e,"#1a0808",.5),Pt=[...Y,[L*.3,3,-.4]];for(let wt=0;wt<4;wt++)an(n,yt,k,Pt[wt],Pt[wt+1]);an(n,yt,k,Pt[4],q)}pn(n,s,s==="man"||s==="woman"?4.82:4.85,(r>1.35?1.2:.98)*(h<4.5?1.12:1),e,void 0,u,g),n.t=null,n.pop()}function an(n,t,e,i,s){let r=n.tint(t),a=[(i[1]-e[1])*(s[2]-e[2])-(i[2]-e[2])*(s[1]-e[1]),(i[2]-e[2])*(s[0]-e[0])-(i[0]-e[0])*(s[2]-e[2]),(i[0]-e[0])*(s[1]-e[1])-(i[1]-e[1])*(s[0]-e[0])],c=Math.hypot(...a)||1,h=n.m.elements,u=o=>[h[0]*o[0]+h[4]*o[1]+h[8]*o[2]+h[12],h[1]*o[0]+h[5]*o[1]+h[9]*o[2]+h[13],h[2]*o[0]+h[6]*o[1]+h[10]*o[2]+h[14]],f=Math.hypot(h[0],h[1],h[2]),d=o=>[(h[0]*o[0]+h[4]*o[1]+h[8]*o[2])/f,(h[1]*o[0]+h[5]*o[1]+h[9]*o[2])/f,(h[2]*o[0]+h[6]*o[1]+h[10]*o[2])/f];for(let[o,l]of[[[e,i,s],1],[[e,s,i],-1]])for(let p of o)n.p.push(...u(p)),n.n.push(...d(a.map(x=>x/c*l))),n.c.push(r[0],r[1],r[2]),n.a.push(0,0,r[3])}function df(n,{c:t,L:e=3,H:i=2.4,r:s=.6,kind:r="wolf",tail:a=1.4,legw:c=.16,hair:h,belly:u,t:f=8}){let d=i-s*.55,o=e/2,l=c*.98,p=u||lt(t,"#e8dcc0",.18);n.t=f,n.loft(t,[[0,d,-o*1.02,s*.3,s*.35],[0,d+.04,-o*.85,s*.78,s*.82],[0,d,-o*.5,s*.9,s*.92],[0,d-s*.02,0,s*.84,s*.84],[0,d-s*.08,o*.4,s*1.02,s*1.08],[0,d+s*.05,o*.75,s*.88,s*.98],[0,d+s*.3,o*1.05,s*.55,s*.62],[0,d+s*.5,o*1.2,s*.3,s*.35]],18,{axis:"z"}),n.loft(p,[[0,d-s*.35,-o*.5,s*.5,s*.52],[0,d-s*.4,o*.1,s*.55,s*.52],[0,d-s*.45,o*.5,s*.55,s*.6]],12,{axis:"z"});for(let x of[-1,1]){let g=o*.62,m=-o*.68,y=x*s*.62;n.limb(t,[y,d-s*.1,g],[y*1.08,i*.5,g-.06],l*1.5,l),n.limb(t,[y*1.08,i*.5,g-.06],[y*1.05,.2,g+.02],l,l*.62),n.limb(t,[y,d,m],[y*1.1,i*.52,m+.22],l*2,l*1.1),n.limb(t,[y*1.1,i*.52,m+.22],[y*1.1,i*.3,m-.22],l*1.1,l*.7),n.limb(t,[y*1.1,i*.3,m-.22],[y*1.08,.18,m-.1],l*.7,l*.62);for(let _ of[g+.06,m-.04])if(n.ball(t,l*.95,.13,l*1.35,y*1.06,.12,_+.1),!n.lo)for(let v=-1;v<2;v++)n.t=0,n.limb("#2c2620",[y*1.06+v*l*.5,.1,_+l*1.2],[y*1.06+v*l*.55,.03,_+l*1.7],l*.18,.01),n.t=f}if(r==="wolf"&&!n.lo)for(let x=0;x<9;x++)n.limb(lt(t,"#000",.25),[0,d+s*.85,o*(.8-x*.14)],[0,d+s*1.02,o*(.55-x*.14)],.09,.03);if(n.limb(t,[0,d+s*.25,o*.85],[0,d+s*1.05,o*1.25],s*.62,s*.46,10),n.push(0,0,o*1.25),pn(n,r,d+s*.72,s*1.35,t,void 0,h,f),n.pop(),n.t=f,a){let x=[0,d+s*.3,-o*.98],g=[0,d-.1,-o-a*.5],m=[.1,d-.55,-o-a];n.limb(t,x,g,s*.22,s*.24),n.limb(t,g,m,s*.24,.05)}}var Bc=(n,t,e)=>{n.push(0,0,t),e(),n.pop()};function zc(n,t,e,i=!1){let s=new Sn(i),r=Un(e+uf(t||n)),a=o=>o[Math.floor(r()*o.length)],c=(t||"").toLowerCase(),h=o=>{for(let[l,p]of[["black","#25242a"],["white","#e4e0d4"],["albino","#e9e2d8"],["red","#a03a2a"],["green","#4f7a3a"],["blue","#3f5f94"],["brown","#6a4a30"],["grey","#86868a"],["gray","#86868a"],["yellow","#c8a83a"],["gold","#c89a3a"],["violet","#6a4a8a"],["bronze","#8a6a34"],["iron","#5a5c60"],["stone","#8f8a80"],["crystal","#a8c8d8"],["fire","#c8521e"],["clay","#9a6a4a"],["obsidian","#1d1b22"]])if(c.includes(l))return p;return o};/petrif|statue/.test(c)&&(s.mono="#8f8a80",s.monoT=0);let u=se(c,/priest|cleric|acolyte|cultist|monk|wizard|mage|magic|sorcer|scholar|sage|oracle|alchem|shaman|necro|warlock|druid/)?"robe":se(c,/guard|soldier|warrior|fighter|legion|captain|leader|chief|knight|merc|thegn|marine|hoplite/)?"war":se(c,/slave|prisoner|captive|child|servant|worker/)?"poor":"any",f=o=>Ws(s,o),d=se(c,/captain|leader|chief|king|lord|queen|general/);switch(s.t=4,n){case"troll":f({skin:h("#5f7a58"),cloth:"#5a4632",kind:"troll",bulk:1.55,h:se(c,/child|young|whelp/)?5:8.4,hair:"#2c3a2c",hold:u==="robe"?"staff":a(["club",null,"axe"]),robe:u==="robe"});break;case"goblin":f({skin:h("#8a8a4a"),cloth:a(Gs),kind:"goblin",h:se(c,/bugbear|hobgoblin|ogre/)?6.4:3.9,bulk:1.05,armour:u==="war"?"#6e6a58":void 0,hold:a(["spear","sword","club",null])});break;case"frogman":f({skin:h("#5f7c48"),cloth:a(["#4a4030","#64503a","#3a5048"]),kind:"frog",h:5,bulk:1.2,hold:u==="robe"?"staff":a(["spear","club",null]),robe:u==="robe"});break;case"zombie":f({skin:h("#7f8466"),cloth:a(["#4c443a","#5a5348","#3f4440"]),kind:"man",hair:"#2a2620",pose:2});break;case"skeleton":f({skin:h("#d9d0b8"),cloth:"#5a4a3a",bone:!0,kind:"skull",hold:a(["sword","spear",null,"shield"])});break;case"golem":{let o=h("#8a8478");s.mono=o,s.monoT=se(c,/iron|bronze|gold|metal/)?2:se(c,/crystal|glass/)?7:se(c,/flesh/)?4:0,Ws(s,{skin:o,cloth:o,legs:o,armour:lt(o,"#000",.12),kind:"bald",bulk:1.5,h:8});break}case"robot":{let o=h("#9a8a5c");s.t=2,s.loft(o,[[0,1.5,0,.55,.55],[0,1.8,0,.95,.9],[0,2.9,0,1.12,1.02],[0,3.8,0,1.05,.95],[0,4.1,0,.7,.65]],24),s.loft(o,[[0,4.05,0,.95,.92],[0,4.4,0,1,.98],[0,4.85,0,.72,.7],[0,5.05,0,.2,.2]],24);for(let l of[2.1,3.6])s.ring("#6e5f38",l>3?1.08:1.02,.05,0,l,0);if(s.ring("#4a4a48",.32,.07,0,4.45,.93,0),s.t=6,s.ball("#7fe0ff",.27,.27,.14,0,4.45,.95),s.t=2,!i)for(let l=0;l<16;l++)s.ball("#6e5f38",.05,.05,.05,Math.cos(l*.393)*1.13,2.9,Math.sin(l*.393)*1.03);for(let l of[-1,1]){s.limb("#5e5a50",[l*.5,1.8,0],[l*.85,1,.25],.2,.17),s.limb("#5e5a50",[l*.85,1,.25],[l*.8,.2,0],.17,.15),s.loft("#4a4a48",[[l*.8,0,.08,.36,.5],[l*.8,.2,.05,.28,.38]],16),s.ball("#6e5f38",.3,.3,.3,l*1.12,3.7,0),s.limb("#5e5a50",[l*1.15,3.7,0],[l*1.55,2.8,.1],.17,.15),s.limb("#5e5a50",[l*1.55,2.8,.1],[l*1.45,2.3,.8],.15,.13);for(let p of[-1,1])s.limb("#4a4a48",[l*1.45,2.3+p*.1,.8],[l*1.42,2.3+p*.06,1.2],.07,.03)}break}case"ghost":{let o="#b9d4dc";s.t=7,s.loft(o,[[.25,.7,-.5,.1,.06,.2],[.12,1.4,-.25,.38,.24,.2],[0,2.4,-.05,.55,.38,.12],[0,3.4,0,.5,.34,.05],[0,4.2,0,.72,.38,.02],[0,4.55,0,.5,.3,0],[0,4.8,0,.2,.18,0]],24,{n:7,twist:.2});for(let l of[-1,1]){s.limb(o,[l*.68,4.3,0],[l*.9,3.6,.4],.19,.15),s.limb(o,[l*.9,3.6,.4],[l*.7,3.6,1.2],.15,.06);for(let p=-1;p<2;p++)s.limb(o,[l*.7,3.6,1.2],[l*(.7+p*.09),3.52,1.55],.035,.012)}pn(s,"skull",4.6,1,o);break}case"goatman":f({skin:h("#8a6a4a"),cloth:"#5a4632",kind:"goat",h:6.4,bulk:1.25,skinT:8,hold:a(["spear","axe","club"])});break;case"lizardman":f({skin:h("#4f7a5a"),cloth:"#6a5a3a",kind:"croc",h:6.4,bulk:1.15,tail:!0,hold:a(["spear","club"])});break;case"fishman":f({skin:h("#5a8088"),cloth:"#4a5a4a",kind:"fish",bulk:1.1,hold:a(["spear",null])});break;case"baboon":if(se(c,/thoth|priest|scribe/))f({skin:"#7a6a50",cloth:"#d8ccb0",kind:"baboon",h:5,robe:!0,hair:"#8a7a5a",skinT:8});else{let o=h("#7a6a4a");df(s,{c:o,L:2.6,H:2.2,r:.62,kind:"baboon",tail:1,hair:lt(o,"#fff",.15)})}break;case"halfling":f({skin:a(Qo),cloth:a(Gs),h:3.5,hair:"#5a3a20",hold:u==="war"?"sword":null});break;case"dwarf":f({skin:a(Qo),cloth:a(Gs),h:4.3,bulk:1.35,hair:"#7a4a24",armour:u==="war"?"#7a7e84":void 0,hold:"axe"});break;case"demon":f({skin:h("#8a3428"),cloth:"#2a1e1c",kind:"horned",h:7.2,bulk:1.35,wings:r()>.35,tail:!0,hold:a(["sword",null])});break;case"wolf":df(s,{c:h(se(c,/bear/)?"#4a3626":se(c,/cat|lion|leopard|panther|tiger/)?"#b08a4a":se(c,/boar|pig/)?"#5a463a":"#6a6258"),L:se(c,/bear/)?4.6:3.4,H:se(c,/bear/)?3.6:2.7,r:se(c,/bear/)?1.05:.62,kind:se(c,/lion/)?"lion":se(c,/bear/)?"bear":"wolf",tail:se(c,/bear/)?.3:1.5,legw:se(c,/bear/)?.34:.18,hair:"#5a3a1c"});break;case"lizard":{let o=h("#6a7a4a"),l=lt(o,"#efe6c0",.4);s.loft(o,[[0,.3,-4.6,.03,.03],[.35,.35,-3.7,.14,.14],[.2,.55,-2.7,.3,.28],[0,.8,-1.7,.52,.42],[0,.92,-.6,.8,.55],[0,.92,.5,.84,.56],[0,.88,1.4,.6,.45],[0,.86,2,.42,.36],[0,.84,2.3,.3,.26]],18,{axis:"z"}),s.loft(l,[[0,.62,-1.6,.35,.28],[0,.62,0,.62,.34],[0,.62,1.5,.42,.28]],12,{axis:"z"});for(let p of[-1,1])for(let x of[-1.1,1.1]){let g=x>0?1:-1;if(s.limb(o,[p*.55,.85,x],[p*1.3,.85,x-g*.1],.25,.18),s.limb(o,[p*1.3,.85,x-g*.1],[p*1.42,.18,x+.15],.17,.11),!i)for(let m=-1;m<2;m++)s.limb(lt(o,"#000",.25),[p*1.42,.12,x+.2],[p*(1.42+m*.16),.04,x+.6],.06,.015)}Bc(s,1.95,()=>pn(s,"croc",.6,1.25,o));for(let p=0;p<(i?5:13);p++){let x=i?p*2.6:p;s.cyl(lt(o,"#000",.35),.12,.01,.36-Math.abs(x-7)*.02,0,1.32-Math.abs(x-7)*.055,1.7-x*.4,5,-.4)}break}case"rat":{let o=h("#5a4e44");s.t=8,s.loft(o,[[0,.42,-.9,.12,.12],[0,.5,-.6,.38,.36],[0,.54,-.15,.42,.42],[0,.48,.35,.33,.34],[0,.5,.7,.22,.24],[0,.5,.85,.1,.1]],14,{axis:"z"}),Bc(s,.72,()=>pn(s,"rat",.3,.8,o,void 0,void 0,8)),s.t=4;let l=[[0,.4,-.85],[.1,.16,-1.4],[.35,.08,-1.9],[.3,.06,-2.5]];for(let p=0;p<3;p++)s.limb("#b08a80",l[p],l[p+1],.075-p*.02,.055-p*.02);for(let p of[-1,1])for(let x of[-.5,.4])s.t=8,s.limb(o,[p*.26,.38,x],[p*.34,.14,x+.06],.13,.07),s.t=4,s.limb("#b08a80",[p*.34,.08,x+.02],[p*.36,.03,x+.24],.05,.025);break}case"bat":{let o=se(c,/stirge|bloodsucker/),l=h(o?"#7a3a30":"#3a302c");s.t=8,s.loft(l,[[0,-.05,-.6,.08,.08],[0,0,-.35,.25,.27],[0,.05,.05,.32,.34],[0,.06,.35,.2,.22],[0,.06,.45,.08,.08]],14,{axis:"z"}),Bc(s,.38,()=>pn(s,o?"ibis":"rat",-.12,.62,l,void 0,void 0,8)),s.t=4;let p=lt(l,"#a66",.25),x=lt(l,"#000",.2);for(let g of[-1,1]){let m=[g*.2,.12,.1],y=[g*1.1,.55,.25],_=[[g*2.6,.5,.1],[g*2.3,.25,-.8],[g*1.5,.1,-1],[g*.8,0,-.95]];s.limb(x,m,y,.06,.045),_.forEach(w=>s.limb(x,y,w,.035,.012));let v=[..._,[g*.15,0,-.45]];for(let w=0;w<4;w++)an(s,p,y,v[w],v[w+1]);an(s,p,y,v[4],m)}break}case"spider":{let o=h("#352c2a");if(s.t=8,s.loft(o,[[0,1.2,-2,.15,.14],[0,1.38,-1.7,.6,.55],[0,1.45,-1.1,.85,.78],[0,1.32,-.5,.6,.56],[0,1.2,-.2,.2,.2]],20,{axis:"z"}),s.loft(o,[[0,1.15,-.3,.25,.2],[0,1.18,.1,.5,.36],[0,1.14,.5,.4,.3],[0,1.08,.75,.2,.18]],16,{axis:"z"}),!i)for(let l=0;l<3;l++)s.ball(lt(o,"#b04a2a",.6),.16-l*.03,.05,.12,0,2.16-l*l*.05,-1.45+l*.38);for(let l of[-1,1]){for(let p=0;p<4;p++){let x=.5-p*.26,g=1.9-p*1.25,m=[l*1.45,2.25,x+(g-x)*.45],y=[l*2.1,1.1,x+(g-x)*.8];s.limb(o,[l*.35,1.12,x],m,.1,.085),s.limb(o,m,y,.085,.06),s.limb(o,y,[l*2.45,0,g],.055,.02)}s.t=0,s.limb("#1a1412",[l*.14,1,.72],[l*.12,.72,.95],.09,.05),s.limb("#1a1412",[l*.12,.72,.95],[l*.06,.5,.85],.045,.006),s.t=8,s.limb(o,[l*.25,1,.7],[l*.35,.95,1.2],.06,.04)}s.t=7;for(let[l,p,x]of[[.09,1.34,.075],[.22,1.32,.055],[.12,1.2,.045],[.26,1.2,.04]])for(let g of[-1,1])s.ball("#b0241a",x,x,x,g*l,p,.68-l*.5);break}case"insect":{let o=h("#4a3a24");s.t=7,s.loft(o,[[0,.8,-2,.08,.08],[0,.86,-1.7,.42,.34,.02],[0,.95,-1.1,.66,.52,.02],[0,.92,-.5,.5,.42],[0,.85,-.25,.2,.2]],18,{axis:"z"}),s.loft(o,[[0,.85,-.3,.2,.2],[0,.95,.1,.42,.38],[0,.88,.5,.25,.24]],16,{axis:"z"}),s.loft(lt(o,"#000",.25),[[0,.85,.5,.2,.18],[0,.86,.8,.38,.3],[0,.8,1.12,.26,.2],[0,.78,1.2,.08,.06]],14,{axis:"z"});for(let l of[-1,1]){for(let p=0;p<3;p++){let x=.35-p*.3,g=[l*1,1.35,x+(1-p)*.4],m=[l*1.45,0,x+(1-p)*.9];s.limb(o,[l*.3,.82,x],g,.075,.055),s.limb(o,g,m,.05,.018)}s.limb(o,[l*.14,1.05,1.05],[l*.45,1.5,1.5],.03,.025),s.limb(o,[l*.45,1.5,1.5],[l*.6,1.4,2.1],.025,.012),s.limb("#2a1c10",[l*.18,.72,1.1],[l*.28,.66,1.45],.08,.05),s.limb("#2a1c10",[l*.28,.66,1.45],[l*.06,.64,1.68],.05,.008),s.ball("#1a1008",.11,.13,.13,l*.3,.95,.92)}if(se(c,/bee|wasp|fly/))for(let l of[-1,1])for(let p of[0,1])an(s,"#c8d0d0",[l*.15,1.25,.1-p*.15],[l*(1.7-p*.3),1.7,-.2-p*.7],[l*(.9-p*.2),1.45,-1-p*.5]);break}case"centipede":{let o=h("#7a4a28"),l=11;s.t=7;for(let p=0;p<l;p++){let x=2.3-p*.46,g=Math.sin(p*.75)*.42,m=Math.sin((p+1)*.75)*.42;s.loft(p%2?o:lt(o,"#000",.2),[[m,.42,x-.5,.2,.16],[(g+m)/2,.46,x-.28,.36-p*.01,.24],[g,.45,x,.3,.2],[g,.42,x+.1,.18,.12]],12,{axis:"z"});for(let y of[-1,1])s.limb("#a8702e",[g+y*.25,.42,x-.2],[g+y*.65,.5,x-.15],.045,.04),s.limb("#a8702e",[g+y*.65,.5,x-.15],[g+y*.92,0,x-.05-p*.03],.038,.01)}s.loft("#5a2a18",[[0,.42,2.3,.22,.16],[0,.45,2.6,.32,.2],[0,.4,2.9,.16,.12]],12,{axis:"z"});for(let p of[-1,1])s.limb("#c88a3a",[p*.14,.52,2.8],[p*.5,.85,3.5],.035,.012),s.limb("#2a1410",[p*.2,.36,2.8],[p*.08,.3,3.12],.06,.008),s.ball("#100808",.05,.05,.05,p*.2,.55,2.74);break}case"snake":{let o=h("#6a6a34"),l=lt(o,"#000",.4),p=[],x=i?16:40;for(let g=0;g<=x;g++){let m=g/x,y=m*11,_=1.6-m*1.05;p.push([Math.cos(y)*_,.26+m*.75,Math.sin(y)*_,.05+Math.min(.26,m*2)])}p.push([.1,1.35,.35,.3],[0,1.9,.28,.28],[0,2.4,.05,.25],[0,2.75,0,.23]);for(let g=0;g<p.length-1;g++)s.limb(g%4<2?o:l,p[g],p[g+1],p[g][3],p[g+1][3],9);pn(s,"snake",2.95,.95,o);break}case"squid":{let o=h("#7a4a52"),l=lt(o,"#e8c8b8",.45);s.loft(o,[[0,1.6,-3,.1,.08],[0,1.65,-2.5,.6,.5],[0,1.6,-1.5,1.08,.95],[0,1.5,-.5,1,.92],[0,1.35,.15,.75,.7],[0,1.2,.5,.5,.45]],20,{axis:"z"}),s.t=7;for(let p of[-1,1])s.ball("#e0d8b0",.27,.27,.27,p*.78,1.65,-.05),s.ball("#101010",.1,.16,.1,p*.98,1.67,.08);s.t=4;for(let p=0;p<8;p++){let x=(p-3.5)*.36,g=Math.sin(p*2.1),m=[[Math.sin(x)*.5,1.05,.3],[Math.sin(x)*1.5,.55+p%2*.7,1.1+Math.cos(x)*.6],[Math.sin(x)*2.6,.25+p%3*.6,1.2+Math.cos(x)*1.6],[Math.sin(x+g*.2)*3.4,.2+p%3*.95,1+Math.cos(x)*2.9],[Math.sin(x+g*.35)*3.6,.55+p%3*1.1,.9+Math.cos(x)*3.7]];for(let y=0;y<4;y++)s.limb(o,m[y],m[y+1],.26-y*.06,.2-y*.06,8);if(!i)for(let y=1;y<4;y++)for(let _ of[0,.5])s.ball(l,.075,.05,.075,m[y][0]+(m[y+1][0]-m[y][0])*_,m[y][1]+(m[y+1][1]-m[y][1])*_-.17+y*.03,m[y][2]+(m[y+1][2]-m[y][2])*_)}break}case"fish":{let o=h("#7f98a0");s.t=7,s.loft(o,[[0,0,-1.2,.05,.12],[0,0,-.9,.1,.2],[0,.02,-.3,.27,.5],[0,0,.35,.29,.5],[0,-.03,.8,.2,.3],[0,-.05,1.02,.07,.1]],16,{axis:"z"});let l=lt(o,"#000",.3);an(s,l,[0,0,-1.1],[0,.55,-1.75],[0,.02,-1.45]),an(s,l,[0,0,-1.1],[0,.02,-1.45],[0,-.5,-1.7]),an(s,l,[0,.45,.3],[0,.95,-.2],[0,.4,-.6]);for(let p of[-1,1])an(s,l,[p*.27,-.1,.4],[p*.65,-.35,-.05],[p*.27,-.25,.15]),s.ball("#e8e4d0",.075,.08,.08,p*.2,.12,.68),s.ball("#101010",.04,.045,.045,p*.255,.13,.71);break}case"jelly":{let o=h(se(c,/ochre/)?"#b08a2a":se(c,/black|pudding/)?"#1e1c20":se(c,/ooze/)?"#6a6e70":"#7aa070");if(s.t=7,se(c,/cube/))s.box("#9ac0b0",4.6,4.6,4.6,0,0,0);else{s.loft(o,[[0,.02,0,2.3,2.05,.14],[0,.25,0,2.15,1.9,.12],[.1,.6,0,1.75,1.5,.1],[.2,.95,.1,1.1,1,.1],[.25,1.15,.1,.4,.35,.05],[.25,1.18,.1,.04,.04,0]],30,{n:5,twist:.25});for(let[l,p,x]of[[-1.9,1.3,.6],[1.9,-1.2,.5],[.8,1.9,.45],[-.7,.4,.4]])s.ball(lt(o,"#fff",.12),x,x*.55,x*.9,l,l===-.7?.95:.2,p);if(!i)for(let l=0;l<8;l++)s.ball(lt(o,"#fff",.3),.1,.09,.1,Math.cos(l*2.4)*(.4+l*.15),1.02-l*.09,Math.sin(l*2.4)*(.4+l*.15))}break}case"plant":{let o=h("#5a7a3a");if(se(c,/fung|mushroom|shriek|mold|myc/)){s.loft("#c8bca0",[[0,0,0,.7,.7,.06],[0,.4,0,.48,.48,.03],[.05,1.6,0,.38,.38],[0,2.7,0,.34,.34]],16);let l=h("#8a4a6a");if(s.loft("#d8ccb0",[[0,2.5,0,.4,.4,0],[0,2.42,0,1.45,1.4,.015]],30,{n:30,open:1}),s.loft(l,[[0,2.42,0,1.5,1.45],[0,2.62,0,1.6,1.55],[0,3.05,0,1.25,1.2],[0,3.38,0,.6,.58],[0,3.46,0,.06,.06]],24,{rough:.05}),!i)for(let p=0;p<9;p++)s.ball(lt(l,"#fff",.55),.15,.07,.15,Math.cos(p*2.4)*(.3+p*.11),3.36-p*p*.012,Math.sin(p*2.4)*(.3+p*.11))}else{s.t=5;for(let l=0;l<11;l++){let p=l*.7,x=1+l%3*.5,g=1.5+l%4*.7,m=[Math.cos(p)*x*.55,g*.7,Math.sin(p)*x*.55],y=[Math.cos(p)*x,g,Math.sin(p)*x];s.limb(o,[0,.1,0],m,.16,.11),s.limb(o,m,y,.11,.05);for(let _=0;_<2;_++)s.leaf(lt(o,"#fff",.12),1,y[0],y[1]+.1,y[2],1.5,1.5,p+_*1.57,.5,l,0,1,0)}s.t=4,s.ball("#8a2a3a",.5,.42,.5,0,1.2,0),Nn(s,1.4,.4,.5,.22,5,1)}break}case"eye":{let o=h("#8a5a4a");if(s.ball(o,1.7,1.62,1.62,0,0,0,2),!i)for(let l=0;l<16;l++){let p=l*2.4,x=1-l/8,g=Math.sqrt(1-x*x);Math.sin(p)*g>.5||s.ball(lt(o,"#000",.2),.22,.22,.22,Math.cos(p)*g*1.6,x*1.5,Math.sin(p)*g*1.5)}s.t=7,s.ball("#e8e0cc",.78,.78,.5,0,.25,1.28,2),s.ball("#2a5a3a",.4,.4,.2,0,.25,1.66),s.ball("#080808",.18,.24,.12,0,.25,1.82),s.t=4;for(let l of[1,-1])s.loft(o,[[-.8,.25+l*.15,1.3,.07,.1],[-.4,.25+l*.68,1.5,.1,.13],[0,.25+l*.84,1.55,.11,.14],[.4,.25+l*.68,1.5,.1,.13],[.8,.25+l*.15,1.3,.07,.1]],8);s.ball("#2a1410",.8,.24,.3,0,-.88,1.22),Nn(s,-.82,1.5,1.2,.26,9),Nn(s,-1.12,1.46,1,.22,7,1);for(let l=0;l<9;l++){let p=l*.698,x=Math.cos(p),g=Math.sin(p)*.8-.1;s.limb(o,[x*.7,1.35,g*.7],[x*1.1,2,g*1.1],.13,.09),s.limb(o,[x*1.1,2,g*1.1],[x*1.35,2.45,g*1.35+.1],.09,.08),s.t=7,s.ball("#e8e0cc",.19,.19,.19,x*1.38,2.58,g*1.38+.12),s.ball("#101010",.09,.09,.06,x*1.38,2.6,g*1.38+.28),s.t=4}break}default:{let o=se(c,/woman|witch|priestess|queen|lady|girl|harpy/)?"woman":se(c,/king|lord|prince|emperor/)?"king":r()<.4?"woman":"man",l=u==="war"||se(c,/bandit|brigand|thief|assassin/);f({skin:a(Qo),cloth:u==="poor"?"#8a7a60":h(a(Gs)),kind:o,robe:u==="robe"||o==="woman"&&!l&&r()<.6,hair:a(["#2a1c12","#5a3a1e","#8a6a3a","#777777","#1a1614"]),armour:l&&r()<.6?"#8a8e92":void 0,h:se(c,/giant|ogre/)?9.5:se(c,/child/)?3.6:5.3+r()*.8,bulk:se(c,/giant|ogre/)?1.4:1,hold:u==="robe"?a(["staff","book",null]):l?a(["spear","sword","shield"]):null,cloak:d||u!=="poor"&&r()<.3?a(Gs):null})}}return s.geo()}var pf={wood:"#7a5634",oak:"#6e4a2a",ebony:"#2c2422",stone:"#8f8a7f",marble:"#d9d4c8",granite:"#77767a",basalt:"#3c3c42",obsidian:"#1f1d26",limestone:"#c2b596",sandstone:"#b99a68",alabaster:"#e8dfce",porphyry:"#6a3440",slate:"#545a62",onyx:"#26232a",jade:"#5a9a78",bronze:"#8f6a34",brass:"#b08a3c",copper:"#a5623a",iron:"#55575c",steel:"#8a9098",gold:"#d2a53a",silver:"#b8bcc2",lead:"#60646c",bone:"#d9d0b8",ivory:"#e6dcc0",crystal:"#a9cfe0",glass:"#a9c8c8",clay:"#a5673f",leather:"#6a4426",cloth:"#7a3b36",metal:"#7a7c80",ceramic:"#b07a52",wicker:"#a5834e"},gf={red:"#9a3226",crimson:"#8a1e26",scarlet:"#a82a22",green:"#48703a",blue:"#365a90",azure:"#4a86b8",purple:"#5c3a78",violet:"#5c3a78",yellow:"#c8a63e",golden:"#c89a34",gold:"#c89a34",gilded:"#c89a34",black:"#24222a",white:"#e4ded0",grey:"#85858a",gray:"#85858a",brown:"#6a4a2e",orange:"#b8682a",pink:"#c08a8a",silver:"#b8bcc2",bronze:"#8f6a34",ochre:"#b8863a"},me=(n,t)=>pf[n.mt]||gf[n.co]||pf[t]||t,Fe=(n,t)=>gf[n.co]||t,xf=n=>[n.t,n.mt||"",n.co||"",n.v||"",n.br?1:0,n.on?1:0,Math.round((n.h||0)*2)/2,Math.round((n.L||0)*2)/2,Math.round((n.W||0)*2)/2,n.st||"",Math.abs(Math.round(n.x*7+n.z*13))%3].join("|");var mf={wood:1,oak:1,ebony:1,wicker:1,bronze:2,brass:2,copper:2,iron:2,steel:2,gold:2,silver:2,lead:2,metal:2,crystal:7,glass:7,jade:7,obsidian:7,leather:4,cloth:3},T1={table:1,desk:1,chair:1,bench:1,workbench:1,bookcase:1,shelf:1,cabinet:1,chest:1,bed:1,bunk:1,barrel:1,crate:1,rack:1,ladder:1,boat:1,cart:1,gong:1,tree:1,bedroll:3,sack:3,rug:3,tapestry:3,banner:3,drape:3,tent:3,straw:5,nest:5,reeds:5,shrub:5,plant:5,lichen:5,web:3,cauldron:2,brazier:2,torch:1,candle:2,lantern:2,anvil:2,manacles:2,lever:2,crank:2,portcullis:2,cage:2,coins:2,spike:2,machine:2,tank:2,mirror:2,orb:7,crystal:7,mushroom:4,egg:4};function kc(n,t=!1){let e=new Sn(t),i=Un(Math.abs(Math.round(n.x*7+n.z*13))%3+11),s=Math.round((n.h||0)*2)/2,r=Math.round((n.L||0)*2)/2,a=Math.round((n.W||0)*2)/2,c="#8f8a7f",h=me(n,"wood"),u=lt(h,"#000",.3),f=(o,l)=>o+i()*(l-o);e.t=mf[n.mt]??T1[n.t]??0;let d=e.t;switch(n.t){case"column":{let o=me(n,{fused:"#c9ccd2",dark:"#6c6a72",pebbled:"#5f6858",carved:"#a58a66",cave:"#756c62"}[n.st]||"limestone"),l=s||10,p=lt(o,"#000",.1),x=lt(o,"#fff",.08);if(n.br){e.box(p,2.3,.5,2.3),e.loft(o,[[0,.4,0,1,1],[0,.8,0,.92,.92],[0,l*.7,0,.88,.88],[.05,l*.78,.05,.8,.84],[.2,l*.84,.12,.5,.6],[.3,l*.87,.2,.15,.2]],32,{fold:.025,n:16});for(let y=0;y<4;y++)e.rock(o,.45,.35,.4,Math.cos(y*1.7)*1.5,.25,Math.sin(y*1.7)*1.5,y+1);break}if(n.st==="cave"){let y=[];for(let _=0;_<=10;_++){let v=_/10,w=.62+1.05*Math.pow(Math.abs(v-.52)*2,2.2);y.push([Math.sin(v*5)*.12,l*v,Math.cos(v*4)*.12,w,w*.94])}e.loft(o,y,18,{rough:.16});break}e.box(p,2.15,.38,2.15),e.loft(p,[[0,.38,0,1.02,1.02],[0,.5,0,1.08,1.08],[0,.62,0,1.02,1.02],[0,.7,0,.9,.9],[0,.8,0,.94,.94],[0,.9,0,.86,.86]],28);let g=l-1.7,m={fold:.03,n:16,open:1};e.loft(o,[[0,.85,0,.82,.82],[0,l*.35,0,.84,.84],[0,g,0,.72,.72]],t?16:48,m),e.loft(x,[[0,g-.1,0,.78,.78],[0,g+.05,0,.8,.8],[0,g+.15,0,.74,.74]],24),e.loft(x,[[0,g+.12,0,.72,.72,0],[0,g+.5,0,.76,.76,.03],[0,g+.95,0,.92,.92,.06],[0,g+1.22,0,1.14,1.14,.08],[0,g+1.3,0,1.08,1.08,.06]],t?16:40,{n:8}),e.box(p,2.2,.45,2.2,0,l-.45,0);break}case"tree":{let o=n.v||"oak",l={birch:"#c9c4b4",dead:"#6e6558",pine:"#5b4433"}[o]||"#5d4a36",p=o==="pine"?32:o==="birch"?24:25,x={oak:0,maple:0,birch:1,pine:2}[o];if(e.t=1,o==="pine"){e.loft(l,[[0,-.8,0,1.3,1.3,.12],[0,.6,0,.85,.85,.08],[.1,p*.4,0,.6,.6],[0,p*.93,.1,.08,.08]],10,{n:5}),e.t=5;let C=["#3c5a34","#466640","#33502e"];for(let M=0;M<(t?7:13);M++){let b=M/(t?7:13),R=5+b*(p-5),D=7.4*(1-b)+.7,O=t?4:Math.round(8-b*3);for(let V=0;V<O;V++){let X=V/O*6.283+M*1.1+f(-.2,.2),L=D*f(.85,1.1);!t&&b<.8&&(e.t=1,e.limb(l,[0,R+.3,0],[Math.sin(X)*L*.7,R-.5,Math.cos(X)*L*.7],.1,.04),e.t=5),e.leaf(C[(M+V)%3],2,Math.sin(X)*L*.55,R-L*.1,Math.cos(X)*L*.55,L*(t?1.6:1.05),L*1.15,X,-1.15-f(0,.25),0,0,R-5,0)}}for(let M=0;M<2;M++)e.leaf(C[0],2,0,p-.4,0,2.4,3.6,M*1.57,0,0,0,p-6,0);break}let g=o==="birch"?.62:1.15,m=[f(-.9,.9),f(-.9,.9)],y=p*(o==="birch"?.5:.36),_=[m[0],y,m[1]];if(e.loft(l,[[0,-1,0,g*1.9,g*1.9,.22],[0,.1,0,g*1.45,g*1.4,.16],[m[0]*.1,1.4,m[1]*.1,g,g,.07],[m[0]*.45,y*.55,m[1]*.5,g*.82,g*.8,.04],[..._,g*.7,g*.68,.02]],14,{n:5,twist:.15}),o==="birch"&&!t)for(let C=0;C<12;C++){let M=C*2.4,b=1.5+C*.85,R=b/y;e.box("#2e2a26",.45,.09,.05,m[0]*R*.9+Math.sin(M)*g*.84,b,m[1]*R*.9+Math.cos(M)*g*.84,0,M)}let v=o==="dead"?6:o==="birch"?7:6,w={oak:["#5f7d3a","#6d8b42","#527034"],maple:["#7f9040","#8f9a48","#6c823a"],birch:["#8ba65a","#9ab265","#7a964c"]}[o],E=[],T=[m[0],p*.72,m[1]];for(let C=0;C<=v;C++){let M=C===v,b=C*6.283/v+f(-.35,.35),R=M?f(0,1.5):f(4.6,7)*(o==="birch"?.72:1),D=M?p*.84:p*f(.52,.8),O=[_[0]+Math.cos(b)*R*.45,y+(D-y)*.55+.6,_[2]+Math.sin(b)*R*.45],V=[_[0]+Math.cos(b)*R,D,_[2]+Math.sin(b)*R],X=g*.42;if(e.limb(l,[_[0],y-.4-C%3*.5,_[2]],O,X,X*.66,7),e.limb(l,O,V,X*.66,X*.3,6),E.push(V),!t)for(let L=0;L<(o==="dead"?4:2);L++){let q=b+(L%2?.9:-.8)+f(-.2,.2),k=L<2?O:V,Y=[k[0]+Math.cos(q)*R*.42,k[1]+f(1.2,3.4),k[2]+Math.sin(q)*R*.42];if(e.limb(l,k,Y,X*.36,X*.1,5),o!=="dead")E.push(Y);else for(let j of[-.5,.5])e.limb(l,Y,[Y[0]+Math.cos(q+j)*1.4,Y[1]+f(.5,1.6),Y[2]+Math.sin(q+j)*1.4],.05,.015)}}if(w){e.t=5;let C=t?5:9;E.forEach((M,b)=>{let R=(t?3.4:2.7)*(o==="birch"?.8:1);for(let D=0;D<C;D++){let O=1-2*(D+.5)/C,V=Math.sqrt(1-O*O)*R,X=D*2.4+b,L=M[0]+Math.cos(X)*V,q=M[1]+.8+O*R*.72,k=M[2]+Math.sin(X)*V,Y=f(3,4.2)*(t?1.5:1)*(o==="birch"?.85:1);e.leaf(w[(b+D)%3],x,L,q,k,Y,Y,X+f(-.6,.6),f(-.9,.5),f(0,6),T[0],T[1]-3,T[2])}})}break}case"shrub":{let o=["#6d8644","#7f944e","#5d7638","#8c9654"];if(e.t=1,!t)for(let l=0;l<6;l++)e.limb("#5d4a36",[0,-.2,0],[f(-1,1),f(.7,1.6),f(-1,1)],.07,.025);e.t=5;for(let l=0;l<(t?9:26);l++){let p=l*2.4,x=Math.sqrt(l/(t?9:26))*1.7,g=f(1.2,1.9)*(t?1.5:1);e.leaf(o[(l+Math.floor(i()*2))%4],l%3?1:0,Math.cos(p)*x,1.5-x*.45+f(-.3,.3),Math.sin(p)*x,g,g,p+f(-.5,.5),f(-.8,.4),f(0,6),0,-.4,0)}break}case"reeds":{let o=["#8c9a54","#a3a266","#75864a"];for(let l=0;l<(t?4:11);l++)e.leaf(o[l%3],3,f(-1.4,1.4),-.8,f(-1.4,1.4),f(2,3),f(3.4,5.8),f(0,3),f(-.1,.1),0,0,-6,0);for(let l=0;l<(t?2:5);l++){let p=f(-1.4,1.4),x=f(-1.4,1.4),g=f(3.4,5.4);e.limb(o[2],[p,-.8,x],[p,g,x],.035,.025),e.loft("#5e4228",[[p,g,x,.04,.04],[p,g+.1,x,.12,.12],[p,g+.75,x,.12,.12],[p,g+.85,x,.03,.03]],9)}break}case"statue":{let o=me(n,"stone"),l=s||7,p=Math.min(1.6,l*.16),x=n.v||"man",g=Math.min(3.4,l*.42),m=lt(o,"#000",.22);if(e.t=d,e.box(m,g*1.1,p*.28,g*1.1),e.box(m,g*.94,p*.52,g*.94,0,p*.26,0),e.box(lt(o,"#000",.12),g*1.04,p*.24,g*1.04,0,p*.76,0),e.mono=o,e.monoT=d,e.push(0,p,0),n.br){let y=(l-p)/5.8;for(let _ of[-1,1])e.loft(o,[[_*.34*y,0,0,.24*y,.34*y],[_*.34*y,.3*y,0,.16*y,.18*y],[_*.33*y,1.1*y,0,.21*y,.22*y],[_*.32*y,(_>0?1.5:2.1)*y,.02,.2*y,.2*y],[_*.34*y,(_>0?1.62:2.25)*y,.04,.08*y,.06*y]],14);e.push(1.5,.1-p,1.2,1.1,y*.95,-1.5),pn(e,x==="baboon"||x==="lion"||x==="frog"||x==="snake"||/man|soldier|king|priest|woman/.test(x)?x:"man",0,1,o),e.pop();for(let _=0;_<6;_++)e.rock(o,f(.25,.6),f(.2,.45),f(.25,.55),f(-1.9,1.9),.2-p,f(1,2.1),_)}else if(x==="frog"){let y=(l-p)/4;e.t=4,e.loft(o,[[0,.55*y,-1.1*y,.55*y,.4*y],[0,1*y,-.6*y,1.15*y,.9*y],[0,1.5*y,.1*y,1.15*y,1.05*y],[0,2*y,.55*y,.85*y,.8*y]],18,{axis:"z"});for(let _ of[-1,1]){e.ball(o,.5*y,.62*y,.95*y,_*1.15*y,.75*y,-.1*y),e.limb(o,[_*1.2*y,.2*y,.5*y],[_*1.45*y,.1*y,1.1*y],.2*y,.1*y),e.limb(o,[_*.75*y,1.6*y,.7*y],[_*.85*y,.8*y,1.15*y],.25*y,.18*y),e.limb(o,[_*.85*y,.8*y,1.15*y],[_*.7*y,.12*y,1.35*y],.18*y,.14*y);for(let v=-1;v<2;v++)e.limb(o,[_*.7*y,.12*y,1.35*y],[(_*.7+v*.2)*y,.06*y,1.75*y],.08*y,.06*y)}pn(e,"frog",2.2*y,1.75*y,o)}else if(x==="baboon"||x==="lion"){let y=(l-p)/4.6;e.loft(o,[[0,0,-.25*y,.85*y,1*y],[0,.8*y,-.3*y,.98*y,1*y],[0,1.8*y,-.1*y,.85*y,.85*y],[0,2.6*y,.1*y,.78*y,.72*y],[0,3.05*y,.15*y,.45*y,.45*y]],20);for(let _ of[-1,1])e.loft(o,[[_*.85*y,.6*y,-.7*y,.3*y,.5*y],[_*.95*y,.7*y,0,.4*y,.62*y],[_*.85*y,.75*y,.75*y,.34*y,.4*y],[_*.82*y,.6*y,1.05*y,.15*y,.18*y]],14,{axis:"z"}),e.limb(o,[_*.82*y,.65*y,.85*y],[_*.82*y,.2*y,.95*y],.27*y,.2*y),e.ball(o,.24*y,.15*y,.42*y,_*.82*y,.15*y,1.2*y),e.limb(o,[_*.62*y,2.6*y,.3*y],[_*.72*y,1.6*y,.75*y],.27*y,.2*y),e.limb(o,[_*.72*y,1.6*y,.75*y],[_*.75*y,1.05*y,1.15*y],.2*y,.16*y);pn(e,x,2.75*y,1.7*y,o,void 0,lt(o,"#000",.15))}else if(x==="snake"){let y=(l-p)/5,_=[],v=t?18:46;for(let w=0;w<=v;w++){let E=w/v,T=E*17,C=1.25-E*.65;_.push([Math.cos(T)*C*y,(.32+E*1.35)*y,Math.sin(T)*C*y,(.08+Math.min(.27,E*2))*y])}_.push([.1*y,2.2*y,.2*y,.34*y],[0,2.9*y,.12*y,.32*y],[0,3.4*y,0,.3*y]);for(let w=0;w<_.length-1;w++)e.limb(o,_[w],_[w+1],_[w][3],_[w+1][3],9);pn(e,"snake",3.75*y,1.35*y,o)}else Ws(e,{skin:o,cloth:lt(o,"#000",.08),legs:lt(o,"#000",.08),armour:x==="soldier"||x==="king"?o:void 0,hair:lt(o,"#000",.18),kind:x,h:l-p,robe:x==="priest"||x==="woman"||x==="king",hold:x==="soldier"?"spear":x==="king"?"staff":null,cloak:x==="king"?o:null});e.pop();break}case"altar":{let o=me(n,"stone"),l=r||6,p=a||3,x=lt(o,"#000",.15);if(e.box(x,l,.32,p),e.box(x,l*.92,.24,p*.9,0,.3,0),e.box(o,l*.8,1.9,p*.76,0,.52,0),!t)for(let g of[-1,1])for(let m=0;m<4;m++)e.box(lt(o,"#000",.28),l*.15,1.3,.06,(m-1.5)*l*.19,.8,g*(p*.38+.01));e.box(lt(o,"#fff",.03),l*.9,.2,p*.88,0,2.42,0),e.box(lt(o,"#fff",.06),l,.5,p,0,2.62,0);for(let g of[-1,1])for(let m of[-1,1])e.loft(lt(o,"#fff",.06),[[g*l*.46,3.1,m*p*.44,.16,.16],[g*l*.47,3.3,m*p*.45,.12,.12],[g*l*.49,3.45,m*p*.47,.02,.02]],8);n.br&&(e.rock(o,l*.16,.4,p*.25,l*.5,.3,p*.7,3),e.rock(o,.5,.3,.4,l*.3,.25,p*.85,5));break}case"sarcophagus":{let o=me(n,"stone"),l=r||7,p=a||3.2,x=lt(o,"#fff",.08),g=lt(o,"#000",.2);if(e.box(g,l*1.02,.36,p*1.03),e.box(o,l*.92,1.75,p*.86,0,.36,0),e.box(g,l*.95,.2,p*.9,0,2.05,0),!t)for(let y of[-1,1])for(let _=0;_<5;_++)e.box(lt(o,"#000",.25),l*.12,1.15,.06,(_-2)*l*.17,.62,y*(p*.43+.01));e.push(n.br?l*.12:0,2.24,n.br?p*.3:0,n.br?.3:0),e.box(x,l*.95,.3,p*.9),e.push(0,.28,0,Math.PI/2);let m=p*.3;if(e.loft(x,[[0,.1,l*.4,m*.5,.3],[0,.1,l*.34,m*.55,.34],[0,.12,l*.1,m*.8,.42],[0,.14,-l*.1,m*1.02,.48],[0,.1,-l*.2,m*1.1,.42],[0,.1,-l*.24,m*.5,.3]],18,{axis:"z"}),e.ball(x,m*.5,.5,m*.56,0,.22,-l*.32),e.loft(lt(x,"#000",.1),[[0,.05,-l*.24,m*.78,.3],[0,.15,-l*.32,m*.72,.48],[0,.1,-l*.4,m*.55,.35]],14,{axis:"z",fold:.05,n:16}),!t){for(let y of[-1,1])e.limb(x,[y*m*.85,.4,-l*.16],[-y*m*.25,.6,-l*.02],.13,.11);e.limb(lt(x,"#000",.2),[m*.2,.6,0],[m*.55,.62,-l*.16],.05,.05)}e.pop(),e.pop();break}case"throne":{let o=me(n,"stone"),l=lt(o,"#000",.15);e.box(lt(o,"#000",.2),5.2,.32,4.4),e.box(lt(o,"#000",.2),4.4,.3,3.7,0,.3,0),e.box(o,3,1.5,2.4,0,.58,-.2),e.box(o,3,5.2,.5,0,.6,-1.5),e.loft(o,[[-1.4,5.8,-1.5,.1,.24],[-.9,6.35,-1.5,.1,.24],[0,6.75,-1.5,.16,.25],[.9,6.35,-1.5,.1,.24],[1.4,5.8,-1.5,.1,.24]],8),e.box(lt(o,"#fff",.05),2.2,3,.1,0,2.5,-1.2),e.t=2,e.ring("#b08a3c",.55,.07,0,4.4,-1.12,0),e.ball("#d2a53a",.26,.26,.08,0,4.4,-1.12),e.t=d;for(let p of[-1,1])e.box(l,.5,1.2,2.3,p*1.42,2.05,-.25),e.loft(l,[[p*1.42,3.28,-1.2,.27,.14],[p*1.42,3.3,.6,.27,.15],[p*1.42,3.3,.95,.33,.24],[p*1.42,3.3,1.1,.2,.14]],12,{axis:"z"}),e.box(l,.55,.25,.6,p*1.42,.56,.95),e.loft(o,[[p*1.4,5.75,-1.5,.3,.3],[p*1.4,6.05,-1.5,.16,.16],[p*1.4,6.35,-1.5,.27,.27],[p*1.4,6.6,-1.5,.22,.22],[p*1.4,6.68,-1.5,.04,.04]],14);e.t=3,e.loft("#8a2e2a",[[0,2.06,-.15,1,.92],[0,2.18,-.15,1.08,1],[0,2.32,-.15,.95,.87],[0,2.36,-.15,.3,.3]],20,{sq:.5});break}case"dais":{let o=me(n,c),l=r||10,p=a||r||6;r&&!a?(e.cyl(lt(o,"#000",.1),l/2,l/2,.5,0,0,0,20),e.cyl(o,l*.4,l*.4,.4,0,.5,0,20)):(e.box(lt(o,"#000",.1),l,.5,p),e.box(o,l*.82,.4,p*.8,0,.5,0));break}case"pedestal":{let o=me(n,"stone");e.box(lt(o,"#000",.15),2,.4,2),e.box(o,1.4,2.4,1.4,0,.4,0),e.box(o,1.9,.35,1.9,0,2.8,0);break}case"obelisk":{let o=me(n,"granite"),l=lt(o,"#000",.15);if(e.box(l,3,.35,3),e.box(l,2.5,.4,2.5,0,.34,0),e.cyl(o,1.25,.84,7,0,.72,0,4,0,Math.PI/4),e.cyl(lt(o,"#d2a53a",.4),.86,.02,1.05,0,7.7,0,4,0,Math.PI/4),!t)for(let p=0;p<4;p++){let x=p*1.5708;e.push(0,0,0,x);for(let g=0;g<7;g++)e.box(lt(o,"#000",.35),.16+g*7%3*.12,.1+g%3*.1,.05,(g*5%3-1)*.16,1.6+g*.78,.845-g*.034,-.042);e.pop()}break}case"fountain":case"basin":case"well":case"pool":{let o=me(n,"stone"),l=r?r/2:{fountain:4,basin:1.8,well:2.4,pool:4}[n.t],p={fountain:1.8,basin:2.6,well:2.6,pool:.7}[n.t];if(e.loft(o,[[0,0,0,l*(n.t==="basin"?.5:1.08),l*(n.t==="basin"?.5:1.08)],[0,.25,0,l*(n.t==="basin"?.42:1.06),l*(n.t==="basin"?.42:1.06)],[0,.3,0,l*(n.t==="basin"?.34:1),l*(n.t==="basin"?.34:1)],[0,p*.55,0,l*(n.t==="basin"?.36:.98),l*(n.t==="basin"?.36:.98)],[0,p-.22,0,l*1,l*1],[0,p-.08,0,l*1.09,l*1.09],[0,p+.12,0,l*1.09,l*1.09],[0,p+.18,0,l*1.03,l*1.03],[0,p+.12,0,l*.94,l*.94],[0,p-.1,0,l*.93,l*.93]],32,{open:1}),e.t=7,e.cyl(n.t==="well"?"#0a0c10":Fe(n,"#33606a"),l*.93,l*.93,.05,0,p-.06,0,18),e.t=d,n.t==="fountain"&&(e.loft(o,[[0,p-.1,0,.75,.75],[0,p+.3,0,.5,.5],[0,p+1.1,0,.34,.34],[0,p+1.5,0,.5,.5],[0,p+1.9,0,.32,.32],[0,p+2.4,0,.5,.5],[0,p+2.65,0,1.45,1.45,.04],[0,p+2.85,0,1.6,1.6,.04],[0,p+2.8,0,1.45,1.45,.03],[0,p+2.62,0,.5,.5]],28,{n:12}),e.loft(o,[[0,p+2.6,0,.28,.28],[0,p+3.2,0,.18,.18],[0,p+3.5,0,.32,.32],[0,p+3.8,0,.05,.05]],14)),n.t==="well"){for(let x of[-1,1])e.box("#5e4228",.3,6.4,.3,x*l,0,0);e.cyl("#5e4228",.18,.18,l*2,0,6.2-l,0,6,0,0,Math.PI/2)}break}case"table":{let o=r||6,l=a||3;e.box(h,o,.25,l,0,2.4,0,n.br?.12:0,0,n.br?.14:0);for(let p of[-1,1])for(let x of[-1,1])(!n.br||p+x<2)&&e.box(u,.3,2.4,.3,p*(o/2-.35),0,x*(l/2-.3));i()>.4&&(e.cyl("#8a8e92",.22,.25,.5,o*.2,2.65,.2,6),e.cyl("#a5673f",.5,.6,.1,-o*.2,2.65,-.3,8));break}case"desk":e.box(h,r||5,.25,a||2.4,0,2.5,0),e.box(u,1.3,2.5,2,-1.6,0,0),e.box(u,.3,2.5,2,2.1,0,0),e.box("#d8ccae",.9,.05,1.2,.4,2.76,.2,0,.2),e.cyl("#222",.12,.1,.25,1.4,2.75,-.4,6);break;case"chair":if(n.br){e.box(h,1.5,.18,1.5,0,.3,0,1.3,.3),e.box(h,1.5,1.8,.18,.6,.1,-.6,-1.4);break}e.box(h,1.5,.18,1.5,0,1.5,0),e.box(h,1.5,2,.16,0,1.6,-.68);for(let o of[-1,1])for(let l of[-1,1])e.box(u,.16,1.5,.16,o*.6,0,l*.6);break;case"bench":e.box(me(n,"wood"),r||5.6,.3,1.3,0,1.4,0);for(let o of[-2.1,2.1])e.box(u,.35,1.4,1.1,o,0,0);break;case"workbench":e.box(h,r||6.6,.35,a||2.4,0,2.7,0);for(let o of[-2.8,2.8])for(let l of[-.8,.8])e.box(u,.35,2.7,.35,o,0,l);e.box("#8a8e92",.9,.2,.3,1,3.05,.3,0,.6),e.box("#5e4228",.2,.2,1.1,1.4,3.05,0,0,.6),e.cyl("#a9c8c8",.3,.12,.8,-1.5,3.05,-.3,7),e.box("#55575c",.8,.7,.7,-2.4,3.05,.2);break;case"bookcase":case"shelf":{let o=n.t==="shelf"?4:4.8;e.box(u,o,7,.2,0,0,-.5);for(let l of[-1,1])e.box(h,.22,7,1.1,l*o/2,0,0);for(let l=0;l<5;l++){let p=l*1.68+.1;if(e.box(h,o,.15,1.1,0,p,0),l<4)for(let x=-o/2+.3;x<o/2-.4;){let g=f(.16,.34);i()>(n.br?.6:.2)&&(n.t==="shelf"?e.cyl(["#a5673f","#a9c8c8","#8a8e92"][Math.floor(i()*3)],.2,.16,f(.5,1),x+.15,p+.15,0,6):e.box(["#6a2a22","#2a4a3a","#7a5a2a","#2f3f5a","#4a3040","#8a7a58"][Math.floor(i()*6)],g*.9,f(.9,1.3),.75,x+g/2,p+.15,0)),x+=n.t==="shelf"?.6:g}}break}case"cabinet":e.box(h,3.6,6,1.5),e.box(u,.08,5.4,.05,0,.3,.78);for(let o of[-.3,.3])e.ball("#b08a3c",.09,.09,.09,o,3,.82);e.box(u,3.9,.3,1.7,0,6,0);break;case"chest":{let o=r||3,l=a||1.7;e.box(h,o,1.25,l),e.box(u,o+.06,.14,l+.06),e.push(0,1.27,n.br?-.8:0,0,1,n.br?-1.1:0);let p=[];for(let x=0;x<=8;x++){let g=x/8*Math.PI;p.push([Math.cos(g)*l/2,Math.sin(g)*l*.36])}for(let[x,g,m,y]of[[o,0,h,1],...[-1,0,1].map(_=>[.2,_*o*.4,"#55575c",2])]){e.t=y;let _=y===2?1.05:1;for(let v=0;v<8;v++){let[w,E]=[p[v],p[v+1]].map(T=>[T[0]*_,T[1]*_]);an(e,m,[g-x/2,w[1],w[0]],[g+x/2,w[1],w[0]],[g+x/2,E[1],E[0]]),an(e,m,[g-x/2,w[1],w[0]],[g+x/2,E[1],E[0]],[g-x/2,E[1],E[0]]);for(let T of[-1,1])an(e,m,[g+T*x/2,0,0],[g+T*x/2,w[1],w[0]],[g+T*x/2,E[1],E[0]])}}e.pop(),e.t=2;for(let x of[-1,0,1])e.box("#55575c",.2,1.28,l+.07,x*o*.4,0,0);e.box("#b08a3c",.42,.5,.12,0,.86,l/2+.04),e.ring("#8a6a30",.12,.03,0,.85,l/2+.12,0,0,12);break}case"bed":case"bunk":{let o=n.t==="bunk"?2:1,l=r||6.6,p=Math.min(a||3.3,5),x=!r;e.push(0,0,0,x?Math.PI/2:0);for(let g=0;g<o;g++){let m=.9+g*3;e.box(h,l,.35,p,0,m,0),e.t=3,e.box(n.br?"#6a6048":"#b8ab8c",l*.96,.42,p*.9,0,m+.33,0),e.box(n.br?"#5a4a3a":Fe(n,"#6a4040"),l*.6,.16,p*.97,l*.17,m+.7,0),e.box(lt(n.br?"#5a4a3a":Fe(n,"#6a4040"),"#fff",.18),l*.08,.19,p*.98,-l*.12,m+.7,0),e.loft("#d8ccae",[[-l*.4,m+.85,-p*.34,.1,.06],[-l*.4,m+.87,-p*.28,l*.07,.16],[-l*.4,m+.87,p*.28,l*.07,.16],[-l*.4,m+.85,p*.34,.1,.06]],12,{axis:"z"}),e.t=1}for(let g of[-1,1])for(let m of[-1,1])e.box(u,.3,o>1?5.6:g<0?3:1.6,.3,g*l*.49,0,m*p*.47);e.pop();break}case"bedroll":e.box(Fe(n,["#6a4040","#4a5a40","#6a5a3a"][Math.floor(i()*3)]),2.4,.22,5.6),e.cyl("#a08a60",.3,.3,2.2,0,-.8,-2.4,7,0,0,Math.PI/2);break;case"straw":case"nest":for(let o=0;o<(t?4:9);o++)e.leaf(["#c9ab58","#ad9040","#d8bc6c"][o%3],3,f(-.9,.9),.12+o*.02,f(-.9,.9),2.2,2.6,o*2.4,-1.45,0,0,-5,0);if(e.loft("#93793a",[[0,0,0,2.1,1.9,.08],[0,.16,0,1.6,1.5,.1],[0,.24,0,.5,.5,.1]],18,{n:7}),n.t==="nest"&&(e.ring("#7a6230",1.8,.35,0,.35,0,Math.PI/2,0,16),!t))for(let o=0;o<24;o++){let l=o*.262;e.limb(["#8a7038","#6a5428"][o%2],[Math.cos(l)*1.8,.2+o%3*.2,Math.sin(l)*1.8],[Math.cos(l+.5)*1.95,.6-o%3*.15,Math.sin(l+.5)*1.95],.05,.03)}break;case"barrel":e.loft(h,[[0,0,0,.72,.72],[0,.06,0,.74,.74],[0,.7,0,.87,.87],[0,1.4,0,.92,.92],[0,2.1,0,.87,.87],[0,2.74,0,.74,.74],[0,2.8,0,.7,.7],[0,2.7,0,.66,.66]],30,{fold:.012,n:15,open:1}),e.cyl(lt(h,"#000",.15),.67,.67,.06,0,2.66,0,16),e.t=2;for(let[o,l]of[[.3,.815],[.95,.905],[1.85,.905],[2.5,.815]])e.loft("#4a4c50",[[0,o-.07,0,l,l],[0,o+.07,0,l+(o<1.4?.012:-.012),l+(o<1.4?.012:-.012)]],26,{open:1});e.t=1,n.br&&e.box(h,.3,2,.12,1.1,0,.6,1.4,.5);break;case"crate":{let o=Math.min(r||2.6,5);e.box(h,o,2.3,a||2.3);for(let l of[0,1.05,2])e.box(u,o+.08,.24,(a||2.3)+.08,0,l,0);break}case"sack":{let o=Fe(n,"#a08a60");e.loft(o,[[0,0,0,.62,.55,.03],[0,.18,0,.8,.72,.04],[0,.6,0,.78,.7,.05],[0,1,0,.5,.46,.09],[0,1.16,0,.2,.2,.14],[.02,1.28,0,.26,.26,.2],[.05,1.46,0,.36,.34,.24]],22,{n:7}),e.ring("#6a5334",.21,.035,0,1.17,0),e.push(.95,0,.45,.7,.8),e.loft("#94804e",[[0,0,0,.7,.62,.04],[0,.22,0,.85,.74,.04],[0,.55,0,.74,.66,.06],[0,.82,.1,.36,.34,.1],[0,.92,.15,.16,.16,.1],[0,1.02,.2,.22,.2,.2]],20,{n:6}),e.pop();break}case"urn":{let o=me(n,"clay"),l=lt(o,"#000",.35);e.t=mf[n.mt]??0,e.loft(o,[[0,0,0,.42,.42],[0,.12,0,.4,.4],[0,.2,0,.34,.34],[0,.7,0,.68,.68],[0,1.15,0,.82,.82],[0,1.5,0,.68,.68],[0,1.75,0,.38,.38],[0,1.95,0,.33,.33],[0,2.1,0,.46,.46],[0,2.15,0,.48,.48],[0,2.1,0,.38,.38],[0,1.8,0,.28,.28]],26,{open:1});for(let p of[1,1.3])e.ring(l,(p<1.2,.79),.025,0,p,0);for(let p of[-1,1])e.limb(o,[p*.36,1.92,0],[p*.72,1.85,0],.06,.06),e.limb(o,[p*.72,1.85,0],[p*.74,1.42,0],.06,.05);n.br&&(e.rock(o,.35,.1,.3,1,.08,.5,2,.3),e.rock(o,.25,.08,.3,.8,.08,.9,4,.3));break}case"cauldron":e.loft(me(n,"iron"),[[0,.35,0,.3,.3],[0,.42,0,.7,.7],[0,.8,0,1.15,1.15],[0,1.4,0,1.32,1.32],[0,1.95,0,1.15,1.15],[0,2.15,0,1.08,1.08],[0,2.25,0,1.24,1.24],[0,2.33,0,1.24,1.24],[0,2.3,0,1.08,1.08],[0,2,0,1.05,1.05]],28,{open:1});for(let o of[-1,1])e.ring(me(n,"iron"),.25,.05,o*1.3,1.95,0,0,0);e.t=7,e.cyl(Fe(n,"#3a4a2a"),1.1,1.1,.05,0,2.15,0,12);for(let o=0;o<3;o++)e.limb("#44464a",[Math.cos(o*2.1)*.9,.8,Math.sin(o*2.1)*.9],[Math.cos(o*2.1)*1.3,0,Math.sin(o*2.1)*1.3],.12,.1);break;case"brazier":{let o=me(n,"bronze");e.loft(o,[[0,2.25,0,.3,.3],[0,2.4,0,.7,.7],[0,2.75,0,1,1],[0,3.05,0,1.08,1.08],[0,3.14,0,1.18,1.18],[0,3.14,0,1.02,1.02],[0,2.9,0,.92,.92]],24,{open:1}),e.ring(o,.72,.05,0,1.1,0);for(let l=0;l<3;l++)e.limb(o,[Math.cos(l*2.1)*.4,2.4,Math.sin(l*2.1)*.4],[Math.cos(l*2.1)*.95,0,Math.sin(l*2.1)*.95],.1,.09);e.t=0,e.cyl("#2a2420",.92,.92,.1,0,2.9,0,12);for(let l=0;l<9;l++)e.t=n.on&&l%2?6:0,e.rock(n.on?l%2?"#ff6a1e":"#4a2418":"#2a2420",.24,.18,.22,Math.cos(l*2.4)*.22*Math.sqrt(l),3.06,Math.sin(l*2.4)*.22*Math.sqrt(l),l);n.on&&Vr(e,0,3,0,.6,1.5);break}case"torch":e.box("#4a4c50",.3,.5,.15,0,5.4,-.35),e.limb("#6a4a2a",[0,5.1,-.25],[0,6.5,.15],.09,.14),e.ball("#2a221c",.17,.2,.17,0,6.5,.15),n.on&&Vr(e,0,6.5,.17,.2,.75);break;case"candle":e.cyl(me(n,"iron"),.6,.5,.15,0,0,0,8),e.cyl(me(n,"iron"),.07,.07,3,0,0,0,5),e.cyl(me(n,"iron"),.3,.55,.12,0,3,0,8);for(let o of[-.3,0,.3])e.t=4,e.cyl("#e8dcb8",.085,.075,o?.4:.6,o,3.1,0,8),e.t=6,e.ball("#ffd890",.035,.09,.035,o,o?3.6:3.8,0);break;case"lantern":{let o=Math.max(2,(s||10)-2.8);e.cyl("#4a4c50",.03,.03,2.2,0,o+1,0,4),e.cyl("#4a4c50",.3,.3,.12,0,o,0,6),e.t=n.on?6:7,e.cyl(n.on?"#ffd27a":"#8a9a94",.22,.22,.6,0,o+.12,0,8),e.t=2;for(let l=0;l<4;l++)e.limb("#4a4c50",[Math.cos(l*1.57+.8)*.27,o+.1,Math.sin(l*1.57+.8)*.27],[Math.cos(l*1.57+.8)*.27,o+.74,Math.sin(l*1.57+.8)*.27],.02,.02);e.cyl("#4a4c50",.36,.05,.35,0,o+.72,0,6);break}case"fireplace":{let o=me(n,"stone");for(let l of[-1,1])e.box(o,1.1,4.4,1.7,l*2.7,0,0);e.box(lt(o,"#fff",.06),7,.9,2,0,4.4,0),e.box("#17130f",4.3,4.4,.2,0,0,-.7);for(let l=0;l<3;l++)e.limb("#4a3424",[-1.2,.3+l*.22,l*.2-.2],[1.2,.35+l*.2,.2-l*.2],.2,.2);if(n.on)for(let l of[-.7,0,.7])Vr(e,l,.5,0,.35,1.3);break}case"campfire":for(let o=0;o<8;o++)e.rock(c,.36,.28,.34,Math.cos(o*.785)*1.4,.15,Math.sin(o*.785)*1.4,o);for(let o=0;o<4;o++)e.limb("#3a2a20",[Math.cos(o*1.57)*1,.1,Math.sin(o*1.57)],[0,.8,0],.14,.12);e.t=0,e.ball("#2a2624",.8,.16,.8,0,.06,0),n.on&&Vr(e,0,.2,0,.55,1.7);break;case"forge":e.box("#7a6a60",4.6,2.8,2.6),e.box("#5e504a",3,5,1.4,0,2.8,-.6),e.t=n.on?6:0,e.box(n.on?"#ff6a20":"#241e1c",2.2,.1,1,0,2.8,.6),n.on&&Vr(e,0,2.85,.6,.45,1),e.t=0,e.box("#55575c",1.2,.9,.6,3,1.6,.4),e.cyl("#5e4228",.5,.6,1.6,3,0,.4,8);break;case"anvil":e.cyl("#5e4228",.8,.9,1.6,0,0,0,9),e.box("#4a4c52",.8,.5,.6,0,1.6,0),e.box("#55575e",2,.5,.75,0,2.1,0),e.cyl("#55575e",.3,.03,.9,1.4,1.9,0,6,0,0,-1.57);break;case"rug":e.box(Fe(n,"#7a2e2a"),r||7,.06,(r||7)*.66),e.box(lt(Fe(n,"#7a2e2a"),"#d8b060",.5),(r||7)*.9,.07,(r||7)*.56),e.box(Fe(n,"#7a2e2a"),(r||7)*.84,.08,(r||7)*.5);break;case"tapestry":case"banner":case"drape":{let o=Fe(n,{tapestry:"#6a3038",banner:"#7a2a24",drape:"#5a3048"}[n.t]),l=r||(n.t==="banner"?2.6:6),p=Math.min(s||10,13)-1.4,x=n.t==="drape"?.2:p*.32;e.cyl("#5e4228",.1,.1,l+.6,0,p-l/2-.3,0,5,0,0,Math.PI/2);let g=Math.max(3,Math.round(l/(n.t==="drape"?.8:1.5)));for(let m=0;m<g;m++)e.box(m%2?o:lt(o,"#000",n.t==="drape"?.25:.06),l/g+.02,p-x-(n.br?i()*3:0),.08,(m+.5)*l/g-l/2,x+(n.br?i()*2:0),n.t==="drape"&&m%2?.12:0);if(n.t!=="drape"){let m=lt(o,"#d8b060",.7),y=(p+x)/2;for(let _ of[x+.3,p-.5])e.box(m,l,.22,.12,0,_,0),e.box(m,l,.07,.12,0,_+(_<y?.34:-.16),0);e.ring(m,l*.24,.07,0,y,.06,0),e.ring(m,l*.16,.05,0,y,.06,0);for(let _=0;_<8;_++)e.ball(m,.1,.1,.04,Math.cos(_*.785)*l*.2,y+Math.sin(_*.785)*l*.2,.07);if(!t)for(let _=0;_<l*3;_++)e.limb(m,[(_+.5)/3-l/2,x,.02],[(_+.5)/3-l/2,x-.32,.02],.03,.04)}break}case"rack":e.box(u,.3,5,.3,-2.2,0,0),e.box(u,.3,5,.3,2.2,0,0),e.box(h,4.8,.3,.4,0,1.4,0),e.box(h,4.8,.3,.4,0,4,0);for(let o=0;o<5;o++)if(i()>.25){let l=-1.7+o*.85;e.limb("#6a4a2a",[l,.1,.4],[l,5.8,0],.06,.06,4),e.cyl("#8a9098",.14,.01,.8,l,5.7,0,4)}break;case"manacles":for(let o of[-.8,.8]){e.box("#44464a",.3,.3,.2,o,5.4,-.1);for(let l=0;l<4;l++)e.ring("#55575c",.15,.04,o,5.2-l*.28,.02,l%2?0:1.57,l%2?0:1.57,6);e.ring("#55575c",.26,.06,o,3.95,.05,0,0,8)}break;case"niche":e.box("#0f0d0c",2.4,3.6,.14,0,2.4,-.12),e.box(c,3,.3,.5,0,2.1,.05),e.box(c,.3,3.6,.3,-1.35,2.4,-.05),e.box(c,.3,3.6,.3,1.35,2.4,-.05),e.box(c,3,.35,.4,0,6,0);break;case"mirror":e.box("#b08a3c",2.8,5,.15,0,2,-.1),e.box("#a9bcc4",2.4,4.6,.18,0,2.2,-.09);break;case"lever":e.box("#55575c",.5,1,.2,0,3.6,-.1),e.limb("#8a8e92",[0,4.1,0],[0,5,.7],.07,.06),e.ball("#8a2a22",.14,.14,.14,0,5,.7);break;case"crank":e.box(me(n,"iron"),1.4,3,1),e.ring(me(n,"iron"),1.1,.1,0,2.6,.7,0);for(let o of[0,1.05,2.1])e.box(me(n,"iron"),2.2,.12,.12,0,2.55,.7,0,0,o);break;case"portcullis":{let o=s||10;for(let l=-2;l<=2;l++)e.cyl("#4a4c50",.1,.1,o-1.2,l*.95,1,0,5),e.cyl("#4a4c50",.02,.1,.6,l*.95,.4,0,5);for(let l=2;l<o;l+=1.8)e.box("#4a4c50",4.6,.16,.16,0,l,0);break}case"cage":for(let o=0;o<16;o++){let l=o%4,p=(Math.floor(o/4)-1.5)*1.1,x=[[p,2.2],[p,-2.2],[2.2,p],[-2.2,p]][l];e.cyl("#4a4c50",.07,.07,5,x[0],0,x[1],5)}e.box("#44464a",4.8,.2,4.8),e.box("#44464a",4.8,.2,4.8,0,5,0);break;case"ladder":{let o=Math.max(8,s||10);for(let l of[-.7,.7])e.box(h,.16,o,.16,l,0,0);for(let l=.8;l<o;l+=1)e.box(h,1.4,.12,.12,0,l,0);break}case"gong":for(let o of[-1.4,1.4])e.box("#5e4228",.25,5.6,.25,o,0,0);e.box("#5e4228",3.4,.25,.25,0,5.5,0),e.cyl(me(n,"bronze"),1.1,1.1,.16,0,3.6,0,16,Math.PI/2);break;case"tent":e.loft(Fe(n,"#a08a60"),[[0,0,0,3.7,3.7,.05],[0,.4,0,3.4,3.4,.05],[0,2.4,0,1.9,1.9,.06],[0,4.6,0,.75,.75,.08],[0,6,0,.1,.1]],36,{n:8}),e.t=1;for(let o=0;o<3;o++)e.limb("#6a4a2a",[Math.cos(o*2.1)*.1,5.6,Math.sin(o*2.1)*.1],[Math.cos(o*2.1)*-.5,7,Math.sin(o*2.1)*-.5],.06,.04);e.t=3,an(e,"#1c1610",[-.8,.02,3.45],[.8,.02,3.45],[0,4,1.18]);break;case"boat":e.box(h,7,.25,1.8,0,.2,0);for(let o of[-1,1])e.box(h,7.4,1.2,.15,0,.35,o*1.05,o*.25);for(let o of[-1,1])e.box(h,.15,1.4,1.8,o*3.7,.35,0,0,0,-o*.4);for(let o of[-1.6,1.4])e.box(u,.8,.12,2.2,o,1.1,0);break;case"cart":e.box(h,5,.25,2.8,0,1.6,0);for(let o of[-1,1]){e.box(h,5,.9,.15,0,1.8,o*1.35);for(let l of[-1.5,1.5])e.ring("#4e3820",1.1,.14,l,1.1,o*1.6,0,0,12)}e.limb(h,[2.5,1.6,0],[5,.4,0],.1,.1);break;case"machine":case"tank":{let o=me(n,"brass");if(n.t==="tank")e.cyl("#55575c",1.6,1.6,.6,0,0,0,12),e.cyl(Fe(n,"#7ab0a8"),1.35,1.35,5,0,.6,0,12),e.cyl("#55575c",1.6,1.6,.5,0,5.6,0,12);else{e.box(lt(o,"#000",.35),r?Math.min(r,6):4.4,4,2,0,0,0),e.cyl(o,.7,.7,6,-1.4,0,0,10),e.ring(o,.8,.14,.9,2.7,1.05,0,0,12),e.cyl("#bfe6e6",.4,.4,.12,1,1.3,1,10,1.57);for(let l=0;l<3;l++)e.ball(["#c84a3a","#4ab87a","#d8c04a"][l],.13,.13,.1,-.4+l*.4,3.6,1.02);e.limb(o,[-1.4,5.4,0],[1.6,5,0],.16,.16),e.limb(o,[1.6,5,0],[1.6,4,0],.16,.16)}break}case"orb":e.cyl(me(n,"brass"),.8,.3,.9,0,0,0,8),e.cyl(me(n,"brass"),.3,.6,1.6,0,.9,0,8),e.ball(Fe(n,"#9ad0e8"),.85,.85,.85,0,3.2,0,2);break;case"crystal":for(let o=0;o<9;o++){let l=o*.7,p=f(.8,3.4)*(o%3?.7:1),x=f(.3,1.2),g=f(.16,.34),m=Fe(n,["#a9cfe0","#b8a0d8","#a0d8c0"][Math.floor(i()*2.99)]);e.push(Math.cos(l)*.3,0,Math.sin(l)*.3,0,1,Math.sin(l)*x*.35,-Math.cos(l)*x*.35),e.cyl(m,g,g*.9,p*.8,0,0,0,6),e.cyl(m,g*.9,.01,p*.2,0,p*.8,0,6),e.pop()}break;case"egg":for(let o=0;o<4;o++)e.loft(Fe(n,"#c8bca0"),[[Math.cos(o*1.7)*.6,0,Math.sin(o*1.7)*.6,.12,.12],[Math.cos(o*1.7)*.6,.12,Math.sin(o*1.7)*.6,.34,.34],[Math.cos(o*1.7)*.6,.42,Math.sin(o*1.7)*.6,.46,.46],[Math.cos(o*1.7)*.6,.8,Math.sin(o*1.7)*.6,.33,.33],[Math.cos(o*1.7)*.6,1.08,Math.sin(o*1.7)*.6,.1,.1],[Math.cos(o*1.7)*.6,1.1,Math.sin(o*1.7)*.6,.01,.01]],16);break;case"mushroom":for(let o=0;o<7;o++){let l=f(-1.2,1.2),p=f(-1.2,1.2),x=f(.35,2.2),g=Fe(n,["#8a5a3a","#a08a70","#7a4a5a"][Math.floor(i()*3)]),m=f(-.1,.1)*x;e.loft("#cfc4a8",[[l,0,p,x*.15,x*.15],[l+m*.3,x*.4,p,x*.09,x*.09],[l+m,x*.95,p,x*.08,x*.08]],10),e.loft(g,[[l+m,x*.9,p,x*.1,x*.1],[l+m,x*.84,p,x*.42,x*.42],[l+m,x*.92,p,x*.45,x*.45],[l+m,x*1.1,p,x*.33,x*.33],[l+m,x*1.2,p,x*.12,x*.12],[l+m,x*1.22,p,.02,.02]],16)}break;case"lichen":case"coral":for(let o=0;o<7;o++)n.t==="lichen"?e.ball(Fe(n,["#7a9a5a","#9a9a5a","#5a8a7a"][o%3]),f(.4,1),.07,f(.4,1),f(-2,2),.06,f(-1.4,1.4)):e.limb(Fe(n,["#b86a5a","#c89a6a"][o%2]),[f(-.6,.6),0,f(-.4,.4)],[f(-1.6,1.6),f(1,2.8),f(-1,1)],.16,.07,5);break;case"stalagmite":for(let o=0;o<3;o++){let l=f(.4,.9),p=f(1.4,4.4),x=f(-1,1),g=f(-1,1);e.loft("#81776b",[[x,-.2,g,l*1.5,l*1.4],[x,p*.12,g,l,l],[x+.05,p*.4,g,l*.62,l*.6],[x,p*.75,g+.04,l*.3,l*.3],[x,p,g,.05,.05]],14,{rough:.16,ph:o})}break;case"stalactite":{let o=s||10;for(let l=0;l<3;l++){let p=Math.min(f(1,3.6),o-6.5>1?o-6.5:1),x=f(.3,.7),g=f(-1,1),m=f(-1,1);e.loft("#81776b",[[g,o-p-.4,m,.03,.03],[g,o-p*.7,m+.03,x*.3,x*.3],[g,o-p*.3,m,x*.62,x*.6],[g,o+.6,m,x*1.4,x*1.3]],12,{rough:.15,ph:l})}break}case"plant":{let o=["#5c863f","#6c964b","#4d7642"];i()>.5&&(e.t=0,e.loft("#a5673f",[[0,-.1,0,.45,.45],[0,.5,0,.62,.62],[0,.75,0,.72,.72],[0,.85,0,.72,.72],[0,.8,0,.6,.6]],18,{open:1})),e.t=5;for(let l=0;l<(t?5:13);l++){let p=l*2.4,x=f(.4,1.3),g=f(.8,2.6),m=Fe(n,o[l%3]);t||e.limb(m,[0,.2,0],[Math.cos(p)*x,g,Math.sin(p)*x],.05,.02),e.leaf(m,1,Math.cos(p)*x,g,Math.sin(p)*x,1.3,1.3,p,-.6,l,0,0,0)}break}case"web":{let o=Math.min(s||10,12);for(let l=0;l<9;l++)e.limb("#c8c8c4",[f(-2.4,2.4),o-f(.2,1),f(-.5,.5)],[f(-2.4,2.4),o-f(3,7),f(-.6,1.4)],.025,.025,3);break}case"rubble":for(let o=0;o<13;o++){let l=f(.14,.8)*(o>8?.45:1);e.rock(lt("#8a8376","#6a6056",i()),l,l*.72,l*.9,f(-1.8,1.8),l*.35,f(-1.8,1.8),Math.floor(i()*7))}break;case"bones":e.t=0;for(let o=0;o<(t?5:12);o++){let l=f(0,3.1),p=f(-1.1,1.1),x=f(-1.1,1.1),g=f(.25,.65),m=[p-Math.cos(l)*g,.08,x-Math.sin(l)*g],y=[p+Math.cos(l)*g,.1,x+Math.sin(l)*g];if(e.limb("#cfc5aa",m,y,.045,.04),!t)for(let _ of[m,y])e.ball("#cfc5aa",.08,.07,.08,..._)}if(!t)for(let o=0;o<5;o++)e.push(-.5+o*.17,.12,-.6,0,1,0,1.4),e.ring("#cfc5aa",.3,.025,0,0,0,0,0,10),e.pop();pn(e,"skull",.1,.8,"#cfc5aa");break;case"corpse":e.push(0,.45,-2.7,0,1,Math.PI/2*.98),Ws(e,{skin:"#8a8472",cloth:["#4a4038","#5a3a30","#3a4048"][Math.floor(i()*3)],kind:"man",h:5.5}),e.pop();break;case"skeleton":e.push(0,.3,-2.7,0,1,Math.PI/2),Ws(e,{skin:"#d9d0b8",cloth:"#5a4a3a",bone:!0,kind:"skull",h:5.5}),e.pop();break;case"trash":for(let o=0;o<9;o++)e.box(["#6a5a44","#8a7a5a","#4a4038","#7a4a38","#8f8a7f"][o%5],f(.2,.9),f(.04,.2),f(.2,.8),f(-1.4,1.4),0,f(-1.4,1.4),0,f(0,3));break;case"coins":e.t=2,e.loft("#c89c34",[[0,0,0,1.1,1,.12],[0,.14,0,.75,.7,.1],[.05,.26,0,.3,.3,.1],[.05,.28,0,.04,.04]],18,{n:7});for(let o=0;o<(t?10:60);o++){let l=o*2.4,p=Math.sqrt(i())*1.4;e.cyl(i()>.25?"#d8ac3e":"#b8bcc2",.11,.11,.035,Math.cos(l)*p,Math.max(.01,.3-p*.26)+i()*.03,Math.sin(l)*p,9,f(-.5,.5),0,f(-.4,.4))}break;case"spike":for(let o=0;o<3;o++)e.limb("#5a5c60",[f(-.6,.6),0,f(-.6,.6)],[f(-.6,.6),f(1,1.8),f(-.6,.6)],.1,.01,4);break;default:e.box(h,1.5,1.5,1.5)}return e.geo()}function Vr(n,t,e,i,s,r){let a=n.t;n.t=6;for(let c=0;c<5;c++){let h=c*2.4,u=c?s*.5:0,f=r*(c?.62:1),d=t+Math.cos(h)*u,o=i+Math.sin(h)*u,l=Math.sin(h*2)*s*.3;n.loft(["#ffe2a0","#ff9a34","#ff7a1e","#ffb04a","#ff6a18"][c],[[d,e,o,s*.3,s*.3],[d,e+f*.2,o,s*.42,s*.42],[d+l*.5,e+f*.55,o,s*.24,s*.24],[d+l,e+f,o,.01,.01]],9)}n.t=a}var _f={paint:["#9c3b26","#c08a2e","#2f5d72","#4d6b3a","#e8d9b4","#3a2820","#7a4a6a"],mosaic:["#a5402a","#d8a83a","#2a6a86","#3f7a58","#f0e6cc","#33272a","#7a5a8a"]},yf={red:"#a03426",crimson:"#8a1e26",blue:"#2f5d8a",azure:"#3f86b4",green:"#4d7a3e",gold:"#cf9f34",golden:"#cf9f34",gilded:"#cf9f34",yellow:"#cfae42",black:"#26222a",white:"#efe6d2",purple:"#6a3f86",violet:"#6a3f86",orange:"#bf6a2a",ochre:"#b8863a",brown:"#6a4a2e",silver:"#b4b8c0",bronze:"#8f6a34"},Me={man(n,t,e,i={}){let s=i.skin||t[0],r=i.cloth||t[4];n.f(s,[[-.13,0],[-.04,0],[-.02,.42],[-.12,.42]]),n.f(s,[[.06,0],[.17,0],[.1,.42],[0,.42]]),n.f(r,[[-.15,.28],[.16,.28],[.09,.56],[-.09,.56]]),n.f(s,[[-.09,.52],[.09,.52],[.16,.78],[-.16,.78]]),n.l(s,.05,[[.14,.75],[.26,.6],i.arm||[.36,.72]]),n.l(s,.05,[[-.14,.75],[-.2,.58],[-.16,.44]]),n.f(t[1],[[-.12,.72],[.12,.72],[.09,.78],[-.09,.78]]),n.c(s,0,.87,.065),n.head?.(0,.87),i.nohair||n.f(t[5],[[-.08,.84],[-.075,.95],[.05,.955],[.02,.89],[-.02,.8]])},beastman(n,t,e,i){Me.man(n,t,e,{nohair:!0,skin:t[0],arm:[.36,.7]});let s=i==="jackal"?t[5]:i==="baboon"?t[1]:i==="croc"||i==="frog"?t[3]:t[4];i==="ibis"?(n.c(t[4],0,.88,.07),n.l(t[5],.025,[[.05,.9],[.15,.87],[.2,.78]]),n.f(t[2],[[-.09,.72],[-.02,.72],[0,.94],[-.08,.92]]),n.moon(t[1],0,.99,.05)):i==="jackal"?n.f(s,[[-.06,.82],[.05,.82],[.17,.87],[.05,.93],[.02,1.03],[-.02,.94],[-.05,1.03],[-.08,.9]]):i==="falcon"?(n.c(t[1],0,.88,.075),n.f(t[5],[[.05,.9],[.12,.86],[.06,.85]]),n.c(t[0],0,.99,.05)):i==="croc"?n.f(s,[[-.08,.82],[.22,.85],[.22,.89],[.02,.94],[-.08,.93]]):i==="frog"?(n.e(s,.02,.87,.11,.07),n.c(t[1],.04,.94,.03)):i==="baboon"?(n.c(s,-.01,.88,.09),n.f(t[0],[[.03,.84],[.14,.84],[.13,.9],[.04,.91]])):i==="lion"?(n.c(t[1],0,.88,.1),n.c(t[0],.02,.88,.06)):i==="goat"?(n.f(s,[[-.06,.82],[.12,.84],[.06,.93],[-.05,.93]]),n.l(t[4],.025,[[-.02,.92],[-.1,1],[-.05,1.05]])):i==="snake"&&(n.e(s,0,.88,.1,.08),n.c(t[1],.03,.9,.015))},quad(n,t,e,i,s={}){n.e(i,0,.42,.32,.14);for(let r of[-.26,-.14,.14,.25])n.f(i,[[r-.03,0],[r+.03,0],[r+.05,.4],[r-.05,.4]]);n.f(i,[[.2,.4],[.32,.4],[.42,.66],[.28,.68]]),n.f(i,[[.27,.58],[.38,.72],[.5,.62],[.48,.54]]),n.l(i,.03,[[-.3,.46],[-.42,.5],[-.46,s.tail||.3]])},ibis(n,t){n.e(t[4],-.02,.5,.24,.13),n.f(t[5],[[-.3,.45],[-.2,.56],[-.08,.46],[-.32,.36]]),n.l(t[4],.04,[[.18,.55],[.28,.72],[.22,.84]]),n.c(t[5],.23,.86,.05),n.l(t[5],.025,[[.26,.87],[.38,.82],[.42,.7]]),n.l(t[0],.02,[[-.02,.38],[-.02,.02],[.08,0]]),n.l(t[0],.02,[[.06,.38],[.08,.02],[.18,0]])},thoth(n,t,e){Me.beastman(n,t,e,"ibis")},priest(n,t){Me.man(n,t),n.f(t[4],[[-.17,.02],[.18,.02],[.11,.6],[-.11,.6]]),n.f(t[4],[[-.06,.92],[.06,.92],[.08,1.04],[-.08,1.04]]),n.l(t[1],.02,[[.36,.02],[.36,.98]])},woman(n,t){Me.man(n,t),n.f(t[2],[[-.14,.02],[.15,.02],[.09,.74],[-.09,.74]]),n.f(t[5],[[-.09,.66],[-.03,.66],[.02,.95],[-.09,.95]])},king(n,t){Me.man(n,t),n.f(t[6],[[-.18,.02],[.19,.02],[.13,.76],[-.13,.76]]),n.f(t[1],[[-.08,.92],[.08,.92],[.1,1.03],[.04,.97],[0,1.05],[-.04,.97],[-.1,1.03]]),n.l(t[1],.025,[[.36,.3],[.36,.9]]),n.c(t[1],.36,.92,.035)},soldier(n,t){Me.man(n,t,null,{nohair:!0}),n.f(t[1],[[-.12,.5],[.12,.5],[.15,.76],[-.15,.76]]),n.f(t[1],[[-.08,.86],[.08,.86],[.05,.96],[-.05,.96]]),n.l(t[0],.035,[[-.07,.98],[.02,1.02],[.08,.95]]),n.l(t[5],.018,[[.36,0],[.36,1.05]]),n.f(t[4],[[.33,1.02],[.39,1.02],[.36,1.12]]),n.e(t[0],-.18,.52,.13,.2),n.c(t[1],-.18,.52,.04)},baboon(n,t){n.e(t[1],-.04,.32,.2,.26),n.c(t[1],.04,.66,.15),n.f(t[0],[[.1,.58],[.28,.56],[.28,.66],[.12,.7]]),n.l(t[1],.06,[[.08,.45],[.18,.22],[.16,.02]]),n.l(t[1],.07,[[-.05,.14],[.12,.12],[.1,.02]]),n.c(t[5],.12,.7,.018),n.l(t[1],.025,[[-.2,.15],[-.36,.2],[-.38,.38]])},boar(n,t){Me.quad(n,t,null,t[5]),n.f(t[4],[[.47,.56],[.53,.68],[.49,.6]]),n.l(t[0],.03,[[-.2,.57],[.2,.57]])},lion(n,t){n.c(t[0],.32,.6,.16),Me.quad(n,t,null,t[1],{tail:.62})},jackal(n,t){Me.quad(n,t,null,t[5]),n.f(t[5],[[.3,.68],[.32,.82],[.37,.69]])},horse(n,t){Me.quad(n,t,null,t[4],{tail:.1}),n.f(t[5],[[.2,.5],[.27,.74],[.33,.7]])},goat(n,t){Me.quad(n,t,null,t[4]),n.l(t[5],.025,[[.36,.7],[.26,.84],[.34,.9]])},goatman(n,t,e){Me.beastman(n,t,e,"goat")},falcon(n,t){n.e(t[1],0,.4,.12,.28),n.c(t[4],.03,.72,.09),n.f(t[5],[[.1,.74],[.19,.69],[.1,.67]]),n.f(t[2],[[-.12,.5],[-.03,.5],[-.12,.04],[-.2,.06]]),n.l(t[0],.02,[[.03,.14],[.03,0]])},eagle(n,t){Me.falcon(n,t),n.f(t[1],[[-.05,.5],[-.5,.85],[-.4,.5]]),n.f(t[1],[[.05,.5],[.5,.85],[.4,.5]])},snake(n,t){let e=[];for(let i=0;i<22;i++)e.push([-.44+i*.037,.2+Math.sin(i*.85)*.12+(i>16?(i-16)*.07:0)]);n.l(t[3],.07,e),n.l(t[1],.02,e),n.e(t[3],.38,.66,.09,.055),n.c(t[0],.42,.68,.015)},croc(n,t){n.e(t[3],-.02,.22,.3,.09),n.f(t[3],[[.2,.3],[.5,.24],[.5,.18],[.2,.14]]),n.f(t[3],[[-.25,.28],[-.5,.12],[-.25,.15]]);for(let e of[-.18,.12])n.f(t[3],[[e,.2],[e+.1,.2],[e+.12,0],[e+.02,0]]);for(let e=0;e<9;e++)n.f(t[1],[[-.26+e*.05,.29],[-.235+e*.05,.35],[-.21+e*.05,.29]])},frog(n,t){n.e(t[3],0,.3,.24,.22),n.e(t[3],.02,.54,.2,.12),n.c(t[1],-.1,.65,.05),n.c(t[1],.14,.65,.05),n.l(t[3],.07,[[-.18,.3],[-.36,.22],[-.26,.03]]),n.l(t[3],.07,[[.18,.3],[.36,.22],[.26,.03]]),n.l(t[5],.012,[[-.12,.5],[.02,.47],[.16,.5]])},heqet(n,t,e){Me.beastman(n,t,e,"frog")},set(n,t,e){Me.beastman(n,t,e,"jackal")},demon(n,t){Me.man(n,t,null,{nohair:!0,skin:t[0],cloth:t[5]}),n.f(t[5],[[-.12,.74],[-.5,.98],[-.42,.55],[-.3,.62]]),n.f(t[5],[[.12,.74],[.5,.98],[.42,.55],[.3,.62]]),n.l(t[4],.025,[[-.04,.93],[-.12,1.04]]),n.l(t[4],.025,[[.04,.93],[.12,1.04]])},troll(n,t){Me.man(n,t,null,{skin:t[3],cloth:t[5]}),n.l(t[3],.035,[[.05,.87],[.17,.82]])},dragon(n,t){Me.snake(n,t),n.f(t[0],[[-.1,.3],[-.25,.9],[.05,.6],[.1,.3]]),n.f(t[0],[[.1,.3],[.05,.95],[.3,.6]])},spider(n,t){n.c(t[5],0,.5,.15),n.c(t[5],0,.72,.09);for(let e of[-1,1])for(let i=0;i<4;i++)n.l(t[5],.022,[[0,.55],[e*.28,.82-i*.16],[e*.44,.62-i*.2]])},skull(n,t){n.c(t[4],0,.56,.22),n.f(t[4],[[-.12,.28],[.12,.28],[.14,.42],[-.14,.42]]),n.c(t[5],-.09,.56,.06),n.c(t[5],.09,.56,.06),n.f(t[5],[[-.03,.42],[.03,.42],[0,.5]]);for(let e of[-.07,0,.07])n.l(t[5],.01,[[e,.28],[e,.37]])},sun(n,t){for(let e=0;e<16;e++){let i=e*Math.PI/8;n.f(t[1],[[Math.cos(i)*.42,.5+Math.sin(i)*.42],[Math.cos(i+.16)*.22,.5+Math.sin(i+.16)*.22],[Math.cos(i-.16)*.22,.5+Math.sin(i-.16)*.22]])}n.c(t[1],0,.5,.23),n.c(t[0],0,.5,.16)},moon(n,t){n.moon(t[4],0,.5,.3)},star(n,t,e){for(let i=0;i<7;i++){let s=i?e()*.9-.45:0,r=i?e()*.9+.05:.5,a=i?.07:.2,c=[];for(let h=0;h<10;h++)c.push([s+Math.cos(h*.628+1.57)*a*(h%2?.42:1),r+Math.sin(h*.628+1.57)*a*(h%2?.42:1)]);n.f(t[1],c)}},ship(n,t){n.f(t[5],[[-.45,.26],[-.32,.1],[.3,.1],[.46,.32],[.3,.24],[-.3,.24]]),n.l(t[5],.025,[[0,.2],[0,.95]]),n.f(t[4],[[-.26,.4],[.26,.4],[.2,.88],[-.2,.88]]),n.f(t[0],[[-.07,.4],[.07,.4],[.05,.88],[-.05,.88]]);for(let e=0;e<6;e++)n.l(t[5],.012,[[-.25+e*.1,.18],[-.31+e*.1,.02]]);Me.sea(n,t,null,.12)},sea(n,t,e,i=.5){for(let s=0;s<i*8;s++){let r=[];for(let a=0;a<=20;a++)r.push([-.5+a*.05,.04+s*.12+Math.sin(a*1.3+s)*.025]);n.l(t[2],.02,r)}if(i>.3)for(let[s,r]of[[-.2,.3],[.22,.42]])n.e(t[1],s,r,.1,.04),n.f(t[1],[[s-.08,r],[s-.16,r+.05],[s-.16,r-.05]])},tree(n,t){n.f(t[5],[[-.05,0],[.05,0],[.03,.5],[-.03,.5]]);for(let[e,i,s]of[[0,.72,.2],[-.18,.58,.15],[.18,.58,.15]])n.c(t[3],e,i,s);for(let[e,i]of[[-.1,.7],[.1,.62],[0,.82]])n.c(t[0],e,i,.025)},building(n,t){n.f(t[4],[[-.4,0],[.4,0],[.4,.06],[-.4,.06]]);for(let e=0;e<5;e++)n.f(t[4],[[-.36+e*.165,.06],[-.3+e*.165,.06],[-.3+e*.165,.56],[-.36+e*.165,.56]]);n.f(t[1],[[-.42,.56],[.42,.56],[.42,.64],[-.42,.64]]),n.f(t[0],[[-.42,.64],[.42,.64],[0,.86]])},book(n,t){n.f(t[4],[[-.3,.2],[.3,.2],[.3,.8],[-.3,.8]]),n.e(t[1],0,.82,.34,.05),n.e(t[1],0,.18,.34,.05);for(let e=0;e<6;e++)n.l(t[5],.012,[[-.22,.72-e*.09],[.16+e%3*.03,.72-e*.09]])},magic(n,t){n.o(t[1],0,.5,.38,.02),n.o(t[1],0,.5,.3,.012);let e=[];for(let i=0;i<=5;i++)e.push([Math.cos(i*2.513+1.57)*.3,.5+Math.sin(i*2.513+1.57)*.3]);n.l(t[2],.015,e),n.c(t[0],0,.5,.05)},feast(n,t){n.f(t[5],[[-.45,.34],[.45,.34],[.45,.4],[-.45,.4]]);for(let e of[-.38,.36])n.f(t[5],[[e-.02,0],[e+.03,0],[e+.03,.34],[e-.02,.34]]);n.f(t[1],[[-.3,.4],[-.18,.4],[-.15,.54],[-.33,.54]]),n.e(t[0],.02,.44,.12,.05),n.e(t[3],.28,.44,.08,.06);for(let e of[-.3,0,.3])n.c(t[0],e,.78,.07),n.f(t[2],[[e-.1,.5],[e+.1,.5],[e+.07,.7],[e-.07,.7]])},hand(n,t){n.f(t[0],[[-.13,.1],[.13,.1],[.15,.5],[-.15,.5]]);for(let e=0;e<4;e++)n.l(t[0],.055,[[-.11+e*.073,.5],[-.13+e*.086,.84-Math.abs(e-1.5)*.05]]);n.l(t[0],.06,[[.13,.3],[.28,.5]]),n.c(t[4],0,.33,.05)},geom(n,t){for(let e=0;e<4;e++)n.o(t[[0,1,2,3][e]],0,.5,.42-e*.1,.05);for(let e=0;e<8;e++){let i=e*.785;n.c(t[1],Math.cos(i)*.37,.5+Math.sin(i)*.37,.025)}}},A1=new Set(["ship","sea","building","feast","snake","croc","boar","lion","jackal","horse","goat","dragon","geom","magic","sun","star"]);function vf(n,t,e){let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d"),r=Un(n.s*7+3),a=(_f[n.k]||_f.paint).slice();(n.c||[]).slice(0,3).forEach((l,p)=>{yf[l]&&(a[[0,2,1][p]]=yf[l])});let c=n.k==="relief",h=n.k==="graffiti",u=(l,p,x,g)=>{let m=w=>[l+w[0]*x*g,p-w[1]*x],y=(w,E)=>{s.beginPath(),w.forEach((T,C)=>{let M=m(T);C?s.lineTo(M[0],M[1]):s.moveTo(M[0],M[1])}),E&&s.closePath()},_=(w,E)=>{c?(s.save(),s.translate(x*.012+1,x*.012+1),E("rgba(25,18,12,.75)"),s.restore(),s.save(),s.translate(-x*.006-1,-x*.006-1),E("rgba(255,246,222,.6)"),s.restore(),E("#a89a82")):E(w)},v={f:(w,E)=>_(w,T=>{s.fillStyle=T,y(E,!0),s.fill(),c||(s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=Math.max(1,x*.007),s.stroke())}),l:(w,E,T)=>_(w,C=>{if(s.strokeStyle=C,s.lineWidth=Math.max(1,E*x),s.lineJoin=s.lineCap="round",y(T),!c&&E>.028){let M=s.lineWidth;s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=M+Math.max(2,x*.012),s.stroke(),s.strokeStyle=C,s.lineWidth=M}s.stroke()}),e:(w,E,T,C,M)=>_(w,b=>{let R=m([E,T]);s.fillStyle=b,s.beginPath(),s.ellipse(R[0],R[1],C*x,M*x,0,0,7),s.fill(),c||(s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=Math.max(1,x*.007),s.stroke())}),o:(w,E,T,C,M)=>_(w,b=>{let R=m([E,T]);s.strokeStyle=b,s.lineWidth=M*x,s.beginPath(),s.arc(R[0],R[1],C*x,0,7),s.stroke()})};return v.c=(w,E,T,C)=>v.e(w,E,T,C,C),v.moon=(w,E,T,C)=>{let M=[];for(let b=0;b<=12;b++){let R=-1.9+b*.317;M.push([E+Math.cos(R)*C,T+Math.sin(R)*C])}for(let b=12;b>=0;b--){let R=-1.9+b*.317;M.push([E+Math.cos(R)*C*.55-C*.12,T+Math.sin(R)*C*.85])}v.f(w,M)},v},f=(n.m||[]).filter(l=>Me[l]);if(h){s.lineCap="round";let l=5+Math.floor(t/60);for(let p=0;p<l;p++){let x=r()*t*.75+8,g=r()*e*.8+e*.12,m=e*(.05+r()*.05);s.strokeStyle=["rgba(236,226,200,.75)","rgba(30,22,16,.8)","rgba(150,48,32,.8)"][Math.floor(r()*3)],s.lineWidth=Math.max(1.4,m*.14);let y=3+Math.floor(r()*8);for(let _=0;_<y;_++){s.beginPath();let v=2+Math.floor(r()*3);s.moveTo(x+r()*m*.3,g);for(let w=0;w<v;w++)s.lineTo(x+r()*m*.75,g-r()*m*1.5);s.stroke(),x+=m}}return f.slice(0,2).forEach((p,x)=>{s.globalAlpha=.75;let g=Array(7).fill("rgba(0,0,0,0)");s.save(),Me[p](u(t*(.3+x*.4),e*.8,e*.5,1),g,r),s.restore(),s.globalAlpha=1}),i}if(c)s.fillStyle="#978a74",s.fillRect(0,0,t,e);else{let p=(n.k==="mosaic"?["#e9dfc6","#d6c18a","#2c5668"]:["#dccba0","#e2d6b8","#c9a86a"])[Math.floor(r()*3)];s.fillStyle=p,s.fillRect(0,0,t,e)}let d=Math.max(6,e*.06);if(n.f){let l=Math.min(t,e)/2;s.save(),s.translate(t/2,e/2);for(let g=0;g<4;g++)s.beginPath(),s.arc(0,0,l*(1-g*.09),0,7),s.fillStyle=[a[0],a[4],a[2],a[4]][g],s.fill();for(let g=0;g<28;g++)s.rotate(Math.PI/14),s.fillStyle=a[g%2?1:3],s.beginPath(),s.moveTo(l*.75,-l*.05),s.lineTo(l*.88,0),s.lineTo(l*.75,l*.05),s.fill();s.restore();let p=f.length?f[Math.floor(r()*f.length)]:"geom",x=l*1.15;Me[p](u(t/2,e/2+x*.5,x,1),a,r)}else{let l=(m,y)=>{if(c)s.fillStyle="rgba(30,22,14,.35)",s.fillRect(0,m,t,y),s.fillStyle="#b3a58c",s.fillRect(0,m+2,t,y-4);else{s.fillStyle=a[2],s.fillRect(0,m,t,y),s.fillStyle=a[1];for(let _=0;_<t;_+=y)s.beginPath(),s.moveTo(_,m+y-2),s.lineTo(_+y/2,m+2),s.lineTo(_+y,m+y-2),s.fill();s.fillStyle=a[0],s.fillRect(0,m,t,2),s.fillRect(0,m+y-2,t,2)}};l(0,d),l(e-d,d);let p=f.length?f:["priest","woman","man","soldier"].slice(0,2+Math.floor(r()*3)),x=e>300&&t>e*1.5&&p.length>3?2:1,g=(e-2*d)/x;for(let m=0;m<x;m++){let y=d+(m+1)*g-g*.05;s.fillStyle=c?"rgba(40,30,20,.4)":a[5],s.fillRect(0,y,t,Math.max(2,g*.015));let _=g*.34,v=Math.floor(r()*p.length)*(x>1?1:0);for(;_<t-g*.2;){let w=p[v++%p.length],E=A1.has(w),T=g*(E?.72:.84),C=E?T*1.02:T*.62;if(_+C*.4>t)break;if(Me[w](u(_+(E?g*.06:0),y,T,r()<.3?-1:1),a,r),!c&&r()<.6){let M=3+Math.floor(r()*4),b=_+C*.5;s.fillStyle=a[5];for(let R=0;R<M;R++){let D=y-g*.85+R*g*.055,O=g*.03;[()=>s.fillRect(b,D,O,O*.5),()=>{s.beginPath(),s.arc(b+O/2,D,O/2,0,7),s.fill()},()=>{s.beginPath(),s.moveTo(b,D+O),s.lineTo(b+O/2,D),s.lineTo(b+O,D+O),s.fill()}][Math.floor(r()*3)]()}}_+=C*(.95+r()*.25)}}}if(n.k==="mosaic"){let l=Math.max(4,Math.round(e/70)),p=s.getImageData(0,0,t,e),x=p.data;for(let g=0;g<e;g+=l)for(let m=0;m<t;m+=l){let y=(Math.min(e-1,g+(l>>1))*t+Math.min(t-1,m+(l>>1)))*4,_=.86+r()*.28,v=x[y]*_,w=x[y+1]*_,E=x[y+2]*_;for(let T=g;T<Math.min(e,g+l);T++)for(let C=m;C<Math.min(t,m+l);C++){let M=(T*t+C)*4,b=T===g||C===m?.62:1;x[M]=v*b,x[M+1]=w*b,x[M+2]=E*b}}s.putImageData(p,0,0)}for(let l=0;l<26;l++)s.fillStyle=`rgba(${c?"40,32,24":"70,54,36"},${.04+r()*.07})`,s.beginPath(),s.ellipse(r()*t,r()*e,r()*e*.3,r()*e*.2,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";let o=n.o?34:c?0:7;for(let l=0;l<o;l++){let p=r()*t,x=n.o||r()<.5?r()*e:e-r()*e*.2,g=e*(n.o?.03+r()*.16:.01+r()*.05);s.beginPath();for(let m=0;m<6.28;m+=.5)s.lineTo(p+Math.cos(m)*g*(.6+r()*.6),x+Math.sin(m)*g*(.6+r()*.6));s.fill()}return n.f&&(s.globalCompositeOperation="destination-in",s.beginPath(),s.arc(t/2,e/2,Math.min(t,e)/2-1,0,7),s.fill()),s.globalCompositeOperation="source-over",i}var Nv=Object.keys(Me);var Xs=2,tl=class{constructor(t,e,i){this.L=t,this.groups=[],this.R=Un(Date.now()%1e9);let s=this.R,r=h=>{let u=h.match(/^(.*)-(\d+)/);return u?[u[1],+u[2]]:["",0]},a=t.rooms.map(h=>r(h.id)),c=[];for(let h of e){let u=t.rooms.filter((f,d)=>h.e.some(([o,l,p])=>a[d][0]===String(o)&&a[d][1]>=l&&a[d][1]<=p));u.length&&h.g.length&&c.push([h,u])}for(let[h,u]of c){let f=Math.min(4,1+Math.round(u.length/14));for(let d=0;d<f&&this.groups.length<16;d++)this.spawn(h.g[Math.floor(s()*h.g.length)],u)}}spawn(t,e){let i=this.R,s=this.L,r=[];for(let a of t)for(let c=0;c<Math.min(a.c,6)&&r.length<8;c++)r.push({u:a,s:{S:.72,M:1,L:1.5}[a.s]*(.95+i()*.1),seed:Math.floor(i()*4)});if(r.length)for(let a=0;a<12;a++){let c=e[Math.floor(i()*e.length)],h=s.settle(c.cx??c.x,c.y,c.cz??c.z,12);if(!(!h||r.some(u=>u.u.w)!==!!(s.at(h.p,h.x,h.z).f&1)&&a<11)){this.groups.push({p:h.p,x:h.x,z:h.z,y:h.y,yaw:i()*6,trail:[[h.x,h.y,h.z]],path:null,wait:i()*4,mem:r,name:t.map(u=>u.n.replace(/\\/g,"").trim()).join(", "),sp:r.some(u=>/zomb|jelly|golem|plant/.test(u.u.a))?2.6:4.6,fly:r[0].u.f});return}}}route(t){let{L:e}=this,i=t.p,s=Math.ceil(i.w*i.cell/Xs),r=Math.ceil(i.h*i.cell/Xs),a=(w,E)=>E*s+w,c=w=>i.x+(w+.5)*Xs,h=w=>i.z+(w+.5)*Xs,u=new Map,f=new Map,d=t.mem[0].u.w,o=(w,E)=>{let T=a(w,E);if(f.has(T))return f.get(T);let C=e.at(i,c(w),h(E)),M=C?C.h+(C.f&4?1e5:0):null;return M!==null&&(d&&!(C.f&1)||!e.clear(i,c(w),h(E),1.1))&&(M=null),f.set(T,M),M},l=Math.floor((t.x-i.x)/Xs),p=Math.floor((t.z-i.z)/Xs),x=[[l,p]];u.set(a(l,p),-1);let g=0,m=2500+this.R()*5e3;for(;g<x.length&&x.length<m;g++){let[w,E]=x[g],T=o(w,E);for(let[C,M]of[[1,0],[-1,0],[0,1],[0,-1]]){let b=w+C,R=E+M;if(b<0||R<0||b>=s||R>=r||u.has(a(b,R)))continue;let D=o(b,R);if(D===null)continue;let O=T>5e4||D>5e4;T!==null&&Math.abs((T>5e4?T-1e5:T)-(D>5e4?D-1e5:D))>(O||t.fly?14:2.6)||(u.set(a(b,R),a(w,E)),x.push([b,R]))}}if(x.length<6)return null;let y=x[Math.floor(x.length*(.55+this.R()*.44))],_=a(...y),v=[];for(;_!==-1;)v.push([c(_%s),h(Math.floor(_/s))]),_=u.get(_);return v.reverse().slice(1)}step(t,e,i){let s=1;for(let r of this.groups){if(r.wait>0){r.wait-=t;continue}if(!r.path){if(s--<=0)continue;if(r.path=this.route(r),!r.path){r.wait=8;continue}}let a=r.sp*t;for(r.move=!0;a>0&&r.path.length;){let[u,f]=r.path[0],d=u-r.x,o=f-r.z,l=Math.hypot(d,o);if(l>.01){let x=Math.atan2(d,o)-r.yaw;x=Math.atan2(Math.sin(x),Math.cos(x)),r.yaw+=x*Math.min(1,t*6)}l<=a?(r.x=u,r.z=f,a-=l,r.path.shift()):(r.x+=d/l*a,r.z+=o/l*a,a=0)}let c=this.L.at(r.p,r.x,r.z);c&&(r.y+=(c.h-r.y)*Math.min(1,t*7));let h=r.trail[0];Math.hypot(h[0]-r.x,h[2]-r.z)>1&&(r.trail.unshift([r.x,r.y,r.z]),r.trail.length>40&&r.trail.pop()),r.path.length||(r.path=null,r.wait=2+this.R()*7,r.move=!1)}}*each(){for(let t of this.groups)for(let e=0;e<t.mem.length;e++){let i=t.mem[e],s=Math.floor(e/2),r=e%2?1:-1,a=t.x,c=t.y,h=t.z,u=t.yaw;if(e){let f=t.trail[Math.min(t.trail.length-1,Math.max(0,Math.round((s+.6)*4.2*i.s)-1))],d=t.trail[Math.min(t.trail.length-1,Math.max(0,Math.round((s+.6)*4.2*i.s)-3))];a=f[0],c=f[1],h=f[2],d!==f&&(u=Math.atan2(d[0]-a,d[2]-h));let o=Math.cos(u)*r*1.3,l=-Math.sin(u)*r*1.3;this.L.at(t.p,a+o*1.5,h+l*1.5)&&(a+=o,h+=l)}yield[a,c,h,u,i,t,e]}}};var Mf=null,bf=null,R1=null;function C1(){let t=new Uint8Array(262144),e=Un(7),i=(h,u=h)=>{let f=Float32Array.from({length:h*u},e);return(d,o)=>{let l=d/256*h,p=o/256*u,x=Math.floor(l),g=Math.floor(p),m=l-x,y=p-g,_=m*m*(3-2*m),v=y*y*(3-2*y),w=(E,T)=>f[T%u*h+E%h];return(w(x,g)*(1-_)+w(x+1,g)*_)*(1-v)+(w(x,g+1)*(1-_)+w(x+1,g+1)*_)*v}},s=[i(8),i(16),i(32),i(64),i(128)],r=i(64,4),a=i(128,8);for(let h=0;h<256;h++)for(let u=0;u<256;u++){let f=(h*256+u)*4;t[f]=255*(s[0](u,h)*.45+s[1](u,h)*.3+s[2](u,h)*.25),t[f+1]=255*(s[3](u,h)*.5+s[4](u,h)*.5),t[f+2]=255*(r(u,h)*.6+a(u,h)*.4),t[f+3]=255}let c=new Rs(t,256,256);return c.wrapS=c.wrapT=xi,c.magFilter=fn,c.minFilter=kn,c.generateMipmaps=!0,c.needsUpdate=!0,c}function I1(){let e=document.createElement("canvas");e.width=e.height=512;let i=e.getContext("2d"),s=Un(5),r=(d,o)=>d+s()*(o-d),a=()=>{let d=Math.round(r(150,255));return`rgb(${d},${d},${Math.round(d*.93)})`},c=(d,o)=>{i.save(),i.beginPath(),i.rect(d%2*256,256-Math.floor(d/2)*256,256,256),i.clip(),i.translate(d%2*256+256/2,256-Math.floor(d/2)*256+256/2),o(),i.restore()},h=(d,o,l,p,x,g)=>{if(i.save(),i.translate(d,o),i.rotate(l),i.fillStyle=a(),i.beginPath(),i.moveTo(0,0),g){for(let m=1;m<=3;m++)i.quadraticCurveTo(x*(m%2?1.3:1.1),p*(m-.6)/3,x*.5,p*m/3.2);i.lineTo(0,p);for(let m=3;m>=1;m--)i.quadraticCurveTo(-x*1.25,p*(m-.4)/3,-x*.5,p*(m-1)/3.2)}else i.quadraticCurveTo(x,p*.4,0,p),i.quadraticCurveTo(-x,p*.4,0,0);i.fill(),i.strokeStyle="rgba(70,70,60,.55)",i.lineWidth=1,i.beginPath(),i.moveTo(0,0),i.lineTo(0,p*.9),i.stroke(),i.restore()},u=(d,o,l,p)=>{i.strokeStyle="#6a5c48",i.lineWidth=3;for(let x=0;x<7;x++){let g=x*.9;i.beginPath(),i.moveTo(0,0),i.lineTo(Math.cos(g)*88,Math.sin(g)*88),i.stroke()}for(let x=0;x<d;x++){let g=r(0,6.28),m=Math.sqrt(s())*98;h(Math.cos(g)*m,Math.sin(g)*m,g-1.57+r(-1,1),Math.min(o,122-m)*r(.7,1.05),l*r(.7,1.1),p)}};c(0,()=>u(80,36,11,!0)),c(1,()=>u(110,24,11,!1)),c(2,()=>{i.lineCap="round";for(let d=0;d<9;d++){let o=-1.57+(d-4)*.33,l=r(85,118);for(let p=0;p<34;p++){let x=p/34,g=Math.cos(o)*l*x,m=Math.sin(o)*l*x+96,y=24*(1.1-x*.6);i.strokeStyle=a(),i.lineWidth=2.4;for(let _ of[-1,1])i.beginPath(),i.moveTo(g,m),i.lineTo(g+Math.cos(o+_*.85)*y,m+Math.sin(o+_*.85)*y),i.stroke()}}}),c(3,()=>{for(let d=0;d<46;d++){let o=r(-90,90),l=r(90,236),p=r(-50,50);i.fillStyle=a(),i.beginPath(),i.moveTo(o-3.4,256/2),i.quadraticCurveTo(o,256/2-l*.6,o+p,256/2-l),i.quadraticCurveTo(o+4,256/2-l*.5,o+3.4,256/2),i.fill()}});let f=new ti(e);return f.colorSpace=Pe,f.anisotropy=4,f}function Hc(){let n=new Ar({vertexColors:!0,roughness:.9,metalness:0});return Mf||=C1(),n.onBeforeCompile=t=>{t.uniforms.uNoise={value:Mf},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aux; varying vec3 vOb; varying vec3 vOn; varying float vTy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOb = position; vOn = normal; vTy = aux.z;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uNoise; varying vec3 vOb; varying vec3 vOn; varying float vTy; float gRough, gMetal, gBump, gH, gGlow;
void finish(inout vec3 col) {
  vec3 a = abs(vOn); vec2 uv = a.y > max(a.x, a.z) ? vOb.xz : a.x > a.z ? vOb.zy : vOb.xy; int t = int(vTy + .5); gGlow = 0.;
  vec3 n = texture2D(uNoise, uv * .23).rgb, f = texture2D(uNoise, uv * .9).rgb; gRough = .92; gMetal = 0.; gBump = .03; gH = f.r;
  if (t == 0) { float crack = smoothstep(.47, .5, n.r) * smoothstep(.53, .5, n.r); col *= .72 + .34 * n.r + .16 * (f.g - .5) + .12 * f.r; col *= 1. - .13 * crack; gH = f.r * .6 + f.g * .35 - crack * .25; gBump = .026; gRough = .86; }
  else if (t == 1) { vec2 w = a.y > max(a.x, a.z) ? uv.yx : uv; vec3 g = texture2D(uNoise, w * vec2(.55, .3)).rgb; col *= .58 + .62 * g.b + .18 * (f.g - .5); gH = g.b; gBump = .03; gRough = .72; }
  else if (t == 2) { col *= .72 + .36 * f.r + .12 * n.g; gRough = .34 + .3 * f.r; gMetal = .45; gH = f.r; gBump = .012; col *= 1.25; }
  else if (t == 3) { float v = sin(uv.x * 170.) * sin(uv.y * 170.); float d = clamp(1.5 - fwidth(uv.x * 170.) , 0., 1.); col *= .74 + .4 * n.r + .05 * v * d; gH = n.r * .8 + .05 * v * d; gBump = .04; gRough = .96; }
  else if (t == 4) { col *= .82 + .26 * f.r + .1 * (f.g - .5); col.r *= 1.03; gH = f.g * .5 + f.r * .5; gBump = .014; gRough = .66; }
  else if (t == 5) { col *= .7 + .5 * f.r; gRough = .8; gBump = .03; }
  else if (t == 6) { gGlow = 1.; gBump = 0.; }
  else if (t == 7) { gRough = .1; gMetal = .1; gBump = 0.; col *= .85 + .3 * n.r; }
  else { vec3 g = texture2D(uNoise, uv * vec2(1.6, .5)).rgb; col *= .56 + .62 * g.b + .24 * (n.r - .5); gH = g.b; gBump = .05; gRough = .95; }
}`).replace("#include <color_fragment>",`#include <color_fragment>
finish(diffuseColor.rgb);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = gMetal;").replace("#include <normal_fragment_maps>","{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); float far = clamp(1.3 - length(vViewPosition) / 45., 0., 1.); vec2 dh = clamp(vec2(dFdx(gH), dFdy(gH)), -.25, .25) * gBump * 2.2 * far; vec3 g = sign(dt) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(dt) * normal - g); }").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb * gGlow * .9;")},n.customProgramCacheKey=()=>"av-solid",n}function P1(){let n=new Mn({vertexColors:!0,alphaTest:.42,side:He});return bf||=I1(),n.onBeforeCompile=t=>{t.uniforms.uLeaf={value:bf},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aux; varying vec2 vLf;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLf = aux.xy;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLeaf; varying vec2 vLf;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 lf = texture2D(uLeaf, vLf); diffuseColor.rgb *= lf.rgb * 1.25; diffuseColor.a = lf.a;`).replace("#include <normal_fragment_begin>","float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},n.customProgramCacheKey=()=>"av-leaf",n}var Sf=()=>R1||=[Hc(),P1()];var el=class{constructor(t,e){this.side=e?-1:1,this.scene=new yi,this.cam=new Le(60,1,.05,10),this.arm=new De,this.swing=new De,this.arm.add(this.swing),this.scene.add(this.arm);let i=Hc(),s=new Sn,r="#a87c36",a="#6e4f22";s.t=2,s.ring(r,.075,.011,0,-.075,0,0,0,20),s.cyl(r,.012,.012,.05,0,-.19,0,8),s.loft(r,[[0,-.36,0,.15,.15],[0,-.34,0,.155,.155],[0,-.3,0,.1,.1],[0,-.25,0,.055,.055],[0,-.215,0,.05,.05],[0,-.185,0,.012,.012]],18);for(let d=0;d<6;d++){let o=d*1.047;s.limb(a,[Math.cos(o)*.125,-.36,Math.sin(o)*.125],[Math.cos(o)*.125,-.68,Math.sin(o)*.125],.008,.008,6)}for(let d of[-.44,-.6])s.ring(a,.127,.006,0,d,0,Math.PI/2,0,24);s.loft(r,[[0,-.68,0,.15,.15],[0,-.7,0,.155,.155],[0,-.76,0,.125,.125],[0,-.8,0,.14,.14],[0,-.815,0,.14,.14]],18),s.cyl(a,.03,.025,.06,0,-.68,0,10),this.swing.add(new ue(s.geo(),i)),this.glass=new ue(new Mi(.112,.112,.31,20,1,!0),new _i({color:"#ffb45a",transparent:!0,opacity:.16,blending:Ti,depthWrite:!1,side:He})),this.glass.position.y=-.52,this.swing.add(this.glass),this.flame=new ue(new wr(.026,10,10),new _i({color:"#fff0c0"})),this.flame.position.y=-.555,this.flame.scale.y=2.1,this.swing.add(this.flame),this.halo=new zi(new vi({map:t,color:"#ffb868",transparent:!0,blending:Ti,depthWrite:!1})),this.halo.position.y=-.54,this.halo.scale.setScalar(.62),this.swing.add(this.halo);let c=new Sn,h="#5a3d26",u="#4a4f3c";c.t=1,c.t=3,c.ball(h,.062,.05,.06,.012,-.002,.035);for(let d=0;d<4;d++){let o=-.036+d*.026;c.limb(h,[o,.03,.01],[o,.012,-.034],.017,.016,8),c.limb(h,[o,.012,-.034],[o,-.028,-.012],.016,.013,8)}c.limb(h,[.045,.02,.035],[.03,-.034,-.006],.019,.015,8),c.limb(h,[.014,-.004,.06],[.05,-.05,.19],.05,.058,12),c.loft(u,[[.044,-.044,.165,.07,.07],[.05,-.05,.19,.078,.078],[.13,-.16,.5,.1,.1],[.2,-.27,.8,.115,.115]],14,{fold:.05,n:7});let f=new ue(c.geo(),i);e&&(f.scale.x=-1,f.material=i.clone(),f.material.onBeforeCompile=i.onBeforeCompile,f.material.customProgramCacheKey=i.customProgramCacheKey),this.arm.add(f),this.light=new wi("#ffbe78",1.1,4,1.4),this.light.position.y=-.5,this.swing.add(this.light),this.fill=new Ei("#ffdcae","#4a3420",1.5),this.scene.add(this.fill,new Pr("#ffb870",.5)),this.a=this.b=this.va=this.vb=0,this.last=null,this.k=0}draw(t,e,i,s,r,a,c){let h=this.last,u=Math.min(.05,i||0),f=m=>Math.atan2(Math.sin(m),Math.cos(m));if(this.k+=((a?1:0)-this.k)*Math.min(1,u*6),h&&u){let m=Math.max(-6,Math.min(6,f(r.yaw-h.yaw)/u));this.va+=(-this.a*60-this.va*4+m*3.2+Math.sin(s*9)*this.k*5)*u,this.vb+=(-this.b*60-this.vb*4+Math.cos(s*4.5)*this.k*5+(r.air?r.vy*-.5:0))*u,this.a+=this.va*u,this.b+=this.vb*u}this.last={yaw:r.yaw},this.cam.aspect=e,this.cam.updateProjectionMatrix();let d=Math.tan(Math.PI/6)*1.18*e,o=this.side*Math.min(.5,d*.62),l=Math.min(1,.44+d*.72),p=Math.sin(s*9)*.014*this.k;this.arm.scale.setScalar(l),this.arm.position.set(o+Math.sin(s*4.5)*.012*this.k,-.17-(1-l)*.3+p-(r.dip||0)*.1-Math.max(-.09,Math.min(.09,(r.vy||0)*.006)),-1.18),this.swing.rotation.set(Math.max(-.5,Math.min(.5,this.b)),.4,Math.max(-.7,Math.min(.7,this.a)));let x=.94+.06*Math.sin(s*11)*Math.sin(s*4.1);this.flame.scale.set(1,2.1*x,1),this.halo.material.opacity=.75*x,this.light.intensity=1.1*x;let g=t.toneMappingExposure;t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0,t.toneMappingExposure=g}};var at=n=>document.getElementById(n),we=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},Ht,Ef,Gc=n=>{let t=at("toast");t.textContent=n,t.hidden=!1,clearTimeout(Ef),Ef=setTimeout(()=>{t.hidden=!0},3500)};function Vc(n,t){return t.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|_[^_\n]+_)/).forEach(e=>{/^\*\*.+\*\*$/.test(e)?n.append(we("b","",e.slice(2,-2))):/^([*_]).+\1$/.test(e)?n.append(we("i","",e.slice(1,-1))):e&&n.append(e)}),n}function wf(n,t){n.replaceChildren();let e=null;for(let i of(t||"").split(/\n+/)){let s=i.trim();if(!s||/^(-{3,}|\|[\s|:-]+\|)$/.test(s))continue;let r;(r=s.match(/^#+\s*(.*)/))?(e=null,n.append(Vc(we("h4"),r[1]))):(r=s.match(/^[-*]\s+(.*)/))?(e||n.append(e=we("ul")),e.append(Vc(we("li"),r[1]))):(e=null,n.append(Vc(we("p",s[0]==="|"?"row":""),s.replace(/^>\s*(\[!\w+\][-+]?\s*)?/,"").replace(/^\||\|$/g,"").replace(/\s*\|\s*/g,"  \xB7  "))))}}var Tf=["mapPanel","journal","settings","find"],nl=n=>{let t=!at(n).hidden;return Tf.forEach(e=>{at(e).hidden=!0}),at(n).hidden=t,document.body.classList.toggle("panel",!t),!t},Jt={init(n){Ht=n;let t=Ht.store;at("bMap").onclick=at("mini").onclick=()=>Jt.map(),at("bGod").onclick=()=>Ht.setMode(Ht.mode==="walk"?"god":"walk"),at("bAll").onclick=()=>Ht.setMode(Ht.mode==="all"?"god":"all"),at("bJournal").onclick=()=>{nl("journal")&&Jt.journal()},at("bSet").onclick=()=>nl("settings"),at("bFind").onclick=()=>{nl("find")&&(Jt.search(""),matchMedia("(pointer: fine)").matches&&at("q").focus())},document.querySelectorAll("[data-close]").forEach(f=>{f.onclick=()=>Jt.closeMenus()}),at("jump").addEventListener("pointerdown",f=>{f.preventDefault(),Ht.leap()}),at("walkHere").onclick=()=>{at("card").hidden=!0,Ht.walkHere()},at("cardMore").onclick=()=>{let f=at("card").classList.toggle("open");at("cardMore").setAttribute("aria-expanded",f),at("cardMore").textContent=f?"Less":"More"},at("cardX").onclick=()=>{at("card").hidden=!0},at("q").oninput=f=>Jt.search(f.target.value);let e=at("bright");e.value=t.bright,e.oninput=()=>{t.bright=+e.value,Ht.save()};let i=at("gm");i.checked=t.gm,i.onchange=()=>Ht.setGM(i.checked);let s=at("full");s.checked=!!t.fullmap,s.onchange=()=>{t.fullmap=s.checked,Ht.save()};let r=at("mobs");r.onchange=()=>{Ht.showMobs=r.checked},at("reset").onclick=()=>{at("reset").dataset.sure?(t.seen={},Ht.save(),location.reload()):(at("reset").dataset.sure=1,at("reset").textContent="Tap again to forget everything you have found")};let a=at("big"),c=null,h=new Map;a.addEventListener("pointerdown",f=>{a.setPointerCapture(f.pointerId),h.set(f.pointerId,[f.clientX,f.clientY]),c=null}),a.addEventListener("pointermove",f=>{let d=h.get(f.pointerId);if(!d)return;let o=a.width/a.clientWidth,l=Ht.mapZoom||3;if(h.size===1){let p=Ht.mapAt||[Ht.me.x,Ht.me.z];Ht.mapAt=[p[0]-(f.clientX-d[0])*o/l,p[1]-(f.clientY-d[1])*o/l]}if(h.set(f.pointerId,[f.clientX,f.clientY]),h.size===2){let[p,x]=[...h.values()],g=Math.hypot(p[0]-x[0],p[1]-x[1]);c&&(Ht.mapZoom=Math.min(14,Math.max(.6,l*g/c))),c=g}Ht.drawMap(a,!0)});for(let f of["pointerup","pointercancel"])a.addEventListener(f,d=>{h.delete(d.pointerId),c=null});a.addEventListener("wheel",f=>{f.preventDefault(),Ht.mapZoom=Math.min(14,Math.max(.6,(Ht.mapZoom||3)*Math.exp(-f.deltaY*.0014))),Ht.drawMap(a,!0)},{passive:!1}),t.helped&&(at("help").hidden=!0);let u=f=>()=>{at("help").hidden=!0,t.helped=1,i.checked=f,Ht.setGM(f)};at("helpOk").onclick=u(!1),at("helpGM").onclick=u(!0),at("banner").onclick=()=>{at("banner").hidden=!0,at("card").hidden=!1},at("bHelp").onclick=()=>{Jt.closeMenus(),at("help").hidden=!1}},loading(n){at("load").hidden=!n,n&&(at("loadT").textContent=n)},fail(n){at("load").hidden=!1,at("loadT").textContent=n,at("load").classList.add("bad")},level(n,t){at("levelName").textContent=n.n,Jt.count(t,n.r.length)},count(n,t){at("found").textContent=`${n} of ${t} rooms found`},mode(n){at("bGod").textContent=n==="walk"?"God view":"Walk",at("bAll").setAttribute("aria-pressed",n==="all"),n!=="walk"&&(at("card").hidden=!0,Jt.prompt([]))},prompt(n){let t=at("acts"),e=n.join("|");t.hidden=!n.length,t._k!==e&&(t._k=e,t.replaceChildren(...n.map((i,s)=>{let r=we("button");return r.append(we("span","",i)),s||(r.id="prompt",r.firstChild.id="promptT"),r.onclick=()=>Ht.act(s),r})))},banner(n,t,e){let i=at("banner");at("bnA").textContent=n,at("bnB").textContent=t,i.hidden=!1,i.classList.remove("go_"),i.offsetWidth,i.classList.add("go_"),clearTimeout(Jt._b),Jt._b=setTimeout(()=>{i.hidden=!0},e?6e3:3500)},card(n,t,e,i,s,r){let a=at("card");if(!n){a.hidden=!0;return}a.hidden=!!r&&a.hidden,a.classList.toggle("new",!!i),a.classList.remove("open"),at("cardMore").textContent="More",at("cardMore").setAttribute("aria-expanded",!1),at("cardId").textContent=n.id,at("cardT").textContent=n.t||"Unnamed room",wf(at("cardP"),t||"");let c=at("cardG");c.hidden=!e,e&&wf(c,e),at("walkHere").hidden=!s,requestAnimationFrame(()=>{at("cardMore").hidden=!(e||at("cardP").scrollHeight>at("cardP").clientHeight+4)}),at("cardP").scrollTop=0},leave(){at("card").classList.contains("open")||(at("card").hidden=!0)},closeMenus(){Tf.forEach(n=>{at(n).hidden=!0}),document.body.classList.remove("panel")},map(){if(nl("mapPanel")){Ht.mapAt=null;let n=at("big"),t=Math.min(2,devicePixelRatio);n.width=n.clientWidth*t,n.height=n.clientHeight*t,Ht.mapZoom=3*t*.8,Ht.drawMap(n,!0)}},journal(){let n=at("jList");n.replaceChildren();let t=0,e=0;for(let i of Ht.index){let s=Ht.store.seen[i.k]?.rooms||[],r=i.k===Ht.L.key;t+=s.length,e+=i.r.length;let a=we("details"),c=we("summary");a.open=r,c.append(we("span","",i.n),we("em","",`${s.length} / ${i.r.length}`)),a.append(c);let h=new Map(i.r.map(u=>[u[0],u[1]]));if(!s.length){let u=we("button","go","Go to this level");u.onclick=()=>{Jt.closeMenus(),Ht.openLevel(i.k)},a.append(we("p","dim","Nothing found yet.")),Ht.store.gm&&a.append(u)}for(let u of Ht.store.seen[i.k]?.stairs||[]){let f=we("button","room");f.append(we("b","","Way"),` ${u.n}`),f.onclick=()=>{Jt.closeMenus(),Ht.travel(i.k,u.p)},a.append(f)}for(let u of s){let f=we("button","room");f.append(we("b","",u),` ${Ht.title({t:h.get(u)})}`),f.onclick=()=>{Jt.closeMenus(),Ht.goRoom(i.k,u)},a.append(f)}n.append(a)}at("jSum").textContent=`${t} of ${e} rooms found`},search(n){let t=at("fList");t.replaceChildren(),n=n.trim().toLowerCase();let e=0,i=Ht.store.gm,s=r=>Ht.store.seen[r.k]?.rooms||[];if(at("findNote").textContent=i?"Any room, on any level.":"Places you have already found.",!n){for(let r of Ht.index){if(!i&&!s(r).length)continue;let a=we("button","room",r.n);a.onclick=()=>{Jt.closeMenus(),i?Ht.openLevel(r.k):Ht.goRoom(r.k,s(r)[0])},t.append(a)}return}for(let r of Ht.index)for(let a of r.r){if(e>=60)break;if(!i&&!s(r).includes(a[0]))continue;let c=Ht.title({t:a[1]});if(a[0].toLowerCase().startsWith(n)||c.toLowerCase().includes(n)){e++;let h=we("button","room");h.append(we("b","",a[0]),` ${c}`),h.onclick=()=>{Jt.closeMenus(),Ht.goRoom(r.k,a[0])},t.append(h)}}e||t.append(we("p","dim",i?"No room matches. Try a number such as 3-12, or a word from its title.":"You have not found a room by that name."))},pickLevel(n,t){Jt.card({id:"",t:n.n},`${n.r.length} rooms, about ${Math.abs(n.e)} feet below the city.`,null,!1,!0),at("walkHere").hidden=!0;let e=at("cardP"),i=we("button","go","Open this level");i.onclick=()=>{at("card").hidden=!0,t()},e.append(i)}};var Af=new Ut("#b4c8d4"),hl=5.4,Rf=.95,L1=170,Of=3.1,ai=matchMedia("(pointer: coarse)").matches,Wt=(()=>{try{return JSON.parse(localStorage.getItem("av-walk")||"{}")}catch{return{}}})(),Ks=()=>{try{localStorage.setItem("av-walk",JSON.stringify(Wt))}catch{}};Wt.seen||={};Wt.bright??=1;Wt.gm??=!1;var on=at("view"),ri=new $o({canvas:on,antialias:!ai,powerPreference:"high-performance"});ri.setPixelRatio(Math.min(devicePixelRatio,ai?1.6:2));ri.toneMapping=io;ri.info.autoReset=!1;var _e=new yi,Ge=new Le(72,1,.25,420),rl=new Ut("#0a0807");_e.background=rl.clone();_e.fog=new _r(rl,.011);Ge.rotation.order="YXZ";var qr=new Ei("#b9c4d6","#5a4632",.5),al=new Ls("#fff1d8",0),Wr=new wi("#ffc98a",60,95,1.25);al.position.set(.5,1,.35);_e.add(qr,al,Wr);var qs=Array.from({length:ai?4:6},()=>{let n=new wi("#ffa24d",0,60,1.3);return n.userData={src:null,k:0},_e.add(n),n}),ul=Sf(),Ys=new kr(_e,ul),$s=new kr(_e,ul),D1=new ie,U1=new nn,Vn=new U,N1=new U,F1=new ke(0,0,0,"YXZ"),Bf=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,225,170,.75)"),e.addColorStop(.5,"rgba(255,170,90,.2)"),e.addColorStop(1,"rgba(255,140,60,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ti(n)})(),Wc=new el(Bf,ai),N={x:0,y:0,z:0,p:null,yaw:0,pitch:0,eye:0},It={x:0,y:0,z:0,d:260,az:.5,po:.85},K=null,Ze=[],Kt="walk",js=null,mn=-2,gn=[],oi=null,ol=[],Zs=null,sl=[],Xr=!1,jc={},Js={},Gn=[1e9,0,0,""],O1=null,gt=window.app={me:N,god:It,store:Wt,get L(){return K},get mode(){return Kt},get wander(){return js}};async function ts(n,t){if(!Xr){Xr=!0,Jt.loading(Ze.find(e=>e.k===n)?.n||n);try{let[e,i]=await Promise.all([cf(n),Ze[0].text?fetch(`data/text/${n}.json`).then(a=>a.ok?a.json():{}).catch(()=>({})):{}]);if(K){_e.remove(K.group),K.dispose(),Ys.clear(),$s.clear();for(let a of ol)th(a);for(let a of gn)a.obj&&_e.remove(a.obj);oi&&(_e.remove(oi),oi.geometry.dispose()),Qe&&(_e.remove(Qe),Qe=null)}K=e,jc=i,Js={},Wt.level=n,_e.add(K.group),mn=-2,Gn[0]=1e9;let s=K.J;gn=s.doors.map(([a,c,h,u,f,d,o,l,p])=>({x:a,y:c,z:h,r:u,w:f,t:d,H:o,mat:l,tint:p,id:`${Math.round(a)},${Math.round(h)}`,k:0,open:d===3&&!!Wt.seen[n]?.open?.includes(`${Math.round(a)},${Math.round(h)}`)})),ol=s.murals.map(a=>({m:a,mesh:null})),js=new tl(K,Ze.find(a=>a.k===n)?.w||[],n),V1(s.lights),B1(),sx(),Gf(),sl=[],Wt.gm&&await Qc();let r=t&&K.settle(t[0],t[1],t[2],40)||K.settle(...z1(),60);r&&$r(r),It.x=N.x,It.z=N.z,It.y=N.y,Jt.level(Ze.find(a=>a.k===n),Wt.seen[n]?.rooms?.length||0),Ks(),Ri(Kt==="all"?"god":Kt)}catch(e){console.error(e),Gc("That level did not load. Check your connection and try again.")}finally{if(Jt.loading(null),Xr=!1,K?.key===n&&Kt==="walk"){let e=Ze.find(i=>i.k===n);Jt.banner(e.n,zf(),!0)}}}}function B1(){for(let n of K.J.links){let t=K.settle(n.p[0],n.p[1],n.p[2],40);if(!t)continue;let e=1.5,i=new Set,s=(h,u)=>h*100003+u,r=[[t.x,t.z,t.y]],a=new Set,c=0;for(i.add(s(Math.round(t.x/e),Math.round(t.z/e)));c<4e3;){if(!r.length){let d=[...a].find(o=>!o.inner);if(!d)break;d.inner=!0,a.delete(d),r=d.wait}let[h,u,f]=r.pop();c++;for(let[d,o]of[[e,0],[-e,0],[0,e],[0,-e]]){let l=h+d,p=u+o,x=s(Math.round(l/e),Math.round(p/e));if(i.has(x))continue;let g=K.at(t.p,l,p,eh);if(!g||Math.abs(g.h-f)>(g.f&4?13:Of))continue;i.add(x);let m=g.h,y=gn.find(_=>_.t===3&&!_.inner&&!_.open&&Math.abs(_.y-m)<6&&Math.abs((l-_.x)*Math.cos(_.r)-(p-_.z)*Math.sin(_.r))<_.w/2+1.2&&Math.abs((l-_.x)*Math.sin(_.r)+(p-_.z)*Math.cos(_.r))<1.6);y?(a.add(y),(y.wait||=[]).push([l,p,m])):r.push([l,p,m])}}for(let h of gn)h.wait=null}}var Cf=()=>K.J.sky?ai?330:460:L1,zf=()=>{let n=Math.round(-N.y/5)*5;return n>4?`${n} ft below the city`:n<-4?`${-n} ft above the city`:"At city level"},z1=()=>{if(K.J.sky){let e=K.rooms.find(i=>i.id==="AV-1");return[e.x,e.y,e.z]}let n=K.J.links.filter(e=>e.q[1]>e.p[1]);if(n.length)return n[0].p;let t=K.rooms[0];return[t.cx??t.x,t.y,t.cz??t.z]};function $r(n){N.x=n.x,N.z=n.z,N.y=n.y,N.eye=n.y+hl,N.p=n.p,N.air=!1,N.vy=0,k1(),Gn[0]=1e9,H1()}function k1(){let n=[...K.J.props.filter(e=>Yr[e.t]).map(e=>[e.x,e.z,e.t==="column"?(e.s||1)+1:Yr[e.t]+.8]),...K.J.npcs.map(e=>[e[0],e[2],(/wolf|lizard$|squid|jelly|centipede|spider/.test(e[4])?4.6:2.2)*e[5]])].filter(e=>Math.abs(e[0]-N.x)<24&&Math.abs(e[1]-N.z)<24),t=(e,i)=>n.every(s=>Math.hypot(s[0]-e,s[1]-i)>s[2]+1);for(let e=0;e<16;e+=1.5)for(let i=0;i<(e?12:1);i++){let s=N.x+Math.cos(i*.524)*e,r=N.z+Math.sin(i*.524)*e,a=K.at(N.p,s,r);if(a&&Math.abs(a.h-N.y)<3&&K.clear(N.p,s,r,1.4)&&t(s,r)){N.x=s,N.z=r,N.y=a.h,N.eye=a.h+hl;return}}}function H1(){let n=0,t=N.yaw;for(let e=0;e<16;e++){let i=e*Math.PI/8,s=0;for(;s<60&&K.at(N.p,N.x-Math.sin(i)*s,N.z-Math.cos(i)*s);)s+=2;s>n&&(n=s,t=i)}N.yaw=t,N.pitch=0}var Qc=async()=>{let n=K.key;if(!(!Ze[0].text||Js._k===n))try{let t=await(await fetch(`data/text/${n}.gm.json`)).json();K.key===n&&(Js=t,Js._k=n)}catch{Gc("GM notes are not included in this copy.")}};function V1(n){let t=[],e=[];for(let s of n)if(s[5]!=="glow"&&s[5]!=="magic"){t.push(s[0],s[1]+.25,s[2]);let r=new Ut(s[3]);e.push(r.r,r.g,r.b)}let i=new Re;i.setAttribute("position",new de(t,3)),i.setAttribute("color",new de(e,3)),oi=new br(i,new Is({map:Bf,size:3.2,transparent:!0,depthWrite:!1,blending:Ti,vertexColors:!0,fog:!0})),oi.frustumCulled=!1,_e.add(oi)}function G1(n,t){let e=K.J.lights.map(i=>[(i[0]-N.x)**2+(i[1]-N.y)**2*4+(i[2]-N.z)**2,i]).filter(i=>i[0]<16900).sort((i,s)=>i[0]-s[0]).slice(0,qs.length).map(i=>i[1]);for(let i of qs){let s=i.userData;s.src&&!e.includes(s.src)?(s.k-=n*2.5,s.k<=0&&(s.src=null)):s.src&&(s.k=Math.min(1,s.k+n*2.5))}for(let i of e)if(!qs.some(s=>s.userData.src===i)){let s=qs.find(r=>!r.userData.src);s&&(s.userData.src=i,s.userData.k=.02,s.position.set(i[0],i[1]+.4,i[2]),s.color.set(i[3]))}qs.forEach((i,s)=>{let r=i.userData;i.intensity=r.src?r.k*r.src[4]*(r.src[5]==="glow"?60:r.src[5]==="magic"?130:120*(.9+.1*Math.sin(t*9+s*2)*Math.sin(t*5.3+s)))*Wt.bright:0})}var qc=(n,t,e,i,s,r=s,a=s,c=0,h=0)=>D1.compose(Vn.set(n,t,e),U1.setFromEuler(F1.set(c,i,h)),N1.set(s,r,a));function If(n,t,e){Ys.begin();for(let i of K.J.props){if(Math.abs(i.x-n)>e||Math.abs(i.z-t)>e||Kt!=="walk"&&(i.t==="web"||i.t==="stalactite"))continue;let s=i.s||1,r=Kt!=="walk"||Math.max(Math.abs(i.x-n),Math.abs(i.z-t))>(i.t==="tree"?110:i.t==="column"?70:52);Ys.add((i._k||=xf(i))+(r?"~":""),()=>kc(i,r),i.t==="column"?qc(i.x,i.y,i.z,i.r,s,1,s):qc(i.x,i.y,i.z,i.r,s))}Ys.end()}var W1=n=>n.m.k==="relief"?1:n.m.k==="mosaic"?.97:.94;function th(n){n.mesh&&(_e.remove(n.mesh),n.mesh.material.map.dispose(),n.mesh.material.dispose(),n.mesh.geometry.dispose(),n.mesh=null)}function X1(n,t,e){let i=Kt==="walk"?85:0,s=0;for(let r of ol){let a=Math.hypot(r.m.x-n,r.m.z-t);if(r.mesh)a>i+40&&th(r);else if(a<i&&s<e){s++;let c=r.m,h=Math.min(40,512/Math.max(c.w,c.h)*(c.w>14?1.7:1)),u=vf(c,Math.round(c.w*h),Math.round(c.h*h)),f=new ti(u);f.colorSpace=Pe,f.anisotropy=4;let d=new Hi(c.w,c.h);c.f&&d.rotateX(-Math.PI/2),r.mesh=new ue(d,new Mn({map:f,transparent:!0,opacity:W1(r),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,depthWrite:!1})),r.mesh.position.set(c.x,c.y,c.z),r.mesh.rotation.y=c.r,r.mesh.renderOrder=1,_e.add(r.mesh)}}return s}var Yc=ul[0],kf=7.6,q1={};function Y1(n){let t=new De,e=n.w+1,i=n.H+.3,s=new In(e,i,1.6),r=s.attributes.position,a=s.attributes.normal,c=s.attributes.uv,h=K.J.mats[n.mat]||"ashlar";for(let l=0;l<r.count;l++)c.setXY(l,(Math.abs(a.getX(l))>.5?r.getZ(l):r.getX(l))*8,(r.getY(l)+i/2+n.y-K.J.elev)*8);let u=new Ut(`rgb(${(n.tint||[150,140,120]).join(",")})`),f=q1[h+u.getHexString()]||=new Mn({map:Pc(h),color:u}),d=new De,o=new ue(s,f);if(o.position.y=i/2,d.add(o),n.leaf=[d],t.add(d),Wt.gm){let l=Hf("S","Secret door","#ffb35c");l.position.y=5,l.scale.multiplyScalar(.6),l.material.depthTest=!1,t.add(l)}return t.position.set(n.x,n.y,n.z),t.rotation.y=n.r,t}var Ki=[];function Hf(n,t,e="#f4e2b8"){let i=document.createElement("canvas"),s=i.getContext("2d");i.width=512,i.height=144,s.fillStyle="rgba(21,16,12,.86)",s.strokeStyle=e,s.lineWidth=5,s.beginPath(),s.roundRect(4,4,504,136,22),s.fill(),s.stroke(),s.textAlign="center",s.fillStyle=e,s.font="600 56px Georgia,serif",s.fillText(n,256,64,480),s.font="34px Georgia,serif",s.fillStyle="#e2d5b8",s.fillText(t,256,114,480);let r=new ti(i);r.colorSpace=Pe;let a=new zi(new vi({map:r,transparent:!0,depthWrite:!1,fog:!0}));return a.scale.set(5.4,1.52,1),a.renderOrder=3,a}var Vf=n=>{n.removeFromParent(),n.material.map.dispose(),n.material.dispose()};function Gf(){for(let n of Ki)n&&Vf(n);Ki=[]}function Wf(n){let t=n.q[1]>n.p[1]+5,e=n.q[1]<n.p[1]-5,i=n.to===K.key?null:Ze.find(s=>s.k===n.to);return[`${t?"\u25B2 ":e?"\u25BC ":""}${i?ih(i):"This level"}`,i?i.n.split(" \xB7 ")[1]||i.n:n.n]}function $1(){K.J.links.forEach((n,t)=>{let e=Math.hypot(n.p[0]-N.x,n.p[2]-N.z),i=Kt==="walk"&&e<80&&Math.abs(n.p[1]-N.y)<25;if(i&&!Ki[t]){let s=K.settle(n.p[0],n.p[1],n.p[2],12),r=Ki[t]=Hf(...Wf(n));r.position.set(n.p[0],(s?s.y:n.p[1])+6.6+1.6*K.J.links.slice(0,t).filter(a=>Math.hypot(a.p[0]-n.p[0],a.p[2]-n.p[2])<3).length,n.p[2]),_e.add(r)}else!i&&Ki[t]&&(Vf(Ki[t]),Ki[t]=null)})}function Z1(n){if(n.t===3)return Y1(n);let t=new De,e=n.w,i=Math.min(n.t===1?10:kf,n.H-.3),s=1.5,r=["#8d8474","#b9bcc4","#666d58","#8a8172"][n.t],a=new Sn;n.H>i+.2&&a.box(r,e+.8,n.H-i+.3,s,0,i,0);for(let h of[-1,1])a.box(r,.5,i,s+.25,h*(e/2+.1),0,0);n.t!==3&&a.box(r,e+1.2,.5,s+.3,0,i-.1,0),t.add(new ue(a.geo(),Yc));let c=n.t===1?2:1;n.leaf=[];for(let h=0;h<c;h++){let u=new Sn,f=e/c;if(n.t===0){u.box("#6e4a2a",f-.1,i-.1,.3,f/2,.05,0);for(let l=1;l<5;l++)u.box("#4e3420",.06,i-.1,.34,f*l/5,.05,0);for(let l of[1.2,i-1.8])u.box("#4a4c50",f-.3,.35,.4,f/2,l,0);u.ring("#4a4c50",.3,.07,f-.6,3.4,.26,0,0,8),u.ring("#4a4c50",.3,.07,f-.6,3.4,-.26,0,0,8)}else n.t===1?(u.box("#9aa0ac",f,i-.1,.5,f/2,.05,0),u.box("#7f8694",f*.7,i*.28,.6,f/2,i*.1,0),u.box("#7f8694",f*.7,i*.28,.6,f/2,i*.58,0)):u.box(n.t===3?"#8f8674":"#5c6650",f-.06,i-.06,.7,f/2,.03,0);let d=new ue(u.geo(),Yc),o=new De;o.add(d),h&&(o.scale.x=-1,d.material=Xf),o.position.x=h?e/2:-e/2,t.add(o),n.leaf.push(o)}return t.position.set(n.x,n.y,n.z),t.rotation.y=n.r,t}var Xf=Yc.clone();Xf.side=He;function Pf(n,t,e,i){for(let s of gn){let r=Math.hypot(s.x-t,s.z-e);if(r>i+25){s.obj&&(_e.remove(s.obj),s.obj.traverse(h=>{h.isSprite?(h.material.map.dispose(),h.material.dispose()):h.geometry?.dispose()}),s.obj=null);continue}if(r<i&&!s.obj&&_e.add(s.obj=Z1(s)),!s.obj)continue;let a=s.t===3?s.open:Kt==="walk"&&r<8&&Math.abs(s.y-N.y)<8;if(!a&&s.t!==3){for(let h of js.groups)if(Math.hypot(h.x-s.x,h.z-s.z)<8){a=!0;break}}s.k+=(a?1:-1)*n*(s.t?1.1:1.8),s.k=Math.min(1,Math.max(0,s.k));let c=s.k*s.k*(3-2*s.k);s.leaf.forEach((h,u)=>{s.t===0?h.rotation.y=-c*1.65:s.t===1?h.position.x=(u?1:-1)*(s.w/2+c*s.w*.46):h.position.y=-c*(s.t===3?s.H+.4:kf)*.985})}}function Lf(n,t,e,i){$s.begin();let s=0,r=(a,c,h,u,f,d,o,l,p,x,g)=>{let m=/petrif/i.test(c),y=`${a}|${(c||"").slice(0,40)}|${h%3}`,_=f,v=0,w=0;m||(p||a==="fish"?_+=(a==="fish"?.2:5.2)+Math.sin(n*1.7+x)*.5:a==="ghost"?_+=Math.sin(n+x)*.3:g?(_+=Math.abs(Math.sin(n*6+x))*.14,v=Math.sin(n*6+x)*.035):(v=Math.sin(n*1.1+x)*.012,w=Math.sin(n*.8+x*2)*.012,o+=Math.sin(n*.35+x)*.1));let E=Kt!=="walk"||(u-t)**2+(d-e)**2>(l>1.4?5200:2300);$s.add(E?y+"~":y,()=>zc(a,c,h%3,E),qc(u,_,d,o,l,l*(m||g?1:1+Math.sin(n*1.6+x)*.008),l,w,v)),s++};for(let a of K.J.npcs)Math.abs(a[0]-t)<i&&Math.abs(a[2]-e)<i&&r(a[4],a._n??=a[6]||J1(a),a[9],a[0],a[1],a[2],a[3],a[5],a[8],a[9],!1);for(let[a,c,h,u,f,d]of js.each())Math.abs(a-t)<i&&Math.abs(h-e)<i&&r(f.u.a,f.u.n,f.seed,a,c,h,u,f.s,f.u.f,f.seed*2+f.s*9,d.move);return $s.end(),s}var J1=n=>{let t=K.J.npcs.indexOf(n);for(let e=t;e>=0;e--)if(K.J.npcs[e][7]===n[7]&&K.J.npcs[e][4]===n[4]&&K.J.npcs[e][6])return K.J.npcs[e][6];return""},Ce={f:0,s:0,run:!1,keys:new Set},Yr={column:1,statue:1.6,altar:2.4,sarcophagus:2.4,throne:1.8,fountain:3.6,well:2.4,obelisk:1.4,table:1.7,bookcase:1.4,cabinet:1.2,machine:1.8,tank:1.7,forge:2,cauldron:1.2,brazier:.8,pedestal:1,basin:1.4,barrel:.9,crate:1.2,cage:2.2,tent:0,orb:.8,tree:1.2};function $c(n,t){let e=K.at(N.p,n,t);if(!e)return"wall";let i=Yf(n,t,e.h),s=e.f,r=K.at(N.p,N.x,N.z,qf),a=r?r.f:0,c=i-N.y;if(N.air?c>2.2:Math.abs(c)>((s|a)&4?13:Of))return c;for(let h=0;h<8;h++){let u=K.at(N.p,n+Math.cos(h*.785)*Rf,t+Math.sin(h*.785)*Rf,eh);if(!u||Lc(i,e.reg[1],u))return"wall"}for(let h of gn)if(h.t===3&&!h.open&&Math.abs(h.y-N.y)<6){let u=n-h.x,f=t-h.z,d=Math.cos(h.r),o=Math.sin(h.r),l=u*d-f*o,p=u*o+f*d;if(Math.abs(l)<h.w/2+.5&&Math.abs(p)<1.5){let x=(N.x-h.x)*o+(N.z-h.z)*d;if(Math.abs(p)<Math.abs(x))return"secret"}}return{h:i}}var qf={},eh={},Zc={table:2.65,altar:3.15,sarcophagus:2.8,crate:2.3,barrel:2.8,basin:2.7,pedestal:3.15,forge:2.9},K1=31,j1=14.6;function Yf(n,t,e){for(let i of nh){let s=Zc[i.t];if(s&&Math.abs(i.y-e)<1&&N.y>i.y+s-1.2&&Math.hypot(n-i.x,t-i.z)<Yr[i.t]+.5)return i.y+s}return e}gt.input=Ce;gt.doors=()=>gn;gt.leap=()=>{Kt==="walk"&&!N.air&&!Xr&&(N.air=!0,N.vy=j1)};function Q1(n){let t=K.at(N.p,N.x,N.z,qf);if(!t){N.air=!1;return}let e=Yf(N.x,N.z,t.h),i=t.h+t.reg[1]-hl-.7;N.vy-=K1*n,N.y+=N.vy*n,N.vy>0&&N.y>Math.max(e,i)&&(N.y=Math.max(e,i),N.vy=0),N.y<=e&&(N.vy<=0||e-N.y>.6)&&(N.y=e,N.air=!1,N.dip=Math.min(1.1,Math.max(0,-N.vy)*.035),N.vy=0)}function tx(n,t){return n.filter(e=>Math.abs(e.x-N.x)<t&&Math.abs(e.z-N.z)<t)}var nh=[];function ex(n){let t=Ce.f+(Ce.keys.has("w")?1:0)-(Ce.keys.has("s")?1:0),e=Ce.s+(Ce.keys.has("d")?1:0)-(Ce.keys.has("a")?1:0);Ce.keys.has("q")&&(N.yaw+=n*1.9),Ce.keys.has("e")&&(N.yaw-=n*1.9);let i=Math.hypot(t,e);gt.moving=i>.05;let s=null;if(i>.05){let r=K.at(N.p,N.x,N.z),a=(Ce.run||i>.97&&Ce.touch?17:10.5)*Math.min(1,i)*(r&&r.f&1?.6:1),c=(-Math.sin(N.yaw)*t+Math.cos(N.yaw)*e)/i*a*n,h=(-Math.cos(N.yaw)*t-Math.sin(N.yaw)*e)/i*a*n,u=Math.max(1,Math.ceil(Math.hypot(c,h)/.4));for(let f=0;f<u;f++){let d=N.x+c/u,o=N.z+h/u;for(let x of nh){if(Zc[x.t]&&N.y>x.y+Zc[x.t]-1.2)continue;let g=(x.t==="column"?x.s||1:Yr[x.t])+.75,m=d-x.x,y=o-x.z,_=Math.hypot(m,y);_<g&&_>.01&&Math.abs(x.y-N.y)<5&&Math.hypot(N.x-x.x,N.z-x.z)>_-.001&&(d=x.x+m/_*g,o=x.z+y/_*g)}let l=$c(d,o);if(typeof l=="object"){N.x=d,N.z=o,N.air||(N.y=l.h);continue}typeof l=="number"&&(s=[l,d,o]);let p=!1;for(let[x,g]of Math.abs(c)>Math.abs(h)?[[d,N.z],[N.x,o]]:[[N.x,o],[d,N.z]])if(l=$c(x,g),typeof l=="object"){N.x=x,N.z=g,N.air||(N.y=l.h),p=!0;break}if(!p)break}}N.air&&Q1(n),N.dip=(N.dip||0)*Math.exp(-n*8),N.eye+=(N.y+hl-N.eye)*Math.min(1,n*(N.air?26:9)),s&&!N.air?gt.ledge={dy:s[0],x:s[1],z:s[2],t:3}:gt.ledge&&(gt.ledge.t-=n)<=0&&(gt.ledge=null)}function nx(){let n=null,t=[],e=K.J.links.filter(i=>Math.abs(i.p[1]-N.y)<25).map(i=>[Math.hypot(i.p[0]-N.x,i.p[2]-N.z),i]).sort((i,s)=>i[0]-s[0]);if(e[0]?.[0]<9){let i=e[0][1].p;for(let[s,r]of e){if(t.length>3||s>26||s>=9&&Math.hypot(r.p[0]-i[0],r.p[2]-i[2])>18)continue;let a=r.q[1]>r.p[1]+5,c=r.q[1]<r.p[1]-5,h=Ze.find(f=>f.k===r.to),u=`${a?"Go up":c?"Go down":"Go on"} to ${r.to===K.key?r.n:ih(h)}`;t.some(f=>f.text===u)||t.push({text:u,go:()=>r.to===K.key?ll(r.q):ts(r.to,r.q)})}n=t[0]}for(let i of gn)i.t===3&&!i.open&&(Wt.gm||i.inner)&&Math.hypot(i.x-N.x,i.z-N.z)<6.5&&Math.abs(i.y-N.y)<6&&t.unshift(n={id:"S"+i.x,text:Wt.gm?"Open the secret door":"Open the hidden door",go:()=>{i.open=!0,(Wt.seen[K.key].open||=[]).push(i.id),Ks()}});if(!n&&gt.ledge){let i=gt.ledge;n={id:"C"+Math.round(i.x)+Math.round(i.z),text:`Climb ${i.dy>0?"up":"down"} ${Math.round(Math.abs(i.dy))} ft`,go:()=>{let s=K.settle(i.x+(i.x-N.x)*3,N.y+i.dy,i.z+(i.z-N.z)*3,8);if(s){let r=N.yaw;$r(s),N.yaw=r}gt.ledge=null}}}if(!n&&K){let i=ix().find(s=>Math.hypot(s.x-N.x,s.z-N.z)<7&&s.p===N.p);i&&(n={id:"H"+i.x,text:Wt.gm?i.text:i.text.replace(/ to .*/,""),go:()=>ll(i.to)})}gt.acts=t.length?t:n?[n]:[],O1=n,Jt.prompt(gt.acts.map(i=>i.text))}var ih=n=>(n?.n||"").split(" \xB7 ")[0],ll=n=>{let t=K.settle(n[0],n[1],n[2],40);t&&$r(t)},ix=()=>K._h||=(Ze.find(n=>n.k===K.key)?.h||[]).map(n=>({...n,p:K.pieces[n.p]}));gt.act=(n=0)=>gt.acts?.[n]?.go();function sx(){let n=Wt.seen[K.key]||={rooms:[],c:""};Zs=new Set(n.c?n.c.split(","):[]),Array.isArray(n.rooms)||(n.rooms=[])}var Jc=()=>K.J.sky?16:8;function rx(){let n=K.at(N.p,N.x,N.z);if(!n)return;let t=K.pieces.indexOf(N.p),e=!1,i=(d,o)=>{let l=`${t}.${Math.floor((d-N.p.x)/Jc())}.${Math.floor((o-N.p.z)/Jc())}`;Zs.has(l)||(Zs.add(l),e=!0)},s=gn.filter(d=>d.t===3&&!d.open&&Math.hypot(d.x-N.x,d.z-N.z)<52),r=(d,o)=>s.some(l=>{let p=Math.cos(l.r),x=Math.sin(l.r),g=(d-l.x)*p-(o-l.z)*x,m=(d-l.x)*x+(o-l.z)*p,y=(N.x-l.x)*x+(N.z-l.z)*p;return Math.abs(g)<l.w/2+2&&(Math.abs(m)<2||m*y<0&&Math.abs(m)<6)});i(N.x,N.z);let a=K.J.sky,c=a?40:24,h=a?140:44,u=a?8:4;for(let d=0;d<c;d++){let o=d/c*6.283;for(let l=4;l<h;l+=u){let p=N.x+Math.cos(o)*l,x=N.z+Math.sin(o)*l;if(!K.at(N.p,p,x,eh)||r(p,x))break;i(p,x)}}for(let d of K.J.links)if(Math.hypot(d.p[0]-N.x,d.p[2]-N.z)<14&&Math.abs(d.p[1]-N.y)<25){let o=Wt.seen[K.key].stairs||=[],l=Wf(d).join(" ");o.some(p=>p.n===l&&p.p[0]===d.p[0])||(o.push({n:l,p:d.p}),gt.dirty=!0)}e&&(Wt.seen[K.key].c=[...Zs].join(","),gt.dirty=!0);let f=n.reg[3]?-1:n.room;f!==mn&&!(f<0&&mn>=0&&Math.hypot(K.rooms[mn].cx-N.x,K.rooms[mn].cz-N.z)<14)&&(mn=f,f>=0?rh(f):Jt.leave())}var sh=n=>{let t=n.t||"Unnamed room";return Wt.gm?t:/secret|hidden|conceal|trap|false|fake|illus|ambush|disguis|decoy|lair|nest|den\b|treasur|wight|wraith|ghoul|ghost|zombie|undead|demon|dragon|wyrm|troll|goblin|ogre|giant|golem|spider|beast|monster|guard/i.test(t)?/cave|tunnel|cavern/i.test(t)?"Unmarked cave":"Unmarked chamber":t.replace(/\s*\(.*$|[,;:]? (with|leading|leads|containing|guarded)\b.*$|:.*$/i,"").trim()||"Unmarked chamber"};gt.title=sh;var ax=n=>({...n,t:sh(n)});function rh(n){let t=K.rooms[n],e=Wt.seen[K.key],i=!e.rooms.includes(t.id);i&&(e.rooms.push(t.id),gt.dirty=!0),Jt.banner(sh(t),`${Ze.find(s=>s.k===K.key).n}, ${zf().toLowerCase()}`,i),Jt.card(ax(t),jc[t.id]||$f(n),Wt.gm?Js[t.id]:null,i,!1,!0),Jt.count(e.rooms.length,K.rooms.length)}var Df={bench:"benches",torch:"torches",bookcase:"bookcases",niche:"niches",shelf:"shelves",trash:"litter",reeds:"reeds",rubble:"rubble",bones:"bones",corpse:"corpses",coins:"coins",straw:"straw",lichen:"lichen",coral:"coral",manacles:"manacles",dais:"daises",sarcophagus:"sarcophagi",web:"webs"},ox=new Set(["trash","rubble","bones","coins","straw","lichen","coral","manacles","reeds"]),lx=n=>`${n.a>9e3?"A wide stretch":n.a>2500?"A stretch":"A small patch"} of open ground in the ruined city.`,cx={set:"Set",thoth:"Thoth",heqet:"Heqet",geom:"patterns",magic:"magical signs",woman:"women",sea:"the sea",sun:"the sun",moon:"the moon",feast:"a feast",hand:"hands",ibis:"ibises",croc:"crocodiles",building:"buildings"},Uf={paint:"Wall paintings",mosaic:"Mosaics",relief:"Carved reliefs",graffiti:"Graffiti"},Nf=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;function $f(n){if(!K._in){K._in=K.rooms.map(()=>new Map);for(let h of K.J.props)for(let u of K.pieces){let f=K.at(u,h.x,h.z);if(f&&Math.abs(f.h-h.y)<2){if(f.room>=0){let d=K._in[f.room];d.set(h.t,(d.get(h.t)||0)+1)}break}}}let t=K.rooms[n],e=[],i=t.a>3500?"huge ":t.a>1400?"large ":t.a<220?"small ":"";if(t.o&&e.push(lx(t)),!t.st&&!t.o)return"";let s=t.st==="cave"?`${i}cave`:`${i}${{pebbled:"pebble-walled",fused:"smooth white",dark:"dark stone",carved:"carved"}[t.st]||"stone"} chamber`;t.o||e.push(`${/^[aeiou]/i.test(s)?"An":"A"} ${s}, about ${Math.round(t.h)} feet high.`);let r=[...K._in[n]].map(([h,u])=>ox.has(h)?Df[h]:u===1?`${/^[aeiou]/.test(h)?"an":"a"} ${h}`:`${u>6?"many":["","","two","three","four","five","six"][u]} ${Df[h]||h+"s"}`);r.length&&e.push(`It holds ${Nf(r.slice(0,8))}.`);let a=new Map;for(let h of K.J.murals)if(h.room===n){let u=a.get(h.k)||a.set(h.k,new Set).get(h.k);h.m.forEach(f=>u.add(cx[f]||`${f}s`))}for(let[h,u]of a)e.push(u.size?`${Uf[h]} show ${Nf([...u].slice(0,5))}.`:`${Uf[h]} ${h==="graffiti"?"covers":"cover"} the walls.`);let c=[...new Set(K.J.npcs.filter(h=>h[7]===n&&h[6]).map(h=>h[6]))];return c.length&&Wt.gm&&e.push(`Here: ${c.slice(0,5).join("; ")}.`),e.join(" ")}function hx(n){if(sl[n])return sl[n];let t=K.pieces[n],e=Math.round(1/t.cell),i=Math.floor(t.w/e),s=Math.floor(t.h/e),r=[92,134,150],a=document.createElement("canvas");a.width=i,a.height=s;let c=a.getContext("2d"),h=c.createImageData(i,s),u=h.data;for(let f=0;f<s;f++)for(let d=0;d<i;d++){let o=(f*t.w+d)*e,l=t.reg[o];if(!l){if(t.fl[o]&1){let _=(f*i+d)*4;u[_]=r[0],u[_+1]=r[1],u[_+2]=r[2],u[_+3]=255}continue}let p=K.regs[l-1],x=t.fl[o],g=(f*i+d)*4,m=!(t.reg[o-1]&&t.reg[o+e]&&t.reg[o-t.w]&&t.reg[o+e*t.w]),y=m?[52,38,26]:x&1?[84,122,134]:x&4?[160,128,84]:K.J.sky&&p[4]?[170,178,128]:p[5]===1?[176,156,128]:p[3]?[196,180,148]:[222,207,172];u[g]=y[0],u[g+1]=y[1],u[g+2]=y[2],u[g+3]=255}return c.putImageData(h,0,0),sl[n]=a}function Zf(n,t){let e=K.pieces.indexOf(N.p),i=N.p,s=n.getContext("2d"),r=n.width,a=n.height,c=(t?gt.mapZoom||3:2.2*(r/240))*(K.J.sky?.4:1),h=Jc();s.setTransform(1,0,0,1,0,0),s.globalCompositeOperation="source-over",s.clearRect(0,0,r,a);let u=(t&&gt.mapAt?gt.mapAt[0]:N.x)-i.x,f=(t&&gt.mapAt?gt.mapAt[1]:N.z)-i.z;if(s.setTransform(c,0,0,c,r/2-u*c,a/2-f*c),!(Wt.gm&&Wt.fullmap)){s.beginPath();let p=u-r/c/2-h,x=u+r/c/2+h,g=f-a/c/2-h,m=f+a/c/2+h;for(let y=Math.floor(g/h);y*h<m;y++)for(let _=Math.floor(p/h);_*h<x;_++)Zs.has(`${e}.${_}.${y}`)&&s.rect(_*h-.1,y*h-.1,h+.2,h+.2);s.fillStyle="#000",s.fill(),s.globalCompositeOperation="source-in"}s.imageSmoothingEnabled=c<2,s.drawImage(hx(e),0,0),s.globalCompositeOperation="source-over";let o=new Set(Wt.seen[K.key].rooms);if(t){s.setTransform(1,0,0,1,0,0),s.textAlign="center",s.font=`600 ${Math.max(11,Math.min(20,c*4.4))}px Georgia,serif`;for(let p of K.rooms){if(K.pieces[p.p]!==i||!(Wt.gm&&Wt.fullmap||o.has(p.id)))continue;let x=r/2+((p.cx??p.x)-i.x-u)*c,g=a/2+((p.cz??p.z)-i.z-f)*c;if(x<0||g<0||x>r||g>a)continue;s.lineWidth=3,s.strokeStyle="rgba(240,228,196,.9)";let m=p.id.replace(/^.*-/,"");s.strokeText(m,x,g),s.fillStyle="#5a1f16",s.fillText(m,x,g)}for(let p of K.J.links){let x=r/2+(p.p[0]-i.x-u)*c,g=a/2+(p.p[2]-i.z-f)*c;!(Wt.gm&&Wt.fullmap)&&!Zs.has(`${e}.${Math.floor((p.p[0]-i.x)/h)}.${Math.floor((p.p[2]-i.z)/h)}`)||(s.fillStyle="#b8641e",s.beginPath(),s.arc(x,g,5,0,7),s.fill())}}if(t&&Wt.gm){s.setTransform(1,0,0,1,0,0),s.font="700 14px Georgia,serif",s.textAlign="center";for(let p of gn)if(p.t===3){let x=r/2+(p.x-i.x-u)*c,g=a/2+(p.z-i.z-f)*c;s.fillStyle="#7a1fa0",s.beginPath(),s.arc(x,g,8,0,7),s.fill(),s.fillStyle="#fff",s.fillText("S",x,g+5)}}s.setTransform(1,0,0,1,r/2+(N.x-i.x-u)*c,a/2+(N.z-i.z-f)*c),s.rotate(-N.yaw);let l=t?1.5:r/240;s.scale(l,l),s.fillStyle="#c8321e",s.strokeStyle="#fff4d8",s.lineWidth=1.5,s.beginPath(),s.moveTo(0,-8),s.lineTo(6,7),s.lineTo(0,3.5),s.lineTo(-6,7),s.closePath(),s.fill(),s.stroke()}var Qe=null,ux=[];async function Ri(n){Wt.gm||(n="walk"),n!=="walk"&&Gf(),Kt=n;let t=n!=="walk";document.body.dataset.mode=n,document.pointerLockElement&&document.exitPointerLock(),K&&(K.group.visible=n!=="all",K.ceil.visible=n==="walk"),oi&&(oi.visible=n==="walk");let e=!t&&K?.J.sky;if(_e.fog.density=t?0:e?.0017:.011,_e.fog.color.copy(e?Af:rl),_e.background.copy(e?Af:rl),Wr.visible=!t,qs.forEach(i=>{i.visible=!t}),al.intensity=t?3:e?2.7:0,qr.intensity=t?4.6:1.05*Wt.bright,Ge.far=t?9e3:e?2600:420,Ge.near=t?2:e?.5:.25,Ge.fov=t?45:72,Ge.updateProjectionMatrix(),Gn[0]=1e9,n==="god"){It.x=N.x,It.y=N.y,It.z=N.z,It.d=Math.min(It.d,420);for(let i of ol)th(i)}if(n==="all"){Ys.begin(),Ys.end(),$s.begin(),$s.end();for(let r of gn)r.obj&&(_e.remove(r.obj),r.obj=null);Qe||await fx();let i=new sn().setFromObject(Qe),s=i.getCenter(new U);It.x=s.x,It.y=s.y,It.z=s.z,It.d=i.getSize(Vn).length()*(innerWidth<innerHeight?1.15:.75),It.po=1.05}else Qe&&(Qe.visible=!1);n==="all"&&Qe&&(Qe.visible=!0),n==="all"&&(al.intensity=1.6,qr.intensity=1.5),Jt.mode(n),ah(0)}async function fx(){let n=await(await fetch("data/overview.bin")).arrayBuffer(),t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let e=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e)));Qe=new De,ux=[],i.forEach((s,r)=>{let a=new Re;a.setAttribute("position",new Ee(new Int16Array(n,4+e+s.v[0],s.v[1]),3)),a.setIndex(new Ee(new Uint32Array(n,4+e+s.i[0],s.i[1]),1)),a.computeBoundingSphere();let c=new ue(a,new Mn({color:new Ut().setHSL(r*.137%1,.38,.58),flatShading:!0,side:He}));c.userData.key=s.k,c.userData.c=s.c,Qe.add(c)}),_e.add(Qe)}var Gr=new Lr;function Jf(n,t){Gr.setFromCamera(new zt(n/innerWidth*2-1,1-t/innerHeight*2),Ge);let e=Gr.ray.origin,i=Gr.ray.direction;if(Kt==="all"){let r=Gr.intersectObjects(Qe.children)[0];if(r){let a=r.object.userData.key;Jt.pickLevel(Ze.find(c=>c.k===a),()=>{Kt="god",a===K.key?Ri("god"):ts(a)})}return}let s=null;for(let r of K.pieces)for(let a=0,c=1;a<3e3;a+=2){let h=e.x+i.x*a,u=e.y+i.y*a,f=e.z+i.z*a,d=K.at(r,h,f);if(d){if(u<=d.h+.2&&c>0){(!s||a<s.t)&&(s={t:a,x:h,y:d.h,z:f,room:d.room,p:r});break}c=u-d.h}if(u<-3500)break}if(!s)return Jt.card(null);if(gt.pick=s,s.room>=0){let r=K.rooms[s.room];Jt.card(r,jc[r.id]||$f(s.room),Wt.gm?Js[r.id]:null,!1,!0)}else Jt.card({id:"",t:"Passage"},"",null,!1,!0)}gt.walkHere=()=>{let n=gt.pick;if(n){let t=K.settle(n.x,n.y,n.z,14);t&&($r(t),Ri("walk"))}};gt.goRoom=async(n,t)=>{let e=()=>{let i=K.rooms.find(r=>r.id===t);if(!i)return;let s=K.settle(i.cx??i.x,i.y,i.cz??i.z,25);s&&$r(s),mn=-2,Kt!=="walk"&&(Kt="god",Ri("god"),It.d=150)};if(K.key!==n){let i=Ze.find(s=>s.k===n).r.find(s=>s[0]===t);await ts(n,i&&[i[2],i[3],i[4]])}e()};var dx=at("labels"),il=[];function px(){let n=[];if(Kt==="god"&&K){for(let r of K.rooms)n.push([r.cx??r.x,r.y+9,r.cz??r.z,r.id.replace(/^.*-/,""),"r",r.t]);if(gt.showMobs!==!1){for(let r of K.J.npcs)r[6]&&n.push([r[0],r[1]+9*r[5],r[2],r[6],"n"]);for(let r of js.groups)n.push([r.x,r.y+11,r.z,r.name,"w"])}}else if(Kt==="all"&&Qe)for(let r of Qe.children)n.push([...r.userData.c,ih(Ze.find(a=>a.k===r.userData.key)),"l"]);let t=0,e=[],i=innerWidth,s=innerHeight;for(let r of["l","w","r","n"])for(let a of n){if(a[4]!==r||t>=(ai?70:130)||(Vn.set(a[0],a[1],a[2]),Kt==="god"&&Vn.distanceTo(Ge.position)>(r==="n"?230:900))||(Vn.project(Ge),Vn.z>1||Math.abs(Vn.x)>1||Math.abs(Vn.y)>1))continue;let c=(Vn.x+1)/2*i,h=(1-Vn.y)/2*s,u=r==="r"&&It.d<190,f=u&&a[5]?`${a[3]} ${a[5]}`:a[3],d=Math.min(190,f.length*(r==="l"?7.6:6.6))/2+3;if(h<96||e.some(l=>Math.abs(l[0]-c)<l[2]+d&&Math.abs(l[1]-h)<15))continue;e.push([c,h,d]);let o=il[t];o||(o=document.createElement("span"),dx.append(o),il.push(o)),t++,o._t!==f&&(o.textContent=o._t=f),o.className=a[4],o.style.transform=`translate(${c.toFixed(1)}px,${h.toFixed(1)}px) translate(-50%,-50%)`,o.hidden=!1}for(let r=t;r<il.length;r++)il[r].hidden=!0}var si=0,Xc=0;function ah(n,t){if(!K)return;ri.info.reset(),si+=n;let e=innerWidth,i=innerHeight;if((on._w!==e||on._h!==i)&&(on._w=e,on._h=i,ri.setSize(e,i,!1),Ge.aspect=e/i,Ge.updateProjectionMatrix()),js.step(n,N.x,N.z),Kt==="walk"){Math.hypot(N.x-Gn[0],N.z-Gn[1])>14&&(Gn=[N.x,N.z],If(N.x,N.z,Cf()),nh=tx(K.J.props,40).filter(a=>Yr[a.t])),ex(n),X1(N.x,N.z,n?1:99),Pf(n,N.x,N.z,150),Lf(si,N.x,N.z,Cf()*.8),G1(n||1,si);let s=gt.moving?Math.sin(si*9)*.07:0;Ge.position.set(N.x,N.eye+s-N.dip,N.z),Ge.rotation.set(N.pitch,N.yaw,0),Wr.position.set(N.x+Math.cos(N.yaw)*1.1*Wc.side-Math.sin(N.yaw)*.6,N.eye-.2,N.z-Math.sin(N.yaw)*1.1*Wc.side-Math.cos(N.yaw)*.6),Wr.intensity=112*Wt.bright*(.96+.04*Math.sin(si*11)*Math.sin(si*4.1)),qr.intensity=(K.J.sky?2.1:1.05)*Wt.bright,K.J.sky&&(Wr.intensity=0);let r=mn>=0&&K.rooms[mn];r&&(r.lit||r.glow)&&(qr.intensity*=2.1),oi.material.size=3+Math.sin(si*13)*.3,Xc+=n,(Xc>.2||!n)&&(Xc=0,$1(),rx(),nx(),Zf(at("mini"),!1))}else mx(),Kt==="god"&&((Gn[0]===1e9||Math.hypot(It.x-Gn[0],It.z-Gn[1])>60)&&(Gn=[It.x,It.z],If(It.x,It.z,ai?260:500)),Lf(si,It.x,It.z,ai?260:500),Pf(n,It.x,It.z,ai?200:400));t||(ri.render(_e,Ge),Kt==="walk"&&!K.J.sky&&Wc.draw(ri,Ge.aspect,n,si,N,gt.moving,Wt.bright),Kt!=="walk"&&px())}function mx(){It.po=Math.min(1.5,Math.max(.08,It.po)),It.d=Math.min(8e3,Math.max(25,It.d));let n=Math.sin(It.po);Ge.position.set(It.x+Math.sin(It.az)*n*It.d,It.y+Math.cos(It.po)*It.d,It.z+Math.cos(It.az)*n*It.d),Ge.lookAt(It.x,It.y,It.z)}gt.render=ah;gt.openLevel=ts;gt.setMode=Ri;gt.drawMap=Zf;gt.loadGM=Qc;gt.setGM=async n=>{Wt.gm=n,Ks(),document.body.dataset.role=n?"gm":"player";for(let t of gn)t.obj&&(_e.remove(t.obj),t.obj=null);!n&&Kt!=="walk"&&Ri("walk"),n&&await Qc(),mn>=0&&Kt==="walk"&&rh(mn)};gt.travel=async(n,t)=>{n!==K.key?await ts(n,t):ll(t),Kt!=="walk"&&(Kt="god",Ri("god"))};gt.enter=()=>{mn>=0&&Kt==="walk"&&rh(mn)};gt.save=Ks;gt.jump=ll;gt.tap=Jf;gt.can=$c;gt.scene=_e;gt.renderer=ri;gt.THREE={Scene:yi,PerspectiveCamera:Le,Color:Ut,Vector3:U,Mesh:ue,BoxGeometry:In,MeshLambertMaterial:Mn,HemisphereLight:Ei,DirectionalLight:Ls,WebGLRenderTarget:vn};gt.being=zc;gt.prop=kc;gt.things=ul;gt.cam=Ge;gt.ray=Gr;gt.counts=()=>({info:ri.info.render,doors:gn.length});var Ff=0;gt.run=!0;function Kf(n){let t=Math.min(.05,(n-Ff)/1e3||0);Ff=n,gt.run&&!Xr&&!document.hidden&&ah(t),requestAnimationFrame(Kf)}setInterval(()=>{gt.dirty&&(gt.dirty=!1,Wt.pos=[N.x,N.y,N.z],Ks())},4e3);addEventListener("pagehide",()=>{Wt.pos=[N.x,N.y,N.z],Ks()});var Qi=new Map,Kc=at("stick"),jf=at("nub"),oh=0,ji=null,gx=(n,t)=>{let e=It.d*.0011,i=Math.cos(It.az),s=Math.sin(It.az);It.x-=(n*i+t*s)*e,It.z-=(-n*s+t*i)*e};on.addEventListener("pointerdown",n=>{on.setPointerCapture?.(n.pointerId);let t={x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,b:n.button,move:Kt==="walk"&&n.pointerType==="touch"&&n.clientX<innerWidth*.45,type:n.pointerType};t.move&&[...Qi.values()].some(e=>e.move)&&(t.move=!1),Qi.set(n.pointerId,t),oh=Qi.size>1?99:0,ji=null,t.move&&(Kc.hidden=!1,Kc.style.transform=`translate(${n.clientX}px,${n.clientY}px)`,jf.style.transform=""),Jt.closeMenus(),Kt==="walk"&&n.pointerType==="mouse"&&gt.lock!==!1&&on.requestPointerLock?.()?.catch?.(()=>{gt.lock=!1})});on.addEventListener("pointermove",n=>{if(document.pointerLockElement===on){N.yaw-=n.movementX*.0024,N.pitch=Math.max(-1.4,Math.min(1.4,N.pitch-n.movementY*.0024));return}let t=Qi.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,oh+=Math.abs(e)+Math.abs(i),Kt==="walk"){if(t.move){let r=t.x-t.sx,a=t.y-t.sy,c=Math.hypot(r,a),h=52;c>h&&(r*=h/c,a*=h/c),jf.style.transform=`translate(${r}px,${a}px)`;let u=c<7?0:1;Ce.s=r/h*u,Ce.f=-a/h*u,Ce.touch=!0}else{let r=t.type==="touch"?.0062:.004;N.yaw+=e*r,N.pitch=Math.max(-1.4,Math.min(1.4,N.pitch+i*r))}return}let s=[...Qi.values()];if(s.length===2){let[r,a]=s,c=Math.hypot(r.x-a.x,r.y-a.y),h=Math.atan2(r.y-a.y,r.x-a.x),u=(r.y+a.y)/2;if(ji){It.d*=ji.d/Math.max(20,c);let f=h-ji.an;f=Math.atan2(Math.sin(f),Math.cos(f)),It.az+=f,It.po-=(u-ji.my)*.005}ji={d:c,an:h,my:u}}else t.b===2||n.shiftKey?(It.az-=e*.006,It.po-=i*.005):gx(e,i)});var Qf=n=>{let t=Qi.get(n.pointerId);Qi.delete(n.pointerId),ji=null,t&&(t.move&&(Kc.hidden=!0,Ce.f=Ce.s=0),oh<9&&Kt!=="walk"&&n.type==="pointerup"&&Jf(n.clientX,n.clientY))};on.addEventListener("pointerup",Qf);on.addEventListener("pointercancel",Qf);on.addEventListener("contextmenu",n=>n.preventDefault());on.addEventListener("wheel",n=>{n.preventDefault(),Kt!=="walk"&&(It.d*=Math.exp(n.deltaY*.0012))},{passive:!1});var cl={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"q",ArrowRight:"e",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q"};addEventListener("keydown",n=>{n.target.matches?.("input,select,textarea")||(cl[n.code]&&(Ce.keys.add(cl[n.code]),Kt==="walk"&&n.preventDefault()),Ce.run=n.shiftKey,n.code==="Space"&&Kt==="walk"&&n.target===document.body&&(n.preventDefault(),gt.leap()),!n.repeat&&(/^Digit[1-4]$/.test(n.code)&&gt.act(+n.code[5]-1),(n.code==="KeyE"||n.code==="Enter"&&n.target===document.body)&&gt.act(),n.code==="KeyG"&&Ri(Kt==="walk"?"god":"walk"),n.code==="KeyM"&&Jt.map(),n.code==="Escape"&&Jt.closeMenus()))});addEventListener("keyup",n=>{cl[n.code]&&Ce.keys.delete(cl[n.code]),Ce.run=n.shiftKey});addEventListener("blur",()=>Ce.keys.clear());(async()=>{try{Ze=gt.index=await(await fetch("data/index.json")).json()}catch{Jt.fail("The dungeon data did not load. If you opened this file directly, serve the folder from a web server instead.");return}document.body.dataset.role=Wt.gm?"gm":"player",Jt.init(gt);let n=decodeURIComponent(location.hash.slice(1)),t=n&&Ze.flatMap(e=>e.r.map(i=>[e.k,i])).find(([,e])=>e[0]===n);t?await ts(t[0],[t[1][2],t[1][3],t[1][4]]):await ts(Ze.some(e=>e.k===Wt.level)?Wt.level:"AV",Wt.pos),gt.ready=!0,requestAnimationFrame(Kf)})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
