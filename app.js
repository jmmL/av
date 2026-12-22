var Zh=0,nc=1,Jh=2;var ic=1,Kh=2,Vn=3,ni=0,tn=1,He=2,ri=0,Vi=1,oi=2,sc=3,rc=4,jh=5,vi=100,Qh=101,tu=102,eu=103,nu=104,iu=200,su=201,ru=202,ou=203,Io=204,Po=205,au=206,lu=207,cu=208,hu=209,uu=210,fu=211,du=212,pu=213,mu=214,na=0,ia=1,sa=2,Gi=3,ra=4,oa=5,aa=6,la=7,ca=0,gu=1,xu=2,ai=0,_u=1,yu=2,vu=3,ha=4,bu=5,Mu=6,Su=7;var oc=300,Ji=301,Ki=302,ua=303,fa=304,kr=306,bi=1e3,_i=1001,Lo=1002,rn=1003,Eu=1004;var Hr=1005;var Ye=1006,da=1007;var Gn=1008;var xn=1009,ac=1010,lc=1011,zs=1012,pa=1013,Ci=1014,Dn=1015,li=1016,ma=1017,ga=1018,ks=1020,cc=35902,hc=35899,uc=1021,fc=1022,en=1023,Rs=1026,Hs=1027,xa=1028,_a=1029,dc=1030,ya=1031;var va=1033,Vr=33776,Gr=33777,Wr=33778,Xr=33779,ba=35840,Ma=35841,Sa=35842,Ea=35843,wa=36196,Ta=37492,Aa=37496,Ra=37808,Ca=37809,Ia=37810,Pa=37811,La=37812,Da=37813,Ua=37814,Na=37815,Fa=37816,Oa=37817,Ba=37818,za=37819,ka=37820,Ha=37821,Va=36492,Ga=36494,Wa=36495,Xa=36283,qa=36284,Ya=36285,$a=36286;var gr=2300,Do=2301,Ro=2302,Yl=2400,$l=2401,Zl=2402;var wu=3200,Tu=3201;var Za=0,Au=1,ci="",Pe="srgb",Wi="srgb-linear",xr="linear",le="srgb";var Hi=7680;var Jl=519,Ru=512,Cu=513,Iu=514,pc=515,Pu=516,Lu=517,Du=518,Uu=519,Uo=35044;var mc="300 es",Rn=2e3,_r=2001;var ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,No=180/Math.PI;function yi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function Kt(n,t,e){return Math.max(t,Math.min(e,n))}function yd(n,t){return(n%t+t)%t}function Ml(n,t,e){return(1-e)*n+e*t}function zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ft=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,c){let h=i[s+0],u=i[s+1],f=i[s+2],p=i[s+3],a=r[o+0],l=r[o+1],d=r[o+2],x=r[o+3];if(c===0){t[e+0]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p;return}if(c===1){t[e+0]=a,t[e+1]=l,t[e+2]=d,t[e+3]=x;return}if(p!==x||h!==a||u!==l||f!==d){let g=1-c,m=h*a+u*l+f*d+p*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let A=Math.sqrt(_),S=Math.atan2(A,m*y);g=Math.sin(g*S)/A,c=Math.sin(c*S)/A}let b=c*y;if(h=h*g+a*b,u=u*g+l*b,f=f*g+d*b,p=p*g+x*b,g===1-c){let A=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=A,u*=A,f*=A,p*=A}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let c=i[s],h=i[s+1],u=i[s+2],f=i[s+3],p=r[o],a=r[o+1],l=r[o+2],d=r[o+3];return t[e]=c*d+f*p+h*l-u*a,t[e+1]=h*d+f*a+u*p-c*l,t[e+2]=u*d+f*l+c*a-h*p,t[e+3]=f*d-c*p-h*a-u*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,h=Math.sin,u=c(i/2),f=c(s/2),p=c(r/2),a=h(i/2),l=h(s/2),d=h(r/2);switch(o){case"XYZ":this._x=a*f*p+u*l*d,this._y=u*l*p-a*f*d,this._z=u*f*d+a*l*p,this._w=u*f*p-a*l*d;break;case"YXZ":this._x=a*f*p+u*l*d,this._y=u*l*p-a*f*d,this._z=u*f*d-a*l*p,this._w=u*f*p+a*l*d;break;case"ZXY":this._x=a*f*p-u*l*d,this._y=u*l*p+a*f*d,this._z=u*f*d+a*l*p,this._w=u*f*p-a*l*d;break;case"ZYX":this._x=a*f*p-u*l*d,this._y=u*l*p+a*f*d,this._z=u*f*d-a*l*p,this._w=u*f*p+a*l*d;break;case"YZX":this._x=a*f*p+u*l*d,this._y=u*l*p+a*f*d,this._z=u*f*d-a*l*p,this._w=u*f*p-a*l*d;break;case"XZY":this._x=a*f*p-u*l*d,this._y=u*l*p-a*f*d,this._z=u*f*d+a*l*p,this._w=u*f*p+a*l*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],c=e[5],h=e[9],u=e[2],f=e[6],p=e[10],a=i+c+p;if(a>0){let l=.5/Math.sqrt(a+1);this._w=.25/l,this._x=(f-h)*l,this._y=(r-u)*l,this._z=(o-s)*l}else if(i>c&&i>p){let l=2*Math.sqrt(1+i-c-p);this._w=(f-h)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+u)/l}else if(c>p){let l=2*Math.sqrt(1+c-i-p);this._w=(r-u)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(h+f)/l}else{let l=2*Math.sqrt(1+p-i-c);this._w=(o-s)/l,this._x=(r+u)/l,this._y=(h+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,c=e._x,h=e._y,u=e._z,f=e._w;return this._x=i*f+o*c+s*u-r*h,this._y=s*f+o*h+r*c-i*u,this._z=r*f+o*u+i*h-s*c,this._w=o*f-i*c-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,c=o*t._w+i*t._x+s*t._y+r*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let h=1-c*c;if(h<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*i+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let u=Math.sqrt(h),f=Math.atan2(u,c),p=Math.sin((1-e)*f)/u,a=Math.sin(e*f)/u;return this._w=o*p+this._w*a,this._x=i*p+this._x*a,this._y=s*p+this._y*a,this._z=r*p+this._z*a,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,c=t.z,h=t.w,u=2*(o*s-c*i),f=2*(c*e-r*s),p=2*(r*i-o*e);return this.x=e+h*u+o*p-c*f,this.y=i+h*f+c*u-r*p,this.z=s+h*p+r*f-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,c=e.y,h=e.z;return this.x=s*h-r*c,this.y=r*o-i*h,this.z=i*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new U,bh=new on,Gt=class n{constructor(t,e,i,s,r,o,c,h,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,c,h,u)}set(t,e,i,s,r,o,c,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=c,f[3]=e,f[4]=r,f[5]=h,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],c=i[3],h=i[6],u=i[1],f=i[4],p=i[7],a=i[2],l=i[5],d=i[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],b=s[7],A=s[2],S=s[5],E=s[8];return r[0]=o*x+c*y+h*A,r[3]=o*g+c*_+h*S,r[6]=o*m+c*b+h*E,r[1]=u*x+f*y+p*A,r[4]=u*g+f*_+p*S,r[7]=u*m+f*b+p*E,r[2]=a*x+l*y+d*A,r[5]=a*g+l*_+d*S,r[8]=a*m+l*b+d*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],h=t[6],u=t[7],f=t[8];return e*o*f-e*c*u-i*r*f+i*c*h+s*r*u-s*o*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],h=t[6],u=t[7],f=t[8],p=f*o-c*u,a=c*h-f*r,l=u*r-o*h,d=e*p+i*a+s*l;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=p*x,t[1]=(s*u-f*i)*x,t[2]=(c*i-s*o)*x,t[3]=a*x,t[4]=(f*e-s*h)*x,t[5]=(s*r-c*e)*x,t[6]=l*x,t[7]=(i*h-u*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,c){let h=Math.cos(r),u=Math.sin(r);return this.set(i*h,i*u,-i*(h*o+u*c)+o+t,-s*u,s*h,-s*(-u*o+h*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(El.makeScale(t,e)),this}rotate(t){return this.premultiply(El.makeRotation(-t)),this}translate(t,e){return this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},El=new Gt;function gc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Cs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nu(){let n=Cs("canvas");return n.style.display="block",n}var Mh={};function Is(n){n in Mh||(Mh[n]=!0,console.warn(n))}function Fu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Sh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){let n={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wi]:{primaries:t,whitePoint:i,transfer:xr,toXYZ:Sh,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:i,transfer:le,toXYZ:Sh,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),n}var ne=vd();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cs,Fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cs===void 0&&(cs=Cs("canvas")),cs.width=t.width,cs.height=t.height;let s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ei(e[i]/255)*255):e[i]=ei(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bd=0,Ps=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Md=0,Tl=new U,$e=class n extends ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_i,s=_i,r=Ye,o=Gn,c=en,h=xn,u=n.DEFAULT_ANISOTROPY,f=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=yi(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=oc;$e.DEFAULT_ANISOTROPY=1;var oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,u=h[0],f=h[4],p=h[8],a=h[1],l=h[5],d=h[9],x=h[2],g=h[6],m=h[10];if(Math.abs(f-a)<.01&&Math.abs(p-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(f+a)<.1&&Math.abs(p+x)<.1&&Math.abs(d+g)<.1&&Math.abs(u+l+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(u+1)/2,b=(l+1)/2,A=(m+1)/2,S=(f+a)/4,E=(p+x)/4,T=(d+g)/4;return _>b&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=E/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=T/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(p-x)*(p-x)+(a-f)*(a-f));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(p-x)/y,this.z=(a-f)/y,this.w=Math.acos((u+l+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends ii{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new $e(s);this.textures=[];let o=i.count;for(let c=0;c<o;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Oo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yr=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),io.copy(i.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),so.subVectors(this.max,or),hs.subVectors(t.a,or),us.subVectors(t.b,or),fs.subVectors(t.c,or),fi.subVectors(us,hs),di.subVectors(fs,us),Oi.subVectors(hs,fs);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Oi.z,Oi.y,fi.z,0,-fi.x,di.z,0,-di.x,Oi.z,0,-Oi.x,-fi.y,fi.x,0,-di.y,di.x,0,-Oi.y,Oi.x,0];return!Al(e,hs,us,fs,so)||(e=[1,0,0,0,1,0,0,0,1],!Al(e,hs,us,fs,so))?!1:(ro.crossVectors(fi,di),e=[ro.x,ro.y,ro.z],Al(e,hs,us,fs,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new U,new U,new U,new U,new U,new U,new U,new U],wn=new U,io=new an,hs=new U,us=new U,fs=new U,fi=new U,di=new U,Oi=new U,or=new U,so=new U,ro=new U,Bi=new U;function Al(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bi.fromArray(n,r);let c=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),h=t.dot(Bi),u=e.dot(Bi),f=i.dot(Bi);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>c)return!1}return!0}var Sd=new an,ar=new U,Rl=new U,Cn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Rl)),this.expandByPoint(ar.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zn=new U,Cl=new U,oo=new U,pi=new U,Il=new U,ao=new U,Pl=new U,Ls=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Cl.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Cl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),c=pi.dot(this.direction),h=-pi.dot(oo),u=pi.lengthSq(),f=Math.abs(1-o*o),p,a,l,d;if(f>0)if(p=o*h-c,a=o*c-h,d=r*f,p>=0)if(a>=-d)if(a<=d){let x=1/f;p*=x,a*=x,l=p*(p+o*a+2*c)+a*(o*p+a+2*h)+u}else a=r,p=Math.max(0,-(o*a+c)),l=-p*p+a*(a+2*h)+u;else a=-r,p=Math.max(0,-(o*a+c)),l=-p*p+a*(a+2*h)+u;else a<=-d?(p=Math.max(0,-(-o*r+c)),a=p>0?-r:Math.min(Math.max(-r,-h),r),l=-p*p+a*(a+2*h)+u):a<=d?(p=0,a=Math.min(Math.max(-r,-h),r),l=a*(a+2*h)+u):(p=Math.max(0,-(o*r+c)),a=p>0?r:Math.min(Math.max(-r,-h),r),l=-p*p+a*(a+2*h)+u);else a=o>0?-r:r,p=Math.max(0,-(o*a+c)),l=-p*p+a*(a+2*h)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Cl).addScaledVector(oo,a),l}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let i=Zn.dot(this.direction),s=Zn.dot(Zn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=i-o,h=i+o;return h<0?null:c<0?this.at(h,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,c,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,a=this.origin;return u>=0?(i=(t.min.x-a.x)*u,s=(t.max.x-a.x)*u):(i=(t.max.x-a.x)*u,s=(t.min.x-a.x)*u),f>=0?(r=(t.min.y-a.y)*f,o=(t.max.y-a.y)*f):(r=(t.max.y-a.y)*f,o=(t.min.y-a.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(c=(t.min.z-a.z)*p,h=(t.max.z-a.z)*p):(c=(t.max.z-a.z)*p,h=(t.min.z-a.z)*p),i>h||c>s)||((c>i||i!==i)&&(i=c),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,i,s,r){Il.subVectors(e,t),ao.subVectors(i,t),Pl.crossVectors(Il,ao);let o=this.direction.dot(Pl),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;pi.subVectors(this.origin,t);let h=c*this.direction.dot(ao.crossVectors(pi,ao));if(h<0)return null;let u=c*this.direction.dot(Il.cross(pi));if(u<0||h+u>o)return null;let f=-c*pi.dot(Pl);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class n{constructor(t,e,i,s,r,o,c,h,u,f,p,a,l,d,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,c,h,u,f,p,a,l,d,x,g)}set(t,e,i,s,r,o,c,h,u,f,p,a,l,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=c,m[13]=h,m[2]=u,m[6]=f,m[10]=p,m[14]=a,m[3]=l,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let a=o*f,l=o*p,d=c*f,x=c*p;e[0]=h*f,e[4]=-h*p,e[8]=u,e[1]=l+d*u,e[5]=a-x*u,e[9]=-c*h,e[2]=x-a*u,e[6]=d+l*u,e[10]=o*h}else if(t.order==="YXZ"){let a=h*f,l=h*p,d=u*f,x=u*p;e[0]=a+x*c,e[4]=d*c-l,e[8]=o*u,e[1]=o*p,e[5]=o*f,e[9]=-c,e[2]=l*c-d,e[6]=x+a*c,e[10]=o*h}else if(t.order==="ZXY"){let a=h*f,l=h*p,d=u*f,x=u*p;e[0]=a-x*c,e[4]=-o*p,e[8]=d+l*c,e[1]=l+d*c,e[5]=o*f,e[9]=x-a*c,e[2]=-o*u,e[6]=c,e[10]=o*h}else if(t.order==="ZYX"){let a=o*f,l=o*p,d=c*f,x=c*p;e[0]=h*f,e[4]=d*u-l,e[8]=a*u+x,e[1]=h*p,e[5]=x*u+a,e[9]=l*u-d,e[2]=-u,e[6]=c*h,e[10]=o*h}else if(t.order==="YZX"){let a=o*h,l=o*u,d=c*h,x=c*u;e[0]=h*f,e[4]=x-a*p,e[8]=d*p+l,e[1]=p,e[5]=o*f,e[9]=-c*f,e[2]=-u*f,e[6]=l*p+d,e[10]=a-x*p}else if(t.order==="XZY"){let a=o*h,l=o*u,d=c*h,x=c*u;e[0]=h*f,e[4]=-p,e[8]=u*f,e[1]=a*p+x,e[5]=o*f,e[9]=l*p-d,e[2]=d*p-l,e[6]=c*f,e[10]=x*p+a}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,wd)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),mi.crossVectors(i,dn),mi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),mi.crossVectors(i,dn)),mi.normalize(),lo.crossVectors(dn,mi),s[0]=mi.x,s[4]=lo.x,s[8]=dn.x,s[1]=mi.y,s[5]=lo.y,s[9]=dn.y,s[2]=mi.z,s[6]=lo.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],c=i[4],h=i[8],u=i[12],f=i[1],p=i[5],a=i[9],l=i[13],d=i[2],x=i[6],g=i[10],m=i[14],y=i[3],_=i[7],b=i[11],A=i[15],S=s[0],E=s[4],T=s[8],v=s[12],M=s[1],C=s[5],D=s[9],O=s[13],V=s[2],G=s[6],L=s[10],q=s[14],k=s[3],Y=s[7],j=s[11],yt=s[15];return r[0]=o*S+c*M+h*V+u*k,r[4]=o*E+c*C+h*G+u*Y,r[8]=o*T+c*D+h*L+u*j,r[12]=o*v+c*O+h*q+u*yt,r[1]=f*S+p*M+a*V+l*k,r[5]=f*E+p*C+a*G+l*Y,r[9]=f*T+p*D+a*L+l*j,r[13]=f*v+p*O+a*q+l*yt,r[2]=d*S+x*M+g*V+m*k,r[6]=d*E+x*C+g*G+m*Y,r[10]=d*T+x*D+g*L+m*j,r[14]=d*v+x*O+g*q+m*yt,r[3]=y*S+_*M+b*V+A*k,r[7]=y*E+_*C+b*G+A*Y,r[11]=y*T+_*D+b*L+A*j,r[15]=y*v+_*O+b*q+A*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],c=t[5],h=t[9],u=t[13],f=t[2],p=t[6],a=t[10],l=t[14],d=t[3],x=t[7],g=t[11],m=t[15];return d*(+r*h*p-s*u*p-r*c*a+i*u*a+s*c*l-i*h*l)+x*(+e*h*l-e*u*a+r*o*a-s*o*l+s*u*f-r*h*f)+g*(+e*u*p-e*c*l-r*o*p+i*o*l+r*c*f-i*u*f)+m*(-s*c*f-e*h*p+e*c*a+s*o*p-i*o*a+i*h*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],h=t[6],u=t[7],f=t[8],p=t[9],a=t[10],l=t[11],d=t[12],x=t[13],g=t[14],m=t[15],y=p*g*u-x*a*u+x*h*l-c*g*l-p*h*m+c*a*m,_=d*a*u-f*g*u-d*h*l+o*g*l+f*h*m-o*a*m,b=f*x*u-d*p*u+d*c*l-o*x*l-f*c*m+o*p*m,A=d*p*h-f*x*h-d*c*a+o*x*a+f*c*g-o*p*g,S=e*y+i*_+s*b+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=y*E,t[1]=(x*a*r-p*g*r-x*s*l+i*g*l+p*s*m-i*a*m)*E,t[2]=(c*g*r-x*h*r+x*s*u-i*g*u-c*s*m+i*h*m)*E,t[3]=(p*h*r-c*a*r-p*s*u+i*a*u+c*s*l-i*h*l)*E,t[4]=_*E,t[5]=(f*g*r-d*a*r+d*s*l-e*g*l-f*s*m+e*a*m)*E,t[6]=(d*h*r-o*g*r-d*s*u+e*g*u+o*s*m-e*h*m)*E,t[7]=(o*a*r-f*h*r+f*s*u-e*a*u-o*s*l+e*h*l)*E,t[8]=b*E,t[9]=(d*p*r-f*x*r-d*i*l+e*x*l+f*i*m-e*p*m)*E,t[10]=(o*x*r-d*c*r+d*i*u-e*x*u-o*i*m+e*c*m)*E,t[11]=(f*c*r-o*p*r-f*i*u+e*p*u+o*i*l-e*c*l)*E,t[12]=A*E,t[13]=(f*x*s-d*p*s+d*i*a-e*x*a-f*i*g+e*p*g)*E,t[14]=(d*c*s-o*x*s-d*i*h+e*x*h+o*i*g-e*c*g)*E,t[15]=(o*p*s-f*c*s+f*i*h-e*p*h-o*i*a+e*c*a)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,c=t.y,h=t.z,u=r*o,f=r*c;return this.set(u*o+i,u*c-s*h,u*h+s*c,0,u*c+s*h,f*c+i,f*h-s*o,0,u*h-s*c,f*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,c=e._z,h=e._w,u=r+r,f=o+o,p=c+c,a=r*u,l=r*f,d=r*p,x=o*f,g=o*p,m=c*p,y=h*u,_=h*f,b=h*p,A=i.x,S=i.y,E=i.z;return s[0]=(1-(x+m))*A,s[1]=(l+b)*A,s[2]=(d-_)*A,s[3]=0,s[4]=(l-b)*S,s[5]=(1-(a+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(d+_)*E,s[9]=(g-y)*E,s[10]=(1-(a+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),c=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let u=1/r,f=1/o,p=1/c;return Tn.elements[0]*=u,Tn.elements[1]*=u,Tn.elements[2]*=u,Tn.elements[4]*=f,Tn.elements[5]*=f,Tn.elements[6]*=f,Tn.elements[8]*=p,Tn.elements[9]*=p,Tn.elements[10]*=p,e.setFromRotationMatrix(Tn),i.x=r,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,o,c=Rn,h=!1){let u=this.elements,f=2*r/(e-t),p=2*r/(i-s),a=(e+t)/(e-t),l=(i+s)/(i-s),d,x;if(h)d=r/(o-r),x=o*r/(o-r);else if(c===Rn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(c===_r)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=f,u[4]=0,u[8]=a,u[12]=0,u[1]=0,u[5]=p,u[9]=l,u[13]=0,u[2]=0,u[6]=0,u[10]=d,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,r,o,c=Rn,h=!1){let u=this.elements,f=2/(e-t),p=2/(i-s),a=-(e+t)/(e-t),l=-(i+s)/(i-s),d,x;if(h)d=1/(o-r),x=o/(o-r);else if(c===Rn)d=-2/(o-r),x=-(o+r)/(o-r);else if(c===_r)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=f,u[4]=0,u[8]=0,u[12]=a,u[1]=0,u[5]=p,u[9]=0,u[13]=l,u[2]=0,u[6]=0,u[10]=d,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ds=new U,Tn=new ie,Ed=new U(0,0,0),wd=new U(1,1,1),mi=new U,lo=new U,dn=new U,wh=new ie,Th=new on,Ve=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],h=s[1],u=s[5],f=s[9],p=s[2],a=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(a,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,l),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-p,l),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(a,l),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(c,l));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(a,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-f,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Td=0,Ah=new U,ps=new on,Jn=new ie,co=new U,lr=new U,Ad=new U,Rd=new on,Rh=new U(1,0,0),Ch=new U(0,1,0),Ih=new U(0,0,1),Ph={type:"added"},Cd={type:"removed"},ms={type:"childadded",child:null},Ll={type:"childremoved",child:null},ke=class n extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Ve,i=new on,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Gt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(lr,co,this.up):Jn.lookAt(co,lr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(Jn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(r(t.materials,this.material[h]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(r(t.animations,h))}}if(e){let c=o(t.geometries),h=o(t.materials),u=o(t.textures),f=o(t.images),p=o(t.shapes),a=o(t.skeletons),l=o(t.animations),d=o(t.nodes);c.length>0&&(i.geometries=c),h.length>0&&(i.materials=h),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),a.length>0&&(i.skeletons=a),l.length>0&&(i.animations=l),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(c){let h=[];for(let u in c){let f=c[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ke.DEFAULT_UP=new U(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new U,Kn=new U,Dl=new U,jn=new U,gs=new U,xs=new U,Lh=new U,Ul=new U,Nl=new U,Fl=new U,Ol=new oe,Bl=new oe,zl=new oe,Qn=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),Kn.subVectors(i,e),Dl.subVectors(t,e);let o=An.dot(An),c=An.dot(Kn),h=An.dot(Dl),u=Kn.dot(Kn),f=Kn.dot(Dl),p=o*u-c*c;if(p===0)return r.set(0,0,0),null;let a=1/p,l=(u*h-c*f)*a,d=(o*f-c*h)*a;return r.set(1-l-d,d,l)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,i,s,r,o,c,h){return this.getBarycoord(t,e,i,s,jn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,jn.x),h.addScaledVector(o,jn.y),h.addScaledVector(c,jn.z),h)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ol.setScalar(0),Bl.setScalar(0),zl.setScalar(0),Ol.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,i),zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ol,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(zl,r.z),o}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),Kn.subVectors(t,e),An.cross(Kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),An.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,c;gs.subVectors(s,i),xs.subVectors(r,i),Ul.subVectors(t,i);let h=gs.dot(Ul),u=xs.dot(Ul);if(h<=0&&u<=0)return e.copy(i);Nl.subVectors(t,s);let f=gs.dot(Nl),p=xs.dot(Nl);if(f>=0&&p<=f)return e.copy(s);let a=h*p-f*u;if(a<=0&&h>=0&&f<=0)return o=h/(h-f),e.copy(i).addScaledVector(gs,o);Fl.subVectors(t,r);let l=gs.dot(Fl),d=xs.dot(Fl);if(d>=0&&l<=d)return e.copy(r);let x=l*u-h*d;if(x<=0&&u>=0&&d<=0)return c=u/(u-d),e.copy(i).addScaledVector(xs,c);let g=f*d-l*p;if(g<=0&&p-f>=0&&l-d>=0)return Lh.subVectors(r,s),c=(p-f)/(p-f+(l-d)),e.copy(s).addScaledVector(Lh,c);let m=1/(g+x+a);return o=x*m,c=a*m,e.copy(i).addScaledVector(gs,o).addScaledVector(xs,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function kl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=yd(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=kl(o,r,t+1/3),this.g=kl(o,r,t),this.b=kl(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let i=Ou[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ne.workingToColorSpace(qe.copy(this),t),Math.round(Kt(qe.r*255,0,255))*65536+Math.round(Kt(qe.g*255,0,255))*256+Math.round(Kt(qe.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,o=Math.max(i,s,r),c=Math.min(i,s,r),h,u,f=(c+o)/2;if(c===o)h=0,u=0;else{let p=o-c;switch(u=f<=.5?p/(o+c):p/(2-o-c),o){case i:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-i)/p+2;break;case r:h=(i-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Pe){ne.workingToColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(ho);let i=Ml(gi.h,ho.h,e),s=Ml(gi.s,ho.s,e),r=Ml(gi.l,ho.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new It;It.NAMES=Ou;var Id=0,In=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Vi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Po,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Io&&(i.blendSrc=this.blendSrc),this.blendDst!==Po&&(i.blendDst=this.blendDst),this.blendEquation!==vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let c in r){let h=r[c];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mi=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ti=Pd();function Pd(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let h=0;h<256;++h){let u=h-127;u<-27?(i[h]=0,i[h|256]=32768,s[h]=24,s[h|256]=24):u<-14?(i[h]=1024>>-u-14,i[h|256]=1024>>-u-14|32768,s[h]=-u-1,s[h|256]=-u-1):u<=15?(i[h]=u+15<<10,i[h|256]=u+15<<10|32768,s[h]=13,s[h|256]=13):u<128?(i[h]=31744,i[h|256]=64512,s[h]=24,s[h|256]=24):(i[h]=31744,i[h|256]=64512,s[h]=13,s[h|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let h=1;h<1024;++h){let u=h<<13,f=0;for(;(u&8388608)===0;)u<<=1,f-=8388608;u&=-8388609,f+=947912704,r[h]=u|f}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(c[h]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:c}}function Ld(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Kt(n,-65504,65504),ti.floatView[0]=n;let t=ti.uint32View[0],e=t>>23&511;return ti.baseTable[e]+((t&8388607)>>ti.shiftTable[e])}function Dd(n){let t=n>>10;return ti.uint32View[0]=ti.mantissaTable[ti.offsetTable[t]+(n&1023)]+ti.exponentTable[t],ti.floatView[0]}var vr=class{static toHalfFloat(t){return Ld(t)}static fromHalfFloat(t){return Dd(t)}},Ie=new U,uo=new Ft,Ud=0,Ee=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Uo,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uo&&(t.usage=this.usage),t}};var br=class extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mr=class extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},Nd=0,Mn=new ie,Hl=new ke,_s=new U,pn=new an,cr=new an,ze=new U,Re=class n extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gc(t)?Mr:br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,i){return Mn.makeTranslation(t,e,i),this.applyMatrix4(Mn),this}scale(t,e,i){return Mn.makeScale(t,e,i),this.applyMatrix4(Mn),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];cr.setFromBufferAttribute(c),this.morphTargetsRelative?(ze.addVectors(pn.min,cr.min),pn.expandByPoint(ze),ze.addVectors(pn.max,cr.max),pn.expandByPoint(ze)):(pn.expandByPoint(cr.min),pn.expandByPoint(cr.max))}pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],h=this.morphTargetsRelative;for(let u=0,f=c.count;u<f;u++)ze.fromBufferAttribute(c,u),h&&(_s.fromBufferAttribute(t,u),ze.add(_s)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),c=[],h=[];for(let T=0;T<i.count;T++)c[T]=new U,h[T]=new U;let u=new U,f=new U,p=new U,a=new Ft,l=new Ft,d=new Ft,x=new U,g=new U;function m(T,v,M){u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,v),p.fromBufferAttribute(i,M),a.fromBufferAttribute(r,T),l.fromBufferAttribute(r,v),d.fromBufferAttribute(r,M),f.sub(u),p.sub(u),l.sub(a),d.sub(a);let C=1/(l.x*d.y-d.x*l.y);isFinite(C)&&(x.copy(f).multiplyScalar(d.y).addScaledVector(p,-l.y).multiplyScalar(C),g.copy(p).multiplyScalar(l.x).addScaledVector(f,-d.x).multiplyScalar(C),c[T].add(x),c[v].add(x),c[M].add(x),h[T].add(g),h[v].add(g),h[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,v=y.length;T<v;++T){let M=y[T],C=M.start,D=M.count;for(let O=C,V=C+D;O<V;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new U,b=new U,A=new U,S=new U;function E(T){A.fromBufferAttribute(s,T),S.copy(A);let v=c[T];_.copy(v),_.sub(A.multiplyScalar(A.dot(v))).normalize(),b.crossVectors(S,v);let C=b.dot(h[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,v=y.length;T<v;++T){let M=y[T],C=M.start,D=M.count;for(let O=C,V=C+D;O<V;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let a=0,l=i.count;a<l;a++)i.setXYZ(a,0,0,0);let s=new U,r=new U,o=new U,c=new U,h=new U,u=new U,f=new U,p=new U;if(t)for(let a=0,l=t.count;a<l;a+=3){let d=t.getX(a+0),x=t.getX(a+1),g=t.getX(a+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),c.fromBufferAttribute(i,d),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),c.add(f),h.add(f),u.add(f),i.setXYZ(d,c.x,c.y,c.z),i.setXYZ(x,h.x,h.y,h.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let a=0,l=e.count;a<l;a+=3)s.fromBufferAttribute(e,a+0),r.fromBufferAttribute(e,a+1),o.fromBufferAttribute(e,a+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),i.setXYZ(a+0,f.x,f.y,f.z),i.setXYZ(a+1,f.x,f.y,f.z),i.setXYZ(a+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(c,h){let u=c.array,f=c.itemSize,p=c.normalized,a=new u.constructor(h.length*f),l=0,d=0;for(let x=0,g=h.length;x<g;x++){c.isInterleavedBufferAttribute?l=h[x]*c.data.stride+c.offset:l=h[x]*f;for(let m=0;m<f;m++)a[d++]=u[l++]}return new Ee(a,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let c in s){let h=s[c],u=t(h,i);e.setAttribute(c,u)}let r=this.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++){let a=u[f],l=t(a,i);h.push(l)}e.morphAttributes[c]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let u=i[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,a=u.length;p<a;p++){let l=u[p];f.push(l.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],p=r[u];for(let a=0,l=p.length;a<l;a++)f.push(p[a].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,f=o.length;u<f;u++){let p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dh=new ie,zi=new Ls,fo=new Cn,Uh=new U,po=new U,mo=new U,go=new U,Vl=new U,xo=new U,Nh=new U,_o=new U,ce=class extends ke{constructor(t=new Re,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){xo.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=c[h],p=r[h];f!==0&&(Vl.fromBufferAttribute(p,t),o?xo.addScaledVector(Vl,f):xo.addScaledVector(Vl.sub(e),f))}e.add(xo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(fo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(fo,Uh)===null||zi.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,c=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,a=r.groups,l=r.drawRange;if(c!==null)if(Array.isArray(o))for(let d=0,x=a.length;d<x;d++){let g=a[d],m=o[g.materialIndex],y=Math.max(g.start,l.start),_=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let b=y,A=_;b<A;b+=3){let S=c.getX(b),E=c.getX(b+1),T=c.getX(b+2);s=yo(this,m,t,i,u,f,p,S,E,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let g=d,m=x;g<m;g+=3){let y=c.getX(g),_=c.getX(g+1),b=c.getX(g+2);s=yo(this,o,t,i,u,f,p,y,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let d=0,x=a.length;d<x;d++){let g=a[d],m=o[g.materialIndex],y=Math.max(g.start,l.start),_=Math.min(h.count,Math.min(g.start+g.count,l.start+l.count));for(let b=y,A=_;b<A;b+=3){let S=b,E=b+1,T=b+2;s=yo(this,m,t,i,u,f,p,S,E,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,l.start),x=Math.min(h.count,l.start+l.count);for(let g=d,m=x;g<m;g+=3){let y=g,_=g+1,b=g+2;s=yo(this,o,t,i,u,f,p,y,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Fd(n,t,e,i,s,r,o,c){let h;if(t.side===tn?h=i.intersectTriangle(o,r,s,!0,c):h=i.intersectTriangle(s,r,o,t.side===ni,c),h===null)return null;_o.copy(c),_o.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(_o);return u<e.near||u>e.far?null:{distance:u,point:_o.clone(),object:n}}function yo(n,t,e,i,s,r,o,c,h,u){n.getVertexPosition(c,po),n.getVertexPosition(h,mo),n.getVertexPosition(u,go);let f=Fd(n,t,e,i,po,mo,go,Nh);if(f){let p=new U;Qn.getBarycoord(Nh,po,mo,go,p),s&&(f.uv=Qn.getInterpolatedAttribute(s,c,h,u,p,new Ft)),r&&(f.uv1=Qn.getInterpolatedAttribute(r,c,h,u,p,new Ft)),o&&(f.normal=Qn.getInterpolatedAttribute(o,c,h,u,p,new U),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let a={a:c,b:h,c:u,normal:new U,materialIndex:0};Qn.getNormal(po,mo,go,a.normal),f.face=a,f.barycoord=p}return f}var Pn=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],u=[],f=[],p=[],a=0,l=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function d(x,g,m,y,_,b,A,S,E,T,v){let M=b/E,C=A/T,D=b/2,O=A/2,V=S/2,G=E+1,L=T+1,q=0,k=0,Y=new U;for(let j=0;j<L;j++){let yt=j*C-O;for(let Lt=0;Lt<G;Lt++){let wt=Lt*M-D;Y[x]=wt*y,Y[g]=yt*_,Y[m]=V,u.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[m]=S>0?1:-1,f.push(Y.x,Y.y,Y.z),p.push(Lt/E),p.push(1-j/T),q+=1}}for(let j=0;j<T;j++)for(let yt=0;yt<E;yt++){let Lt=a+yt+G*j,wt=a+yt+G*(j+1),Qt=a+(yt+1)+G*(j+1),ee=a+(yt+1)+G*j;h.push(Lt,wt,ee),h.push(wt,Qt,ee),k+=6}c.addGroup(l,k,v),l+=k,a+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ji(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=ji(n[e]);for(let s in i)t[s]=i[s]}return t}function Od(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Bu={clone:ji,merge:Ze},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=Od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Sr=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new U,Fh=new Ft,Oh=new Ft,Le=class extends Sr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Oh),e.subVectors(Oh,Fh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*i/u,s*=o.width/h,i*=o.height/u}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ys=-90,vs=1,zo=class extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(ys,vs,t,e);s.layers=this.layers,this.add(s);let r=new Le(ys,vs,t,e);r.layers=this.layers,this.add(r);let o=new Le(ys,vs,t,e);o.layers=this.layers,this.add(o);let c=new Le(ys,vs,t,e);c.layers=this.layers,this.add(c);let h=new Le(ys,vs,t,e);h.layers=this.layers,this.add(h);let u=new Le(ys,vs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,c,h]=e;for(let u of e)this.remove(u);if(t===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,h,u,f]=this.children,p=t.getRenderTarget(),a=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,c),t.setRenderTarget(i,3,s),t.render(e,h),t.setRenderTarget(i,4,s),t.render(e,u),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(p,a,l),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Er=class extends $e{constructor(t=[],e=Ji,i,s,r,o,c,h,u,f){super(t,e,i,s,r,o,c,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ko=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:ri});r.uniforms.tEquirect.value=e;let o=new ce(s,r),c=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Ye),new zo(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},De=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},kd={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(u,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],a=f.position.distanceTo(p.position),l=.02,d=.005;u.inputState.pinching&&a>l+d?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&a<=l-d&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return c!==null&&(c.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Si=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ho=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uo,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qe=new U,Tr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ei=class extends In{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bs,hr=new U,Ms=new U,Ss=new U,Es=new Ft,ur=new Ft,zu=new ie,vo=new U,fr=new U,bo=new U,Bh=new Ft,Gl=new Ft,zh=new Ft,Xi=class extends ke{constructor(t=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ho(e,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new Tr(i,3,0,!1)),bs.setAttribute("uv",new Tr(i,2,3,!1))}this.geometry=bs,this.material=t,this.center=new Ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),zu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Mo(vo.set(-.5,-.5,0),Ss,o,Ms,s,r),Mo(fr.set(.5,-.5,0),Ss,o,Ms,s,r),Mo(bo.set(.5,.5,0),Ss,o,Ms,s,r),Bh.set(0,0),Gl.set(1,0),zh.set(1,1);let c=t.ray.intersectTriangle(vo,fr,bo,!1,hr);if(c===null&&(Mo(fr.set(-.5,.5,0),Ss,o,Ms,s,r),Gl.set(0,1),c=t.ray.intersectTriangle(vo,bo,fr,!1,hr),c===null))return;let h=t.ray.origin.distanceTo(hr);h<t.near||h>t.far||e.push({distance:h,point:hr.clone(),uv:Qn.getInterpolation(hr,vo,fr,bo,Bh,Gl,zh,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Mo(n,t,e,i,s,r){Es.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ur.x=r*Es.x-s*Es.y,ur.y=s*Es.x+r*Es.y):ur.copy(Es),n.copy(t),n.x+=ur.x,n.y+=ur.y,n.applyMatrix4(zu)}var kn=class extends $e{constructor(t=null,e=1,i=1,s,r,o,c,h,u=rn,f=rn,p,a){super(null,o,c,h,u,f,s,r,p,a),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends Ee{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new ie,kh=new ie,So=[],Hh=new an,Hd=new ie,dr=new ce,pr=new Cn,Rr=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),Hh.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),pr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let c=0;c<i.length;c++)i[c]=s[o+c]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(i),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),kh.multiplyMatrices(i,ws),dr.matrixWorld=kh,dr.raycast(t,So);for(let o=0,c=So.length;o<c;o++){let h=So[o];h.instanceId=r,h.object=this,e.push(h)}So.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(s*this.count),s,this.count,xa,Dn));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let c=this.geometry.morphTargetsRelative?1:1-o,h=s*t;r[h]=c,r.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wl=new U,Vd=new U,Gd=new Gt,Bn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Wl.subVectors(i,e).cross(Vd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Wl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gd.getNormalMatrix(t),s=this.coplanarPoint(Wl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Cn,Wd=new Ft(.5,.5),Eo=new U,Ns=class{constructor(t=new Bn,e=new Bn,i=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Rn,i=!1){let s=this.planes,r=t.elements,o=r[0],c=r[1],h=r[2],u=r[3],f=r[4],p=r[5],a=r[6],l=r[7],d=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],b=r[14],A=r[15];if(s[0].setComponents(u-o,l-f,m-d,A-y).normalize(),s[1].setComponents(u+o,l+f,m+d,A+y).normalize(),s[2].setComponents(u+c,l+p,m+x,A+_).normalize(),s[3].setComponents(u-c,l-p,m-x,A-_).normalize(),i)s[4].setComponents(h,a,g,b).normalize(),s[5].setComponents(u-h,l-a,m-g,A-b).normalize();else if(s[4].setComponents(u-h,l-a,m-g,A-b).normalize(),e===Rn)s[5].setComponents(u+h,l+a,m+g,A+b).normalize();else if(e===_r)s[5].setComponents(h,a,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=Wd.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fs=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vh=new ie,Kl=new Ls,wo=new Cn,To=new U,Cr=class extends ke{constructor(t=new Re,e=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;Vh.copy(s).invert(),Kl.copy(t.ray).applyMatrix4(Vh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=i.index,p=i.attributes.position;if(u!==null){let a=Math.max(0,o.start),l=Math.min(u.count,o.start+o.count);for(let d=a,x=l;d<x;d++){let g=u.getX(d);To.fromBufferAttribute(p,g),Gh(To,g,h,s,t,e,this)}}else{let a=Math.max(0,o.start),l=Math.min(p.count,o.start+o.count);for(let d=a,x=l;d<x;d++)To.fromBufferAttribute(p,d),Gh(To,d,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Gh(n,t,e,i,s,r,o){let c=Kl.distanceSqToPoint(n);if(c<e){let h=new U;Kl.closestPointToPoint(n,h),h.applyMatrix4(i);let u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(c),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var si=class extends $e{constructor(t,e,i,s,r,o,c,h,u){super(t,e,i,s,r,o,c,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ir=class extends $e{constructor(t,e,i=Ci,s,r,o,c=rn,h=rn,u,f=Rs,p=1){if(f!==Rs&&f!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let a={width:t,height:e,depth:p};super(a,s,r,o,c,h,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Hn=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],a=[],l=[],d=0,x=[],g=i/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2));function y(){let b=new U,A=new U,S=0,E=(e-t)/i;for(let T=0;T<=r;T++){let v=[],M=T/r,C=M*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,V=O*h+c,G=Math.sin(V),L=Math.cos(V);A.x=C*G,A.y=-M*i+g,A.z=C*L,p.push(A.x,A.y,A.z),b.set(G,E,L).normalize(),a.push(b.x,b.y,b.z),l.push(O,1-M),v.push(d++)}x.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let M=x[v][T],C=x[v+1][T],D=x[v+1][T+1],O=x[v][T+1];(t>0||v!==0)&&(f.push(M,C,O),S+=3),(e>0||v!==r-1)&&(f.push(C,D,O),S+=3)}u.addGroup(m,S,0),m+=S}function _(b){let A=d,S=new Ft,E=new U,T=0,v=b===!0?t:e,M=b===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,g*M,0),a.push(0,M,0),l.push(.5,.5),d++;let C=d;for(let D=0;D<=s;D++){let V=D/s*h+c,G=Math.cos(V),L=Math.sin(V);E.x=v*L,E.y=g*M,E.z=v*G,p.push(E.x,E.y,E.z),a.push(0,M,0),S.x=G*.5+.5,S.y=L*.5*M+.5,l.push(S.x,S.y),d++}for(let D=0;D<s;D++){let O=A+D,V=C+D;b===!0?f.push(V,V+1,O):f.push(V+1,V,O),T+=3}u.addGroup(m,T,b===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vo=class n extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];c(s),u(i),f(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(y){let _=new U,b=new U,A=new U;for(let S=0;S<e.length;S+=3)l(e[S+0],_),l(e[S+1],b),l(e[S+2],A),h(_,b,A,y)}function h(y,_,b,A){let S=A+1,E=[];for(let T=0;T<=S;T++){E[T]=[];let v=y.clone().lerp(b,T/S),M=_.clone().lerp(b,T/S),C=S-T;for(let D=0;D<=C;D++)D===0&&T===S?E[T][D]=v:E[T][D]=v.clone().lerp(M,D/C)}for(let T=0;T<S;T++)for(let v=0;v<2*(S-T)-1;v++){let M=Math.floor(v/2);v%2===0?(a(E[T][M+1]),a(E[T+1][M]),a(E[T][M])):(a(E[T][M+1]),a(E[T+1][M+1]),a(E[T+1][M]))}}function u(y){let _=new U;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(y),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function f(){let y=new U;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let b=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(b,1-A)}d(),p()}function p(){for(let y=0;y<o.length;y+=6){let _=o[y+0],b=o[y+2],A=o[y+4],S=Math.max(_,b,A),E=Math.min(_,b,A);S>.9&&E<.1&&(_<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function a(y){r.push(y.x,y.y,y.z)}function l(y,_){let b=y*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function d(){let y=new U,_=new U,b=new U,A=new U,S=new Ft,E=new Ft,T=new Ft;for(let v=0,M=0;v<r.length;v+=9,M+=6){y.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),S.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),A.copy(y).add(_).add(b).divideScalar(3);let C=g(A);x(S,M+0,y,C),x(E,M+2,_,C),x(T,M+4,b,C)}}function x(y,_,b,A){A<0&&y.x===1&&(o[_]=y.x-1),b.x===0&&b.z===0&&(o[_]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var qi=class n extends Vo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Yi=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(i),h=Math.floor(s),u=c+1,f=h+1,p=t/c,a=e/h,l=[],d=[],x=[],g=[];for(let m=0;m<f;m++){let y=m*a-o;for(let _=0;_<u;_++){let b=_*p-r;d.push(b,-y,0),x.push(0,0,1),g.push(_/c),g.push(1-m/h)}}for(let m=0;m<h;m++)for(let y=0;y<c;y++){let _=y+u*m,b=y+u*(m+1),A=y+1+u*(m+1),S=y+1+u*m;l.push(_,b,S),l.push(b,A,S)}this.setIndex(l),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Lr=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(o+c,Math.PI),u=0,f=[],p=new U,a=new U,l=[],d=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],_=m/i,b=0;m===0&&o===0?b=.5/e:m===i&&h===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){let S=A/e;p.x=-t*Math.cos(s+S*r)*Math.sin(o+_*c),p.y=t*Math.cos(o+_*c),p.z=t*Math.sin(s+S*r)*Math.sin(o+_*c),d.push(p.x,p.y,p.z),a.copy(p).normalize(),x.push(a.x,a.y,a.z),g.push(S+b,1-_),y.push(u++)}f.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let _=f[m][y+1],b=f[m][y],A=f[m+1][y],S=f[m+1][y+1];(m!==0||o>0)&&l.push(_,b,S),(m!==i-1||h<Math.PI)&&l.push(b,A,S)}this.setIndex(l),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class n extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],h=[],u=[],f=new U,p=new U,a=new U;for(let l=0;l<=i;l++)for(let d=0;d<=s;d++){let x=d/s*r,g=l/i*Math.PI*2;p.x=(t+e*Math.cos(g))*Math.cos(x),p.y=(t+e*Math.cos(g))*Math.sin(x),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),a.subVectors(p,f).normalize(),h.push(a.x,a.y,a.z),u.push(d/s),u.push(l/i)}for(let l=1;l<=i;l++)for(let d=1;d<=s;d++){let x=(s+1)*l+d-1,g=(s+1)*(l-1)+d-1,m=(s+1)*(l-1)+d,y=(s+1)*l+d;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ur=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ln=class extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Go=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ao(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Xd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $i=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(i=2,r=c);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let c=i+o>>>1;t<e[c]?o=c:i=c+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends $i{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],h=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case $l:r=t,c=2*e-i;break;case Zl:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=i}if(h===void 0)switch(this.getSettings_().endingEnd){case $l:o=t,h=2*i-e;break;case Zl:o=1,h=i+s[1]-s[0];break;default:o=t-1,h=e}let u=(i-e)*.5,f=this.valueSize;this._weightPrev=u/(e-c),this._weightNext=u/(h-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=this._offsetPrev,p=this._offsetNext,a=this._weightPrev,l=this._weightNext,d=(i-e)/(s-e),x=d*d,g=x*d,m=-a*g+2*a*x-a*d,y=(1+a)*g+(-1.5-2*a)*x+(-.5+a)*d+1,_=(-1-l)*g+(1.5+l)*x+.5*d,b=l*g-l*x;for(let A=0;A!==c;++A)r[A]=m*o[f+A]+y*o[u+A]+_*o[h+A]+b*o[p+A];return r}},qo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=(i-e)/(s-e),p=1-f;for(let a=0;a!==c;++a)r[a]=o[u+a]*p+o[h+a]*f;return r}},Yo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ao(e,this.TimeBufferType),this.values=Ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ao(t.times,Array),values:Ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Ro}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let h=i[c];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,o),t=!1;break}o=h}if(s!==void 0&&Xd(s))for(let c=0,h=s.length;c!==h;++c){let u=s[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,o=1;for(let c=1;c<r;++c){let h=!1,u=t[c],f=t[c+1];if(u!==f&&(c!==1||u!==t[0]))if(s)h=!0;else{let p=c*i,a=p-i,l=p+i;for(let d=0;d!==i;++d){let x=e[p+d];if(x!==e[a+d]||x!==e[l+d]){h=!0;break}}}if(h){if(c!==o){t[o]=t[c];let p=c*i,a=o*i;for(let l=0;l!==i;++l)e[a+l]=e[p+l]}++o}}if(r>0){t[o]=t[r];for(let c=r*i,h=o*i,u=0;u!==i;++u)e[h+u]=e[c+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Do;var wi=class extends gn{constructor(t,e,i){super(t,e,i)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=gr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};$o.prototype.ValueTypeName="color";var Zo=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Zo.prototype.ValueTypeName="number";var Jo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=(i-e)/(s-e),u=t*c;for(let f=u+c;u!==f;u+=4)on.slerpFlat(r,0,o,u-c,o,u,h);return r}},Nr=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends gn{constructor(t,e,i){super(t,e,i)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=gr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="vector";var Co={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},jo=class{constructor(t,e,i){let s=this,r=!1,o=0,c=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){c++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,c),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,a=u.length;p<a;p+=2){let l=u[p],d=u[p+1];if(l.global&&(l.lastIndex=0),l.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ku=new jo,Os=class{constructor(t){this.manager=t!==void 0?t:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=new WeakMap,Qo=class extends Os{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Co.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let p=Ts.get(o);p===void 0&&(p=[],Ts.set(o,p)),p.push({onLoad:e,onError:s})}return o}let c=Cs("img");function h(){f(),e&&e(this);let p=Ts.get(this)||[];for(let a=0;a<p.length;a++){let l=p[a];l.onLoad&&l.onLoad(this)}Ts.delete(this),r.manager.itemEnd(t)}function u(p){f(),s&&s(p),Co.remove(`image:${t}`);let a=Ts.get(this)||[];for(let l=0;l<a.length;l++){let d=a[l];d.onError&&d.onError(p)}Ts.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}return c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Co.add(`image:${t}`,c),r.manager.itemStart(t),c.src=t,c}};var Fr=class extends Os{constructor(t){super(t)}load(t,e,i,s){let r=new $e,o=new Qo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(c){r.image=c,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Zi=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ai=class extends Zi{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xl=new ie,Wh=new U,Xh=new U,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qh=new ie,mr=new U,ql=new U,jl=class extends ta{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),mr.setFromMatrixPosition(t.matrixWorld),i.position.copy(mr),ql.copy(i.position),ql.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ql),i.updateMatrixWorld(),s.makeTranslation(-mr.x,-mr.y,-mr.z),qh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qh,i.coordinateSystem,i.reversedDepth)}},Ri=class extends Zi{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Or=class extends Sr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,c=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,c-=f*this.view.offsetY,h=c-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ql=class extends ta{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Zi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Br=class extends Zi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ea=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _c="\\[\\]\\.:\\/",qd=new RegExp("["+_c+"]","g"),yc="[^"+_c+"]",Yd="[^"+_c.replace("\\.","")+"]",$d=/((?:WC+[\/:])*)/.source.replace("WC",yc),Zd=/(WCOD+)?/.source.replace("WCOD",Yd),Jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),Kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),jd=new RegExp("^"+$d+Zd+Jd+Kd+"$"),Qd=["material","materials","bones","map"],tc=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qd,"")}static parseTrackName(t){let e=jd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let h=i(c.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=tc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zx=new Float32Array(1);var Yh=new ie,zr=class{constructor(t,e,i=0,s=1/0){this.ray=new Ls(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(t,e=!0,i=[]){return ec(t,this,i,e),i.sort($h),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ec(t[s],this,i,e);return i.sort($h),i}};function $h(n,t){return n.distance-t.distance}function ec(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,c=r.length;o<c;o++)ec(r[o],t,e,!0)}}function vc(n,t,e,i){let s=tp(i);switch(e){case uc:return n*t;case xa:return n*t/s.components*s.byteLength;case _a:return n*t/s.components*s.byteLength;case dc:return n*t*2/s.components*s.byteLength;case ya:return n*t*2/s.components*s.byteLength;case fc:return n*t*3/s.components*s.byteLength;case en:return n*t*4/s.components*s.byteLength;case va:return n*t*4/s.components*s.byteLength;case Vr:case Gr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ma:case Ea:return Math.max(n,16)*Math.max(t,8)/4;case ba:case Sa:return Math.max(n,8)*Math.max(t,8)/2;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ga:case Wa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xa:case qa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ya:case $a:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tp(n){switch(n){case xn:case ac:return{byteLength:1,components:1};case zs:case lc:case li:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case Ci:case pa:case Dn:return{byteLength:4,components:1};case cc:case hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function uf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function np(n){let t=new WeakMap;function e(c,h){let u=c.array,f=c.usage,p=u.byteLength,a=n.createBuffer();n.bindBuffer(h,a),n.bufferData(h,u,f),c.onUploadCallback();let l;if(u instanceof Float32Array)l=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=n.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?l=n.HALF_FLOAT:l=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=n.SHORT;else if(u instanceof Uint32Array)l=n.UNSIGNED_INT;else if(u instanceof Int32Array)l=n.INT;else if(u instanceof Int8Array)l=n.BYTE;else if(u instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:a,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function i(c,h,u){let f=h.array,p=h.updateRanges;if(n.bindBuffer(u,c),p.length===0)n.bufferSubData(u,0,f);else{p.sort((l,d)=>l.start-d.start);let a=0;for(let l=1;l<p.length;l++){let d=p[a],x=p[l];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++a,p[a]=x)}p.length=a+1;for(let l=0,d=p.length;l<d;l++){let x=p[l];n.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(n.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,h),u.version=c.version}}return{get:s,remove:r,update:o}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tp=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,em=`struct PhysicalMaterial {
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
}`,M0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,w0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,I0=`uniform float size;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:op,alphatest_fragment:ap,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:xp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:vp,clipping_planes_vertex:bp,color_fragment:Mp,color_pars_fragment:Sp,color_pars_vertex:Ep,color_vertex:wp,common:Tp,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Ip,emissivemap_fragment:Pp,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Op,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:Zp,envmap_vertex:zp,fog_vertex:kp,fog_pars_vertex:Hp,fog_fragment:Vp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Yp,lights_pars_begin:$p,lights_toon_fragment:Jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:tm,lights_physical_pars_fragment:em,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:fm,metalnessmap_fragment:dm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:xm,morphtarget_pars_vertex:_m,morphtarget_vertex:ym,normal_fragment_begin:vm,normal_fragment_maps:bm,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:Em,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Im,packing:Pm,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:Nm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:zm,shadowmap_vertex:km,shadowmask_pars_fragment:Hm,skinbase_vertex:Vm,skinning_pars_vertex:Gm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:Ym,tonemapping_fragment:$m,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:Km,uv_pars_fragment:jm,uv_pars_vertex:Qm,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:o0,cube_frag:a0,depth_vert:l0,depth_frag:c0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:f0,equirect_frag:d0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:x0,meshlambert_vert:_0,meshlambert_frag:y0,meshmatcap_vert:v0,meshmatcap_frag:b0,meshnormal_vert:M0,meshnormal_frag:S0,meshphong_vert:E0,meshphong_frag:w0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:I0,points_frag:P0,shadow_vert:L0,shadow_frag:D0,sprite_vert:U0,sprite_frag:N0},ht={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Wn={basic:{uniforms:Ze([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ze([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ze([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ze([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ze([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ze([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ze([ht.points,ht.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ze([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ze([ht.common,ht.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ze([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ze([ht.sprite,ht.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ze([ht.common,ht.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ze([ht.lights,ht.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Wn.physical={uniforms:Ze([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Ja={r:0,b:0,g:0},Qi=new Ve,F0=new ie;function O0(n,t,e,i,s,r,o){let c=new It(0),h=r===!0?0:1,u,f,p=null,a=0,l=null;function d(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?e:t).get(b)),b}function x(_){let b=!1,A=d(_);A===null?m(c,h):A&&A.isColor&&(m(A,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,b){let A=d(b);A&&(A.isCubeTexture||A.mapping===kr)?(f===void 0&&(f=new ce(new Pn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:ji(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Qi.copy(b.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(Qi)),f.material.toneMapped=ne.getTransfer(A.colorSpace)!==le,(p!==A||a!==A.version||l!==n.toneMapping)&&(f.material.needsUpdate=!0,p=A,a=A.version,l=n.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(u===void 0&&(u=new ce(new Yi(2,2),new mn({name:"BackgroundMaterial",uniforms:ji(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=A,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=ne.getTransfer(A.colorSpace)!==le,A.matrixAutoUpdate===!0&&A.updateMatrix(),u.material.uniforms.uvTransform.value.copy(A.matrix),(p!==A||a!==A.version||l!==n.toneMapping)&&(u.material.needsUpdate=!0,p=A,a=A.version,l=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function m(_,b){_.getRGB(Ja,xc(n)),i.buffers.color.setClear(Ja.r,Ja.g,Ja.b,b,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return c},setClearColor:function(_,b=1){c.set(_),h=b,m(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,m(c,h)},render:x,addToRenderList:g,dispose:y}}function B0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=a(null),r=s,o=!1;function c(M,C,D,O,V){let G=!1,L=p(O,D,C);r!==L&&(r=L,u(r.object)),G=l(M,O,D,V),G&&d(M,O,D,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,b(M,C,D,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function h(){return n.createVertexArray()}function u(M){return n.bindVertexArray(M)}function f(M){return n.deleteVertexArray(M)}function p(M,C,D){let O=D.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let G=V[C.id];G===void 0&&(G={},V[C.id]=G);let L=G[O];return L===void 0&&(L=a(h()),G[O]=L),L}function a(M){let C=[],D=[],O=[];for(let V=0;V<e;V++)C[V]=0,D[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:O,object:M,attributes:{},index:null}}function l(M,C,D,O){let V=r.attributes,G=C.attributes,L=0,q=D.getAttributes();for(let k in q)if(q[k].location>=0){let j=V[k],yt=G[k];if(yt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),j===void 0||j.attribute!==yt||yt&&j.data!==yt.data)return!0;L++}return r.attributesNum!==L||r.index!==O}function d(M,C,D,O){let V={},G=C.attributes,L=0,q=D.getAttributes();for(let k in q)if(q[k].location>=0){let j=G[k];j===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));let yt={};yt.attribute=j,j&&j.data&&(yt.data=j.data),V[k]=yt,L++}r.attributes=V,r.attributesNum=L,r.index=O}function x(){let M=r.newAttributes;for(let C=0,D=M.length;C<D;C++)M[C]=0}function g(M){m(M,0)}function m(M,C){let D=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;D[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),V[M]!==C&&(n.vertexAttribDivisor(M,C),V[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let D=0,O=C.length;D<O;D++)C[D]!==M[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function _(M,C,D,O,V,G,L){L===!0?n.vertexAttribIPointer(M,C,D,V,G):n.vertexAttribPointer(M,C,D,O,V,G)}function b(M,C,D,O){x();let V=O.attributes,G=D.getAttributes(),L=C.defaultAttributeValues;for(let q in G){let k=G[q];if(k.location>=0){let Y=V[q];if(Y===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let j=Y.normalized,yt=Y.itemSize,Lt=t.get(Y);if(Lt===void 0)continue;let wt=Lt.buffer,Qt=Lt.type,ee=Lt.bytesPerElement,K=Qt===n.INT||Qt===n.UNSIGNED_INT||Y.gpuType===pa;if(Y.isInterleavedBufferAttribute){let tt=Y.data,xt=tt.stride,kt=Y.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<k.locationSize;Ct++)m(k.location+Ct,tt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<k.locationSize;Ct++)g(k.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let Ct=0;Ct<k.locationSize;Ct++)_(k.location+Ct,yt/k.locationSize,Qt,j,xt*ee,(kt+yt/k.locationSize*Ct)*ee,K)}else{if(Y.isInstancedBufferAttribute){for(let tt=0;tt<k.locationSize;tt++)m(k.location+tt,Y.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let tt=0;tt<k.locationSize;tt++)g(k.location+tt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let tt=0;tt<k.locationSize;tt++)_(k.location+tt,yt/k.locationSize,Qt,j,yt*ee,yt/k.locationSize*tt*ee,K)}}else if(L!==void 0){let j=L[q];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(k.location,j);break;case 3:n.vertexAttrib3fv(k.location,j);break;case 4:n.vertexAttrib4fv(k.location,j);break;default:n.vertexAttrib1fv(k.location,j)}}}}y()}function A(){T();for(let M in i){let C=i[M];for(let D in C){let O=C[D];for(let V in O)f(O[V].object),delete O[V];delete C[D]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let D in C){let O=C[D];for(let V in O)f(O[V].object),delete O[V];delete C[D]}delete i[M.id]}function E(M){for(let C in i){let D=i[C];if(D[M.id]===void 0)continue;let O=D[M.id];for(let V in O)f(O[V].object),delete O[V];delete D[M.id]}}function T(){v(),o=!0,r!==s&&(r=s,u(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:T,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function z0(n,t,e){let i;function s(u){i=u}function r(u,f){n.drawArrays(i,u,f),e.update(f,i,1)}function o(u,f,p){p!==0&&(n.drawArraysInstanced(i,u,f,p),e.update(f,i,p))}function c(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,p);let l=0;for(let d=0;d<p;d++)l+=f[d];e.update(l,i,1)}function h(u,f,p,a){if(p===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let d=0;d<u.length;d++)o(u[d],f[d],a[d]);else{l.multiDrawArraysInstancedWEBGL(i,u,0,f,0,a,0,p);let d=0;for(let x=0;x<p;x++)d+=f[x]*a[x];e.update(d,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function k0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==en&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(E){let T=E===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==xn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Dn&&!T)}function h(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.logarithmicDepthBuffer===!0,a=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),l=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=d>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:a,maxTextures:l,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:A,maxSamples:S}}function H0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Bn,c=new Gt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,a){let l=p.length!==0||a||i!==0||s;return s=a,i=p.length,l},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,a){e=f(p,a,0)},this.setState=function(p,a,l){let d=p.clippingPlanes,x=p.clipIntersection,g=p.clipShadows,m=n.get(p);if(!s||d===null||d.length===0||r&&!g)r?f(null):u();else{let y=r?0:i,_=y*4,b=m.clippingState||null;h.value=b,b=f(d,a,_,l);for(let A=0;A!==_;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,a,l,d){let x=p!==null?p.length:0,g=null;if(x!==0){if(g=h.value,d!==!0||g===null){let m=l+x*4,y=a.matrixWorldInverse;c.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=l;_!==x;++_,b+=4)o.copy(p[_]).applyMatrix4(y,c),o.normal.toArray(g,b),g[b+3]=o.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function V0(n){let t=new WeakMap;function e(o,c){return c===ua?o.mapping=Ji:c===fa&&(o.mapping=Ki),o}function i(o){if(o&&o.isTexture){let c=o.mapping;if(c===ua||c===fa)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let u=new ko(h.height);return u.fromEquirectangularTexture(n,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let c=o.target;c.removeEventListener("dispose",s);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Gs=4,Hu=[.125,.215,.35,.446,.526,.582],ns=20,bc=new Or,Vu=new It,Mc=null,Sc=0,Ec=0,wc=!1,es=(1+Math.sqrt(5))/2,Vs=1/es,Gu=[new U(-es,Vs,0),new U(es,Vs,0),new U(-Vs,0,es),new U(Vs,0,es),new U(0,es,-Vs),new U(0,es,Vs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],G0=new U,Qa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:c=G0}=r;Mc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,c),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mc,Sc,Ec),this._renderer.xr.enabled=wc,t.scissorTest=!1,Ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:li,format:en,colorSpace:Wi,depthBuffer:!1},s=Wu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(r)),this._blurMaterial=X0(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,bc)}_sceneToCubeUV(t,e,i,s,r){let h=new Le(90,1,e,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,a=p.autoClear,l=p.toneMapping;p.getClearColor(Vu),p.toneMapping=ai,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null));let x=new Mi({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new ce(new Pn,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(Vu),m=!0);for(let _=0;_<6;_++){let b=_%3;b===0?(h.up.set(0,u[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+f[_],r.y,r.z)):b===1?(h.up.set(0,0,u[_]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+f[_],r.z)):(h.up.set(0,u[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+f[_]));let A=this._cubeSize;Ka(s,b*A,_>2?A:0,A,A),p.setRenderTarget(s),m&&p.render(g,h),p.render(t,h)}g.geometry.dispose(),g.material.dispose(),p.toneMapping=l,p.autoClear=a,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ji||t.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),c=r.uniforms;c.envMap.value=t;let h=this._cubeSize;Ka(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,bc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),c=Gu[(s-r-1)%Gu.length];this._blur(t,r-1,r,o,c)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,c){let h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,p=new ce(this._lodPlanes[s],u),a=u.uniforms,l=this._sizeLods[i]-1,d=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*ns-1),x=r/d,g=isFinite(r)?1+Math.floor(f*x):ns;g>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);let m=[],y=0;for(let E=0;E<ns;++E){let T=E/x,v=Math.exp(-T*T/2);m.push(v),E===0?y+=v:E<g&&(y+=2*v)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;a.envMap.value=t.texture,a.samples.value=g,a.weights.value=m,a.latitudinal.value=o==="latitudinal",c&&(a.poleAxis.value=c);let{_lodMax:_}=this;a.dTheta.value=d,a.mipInt.value=_-i;let b=this._sizeLods[s],A=3*b*(s>_-Gs?s-_+Gs:0),S=4*(this._cubeSize-b);Ka(e,A,S,3*b,2*b),h.setRenderTarget(e),h.render(p,bc)}};function W0(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+Hu.length;for(let o=0;o<r;o++){let c=Math.pow(2,s);e.push(c);let h=1/c;o>n-Gs?h=Hu[o-n+Gs-1]:o===0&&(h=0),i.push(h);let u=1/(c-2),f=-u,p=1+u,a=[f,f,p,f,p,p,f,f,p,p,f,p],l=6,d=6,x=3,g=2,m=1,y=new Float32Array(x*d*l),_=new Float32Array(g*d*l),b=new Float32Array(m*d*l);for(let S=0;S<l;S++){let E=S%3*2/3-1,T=S>2?0:-1,v=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];y.set(v,x*d*S),_.set(a,g*d*S);let M=[S,S,S,S,S,S];b.set(M,m*d*S)}let A=new Re;A.setAttribute("position",new Ee(y,x)),A.setAttribute("uv",new Ee(_,g)),A.setAttribute("faceIndex",new Ee(b,m)),t.push(A),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wu(n,t,e){let i=new Sn(n,t,e);return i.texture.mapping=kr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ka(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function X0(n,t,e){let i=new Float32Array(ns),s=new U(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Xu(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function qu(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function q0(n){let t=new WeakMap,e=null;function i(c){if(c&&c.isTexture){let h=c.mapping,u=h===ua||h===fa,f=h===Ji||h===Ki;if(u||f){let p=t.get(c),a=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==a)return e===null&&(e=new Qa(n)),p=u?e.fromEquirectangular(c,p):e.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let l=c.image;return u&&l&&l.height>0||f&&l&&s(l)?(e===null&&(e=new Qa(n)),p=u?e.fromEquirectangular(c):e.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",r),p.texture):null}}}return c}function s(c){let h=0,u=6;for(let f=0;f<u;f++)c[f]!==void 0&&h++;return h===u}function r(c){let h=c.target;h.removeEventListener("dispose",r);let u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Y0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Is("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $0(n,t,e,i){let s={},r=new WeakMap;function o(p){let a=p.target;a.index!==null&&t.remove(a.index);for(let d in a.attributes)t.remove(a.attributes[d]);a.removeEventListener("dispose",o),delete s[a.id];let l=r.get(a);l&&(t.remove(l),r.delete(a)),i.releaseStatesOfGeometry(a),a.isInstancedBufferGeometry===!0&&delete a._maxInstanceCount,e.memory.geometries--}function c(p,a){return s[a.id]===!0||(a.addEventListener("dispose",o),s[a.id]=!0,e.memory.geometries++),a}function h(p){let a=p.attributes;for(let l in a)t.update(a[l],n.ARRAY_BUFFER)}function u(p){let a=[],l=p.index,d=p.attributes.position,x=0;if(l!==null){let y=l.array;x=l.version;for(let _=0,b=y.length;_<b;_+=3){let A=y[_+0],S=y[_+1],E=y[_+2];a.push(A,S,S,E,E,A)}}else if(d!==void 0){let y=d.array;x=d.version;for(let _=0,b=y.length/3-1;_<b;_+=3){let A=_+0,S=_+1,E=_+2;a.push(A,S,S,E,E,A)}}else return;let g=new(gc(a)?Mr:br)(a,1);g.version=x;let m=r.get(p);m&&t.remove(m),r.set(p,g)}function f(p){let a=r.get(p);if(a){let l=p.index;l!==null&&a.version<l.version&&u(p)}else u(p);return r.get(p)}return{get:c,update:h,getWireframeAttribute:f}}function Z0(n,t,e){let i;function s(a){i=a}let r,o;function c(a){r=a.type,o=a.bytesPerElement}function h(a,l){n.drawElements(i,l,r,a*o),e.update(l,i,1)}function u(a,l,d){d!==0&&(n.drawElementsInstanced(i,l,r,a*o,d),e.update(l,i,d))}function f(a,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,a,0,d);let g=0;for(let m=0;m<d;m++)g+=l[m];e.update(g,i,1)}function p(a,l,d,x){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<a.length;m++)u(a[m]/o,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,l,0,r,a,0,x,0,d);let m=0;for(let y=0;y<d;y++)m+=l[y]*x[y];e.update(m,i,1)}}this.setMode=s,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function J0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=c*(r/3);break;case n.LINES:e.lines+=c*(r/2);break;case n.LINE_STRIP:e.lines+=c*(r-1);break;case n.LINE_LOOP:e.lines+=c*r;break;case n.POINTS:e.points+=c*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function K0(n,t,e){let i=new WeakMap,s=new oe;function r(o,c,h){let u=o.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=f!==void 0?f.length:0,a=i.get(c);if(a===void 0||a.count!==p){let v=function(){E.dispose(),i.delete(c),c.removeEventListener("dispose",v)};a!==void 0&&a.texture.dispose();let l=c.morphAttributes.position!==void 0,d=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],_=0;l===!0&&(_=1),d===!0&&(_=2),x===!0&&(_=3);let b=c.attributes.position.count*_,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*A*4*p),E=new yr(S,b,A,p);E.type=Dn,E.needsUpdate=!0;let T=_*4;for(let M=0;M<p;M++){let C=g[M],D=m[M],O=y[M],V=b*A*4*M;for(let G=0;G<C.count;G++){let L=G*T;l===!0&&(s.fromBufferAttribute(C,G),S[V+L+0]=s.x,S[V+L+1]=s.y,S[V+L+2]=s.z,S[V+L+3]=0),d===!0&&(s.fromBufferAttribute(D,G),S[V+L+4]=s.x,S[V+L+5]=s.y,S[V+L+6]=s.z,S[V+L+7]=0),x===!0&&(s.fromBufferAttribute(O,G),S[V+L+8]=s.x,S[V+L+9]=s.y,S[V+L+10]=s.z,S[V+L+11]=O.itemSize===4?s.w:1)}}a={count:p,texture:E,size:new Ft(b,A)},i.set(c,a),c.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let l=0;for(let x=0;x<u.length;x++)l+=u[x];let d=c.morphTargetsRelative?1:1-l;h.getUniforms().setValue(n,"morphTargetBaseInfluence",d),h.getUniforms().setValue(n,"morphTargetInfluences",u)}h.getUniforms().setValue(n,"morphTargetsTexture",a.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",a.size)}return{update:r}}function j0(n,t,e,i){let s=new WeakMap;function r(h){let u=i.render.frame,f=h.geometry,p=t.get(h,f);if(s.get(p)!==u&&(t.update(p),s.set(p,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){let a=h.skeleton;s.get(a)!==u&&(a.update(),s.set(a,u))}return p}function o(){s=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var ff=new $e,Yu=new Ir(1,1),df=new yr,pf=new Bo,mf=new Er,$u=[],Zu=[],Ju=new Float32Array(16),Ku=new Float32Array(9),ju=new Float32Array(4);function Xs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),t!==0){i.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,n[o].toArray(r,c)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function el(n,t){let e=Zu[t];e===void 0&&(e=new Int32Array(t),Zu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Q0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;ju.set(i),n.uniformMatrix2fv(this.addr,!1,ju),Ne(e,i)}}function sg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Ku.set(i),n.uniformMatrix3fv(this.addr,!1,Ku),Ne(e,i)}}function rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Ju.set(i),n.uniformMatrix4fv(this.addr,!1,Ju),Ne(e,i)}}function og(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function hg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Yu.compareFunction=pc,r=Yu):r=ff,e.setTexture2D(t||r,s)}function mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pf,s)}function gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mf,s)}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||df,s)}function _g(n){switch(n){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(n,t){n.uniform1fv(this.addr,t)}function vg(n,t){let e=Xs(t,this.size,2);n.uniform2fv(this.addr,e)}function bg(n,t){let e=Xs(t,this.size,3);n.uniform3fv(this.addr,e)}function Mg(n,t){let e=Xs(t,this.size,4);n.uniform4fv(this.addr,e)}function Sg(n,t){let e=Xs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Eg(n,t){let e=Xs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wg(n,t){let e=Xs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Tg(n,t){n.uniform1iv(this.addr,t)}function Ag(n,t){n.uniform2iv(this.addr,t)}function Rg(n,t){n.uniform3iv(this.addr,t)}function Cg(n,t){n.uniform4iv(this.addr,t)}function Ig(n,t){n.uniform1uiv(this.addr,t)}function Pg(n,t){n.uniform2uiv(this.addr,t)}function Lg(n,t){n.uniform3uiv(this.addr,t)}function Dg(n,t){n.uniform4uiv(this.addr,t)}function Ug(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ff,r[o])}function Ng(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pf,r[o])}function Fg(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mf,r[o])}function Og(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||df,r[o])}function Bg(n){switch(n){case 5126:return yg;case 35664:return vg;case 35665:return bg;case 35666:return Mg;case 35674:return Sg;case 35675:return Eg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}var Ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},Rc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}},Cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],i)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Qu(n,t){n.seq.push(t),n.map[t.id]=t}function zg(n,t,e){let i=n.name,s=i.length;for(Tc.lastIndex=0;;){let r=Tc.exec(i),o=Tc.lastIndex,c=r[1],h=r[2]==="]",u=r[3];if(h&&(c=c|0),u===void 0||u==="["&&o+2===s){Qu(e,u===void 0?new Ac(c,n,t):new Rc(c,n,t));break}else{let p=e.map[c];p===void 0&&(p=new Cc(c),Qu(e,p)),e=p}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);zg(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],h=i[c.id];h.needsUpdate!==!1&&c.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function tf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var kg=37297,Hg=0;function Vg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;i.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return i.join(`
`)}var ef=new Gt;function Gg(n){ne._getMatrix(ef,ne.workingColorSpace,n);let t=`mat3( ${ef.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case xr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vg(n.getShaderSource(t),c)}else return r}function Wg(n,t){let e=Gg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xg(n,t){let e;switch(t){case _u:e="Linear";break;case yu:e="Reinhard";break;case vu:e="Cineon";break;case ha:e="ACESFilmic";break;case Mu:e="AgX";break;case Su:e="Neutral";break;case bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new U;function qg(){ne.getLuminanceCoefficients(ja);let n=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function $g(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:c}}return e}function qr(n){return n!==""}function sf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(n){return n.replace(Jg,jg)}var Kg=new Map;function jg(n,t){let e=$t[t];if(e===void 0){let i=Kg.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(n){return n.replace(Qg,t1)}function t1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function af(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function e1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ic?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function n1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ji:case Ki:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ki&&(t="ENVMAP_MODE_REFRACTION"),t}function s1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ca:t="ENVMAP_BLENDING_MULTIPLY";break;case gu:t="ENVMAP_BLENDING_MIX";break;case xu:t="ENVMAP_BLENDING_ADD";break}return t}function r1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function o1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,h=e1(e),u=n1(e),f=i1(e),p=s1(e),a=r1(e),l=Yg(e),d=$g(r),x=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(g=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",a?"#define CUBEUV_TEXEL_WIDTH "+a.texelWidth:"",a?"#define CUBEUV_TEXEL_HEIGHT "+a.texelHeight:"",a?"#define CUBEUV_MAX_MIP "+a.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?$t.tonemapping_pars_fragment:"",e.toneMapping!==ai?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=Ic(o),o=sf(o,e),o=rf(o,e),c=Ic(c),c=sf(c,e),c=rf(c,e),o=of(o),c=of(c),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,b=y+m+c,A=tf(s,s.VERTEX_SHADER,_),S=tf(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(A)||"",V=s.getShaderInfoLog(S)||"",G=D.trim(),L=O.trim(),q=V.trim(),k=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,S);else{let j=nf(s,A,"vertex"),yt=nf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+j+`
`+yt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(L===""||q==="")&&(Y=!1);Y&&(C.diagnostics={runnable:k,programLog:G,vertexShader:{log:L,prefix:g},fragmentShader:{log:q,prefix:m}})}s.deleteShader(A),s.deleteShader(S),T=new Ws(s,x),v=Zg(s,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,kg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=S,this}var a1=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lc(t),e.set(t,i)),i}},Lc=class{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}};function l1(n,t,e,i,s,r,o){let c=new Ds,h=new Pc,u=new Set,f=[],p=s.logarithmicDepthBuffer,a=s.vertexTextures,l=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return u.add(v),v===0?"uv":`uv${v}`}function g(v,M,C,D,O){let V=D.fog,G=O.geometry,L=v.isMeshStandardMaterial?D.environment:null,q=(v.isMeshStandardMaterial?e:t).get(v.envMap||L),k=q&&q.mapping===kr?q.image.height:null,Y=d[v.type];v.precision!==null&&(l=s.getMaxPrecision(v.precision),l!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",l,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=j!==void 0?j.length:0,Lt=0;G.morphAttributes.position!==void 0&&(Lt=1),G.morphAttributes.normal!==void 0&&(Lt=2),G.morphAttributes.color!==void 0&&(Lt=3);let wt,Qt,ee,K;if(Y){let ae=Wn[Y];wt=ae.vertexShader,Qt=ae.fragmentShader}else wt=v.vertexShader,Qt=v.fragmentShader,h.update(v),ee=h.getVertexShaderID(v),K=h.getFragmentShaderID(v);let tt=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),kt=O.isInstancedMesh===!0,Ct=O.isBatchedMesh===!0,te=!!v.map,We=!!v.matcap,P=!!q,ye=!!v.aoMap,Xt=!!v.lightMap,Bt=!!v.bumpMap,Mt=!!v.normalMap,ve=!!v.displacementMap,St=!!v.emissiveMap,Yt=!!v.metalnessMap,Be=!!v.roughnessMap,Ae=v.anisotropy>0,I=v.clearcoat>0,w=v.dispersion>0,H=v.iridescence>0,Z=v.sheen>0,et=v.transmission>0,$=Ae&&!!v.anisotropyMap,Rt=I&&!!v.clearcoatMap,lt=I&&!!v.clearcoatNormalMap,Et=I&&!!v.clearcoatRoughnessMap,Tt=H&&!!v.iridescenceMap,st=H&&!!v.iridescenceThicknessMap,dt=Z&&!!v.sheenColorMap,Ot=Z&&!!v.sheenRoughnessMap,At=!!v.specularMap,ut=!!v.specularColorMap,qt=!!v.specularIntensityMap,F=et&&!!v.transmissionMap,rt=et&&!!v.thicknessMap,ct=!!v.gradientMap,_t=!!v.alphaMap,nt=v.alphaTest>0,Q=!!v.alphaHash,bt=!!v.extensions,Wt=ai;v.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let me={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:wt,fragmentShader:Qt,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:l,batching:Ct,batchingColor:Ct&&O._colorsTexture!==null,instancing:kt,instancingColor:kt&&O.instanceColor!==null,instancingMorph:kt&&O.morphTexture!==null,supportsVertexTextures:a,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Wi,alphaToCoverage:!!v.alphaToCoverage,map:te,matcap:We,envMap:P,envMapMode:P&&q.mapping,envMapCubeUVHeight:k,aoMap:ye,lightMap:Xt,bumpMap:Bt,normalMap:Mt,displacementMap:a&&ve,emissiveMap:St,normalMapObjectSpace:Mt&&v.normalMapType===Au,normalMapTangentSpace:Mt&&v.normalMapType===Za,metalnessMap:Yt,roughnessMap:Be,anisotropy:Ae,anisotropyMap:$,clearcoat:I,clearcoatMap:Rt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Et,dispersion:w,iridescence:H,iridescenceMap:Tt,iridescenceThicknessMap:st,sheen:Z,sheenColorMap:dt,sheenRoughnessMap:Ot,specularMap:At,specularColorMap:ut,specularIntensityMap:qt,transmission:et,transmissionMap:F,thicknessMap:rt,gradientMap:ct,opaque:v.transparent===!1&&v.blending===Vi&&v.alphaToCoverage===!1,alphaMap:_t,alphaTest:nt,alphaHash:Q,combine:v.combine,mapUv:te&&x(v.map.channel),aoMapUv:ye&&x(v.aoMap.channel),lightMapUv:Xt&&x(v.lightMap.channel),bumpMapUv:Bt&&x(v.bumpMap.channel),normalMapUv:Mt&&x(v.normalMap.channel),displacementMapUv:ve&&x(v.displacementMap.channel),emissiveMapUv:St&&x(v.emissiveMap.channel),metalnessMapUv:Yt&&x(v.metalnessMap.channel),roughnessMapUv:Be&&x(v.roughnessMap.channel),anisotropyMapUv:$&&x(v.anisotropyMap.channel),clearcoatMapUv:Rt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(v.sheenRoughnessMap.channel),specularMapUv:At&&x(v.specularMap.channel),specularColorMapUv:ut&&x(v.specularColorMap.channel),specularIntensityMapUv:qt&&x(v.specularIntensityMap.channel),transmissionMapUv:F&&x(v.transmissionMap.channel),thicknessMapUv:rt&&x(v.thicknessMap.channel),alphaMapUv:_t&&x(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Mt||Ae),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(te||_t),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:xt,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:te&&v.map.isVideoTexture===!0&&ne.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:St&&v.emissiveMap.isVideoTexture===!0&&ne.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===He,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:bt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&v.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return me.vertexUv1s=u.has(1),me.vertexUv2s=u.has(2),me.vertexUv3s=u.has(3),u.clear(),me}function m(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(y(M,v),_(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function y(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function _(v,M){c.disableAll(),M.supportsVertexTextures&&c.enable(0),M.instancing&&c.enable(1),M.instancingColor&&c.enable(2),M.instancingMorph&&c.enable(3),M.matcap&&c.enable(4),M.envMap&&c.enable(5),M.normalMapObjectSpace&&c.enable(6),M.normalMapTangentSpace&&c.enable(7),M.clearcoat&&c.enable(8),M.iridescence&&c.enable(9),M.alphaTest&&c.enable(10),M.vertexColors&&c.enable(11),M.vertexAlphas&&c.enable(12),M.vertexUv1s&&c.enable(13),M.vertexUv2s&&c.enable(14),M.vertexUv3s&&c.enable(15),M.vertexTangents&&c.enable(16),M.anisotropy&&c.enable(17),M.alphaHash&&c.enable(18),M.batching&&c.enable(19),M.dispersion&&c.enable(20),M.batchingColor&&c.enable(21),M.gradientMap&&c.enable(22),v.push(c.mask),c.disableAll(),M.fog&&c.enable(0),M.useFog&&c.enable(1),M.flatShading&&c.enable(2),M.logarithmicDepthBuffer&&c.enable(3),M.reversedDepthBuffer&&c.enable(4),M.skinning&&c.enable(5),M.morphTargets&&c.enable(6),M.morphNormals&&c.enable(7),M.morphColors&&c.enable(8),M.premultipliedAlpha&&c.enable(9),M.shadowMapEnabled&&c.enable(10),M.doubleSided&&c.enable(11),M.flipSided&&c.enable(12),M.useDepthPacking&&c.enable(13),M.dithering&&c.enable(14),M.transmission&&c.enable(15),M.sheen&&c.enable(16),M.opaque&&c.enable(17),M.pointsUvs&&c.enable(18),M.decodeVideoTexture&&c.enable(19),M.decodeVideoTextureEmissive&&c.enable(20),M.alphaToCoverage&&c.enable(21),v.push(c.mask)}function b(v){let M=d[v.type],C;if(M){let D=Wn[M];C=Bu.clone(D.uniforms)}else C=v.uniforms;return C}function A(v,M){let C;for(let D=0,O=f.length;D<O;D++){let V=f[D];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new o1(n,M,v,r),f.push(C)),C}function S(v){if(--v.usedTimes===0){let M=f.indexOf(v);f[M]=f[f.length-1],f.pop(),v.destroy()}}function E(v){h.remove(v)}function T(){h.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:f,dispose:T}}function c1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,h){n.get(o)[c]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function h1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function lf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p,a,l,d,x,g){let m=n[t];return m===void 0?(m={id:p.id,object:p,geometry:a,material:l,groupOrder:d,renderOrder:p.renderOrder,z:x,group:g},n[t]=m):(m.id=p.id,m.object=p,m.geometry=a,m.material=l,m.groupOrder=d,m.renderOrder=p.renderOrder,m.z=x,m.group=g),t++,m}function c(p,a,l,d,x,g){let m=o(p,a,l,d,x,g);l.transmission>0?i.push(m):l.transparent===!0?s.push(m):e.push(m)}function h(p,a,l,d,x,g){let m=o(p,a,l,d,x,g);l.transmission>0?i.unshift(m):l.transparent===!0?s.unshift(m):e.unshift(m)}function u(p,a){e.length>1&&e.sort(p||h1),i.length>1&&i.sort(a||lf),s.length>1&&s.sort(a||lf)}function f(){for(let p=t,a=n.length;p<a;p++){let l=n[p];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:f,sort:u}}function u1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new cf,n.set(i,[o])):s>=r.length?(o=new cf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function f1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function d1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var p1=0;function m1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function g1(n){let t=new f1,e=d1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new U);let s=new U,r=new ie,o=new ie;function c(u){let f=0,p=0,a=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let l=0,d=0,x=0,g=0,m=0,y=0,_=0,b=0,A=0,S=0,E=0;u.sort(m1);for(let v=0,M=u.length;v<M;v++){let C=u[v],D=C.color,O=C.intensity,V=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=D.r*O,p+=D.g*O,a+=D.b*O;else if(C.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(C.sh.coefficients[L],O);E++}else if(C.isDirectionalLight){let L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,k=e.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.directionalShadow[l]=k,i.directionalShadowMap[l]=G,i.directionalShadowMatrix[l]=C.shadow.matrix,y++}i.directional[l]=L,l++}else if(C.isSpotLight){let L=t.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(D).multiplyScalar(O),L.distance=V,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,i.spot[x]=L;let q=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,q.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[x]=q.matrix,C.castShadow){let k=e.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=G,b++}x++}else if(C.isRectAreaLight){let L=t.get(C);L.color.copy(D).multiplyScalar(O),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=L,g++}else if(C.isPointLight){let L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){let q=C.shadow,k=e.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,i.pointShadow[d]=k,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=C.shadow.matrix,_++}i.point[d]=L,d++}else if(C.isHemisphereLight){let L=t.get(C);L.skyColor.copy(C.color).multiplyScalar(O),L.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[m]=L,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=a;let T=i.hash;(T.directionalLength!==l||T.pointLength!==d||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==y||T.numPointShadows!==_||T.numSpotShadows!==b||T.numSpotMaps!==A||T.numLightProbes!==E)&&(i.directional.length=l,i.spot.length=x,i.rectArea.length=g,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,T.directionalLength=l,T.pointLength=d,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=y,T.numPointShadows=_,T.numSpotShadows=b,T.numSpotMaps=A,T.numLightProbes=E,i.version=p1++)}function h(u,f){let p=0,a=0,l=0,d=0,x=0,g=f.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){let _=u[m];if(_.isDirectionalLight){let b=i.directional[p];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(_.isSpotLight){let b=i.spot[l];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),l++}else if(_.isRectAreaLight){let b=i.rectArea[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),d++}else if(_.isPointLight){let b=i.point[a];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a++}else if(_.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:c,setupView:h,state:i}}function hf(n){let t=new g1(n),e=[],i=[];function s(f){u.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function c(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o}}function x1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new hf(n),t.set(s,[c])):r>=o.length?(c=new hf(n),o.push(c)):c=o[r],c}function i(){t=new WeakMap}return{get:e,dispose:i}}var _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`;function v1(n,t,e){let i=new Ns,s=new Ft,r=new Ft,o=new oe,c=new Go({depthPacking:Tu}),h=new Wo,u={},f=e.maxTextureSize,p={[ni]:tn,[tn]:ni,[He]:He},a=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:_1,fragmentShader:y1}),l=a.clone();l.defines.HORIZONTAL_PASS=1;let d=new Re;d.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(d,a),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let m=this.type;this.render=function(S,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let v=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ri),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=m!==Vn&&this.type===Vn,V=m===Vn&&this.type!==Vn;for(let G=0,L=S.length;G<L;G++){let q=S[G],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||O===!0||V===!0){let yt=this.type!==Vn?{minFilter:rn,magFilter:rn}:{};k.map!==null&&k.map.dispose(),k.map=new Sn(s.x,s.y,yt),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let j=k.getViewportCount();for(let yt=0;yt<j;yt++){let Lt=k.getViewport(yt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),D.viewport(o),k.updateMatrices(q,yt),i=k.getFrustum(),b(E,T,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===Vn&&y(k,T),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(v,M,C)};function y(S,E){let T=t.update(x);a.defines.VSM_SAMPLES!==S.blurSamples&&(a.defines.VSM_SAMPLES=S.blurSamples,l.defines.VSM_SAMPLES=S.blurSamples,a.needsUpdate=!0,l.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Sn(s.x,s.y)),a.uniforms.shadow_pass.value=S.map.texture,a.uniforms.resolution.value=S.mapSize,a.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,T,a,x,null),l.uniforms.shadow_pass.value=S.mapPass.texture,l.uniforms.resolution.value=S.mapSize,l.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,T,l,x,null)}function _(S,E,T,v){let M=null,C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?h:c,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=M.uuid,O=E.uuid,V=u[D];V===void 0&&(V={},u[D]=V);let G=V[O];G===void 0&&(G=M.clone(),V[O]=G,E.addEventListener("dispose",A)),M=G}if(M.visible=E.visible,M.wireframe=E.wireframe,v===Vn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:p[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=n.properties.get(M);D.light=T}return M}function b(S,E,T,v,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Vn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let O=t.update(S),V=S.material;if(Array.isArray(V)){let G=O.groups;for(let L=0,q=G.length;L<q;L++){let k=G[L],Y=V[k.materialIndex];if(Y&&Y.visible){let j=_(S,Y,v,M);S.onBeforeShadow(n,S,E,T,O,j,k),n.renderBufferDirect(T,null,O,j,S,k),S.onAfterShadow(n,S,E,T,O,j,k)}}}else if(V.visible){let G=_(S,V,v,M);S.onBeforeShadow(n,S,E,T,O,G,null),n.renderBufferDirect(T,null,O,G,S,null),S.onAfterShadow(n,S,E,T,O,G,null)}}let D=S.children;for(let O=0,V=D.length;O<V;O++)b(D[O],E,T,v,M)}function A(S){S.target.removeEventListener("dispose",A);for(let T in u){let v=u[T],M=S.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var b1={[na]:ia,[sa]:aa,[ra]:la,[Gi]:oa,[ia]:na,[aa]:sa,[la]:ra,[oa]:Gi};function M1(n,t){function e(){let F=!1,rt=new oe,ct=null,_t=new oe(0,0,0,0);return{setMask:function(nt){ct!==nt&&!F&&(n.colorMask(nt,nt,nt,nt),ct=nt)},setLocked:function(nt){F=nt},setClear:function(nt,Q,bt,Wt,me){me===!0&&(nt*=Wt,Q*=Wt,bt*=Wt),rt.set(nt,Q,bt,Wt),_t.equals(rt)===!1&&(n.clearColor(nt,Q,bt,Wt),_t.copy(rt))},reset:function(){F=!1,ct=null,_t.set(-1,0,0,0)}}}function i(){let F=!1,rt=!1,ct=null,_t=null,nt=null;return{setReversed:function(Q){if(rt!==Q){let bt=t.get("EXT_clip_control");Q?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),rt=Q;let Wt=nt;nt=null,this.setClear(Wt)}},getReversed:function(){return rt},setTest:function(Q){Q?tt(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(Q){ct!==Q&&!F&&(n.depthMask(Q),ct=Q)},setFunc:function(Q){if(rt&&(Q=b1[Q]),_t!==Q){switch(Q){case na:n.depthFunc(n.NEVER);break;case ia:n.depthFunc(n.ALWAYS);break;case sa:n.depthFunc(n.LESS);break;case Gi:n.depthFunc(n.LEQUAL);break;case ra:n.depthFunc(n.EQUAL);break;case oa:n.depthFunc(n.GEQUAL);break;case aa:n.depthFunc(n.GREATER);break;case la:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Q}},setLocked:function(Q){F=Q},setClear:function(Q){nt!==Q&&(rt&&(Q=1-Q),n.clearDepth(Q),nt=Q)},reset:function(){F=!1,ct=null,_t=null,nt=null,rt=!1}}}function s(){let F=!1,rt=null,ct=null,_t=null,nt=null,Q=null,bt=null,Wt=null,me=null;return{setTest:function(ae){F||(ae?tt(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(ae){rt!==ae&&!F&&(n.stencilMask(ae),rt=ae)},setFunc:function(ae,Yn,On){(ct!==ae||_t!==Yn||nt!==On)&&(n.stencilFunc(ae,Yn,On),ct=ae,_t=Yn,nt=On)},setOp:function(ae,Yn,On){(Q!==ae||bt!==Yn||Wt!==On)&&(n.stencilOp(ae,Yn,On),Q=ae,bt=Yn,Wt=On)},setLocked:function(ae){F=ae},setClear:function(ae){me!==ae&&(n.clearStencil(ae),me=ae)},reset:function(){F=!1,rt=null,ct=null,_t=null,nt=null,Q=null,bt=null,Wt=null,me=null}}}let r=new e,o=new i,c=new s,h=new WeakMap,u=new WeakMap,f={},p={},a=new WeakMap,l=[],d=null,x=!1,g=null,m=null,y=null,_=null,b=null,A=null,S=null,E=new It(0,0,0),T=0,v=!1,M=null,C=null,D=null,O=null,V=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=q>=2);let Y=null,j={},yt=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),wt=new oe().fromArray(yt),Qt=new oe().fromArray(Lt);function ee(F,rt,ct,_t){let nt=new Uint8Array(4),Q=n.createTexture();n.bindTexture(F,Q),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<ct;bt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(rt+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return Q}let K={};K[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Gi),Bt(!1),Mt(nc),tt(n.CULL_FACE),ye(ri);function tt(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function xt(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function kt(F,rt){return p[F]!==rt?(n.bindFramebuffer(F,rt),p[F]=rt,F===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=rt),F===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ct(F,rt){let ct=l,_t=!1;if(F){ct=a.get(rt),ct===void 0&&(ct=[],a.set(rt,ct));let nt=F.textures;if(ct.length!==nt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,bt=nt.length;Q<bt;Q++)ct[Q]=n.COLOR_ATTACHMENT0+Q;ct.length=nt.length,_t=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,_t=!0);_t&&n.drawBuffers(ct)}function te(F){return d!==F?(n.useProgram(F),d=F,!0):!1}let We={[vi]:n.FUNC_ADD,[Qh]:n.FUNC_SUBTRACT,[tu]:n.FUNC_REVERSE_SUBTRACT};We[eu]=n.MIN,We[nu]=n.MAX;let P={[iu]:n.ZERO,[su]:n.ONE,[ru]:n.SRC_COLOR,[Io]:n.SRC_ALPHA,[uu]:n.SRC_ALPHA_SATURATE,[cu]:n.DST_COLOR,[au]:n.DST_ALPHA,[ou]:n.ONE_MINUS_SRC_COLOR,[Po]:n.ONE_MINUS_SRC_ALPHA,[hu]:n.ONE_MINUS_DST_COLOR,[lu]:n.ONE_MINUS_DST_ALPHA,[fu]:n.CONSTANT_COLOR,[du]:n.ONE_MINUS_CONSTANT_COLOR,[pu]:n.CONSTANT_ALPHA,[mu]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(F,rt,ct,_t,nt,Q,bt,Wt,me,ae){if(F===ri){x===!0&&(xt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),F!==jh){if(F!==g||ae!==v){if((m!==vi||b!==vi)&&(n.blendEquation(n.FUNC_ADD),m=vi,b=vi),ae)switch(F){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFunc(n.ONE,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,A=null,S=null,E.set(0,0,0),T=0,g=F,v=ae}return}nt=nt||rt,Q=Q||ct,bt=bt||_t,(rt!==m||nt!==b)&&(n.blendEquationSeparate(We[rt],We[nt]),m=rt,b=nt),(ct!==y||_t!==_||Q!==A||bt!==S)&&(n.blendFuncSeparate(P[ct],P[_t],P[Q],P[bt]),y=ct,_=_t,A=Q,S=bt),(Wt.equals(E)===!1||me!==T)&&(n.blendColor(Wt.r,Wt.g,Wt.b,me),E.copy(Wt),T=me),g=F,v=!1}function Xt(F,rt){F.side===He?xt(n.CULL_FACE):tt(n.CULL_FACE);let ct=F.side===tn;rt&&(ct=!ct),Bt(ct),F.blending===Vi&&F.transparent===!1?ye(ri):ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let _t=F.stencilWrite;c.setTest(_t),_t&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),St(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function Mt(F){F!==Zh?(tt(n.CULL_FACE),F!==C&&(F===nc?n.cullFace(n.BACK):F===Jh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),C=F}function ve(F){F!==D&&(L&&n.lineWidth(F),D=F)}function St(F,rt,ct){F?(tt(n.POLYGON_OFFSET_FILL),(O!==rt||V!==ct)&&(n.polygonOffset(rt,ct),O=rt,V=ct)):xt(n.POLYGON_OFFSET_FILL)}function Yt(F){F?tt(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function Be(F){F===void 0&&(F=n.TEXTURE0+G-1),Y!==F&&(n.activeTexture(F),Y=F)}function Ae(F,rt,ct){ct===void 0&&(Y===null?ct=n.TEXTURE0+G-1:ct=Y);let _t=j[ct];_t===void 0&&(_t={type:void 0,texture:void 0},j[ct]=_t),(_t.type!==F||_t.texture!==rt)&&(Y!==ct&&(n.activeTexture(ct),Y=ct),n.bindTexture(F,rt||K[F]),_t.type=F,_t.texture=rt)}function I(){let F=j[Y];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(F){wt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),wt.copy(F))}function Ot(F){Qt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Qt.copy(F))}function At(F,rt){let ct=u.get(rt);ct===void 0&&(ct=new WeakMap,u.set(rt,ct));let _t=ct.get(F);_t===void 0&&(_t=n.getUniformBlockIndex(rt,F.name),ct.set(F,_t))}function ut(F,rt){let _t=u.get(rt).get(F);h.get(rt)!==_t&&(n.uniformBlockBinding(rt,_t,F.__bindingPointIndex),h.set(rt,_t))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},Y=null,j={},p={},a=new WeakMap,l=[],d=null,x=!1,g=null,m=null,y=null,_=null,b=null,A=null,S=null,E=new It(0,0,0),T=0,v=!1,M=null,C=null,D=null,O=null,V=null,wt.set(0,0,n.canvas.width,n.canvas.height),Qt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:tt,disable:xt,bindFramebuffer:kt,drawBuffers:Ct,useProgram:te,setBlending:ye,setMaterial:Xt,setFlipSided:Bt,setCullFace:Mt,setLineWidth:ve,setPolygonOffset:St,setScissorTest:Yt,activeTexture:Be,bindTexture:Ae,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:Tt,texImage3D:st,updateUBOMapping:At,uniformBlockBinding:ut,texStorage2D:lt,texStorage3D:Et,texSubImage2D:Z,texSubImage3D:et,compressedTexSubImage2D:$,compressedTexSubImage3D:Rt,scissor:dt,viewport:Ot,reset:qt}}function S1(n,t,e,i,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ft,f=new WeakMap,p,a=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,w){return l?new OffscreenCanvas(I,w):Cs("canvas")}function x(I,w,H){let Z=1,et=Ae(I);if((et.width>H||et.height>H)&&(Z=H/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(Z*et.width),Rt=Math.floor(Z*et.height);p===void 0&&(p=d($,Rt));let lt=w?d($,Rt):p;return lt.width=$,lt.height=Rt,lt.getContext("2d").drawImage(I,0,0,$,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Rt+")."),lt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,w,H,Z,et=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=w;if(w===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),w===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),w===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),w===n.RGBA){let Rt=et?xr:ne.getTransfer(Z);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Rt===le?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function b(I,w){let H;return I?w===null||w===Ci||w===ks?H=n.DEPTH24_STENCIL8:w===Dn?H=n.DEPTH32F_STENCIL8:w===zs&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ci||w===ks?H=n.DEPTH_COMPONENT24:w===Dn?H=n.DEPTH_COMPONENT32F:w===zs&&(H=n.DEPTH_COMPONENT16),H}function A(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==Ye?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),T(w),w.isVideoTexture&&f.delete(w)}function E(I){let w=I.target;w.removeEventListener("dispose",E),M(w)}function T(I){let w=i.get(I);if(w.__webglInit===void 0)return;let H=I.source,Z=a.get(H);if(Z){let et=Z[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&v(I),Object.keys(Z).length===0&&a.delete(H)}i.remove(I)}function v(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let H=I.source,Z=a.get(H);delete Z[w.__cacheKey],o.memory.textures--}function M(I){let w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let et=0;et<w.__webglFramebuffer[Z].length;et++)n.deleteFramebuffer(w.__webglFramebuffer[Z][et]);else n.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[Z]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=I.textures;for(let Z=0,et=H.length;Z<et;Z++){let $=i.get(H[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[Z])}i.remove(I)}let C=0;function D(){C=0}function O(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function V(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function G(I,w){let H=i.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,I,w);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function L(I,w){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){K(H,I,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function q(I,w){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){K(H,I,w);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function k(I,w){let H=i.get(I);if(I.version>0&&H.__version!==I.version){tt(H,I,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}let Y={[bi]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[Lo]:n.MIRRORED_REPEAT},j={[rn]:n.NEAREST,[Eu]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[da]:n.LINEAR_MIPMAP_NEAREST,[Gn]:n.LINEAR_MIPMAP_LINEAR},yt={[Ru]:n.NEVER,[Uu]:n.ALWAYS,[Cu]:n.LESS,[pc]:n.LEQUAL,[Iu]:n.EQUAL,[Du]:n.GEQUAL,[Pu]:n.GREATER,[Lu]:n.NOTEQUAL};function Lt(I,w){if(w.type===Dn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ye||w.magFilter===da||w.magFilter===Hr||w.magFilter===Gn||w.minFilter===Ye||w.minFilter===da||w.minFilter===Hr||w.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Y[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Y[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Y[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,j[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===rn||w.minFilter!==Hr&&w.minFilter!==Gn||w.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function wt(I,w){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let Z=w.source,et=a.get(Z);et===void 0&&(et={},a.set(Z,et));let $=V(w);if($!==I.__cacheKey){et[$]===void 0&&(et[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[$].usedTimes++;let Rt=et[I.__cacheKey];Rt!==void 0&&(et[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&v(w)),I.__cacheKey=$,I.__webglTexture=et[$].texture}return H}function Qt(I,w,H){return Math.floor(Math.floor(I/H)/w)}function ee(I,w,H,Z){let $=I.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,H,Z,w.data);else{$.sort((st,dt)=>st.start-dt.start);let Rt=0;for(let st=1;st<$.length;st++){let dt=$[Rt],Ot=$[st],At=dt.start+dt.count,ut=Qt(Ot.start,w.width,4),qt=Qt(dt.start,w.width,4);Ot.start<=At+1&&ut===qt&&Qt(Ot.start+Ot.count-1,w.width,4)===ut?dt.count=Math.max(dt.count,Ot.start+Ot.count-dt.start):(++Rt,$[Rt]=Ot)}$.length=Rt+1;let lt=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),Tt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let st=0,dt=$.length;st<dt;st++){let Ot=$[st],At=Math.floor(Ot.start/4),ut=Math.ceil(Ot.count/4),qt=At%w.width,F=Math.floor(At/w.width),rt=ut,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,qt,F,rt,ct,H,Z,w.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function K(I,w,H){let Z=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=n.TEXTURE_3D);let et=wt(I,w),$=w.source;e.bindTexture(Z,I.__webglTexture,n.TEXTURE0+H);let Rt=i.get($);if($.version!==Rt.__version||et===!0){e.activeTexture(n.TEXTURE0+H);let lt=ne.getPrimaries(ne.workingColorSpace),Et=w.colorSpace===ci?null:ne.getPrimaries(w.colorSpace),Tt=w.colorSpace===ci||lt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let st=x(w.image,!1,s.maxTextureSize);st=Be(w,st);let dt=r.convert(w.format,w.colorSpace),Ot=r.convert(w.type),At=_(w.internalFormat,dt,Ot,w.colorSpace,w.isVideoTexture);Lt(Z,w);let ut,qt=w.mipmaps,F=w.isVideoTexture!==!0,rt=Rt.__version===void 0||et===!0,ct=$.dataReady,_t=A(w,st);if(w.isDepthTexture)At=b(w.format===Hs,w.type),rt&&(F?e.texStorage2D(n.TEXTURE_2D,1,At,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,At,st.width,st.height,0,dt,Ot,null));else if(w.isDataTexture)if(qt.length>0){F&&rt&&e.texStorage2D(n.TEXTURE_2D,_t,At,qt[0].width,qt[0].height);for(let nt=0,Q=qt.length;nt<Q;nt++)ut=qt[nt],F?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,dt,Ot,ut.data):e.texImage2D(n.TEXTURE_2D,nt,At,ut.width,ut.height,0,dt,Ot,ut.data);w.generateMipmaps=!1}else F?(rt&&e.texStorage2D(n.TEXTURE_2D,_t,At,st.width,st.height),ct&&ee(w,st,dt,Ot)):e.texImage2D(n.TEXTURE_2D,0,At,st.width,st.height,0,dt,Ot,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,At,qt[0].width,qt[0].height,st.depth);for(let nt=0,Q=qt.length;nt<Q;nt++)if(ut=qt[nt],w.format!==en)if(dt!==null)if(F){if(ct)if(w.layerUpdates.size>0){let bt=vc(ut.width,ut.height,w.format,w.type);for(let Wt of w.layerUpdates){let me=ut.data.subarray(Wt*bt/ut.data.BYTES_PER_ELEMENT,(Wt+1)*bt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Wt,ut.width,ut.height,1,dt,me)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,st.depth,dt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,At,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,st.depth,dt,Ot,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,At,ut.width,ut.height,st.depth,0,dt,Ot,ut.data)}else{F&&rt&&e.texStorage2D(n.TEXTURE_2D,_t,At,qt[0].width,qt[0].height);for(let nt=0,Q=qt.length;nt<Q;nt++)ut=qt[nt],w.format!==en?dt!==null?F?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,At,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,dt,Ot,ut.data):e.texImage2D(n.TEXTURE_2D,nt,At,ut.width,ut.height,0,dt,Ot,ut.data)}else if(w.isDataArrayTexture)if(F){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,At,st.width,st.height,st.depth),ct)if(w.layerUpdates.size>0){let nt=vc(st.width,st.height,w.format,w.type);for(let Q of w.layerUpdates){let bt=st.data.subarray(Q*nt/st.data.BYTES_PER_ELEMENT,(Q+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,dt,Ot,bt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,Ot,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,st.width,st.height,st.depth,0,dt,Ot,st.data);else if(w.isData3DTexture)F?(rt&&e.texStorage3D(n.TEXTURE_3D,_t,At,st.width,st.height,st.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,Ot,st.data)):e.texImage3D(n.TEXTURE_3D,0,At,st.width,st.height,st.depth,0,dt,Ot,st.data);else if(w.isFramebufferTexture){if(rt)if(F)e.texStorage2D(n.TEXTURE_2D,_t,At,st.width,st.height);else{let nt=st.width,Q=st.height;for(let bt=0;bt<_t;bt++)e.texImage2D(n.TEXTURE_2D,bt,At,nt,Q,0,dt,Ot,null),nt>>=1,Q>>=1}}else if(qt.length>0){if(F&&rt){let nt=Ae(qt[0]);e.texStorage2D(n.TEXTURE_2D,_t,At,nt.width,nt.height)}for(let nt=0,Q=qt.length;nt<Q;nt++)ut=qt[nt],F?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,dt,Ot,ut):e.texImage2D(n.TEXTURE_2D,nt,At,dt,Ot,ut);w.generateMipmaps=!1}else if(F){if(rt){let nt=Ae(st);e.texStorage2D(n.TEXTURE_2D,_t,At,nt.width,nt.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ot,st)}else e.texImage2D(n.TEXTURE_2D,0,At,dt,Ot,st);g(w)&&m(Z),Rt.__version=$.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function tt(I,w,H){if(w.image.length!==6)return;let Z=wt(I,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let $=i.get(et);if(et.version!==$.__version||Z===!0){e.activeTexture(n.TEXTURE0+H);let Rt=ne.getPrimaries(ne.workingColorSpace),lt=w.colorSpace===ci?null:ne.getPrimaries(w.colorSpace),Et=w.colorSpace===ci||Rt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Tt=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,dt=[];for(let Q=0;Q<6;Q++)!Tt&&!st?dt[Q]=x(w.image[Q],!0,s.maxCubemapSize):dt[Q]=st?w.image[Q].image:w.image[Q],dt[Q]=Be(w,dt[Q]);let Ot=dt[0],At=r.convert(w.format,w.colorSpace),ut=r.convert(w.type),qt=_(w.internalFormat,At,ut,w.colorSpace),F=w.isVideoTexture!==!0,rt=$.__version===void 0||Z===!0,ct=et.dataReady,_t=A(w,Ot);Lt(n.TEXTURE_CUBE_MAP,w);let nt;if(Tt){F&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,qt,Ot.width,Ot.height);for(let Q=0;Q<6;Q++){nt=dt[Q].mipmaps;for(let bt=0;bt<nt.length;bt++){let Wt=nt[bt];w.format!==en?At!==null?F?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,0,0,Wt.width,Wt.height,At,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,qt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,0,0,Wt.width,Wt.height,At,ut,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,qt,Wt.width,Wt.height,0,At,ut,Wt.data)}}}else{if(nt=w.mipmaps,F&&rt){nt.length>0&&_t++;let Q=Ae(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,dt[Q].width,dt[Q].height,At,ut,dt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,dt[Q].width,dt[Q].height,0,At,ut,dt[Q].data);for(let bt=0;bt<nt.length;bt++){let me=nt[bt].image[Q].image;F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,0,0,me.width,me.height,At,ut,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,qt,me.width,me.height,0,At,ut,me.data)}}else{F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,At,ut,dt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,At,ut,dt[Q]);for(let bt=0;bt<nt.length;bt++){let Wt=nt[bt];F?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,0,0,At,ut,Wt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,qt,At,ut,Wt.image[Q])}}}g(w)&&m(n.TEXTURE_CUBE_MAP),$.__version=et.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function xt(I,w,H,Z,et,$){let Rt=r.convert(H.format,H.colorSpace),lt=r.convert(H.type),Et=_(H.internalFormat,Rt,lt,H.colorSpace),Tt=i.get(w),st=i.get(H);if(st.__renderTarget=w,!Tt.__hasExternalTextures){let dt=Math.max(1,w.width>>$),Ot=Math.max(1,w.height>>$);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,$,Et,dt,Ot,w.depth,0,Rt,lt,null):e.texImage2D(et,$,Et,dt,Ot,0,Rt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),St(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,et,st.__webglTexture,0,ve(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,et,st.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(I,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let Z=w.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,$=b(w.stencilBuffer,et),Rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=ve(w);St(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,$,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,I)}else{let Z=w.textures;for(let et=0;et<Z.length;et++){let $=Z[et],Rt=r.convert($.format,$.colorSpace),lt=r.convert($.type),Et=_($.internalFormat,Rt,lt,$.colorSpace),Tt=ve(w);H&&St(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,Et,w.width,w.height):St(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,Et,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Et,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let et=Z.__webglTexture,$=ve(w);if(w.depthTexture.format===Rs)St(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(w.depthTexture.format===Hs)St(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function te(I){let w=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=Z}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?Ct(w.__webglFramebuffer[0],I):Ct(w.__webglFramebuffer,I)}else if(H){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=n.createRenderbuffer(),kt(w.__webglDepthbuffer[Z],I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,$)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),kt(w.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function We(I,w,H){let Z=i.get(I);w!==void 0&&xt(Z.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&te(I)}function P(I){let w=I.texture,H=i.get(I),Z=i.get(w);I.addEventListener("dispose",E);let et=I.textures,$=I.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=w.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[lt]=[];for(let Et=0;Et<w.mipmaps.length;Et++)H.__webglFramebuffer[lt][Et]=n.createFramebuffer()}else H.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)H.__webglFramebuffer[lt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let lt=0,Et=et.length;lt<Et;lt++){let Tt=i.get(et[lt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&St(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let lt=0;lt<et.length;lt++){let Et=et[lt];H.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[lt]);let Tt=r.convert(Et.format,Et.colorSpace),st=r.convert(Et.type),dt=_(Et.internalFormat,Tt,st,Et.colorSpace,I.isXRRenderTarget===!0),Ot=ve(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,dt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,H.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,w);for(let lt=0;lt<6;lt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)xt(H.__webglFramebuffer[lt][Et],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et);else xt(H.__webglFramebuffer[lt],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let lt=0,Et=et.length;lt<Et;lt++){let Tt=et[lt],st=i.get(Tt),dt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),Lt(dt,Tt),xt(H.__webglFramebuffer,I,Tt,n.COLOR_ATTACHMENT0+lt,dt,0),g(Tt)&&m(dt)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(lt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,Z.__webglTexture),Lt(lt,w),w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)xt(H.__webglFramebuffer[Et],I,w,n.COLOR_ATTACHMENT0,lt,Et);else xt(H.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,lt,0);g(w)&&m(lt),e.unbindTexture()}I.depthBuffer&&te(I)}function ye(I){let w=I.textures;for(let H=0,Z=w.length;H<Z;H++){let et=w[H];if(g(et)){let $=y(I),Rt=i.get(et).__webglTexture;e.bindTexture($,Rt),m($),e.unbindTexture()}}}let Xt=[],Bt=[];function Mt(I){if(I.samples>0){if(St(I)===!1){let w=I.textures,H=I.width,Z=I.height,et=n.COLOR_BUFFER_BIT,$=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(I),lt=w.length>1;if(lt)for(let Tt=0;Tt<w.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Et=I.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<w.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let st=i.get(w[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,H,Z,0,0,H,Z,et,n.NEAREST),h===!0&&(Xt.length=0,Bt.length=0,Xt.push(n.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Xt.push($),Bt.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Bt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Tt=0;Tt<w.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let st=i.get(w[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ve(I){return Math.min(s.maxSamples,I.samples)}function St(I){let w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Yt(I){let w=o.render.frame;f.get(I)!==w&&(f.set(I,w),I.update())}function Be(I,w){let H=I.colorSpace,Z=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Wi&&H!==ci&&(ne.getTransfer(H)===le?(Z!==en||et!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=L,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=We,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=St}function E1(n,t){function e(i,s=ci){let r,o=ne.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===ma)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ga)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ac)return n.BYTE;if(i===lc)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===pa)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===uc)return n.ALPHA;if(i===fc)return n.RGB;if(i===en)return n.RGBA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===xa)return n.RED;if(i===_a)return n.RED_INTEGER;if(i===dc)return n.RG;if(i===ya)return n.RG_INTEGER;if(i===va)return n.RGBA_INTEGER;if(i===Vr||i===Gr||i===Wr||i===Xr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ba||i===Ma||i===Sa||i===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wa||i===Ta||i===Aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wa||i===Ta)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ra||i===Ca||i===Ia||i===Pa||i===La||i===Da||i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===za||i===ka||i===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ca)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===La)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ba)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===za)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ha)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Ga||i===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Va)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===$a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T1=`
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

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mn({vertexShader:w1,fragmentShader:T1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends ii{constructor(t,e){super();let i=this,s=null,r=1,o=null,c="local-floor",h=1,u=null,f=null,p=null,a=null,l=null,d=null,x=typeof XRWebGLBinding<"u",g=new Dc,m={},y=e.getContextAttributes(),_=null,b=null,A=[],S=[],E=new Ft,T=null,v=new Le;v.viewport=new oe;let M=new Le;M.viewport=new oe;let C=[v,M],D=new ea,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=A[K];return tt===void 0&&(tt=new Us,A[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=A[K];return tt===void 0&&(tt=new Us,A[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=A[K];return tt===void 0&&(tt=new Us,A[K]=tt),tt.getHandSpace()};function G(K){let tt=S.indexOf(K.inputSource);if(tt===-1)return;let xt=A[tt];xt!==void 0&&(xt.update(K.inputSource,K.frame,u||o),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",q);for(let K=0;K<A.length;K++){let tt=S[K];tt!==null&&(S[K]=null,A[K].disconnect(tt))}O=null,V=null,g.reset();for(let K in m)delete m[K];t.setRenderTarget(_),l=null,a=null,p=null,s=null,b=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){c=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return a!==null?a:l},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",L),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,kt=null,Ct=null;y.depth&&(Ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?Hs:Rs,kt=y.stencil?ks:Ci);let te={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};p=this.getBinding(),a=p.createProjectionLayer(te),s.updateRenderState({layers:[a]}),t.setPixelRatio(1),t.setSize(a.textureWidth,a.textureHeight,!1),b=new Sn(a.textureWidth,a.textureHeight,{format:en,type:xn,depthTexture:new Ir(a.textureWidth,a.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),b=new Sn(l.framebufferWidth,l.framebufferHeight,{format:en,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(c),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(K){for(let tt=0;tt<K.removed.length;tt++){let xt=K.removed[tt],kt=S.indexOf(xt);kt>=0&&(S[kt]=null,A[kt].disconnect(xt))}for(let tt=0;tt<K.added.length;tt++){let xt=K.added[tt],kt=S.indexOf(xt);if(kt===-1){for(let te=0;te<A.length;te++)if(te>=S.length){S.push(xt),kt=te;break}else if(S[te]===null){S[te]=xt,kt=te;break}if(kt===-1)break}let Ct=A[kt];Ct&&Ct.connect(xt)}}let k=new U,Y=new U;function j(K,tt,xt){k.setFromMatrixPosition(tt.matrixWorld),Y.setFromMatrixPosition(xt.matrixWorld);let kt=k.distanceTo(Y),Ct=tt.projectionMatrix.elements,te=xt.projectionMatrix.elements,We=Ct[14]/(Ct[10]-1),P=Ct[14]/(Ct[10]+1),ye=(Ct[9]+1)/Ct[5],Xt=(Ct[9]-1)/Ct[5],Bt=(Ct[8]-1)/Ct[0],Mt=(te[8]+1)/te[0],ve=We*Bt,St=We*Mt,Yt=kt/(-Bt+Mt),Be=Yt*-Bt;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Be),K.translateZ(Yt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ct[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Ae=We+Yt,I=P+Yt,w=ve-Be,H=St+(kt-Be),Z=ye*P/I*Ae,et=Xt*P/I*Ae;K.projectionMatrix.makePerspective(w,H,Z,et,Ae,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function yt(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let tt=K.near,xt=K.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),D.near=M.near=v.near=tt,D.far=M.far=v.far=xt,(O!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,V=D.far),D.layers.mask=K.layers.mask|6,v.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let kt=K.parent,Ct=D.cameras;yt(D,kt);for(let te=0;te<Ct.length;te++)yt(Ct[te],kt);Ct.length===2?j(D,v,M):D.projectionMatrix.copy(v.projectionMatrix),Lt(K,D,kt)};function Lt(K,tt,xt){xt===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=No*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(a===null&&l===null))return h},this.setFoveation=function(K){h=K,a!==null&&(a.fixedFoveation=K),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(K){return m[K]};let wt=null;function Qt(K,tt){if(f=tt.getViewerPose(u||o),d=tt,f!==null){let xt=f.views;l!==null&&(t.setRenderTargetFramebuffer(b,l.framebuffer),t.setRenderTarget(b));let kt=!1;xt.length!==D.cameras.length&&(D.cameras.length=0,kt=!0);for(let P=0;P<xt.length;P++){let ye=xt[P],Xt=null;if(l!==null)Xt=l.getViewport(ye);else{let Mt=p.getViewSubImage(a,ye);Xt=Mt.viewport,P===0&&(t.setRenderTargetTextures(b,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(b))}let Bt=C[P];Bt===void 0&&(Bt=new Le,Bt.layers.enable(P),Bt.viewport=new oe,C[P]=Bt),Bt.matrix.fromArray(ye.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(ye.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),P===0&&(D.matrix.copy(Bt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),kt===!0&&D.cameras.push(Bt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let P=p.getDepthInformation(xt[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let P=0;P<xt.length;P++){let ye=xt[P].camera;if(ye){let Xt=m[ye];Xt||(Xt=new Pr,m[ye]=Xt);let Bt=p.getCameraImage(ye);Xt.sourceTexture=Bt}}}}for(let xt=0;xt<A.length;xt++){let kt=S[xt],Ct=A[xt];kt!==null&&Ct!==void 0&&Ct.update(kt,tt,u||o)}wt&&wt(K,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),d=null}let ee=new uf;ee.setAnimationLoop(Qt),this.setAnimationLoop=function(K){wt=K},this.dispose=function(){}}},ts=new Ve,A1=new ie;function R1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,xc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),a(g,m),m.isMeshPhysicalMaterial&&l(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?h(g,m,y,_):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,b=y.envMapRotation;_&&(g.envMap.value=_,ts.copy(b),ts.x*=-1,ts.y*=-1,ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),g.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(ts)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function h(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function a(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C1(n,t,e,i){let s={},r={},o=[],c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(y,_){let b=_.program;i.uniformBlockBinding(y,b)}function u(y,_){let b=s[y.id];b===void 0&&(d(y),b=f(y),s[y.id]=b,y.addEventListener("dispose",g));let A=_.program;i.updateUBOMapping(y,A);let S=t.render.frame;r[y.id]!==S&&(a(y),r[y.id]=S)}function f(y){let _=p();y.__bindingPointIndex=_;let b=n.createBuffer(),A=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function p(){for(let y=0;y<c;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function a(y){let _=s[y.id],b=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,E=b.length;S<E;S++){let T=Array.isArray(b[S])?b[S]:[b[S]];for(let v=0,M=T.length;v<M;v++){let C=T[v];if(l(C,S,v,A)===!0){let D=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],V=0;for(let G=0;G<O.length;G++){let L=O[G],q=x(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,D+V,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(y,_,b,A){let S=y.value,E=_+"_"+b;if(A[E]===void 0)return typeof S=="number"||typeof S=="boolean"?A[E]=S:A[E]=S.clone(),!0;{let T=A[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return A[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function d(y){let _=y.uniforms,b=0,A=16;for(let E=0,T=_.length;E<T;E++){let v=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,C=v.length;M<C;M++){let D=v[M],O=Array.isArray(D.value)?D.value:[D.value];for(let V=0,G=O.length;V<G;V++){let L=O[V],q=x(L),k=b%A,Y=k%q.boundary,j=k+Y;b+=Y,j!==0&&A-j<q.storage&&(b+=A-j),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=q.storage}}}let S=b%A;return S>0&&(b+=A-S),y.__size=b,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:h,update:u,dispose:m}}var tl=class{constructor(t={}){let{canvas:e=Nu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:a=!1}=t;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=o;let d=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=Pe;let S=0,E=0,T=null,v=-1,M=null,C=new oe,D=new oe,O=null,V=new It(0),G=0,L=e.width,q=e.height,k=1,Y=null,j=null,yt=new oe(0,0,L,q),Lt=new oe(0,0,L,q),wt=!1,Qt=new Ns,ee=!1,K=!1,tt=new ie,xt=new U,kt=new oe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function We(){return T===null?k:1}let P=i;function ye(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",nt,!1),P===null){let B="webgl2";if(P=ye(B,R),P===null)throw ye(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Xt,Bt,Mt,ve,St,Yt,Be,Ae,I,w,H,Z,et,$,Rt,lt,Et,Tt,st,dt,Ot,At,ut,qt;function F(){Xt=new Y0(P),Xt.init(),At=new E1(P,Xt),Bt=new k0(P,Xt,t,At),Mt=new M1(P,Xt),Bt.reversedDepthBuffer&&a&&Mt.buffers.depth.setReversed(!0),ve=new J0(P),St=new c1,Yt=new S1(P,Xt,Mt,St,Bt,At,ve),Be=new V0(b),Ae=new q0(b),I=new np(P),ut=new B0(P,I),w=new $0(P,I,ve,ut),H=new j0(P,w,I,ve),st=new K0(P,Bt,Yt),lt=new H0(St),Z=new l1(b,Be,Ae,Xt,Bt,ut,lt),et=new R1(b,St),$=new u1,Rt=new x1(Xt),Tt=new O0(b,Be,Ae,Mt,H,l,h),Et=new v1(b,H,Bt),qt=new C1(P,ve,Bt,Mt),dt=new z0(P,Xt,ve),Ot=new Z0(P,Xt,ve),ve.programs=Z.programs,b.capabilities=Bt,b.extensions=Xt,b.properties=St,b.renderLists=$,b.shadowMap=Et,b.state=Mt,b.info=ve}F();let rt=new Uc(b,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=Xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(L,q,!1))},this.getSize=function(R){return R.set(L,q)},this.setSize=function(R,B,W=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=R,q=B,e.width=Math.floor(R*k),e.height=Math.floor(B*k),W===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(L*k,q*k).floor()},this.setDrawingBufferSize=function(R,B,W){L=R,q=B,k=W,e.width=Math.floor(R*W),e.height=Math.floor(B*W),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,B,W,X){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,B,W,X),Mt.viewport(C.copy(yt).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(Lt)},this.setScissor=function(R,B,W,X){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,B,W,X),Mt.scissor(D.copy(Lt).multiplyScalar(k).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(R){Mt.setScissorTest(wt=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,W=!0){let X=0;if(R){let z=!1;if(T!==null){let it=T.texture.format;z=it===va||it===ya||it===_a}if(z){let it=T.texture.type,ft=it===xn||it===Ci||it===zs||it===ks||it===ma||it===ga,vt=Tt.getClearColor(),mt=Tt.getClearAlpha(),Nt=vt.r,zt=vt.g,Dt=vt.b;ft?(d[0]=Nt,d[1]=zt,d[2]=Dt,d[3]=mt,P.clearBufferuiv(P.COLOR,0,d)):(x[0]=Nt,x[1]=zt,x[2]=Dt,x[3]=mt,P.clearBufferiv(P.COLOR,0,x))}else X|=P.COLOR_BUFFER_BIT}B&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Tt.dispose(),$.dispose(),Rt.dispose(),St.dispose(),Be.dispose(),Ae.dispose(),H.dispose(),ut.dispose(),qt.dispose(),Z.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",On),rt.removeEventListener("sessionend",mh),Ni.stop()};function ct(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=ve.autoReset,B=Et.enabled,W=Et.autoUpdate,X=Et.needsUpdate,z=Et.type;F(),ve.autoReset=R,Et.enabled=B,Et.autoUpdate=W,Et.needsUpdate=X,Et.type=z}function nt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Q(R){let B=R.target;B.removeEventListener("dispose",Q),bt(B)}function bt(R){Wt(R),St.remove(R)}function Wt(R){let B=St.get(R).programs;B!==void 0&&(B.forEach(function(W){Z.releaseProgram(W)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,W,X,z,it){B===null&&(B=Ct);let ft=z.isMesh&&z.matrixWorld.determinant()<0,vt=dd(R,B,W,X,z);Mt.setMaterial(X,ft);let mt=W.index,Nt=1;if(X.wireframe===!0){if(mt=w.getWireframeAttribute(W),mt===void 0)return;Nt=2}let zt=W.drawRange,Dt=W.attributes.position,Jt=zt.start*Nt,he=(zt.start+zt.count)*Nt;it!==null&&(Jt=Math.max(Jt,it.start*Nt),he=Math.min(he,(it.start+it.count)*Nt)),mt!==null?(Jt=Math.max(Jt,0),he=Math.min(he,mt.count)):Dt!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,Dt.count));let Te=he-Jt;if(Te<0||Te===1/0)return;ut.setup(z,X,vt,W,mt);let xe,pe=dt;if(mt!==null&&(xe=I.get(mt),pe=Ot,pe.setIndex(xe)),z.isMesh)X.wireframe===!0?(Mt.setLineWidth(X.wireframeLinewidth*We()),pe.setMode(P.LINES)):pe.setMode(P.TRIANGLES);else if(z.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),Mt.setLineWidth(Ut*We()),z.isLineSegments?pe.setMode(P.LINES):z.isLineLoop?pe.setMode(P.LINE_LOOP):pe.setMode(P.LINE_STRIP)}else z.isPoints?pe.setMode(P.POINTS):z.isSprite&&pe.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))pe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ut=z._multiDrawStarts,Me=z._multiDrawCounts,re=z._multiDrawCount,un=mt?I.get(mt).bytesPerElement:1,ls=St.get(X).currentProgram.getUniforms();for(let fn=0;fn<re;fn++)ls.setValue(P,"_gl_DrawID",fn),pe.render(Ut[fn]/un,Me[fn])}else if(z.isInstancedMesh)pe.renderInstances(Jt,Te,z.count);else if(W.isInstancedBufferGeometry){let Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Me=Math.min(W.instanceCount,Ut);pe.renderInstances(Jt,Te,Me)}else pe.render(Jt,Te)};function me(R,B,W){R.transparent===!0&&R.side===He&&R.forceSinglePass===!1?(R.side=tn,R.needsUpdate=!0,no(R,B,W),R.side=ni,R.needsUpdate=!0,no(R,B,W),R.side=He):no(R,B,W)}this.compile=function(R,B,W=null){W===null&&(W=R),m=Rt.get(W),m.init(B),_.push(m),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),R!==W&&R.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();let X=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let it=z.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let vt=it[ft];me(vt,W,z),X.add(vt)}else me(it,W,z),X.add(it)}),m=_.pop(),X},this.compileAsync=function(R,B,W=null){let X=this.compile(R,B,W);return new Promise(z=>{function it(){if(X.forEach(function(ft){St.get(ft).currentProgram.isReady()&&X.delete(ft)}),X.size===0){z(R);return}setTimeout(it,10)}Xt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ae=null;function Yn(R){ae&&ae(R)}function On(){Ni.stop()}function mh(){Ni.start()}let Ni=new uf;Ni.setAnimationLoop(Yn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){ae=R,rt.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},rt.addEventListener("sessionstart",On),rt.addEventListener("sessionend",mh),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,B,T),m=Rt.get(R,_.length),m.init(B),_.push(m),tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Qt.setFromProjectionMatrix(tt,Rn,B.reversedDepth),K=this.localClippingEnabled,ee=lt.init(this.clippingPlanes,K),g=$.get(R,y.length),g.init(),y.push(g),rt.enabled===!0&&rt.isPresenting===!0){let it=b.xr.getDepthSensingMesh();it!==null&&yl(it,B,-1/0,b.sortObjects)}yl(R,B,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(Y,j),te=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,te&&Tt.addToRenderList(g,R),this.info.render.frame++,ee===!0&&lt.beginShadows();let W=m.state.shadowsArray;Et.render(W,R,B),ee===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,z=g.transmissive;if(m.setupLights(),B.isArrayCamera){let it=B.cameras;if(z.length>0)for(let ft=0,vt=it.length;ft<vt;ft++){let mt=it[ft];xh(X,z,R,mt)}te&&Tt.render(R);for(let ft=0,vt=it.length;ft<vt;ft++){let mt=it[ft];gh(g,R,mt,mt.viewport)}}else z.length>0&&xh(X,z,R,B),te&&Tt.render(R),gh(g,R,B);T!==null&&E===0&&(Yt.updateMultisampleRenderTarget(T),Yt.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(b,R,B),ut.resetDefaultState(),v=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],ee===!0&&lt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function yl(R,B,W,X){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Qt.intersectsSprite(R)){X&&kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(tt);let ft=H.update(R),vt=R.material;vt.visible&&g.push(R,ft,vt,W,kt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Qt.intersectsObject(R))){let ft=H.update(R),vt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),kt.copy(R.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),kt.copy(ft.boundingSphere.center)),kt.applyMatrix4(R.matrixWorld).applyMatrix4(tt)),Array.isArray(vt)){let mt=ft.groups;for(let Nt=0,zt=mt.length;Nt<zt;Nt++){let Dt=mt[Nt],Jt=vt[Dt.materialIndex];Jt&&Jt.visible&&g.push(R,ft,Jt,W,kt.z,Dt)}}else vt.visible&&g.push(R,ft,vt,W,kt.z,null)}}let it=R.children;for(let ft=0,vt=it.length;ft<vt;ft++)yl(it[ft],B,W,X)}function gh(R,B,W,X){let z=R.opaque,it=R.transmissive,ft=R.transparent;m.setupLightsView(W),ee===!0&&lt.setGlobalState(b.clippingPlanes,W),X&&Mt.viewport(C.copy(X)),z.length>0&&eo(z,B,W),it.length>0&&eo(it,B,W),ft.length>0&&eo(ft,B,W),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function xh(R,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Sn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?li:xn,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let it=m.state.transmissionRenderTarget[X.id],ft=X.viewport||C;it.setSize(ft.z*b.transmissionResolutionScale,ft.w*b.transmissionResolutionScale);let vt=b.getRenderTarget(),mt=b.getActiveCubeFace(),Nt=b.getActiveMipmapLevel();b.setRenderTarget(it),b.getClearColor(V),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),te&&Tt.render(W);let zt=b.toneMapping;b.toneMapping=ai;let Dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),ee===!0&&lt.setGlobalState(b.clippingPlanes,X),eo(R,W,X),Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let he=0,Te=B.length;he<Te;he++){let xe=B[he],pe=xe.object,Ut=xe.geometry,Me=xe.material,re=xe.group;if(Me.side===He&&pe.layers.test(X.layers)){let un=Me.side;Me.side=tn,Me.needsUpdate=!0,_h(pe,W,X,Ut,Me,re),Me.side=un,Me.needsUpdate=!0,Jt=!0}}Jt===!0&&(Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it))}b.setRenderTarget(vt,mt,Nt),b.setClearColor(V,G),Dt!==void 0&&(X.viewport=Dt),b.toneMapping=zt}function eo(R,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,it=R.length;z<it;z++){let ft=R[z],vt=ft.object,mt=ft.geometry,Nt=ft.group,zt=ft.material;zt.allowOverride===!0&&X!==null&&(zt=X),vt.layers.test(W.layers)&&_h(vt,B,W,mt,zt,Nt)}}function _h(R,B,W,X,z,it){R.onBeforeRender(b,B,W,X,z,it),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(b,B,W,X,R,it),z.transparent===!0&&z.side===He&&z.forceSinglePass===!1?(z.side=tn,z.needsUpdate=!0,b.renderBufferDirect(W,B,X,z,R,it),z.side=ni,z.needsUpdate=!0,b.renderBufferDirect(W,B,X,z,R,it),z.side=He):b.renderBufferDirect(W,B,X,z,R,it),R.onAfterRender(b,B,W,X,z,it)}function no(R,B,W){B.isScene!==!0&&(B=Ct);let X=St.get(R),z=m.state.lights,it=m.state.shadowsArray,ft=z.state.version,vt=Z.getParameters(R,z.state,it,B,W),mt=Z.getProgramCacheKey(vt),Nt=X.programs;X.environment=R.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(R.isMeshStandardMaterial?Ae:Be).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Nt===void 0&&(R.addEventListener("dispose",Q),Nt=new Map,X.programs=Nt);let zt=Nt.get(mt);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===ft)return vh(R,vt),zt}else vt.uniforms=Z.getUniforms(R),R.onBeforeCompile(vt,b),zt=Z.acquireProgram(vt,mt),Nt.set(mt,zt),X.uniforms=vt.uniforms;let Dt=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Dt.clippingPlanes=lt.uniform),vh(R,vt),X.needsLights=md(R),X.lightsStateVersion=ft,X.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function yh(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Ws.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function vh(R,B){let W=St.get(R);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function dd(R,B,W,X,z){B.isScene!==!0&&(B=Ct),Yt.resetTextureUnits();let it=B.fog,ft=X.isMeshStandardMaterial?B.environment:null,vt=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Wi,mt=(X.isMeshStandardMaterial?Ae:Be).get(X.envMap||ft),Nt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,he=!!W.morphAttributes.color,Te=ai;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Te=b.toneMapping);let xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=xe!==void 0?xe.length:0,Ut=St.get(X),Me=m.state.lights;if(ee===!0&&(K===!0||R!==M)){let je=R===M&&X.id===v;lt.setState(X,R,je)}let re=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Me.state.version||Ut.outputColorSpace!==vt||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==mt||X.fog===!0&&Ut.fog!==it||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==lt.numPlanes||Ut.numIntersection!==lt.numIntersection)||Ut.vertexAlphas!==Nt||Ut.vertexTangents!==zt||Ut.morphTargets!==Dt||Ut.morphNormals!==Jt||Ut.morphColors!==he||Ut.toneMapping!==Te||Ut.morphTargetsCount!==pe)&&(re=!0):(re=!0,Ut.__version=X.version);let un=Ut.currentProgram;re===!0&&(un=no(X,B,z));let ls=!1,fn=!1,rr=!1,Se=un.getUniforms(),vn=Ut.uniforms;if(Mt.useProgram(un.program)&&(ls=!0,fn=!0,rr=!0),X.id!==v&&(v=X.id,fn=!0),ls||M!==R){Mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Se.setValue(P,"projectionMatrix",R.projectionMatrix),Se.setValue(P,"viewMatrix",R.matrixWorldInverse);let sn=Se.map.cameraPosition;sn!==void 0&&sn.setValue(P,xt.setFromMatrixPosition(R.matrixWorld)),Bt.logarithmicDepthBuffer&&Se.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,fn=!0,rr=!0)}if(z.isSkinnedMesh){Se.setOptional(P,z,"bindMatrix"),Se.setOptional(P,z,"bindMatrixInverse");let je=z.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Se.setValue(P,"boneTexture",je.boneTexture,Yt))}z.isBatchedMesh&&(Se.setOptional(P,z,"batchingTexture"),Se.setValue(P,"batchingTexture",z._matricesTexture,Yt),Se.setOptional(P,z,"batchingIdTexture"),Se.setValue(P,"batchingIdTexture",z._indirectTexture,Yt),Se.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Se.setValue(P,"batchingColorTexture",z._colorsTexture,Yt));let bn=W.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&st.update(z,W,un),(fn||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,Se.setValue(P,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=mt,vn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(vn.envMapIntensity.value=B.environmentIntensity),fn&&(Se.setValue(P,"toneMappingExposure",b.toneMappingExposure),Ut.needsLights&&pd(vn,rr),it&&X.fog===!0&&et.refreshFogUniforms(vn,it),et.refreshMaterialUniforms(vn,X,k,q,m.state.transmissionRenderTarget[R.id]),Ws.upload(P,yh(Ut),vn,Yt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ws.upload(P,yh(Ut),vn,Yt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(P,"center",z.center),Se.setValue(P,"modelViewMatrix",z.modelViewMatrix),Se.setValue(P,"normalMatrix",z.normalMatrix),Se.setValue(P,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let je=X.uniformsGroups;for(let sn=0,vl=je.length;sn<vl;sn++){let Fi=je[sn];qt.update(Fi,un),qt.bind(Fi,un)}}return un}function pd(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function md(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,B,W){let X=St.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),St.get(R.texture).__webglTexture=B,St.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let W=St.get(R);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let gd=P.createFramebuffer();this.setRenderTarget=function(R,B=0,W=0){T=R,S=B,E=W;let X=!0,z=null,it=!1,ft=!1;if(R){let mt=St.get(R);if(mt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(mt.__webglFramebuffer===void 0)Yt.setupRenderTarget(R);else if(mt.__hasExternalTextures)Yt.rebindTextures(R,St.get(R.texture).__webglTexture,St.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Dt=R.depthTexture;if(mt.__boundDepthTexture!==Dt){if(Dt!==null&&St.has(Dt)&&(R.width!==Dt.image.width||R.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(R)}}let Nt=R.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ft=!0);let zt=St.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?z=zt[B][W]:z=zt[B],it=!0):R.samples>0&&Yt.useMultisampledRTT(R)===!1?z=St.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?z=zt[W]:z=zt,C.copy(R.viewport),D.copy(R.scissor),O=R.scissorTest}else C.copy(yt).multiplyScalar(k).floor(),D.copy(Lt).multiplyScalar(k).floor(),O=wt;if(W!==0&&(z=gd),Mt.bindFramebuffer(P.FRAMEBUFFER,z)&&X&&Mt.drawBuffers(R,z),Mt.viewport(C),Mt.scissor(D),Mt.setScissorTest(O),it){let mt=St.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,mt.__webglTexture,W)}else if(ft){let mt=B;for(let Nt=0;Nt<R.textures.length;Nt++){let zt=St.get(R.textures[Nt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Nt,zt.__webglTexture,W,mt)}}else if(R!==null&&W!==0){let mt=St.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(R,B,W,X,z,it,ft,vt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){Mt.bindFramebuffer(P.FRAMEBUFFER,mt);try{let Nt=R.textures[vt],zt=Nt.format,Dt=Nt.type;if(!Bt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-X&&W>=0&&W<=R.height-z&&(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt),P.readPixels(B,W,X,z,At.convert(zt),At.convert(Dt),it))}finally{let Nt=T!==null?St.get(T).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(R,B,W,X,z,it,ft,vt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(B>=0&&B<=R.width-X&&W>=0&&W<=R.height-z){Mt.bindFramebuffer(P.FRAMEBUFFER,mt);let Nt=R.textures[vt],zt=Nt.format,Dt=Nt.type;if(!Bt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt),P.readPixels(B,W,X,z,At.convert(zt),At.convert(Dt),0);let he=T!==null?St.get(T).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,he);let Te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Fu(P,Te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(Jt),P.deleteSync(Te),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,W=0){let X=Math.pow(2,-W),z=Math.floor(R.image.width*X),it=Math.floor(R.image.height*X),ft=B!==null?B.x:0,vt=B!==null?B.y:0;Yt.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,ft,vt,z,it),Mt.unbindTexture()};let xd=P.createFramebuffer(),_d=P.createFramebuffer();this.copyTextureToTexture=function(R,B,W=null,X=null,z=0,it=null){it===null&&(z!==0?(Is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let ft,vt,mt,Nt,zt,Dt,Jt,he,Te,xe=R.isCompressedTexture?R.mipmaps[it]:R.image;if(W!==null)ft=W.max.x-W.min.x,vt=W.max.y-W.min.y,mt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,zt=W.min.y,Dt=W.isBox3?W.min.z:0;else{let bn=Math.pow(2,-z);ft=Math.floor(xe.width*bn),vt=Math.floor(xe.height*bn),R.isDataArrayTexture?mt=xe.depth:R.isData3DTexture?mt=Math.floor(xe.depth*bn):mt=1,Nt=0,zt=0,Dt=0}X!==null?(Jt=X.x,he=X.y,Te=X.z):(Jt=0,he=0,Te=0);let pe=At.convert(B.format),Ut=At.convert(B.type),Me;B.isData3DTexture?(Yt.setTexture3D(B,0),Me=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Yt.setTexture2DArray(B,0),Me=P.TEXTURE_2D_ARRAY):(Yt.setTexture2D(B,0),Me=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let re=P.getParameter(P.UNPACK_ROW_LENGTH),un=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ls=P.getParameter(P.UNPACK_SKIP_PIXELS),fn=P.getParameter(P.UNPACK_SKIP_ROWS),rr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),P.pixelStorei(P.UNPACK_SKIP_ROWS,zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Dt);let Se=R.isDataArrayTexture||R.isData3DTexture,vn=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let bn=St.get(R),je=St.get(B),sn=St.get(bn.__renderTarget),vl=St.get(je.__renderTarget);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,sn.__webglFramebuffer),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let Fi=0;Fi<mt;Fi++)Se&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(R).__webglTexture,z,Dt+Fi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(B).__webglTexture,it,Te+Fi)),P.blitFramebuffer(Nt,zt,ft,vt,Jt,he,ft,vt,P.DEPTH_BUFFER_BIT,P.NEAREST);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||R.isRenderTargetTexture||St.has(R)){let bn=St.get(R),je=St.get(B);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,xd),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,_d);for(let sn=0;sn<mt;sn++)Se?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bn.__webglTexture,z,Dt+sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bn.__webglTexture,z),vn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,je.__webglTexture,it,Te+sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,je.__webglTexture,it),z!==0?P.blitFramebuffer(Nt,zt,ft,vt,Jt,he,ft,vt,P.COLOR_BUFFER_BIT,P.NEAREST):vn?P.copyTexSubImage3D(Me,it,Jt,he,Te+sn,Nt,zt,ft,vt):P.copyTexSubImage2D(Me,it,Jt,he,Nt,zt,ft,vt);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else vn?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Me,it,Jt,he,Te,ft,vt,mt,pe,Ut,xe.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Me,it,Jt,he,Te,ft,vt,mt,pe,xe.data):P.texSubImage3D(Me,it,Jt,he,Te,ft,vt,mt,pe,Ut,xe):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,Jt,he,ft,vt,pe,Ut,xe.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,Jt,he,xe.width,xe.height,pe,xe.data):P.texSubImage2D(P.TEXTURE_2D,it,Jt,he,ft,vt,pe,Ut,xe);P.pixelStorei(P.UNPACK_ROW_LENGTH,re),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,un),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ls),P.pixelStorei(P.UNPACK_SKIP_ROWS,fn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,rr),it===0&&B.generateMipmaps&&P.generateMipmap(Me),Mt.unbindTexture()},this.initRenderTarget=function(R){St.get(R).__webglFramebuffer===void 0&&Yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Yt.setTextureCube(R,0):R.isData3DTexture?Yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Yt.setTexture2DArray(R,0):Yt.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,Mt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var gf=(n,t=xn)=>{let e=new kn(n,1,1,en,t);return e.needsUpdate=!0,e},Je={uLm:{value:gf(new Uint8Array([0,0,0,255]))},uInfo:{value:gf(new Uint16Array(4),li)},uRect:{value:new oe(0,0,1,1)},uCell:{value:new Ft(1,1)},uBake:{value:0},uAo:{value:0},uLamp:{value:new U},uLampK:{value:0},uTime:{value:0},uRelief:{value:1}},I1={column:1.1,statue:1.7,altar:2.6,sarcophagus:2.5,throne:1.9,table:2,bookcase:1.6,cabinet:1.4,machine:2,tank:1.8,forge:2.2,brazier:.8,pedestal:1.1,basin:1.5,barrel:1,crate:1.4,well:2.6,fountain:3.6,obelisk:1.6,cauldron:1.3,chest:1.3,bed:2,tree:1.2,rubble:1.4};function P1(n,t){let e=n.J,i,s,r,o=null;if(t.lm){let[S,E,T,v]=t.lm;i=E,s=T,r=v,o=n.blob(Uint8Array,S)}else r=Math.max(1,Math.ceil(Math.sqrt(t.w*t.h*t.cell*t.cell/16e5))),i=Math.floor(t.w*t.cell/r)+1,s=Math.floor(t.h*t.cell/r)+1;let c=i*s,h=new Uint8Array(c*4),u=r/t.cell,f=new Float32Array(c);if(o)for(let S=0;S<3;S++)for(let E=0,T=0;E<s;E++){let v=0;for(let M=0;M<i;M++,T++)v=v+o[S*c+T]&255,h[T*4+S]=v}for(let S=0,E=0;S<s;S++){let T=Math.min(t.h-1,Math.floor((S+.5)*u))*t.w;for(let v=0;v<i;v++,E++)f[E]=t.reg[T+Math.min(t.w-1,Math.floor((v+.5)*u))]?99:-.35}for(let S of e.props){let E=I1[S.t];if(!E)continue;let T=S.t==="column"?S.s||1:E*(S.s||1),v=(S.x-t.x)/r-.5,M=(S.z-t.z)/r-.5,C=Math.ceil(T/r);if(v<0||M<0||v>=i||M>=s)continue;let D=n.at(t,S.x,S.z);if(!(!D||Math.abs(D.h-S.y)>2))for(let O=-C;O<=C;O++)for(let V=-C;V<=C;V++){let G=Math.round(v)+V,L=Math.round(M)+O;G>=0&&L>=0&&G<i&&L<s&&Math.hypot(G-v,L-M)*r-T<0&&(f[L*i+G]=Math.min(f[L*i+G],.55))}}let p=Math.SQRT2;for(let S=0,E=0;S<s;S++)for(let T=0;T<i;T++,E++){let v=f[E];T&&f[E-1]+1<v&&(v=f[E-1]+1),S&&(f[E-i]+1<v&&(v=f[E-i]+1),T&&f[E-i-1]+p<v&&(v=f[E-i-1]+p),T<i-1&&f[E-i+1]+p<v&&(v=f[E-i+1]+p)),f[E]=v}for(let S=c-1,E=s-1;E>=0;E--)for(let T=i-1;T>=0;T--,S--){let v=f[S];T<i-1&&f[S+1]+1<v&&(v=f[S+1]+1),E<s-1&&(f[S+i]+1<v&&(v=f[S+i]+1),T<i-1&&f[S+i+1]+p<v&&(v=f[S+i+1]+p),T&&f[S+i-1]+p<v&&(v=f[S+i-1]+p)),f[S]=v,h[S*4+3]=Math.max(0,Math.min(255,v*r*42))}let a=new kn(h,i,s);a.magFilter=a.minFilter=Ye,a.needsUpdate=!0;let l=2*r,d=Math.ceil(i/2),x=Math.ceil(s/2),g=new Uint16Array(d*x*4),m=vr.toHalfFloat,y={},_=t.lh&&n.blob(Uint8Array,t.lh[0]),b=new Float32Array(d*x*3).fill(NaN);for(let S=0;S<x;S++)for(let E=0;E<d;E++){let T=null;for(let[v,M]of[[.5,.5],[.25,.25],[.75,.75],[.25,.75],[.75,.25]])if(T=n.at(t,t.x+(E+v)*l,t.z+(S+M)*l,y))break;if(T){let v=(S*d+E)*3;b[v]=T.h,b[v+1]=_?_[Math.min(t.lh[2]-1,S>>1)*t.lh[1]+Math.min(t.lh[1]-1,E>>1)]:6,b[v+2]=T.h+T.reg[1]}}for(let S=0;S<2;S++){let E=b.slice();for(let T=0;T<x;T++)for(let v=0;v<d;v++){let M=(T*d+v)*3;if(b[M]!==b[M]){for(let C of[v&&M-3,v<d-1&&M+3,T&&M-d*3,T<x-1&&M+d*3])if(C&&b[C]===b[C]){E[M]=b[C],E[M+1]=b[C+1],E[M+2]=b[C+2];break}}}b.set(E)}for(let S=0;S<d*x;S++)for(let E=0;E<3;E++)g[S*4+E]=m(b[S*3+E]||0);let A=new kn(g,d,x,en,li);return A.magFilter=A.minFilter=Ye,A.needsUpdate=!0,{lm:a,info:A,rect:new oe(t.x,t.z,i*r,s*r),T:r,w:l*d,h:l*x}}var qs=[];function xf(n,t){if(!t)return;let e=qs.find(i=>i.p===t);if(!e&&(e={p:t,...P1(n,t)},qs.push(e),qs.length>2)){let i=qs.shift();i.lm.dispose(),i.info.dispose()}return Je.uLm.value=e.lm,Je.uInfo.value=e.info,Je.uRect.value.copy(e.rect),Je.uCell.value.set(e.w/e.rect.z,e.h/e.rect.w),e}function _f(){for(let n of qs)n.lm.dispose(),n.info.dispose();qs=[]}var L1=`
uniform sampler2D uLm, uInfo; uniform vec4 uRect; uniform vec2 uCell; uniform float uBake, uAo, uLampK, uTime, uRelief; uniform vec3 uLamp; varying vec3 vWp;
float gPolish = 0.;
vec3 bakedLight(vec3 n, vec3 v, float polish, out float ao, out vec3 spec) {
  vec2 q = (vWp.xz + n.xz * 1. - uRect.xy) / uRect.zw; ao = 1.; spec = vec3(0.); if (min(q.x, q.y) < 0. || max(q.x, q.y) > 1.) return vec3(0.);
  vec4 a = texture2D(uLm, q), inf = texture2D(uInfo, q / uCell); vec3 l = a.rgb * a.rgb * 4.; float wall = texture2D(uLm, (vWp.xz + n.xz * 2. - uRect.xy) / uRect.zw).a * 6.07; float h = vWp.y - inf.r, top = inf.b - vWp.y;
  float up = abs(n.y), side = 1. - up; ao = mix(1., .42 + .58 * smoothstep(-.3, 2.1, wall), uAo); ao *= mix(1., (.55 + .45 * smoothstep(-.1, 1.8, h)) * (.62 + .38 * smoothstep(-.2, 2.2, top)), uAo * side);
  vec2 e = vec2(1.6) / uRect.zw; const vec3 K = vec3(.35, .5, .15); float gx = dot(sqrt(texture2D(uLm, q + vec2(e.x, 0.)).rgb) - sqrt(texture2D(uLm, q - vec2(e.x, 0.)).rgb), K), gz = dot(sqrt(texture2D(uLm, q + vec2(0., e.y)).rgb) - sqrt(texture2D(uLm, q - vec2(0., e.y)).rgb), K), m = sqrt(dot(a.rgb, K)) + .02;
  float dy = inf.g - h; vec2 g = vec2(gx, gz) / m; g *= 14.; g /= max(1., length(g) * .8); vec3 dir = normalize(vec3(g.x, clamp(dy * .13, -1.1, 1.1) + .02, g.y)); float nl = dot(n, dir), w = clamp(nl * .6 + .4, 0., 1.);
  float fall = 1. / (1. + pow(max(0., -dy) / (6. + inf.g * .5), 2.)); fall *= 1. + .35 * exp(-dy * dy / 30.) * side; vec3 li = l * (.34 + .95 * w * w) * fall; vec3 hv = normalize(dir + v); spec = l * fall * polish * polish * (pow(max(dot(n, hv), 0.), 60.) * 3. + pow(1. - max(dot(n, v), 0.), 4.) * .5);
  vec3 lp = uLamp - vWp; float ld = length(lp); hv = normalize(lp / ld + v); spec += vec3(1., .78, .5) * uLampK * polish * polish * pow(max(dot(n, hv), 0.), 70.) / (1. + ld * ld * .012);
  return li;
}`;function is(n,t,e){let i=n.onBeforeCompile;return n.onBeforeCompile=(s,r)=>{i?.call(n,s,r),Object.assign(s.uniforms,Je),e?.(s),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 w_ = vec4(transformed, 1.);
#ifdef USE_INSTANCING
w_ = instanceMatrix * w_;
#endif
vWp = (modelMatrix * w_).xyz; }`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>${L1}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float ao; vec3 sp; vec3 wn = inverseTransformDirection(normal, viewMatrix), wv = normalize(cameraPosition - vWp); vec3 b = bakedLight(wn, wv, gPolish, ao, sp); reflectedLight.indirectDiffuse *= ao; reflectedLight.directDiffuse *= mix(1., ao, .55); reflectedLight.directDiffuse += (b * ao * diffuseColor.rgb + sp * ao * (.35 + .65 * diffuseColor.rgb)) * uBake; }`)},n.customProgramCacheKey=()=>"av-lit-"+t,n}var D1={ashlar:8,plaster:11,granite:8,pebble:7,octa:8,rock:17,flag:12,tile:8,dirt:13,relief:9,wood:7,water:20,slime:9,grass:14,cobble:11,slab:11},U1=80,Fc={},N1=new Fr;function yf(n,t=""){let e=n+t;if(!Fc[e]){let i=Fc[e]=N1.load(window.FILES?`data:image/jpeg;base64,${window.FILES[`tex/${e}.jpg`]}`:`tex/${e}.jpg`);i.wrapS=i.wrapT=bi,t||(i.colorSpace=Pe),i.anisotropy=8,i.repeat.setScalar(1/8/D1[n])}return Fc[e]}async function vf(n){let t=await fetch(`data/${n}.bin`);if(!t.ok)throw new Error(`Level ${n} did not load (${t.status})`);let e=await t.arrayBuffer(),i=new Uint8Array(e);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),new Oc(e)}var F1=new Uint16Array(256).map((n,t)=>{let e=t/255;return Math.round((e<=.04045?e/12.92:((e+.055)/1.055)**2.4)*65535)}),Bc=(n,t,e)=>Math.abs(e.h-n)>3.1&&(e.h+e.reg[1]<n+6||e.h>n+t-1),Oc=class{constructor(t){let e=new DataView(t).getUint32(0,!0),i=this.J=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e;this.key=i.key,this.rooms=i.rooms,this.regs=i.regs;let r=this.blob=(o,c)=>{let[h,u]=i.blobs[c];return new o(t,s+h,u/o.BYTES_PER_ELEMENT)};this.pieces=i.pieces.map(o=>({...o,reg:r(Uint16Array,o.grid),fl:r(Uint8Array,o.grid+1),z16:o.zg?r(Int16Array,o.zg[0]):null})),this.group=new De,this.ceil=new De,this.group.add(this.ceil);for(let[o,c]of Object.entries(i.mesh))this.addMesh(o,c,r)}addMesh(t,e,i){let s=i(Int16Array,e.v),r=i(Int16Array,e.v+1),o=i(Uint8Array,e.v+2),c=i(Uint32Array,e.i),h=new Uint16Array(o.length);for(let _=0;_<o.length;_++)h[_]=F1[o[_]];let u=new Ee(s,3),f=new Ee(r,2),p=new Ee(h,3,!0),a=new Uint32Array(c.length),l=new Ee(a,1),d=U1*16,x=0,g=[];for(let[_,b,A]of e.g){let S=new Map;for(let E=b;E<b+A;E+=3){let T=c[E]*3,v=Math.floor(s[T]/d)*4096+Math.floor(s[T+2]/d),M=S.get(v);M||S.set(v,M=[]),M.push(c[E],c[E+1],c[E+2])}for(let E of S.values())a.set(E,x),g.push([_,x,E.length]),x+=E.length}let m=this.J.org,y=t==="water";for(let[_,b,A]of g){let S=new Re;S.setAttribute("position",u),S.setAttribute("uv",f),S.setAttribute("color",p),S.setIndex(l),S.setDrawRange(b,A);let E=new an,T=new U;for(let M=b;M<b+A;M++){let C=a[M]*3;E.expandByPoint(T.set(s[C],s[C+1],s[C+2]))}S.boundingBox=E,S.boundingSphere=E.getBoundingSphere(new Cn);let v=new ce(S,z1(this.J.mats[_],y));v.scale.setScalar(1/16),v.position.set(m[0],m[1],m[2]),v.updateMatrixWorld(),v.matrixAutoUpdate=!1,(t==="ceil"?this.ceil:this.group).add(v),y&&(v.renderOrder=2)}}at(t,e,i,s=this._o||={}){let r=Math.floor((e-t.x)/t.cell),o=Math.floor((i-t.z)/t.cell);if(r<0||o<0||r>=t.w||o>=t.h)return null;let c=o*t.w+r,h=t.reg[c];if(!h)return null;let u=this.regs[h-1];if(s.reg=u,s.f=t.fl[c],s.room=u[2],s.h=u[0],u[4]&&t.z16){let[,f,p,a]=t.zg,l=Math.min(Math.max((e-t.x)/a,0),f-1.001),d=Math.min(Math.max((i-t.z)/a,0),p-1.001),x=Math.floor(l),g=Math.floor(d),m=l-x,y=d-g,_=t.z16,b=g*f+x;s.h=((_[b]*(1-m)+_[b+1]*m)*(1-y)+(_[b+f]*(1-m)+_[b+f+1]*m)*y)/16}return s}settle(t,e,i,s=30){let r=null,o=1e9;for(let c of this.pieces)if(!(t<c.x-s||i<c.z-s||t>c.x+c.w*c.cell+s||i>c.z+c.h*c.cell+s))for(let h=0;h<=s;h+=h<6?1:2){let u=h?Math.ceil(h*3):1;for(let f=0;f<u;f++){let p=f/u*6.283,a=t+Math.cos(p)*h,l=i+Math.sin(p)*h,d=this.at(c,a,l);if(!d)continue;let x=h+Math.abs(d.h-e)*.6;x<o&&this.clear(c,a,l,1.2)&&(o=x,r={p:c,x:a,y:this.at(c,a,l).h,z:l})}if(o<h)break}return r}clear(t,e,i,s){let r=this.at(t,e,i,{});if(!r)return!1;for(let o=0;o<8;o++){let c=this.at(t,e+Math.cos(o*.785)*s,i+Math.sin(o*.785)*s,this._c||={});if(!c||Bc(r.h,r.reg[1],c))return!1}return!0}dispose(){this.group.traverse(t=>t.geometry?.dispose())}},O1={},B1={rock:1.15,dirt:.8,relief:1.2,water:.5,slime:.7,plaster:.7};function zc(n,t={},e=""){let i=new Ln({map:yf(n),normalMap:yf(n,"_n"),vertexColors:!0,flatShading:!0,...t}),s=n==="water",r=B1[n]||1;return i.normalScale.set(r,-r),is(i,`world${s?"w":""}${e}`,o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{ float big = dot(texture2D(map, vMapUv.yx * .137 + .31).rgb, vec3(.4)) + .06; diffuseColor.rgb *= mix(1., big * 1.12, .5); }`).replace("#include <normal_fragment_maps>",`{ vec3 nt = texture2D(normalMap, vNormalMapUv${s?" + vec2(uTime * .012, uTime * .007)":""}).xyz; ${s?"nt = .5 * (nt + texture2D(normalMap, vNormalMapUv * 1.37 + vec2(-uTime * .009, uTime * .011)).xyz);":""} gPolish = nt.z; vec2 d = (nt.xy * 2. - 1.) * normalScale * uRelief; normal = normalize(tbn * vec3(d, sqrt(max(.05, 1. - dot(d, d))))); }`)})}function z1(n,t){return O1[n]||=zc(n,{...t?{transparent:!0,opacity:.86,depthWrite:!1}:{},...n==="slime"?{polygonOffset:!0,polygonOffsetFactor:-1}:{}})}var Yr=class{constructor(t,e){this.scene=t,this.mats=e,this.map=new Map}begin(){for(let t of this.map.values())t.n=0}add(t,e,i){let s=this.map.get(t);if(!s){let r=e();this.map.set(t,s={geo:r,n:0,cap:0,mesh:null,mat:r.groups.length>1?this.mats:this.mats[0]})}if(s.n===s.cap){let r=Math.max(4,s.cap*2),o=new Rr(s.geo,s.mat,r);o.frustumCulled=!1,s.mesh&&(o.instanceMatrix.array.set(s.mesh.instanceMatrix.array),this.scene.remove(s.mesh),s.mesh.dispose()),this.scene.add(o),s.mesh=o,s.cap=r}s.mesh.setMatrixAt(s.n++,i)}end(){for(let t of this.map.values())t.mesh&&(t.mesh.count=t.n,t.mesh.visible=t.n>0,t.mesh.instanceMatrix.needsUpdate=!0)}clear(){for(let t of this.map.values())t.mesh&&(this.scene.remove(t.mesh),t.mesh.dispose()),t.geo.dispose();this.map.clear()}};var nl=new It,bf=n=>(nl.set(n),[nl.r,nl.g,nl.b]),ot=(n,t,e)=>"#"+new It(n).lerp(new It(t),e).getHexString();var k1=new Set(["#9aa0a4","#a8813c","#8a6a30","#c9a040","#d8b040","#4a4c50","#44464a","#55575c","#4a4c52","#55575e","#8a8e92","#8a9098","#b08a3c","#5a5c60","#8f6a34","#d2a53a","#b8bcc2","#a5623a","#7a7c80","#d8ac3e","#60646c","#8a8e92","#7a7e84"]),H1=new Set(["#6a4a2a","#5e4228","#4e3820","#7a5634","#6e4a2a","#4e3420","#4a3424","#3a2a20","#7a4b2a"]),kc=new Map,Ys=(n,t)=>{if(!kc.has(n)){let e=t();e.index&&(e=e.toNonIndexed()),kc.set(n,e)}return kc.get(n)},Hc=n=>(n=n.index?n.toNonIndexed():n,n.computeVertexNormals(),n),Wc=()=>new U,pt=Wc(),Ge=Wc(),il=Wc(),$r=new on,sl=new Ve,Vc=new ie,Gc=new Gt,V1=new U(0,1,0),En=class{constructor(t=!1){this.lo=t,this.t=null,this.mono=null,this.p=[],this.n=[],this.c=[],this.a=[],this.leafP=[],this.leafN=[],this.leafC=[],this.leafA=[],this.m=new ie,this.stack=[]}push(t=0,e=0,i=0,s=0,r=1,o=0,c=0){return this.stack.push(this.m.clone()),this.m.multiply(Vc.compose(pt.set(t,e,i),$r.setFromEuler(sl.set(o,s,c,"YXZ")),Ge.set(r,r,r))),this}pop(){return this.m=this.stack.pop(),this}tint(t){let e=bf(t),i=this.t,s=typeof t=="string"?t.toLowerCase():"";if(this.mono){let r=Math.sqrt(e[0]*.3+e[1]*.6+e[2]*.1),o=bf(this.mono),c=.74+.4*Math.min(1,r);return[o[0]*c,o[1]*c,o[2]*c,this.monoT??0]}return k1.has(s)?i=2:H1.has(s)&&i!==0&&(i=1),[...e,i??0]}add(t,e,i,s,r,o,c,h,u=0,f=0,p=0){let a=this.m.clone().multiply(Vc.compose(pt.set(i,s,r),$r.setFromEuler(sl.set(u,f,p,"YXZ")),Ge.set(o,c,h))),l=Gc.getNormalMatrix(a),d=t.attributes.position,x=t.attributes.normal,[g,m,y,_]=this.tint(e);for(let b=0;b<d.count;b++)pt.fromBufferAttribute(d,b).applyMatrix4(a),this.p.push(pt.x,pt.y,pt.z),pt.fromBufferAttribute(x,b).applyMatrix3(l).normalize(),this.n.push(pt.x,pt.y,pt.z),this.c.push(g,m,y),this.a.push(0,0,_);return this}box(t,e,i,s,r=0,o=0,c=0,h=0,u=0,f=0){e=Math.abs(e),i=Math.abs(i),s=Math.abs(s);let p=Math.min(e,i,s);if(this.lo||p<.13)return this.add(Ys("b",()=>Hc(new Pn(1,1,1))),t,r,o+i/2,c,e,i,s,h,u,f);let a=Math.min(.07,p*.16),[l,d,x,g]=this.tint(t),m=this.m.clone().multiply(Vc.compose(pt.set(r,o+i/2,c),$r.setFromEuler(sl.set(h,u,f,"YXZ")),Ge.set(1,1,1))),y=Gc.getNormalMatrix(m),_=[e/2,i/2,s/2],b=(S,E)=>{pt.set(...S).applyMatrix4(m),this.p.push(pt.x,pt.y,pt.z),pt.set(...E).applyMatrix3(y).normalize(),this.n.push(pt.x,pt.y,pt.z),this.c.push(l,d,x),this.a.push(0,0,g)},A=(S,E)=>{let T=Ge.subVectors(new U(...S[1]),new U(...S[0])).cross(il.subVectors(new U(...S[2]),new U(...S[0]))),v=T.x*E[0][0]+T.y*E[0][1]+T.z*E[0][2]>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let M of v)S[M]&&b(S[M],E[M])};for(let S=0;S<3;S++)for(let E of[-1,1]){let T=(S+1)%3,v=(S+2)%3,M=[0,0,0];M[S]=E,A([[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,D])=>{let O=[0,0,0];return O[S]=E*_[S],O[T]=C*(_[T]-a),O[v]=D*(_[v]-a),O}),[M,M,M,M]);for(let C of[-1,1]){let D=[0,0,0],O=[0,0,0];D[S]=E,O[T]=C;let V=(G,L)=>{let q=[0,0,0];return q[v]=L*(_[v]-a),G?(q[S]=E*_[S],q[T]=C*(_[T]-a)):(q[S]=E*(_[S]-a),q[T]=C*_[T]),q};A([V(1,-1),V(1,1),V(0,1),V(0,-1)],[D,D,O,O])}}for(let S of[-1,1])for(let E of[-1,1])for(let T of[-1,1]){let v=[[S*_[0],E*(_[1]-a),T*(_[2]-a)],[S*(_[0]-a),E*_[1],T*(_[2]-a)],[S*(_[0]-a),E*(_[1]-a),T*_[2]]],M=[S,E,T],C=S*E*T>0?[0,1,2]:[0,2,1];for(let D of C)b(v[D],M)}return this}cyl(t,e,i,s,r=0,o=0,c=0,h=8,u=0,f=0,p=0){let a=Math.max(e,i)||1,l=Math.round(i/a*20)/20,d=Math.round(e/a*20)/20,x=h<=4?h:this.lo?Math.min(h,8):a<.12?Math.max(6,h):Math.max(12,Math.round(h*1.6));return this.add(Ys(`c${x}|${d}|${l}`,()=>{let g=new Hn(l,d,1,x);return x<=4?Hc(g):g}),t,r,o+s/2,c,a,s,a,u,f,p)}ball(t,e,i,s,r=0,o=0,c=0,h=1,u=0,f=0,p=0){let a=Math.max(e,i??0,s??0),l=h<0||h===0&&a>.3&&!this.round?0:this.lo?1:a>.9?3:a>.16?2:1;return this.add(Ys("s"+l+(h<0),()=>l===0?Hc(new qi(1,0)):G1(l)),t,r,o,c,e,i??e,s??e,u,f,p)}rock(t,e,i,s,r=0,o=0,c=0,h=1,u=.22){let f=this.lo?1:Math.max(e,i,s)>.7?3:2;return this.add(Ys(`r${f}|${h%7}|${u}`,()=>{let p=new qi(1,f),a=p.attributes.position,l=h%7*5.1;for(let d=0;d<a.count;d++){pt.fromBufferAttribute(a,d).normalize();let g=1+(Math.sin(pt.x*3.1+l)*Math.cos(pt.y*2.7-l)+Math.sin(pt.z*4.3+l*2)*.7+Math.sin(pt.x*9+pt.y*7+l)*.25)*u,m=pt.x*Math.cos(l)+pt.z*Math.sin(l)+pt.y*.4;m>.55&&(g*=.55/m*.3+.7),a.setXYZ(d,pt.x*g,pt.y*g,pt.z*g)}return W1(p,.5)}),t,r,o,c,e,i,s,0,h*1.3,0)}ring(t,e,i,s=0,r=0,o=0,c=Math.PI/2,h=0,u=14){let f=this.lo?Math.min(12,u):Math.max(18,Math.round(u*1.5)),p=this.lo?5:i/e<.06?6:9;return this.add(Ys(`t${f}|${p}|${(i/e).toFixed(2)}`,()=>new Dr(1,i/e,p,f)),t,s,r,o,e,e,e,c,h)}limb(t,e,i,s,r=s,o=6){if(Math.max(s,r)<.05||this.lo&&Math.max(s,r)<.2){pt.set(...e),Ge.set(...i);let x=il.subVectors(Ge,pt),g=x.length()||.01,m=Math.max(s,r),y=Math.round(r/m*10)/10,_=Math.round(s/m*10)/10,b=this.lo?4:5,A=Ys(`l${b}|${_}|${y}`,()=>new Hn(y,_,1,b)),S=new Ve().setFromQuaternion(new on().setFromUnitVectors(V1,x.normalize()),"YXZ");return this.add(A,t,(e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2,m,g,m,S.x,S.y,S.z)}let h=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],u=Math.hypot(...h)||.01,f=h.map(x=>x/u),p=[],a=Math.max(s,r)<.17,l=this.lo?[0]:a?[.7]:[.35,.8],d=(x,g)=>[e[0]+f[0]*x,e[1]+f[1]*x,e[2]+f[2]*x,g,g];p.push(d(-s*.98,s*.12));for(let x of l)p.push(d(-s*Math.sqrt(1-(x*.95+.05)**2)*.98,s*(x*.95+.05)));p.push(d(0,s),d(u,r));for(let x of[...l].reverse())p.push(d(u+r*Math.sqrt(1-(x*.95+.05)**2)*.98,r*(x*.95+.05)));return p.push(d(u+r*.98,r*.12)),this.tube(t,p,this.lo?6:a?7:Math.max(9,o+3),{},f)}loft(t,e,i=14,s={}){return this.tube(t,e,this.lo?Math.max(6,Math.round(i*.55)):i,s,s.axis==="z"?[0,0,1]:[0,1,0])}tube(t,e,i,s,r){let[o,c,h,u]=this.tint(t),f=Math.abs(r[1])>.9?[1,0,0]:[0,1,0],p=s.axis==="z",a,l;p?(a=[1,0,0],l=[0,1,0]):r[1]===1&&!r[0]?(a=[1,0,0],l=[0,0,1]):(pt.set(...r).cross(Ge.set(...f)).normalize(),a=[pt.x,pt.y,pt.z],Ge.set(...r).cross(pt),l=[Ge.x,Ge.y,Ge.z]);let d=e.length,x=[],g=s.sq||1,m=s.rough||0;for(let E=0;E<d;E++)for(let T=0;T<i;T++){let v=T/i*6.28319,M=Math.cos(v),C=Math.sin(v),[D,O,V,G,L=G,q]=e[E],k=1+(q??s.fold??0)*Math.cos(v*(s.n||6)+(s.ph||0)+(s.twist||0)*E)+(m?m*(Math.sin(v*3+E*1.7+(s.ph||0))+Math.sin(v*5-E*2.3))*.5:0),Y=Math.sign(M)*Math.abs(M)**g*G*k,j=Math.sign(C)*Math.abs(C)**g*L*k;x.push([D+a[0]*Y+l[0]*j,O+a[1]*Y+l[1]*j,V+a[2]*Y+l[2]*j])}let y=(E,T)=>x[Math.max(0,Math.min(d-1,E))*i+(T+i)%i],_=[],b=Math.sign((a[1]*l[2]-a[2]*l[1])*r[0]+(a[2]*l[0]-a[0]*l[2])*r[1]+(a[0]*l[1]-a[1]*l[0])*r[2])*Math.sign((e[d-1][0]-e[0][0])*r[0]+(e[d-1][1]-e[0][1])*r[1]+(e[d-1][2]-e[0][2])*r[2]||1);for(let E=0;E<d;E++)for(let T=0;T<i;T++)pt.set(...y(E,T+1)).sub(Ge.set(...y(E,T-1))),il.set(...y(E+1,T)).sub(Ge.set(...y(E-1,T))),pt.cross(il).multiplyScalar(b),pt.lengthSq()<1e-14&&pt.set(...r).multiplyScalar(E?1:-1),_.push([pt.x,pt.y,pt.z]);let A=Gc.getNormalMatrix(this.m).clone(),S=(E,T)=>{pt.set(...E).applyMatrix4(this.m),this.p.push(pt.x,pt.y,pt.z),pt.set(...T).applyMatrix3(A).normalize(),this.n.push(pt.x,pt.y,pt.z),this.c.push(o,c,h),this.a.push(0,0,u)};for(let E=0;E<d-1;E++)for(let T=0;T<i;T++){let v=E*i+T,M=E*i+(T+1)%i,C=v+i,D=M+i;for(let O of b>0?[v,M,D,v,D,C]:[v,D,M,v,C,D])S(x[O],_[O])}for(let[E,T]of[[0,-1],[d-1,1]]){if(s.open||Math.max(e[E][3],e[E][4]??e[E][3])<.004)continue;let v=e[E].slice(0,3),M=Math.sign((e[d-1][0]-e[0][0])*r[0]+(e[d-1][1]-e[0][1])*r[1]+(e[d-1][2]-e[0][2])*r[2]||1)*T,C=r.map(D=>D*M);for(let D=0;D<i;D++){let O=x[E*i+D],V=x[E*i+(D+1)%i];for(let G of b*T>0?[v,O,V]:[v,V,O])S(G,C)}}return this}leaf(t,e,i,s,r,o,c,h,u=0,f=0,p=i,a=s-3,l=r){let[d,x,g]=this.tint(t),m=e%2*.5,y=Math.floor(e/2)*.5;$r.setFromEuler(sl.set(u,h,f,"YXZ"));for(let[_,b]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){pt.set(_*o/2,e===3?b*c:(b-.5)*c,0).applyQuaternion($r),pt.x+=i,pt.y+=s,pt.z+=r,Ge.set(pt.x-p,(pt.y-a)*.9+.6,pt.z-l).normalize(),pt.applyMatrix4(this.m),this.leafP.push(pt.x,pt.y,pt.z),this.leafN.push(Ge.x,Ge.y,Ge.z);let A=e===3?.55+b*.6:1;this.leafC.push(d*A,x*A,g*A),this.leafA.push(m+(_+1)/2*.5,y+b*.5,5)}return this}geo(){let t=new Re,e=(r,o,c)=>new fe(o.length?r.concat(o):r,c),i=this.p.length/3,s=this.leafP.length/3;return t.setAttribute("position",e(this.p,this.leafP,3)),t.setAttribute("normal",e(this.n,this.leafN,3)),t.setAttribute("color",e(this.c,this.leafC,3)),t.setAttribute("aux",e(this.a,this.leafA,3)),t.addGroup(0,i,0),s&&t.addGroup(i,s,1),t}};function G1(n){let t=new qi(1,n),e=t.attributes.position,i=t.attributes.normal;for(let s=0;s<e.count;s++)i.setXYZ(s,e.getX(s),e.getY(s),e.getZ(s));return t}function W1(n,t){n.computeVertexNormals();let e=n.attributes.position,i=n.attributes.normal,s=new Map,r=o=>`${e.getX(o).toFixed(3)},${e.getY(o).toFixed(3)},${e.getZ(o).toFixed(3)}`;for(let o=0;o<e.count;o++){let c=s.get(r(o))||s.set(r(o),[0,0,0]).get(r(o));c[0]+=i.getX(o),c[1]+=i.getY(o),c[2]+=i.getZ(o)}for(let o=0;o<e.count;o++){let c=s.get(r(o)),h=Math.hypot(...c)||1;pt.set(i.getX(o)*t+c[0]/h*(1-t),i.getY(o)*t+c[1]/h*(1-t),i.getZ(o)*t+c[2]/h*(1-t)).normalize(),i.setXYZ(o,pt.x,pt.y,pt.z)}return n}var Un=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Mf=n=>{let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0};var rl=["#c99a72","#a97850","#8a5c3c","#d8b08c","#6e4a32"],$s=["#6b4a2e","#4a5560","#7a3b2e","#50603a","#8a7a58","#3f3a4c","#94602e","#2f5560"],se=(n,t)=>t.test(n),X1=Math.PI,ln=(n,t,e,i,s,r="#3a2a1a",o="#e9e2d2",c)=>{if(n.lo)return;let h=n.t;for(let u of[-1,1])n.t=7,n.ball(o,s,s,s*.8,u*t,e,i),n.ball(r,s*(c?.3:.55),s*(c?.75:.55),s*.4,u*t*1.03,e,i+s*.55);n.t=h},Nn=(n,t,e,i,s,r=4,o=0)=>{if(n.lo)return;let c=n.t;n.t=0;for(let h=0;h<r;h++)n.cyl("#e4dcc0",o?s*.3:0,o?0:s*.3,s,(h/(r-1)-.5)*i,t,e-Math.abs(h/(r-1)-.5)*i*.25,5);n.t=c};function _n(n,t,e,i,s,r="#2a2320",o="#3a2a1c",c=4){let h=(...p)=>n.ball(...p),u=n.t,f=p=>{let a=n.t;n.t=8,p(),n.t=a};switch(n.push(0,e,0,0,i),n.t=c,t){case"ibis":n.loft(s,[[0,-.25,-.12,.2,.2],[0,.05,-.05,.16,.17],[0,.3,.02,.24,.3],[0,.5,.04,.25,.31],[0,.66,.02,.15,.2],[0,.71,0,.04,.05]]),n.limb(r,[0,.4,.24],[0,.3,.62],.1,.07),n.limb(r,[0,.3,.62],[0,.08,.9],.07,.05),n.limb(r,[0,.08,.9],[0,-.2,1.02],.05,.02),ln(n,.21,.46,.16,.05,"#1a1410","#c8a060"),n.t=3,n.loft(o,[[0,-.5,-.12,.42,.2],[0,-.1,-.18,.42,.2],[0,.4,-.14,.33,.24],[0,.7,-.06,.2,.22],[0,.78,-.04,.04,.05]],16,{fold:.04,n:14});break;case"baboon":f(()=>{n.loft(o,[[0,-.3,-.15,.5,.36],[0,.05,-.2,.62,.42],[0,.4,-.22,.62,.4],[0,.7,-.18,.44,.32],[0,.85,-.12,.1,.1]],16,{fold:.07,n:11}),h(s,.4,.42,.36,0,.42,.05)}),n.loft(ot(s,"#aa5544",.4),[[0,.3,.2,.24,.24],[0,.24,.5,.2,.19],[0,.2,.78,.17,.16],[0,.18,.86,.1,.09]],12,{axis:"z"}),n.box(o,.46,.09,.14,0,.5,.32);for(let p of[-.06,.06])h(r,.025,.03,.02,p,.26,.87);ln(n,.13,.46,.4,.05,"#6a3a14","#d8b060"),Nn(n,.05,.82,.18,.1,2);break;case"jackal":case"set":case"bear":case"wolf":{let p=t==="bear",a=p||t==="wolf";n.t=a?8:c,n.loft(s,[[0,.05,-.3,.22,.26],[0,.36,-.18,.33,.34],[0,.42,.06,.33,.33],[0,.36,.28,.24,.25],[0,.24,.5,.16,.17],[0,.17,.82,.12,.12],[0,.15,.98,.08,.08]],14,{axis:"z"}),n.loft(ot(s,"#000",.2),[[0,.08,.2,.15,.06],[0,.06,.5,.11,.06],[0,.05,.85,.07,.04]],8,{axis:"z"}),n.t=7,h(r,.07,.055,.05,0,.2,1),n.t=a?8:c;for(let l of[-1,1])p?n.ball(s,.13,.14,.07,l*.27,.68,-.1):(n.push(l*.19,.62,-.1,0,1,a?0:-.05,-l*.12),n.loft(s,[[0,0,0,.13,.08],[0,.28,.01,t==="set"?.13:.1,.05],[0,t==="set"?.62:.5,0,t==="set"?.12:.02,.02]],8),n.pop());ln(n,.17,.46,.26,.05,"#1a1208","#d8a83a"),a&&Nn(n,.02,.92,.14,.1,2);break}case"lion":f(()=>{for(let p=0;p<(n.lo?7:15);p++){let a=p/(n.lo?7:15)*6.28;n.limb(o,[Math.cos(a)*.3,.36+Math.sin(a)*.3,-.05],[Math.cos(a)*.64,.32+Math.sin(a)*.64,-.3],.22,.07)}h(o,.55,.58,.4,0,.35,-.16),h(s,.38,.4,.36,0,.4,.14)}),n.t=8,n.loft(s,[[0,.28,.3,.22,.2],[0,.22,.52,.2,.17],[0,.2,.62,.13,.1]],12,{axis:"z"}),n.t=7,h(r,.1,.06,.05,0,.33,.62),n.t=8;for(let p of[-1,1])h(s,.12,.12,.06,p*.32,.74,.02);ln(n,.16,.47,.44,.055,"#1a1208","#d8a83a"),Nn(n,.03,.58,.18,.11,2);break;case"frog":n.loft(s,[[0,.2,-.45,.3,.24],[0,.26,-.1,.54,.36],[0,.24,.25,.52,.3],[0,.18,.5,.36,.2],[0,.16,.62,.12,.08]],16,{axis:"z"}),n.loft(ot(s,"#f0e8b0",.5),[[0,.02,-.3,.3,.16],[0,.03,.1,.47,.18],[0,.06,.48,.3,.1]],12,{axis:"z"}),n.t=7;for(let p of[-1,1])h(s,.17,.17,.17,p*.33,.52,.12),h("#d8c840",.13,.13,.1,p*.36,.56,.22),h("#14100c",.09,.035,.06,p*.37,.56,.29);n.t=c,n.lo||n.loft(r,[[-.46,.14,.3,.02,.015],[-.3,.13,.5,.02,.015],[0,.12,.61,.02,.015],[.3,.13,.5,.02,.015],[.46,.14,.3,.02,.015]],6);break;case"snake":if(n.loft(s,[[0,-.5,-.05,.24,.22],[0,-.2,-.1,.62,.12],[0,.1,-.08,.68,.12],[0,.32,-.02,.4,.16],[0,.45,.05,.28,.2],[0,.52,.1,.1,.1]],18),n.loft(s,[[0,.36,-.05,.27,.18],[0,.38,.2,.27,.18],[0,.34,.5,.19,.12],[0,.32,.66,.07,.05]],14,{axis:"z"}),n.loft(ot(s,"#fff0b0",.4),[[0,-.5,.08,.17,.1],[0,-.1,.02,.28,.06],[0,.2,.05,.2,.08]],10),ln(n,.2,.42,.4,.055,"#100c08","#e0c030",1),Nn(n,.14,.55,.16,.14,2),!n.lo)for(let p of[-.04,.04])n.limb("#a02a2a",[0,.27,.62],[p,.22,.95],.012,.008);break;case"falcon":case"eagle":n.loft(s,[[0,-.25,-.1,.28,.26],[0,.1,-.04,.27,.28],[0,.42,.02,.32,.36],[0,.62,0,.24,.28],[0,.72,-.02,.06,.07]],14),n.t=7,n.limb("#d0a040",[0,.42,.3],[0,.34,.5],.11,.08),n.limb("#3a3028",[0,.34,.5],[0,.18,.56],.07,.015),ln(n,.24,.46,.2,.065,"#100c08","#e0b030");break;case"goat":case"horned":{let p=t==="goat";n.t=p?8:c,p?(n.loft(s,[[0,.08,-.28,.22,.26],[0,.4,-.1,.31,.34],[0,.36,.18,.25,.26],[0,.2,.45,.17,.17],[0,.1,.66,.15,.13],[0,.08,.74,.08,.07]],14,{axis:"z"}),ln(n,.2,.43,.2,.05,"#100c08","#d8b040")):(Sf(n,s,r),ln(n,.125,.5,.29,.05,"#200808","#f0c030"));for(let a of[-1,1]){n.t=0;let l=[[.15,.7,.02],[.32,.98,-.08],[.5,1.12,-.28],[.6,1.05,-.5],[.6,.86,-.6]];for(let d=0;d<4;d++)n.limb("#c5b78f",[l[d][0]*a,l[d][1],l[d][2]],[l[d+1][0]*a,l[d+1][1],l[d+1][2]],.115-d*.025,.095-d*.027);n.t=8,p&&n.limb(s,[a*.28,.52,-.05],[a*.52,.42,-.08],.08,.03)}p?(n.t=8,n.cyl(o,.02,.1,.36,0,-.32,.56,6)):Nn(n,.13,.33,.16,.09,2,1);break}case"horse":n.t=8,n.loft(s,[[0,.1,-.35,.2,.3],[0,.48,-.12,.26,.34],[0,.44,.15,.24,.28],[0,.24,.5,.16,.19],[0,.08,.82,.15,.15],[0,.04,.94,.08,.08]],14,{axis:"z"});for(let p of[-1,1])n.loft(s,[[p*.13,.74,-.12,.07,.06],[p*.15,.92,-.1,.06,.03],[p*.14,1.04,-.1,.01,.01]],8);for(let p=0;p<5;p++)n.limb(o,[0,.76-p*.16,-.26-p*.1],[.1,.6-p*.18,-.4-p*.1],.1,.04);ln(n,.22,.5,.16,.055);break;case"croc":case"dragon":case"lizard":if(n.loft(s,[[0,.16,-.4,.32,.26],[0,.32,-.1,.38,.3],[0,.3,.15,.33,.23],[0,.25,.5,.22,.14],[0,.23,.95,.17,.11],[0,.23,1.2,.15,.1],[0,.22,1.27,.07,.04]],14,{axis:"z"}),n.loft(ot(s,"#efe6c0",.4),[[0,.06,-.2,.28,.12],[0,.08,.3,.22,.08],[0,.1,.9,.15,.06],[0,.12,1.2,.1,.04]],10,{axis:"z"}),ln(n,.24,.53,.12,.075,"#100c08","#d8b030",1),!n.lo)for(let p of[-1,1])for(let a=0;a<6;a++)n.t=0,n.cyl("#e8e0c4",.003,.026,.1,p*(.2-a*.008),.1,.4+a*.14,5);if(n.t=c,t==="dragon")for(let p of[-1,1])n.t=0,n.limb("#c5b78f",[p*.2,.55,-.15],[p*.36,.86,-.5],.1,.06),n.limb("#c5b78f",[p*.36,.86,-.5],[p*.34,1.02,-.85],.06,.015);else for(let p=0;p<4;p++)n.cyl(ot(s,"#000",.3),.07,.01,.16,0,.53-p*.02,-.05-p*.14,5);break;case"rat":n.t=8,n.loft(s,[[0,.2,-.35,.26,.28],[0,.32,-.05,.3,.31],[0,.28,.25,.22,.22],[0,.18,.55,.12,.12],[0,.14,.76,.06,.06]],12,{axis:"z"}),n.t=4,h("#b07a74",.05,.045,.05,0,.15,.78);for(let p of[-1,1])h(ot(s,"#d99",.5),.15,.17,.04,p*.25,.58,-.08,1,0,p*.4);if(ln(n,.17,.38,.3,.045,"#100808","#1a1010"),Nn(n,.02,.7,.06,.1,2),!n.lo)for(let p of[-1,1])for(let a=0;a<3;a++)n.limb("#cfc6b8",[p*.06,.16,.66],[p*.4,.1+a*.07,.6],.006,.004);break;case"fish":n.loft(s,[[0,.2,-.45,.3,.38],[0,.34,-.1,.42,.46],[0,.32,.25,.36,.38],[0,.24,.5,.24,.24],[0,.2,.6,.1,.1]],16,{axis:"z"}),n.t=7;for(let p of[-1,1])h("#e8e4d0",.15,.16,.16,p*.3,.45,.2),h("#101418",.08,.09,.08,p*.38,.46,.29);n.t=4;for(let p=0;p<5;p++)n.limb(ot(s,"#c05a4a",.35),[0,.62-Math.abs(p-2)*.02,.15-p*.16],[0,1.02-Math.abs(p-1.5)*.08,-.05-p*.2],.04,.015);for(let p of[-1,1])for(let a=0;a<3;a++)n.limb(ot(s,"#c05a4a",.35),[p*.33,.25-a*.12,-.1],[p*.72,.3-a*.2,-.35],.05,.015);n.lo||n.loft(r,[[-.24,.12,.44,.025,.03],[0,.13,.585,.03,.035],[.24,.12,.44,.025,.03]],6);break;case"skull":if(n.t=0,n.loft(s,[[0,.2,.02,.24,.27],[0,.36,-.02,.33,.38],[0,.56,-.03,.36,.42],[0,.74,-.05,.3,.36],[0,.87,-.06,.14,.18],[0,.9,-.06,.03,.04]],18),n.loft(s,[[0,.02,.2,.2,.13],[0,.14,.22,.19,.13],[0,.26,.22,.21,.14]],12,{sq:.8}),n.loft(s,[[0,-.12,.2,.14,.11],[0,-.02,.18,.2,.15]],12),!n.lo)for(let p of[-1,1])h("#0c0a08",.095,.085,.07,p*.145,.45,.3),n.limb(s,[p*.24,.32,.22],[p*.31,.3,-.05],.035,.03);if(h("#0c0a08",.045,.07,.04,0,.3,.345),!n.lo)for(let p=0;p<6;p++)n.box("#efe6cc",.042,.075,.035,(p-2.5)*.052,-.01,.32-Math.abs(p-2.5)*.018);break;case"troll":n.loft(s,[[0,-.12,.02,.26,.26],[0,.06,.16,.32,.32],[0,.22,.16,.34,.36],[0,.44,.06,.36,.4],[0,.7,-.02,.3,.36],[0,.84,-.05,.06,.08]],16),n.limb(s,[0,.42,.4],[0,.2,.78],.1,.13),n.limb(s,[0,.2,.78],[0,.06,.84],.13,.05),n.box(ot(s,"#000",.2),.5,.13,.16,0,.5,.36),f(()=>{for(let p=0;p<(n.lo?5:13);p++){let a=p*2.4,l=Math.sin(a)*.28;n.limb(o,[l,.72,-.1-p%4*.08],[l*1.9,.25-p%3*.25,-.3-p%3*.1],.11,.02)}});for(let p of[-1,1])n.loft(s,[[p*.34,.28,0,.05,.1],[p*.6,.42,-.08,.04,.1],[p*.85,.6,-.18,.01,.015]],8);ln(n,.15,.44,.4,.055,"#1a0c04","#e8c030"),Nn(n,.05,.46,.3,.2,2,1);break;case"goblin":n.loft(s,[[0,-.08,0,.18,.2],[0,.08,.12,.26,.28],[0,.3,.06,.37,.38],[0,.52,0,.36,.38],[0,.7,-.03,.22,.25],[0,.76,-.03,.04,.05]],16),n.limb(s,[0,.3,.38],[0,.16,.68],.08,.04);for(let p of[-1,1])n.loft(s,[[p*.3,.32,0,.06,.1],[p*.58,.45,-.06,.04,.11],[p*.95,.66,-.16,.01,.015]],8);ln(n,.15,.4,.33,.075,"#200c04","#ffcf4a",1),n.box(ot(s,"#000",.25),.42,.06,.1,0,.49,.34,.1),Nn(n,.1,.38,.22,.08,4,1);break;default:{if(Sf(n,s,r),ln(n,.118,.5,.3,.042,t==="woman"?"#3a5a4a":"#3a2a1a"),!n.lo){for(let p of[-1,1])n.box(o,.13,.03,.04,p*.12,.575,.325,0,p*.2),h(s,.045,.09,.06,p*.325,.46,-.01);n.t=4,h(ot(s,"#a03a34",.4),.09,.028,.03,0,.25,.315)}if(t!=="bald"&&f(()=>n.loft(o,[[0,.38,-.16,.33,.22],[0,.58,-.1,.355,.32],[0,.74,-.06,.34,.37],[0,.9,-.05,.25,.28],[0,.99,-.05,.05,.06]],16,{fold:.025,n:13})),t==="woman"&&f(()=>n.loft(o,[[0,-.5,-.2,.3,.1],[0,-.1,-.22,.36,.15],[0,.4,-.18,.37,.24],[0,.7,-.1,.34,.3]],14,{fold:.06,n:10})),t==="king"){n.t=2,n.cyl("#d8b040",.36,.39,.16,0,.7,-.03,16);for(let p=0;p<8;p++)n.cyl("#d8b040",.06,.005,.2,Math.cos(p*.785)*.37,.84,Math.sin(p*.785)*.37-.03,5);n.t=7,h("#a02a2a",.05,.05,.03,0,.78,.36)}if((t==="king"||t==="man"&&s.charCodeAt(2)%2)&&f(()=>n.loft(o,[[0,-.22,.24,.06,.05],[0,-.02,.2,.18,.12],[0,.16,.14,.27,.2],[0,.3,.06,.3,.24]],12,{fold:.06,n:9})),t==="soldier"){n.t=2,n.loft("#a8813c",[[0,.36,-.08,.37,.36],[0,.62,-.04,.4,.42],[0,.82,-.04,.35,.38],[0,1,-.05,.16,.18],[0,1.05,-.05,.03,.03]],18),n.box("#a8813c",.07,.34,.05,0,.34,.37);for(let p of[-1,1])n.box("#a8813c",.06,.34,.22,p*.33,.12,.12,0,0,-p*.08);n.t=8;for(let p=0;p<9;p++)n.limb("#8c2f26",[0,1-Math.abs(p-3)*.035,.28-p*.1],[0,1.3-Math.abs(p-3.5)*.05,.3-p*.12],.05,.035)}t==="priest"&&(n.t=3,n.loft("#e4dcc4",[[0,.64,-.02,.36,.38],[0,.8,-.04,.36,.38],[0,1.15,-.08,.3,.3],[0,1.42,-.1,.16,.16],[0,1.48,-.1,.03,.03]],16))}}n.t=u,n.pop()}function Sf(n,t,e){if(n.loft(t,[[0,-.2,-.03,.17,.17],[0,.04,-.01,.17,.18],[0,.1,.08,.16,.2],[0,.18,.07,.235,.25],[0,.32,.03,.285,.3],[0,.46,.01,.31,.325],[0,.62,-.02,.32,.34],[0,.78,-.05,.285,.32],[0,.9,-.06,.16,.19],[0,.95,-.06,.03,.04]],20),!n.lo){n.limb(t,[0,.53,.3],[0,.37,.39],.028,.052);for(let i of[-1,1])n.ball(t,.032,.03,.035,i*.045,.355,.365);n.ball(t,.1,.07,.08,0,.12,.24);for(let i of[-1,1])n.ball(t,.1,.08,.08,i*.16,.37,.21)}}function Zs(n,t){let{skin:e=rl[0],cloth:i=$s[0],kind:s="man",bulk:r=1,robe:o=!1,hold:c=null,h=5.8,hair:u,pose:f=0,tail:p,legs:a=ot(i,"#000",.35),armour:l,wings:d,bone:x,skinT:g=4,cloak:m}=t,y=h/5.8,_=r,b=n.lo;n.push(0,0,0,0,y);let A=.74*_,S="#5b3f22",E=/troll|goat|croc|frog|horned|fish/.test(s),T=L=>{let q=n.t;n.t=x?0:g,L(),n.t=q},v=(L,q=3)=>{let k=n.t;n.t=q,L(),n.t=k};if(o)v(()=>{if(n.loft(i,[[0,.02,0,.92*_,.8*_,.09],[0,.5,0,.8*_,.68*_,.08],[0,1.6,0,.62*_,.5*_,.055],[0,2.8,0,.5*_,.37*_,.02],[0,3.1,.01,.5*_,.36*_,.01],[0,3.9,.03,.6*_,.4*_,.012],[0,4.45,0,.7*_,.36*_,0],[0,4.72,-.02,.4*_,.27*_,0],[0,4.9,-.02,.2*_,.19*_,0]],28,{n:9}),n.loft(ot(i,"#d8b060",.55),[[0,2.86,0,.525*_,.395*_],[0,3.06,0,.525*_,.395*_]],20,{open:1}),!b){n.box(ot(i,"#d8b060",.55),.17,1.7,.04,.08,1.2,.5*_,-.1);for(let L of[-1,1])n.box(ot(a,"#000",.3),.2,.13,.5,L*.24,0,.62*_)}});else for(let L of[-1,1]){let q=[L*.27*_,2.8,0],k=[L*.33*_,1.52,.08],Y=[L*.35*_,.3,-.04];if(x){n.t=0,n.limb(e,q,k,.085,.075),n.limb(e,k,Y,.08,.05),n.ball(e,.12,.12,.12,...k),n.limb(e,[Y[0],.1,-.1],[Y[0],.06,.45],.08,.09);continue}let j=!!(E&&!l);(j?T:v)(()=>{n.loft(j?e:a,[[q[0],2.95,0,.29*_,.31*_],[L*.29*_,2.45,.02,.29*_,.31*_],[L*.31*_,1.95,.06,.225*_,.24*_],[k[0],1.52,.08,.175*_,.19*_],[L*.34*_,1.36,.05,.165*_,.17*_]],14)}),(j?T:v)(()=>n.loft(j?e:ot(a,"#3a2a1c",.5),[[L*.34*_,1.45,.06,.17*_,.18*_],[L*.35*_,1.05,-.03,.195*_,.21*_],[L*.35*_,.6,-.04,.135*_,.14*_],[Y[0],.25,-.04,.125*_,.14*_]],14),1);let yt=j?e:"#3f2c1c",Lt=()=>{if(n.loft(yt,[[Y[0],.13,-.2,.1*_,.12],[Y[0],.16,.02,.15*_,.17],[Y[0],.11,.3,.17*_,.11],[Y[0],.07,.5,.13*_,.07],[Y[0],.06,.57,.05,.03]],12,{axis:"z"}),j&&!b)for(let wt=-1;wt<2;wt++)n.t=0,n.limb("#3a3024",[Y[0]+wt*.1*_,.07,.5],[Y[0]+wt*.13*_,.03,.72],.04,.01),n.t=g};j?T(Lt):v(Lt,1)}if(x){n.t=0;for(let L=0;L<(b?1:9);L++)b?n.limb(e,[0,2.7,-.08],[0,4.8,-.05],.09,.08):n.ball(e,.085,.1,.1,0,2.95+L*.225,-.1);for(let L=0;L<(b?3:6);L++){let q=b?L*2:L;n.push(0,3.42+q*.2,0,0,1,.22),n.ring(e,.34+.09*Math.sin((q+1)*.5),.032,0,0,.04,X1/2,0,16),n.pop()}n.box(e,.08,1,.05,0,3.45,.42),n.loft(e,[[0,2.62,0,.22,.16],[0,2.8,0,.4,.22],[0,2.98,-.03,.46,.2]],14,{fold:.08,n:2});for(let L of[-1,1])n.limb(e,[L*.08,4.62,.25],[L*.66,4.62,.02],.045,.05),n.loft(e,[[L*.4,3.9,-.3,.05,.02],[L*.42,4.5,-.3,.2,.035]],8);!o&&t.cloth&&v(()=>{n.loft(i,[[0,1.9,.03,.5,.36,.1],[0,2.5,0,.46,.32,.06],[0,2.95,0,.47,.3,.02]],18,{n:7,open:1})})}else if(!o){let L=l||(E&&s!=="fish"&&r>1.1?null:i),q=[[0,2.72,0,.46*_,.34*_],[0,3.1,.01,.44*_,.32*_],[0,3.5,.03,.5*_,.36*_],[0,3.95,.05,.6*_,.41*_],[0,4.3,.02,.68*_,.4*_],[0,4.55,-.02,.62*_,.33*_],[0,4.72,-.03,.38*_,.26*_],[0,4.92,-.03,.19*_,.19*_]];if(L?v(()=>n.loft(L,q,22,{sq:.9}),l?2:3):T(()=>n.loft(e,q,22,{sq:.9})),!L&&!b&&T(()=>{for(let k of[-1,1]){n.ball(e,.27*_,.2*_,.14*_,k*.26*_,4.12,.33*_);for(let Y=0;Y<3;Y++)n.ball(e,.13*_,.1*_,.07*_,k*.13*_,3.76-Y*.23,.34*_)}}),v(()=>{n.loft(L&&!l?i:ot(i,"#000",.15),[[0,1.95,.02,.6*_,.5*_,.08],[0,2.4,0,.54*_,.43*_,.05],[0,2.95,0,.47*_,.35*_,.01]],24,{n:9,open:1})}),l&&!b){for(let k=0;k<10;k++){let Y=k*.628;n.t=1,n.box(S,.2*_,.85,.05,Math.sin(Y)*.5*_,2,Math.cos(Y)*.4*_,.1,Y)}for(let k of[-1,1])n.t=2,n.ball(l,.27*_,.2*_,.29*_,k*A,4.55,0),n.ball(l,.22*_,.17*_,.13*_,k*.24*_,4.12,.33*_);n.t=null}v(()=>{n.loft(S,[[0,2.88,0,.49*_,.37*_],[0,3.06,0,.49*_,.37*_]],20,{open:1})},1),b||(n.t=2,n.box("#b08a3c",.17,.17,.05,0,2.89,.38*_),n.t=1,n.box(S,.24,.28,.14,.34*_,2.62,.3*_,0,.6),n.t=null)}m&&!x&&v(()=>n.loft(m,[[0,.7,-.5*_,.72*_,.16,.14],[0,2.5,-.42*_,.64*_,.13,.1],[0,4.2,-.34*_,.66*_,.12,.04],[0,4.72,-.16*_,.5*_,.18,.01]],22,{n:9}));let M=(L,q)=>{let k=[L*A,4.46,-.01],Y=[L*(A+.17),3.6,q?.1:-.08],j=q?[L*(A+.06),3.38,.92]:[L*(A+.16),2.72,.16],yt=j.map((Lt,wt)=>Y[wt]+(Lt-Y[wt])*.86);if(x)n.t=0,n.limb(e,k,Y,.07,.06),n.limb(e,Y,j,.055,.045),n.ball(e,.085,.085,.085,...Y);else{let Lt=o||l||!E;(Lt?v:T)(()=>{n.limb(Lt?i:e,k,Y,(o?.22:.2)*_,.155*_,9),o&&n.limb(i,Y,yt,.17*_,.26*_,9)}),o||T(()=>{n.limb(e,Y,Y.map((wt,Qt)=>wt+(j[Qt]-wt)*.35),.15*_,.155*_,8),n.limb(e,Y.map((wt,Qt)=>wt+(j[Qt]-wt)*.35),j,.155*_,.09*_,8)}),l&&!b&&(n.t=1,n.limb("#4a3020",Y.map((wt,Qt)=>wt+(j[Qt]-wt)*.4),yt,.165*_,.125*_,8),n.t=null)}return T(()=>{if(b)return n.ball(e,.13*_,.13*_,.13*_,...j);let Lt=q?[0,0,1]:[0,-1,.15],wt=x?.035:.042*_;x||n.ball(e,.095*_,.11*_,.11*_,...j);for(let Qt=0;Qt<4;Qt++){let ee=(Qt-1.5)*.065*_,K=q?[j[0]+.03*L,j[1]+ee,j[2]+.06]:[j[0],j[1]-.06,j[2]+ee],tt=[K[0]+Lt[0]*.13,K[1]+Lt[1]*.13,K[2]+Lt[2]*.1],xt=q?[tt[0]-L*.12,tt[1],tt[2]-.02]:[tt[0]-L*.05,tt[1]-.11,tt[2]+.02];n.limb(e,K,tt,wt,wt),n.limb(E?ot(e,"#000",.4):e,tt,xt,wt,wt*(E?.3:.8))}n.limb(e,[j[0]-L*.05,j[1],j[2]],q?[j[0]-L*.13,j[1]+.08,j[2]+.12]:[j[0]-L*.08,j[1]-.12,j[2]+.14],wt*1.1,wt*.8)}),j},C=M(1,!!c||f),D=M(-1,c==="shield"||c==="book"||f>1),O="#6a4a2a",V="#9aa0a4";if(n.t=null,(c==="spear"||c==="staff")&&(n.t=1,n.cyl(O,.055,.05,7,C[0],.1,C[2]+.08,8),c==="spear"?(n.t=2,n.loft(V,[[C[0],6.9,C[2]+.08,.05,.05],[C[0],7.08,C[2]+.08,.055,.05],[C[0],7.2,C[2]+.08,.16,.035],[C[0],7.4,C[2]+.08,.13,.03],[C[0],7.95,C[2]+.08,.005,.005]],8),n.cyl("#8a6a30",.075,.075,.14,C[0],6.8,C[2]+.08,8)):(n.t=2,n.ring("#c9a040",.24,.045,C[0],7.32,C[2]+.08,0),n.t=7,n.ball("#7ab8d0",.15,.15,.15,C[0],7.32,C[2]+.08))),(c==="sword"||c==="shield")&&(n.push(C[0],C[1],C[2]+.1,0,1,.5),n.t=2,n.loft(V,[[0,.22,0,.085,.022],[0,1.9,0,.07,.02],[0,2.35,0,.035,.015],[0,2.55,0,.004,.004]],8,{sq:1.4}),n.box("#8a6a30",.5,.08,.12,0,.16,0),n.ball("#8a6a30",.075,.075,.075,0,-.26,0),n.t=1,n.cyl("#4a3020",.042,.042,.38,0,-.2,0,8),n.pop()),c==="shield"){if(n.push(D[0]-.1,D[1]+.1,D[2]+.16,-.25,1,0),n.t=1,n.loft("#7a4b2a",[[0,0,-.04,.98,.98],[0,0,.03,1,1],[0,0,.09,.8,.8],[0,0,.16,.4,.4],[0,0,.18,.1,.1]],26,{axis:"z"}),n.t=2,n.ring("#8a6a30",.97,.055,0,0,.03,0,0,24),n.ball(V,.24,.24,.15,0,0,.17),!b)for(let L=0;L<8;L++)n.ball(V,.045,.045,.04,Math.cos(L*.785)*.72,Math.sin(L*.785)*.72,.11);n.pop()}if(c==="club"&&(n.t=1,n.loft(O,[[C[0],C[1]-.35,C[2]+.02,.08,.08],[C[0],C[1]+.2,C[2]+.14,.09,.09],[C[0]+.1,C[1]+1.2,C[2]+.32,.2,.2],[C[0]+.14,C[1]+1.8,C[2]+.42,.29,.27],[C[0]+.16,C[1]+2.12,C[2]+.48,.2,.19],[C[0]+.16,C[1]+2.2,C[2]+.5,.05,.05]],12,{rough:.12}),!b))for(let L=0;L<7;L++){let q=L*2.2;n.cyl("#5a5c60",.05,.004,.22,C[0]+.13+Math.cos(q)*.28,C[1]+1.35+L*.1,C[2]+.38+Math.sin(q)*.28,5,Math.sin(q)*1.5,0,-Math.cos(q)*1.5)}if(c==="axe"&&(n.t=1,n.cyl(O,.06,.055,3.4,C[0],C[1]-1,C[2]+.1,8),n.t=2,n.push(C[0],C[1]+1.95,C[2]+.1),n.loft(V,[[0,0,-.12,.09,.13],[0,0,.1,.08,.14],[0,-.02,.4,.05,.3],[0,-.05,.62,.012,.5]],12,{axis:"z"}),n.pop()),c==="book"){n.t=1,n.push(0,3.38,1.02,0,1,.4),n.box("#7a3b2e",1,.05,.72),n.t=3;for(let L of[-1,1])n.box("#e6dcc0",.46,.07,.64,L*.24,.05,0,0,0,L*.06);n.pop()}if(n.t=g,p){let L=[[0,2.7,-.3,.26],[0,2,-.75,.22],[0,1.1,-1.2,.16],[.1,.45,-1.75,.1],[.25,.2,-2.4,.03]];for(let q=0;q<4;q++)n.limb(e,L[q],L[q+1],L[q][3]*_,L[q+1][3]*_,9)}if(d)for(let L of[-1,1]){let q=[L*.3,4.4,-.35],k=[L*1.5,5.9,-.8],Y=[[L*3.3,5.3,-1.2],[L*3.1,3.6,-1.1],[L*2.2,2.5,-.95],[L*1.1,2.3,-.7]],j=ot(e,"#000",.3);n.limb(j,q,k,.13,.09),Y.forEach(wt=>n.limb(j,k,wt,.07,.02));let yt=ot(e,"#1a0808",.5),Lt=[...Y,[L*.3,3,-.4]];for(let wt=0;wt<4;wt++)cn(n,yt,k,Lt[wt],Lt[wt+1]);cn(n,yt,k,Lt[4],q)}_n(n,s,s==="man"||s==="woman"?4.82:4.85,(r>1.35?1.2:.98)*(h<4.5?1.12:1),e,void 0,u,g),n.t=null,n.pop()}function cn(n,t,e,i,s){let r=n.tint(t),o=[(i[1]-e[1])*(s[2]-e[2])-(i[2]-e[2])*(s[1]-e[1]),(i[2]-e[2])*(s[0]-e[0])-(i[0]-e[0])*(s[2]-e[2]),(i[0]-e[0])*(s[1]-e[1])-(i[1]-e[1])*(s[0]-e[0])],c=Math.hypot(...o)||1,h=n.m.elements,u=a=>[h[0]*a[0]+h[4]*a[1]+h[8]*a[2]+h[12],h[1]*a[0]+h[5]*a[1]+h[9]*a[2]+h[13],h[2]*a[0]+h[6]*a[1]+h[10]*a[2]+h[14]],f=Math.hypot(h[0],h[1],h[2]),p=a=>[(h[0]*a[0]+h[4]*a[1]+h[8]*a[2])/f,(h[1]*a[0]+h[5]*a[1]+h[9]*a[2])/f,(h[2]*a[0]+h[6]*a[1]+h[10]*a[2])/f];for(let[a,l]of[[[e,i,s],1],[[e,s,i],-1]])for(let d of a)n.p.push(...u(d)),n.n.push(...p(o.map(x=>x/c*l))),n.c.push(r[0],r[1],r[2]),n.a.push(0,0,r[3])}function Ef(n,{c:t,L:e=3,H:i=2.4,r:s=.6,kind:r="wolf",tail:o=1.4,legw:c=.16,hair:h,belly:u,t:f=8}){let p=i-s*.55,a=e/2,l=c*.98,d=u||ot(t,"#e8dcc0",.18);n.t=f,n.loft(t,[[0,p,-a*1.02,s*.3,s*.35],[0,p+.04,-a*.85,s*.78,s*.82],[0,p,-a*.5,s*.9,s*.92],[0,p-s*.02,0,s*.84,s*.84],[0,p-s*.08,a*.4,s*1.02,s*1.08],[0,p+s*.05,a*.75,s*.88,s*.98],[0,p+s*.3,a*1.05,s*.55,s*.62],[0,p+s*.5,a*1.2,s*.3,s*.35]],18,{axis:"z"}),n.loft(d,[[0,p-s*.35,-a*.5,s*.5,s*.52],[0,p-s*.4,a*.1,s*.55,s*.52],[0,p-s*.45,a*.5,s*.55,s*.6]],12,{axis:"z"});for(let x of[-1,1]){let g=a*.62,m=-a*.68,y=x*s*.62;n.limb(t,[y,p-s*.1,g],[y*1.08,i*.5,g-.06],l*1.5,l),n.limb(t,[y*1.08,i*.5,g-.06],[y*1.05,.2,g+.02],l,l*.62),n.limb(t,[y,p,m],[y*1.1,i*.52,m+.22],l*2,l*1.1),n.limb(t,[y*1.1,i*.52,m+.22],[y*1.1,i*.3,m-.22],l*1.1,l*.7),n.limb(t,[y*1.1,i*.3,m-.22],[y*1.08,.18,m-.1],l*.7,l*.62);for(let _ of[g+.06,m-.04])if(n.ball(t,l*.95,.13,l*1.35,y*1.06,.12,_+.1),!n.lo)for(let b=-1;b<2;b++)n.t=0,n.limb("#2c2620",[y*1.06+b*l*.5,.1,_+l*1.2],[y*1.06+b*l*.55,.03,_+l*1.7],l*.18,.01),n.t=f}if(r==="wolf"&&!n.lo)for(let x=0;x<9;x++)n.limb(ot(t,"#000",.25),[0,p+s*.85,a*(.8-x*.14)],[0,p+s*1.02,a*(.55-x*.14)],.09,.03);if(n.limb(t,[0,p+s*.25,a*.85],[0,p+s*1.05,a*1.25],s*.62,s*.46,10),n.push(0,0,a*1.25),_n(n,r,p+s*.72,s*1.35,t,void 0,h,f),n.pop(),n.t=f,o){let x=[0,p+s*.3,-a*.98],g=[0,p-.1,-a-o*.5],m=[.1,p-.55,-a-o];n.limb(t,x,g,s*.22,s*.24),n.limb(t,g,m,s*.24,.05)}}var Xc=(n,t,e)=>{n.push(0,0,t),e(),n.pop()};function qc(n,t,e,i=!1){let s=new En(i),r=Un(e+Mf(t||n)),o=a=>a[Math.floor(r()*a.length)],c=(t||"").toLowerCase(),h=a=>{for(let[l,d]of[["black","#25242a"],["white","#e4e0d4"],["albino","#e9e2d8"],["red","#a03a2a"],["green","#4f7a3a"],["blue","#3f5f94"],["brown","#6a4a30"],["grey","#86868a"],["gray","#86868a"],["yellow","#c8a83a"],["gold","#c89a3a"],["violet","#6a4a8a"],["bronze","#8a6a34"],["iron","#5a5c60"],["stone","#8f8a80"],["crystal","#a8c8d8"],["fire","#c8521e"],["clay","#9a6a4a"],["obsidian","#1d1b22"]])if(c.includes(l))return d;return a};/petrif|statue/.test(c)&&(s.mono="#8f8a80",s.monoT=0);let u=se(c,/priest|cleric|acolyte|cultist|monk|wizard|mage|magic|sorcer|scholar|sage|oracle|alchem|shaman|necro|warlock|druid/)?"robe":se(c,/guard|soldier|warrior|fighter|legion|captain|leader|chief|knight|merc|thegn|marine|hoplite/)?"war":se(c,/slave|prisoner|captive|child|servant|worker/)?"poor":"any",f=a=>Zs(s,a),p=se(c,/captain|leader|chief|king|lord|queen|general/);switch(s.t=4,n){case"troll":f({skin:h("#5f7a58"),cloth:"#5a4632",kind:"troll",bulk:1.55,h:se(c,/child|young|whelp/)?5:8.4,hair:"#2c3a2c",hold:u==="robe"?"staff":o(["club",null,"axe"]),robe:u==="robe"});break;case"goblin":f({skin:h("#8a8a4a"),cloth:o($s),kind:"goblin",h:se(c,/bugbear|hobgoblin|ogre/)?6.4:3.9,bulk:1.05,armour:u==="war"?"#6e6a58":void 0,hold:o(["spear","sword","club",null])});break;case"frogman":f({skin:h("#5f7c48"),cloth:o(["#4a4030","#64503a","#3a5048"]),kind:"frog",h:5,bulk:1.2,hold:u==="robe"?"staff":o(["spear","club",null]),robe:u==="robe"});break;case"zombie":f({skin:h("#7f8466"),cloth:o(["#4c443a","#5a5348","#3f4440"]),kind:"man",hair:"#2a2620",pose:2});break;case"skeleton":f({skin:h("#d9d0b8"),cloth:"#5a4a3a",bone:!0,kind:"skull",hold:o(["sword","spear",null,"shield"])});break;case"golem":{let a=h("#8a8478");s.mono=a,s.monoT=se(c,/iron|bronze|gold|metal/)?2:se(c,/crystal|glass/)?7:se(c,/flesh/)?4:0,Zs(s,{skin:a,cloth:a,legs:a,armour:ot(a,"#000",.12),kind:"bald",bulk:1.5,h:8});break}case"robot":{let a=h("#9a8a5c");s.t=2,s.loft(a,[[0,1.5,0,.55,.55],[0,1.8,0,.95,.9],[0,2.9,0,1.12,1.02],[0,3.8,0,1.05,.95],[0,4.1,0,.7,.65]],24),s.loft(a,[[0,4.05,0,.95,.92],[0,4.4,0,1,.98],[0,4.85,0,.72,.7],[0,5.05,0,.2,.2]],24);for(let l of[2.1,3.6])s.ring("#6e5f38",l>3?1.08:1.02,.05,0,l,0);if(s.ring("#4a4a48",.32,.07,0,4.45,.93,0),s.t=6,s.ball("#7fe0ff",.27,.27,.14,0,4.45,.95),s.t=2,!i)for(let l=0;l<16;l++)s.ball("#6e5f38",.05,.05,.05,Math.cos(l*.393)*1.13,2.9,Math.sin(l*.393)*1.03);for(let l of[-1,1]){s.limb("#5e5a50",[l*.5,1.8,0],[l*.85,1,.25],.2,.17),s.limb("#5e5a50",[l*.85,1,.25],[l*.8,.2,0],.17,.15),s.loft("#4a4a48",[[l*.8,0,.08,.36,.5],[l*.8,.2,.05,.28,.38]],16),s.ball("#6e5f38",.3,.3,.3,l*1.12,3.7,0),s.limb("#5e5a50",[l*1.15,3.7,0],[l*1.55,2.8,.1],.17,.15),s.limb("#5e5a50",[l*1.55,2.8,.1],[l*1.45,2.3,.8],.15,.13);for(let d of[-1,1])s.limb("#4a4a48",[l*1.45,2.3+d*.1,.8],[l*1.42,2.3+d*.06,1.2],.07,.03)}break}case"ghost":{let a="#b9d4dc";s.t=7,s.loft(a,[[.25,.7,-.5,.1,.06,.2],[.12,1.4,-.25,.38,.24,.2],[0,2.4,-.05,.55,.38,.12],[0,3.4,0,.5,.34,.05],[0,4.2,0,.72,.38,.02],[0,4.55,0,.5,.3,0],[0,4.8,0,.2,.18,0]],24,{n:7,twist:.2});for(let l of[-1,1]){s.limb(a,[l*.68,4.3,0],[l*.9,3.6,.4],.19,.15),s.limb(a,[l*.9,3.6,.4],[l*.7,3.6,1.2],.15,.06);for(let d=-1;d<2;d++)s.limb(a,[l*.7,3.6,1.2],[l*(.7+d*.09),3.52,1.55],.035,.012)}_n(s,"skull",4.6,1,a);break}case"goatman":f({skin:h("#8a6a4a"),cloth:"#5a4632",kind:"goat",h:6.4,bulk:1.25,skinT:8,hold:o(["spear","axe","club"])});break;case"lizardman":f({skin:h("#4f7a5a"),cloth:"#6a5a3a",kind:"croc",h:6.4,bulk:1.15,tail:!0,hold:o(["spear","club"])});break;case"fishman":f({skin:h("#5a8088"),cloth:"#4a5a4a",kind:"fish",bulk:1.1,hold:o(["spear",null])});break;case"baboon":if(se(c,/thoth|priest|scribe/))f({skin:"#7a6a50",cloth:"#d8ccb0",kind:"baboon",h:5,robe:!0,hair:"#8a7a5a",skinT:8});else{let a=h("#7a6a4a");Ef(s,{c:a,L:2.6,H:2.2,r:.62,kind:"baboon",tail:1,hair:ot(a,"#fff",.15)})}break;case"halfling":f({skin:o(rl),cloth:o($s),h:3.5,hair:"#5a3a20",hold:u==="war"?"sword":null});break;case"dwarf":f({skin:o(rl),cloth:o($s),h:4.3,bulk:1.35,hair:"#7a4a24",armour:u==="war"?"#7a7e84":void 0,hold:"axe"});break;case"demon":f({skin:h("#8a3428"),cloth:"#2a1e1c",kind:"horned",h:7.2,bulk:1.35,wings:r()>.35,tail:!0,hold:o(["sword",null])});break;case"wolf":Ef(s,{c:h(se(c,/bear/)?"#4a3626":se(c,/cat|lion|leopard|panther|tiger/)?"#b08a4a":se(c,/boar|pig/)?"#5a463a":"#6a6258"),L:se(c,/bear/)?4.6:3.4,H:se(c,/bear/)?3.6:2.7,r:se(c,/bear/)?1.05:.62,kind:se(c,/lion/)?"lion":se(c,/bear/)?"bear":"wolf",tail:se(c,/bear/)?.3:1.5,legw:se(c,/bear/)?.34:.18,hair:"#5a3a1c"});break;case"lizard":{let a=h("#6a7a4a"),l=ot(a,"#efe6c0",.4);s.loft(a,[[0,.3,-4.6,.03,.03],[.35,.35,-3.7,.14,.14],[.2,.55,-2.7,.3,.28],[0,.8,-1.7,.52,.42],[0,.92,-.6,.8,.55],[0,.92,.5,.84,.56],[0,.88,1.4,.6,.45],[0,.86,2,.42,.36],[0,.84,2.3,.3,.26]],18,{axis:"z"}),s.loft(l,[[0,.62,-1.6,.35,.28],[0,.62,0,.62,.34],[0,.62,1.5,.42,.28]],12,{axis:"z"});for(let d of[-1,1])for(let x of[-1.1,1.1]){let g=x>0?1:-1;if(s.limb(a,[d*.55,.85,x],[d*1.3,.85,x-g*.1],.25,.18),s.limb(a,[d*1.3,.85,x-g*.1],[d*1.42,.18,x+.15],.17,.11),!i)for(let m=-1;m<2;m++)s.limb(ot(a,"#000",.25),[d*1.42,.12,x+.2],[d*(1.42+m*.16),.04,x+.6],.06,.015)}Xc(s,1.95,()=>_n(s,"croc",.6,1.25,a));for(let d=0;d<(i?5:13);d++){let x=i?d*2.6:d;s.cyl(ot(a,"#000",.35),.12,.01,.36-Math.abs(x-7)*.02,0,1.32-Math.abs(x-7)*.055,1.7-x*.4,5,-.4)}break}case"rat":{let a=h("#5a4e44");s.t=8,s.loft(a,[[0,.42,-.9,.12,.12],[0,.5,-.6,.38,.36],[0,.54,-.15,.42,.42],[0,.48,.35,.33,.34],[0,.5,.7,.22,.24],[0,.5,.85,.1,.1]],14,{axis:"z"}),Xc(s,.72,()=>_n(s,"rat",.3,.8,a,void 0,void 0,8)),s.t=4;let l=[[0,.4,-.85],[.1,.16,-1.4],[.35,.08,-1.9],[.3,.06,-2.5]];for(let d=0;d<3;d++)s.limb("#b08a80",l[d],l[d+1],.075-d*.02,.055-d*.02);for(let d of[-1,1])for(let x of[-.5,.4])s.t=8,s.limb(a,[d*.26,.38,x],[d*.34,.14,x+.06],.13,.07),s.t=4,s.limb("#b08a80",[d*.34,.08,x+.02],[d*.36,.03,x+.24],.05,.025);break}case"bat":{let a=se(c,/stirge|bloodsucker/),l=h(a?"#7a3a30":"#3a302c");s.t=8,s.loft(l,[[0,-.05,-.6,.08,.08],[0,0,-.35,.25,.27],[0,.05,.05,.32,.34],[0,.06,.35,.2,.22],[0,.06,.45,.08,.08]],14,{axis:"z"}),Xc(s,.38,()=>_n(s,a?"ibis":"rat",-.12,.62,l,void 0,void 0,8)),s.t=4;let d=ot(l,"#a66",.25),x=ot(l,"#000",.2);for(let g of[-1,1]){let m=[g*.2,.12,.1],y=[g*1.1,.55,.25],_=[[g*2.6,.5,.1],[g*2.3,.25,-.8],[g*1.5,.1,-1],[g*.8,0,-.95]];s.limb(x,m,y,.06,.045),_.forEach(A=>s.limb(x,y,A,.035,.012));let b=[..._,[g*.15,0,-.45]];for(let A=0;A<4;A++)cn(s,d,y,b[A],b[A+1]);cn(s,d,y,b[4],m)}break}case"spider":{let a=h("#352c2a");if(s.t=8,s.loft(a,[[0,1.2,-2,.15,.14],[0,1.38,-1.7,.6,.55],[0,1.45,-1.1,.85,.78],[0,1.32,-.5,.6,.56],[0,1.2,-.2,.2,.2]],20,{axis:"z"}),s.loft(a,[[0,1.15,-.3,.25,.2],[0,1.18,.1,.5,.36],[0,1.14,.5,.4,.3],[0,1.08,.75,.2,.18]],16,{axis:"z"}),!i)for(let l=0;l<3;l++)s.ball(ot(a,"#b04a2a",.6),.16-l*.03,.05,.12,0,2.16-l*l*.05,-1.45+l*.38);for(let l of[-1,1]){for(let d=0;d<4;d++){let x=.5-d*.26,g=1.9-d*1.25,m=[l*1.45,2.25,x+(g-x)*.45],y=[l*2.1,1.1,x+(g-x)*.8];s.limb(a,[l*.35,1.12,x],m,.1,.085),s.limb(a,m,y,.085,.06),s.limb(a,y,[l*2.45,0,g],.055,.02)}s.t=0,s.limb("#1a1412",[l*.14,1,.72],[l*.12,.72,.95],.09,.05),s.limb("#1a1412",[l*.12,.72,.95],[l*.06,.5,.85],.045,.006),s.t=8,s.limb(a,[l*.25,1,.7],[l*.35,.95,1.2],.06,.04)}s.t=7;for(let[l,d,x]of[[.09,1.34,.075],[.22,1.32,.055],[.12,1.2,.045],[.26,1.2,.04]])for(let g of[-1,1])s.ball("#b0241a",x,x,x,g*l,d,.68-l*.5);break}case"insect":{let a=h("#4a3a24");s.t=7,s.loft(a,[[0,.8,-2,.08,.08],[0,.86,-1.7,.42,.34,.02],[0,.95,-1.1,.66,.52,.02],[0,.92,-.5,.5,.42],[0,.85,-.25,.2,.2]],18,{axis:"z"}),s.loft(a,[[0,.85,-.3,.2,.2],[0,.95,.1,.42,.38],[0,.88,.5,.25,.24]],16,{axis:"z"}),s.loft(ot(a,"#000",.25),[[0,.85,.5,.2,.18],[0,.86,.8,.38,.3],[0,.8,1.12,.26,.2],[0,.78,1.2,.08,.06]],14,{axis:"z"});for(let l of[-1,1]){for(let d=0;d<3;d++){let x=.35-d*.3,g=[l*1,1.35,x+(1-d)*.4],m=[l*1.45,0,x+(1-d)*.9];s.limb(a,[l*.3,.82,x],g,.075,.055),s.limb(a,g,m,.05,.018)}s.limb(a,[l*.14,1.05,1.05],[l*.45,1.5,1.5],.03,.025),s.limb(a,[l*.45,1.5,1.5],[l*.6,1.4,2.1],.025,.012),s.limb("#2a1c10",[l*.18,.72,1.1],[l*.28,.66,1.45],.08,.05),s.limb("#2a1c10",[l*.28,.66,1.45],[l*.06,.64,1.68],.05,.008),s.ball("#1a1008",.11,.13,.13,l*.3,.95,.92)}if(se(c,/bee|wasp|fly/))for(let l of[-1,1])for(let d of[0,1])cn(s,"#c8d0d0",[l*.15,1.25,.1-d*.15],[l*(1.7-d*.3),1.7,-.2-d*.7],[l*(.9-d*.2),1.45,-1-d*.5]);break}case"centipede":{let a=h("#7a4a28"),l=11;s.t=7;for(let d=0;d<l;d++){let x=2.3-d*.46,g=Math.sin(d*.75)*.42,m=Math.sin((d+1)*.75)*.42;s.loft(d%2?a:ot(a,"#000",.2),[[m,.42,x-.5,.2,.16],[(g+m)/2,.46,x-.28,.36-d*.01,.24],[g,.45,x,.3,.2],[g,.42,x+.1,.18,.12]],12,{axis:"z"});for(let y of[-1,1])s.limb("#a8702e",[g+y*.25,.42,x-.2],[g+y*.65,.5,x-.15],.045,.04),s.limb("#a8702e",[g+y*.65,.5,x-.15],[g+y*.92,0,x-.05-d*.03],.038,.01)}s.loft("#5a2a18",[[0,.42,2.3,.22,.16],[0,.45,2.6,.32,.2],[0,.4,2.9,.16,.12]],12,{axis:"z"});for(let d of[-1,1])s.limb("#c88a3a",[d*.14,.52,2.8],[d*.5,.85,3.5],.035,.012),s.limb("#2a1410",[d*.2,.36,2.8],[d*.08,.3,3.12],.06,.008),s.ball("#100808",.05,.05,.05,d*.2,.55,2.74);break}case"snake":{let a=h("#6a6a34"),l=ot(a,"#000",.4),d=[],x=i?16:40;for(let g=0;g<=x;g++){let m=g/x,y=m*11,_=1.6-m*1.05;d.push([Math.cos(y)*_,.26+m*.75,Math.sin(y)*_,.05+Math.min(.26,m*2)])}d.push([.1,1.35,.35,.3],[0,1.9,.28,.28],[0,2.4,.05,.25],[0,2.75,0,.23]);for(let g=0;g<d.length-1;g++)s.limb(g%4<2?a:l,d[g],d[g+1],d[g][3],d[g+1][3],9);_n(s,"snake",2.95,.95,a);break}case"squid":{let a=h("#7a4a52"),l=ot(a,"#e8c8b8",.45);s.loft(a,[[0,1.6,-3,.1,.08],[0,1.65,-2.5,.6,.5],[0,1.6,-1.5,1.08,.95],[0,1.5,-.5,1,.92],[0,1.35,.15,.75,.7],[0,1.2,.5,.5,.45]],20,{axis:"z"}),s.t=7;for(let d of[-1,1])s.ball("#e0d8b0",.27,.27,.27,d*.78,1.65,-.05),s.ball("#101010",.1,.16,.1,d*.98,1.67,.08);s.t=4;for(let d=0;d<8;d++){let x=(d-3.5)*.36,g=Math.sin(d*2.1),m=[[Math.sin(x)*.5,1.05,.3],[Math.sin(x)*1.5,.55+d%2*.7,1.1+Math.cos(x)*.6],[Math.sin(x)*2.6,.25+d%3*.6,1.2+Math.cos(x)*1.6],[Math.sin(x+g*.2)*3.4,.2+d%3*.95,1+Math.cos(x)*2.9],[Math.sin(x+g*.35)*3.6,.55+d%3*1.1,.9+Math.cos(x)*3.7]];for(let y=0;y<4;y++)s.limb(a,m[y],m[y+1],.26-y*.06,.2-y*.06,8);if(!i)for(let y=1;y<4;y++)for(let _ of[0,.5])s.ball(l,.075,.05,.075,m[y][0]+(m[y+1][0]-m[y][0])*_,m[y][1]+(m[y+1][1]-m[y][1])*_-.17+y*.03,m[y][2]+(m[y+1][2]-m[y][2])*_)}break}case"fish":{let a=h("#7f98a0");s.t=7,s.loft(a,[[0,0,-1.2,.05,.12],[0,0,-.9,.1,.2],[0,.02,-.3,.27,.5],[0,0,.35,.29,.5],[0,-.03,.8,.2,.3],[0,-.05,1.02,.07,.1]],16,{axis:"z"});let l=ot(a,"#000",.3);cn(s,l,[0,0,-1.1],[0,.55,-1.75],[0,.02,-1.45]),cn(s,l,[0,0,-1.1],[0,.02,-1.45],[0,-.5,-1.7]),cn(s,l,[0,.45,.3],[0,.95,-.2],[0,.4,-.6]);for(let d of[-1,1])cn(s,l,[d*.27,-.1,.4],[d*.65,-.35,-.05],[d*.27,-.25,.15]),s.ball("#e8e4d0",.075,.08,.08,d*.2,.12,.68),s.ball("#101010",.04,.045,.045,d*.255,.13,.71);break}case"jelly":{let a=h(se(c,/ochre/)?"#b08a2a":se(c,/black|pudding/)?"#1e1c20":se(c,/ooze/)?"#6a6e70":"#7aa070");if(s.t=7,se(c,/cube/))s.box("#9ac0b0",4.6,4.6,4.6,0,0,0);else{s.loft(a,[[0,.02,0,2.3,2.05,.14],[0,.25,0,2.15,1.9,.12],[.1,.6,0,1.75,1.5,.1],[.2,.95,.1,1.1,1,.1],[.25,1.15,.1,.4,.35,.05],[.25,1.18,.1,.04,.04,0]],30,{n:5,twist:.25});for(let[l,d,x]of[[-1.9,1.3,.6],[1.9,-1.2,.5],[.8,1.9,.45],[-.7,.4,.4]])s.ball(ot(a,"#fff",.12),x,x*.55,x*.9,l,l===-.7?.95:.2,d);if(!i)for(let l=0;l<8;l++)s.ball(ot(a,"#fff",.3),.1,.09,.1,Math.cos(l*2.4)*(.4+l*.15),1.02-l*.09,Math.sin(l*2.4)*(.4+l*.15))}break}case"plant":{let a=h("#5a7a3a");if(se(c,/fung|mushroom|shriek|mold|myc/)){s.loft("#c8bca0",[[0,0,0,.7,.7,.06],[0,.4,0,.48,.48,.03],[.05,1.6,0,.38,.38],[0,2.7,0,.34,.34]],16);let l=h("#8a4a6a");if(s.loft("#d8ccb0",[[0,2.5,0,.4,.4,0],[0,2.42,0,1.45,1.4,.015]],30,{n:30,open:1}),s.loft(l,[[0,2.42,0,1.5,1.45],[0,2.62,0,1.6,1.55],[0,3.05,0,1.25,1.2],[0,3.38,0,.6,.58],[0,3.46,0,.06,.06]],24,{rough:.05}),!i)for(let d=0;d<9;d++)s.ball(ot(l,"#fff",.55),.15,.07,.15,Math.cos(d*2.4)*(.3+d*.11),3.36-d*d*.012,Math.sin(d*2.4)*(.3+d*.11))}else{s.t=5;for(let l=0;l<11;l++){let d=l*.7,x=1+l%3*.5,g=1.5+l%4*.7,m=[Math.cos(d)*x*.55,g*.7,Math.sin(d)*x*.55],y=[Math.cos(d)*x,g,Math.sin(d)*x];s.limb(a,[0,.1,0],m,.16,.11),s.limb(a,m,y,.11,.05);for(let _=0;_<2;_++)s.leaf(ot(a,"#fff",.12),1,y[0],y[1]+.1,y[2],1.5,1.5,d+_*1.57,.5,l,0,1,0)}s.t=4,s.ball("#8a2a3a",.5,.42,.5,0,1.2,0),Nn(s,1.4,.4,.5,.22,5,1)}break}case"eye":{let a=h("#8a5a4a");if(s.ball(a,1.7,1.62,1.62,0,0,0,2),!i)for(let l=0;l<16;l++){let d=l*2.4,x=1-l/8,g=Math.sqrt(1-x*x);Math.sin(d)*g>.5||s.ball(ot(a,"#000",.2),.22,.22,.22,Math.cos(d)*g*1.6,x*1.5,Math.sin(d)*g*1.5)}s.t=7,s.ball("#e8e0cc",.78,.78,.5,0,.25,1.28,2),s.ball("#2a5a3a",.4,.4,.2,0,.25,1.66),s.ball("#080808",.18,.24,.12,0,.25,1.82),s.t=4;for(let l of[1,-1])s.loft(a,[[-.8,.25+l*.15,1.3,.07,.1],[-.4,.25+l*.68,1.5,.1,.13],[0,.25+l*.84,1.55,.11,.14],[.4,.25+l*.68,1.5,.1,.13],[.8,.25+l*.15,1.3,.07,.1]],8);s.ball("#2a1410",.8,.24,.3,0,-.88,1.22),Nn(s,-.82,1.5,1.2,.26,9),Nn(s,-1.12,1.46,1,.22,7,1);for(let l=0;l<9;l++){let d=l*.698,x=Math.cos(d),g=Math.sin(d)*.8-.1;s.limb(a,[x*.7,1.35,g*.7],[x*1.1,2,g*1.1],.13,.09),s.limb(a,[x*1.1,2,g*1.1],[x*1.35,2.45,g*1.35+.1],.09,.08),s.t=7,s.ball("#e8e0cc",.19,.19,.19,x*1.38,2.58,g*1.38+.12),s.ball("#101010",.09,.09,.06,x*1.38,2.6,g*1.38+.28),s.t=4}break}default:{let a=se(c,/woman|witch|priestess|queen|lady|girl|harpy/)?"woman":se(c,/king|lord|prince|emperor/)?"king":r()<.4?"woman":"man",l=u==="war"||se(c,/bandit|brigand|thief|assassin/);f({skin:o(rl),cloth:u==="poor"?"#8a7a60":h(o($s)),kind:a,robe:u==="robe"||a==="woman"&&!l&&r()<.6,hair:o(["#2a1c12","#5a3a1e","#8a6a3a","#777777","#1a1614"]),armour:l&&r()<.6?"#8a8e92":void 0,h:se(c,/giant|ogre/)?9.5:se(c,/child/)?3.6:5.3+r()*.8,bulk:se(c,/giant|ogre/)?1.4:1,hold:u==="robe"?o(["staff","book",null]):l?o(["spear","sword","shield"]):null,cloak:p||u!=="poor"&&r()<.3?o($s):null})}}return s.geo()}var wf={wood:"#7a5634",oak:"#6e4a2a",ebony:"#2c2422",stone:"#8f8a7f",marble:"#d9d4c8",granite:"#77767a",basalt:"#3c3c42",obsidian:"#1f1d26",limestone:"#c2b596",sandstone:"#b99a68",alabaster:"#e8dfce",porphyry:"#6a3440",slate:"#545a62",onyx:"#26232a",jade:"#5a9a78",bronze:"#8f6a34",brass:"#b08a3c",copper:"#a5623a",iron:"#55575c",steel:"#8a9098",gold:"#d2a53a",silver:"#b8bcc2",lead:"#60646c",bone:"#d9d0b8",ivory:"#e6dcc0",crystal:"#a9cfe0",glass:"#a9c8c8",clay:"#a5673f",leather:"#6a4426",cloth:"#7a3b36",metal:"#7a7c80",ceramic:"#b07a52",wicker:"#a5834e"},Af={red:"#9a3226",crimson:"#8a1e26",scarlet:"#a82a22",green:"#48703a",blue:"#365a90",azure:"#4a86b8",purple:"#5c3a78",violet:"#5c3a78",yellow:"#c8a63e",golden:"#c89a34",gold:"#c89a34",gilded:"#c89a34",black:"#24222a",white:"#e4ded0",grey:"#85858a",gray:"#85858a",brown:"#6a4a2e",orange:"#b8682a",pink:"#c08a8a",silver:"#b8bcc2",bronze:"#8f6a34",ochre:"#b8863a"},ge=(n,t)=>wf[n.mt]||Af[n.co]||wf[t]||t,Fe=(n,t)=>Af[n.co]||t,Rf=n=>[n.t,n.mt||"",n.co||"",n.v||"",n.br?1:0,n.on?1:0,Math.round((n.h||0)*2)/2,Math.round((n.L||0)*2)/2,Math.round((n.W||0)*2)/2,n.st||"",n.c?n.c.join():"",n.H?Math.round(n.H):"",Math.abs(Math.round(n.x*7+n.z*13))%3].join("|");var Tf={wood:1,oak:1,ebony:1,wicker:1,bronze:2,brass:2,copper:2,iron:2,steel:2,gold:2,silver:2,lead:2,metal:2,crystal:7,glass:7,jade:7,obsidian:7,leather:4,cloth:3},q1={table:1,desk:1,chair:1,bench:1,workbench:1,bookcase:1,shelf:1,cabinet:1,chest:1,bed:1,bunk:1,barrel:1,crate:1,rack:1,ladder:1,boat:1,cart:1,gong:1,tree:1,bedroll:3,sack:3,rug:3,tapestry:3,banner:3,drape:3,tent:3,straw:5,nest:5,reeds:5,shrub:5,plant:5,lichen:5,web:3,cauldron:2,brazier:2,torch:1,candle:2,lantern:2,anvil:2,manacles:2,lever:2,crank:2,portcullis:2,cage:2,coins:2,spike:2,machine:2,tank:2,mirror:2,orb:7,crystal:7,mushroom:4,egg:4};function Yc(n,t=!1){let e=new En(t),i=Un(Math.abs(Math.round(n.x*7+n.z*13))%3+11),s=Math.round((n.h||0)*2)/2,r=Math.round((n.L||0)*2)/2,o=Math.round((n.W||0)*2)/2,c="#8f8a7f",h=ge(n,"wood"),u=ot(h,"#000",.3),f=(a,l)=>a+i()*(l-a);e.t=Tf[n.mt]??q1[n.t]??0;let p=e.t;switch(n.t){case"pilaster":{let a=n.c?"#"+new It(`rgb(${n.c.join(",")})`).getHexString():"#8f8a7f",l=s||10;if(e.t=0,e.box(a,2.3,.5,.95,0,0,.3),e.box(ot(a,"#fff",.06),2.05,.35,.8,0,.5,.25),e.box(a,1.7,l-2,.6,0,.85,.2),!t)for(let d of[-.45,0,.45])e.box(ot(a,"#000",.16),.16,l-3.4,.66,d,1.5,.2);e.box(ot(a,"#fff",.06),2,.4,.8,0,l-1.2,.25),e.box(a,2.4,.8,1.05,0,l-.8,.3);break}case"globe":{let a=n.co||"#fff0c8",l=n.H||10;e.t=2,e.cyl("#8f6a34",.03,.03,Math.max(.2,l-s-.5),0,s+.5,0,6),e.cyl("#8f6a34",.22,.1,.2,0,s+.42,0,10),e.t=6,e.ball(a,.48,.48,.48,0,s,0),e.t=2,e.ring("#8f6a34",.5,.035,0,s,0,Math.PI/2,0,20);break}case"column":{let a=ge(n,{fused:"#c9ccd2",dark:"#6c6a72",pebbled:"#5f6858",carved:"#a58a66",cave:"#756c62"}[n.st]||"limestone"),l=s||10,d=ot(a,"#000",.1),x=ot(a,"#fff",.08);if(n.br){e.box(d,2.3,.5,2.3),e.loft(a,[[0,.4,0,1,1],[0,.8,0,.92,.92],[0,l*.7,0,.88,.88],[.05,l*.78,.05,.8,.84],[.2,l*.84,.12,.5,.6],[.3,l*.87,.2,.15,.2]],32,{fold:.025,n:16});for(let y=0;y<4;y++)e.rock(a,.45,.35,.4,Math.cos(y*1.7)*1.5,.25,Math.sin(y*1.7)*1.5,y+1);break}if(n.st==="cave"){let y=[];for(let _=0;_<=10;_++){let b=_/10,A=.62+1.05*Math.pow(Math.abs(b-.52)*2,2.2);y.push([Math.sin(b*5)*.12,l*b,Math.cos(b*4)*.12,A,A*.94])}e.loft(a,y,18,{rough:.16});break}e.box(d,2.15,.38,2.15),e.loft(d,[[0,.38,0,1.02,1.02],[0,.5,0,1.08,1.08],[0,.62,0,1.02,1.02],[0,.7,0,.9,.9],[0,.8,0,.94,.94],[0,.9,0,.86,.86]],28);let g=l-1.7,m={fold:.03,n:16,open:1};e.loft(a,[[0,.85,0,.82,.82],[0,l*.35,0,.84,.84],[0,g,0,.72,.72]],t?16:48,m),e.loft(x,[[0,g-.1,0,.78,.78],[0,g+.05,0,.8,.8],[0,g+.15,0,.74,.74]],24),e.loft(x,[[0,g+.12,0,.72,.72,0],[0,g+.5,0,.76,.76,.03],[0,g+.95,0,.92,.92,.06],[0,g+1.22,0,1.14,1.14,.08],[0,g+1.3,0,1.08,1.08,.06]],t?16:40,{n:8}),e.box(d,2.2,.45,2.2,0,l-.45,0);break}case"tree":{let a=n.v||"oak",l={birch:"#c9c4b4",dead:"#6e6558",pine:"#5b4433"}[a]||"#5d4a36",d=a==="pine"?32:a==="birch"?24:25,x={oak:0,maple:0,birch:1,pine:2}[a];if(e.t=1,a==="pine"){e.loft(l,[[0,-.8,0,1.3,1.3,.12],[0,.6,0,.85,.85,.08],[.1,d*.4,0,.6,.6],[0,d*.93,.1,.08,.08]],10,{n:5}),e.t=5;let T=["#3c5a34","#466640","#33502e"];for(let v=0;v<(t?7:13);v++){let M=v/(t?7:13),C=5+M*(d-5),D=7.4*(1-M)+.7,O=t?4:Math.round(8-M*3);for(let V=0;V<O;V++){let G=V/O*6.283+v*1.1+f(-.2,.2),L=D*f(.85,1.1);!t&&M<.8&&(e.t=1,e.limb(l,[0,C+.3,0],[Math.sin(G)*L*.7,C-.5,Math.cos(G)*L*.7],.1,.04),e.t=5),e.leaf(T[(v+V)%3],2,Math.sin(G)*L*.55,C-L*.1,Math.cos(G)*L*.55,L*(t?1.6:1.05),L*1.15,G,-1.15-f(0,.25),0,0,C-5,0)}}for(let v=0;v<2;v++)e.leaf(T[0],2,0,d-.4,0,2.4,3.6,v*1.57,0,0,0,d-6,0);break}let g=a==="birch"?.62:1.15,m=[f(-.9,.9),f(-.9,.9)],y=d*(a==="birch"?.5:.36),_=[m[0],y,m[1]];if(e.loft(l,[[0,-1,0,g*1.9,g*1.9,.22],[0,.1,0,g*1.45,g*1.4,.16],[m[0]*.1,1.4,m[1]*.1,g,g,.07],[m[0]*.45,y*.55,m[1]*.5,g*.82,g*.8,.04],[..._,g*.7,g*.68,.02]],14,{n:5,twist:.15}),a==="birch"&&!t)for(let T=0;T<12;T++){let v=T*2.4,M=1.5+T*.85,C=M/y;e.box("#2e2a26",.45,.09,.05,m[0]*C*.9+Math.sin(v)*g*.84,M,m[1]*C*.9+Math.cos(v)*g*.84,0,v)}let b=a==="dead"?6:a==="birch"?7:6,A={oak:["#5f7d3a","#6d8b42","#527034"],maple:["#7f9040","#8f9a48","#6c823a"],birch:["#8ba65a","#9ab265","#7a964c"]}[a],S=[],E=[m[0],d*.72,m[1]];for(let T=0;T<=b;T++){let v=T===b,M=T*6.283/b+f(-.35,.35),C=v?f(0,1.5):f(4.6,7)*(a==="birch"?.72:1),D=v?d*.84:d*f(.52,.8),O=[_[0]+Math.cos(M)*C*.45,y+(D-y)*.55+.6,_[2]+Math.sin(M)*C*.45],V=[_[0]+Math.cos(M)*C,D,_[2]+Math.sin(M)*C],G=g*.42;if(e.limb(l,[_[0],y-.4-T%3*.5,_[2]],O,G,G*.66,7),e.limb(l,O,V,G*.66,G*.3,6),S.push(V),!t)for(let L=0;L<(a==="dead"?4:2);L++){let q=M+(L%2?.9:-.8)+f(-.2,.2),k=L<2?O:V,Y=[k[0]+Math.cos(q)*C*.42,k[1]+f(1.2,3.4),k[2]+Math.sin(q)*C*.42];if(e.limb(l,k,Y,G*.36,G*.1,5),a!=="dead")S.push(Y);else for(let j of[-.5,.5])e.limb(l,Y,[Y[0]+Math.cos(q+j)*1.4,Y[1]+f(.5,1.6),Y[2]+Math.sin(q+j)*1.4],.05,.015)}}if(A){e.t=5;let T=t?5:9;S.forEach((v,M)=>{let C=(t?3.4:2.7)*(a==="birch"?.8:1);for(let D=0;D<T;D++){let O=1-2*(D+.5)/T,V=Math.sqrt(1-O*O)*C,G=D*2.4+M,L=v[0]+Math.cos(G)*V,q=v[1]+.8+O*C*.72,k=v[2]+Math.sin(G)*V,Y=f(3,4.2)*(t?1.5:1)*(a==="birch"?.85:1);e.leaf(A[(M+D)%3],x,L,q,k,Y,Y,G+f(-.6,.6),f(-.9,.5),f(0,6),E[0],E[1]-3,E[2])}})}break}case"shrub":{let a=["#6d8644","#7f944e","#5d7638","#8c9654"];if(e.t=1,!t)for(let l=0;l<6;l++)e.limb("#5d4a36",[0,-.2,0],[f(-1,1),f(.7,1.6),f(-1,1)],.07,.025);e.t=5;for(let l=0;l<(t?9:26);l++){let d=l*2.4,x=Math.sqrt(l/(t?9:26))*1.7,g=f(1.2,1.9)*(t?1.5:1);e.leaf(a[(l+Math.floor(i()*2))%4],l%3?1:0,Math.cos(d)*x,1.5-x*.45+f(-.3,.3),Math.sin(d)*x,g,g,d+f(-.5,.5),f(-.8,.4),f(0,6),0,-.4,0)}break}case"reeds":{let a=["#8c9a54","#a3a266","#75864a"];for(let l=0;l<(t?4:11);l++)e.leaf(a[l%3],3,f(-1.4,1.4),-.8,f(-1.4,1.4),f(2,3),f(3.4,5.8),f(0,3),f(-.1,.1),0,0,-6,0);for(let l=0;l<(t?2:5);l++){let d=f(-1.4,1.4),x=f(-1.4,1.4),g=f(3.4,5.4);e.limb(a[2],[d,-.8,x],[d,g,x],.035,.025),e.loft("#5e4228",[[d,g,x,.04,.04],[d,g+.1,x,.12,.12],[d,g+.75,x,.12,.12],[d,g+.85,x,.03,.03]],9)}break}case"statue":{let a=ge(n,"stone"),l=s||7,d=Math.min(1.6,l*.16),x=n.v||"man",g=Math.min(3.4,l*.42),m=ot(a,"#000",.22);if(e.t=p,e.box(m,g*1.1,d*.28,g*1.1),e.box(m,g*.94,d*.52,g*.94,0,d*.26,0),e.box(ot(a,"#000",.12),g*1.04,d*.24,g*1.04,0,d*.76,0),e.mono=a,e.monoT=p,e.push(0,d,0),n.br){let y=(l-d)/5.8;for(let _ of[-1,1])e.loft(a,[[_*.34*y,0,0,.24*y,.34*y],[_*.34*y,.3*y,0,.16*y,.18*y],[_*.33*y,1.1*y,0,.21*y,.22*y],[_*.32*y,(_>0?1.5:2.1)*y,.02,.2*y,.2*y],[_*.34*y,(_>0?1.62:2.25)*y,.04,.08*y,.06*y]],14);e.push(1.5,.1-d,1.2,1.1,y*.95,-1.5),_n(e,x==="baboon"||x==="lion"||x==="frog"||x==="snake"||/man|soldier|king|priest|woman/.test(x)?x:"man",0,1,a),e.pop();for(let _=0;_<6;_++)e.rock(a,f(.25,.6),f(.2,.45),f(.25,.55),f(-1.9,1.9),.2-d,f(1,2.1),_)}else if(x==="frog"){let y=(l-d)/4;e.t=4,e.loft(a,[[0,.55*y,-1.1*y,.55*y,.4*y],[0,1*y,-.6*y,1.15*y,.9*y],[0,1.5*y,.1*y,1.15*y,1.05*y],[0,2*y,.55*y,.85*y,.8*y]],18,{axis:"z"});for(let _ of[-1,1]){e.ball(a,.5*y,.62*y,.95*y,_*1.15*y,.75*y,-.1*y),e.limb(a,[_*1.2*y,.2*y,.5*y],[_*1.45*y,.1*y,1.1*y],.2*y,.1*y),e.limb(a,[_*.75*y,1.6*y,.7*y],[_*.85*y,.8*y,1.15*y],.25*y,.18*y),e.limb(a,[_*.85*y,.8*y,1.15*y],[_*.7*y,.12*y,1.35*y],.18*y,.14*y);for(let b=-1;b<2;b++)e.limb(a,[_*.7*y,.12*y,1.35*y],[(_*.7+b*.2)*y,.06*y,1.75*y],.08*y,.06*y)}_n(e,"frog",2.2*y,1.75*y,a)}else if(x==="baboon"||x==="lion"){let y=(l-d)/4.6;e.loft(a,[[0,0,-.25*y,.85*y,1*y],[0,.8*y,-.3*y,.98*y,1*y],[0,1.8*y,-.1*y,.85*y,.85*y],[0,2.6*y,.1*y,.78*y,.72*y],[0,3.05*y,.15*y,.45*y,.45*y]],20);for(let _ of[-1,1])e.loft(a,[[_*.85*y,.6*y,-.7*y,.3*y,.5*y],[_*.95*y,.7*y,0,.4*y,.62*y],[_*.85*y,.75*y,.75*y,.34*y,.4*y],[_*.82*y,.6*y,1.05*y,.15*y,.18*y]],14,{axis:"z"}),e.limb(a,[_*.82*y,.65*y,.85*y],[_*.82*y,.2*y,.95*y],.27*y,.2*y),e.ball(a,.24*y,.15*y,.42*y,_*.82*y,.15*y,1.2*y),e.limb(a,[_*.62*y,2.6*y,.3*y],[_*.72*y,1.6*y,.75*y],.27*y,.2*y),e.limb(a,[_*.72*y,1.6*y,.75*y],[_*.75*y,1.05*y,1.15*y],.2*y,.16*y);_n(e,x,2.75*y,1.7*y,a,void 0,ot(a,"#000",.15))}else if(x==="snake"){let y=(l-d)/5,_=[],b=t?18:46;for(let A=0;A<=b;A++){let S=A/b,E=S*17,T=1.25-S*.65;_.push([Math.cos(E)*T*y,(.32+S*1.35)*y,Math.sin(E)*T*y,(.08+Math.min(.27,S*2))*y])}_.push([.1*y,2.2*y,.2*y,.34*y],[0,2.9*y,.12*y,.32*y],[0,3.4*y,0,.3*y]);for(let A=0;A<_.length-1;A++)e.limb(a,_[A],_[A+1],_[A][3],_[A+1][3],9);_n(e,"snake",3.75*y,1.35*y,a)}else Zs(e,{skin:a,cloth:ot(a,"#000",.08),legs:ot(a,"#000",.08),armour:x==="soldier"||x==="king"?a:void 0,hair:ot(a,"#000",.18),kind:x,h:l-d,robe:x==="priest"||x==="woman"||x==="king",hold:x==="soldier"?"spear":x==="king"?"staff":null,cloak:x==="king"?a:null});e.pop();break}case"altar":{let a=ge(n,"stone"),l=r||6,d=o||3,x=ot(a,"#000",.15);if(e.box(x,l,.32,d),e.box(x,l*.92,.24,d*.9,0,.3,0),e.box(a,l*.8,1.9,d*.76,0,.52,0),!t)for(let g of[-1,1])for(let m=0;m<4;m++)e.box(ot(a,"#000",.28),l*.15,1.3,.06,(m-1.5)*l*.19,.8,g*(d*.38+.01));e.box(ot(a,"#fff",.03),l*.9,.2,d*.88,0,2.42,0),e.box(ot(a,"#fff",.06),l,.5,d,0,2.62,0);for(let g of[-1,1])for(let m of[-1,1])e.loft(ot(a,"#fff",.06),[[g*l*.46,3.1,m*d*.44,.16,.16],[g*l*.47,3.3,m*d*.45,.12,.12],[g*l*.49,3.45,m*d*.47,.02,.02]],8);n.br&&(e.rock(a,l*.16,.4,d*.25,l*.5,.3,d*.7,3),e.rock(a,.5,.3,.4,l*.3,.25,d*.85,5));break}case"sarcophagus":{let a=ge(n,"stone"),l=r||7,d=o||3.2,x=ot(a,"#fff",.08),g=ot(a,"#000",.2);if(e.box(g,l*1.02,.36,d*1.03),e.box(a,l*.92,1.75,d*.86,0,.36,0),e.box(g,l*.95,.2,d*.9,0,2.05,0),!t)for(let y of[-1,1])for(let _=0;_<5;_++)e.box(ot(a,"#000",.25),l*.12,1.15,.06,(_-2)*l*.17,.62,y*(d*.43+.01));e.push(n.br?l*.12:0,2.24,n.br?d*.3:0,n.br?.3:0),e.box(x,l*.95,.3,d*.9),e.push(0,.28,0,Math.PI/2);let m=d*.3;if(e.loft(x,[[0,.1,l*.4,m*.5,.3],[0,.1,l*.34,m*.55,.34],[0,.12,l*.1,m*.8,.42],[0,.14,-l*.1,m*1.02,.48],[0,.1,-l*.2,m*1.1,.42],[0,.1,-l*.24,m*.5,.3]],18,{axis:"z"}),e.ball(x,m*.5,.5,m*.56,0,.22,-l*.32),e.loft(ot(x,"#000",.1),[[0,.05,-l*.24,m*.78,.3],[0,.15,-l*.32,m*.72,.48],[0,.1,-l*.4,m*.55,.35]],14,{axis:"z",fold:.05,n:16}),!t){for(let y of[-1,1])e.limb(x,[y*m*.85,.4,-l*.16],[-y*m*.25,.6,-l*.02],.13,.11);e.limb(ot(x,"#000",.2),[m*.2,.6,0],[m*.55,.62,-l*.16],.05,.05)}e.pop(),e.pop();break}case"throne":{let a=ge(n,"stone"),l=ot(a,"#000",.15);e.box(ot(a,"#000",.2),5.2,.32,4.4),e.box(ot(a,"#000",.2),4.4,.3,3.7,0,.3,0),e.box(a,3,1.5,2.4,0,.58,-.2),e.box(a,3,5.2,.5,0,.6,-1.5),e.loft(a,[[-1.4,5.8,-1.5,.1,.24],[-.9,6.35,-1.5,.1,.24],[0,6.75,-1.5,.16,.25],[.9,6.35,-1.5,.1,.24],[1.4,5.8,-1.5,.1,.24]],8),e.box(ot(a,"#fff",.05),2.2,3,.1,0,2.5,-1.2),e.t=2,e.ring("#b08a3c",.55,.07,0,4.4,-1.12,0),e.ball("#d2a53a",.26,.26,.08,0,4.4,-1.12),e.t=p;for(let d of[-1,1])e.box(l,.5,1.2,2.3,d*1.42,2.05,-.25),e.loft(l,[[d*1.42,3.28,-1.2,.27,.14],[d*1.42,3.3,.6,.27,.15],[d*1.42,3.3,.95,.33,.24],[d*1.42,3.3,1.1,.2,.14]],12,{axis:"z"}),e.box(l,.55,.25,.6,d*1.42,.56,.95),e.loft(a,[[d*1.4,5.75,-1.5,.3,.3],[d*1.4,6.05,-1.5,.16,.16],[d*1.4,6.35,-1.5,.27,.27],[d*1.4,6.6,-1.5,.22,.22],[d*1.4,6.68,-1.5,.04,.04]],14);e.t=3,e.loft("#8a2e2a",[[0,2.06,-.15,1,.92],[0,2.18,-.15,1.08,1],[0,2.32,-.15,.95,.87],[0,2.36,-.15,.3,.3]],20,{sq:.5});break}case"dais":{let a=ge(n,c),l=r||10,d=o||r||6;r&&!o?(e.cyl(ot(a,"#000",.1),l/2,l/2,.5,0,0,0,20),e.cyl(a,l*.4,l*.4,.4,0,.5,0,20)):(e.box(ot(a,"#000",.1),l,.5,d),e.box(a,l*.82,.4,d*.8,0,.5,0));break}case"pedestal":{let a=ge(n,"stone");e.box(ot(a,"#000",.15),2,.4,2),e.box(a,1.4,2.4,1.4,0,.4,0),e.box(a,1.9,.35,1.9,0,2.8,0);break}case"obelisk":{let a=ge(n,"granite"),l=ot(a,"#000",.15);if(e.box(l,3,.35,3),e.box(l,2.5,.4,2.5,0,.34,0),e.cyl(a,1.25,.84,7,0,.72,0,4,0,Math.PI/4),e.cyl(ot(a,"#d2a53a",.4),.86,.02,1.05,0,7.7,0,4,0,Math.PI/4),!t)for(let d=0;d<4;d++){let x=d*1.5708;e.push(0,0,0,x);for(let g=0;g<7;g++)e.box(ot(a,"#000",.35),.16+g*7%3*.12,.1+g%3*.1,.05,(g*5%3-1)*.16,1.6+g*.78,.845-g*.034,-.042);e.pop()}break}case"fountain":case"basin":case"well":case"pool":{let a=ge(n,"stone"),l=r?r/2:{fountain:4,basin:1.8,well:2.4,pool:4}[n.t],d={fountain:1.8,basin:2.6,well:2.6,pool:.7}[n.t];if(e.loft(a,[[0,0,0,l*(n.t==="basin"?.5:1.08),l*(n.t==="basin"?.5:1.08)],[0,.25,0,l*(n.t==="basin"?.42:1.06),l*(n.t==="basin"?.42:1.06)],[0,.3,0,l*(n.t==="basin"?.34:1),l*(n.t==="basin"?.34:1)],[0,d*.55,0,l*(n.t==="basin"?.36:.98),l*(n.t==="basin"?.36:.98)],[0,d-.22,0,l*1,l*1],[0,d-.08,0,l*1.09,l*1.09],[0,d+.12,0,l*1.09,l*1.09],[0,d+.18,0,l*1.03,l*1.03],[0,d+.12,0,l*.94,l*.94],[0,d-.1,0,l*.93,l*.93]],32,{open:1}),e.t=7,e.cyl(n.t==="well"?"#0a0c10":Fe(n,"#33606a"),l*.93,l*.93,.05,0,d-.06,0,18),e.t=p,n.t==="fountain"&&(e.loft(a,[[0,d-.1,0,.75,.75],[0,d+.3,0,.5,.5],[0,d+1.1,0,.34,.34],[0,d+1.5,0,.5,.5],[0,d+1.9,0,.32,.32],[0,d+2.4,0,.5,.5],[0,d+2.65,0,1.45,1.45,.04],[0,d+2.85,0,1.6,1.6,.04],[0,d+2.8,0,1.45,1.45,.03],[0,d+2.62,0,.5,.5]],28,{n:12}),e.loft(a,[[0,d+2.6,0,.28,.28],[0,d+3.2,0,.18,.18],[0,d+3.5,0,.32,.32],[0,d+3.8,0,.05,.05]],14)),n.t==="well"){for(let x of[-1,1])e.box("#5e4228",.3,6.4,.3,x*l,0,0);e.cyl("#5e4228",.18,.18,l*2,0,6.2-l,0,6,0,0,Math.PI/2)}break}case"table":{let a=r||6,l=o||3;e.box(h,a,.25,l,0,2.4,0,n.br?.12:0,0,n.br?.14:0);for(let d of[-1,1])for(let x of[-1,1])(!n.br||d+x<2)&&e.box(u,.3,2.4,.3,d*(a/2-.35),0,x*(l/2-.3));i()>.4&&(e.cyl("#8a8e92",.22,.25,.5,a*.2,2.65,.2,6),e.cyl("#a5673f",.5,.6,.1,-a*.2,2.65,-.3,8));break}case"desk":e.box(h,r||5,.25,o||2.4,0,2.5,0),e.box(u,1.3,2.5,2,-1.6,0,0),e.box(u,.3,2.5,2,2.1,0,0),e.box("#d8ccae",.9,.05,1.2,.4,2.76,.2,0,.2),e.cyl("#222",.12,.1,.25,1.4,2.75,-.4,6);break;case"chair":if(n.br){e.box(h,1.5,.18,1.5,0,.3,0,1.3,.3),e.box(h,1.5,1.8,.18,.6,.1,-.6,-1.4);break}e.box(h,1.5,.18,1.5,0,1.5,0),e.box(h,1.5,2,.16,0,1.6,-.68);for(let a of[-1,1])for(let l of[-1,1])e.box(u,.16,1.5,.16,a*.6,0,l*.6);break;case"bench":e.box(ge(n,"wood"),r||5.6,.3,1.3,0,1.4,0);for(let a of[-2.1,2.1])e.box(u,.35,1.4,1.1,a,0,0);break;case"workbench":e.box(h,r||6.6,.35,o||2.4,0,2.7,0);for(let a of[-2.8,2.8])for(let l of[-.8,.8])e.box(u,.35,2.7,.35,a,0,l);e.box("#8a8e92",.9,.2,.3,1,3.05,.3,0,.6),e.box("#5e4228",.2,.2,1.1,1.4,3.05,0,0,.6),e.cyl("#a9c8c8",.3,.12,.8,-1.5,3.05,-.3,7),e.box("#55575c",.8,.7,.7,-2.4,3.05,.2);break;case"bookcase":case"shelf":{let a=n.t==="shelf"?4:4.8;e.box(u,a,7,.2,0,0,-.5);for(let l of[-1,1])e.box(h,.22,7,1.1,l*a/2,0,0);for(let l=0;l<5;l++){let d=l*1.68+.1;if(e.box(h,a,.15,1.1,0,d,0),l<4)for(let x=-a/2+.3;x<a/2-.4;){let g=f(.16,.34);i()>(n.br?.6:.2)&&(n.t==="shelf"?e.cyl(["#a5673f","#a9c8c8","#8a8e92"][Math.floor(i()*3)],.2,.16,f(.5,1),x+.15,d+.15,0,6):e.box(["#6a2a22","#2a4a3a","#7a5a2a","#2f3f5a","#4a3040","#8a7a58"][Math.floor(i()*6)],g*.9,f(.9,1.3),.75,x+g/2,d+.15,0)),x+=n.t==="shelf"?.6:g}}break}case"cabinet":e.box(h,3.6,6,1.5),e.box(u,.08,5.4,.05,0,.3,.78);for(let a of[-.3,.3])e.ball("#b08a3c",.09,.09,.09,a,3,.82);e.box(u,3.9,.3,1.7,0,6,0);break;case"chest":{let a=r||3,l=o||1.7;e.box(h,a,1.25,l),e.box(u,a+.06,.14,l+.06),e.push(0,1.27,n.br?-.8:0,0,1,n.br?-1.1:0);let d=[];for(let x=0;x<=8;x++){let g=x/8*Math.PI;d.push([Math.cos(g)*l/2,Math.sin(g)*l*.36])}for(let[x,g,m,y]of[[a,0,h,1],...[-1,0,1].map(_=>[.2,_*a*.4,"#55575c",2])]){e.t=y;let _=y===2?1.05:1;for(let b=0;b<8;b++){let[A,S]=[d[b],d[b+1]].map(E=>[E[0]*_,E[1]*_]);cn(e,m,[g-x/2,A[1],A[0]],[g+x/2,A[1],A[0]],[g+x/2,S[1],S[0]]),cn(e,m,[g-x/2,A[1],A[0]],[g+x/2,S[1],S[0]],[g-x/2,S[1],S[0]]);for(let E of[-1,1])cn(e,m,[g+E*x/2,0,0],[g+E*x/2,A[1],A[0]],[g+E*x/2,S[1],S[0]])}}e.pop(),e.t=2;for(let x of[-1,0,1])e.box("#55575c",.2,1.28,l+.07,x*a*.4,0,0);e.box("#b08a3c",.42,.5,.12,0,.86,l/2+.04),e.ring("#8a6a30",.12,.03,0,.85,l/2+.12,0,0,12);break}case"bed":case"bunk":{let a=n.t==="bunk"?2:1,l=r||6.6,d=Math.min(o||3.3,5),x=!r;e.push(0,0,0,x?Math.PI/2:0);for(let g=0;g<a;g++){let m=.9+g*3;e.box(h,l,.35,d,0,m,0),e.t=3,e.box(n.br?"#6a6048":"#b8ab8c",l*.96,.42,d*.9,0,m+.33,0),e.box(n.br?"#5a4a3a":Fe(n,"#6a4040"),l*.6,.16,d*.97,l*.17,m+.7,0),e.box(ot(n.br?"#5a4a3a":Fe(n,"#6a4040"),"#fff",.18),l*.08,.19,d*.98,-l*.12,m+.7,0),e.loft("#d8ccae",[[-l*.4,m+.85,-d*.34,.1,.06],[-l*.4,m+.87,-d*.28,l*.07,.16],[-l*.4,m+.87,d*.28,l*.07,.16],[-l*.4,m+.85,d*.34,.1,.06]],12,{axis:"z"}),e.t=1}for(let g of[-1,1])for(let m of[-1,1])e.box(u,.3,a>1?5.6:g<0?3:1.6,.3,g*l*.49,0,m*d*.47);e.pop();break}case"bedroll":e.box(Fe(n,["#6a4040","#4a5a40","#6a5a3a"][Math.floor(i()*3)]),2.4,.22,5.6),e.cyl("#a08a60",.3,.3,2.2,0,-.8,-2.4,7,0,0,Math.PI/2);break;case"straw":case"nest":for(let a=0;a<(t?4:9);a++)e.leaf(["#c9ab58","#ad9040","#d8bc6c"][a%3],3,f(-.9,.9),.12+a*.02,f(-.9,.9),2.2,2.6,a*2.4,-1.45,0,0,-5,0);if(e.loft("#93793a",[[0,0,0,2.1,1.9,.08],[0,.16,0,1.6,1.5,.1],[0,.24,0,.5,.5,.1]],18,{n:7}),n.t==="nest"&&(e.ring("#7a6230",1.8,.35,0,.35,0,Math.PI/2,0,16),!t))for(let a=0;a<24;a++){let l=a*.262;e.limb(["#8a7038","#6a5428"][a%2],[Math.cos(l)*1.8,.2+a%3*.2,Math.sin(l)*1.8],[Math.cos(l+.5)*1.95,.6-a%3*.15,Math.sin(l+.5)*1.95],.05,.03)}break;case"barrel":e.loft(h,[[0,0,0,.72,.72],[0,.06,0,.74,.74],[0,.7,0,.87,.87],[0,1.4,0,.92,.92],[0,2.1,0,.87,.87],[0,2.74,0,.74,.74],[0,2.8,0,.7,.7],[0,2.7,0,.66,.66]],30,{fold:.012,n:15,open:1}),e.cyl(ot(h,"#000",.15),.67,.67,.06,0,2.66,0,16),e.t=2;for(let[a,l]of[[.3,.815],[.95,.905],[1.85,.905],[2.5,.815]])e.loft("#4a4c50",[[0,a-.07,0,l,l],[0,a+.07,0,l+(a<1.4?.012:-.012),l+(a<1.4?.012:-.012)]],26,{open:1});e.t=1,n.br&&e.box(h,.3,2,.12,1.1,0,.6,1.4,.5);break;case"crate":{let a=Math.min(r||2.6,5);e.box(h,a,2.3,o||2.3);for(let l of[0,1.05,2])e.box(u,a+.08,.24,(o||2.3)+.08,0,l,0);break}case"sack":{let a=Fe(n,"#a08a60");e.loft(a,[[0,0,0,.62,.55,.03],[0,.18,0,.8,.72,.04],[0,.6,0,.78,.7,.05],[0,1,0,.5,.46,.09],[0,1.16,0,.2,.2,.14],[.02,1.28,0,.26,.26,.2],[.05,1.46,0,.36,.34,.24]],22,{n:7}),e.ring("#6a5334",.21,.035,0,1.17,0),e.push(.95,0,.45,.7,.8),e.loft("#94804e",[[0,0,0,.7,.62,.04],[0,.22,0,.85,.74,.04],[0,.55,0,.74,.66,.06],[0,.82,.1,.36,.34,.1],[0,.92,.15,.16,.16,.1],[0,1.02,.2,.22,.2,.2]],20,{n:6}),e.pop();break}case"urn":{let a=ge(n,"clay"),l=ot(a,"#000",.35);e.t=Tf[n.mt]??0,e.loft(a,[[0,0,0,.42,.42],[0,.12,0,.4,.4],[0,.2,0,.34,.34],[0,.7,0,.68,.68],[0,1.15,0,.82,.82],[0,1.5,0,.68,.68],[0,1.75,0,.38,.38],[0,1.95,0,.33,.33],[0,2.1,0,.46,.46],[0,2.15,0,.48,.48],[0,2.1,0,.38,.38],[0,1.8,0,.28,.28]],26,{open:1});for(let d of[1,1.3])e.ring(l,(d<1.2,.79),.025,0,d,0);for(let d of[-1,1])e.limb(a,[d*.36,1.92,0],[d*.72,1.85,0],.06,.06),e.limb(a,[d*.72,1.85,0],[d*.74,1.42,0],.06,.05);n.br&&(e.rock(a,.35,.1,.3,1,.08,.5,2,.3),e.rock(a,.25,.08,.3,.8,.08,.9,4,.3));break}case"cauldron":e.loft(ge(n,"iron"),[[0,.35,0,.3,.3],[0,.42,0,.7,.7],[0,.8,0,1.15,1.15],[0,1.4,0,1.32,1.32],[0,1.95,0,1.15,1.15],[0,2.15,0,1.08,1.08],[0,2.25,0,1.24,1.24],[0,2.33,0,1.24,1.24],[0,2.3,0,1.08,1.08],[0,2,0,1.05,1.05]],28,{open:1});for(let a of[-1,1])e.ring(ge(n,"iron"),.25,.05,a*1.3,1.95,0,0,0);e.t=7,e.cyl(Fe(n,"#3a4a2a"),1.1,1.1,.05,0,2.15,0,12);for(let a=0;a<3;a++)e.limb("#44464a",[Math.cos(a*2.1)*.9,.8,Math.sin(a*2.1)*.9],[Math.cos(a*2.1)*1.3,0,Math.sin(a*2.1)*1.3],.12,.1);break;case"brazier":{let a=ge(n,"bronze");e.loft(a,[[0,2.25,0,.3,.3],[0,2.4,0,.7,.7],[0,2.75,0,1,1],[0,3.05,0,1.08,1.08],[0,3.14,0,1.18,1.18],[0,3.14,0,1.02,1.02],[0,2.9,0,.92,.92]],24,{open:1}),e.ring(a,.72,.05,0,1.1,0);for(let l=0;l<3;l++)e.limb(a,[Math.cos(l*2.1)*.4,2.4,Math.sin(l*2.1)*.4],[Math.cos(l*2.1)*.95,0,Math.sin(l*2.1)*.95],.1,.09);e.t=0,e.cyl("#2a2420",.92,.92,.1,0,2.9,0,12);for(let l=0;l<9;l++)e.t=n.on&&l%2?6:0,e.rock(n.on?l%2?"#ff6a1e":"#4a2418":"#2a2420",.24,.18,.22,Math.cos(l*2.4)*.22*Math.sqrt(l),3.06,Math.sin(l*2.4)*.22*Math.sqrt(l),l);n.on&&Zr(e,0,3,0,.6,1.5);break}case"torch":e.box("#4a4c50",.3,.5,.15,0,5.4,-.35),e.limb("#6a4a2a",[0,5.1,-.25],[0,6.5,.15],.09,.14),e.ball("#2a221c",.17,.2,.17,0,6.5,.15),n.on&&Zr(e,0,6.5,.17,.2,.75);break;case"candle":e.cyl(ge(n,"iron"),.6,.5,.15,0,0,0,8),e.cyl(ge(n,"iron"),.07,.07,3,0,0,0,5),e.cyl(ge(n,"iron"),.3,.55,.12,0,3,0,8);for(let a of[-.3,0,.3])e.t=4,e.cyl("#e8dcb8",.085,.075,a?.4:.6,a,3.1,0,8),e.t=6,e.ball("#ffd890",.035,.09,.035,a,a?3.6:3.8,0);break;case"lantern":{let a=Math.max(2,(s||10)-2.8);e.cyl("#4a4c50",.03,.03,2.2,0,a+1,0,4),e.cyl("#4a4c50",.3,.3,.12,0,a,0,6),e.t=n.on?6:7,e.cyl(n.on?"#ffd27a":"#8a9a94",.22,.22,.6,0,a+.12,0,8),e.t=2;for(let l=0;l<4;l++)e.limb("#4a4c50",[Math.cos(l*1.57+.8)*.27,a+.1,Math.sin(l*1.57+.8)*.27],[Math.cos(l*1.57+.8)*.27,a+.74,Math.sin(l*1.57+.8)*.27],.02,.02);e.cyl("#4a4c50",.36,.05,.35,0,a+.72,0,6);break}case"fireplace":{let a=ge(n,"stone");for(let l of[-1,1])e.box(a,1.1,4.4,1.7,l*2.7,0,0);e.box(ot(a,"#fff",.06),7,.9,2,0,4.4,0),e.box("#17130f",4.3,4.4,.2,0,0,-.7);for(let l=0;l<3;l++)e.limb("#4a3424",[-1.2,.3+l*.22,l*.2-.2],[1.2,.35+l*.2,.2-l*.2],.2,.2);if(n.on)for(let l of[-.7,0,.7])Zr(e,l,.5,0,.35,1.3);break}case"campfire":for(let a=0;a<8;a++)e.rock(c,.36,.28,.34,Math.cos(a*.785)*1.4,.15,Math.sin(a*.785)*1.4,a);for(let a=0;a<4;a++)e.limb("#3a2a20",[Math.cos(a*1.57)*1,.1,Math.sin(a*1.57)],[0,.8,0],.14,.12);e.t=0,e.ball("#2a2624",.8,.16,.8,0,.06,0),n.on&&Zr(e,0,.2,0,.55,1.7);break;case"forge":e.box("#7a6a60",4.6,2.8,2.6),e.box("#5e504a",3,5,1.4,0,2.8,-.6),e.t=n.on?6:0,e.box(n.on?"#ff6a20":"#241e1c",2.2,.1,1,0,2.8,.6),n.on&&Zr(e,0,2.85,.6,.45,1),e.t=0,e.box("#55575c",1.2,.9,.6,3,1.6,.4),e.cyl("#5e4228",.5,.6,1.6,3,0,.4,8);break;case"anvil":e.cyl("#5e4228",.8,.9,1.6,0,0,0,9),e.box("#4a4c52",.8,.5,.6,0,1.6,0),e.box("#55575e",2,.5,.75,0,2.1,0),e.cyl("#55575e",.3,.03,.9,1.4,1.9,0,6,0,0,-1.57);break;case"rug":e.box(Fe(n,"#7a2e2a"),r||7,.06,(r||7)*.66),e.box(ot(Fe(n,"#7a2e2a"),"#d8b060",.5),(r||7)*.9,.07,(r||7)*.56),e.box(Fe(n,"#7a2e2a"),(r||7)*.84,.08,(r||7)*.5);break;case"tapestry":case"banner":case"drape":{let a=Fe(n,{tapestry:"#6a3038",banner:"#7a2a24",drape:"#5a3048"}[n.t]),l=r||(n.t==="banner"?2.6:6),d=Math.min(s||10,13)-1.4,x=n.t==="drape"?.2:d*.32;e.cyl("#5e4228",.1,.1,l+.6,0,d-l/2-.3,0,5,0,0,Math.PI/2);let g=Math.max(3,Math.round(l/(n.t==="drape"?.8:1.5)));for(let m=0;m<g;m++)e.box(m%2?a:ot(a,"#000",n.t==="drape"?.25:.06),l/g+.02,d-x-(n.br?i()*3:0),.08,(m+.5)*l/g-l/2,x+(n.br?i()*2:0),n.t==="drape"&&m%2?.12:0);if(n.t!=="drape"){let m=ot(a,"#d8b060",.7),y=(d+x)/2;for(let _ of[x+.3,d-.5])e.box(m,l,.22,.12,0,_,0),e.box(m,l,.07,.12,0,_+(_<y?.34:-.16),0);e.ring(m,l*.24,.07,0,y,.06,0),e.ring(m,l*.16,.05,0,y,.06,0);for(let _=0;_<8;_++)e.ball(m,.1,.1,.04,Math.cos(_*.785)*l*.2,y+Math.sin(_*.785)*l*.2,.07);if(!t)for(let _=0;_<l*3;_++)e.limb(m,[(_+.5)/3-l/2,x,.02],[(_+.5)/3-l/2,x-.32,.02],.03,.04)}break}case"rack":e.box(u,.3,5,.3,-2.2,0,0),e.box(u,.3,5,.3,2.2,0,0),e.box(h,4.8,.3,.4,0,1.4,0),e.box(h,4.8,.3,.4,0,4,0);for(let a=0;a<5;a++)if(i()>.25){let l=-1.7+a*.85;e.limb("#6a4a2a",[l,.1,.4],[l,5.8,0],.06,.06,4),e.cyl("#8a9098",.14,.01,.8,l,5.7,0,4)}break;case"manacles":for(let a of[-.8,.8]){e.box("#44464a",.3,.3,.2,a,5.4,-.1);for(let l=0;l<4;l++)e.ring("#55575c",.15,.04,a,5.2-l*.28,.02,l%2?0:1.57,l%2?0:1.57,6);e.ring("#55575c",.26,.06,a,3.95,.05,0,0,8)}break;case"niche":e.box("#3b352d",2.4,3.6,.14,0,2.4,-.12),e.box("#1c1814",2.4,.5,.16,0,5.5,-.11),e.box("#26211b",.35,3.6,.16,-1.05,2.4,-.11),e.box(c,3,.3,.5,0,2.1,.05),e.box(c,.3,3.6,.3,-1.35,2.4,-.05),e.box(c,.3,3.6,.3,1.35,2.4,-.05),e.box(c,3,.35,.4,0,6,0);break;case"mirror":e.box("#b08a3c",2.8,5,.15,0,2,-.1),e.box("#a9bcc4",2.4,4.6,.18,0,2.2,-.09);break;case"lever":e.box("#55575c",.5,1,.2,0,3.6,-.1),e.limb("#8a8e92",[0,4.1,0],[0,5,.7],.07,.06),e.ball("#8a2a22",.14,.14,.14,0,5,.7);break;case"crank":e.box(ge(n,"iron"),1.4,3,1),e.ring(ge(n,"iron"),1.1,.1,0,2.6,.7,0);for(let a of[0,1.05,2.1])e.box(ge(n,"iron"),2.2,.12,.12,0,2.55,.7,0,0,a);break;case"portcullis":{let a=s||10;for(let l=-2;l<=2;l++)e.cyl("#4a4c50",.1,.1,a-1.2,l*.95,1,0,5),e.cyl("#4a4c50",.02,.1,.6,l*.95,.4,0,5);for(let l=2;l<a;l+=1.8)e.box("#4a4c50",4.6,.16,.16,0,l,0);break}case"cage":for(let a=0;a<16;a++){let l=a%4,d=(Math.floor(a/4)-1.5)*1.1,x=[[d,2.2],[d,-2.2],[2.2,d],[-2.2,d]][l];e.cyl("#4a4c50",.07,.07,5,x[0],0,x[1],5)}e.box("#44464a",4.8,.2,4.8),e.box("#44464a",4.8,.2,4.8,0,5,0);break;case"ladder":{let a=Math.max(8,s||10);for(let l of[-.7,.7])e.box(h,.16,a,.16,l,0,0);for(let l=.8;l<a;l+=1)e.box(h,1.4,.12,.12,0,l,0);break}case"gong":for(let a of[-1.4,1.4])e.box("#5e4228",.25,5.6,.25,a,0,0);e.box("#5e4228",3.4,.25,.25,0,5.5,0),e.cyl(ge(n,"bronze"),1.1,1.1,.16,0,3.6,0,16,Math.PI/2);break;case"tent":e.loft(Fe(n,"#a08a60"),[[0,0,0,3.7,3.7,.05],[0,.4,0,3.4,3.4,.05],[0,2.4,0,1.9,1.9,.06],[0,4.6,0,.75,.75,.08],[0,6,0,.1,.1]],36,{n:8}),e.t=1;for(let a=0;a<3;a++)e.limb("#6a4a2a",[Math.cos(a*2.1)*.1,5.6,Math.sin(a*2.1)*.1],[Math.cos(a*2.1)*-.5,7,Math.sin(a*2.1)*-.5],.06,.04);e.t=3,cn(e,"#1c1610",[-.8,.02,3.45],[.8,.02,3.45],[0,4,1.18]);break;case"boat":e.box(h,7,.25,1.8,0,.2,0);for(let a of[-1,1])e.box(h,7.4,1.2,.15,0,.35,a*1.05,a*.25);for(let a of[-1,1])e.box(h,.15,1.4,1.8,a*3.7,.35,0,0,0,-a*.4);for(let a of[-1.6,1.4])e.box(u,.8,.12,2.2,a,1.1,0);break;case"cart":e.box(h,5,.25,2.8,0,1.6,0);for(let a of[-1,1]){e.box(h,5,.9,.15,0,1.8,a*1.35);for(let l of[-1.5,1.5])e.ring("#4e3820",1.1,.14,l,1.1,a*1.6,0,0,12)}e.limb(h,[2.5,1.6,0],[5,.4,0],.1,.1);break;case"machine":case"tank":{let a=ge(n,"brass");if(n.t==="tank")e.cyl("#55575c",1.6,1.6,.6,0,0,0,12),e.cyl(Fe(n,"#7ab0a8"),1.35,1.35,5,0,.6,0,12),e.cyl("#55575c",1.6,1.6,.5,0,5.6,0,12);else{e.box(ot(a,"#000",.35),r?Math.min(r,6):4.4,4,2,0,0,0),e.cyl(a,.7,.7,6,-1.4,0,0,10),e.ring(a,.8,.14,.9,2.7,1.05,0,0,12),e.cyl("#bfe6e6",.4,.4,.12,1,1.3,1,10,1.57);for(let l=0;l<3;l++)e.ball(["#c84a3a","#4ab87a","#d8c04a"][l],.13,.13,.1,-.4+l*.4,3.6,1.02);e.limb(a,[-1.4,5.4,0],[1.6,5,0],.16,.16),e.limb(a,[1.6,5,0],[1.6,4,0],.16,.16)}break}case"orb":e.cyl(ge(n,"brass"),.8,.3,.9,0,0,0,8),e.cyl(ge(n,"brass"),.3,.6,1.6,0,.9,0,8),e.ball(Fe(n,"#9ad0e8"),.85,.85,.85,0,3.2,0,2);break;case"crystal":for(let a=0;a<9;a++){let l=a*.7,d=f(.8,3.4)*(a%3?.7:1),x=f(.3,1.2),g=f(.16,.34),m=Fe(n,["#a9cfe0","#b8a0d8","#a0d8c0"][Math.floor(i()*2.99)]);e.push(Math.cos(l)*.3,0,Math.sin(l)*.3,0,1,Math.sin(l)*x*.35,-Math.cos(l)*x*.35),e.cyl(m,g,g*.9,d*.8,0,0,0,6),e.cyl(m,g*.9,.01,d*.2,0,d*.8,0,6),e.pop()}break;case"egg":for(let a=0;a<4;a++)e.loft(Fe(n,"#c8bca0"),[[Math.cos(a*1.7)*.6,0,Math.sin(a*1.7)*.6,.12,.12],[Math.cos(a*1.7)*.6,.12,Math.sin(a*1.7)*.6,.34,.34],[Math.cos(a*1.7)*.6,.42,Math.sin(a*1.7)*.6,.46,.46],[Math.cos(a*1.7)*.6,.8,Math.sin(a*1.7)*.6,.33,.33],[Math.cos(a*1.7)*.6,1.08,Math.sin(a*1.7)*.6,.1,.1],[Math.cos(a*1.7)*.6,1.1,Math.sin(a*1.7)*.6,.01,.01]],16);break;case"mushroom":for(let a=0;a<7;a++){let l=f(-1.2,1.2),d=f(-1.2,1.2),x=f(.35,2.2),g=Fe(n,["#8a5a3a","#a08a70","#7a4a5a"][Math.floor(i()*3)]),m=f(-.1,.1)*x;e.loft("#cfc4a8",[[l,0,d,x*.15,x*.15],[l+m*.3,x*.4,d,x*.09,x*.09],[l+m,x*.95,d,x*.08,x*.08]],10),e.loft(g,[[l+m,x*.9,d,x*.1,x*.1],[l+m,x*.84,d,x*.42,x*.42],[l+m,x*.92,d,x*.45,x*.45],[l+m,x*1.1,d,x*.33,x*.33],[l+m,x*1.2,d,x*.12,x*.12],[l+m,x*1.22,d,.02,.02]],16)}break;case"lichen":case"coral":for(let a=0;a<7;a++)n.t==="lichen"?e.ball(Fe(n,["#7a9a5a","#9a9a5a","#5a8a7a"][a%3]),f(.4,1),.07,f(.4,1),f(-2,2),.06,f(-1.4,1.4)):e.limb(Fe(n,["#b86a5a","#c89a6a"][a%2]),[f(-.6,.6),0,f(-.4,.4)],[f(-1.6,1.6),f(1,2.8),f(-1,1)],.16,.07,5);break;case"stalagmite":for(let a=0;a<3;a++){let l=f(.4,.9),d=f(1.4,4.4),x=f(-1,1),g=f(-1,1);e.loft("#81776b",[[x,-.2,g,l*1.5,l*1.4],[x,d*.12,g,l,l],[x+.05,d*.4,g,l*.62,l*.6],[x,d*.75,g+.04,l*.3,l*.3],[x,d,g,.05,.05]],14,{rough:.16,ph:a})}break;case"stalactite":{let a=s||10;for(let l=0;l<3;l++){let d=Math.min(f(1,3.6),a-6.5>1?a-6.5:1),x=f(.3,.7),g=f(-1,1),m=f(-1,1);e.loft("#81776b",[[g,a-d-.4,m,.03,.03],[g,a-d*.7,m+.03,x*.3,x*.3],[g,a-d*.3,m,x*.62,x*.6],[g,a+.6,m,x*1.4,x*1.3]],12,{rough:.15,ph:l})}break}case"plant":{let a=["#5c863f","#6c964b","#4d7642"];i()>.5&&(e.t=0,e.loft("#a5673f",[[0,-.1,0,.45,.45],[0,.5,0,.62,.62],[0,.75,0,.72,.72],[0,.85,0,.72,.72],[0,.8,0,.6,.6]],18,{open:1})),e.t=5;for(let l=0;l<(t?5:13);l++){let d=l*2.4,x=f(.4,1.3),g=f(.8,2.6),m=Fe(n,a[l%3]);t||e.limb(m,[0,.2,0],[Math.cos(d)*x,g,Math.sin(d)*x],.05,.02),e.leaf(m,1,Math.cos(d)*x,g,Math.sin(d)*x,1.3,1.3,d,-.6,l,0,0,0)}break}case"web":{let a=Math.min(s||10,12);for(let l=0;l<9;l++)e.limb("#c8c8c4",[f(-2.4,2.4),a-f(.2,1),f(-.5,.5)],[f(-2.4,2.4),a-f(3,7),f(-.6,1.4)],.025,.025,3);break}case"rubble":for(let a=0;a<13;a++){let l=f(.14,.8)*(a>8?.45:1);e.rock(ot("#8a8376","#6a6056",i()),l,l*.72,l*.9,f(-1.8,1.8),l*.35,f(-1.8,1.8),Math.floor(i()*7))}break;case"bones":e.t=0;for(let a=0;a<(t?5:12);a++){let l=f(0,3.1),d=f(-1.1,1.1),x=f(-1.1,1.1),g=f(.25,.65),m=[d-Math.cos(l)*g,.08,x-Math.sin(l)*g],y=[d+Math.cos(l)*g,.1,x+Math.sin(l)*g];if(e.limb("#cfc5aa",m,y,.045,.04),!t)for(let _ of[m,y])e.ball("#cfc5aa",.08,.07,.08,..._)}if(!t)for(let a=0;a<5;a++)e.push(-.5+a*.17,.12,-.6,0,1,0,1.4),e.ring("#cfc5aa",.3,.025,0,0,0,0,0,10),e.pop();_n(e,"skull",.1,.8,"#cfc5aa");break;case"corpse":e.push(0,.45,-2.7,0,1,Math.PI/2*.98),Zs(e,{skin:"#8a8472",cloth:["#4a4038","#5a3a30","#3a4048"][Math.floor(i()*3)],kind:"man",h:5.5}),e.pop();break;case"skeleton":e.push(0,.3,-2.7,0,1,Math.PI/2),Zs(e,{skin:"#d9d0b8",cloth:"#5a4a3a",bone:!0,kind:"skull",h:5.5}),e.pop();break;case"trash":for(let a=0;a<9;a++)e.box(["#6a5a44","#8a7a5a","#4a4038","#7a4a38","#8f8a7f"][a%5],f(.2,.9),f(.04,.2),f(.2,.8),f(-1.4,1.4),0,f(-1.4,1.4),0,f(0,3));break;case"coins":e.t=2,e.loft("#c89c34",[[0,0,0,1.1,1,.12],[0,.14,0,.75,.7,.1],[.05,.26,0,.3,.3,.1],[.05,.28,0,.04,.04]],18,{n:7});for(let a=0;a<(t?10:60);a++){let l=a*2.4,d=Math.sqrt(i())*1.4;e.cyl(i()>.25?"#d8ac3e":"#b8bcc2",.11,.11,.035,Math.cos(l)*d,Math.max(.01,.3-d*.26)+i()*.03,Math.sin(l)*d,9,f(-.5,.5),0,f(-.4,.4))}break;case"spike":for(let a=0;a<3;a++)e.limb("#5a5c60",[f(-.6,.6),0,f(-.6,.6)],[f(-.6,.6),f(1,1.8),f(-.6,.6)],.1,.01,4);break;default:e.box(h,1.5,1.5,1.5)}return e.geo()}function Zr(n,t,e,i,s,r){let o=n.t;n.t=6;for(let c=0;c<5;c++){let h=c*2.4,u=c?s*.5:0,f=r*(c?.62:1),p=t+Math.cos(h)*u,a=i+Math.sin(h)*u,l=Math.sin(h*2)*s*.3;n.loft(["#ffe2a0","#ff9a34","#ff7a1e","#ffb04a","#ff6a18"][c],[[p,e,a,s*.3,s*.3],[p,e+f*.2,a,s*.42,s*.42],[p+l*.5,e+f*.55,a,s*.24,s*.24],[p+l,e+f,a,.01,.01]],9)}n.t=o}var Cf={paint:["#9c3b26","#c08a2e","#2f5d72","#4d6b3a","#e8d9b4","#3a2820","#7a4a6a"],mosaic:["#a5402a","#d8a83a","#2a6a86","#3f7a58","#f0e6cc","#33272a","#7a5a8a"]},If={red:"#a03426",crimson:"#8a1e26",blue:"#2f5d8a",azure:"#3f86b4",green:"#4d7a3e",gold:"#cf9f34",golden:"#cf9f34",gilded:"#cf9f34",yellow:"#cfae42",black:"#26222a",white:"#efe6d2",purple:"#6a3f86",violet:"#6a3f86",orange:"#bf6a2a",ochre:"#b8863a",brown:"#6a4a2e",silver:"#b4b8c0",bronze:"#8f6a34"},be={man(n,t,e,i={}){let s=i.skin||t[0],r=i.cloth||t[4];n.f(s,[[-.13,0],[-.04,0],[-.02,.42],[-.12,.42]]),n.f(s,[[.06,0],[.17,0],[.1,.42],[0,.42]]),n.f(r,[[-.15,.28],[.16,.28],[.09,.56],[-.09,.56]]),n.f(s,[[-.09,.52],[.09,.52],[.16,.78],[-.16,.78]]),n.l(s,.05,[[.14,.75],[.26,.6],i.arm||[.36,.72]]),n.l(s,.05,[[-.14,.75],[-.2,.58],[-.16,.44]]),n.f(t[1],[[-.12,.72],[.12,.72],[.09,.78],[-.09,.78]]),n.c(s,0,.87,.065),n.head?.(0,.87),i.nohair||n.f(t[5],[[-.08,.84],[-.075,.95],[.05,.955],[.02,.89],[-.02,.8]])},beastman(n,t,e,i){be.man(n,t,e,{nohair:!0,skin:t[0],arm:[.36,.7]});let s=i==="jackal"?t[5]:i==="baboon"?t[1]:i==="croc"||i==="frog"?t[3]:t[4];i==="ibis"?(n.c(t[4],0,.88,.07),n.l(t[5],.025,[[.05,.9],[.15,.87],[.2,.78]]),n.f(t[2],[[-.09,.72],[-.02,.72],[0,.94],[-.08,.92]]),n.moon(t[1],0,.99,.05)):i==="jackal"?n.f(s,[[-.06,.82],[.05,.82],[.17,.87],[.05,.93],[.02,1.03],[-.02,.94],[-.05,1.03],[-.08,.9]]):i==="falcon"?(n.c(t[1],0,.88,.075),n.f(t[5],[[.05,.9],[.12,.86],[.06,.85]]),n.c(t[0],0,.99,.05)):i==="croc"?n.f(s,[[-.08,.82],[.22,.85],[.22,.89],[.02,.94],[-.08,.93]]):i==="frog"?(n.e(s,.02,.87,.11,.07),n.c(t[1],.04,.94,.03)):i==="baboon"?(n.c(s,-.01,.88,.09),n.f(t[0],[[.03,.84],[.14,.84],[.13,.9],[.04,.91]])):i==="lion"?(n.c(t[1],0,.88,.1),n.c(t[0],.02,.88,.06)):i==="goat"?(n.f(s,[[-.06,.82],[.12,.84],[.06,.93],[-.05,.93]]),n.l(t[4],.025,[[-.02,.92],[-.1,1],[-.05,1.05]])):i==="snake"&&(n.e(s,0,.88,.1,.08),n.c(t[1],.03,.9,.015))},quad(n,t,e,i,s={}){n.e(i,0,.42,.32,.14);for(let r of[-.26,-.14,.14,.25])n.f(i,[[r-.03,0],[r+.03,0],[r+.05,.4],[r-.05,.4]]);n.f(i,[[.2,.4],[.32,.4],[.42,.66],[.28,.68]]),n.f(i,[[.27,.58],[.38,.72],[.5,.62],[.48,.54]]),n.l(i,.03,[[-.3,.46],[-.42,.5],[-.46,s.tail||.3]])},ibis(n,t){n.e(t[4],-.02,.5,.24,.13),n.f(t[5],[[-.3,.45],[-.2,.56],[-.08,.46],[-.32,.36]]),n.l(t[4],.04,[[.18,.55],[.28,.72],[.22,.84]]),n.c(t[5],.23,.86,.05),n.l(t[5],.025,[[.26,.87],[.38,.82],[.42,.7]]),n.l(t[0],.02,[[-.02,.38],[-.02,.02],[.08,0]]),n.l(t[0],.02,[[.06,.38],[.08,.02],[.18,0]])},thoth(n,t,e){be.beastman(n,t,e,"ibis")},priest(n,t){be.man(n,t),n.f(t[4],[[-.17,.02],[.18,.02],[.11,.6],[-.11,.6]]),n.f(t[4],[[-.06,.92],[.06,.92],[.08,1.04],[-.08,1.04]]),n.l(t[1],.02,[[.36,.02],[.36,.98]])},woman(n,t){be.man(n,t),n.f(t[2],[[-.14,.02],[.15,.02],[.09,.74],[-.09,.74]]),n.f(t[5],[[-.09,.66],[-.03,.66],[.02,.95],[-.09,.95]])},king(n,t){be.man(n,t),n.f(t[6],[[-.18,.02],[.19,.02],[.13,.76],[-.13,.76]]),n.f(t[1],[[-.08,.92],[.08,.92],[.1,1.03],[.04,.97],[0,1.05],[-.04,.97],[-.1,1.03]]),n.l(t[1],.025,[[.36,.3],[.36,.9]]),n.c(t[1],.36,.92,.035)},soldier(n,t){be.man(n,t,null,{nohair:!0}),n.f(t[1],[[-.12,.5],[.12,.5],[.15,.76],[-.15,.76]]),n.f(t[1],[[-.08,.86],[.08,.86],[.05,.96],[-.05,.96]]),n.l(t[0],.035,[[-.07,.98],[.02,1.02],[.08,.95]]),n.l(t[5],.018,[[.36,0],[.36,1.05]]),n.f(t[4],[[.33,1.02],[.39,1.02],[.36,1.12]]),n.e(t[0],-.18,.52,.13,.2),n.c(t[1],-.18,.52,.04)},baboon(n,t){n.e(t[1],-.04,.32,.2,.26),n.c(t[1],.04,.66,.15),n.f(t[0],[[.1,.58],[.28,.56],[.28,.66],[.12,.7]]),n.l(t[1],.06,[[.08,.45],[.18,.22],[.16,.02]]),n.l(t[1],.07,[[-.05,.14],[.12,.12],[.1,.02]]),n.c(t[5],.12,.7,.018),n.l(t[1],.025,[[-.2,.15],[-.36,.2],[-.38,.38]])},boar(n,t){be.quad(n,t,null,t[5]),n.f(t[4],[[.47,.56],[.53,.68],[.49,.6]]),n.l(t[0],.03,[[-.2,.57],[.2,.57]])},lion(n,t){n.c(t[0],.32,.6,.16),be.quad(n,t,null,t[1],{tail:.62})},jackal(n,t){be.quad(n,t,null,t[5]),n.f(t[5],[[.3,.68],[.32,.82],[.37,.69]])},horse(n,t){be.quad(n,t,null,t[4],{tail:.1}),n.f(t[5],[[.2,.5],[.27,.74],[.33,.7]])},goat(n,t){be.quad(n,t,null,t[4]),n.l(t[5],.025,[[.36,.7],[.26,.84],[.34,.9]])},goatman(n,t,e){be.beastman(n,t,e,"goat")},falcon(n,t){n.e(t[1],0,.4,.12,.28),n.c(t[4],.03,.72,.09),n.f(t[5],[[.1,.74],[.19,.69],[.1,.67]]),n.f(t[2],[[-.12,.5],[-.03,.5],[-.12,.04],[-.2,.06]]),n.l(t[0],.02,[[.03,.14],[.03,0]])},eagle(n,t){be.falcon(n,t),n.f(t[1],[[-.05,.5],[-.5,.85],[-.4,.5]]),n.f(t[1],[[.05,.5],[.5,.85],[.4,.5]])},snake(n,t){let e=[];for(let i=0;i<22;i++)e.push([-.44+i*.037,.2+Math.sin(i*.85)*.12+(i>16?(i-16)*.07:0)]);n.l(t[3],.07,e),n.l(t[1],.02,e),n.e(t[3],.38,.66,.09,.055),n.c(t[0],.42,.68,.015)},croc(n,t){n.e(t[3],-.02,.22,.3,.09),n.f(t[3],[[.2,.3],[.5,.24],[.5,.18],[.2,.14]]),n.f(t[3],[[-.25,.28],[-.5,.12],[-.25,.15]]);for(let e of[-.18,.12])n.f(t[3],[[e,.2],[e+.1,.2],[e+.12,0],[e+.02,0]]);for(let e=0;e<9;e++)n.f(t[1],[[-.26+e*.05,.29],[-.235+e*.05,.35],[-.21+e*.05,.29]])},frog(n,t){n.e(t[3],0,.3,.24,.22),n.e(t[3],.02,.54,.2,.12),n.c(t[1],-.1,.65,.05),n.c(t[1],.14,.65,.05),n.l(t[3],.07,[[-.18,.3],[-.36,.22],[-.26,.03]]),n.l(t[3],.07,[[.18,.3],[.36,.22],[.26,.03]]),n.l(t[5],.012,[[-.12,.5],[.02,.47],[.16,.5]])},heqet(n,t,e){be.beastman(n,t,e,"frog")},set(n,t,e){be.beastman(n,t,e,"jackal")},demon(n,t){be.man(n,t,null,{nohair:!0,skin:t[0],cloth:t[5]}),n.f(t[5],[[-.12,.74],[-.5,.98],[-.42,.55],[-.3,.62]]),n.f(t[5],[[.12,.74],[.5,.98],[.42,.55],[.3,.62]]),n.l(t[4],.025,[[-.04,.93],[-.12,1.04]]),n.l(t[4],.025,[[.04,.93],[.12,1.04]])},troll(n,t){be.man(n,t,null,{skin:t[3],cloth:t[5]}),n.l(t[3],.035,[[.05,.87],[.17,.82]])},dragon(n,t){be.snake(n,t),n.f(t[0],[[-.1,.3],[-.25,.9],[.05,.6],[.1,.3]]),n.f(t[0],[[.1,.3],[.05,.95],[.3,.6]])},spider(n,t){n.c(t[5],0,.5,.15),n.c(t[5],0,.72,.09);for(let e of[-1,1])for(let i=0;i<4;i++)n.l(t[5],.022,[[0,.55],[e*.28,.82-i*.16],[e*.44,.62-i*.2]])},skull(n,t){n.c(t[4],0,.56,.22),n.f(t[4],[[-.12,.28],[.12,.28],[.14,.42],[-.14,.42]]),n.c(t[5],-.09,.56,.06),n.c(t[5],.09,.56,.06),n.f(t[5],[[-.03,.42],[.03,.42],[0,.5]]);for(let e of[-.07,0,.07])n.l(t[5],.01,[[e,.28],[e,.37]])},sun(n,t){for(let e=0;e<16;e++){let i=e*Math.PI/8;n.f(t[1],[[Math.cos(i)*.42,.5+Math.sin(i)*.42],[Math.cos(i+.16)*.22,.5+Math.sin(i+.16)*.22],[Math.cos(i-.16)*.22,.5+Math.sin(i-.16)*.22]])}n.c(t[1],0,.5,.23),n.c(t[0],0,.5,.16)},moon(n,t){n.moon(t[4],0,.5,.3)},star(n,t,e){for(let i=0;i<7;i++){let s=i?e()*.9-.45:0,r=i?e()*.9+.05:.5,o=i?.07:.2,c=[];for(let h=0;h<10;h++)c.push([s+Math.cos(h*.628+1.57)*o*(h%2?.42:1),r+Math.sin(h*.628+1.57)*o*(h%2?.42:1)]);n.f(t[1],c)}},ship(n,t){n.f(t[5],[[-.45,.26],[-.32,.1],[.3,.1],[.46,.32],[.3,.24],[-.3,.24]]),n.l(t[5],.025,[[0,.2],[0,.95]]),n.f(t[4],[[-.26,.4],[.26,.4],[.2,.88],[-.2,.88]]),n.f(t[0],[[-.07,.4],[.07,.4],[.05,.88],[-.05,.88]]);for(let e=0;e<6;e++)n.l(t[5],.012,[[-.25+e*.1,.18],[-.31+e*.1,.02]]);be.sea(n,t,null,.12)},sea(n,t,e,i=.5){for(let s=0;s<i*8;s++){let r=[];for(let o=0;o<=20;o++)r.push([-.5+o*.05,.04+s*.12+Math.sin(o*1.3+s)*.025]);n.l(t[2],.02,r)}if(i>.3)for(let[s,r]of[[-.2,.3],[.22,.42]])n.e(t[1],s,r,.1,.04),n.f(t[1],[[s-.08,r],[s-.16,r+.05],[s-.16,r-.05]])},tree(n,t){n.f(t[5],[[-.05,0],[.05,0],[.03,.5],[-.03,.5]]);for(let[e,i,s]of[[0,.72,.2],[-.18,.58,.15],[.18,.58,.15]])n.c(t[3],e,i,s);for(let[e,i]of[[-.1,.7],[.1,.62],[0,.82]])n.c(t[0],e,i,.025)},building(n,t){n.f(t[4],[[-.4,0],[.4,0],[.4,.06],[-.4,.06]]);for(let e=0;e<5;e++)n.f(t[4],[[-.36+e*.165,.06],[-.3+e*.165,.06],[-.3+e*.165,.56],[-.36+e*.165,.56]]);n.f(t[1],[[-.42,.56],[.42,.56],[.42,.64],[-.42,.64]]),n.f(t[0],[[-.42,.64],[.42,.64],[0,.86]])},book(n,t){n.f(t[4],[[-.3,.2],[.3,.2],[.3,.8],[-.3,.8]]),n.e(t[1],0,.82,.34,.05),n.e(t[1],0,.18,.34,.05);for(let e=0;e<6;e++)n.l(t[5],.012,[[-.22,.72-e*.09],[.16+e%3*.03,.72-e*.09]])},magic(n,t){n.o(t[1],0,.5,.38,.02),n.o(t[1],0,.5,.3,.012);let e=[];for(let i=0;i<=5;i++)e.push([Math.cos(i*2.513+1.57)*.3,.5+Math.sin(i*2.513+1.57)*.3]);n.l(t[2],.015,e),n.c(t[0],0,.5,.05)},feast(n,t){n.f(t[5],[[-.45,.34],[.45,.34],[.45,.4],[-.45,.4]]);for(let e of[-.38,.36])n.f(t[5],[[e-.02,0],[e+.03,0],[e+.03,.34],[e-.02,.34]]);n.f(t[1],[[-.3,.4],[-.18,.4],[-.15,.54],[-.33,.54]]),n.e(t[0],.02,.44,.12,.05),n.e(t[3],.28,.44,.08,.06);for(let e of[-.3,0,.3])n.c(t[0],e,.78,.07),n.f(t[2],[[e-.1,.5],[e+.1,.5],[e+.07,.7],[e-.07,.7]])},hand(n,t){n.f(t[0],[[-.13,.1],[.13,.1],[.15,.5],[-.15,.5]]);for(let e=0;e<4;e++)n.l(t[0],.055,[[-.11+e*.073,.5],[-.13+e*.086,.84-Math.abs(e-1.5)*.05]]);n.l(t[0],.06,[[.13,.3],[.28,.5]]),n.c(t[4],0,.33,.05)},geom(n,t){for(let e=0;e<4;e++)n.o(t[[0,1,2,3][e]],0,.5,.42-e*.1,.05);for(let e=0;e<8;e++){let i=e*.785;n.c(t[1],Math.cos(i)*.37,.5+Math.sin(i)*.37,.025)}}},Y1=new Set(["ship","sea","building","feast","snake","croc","boar","lion","jackal","horse","goat","dragon","geom","magic","sun","star"]);function Pf(n,t,e){let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d"),r=Un(n.s*7+3),o=(Cf[n.k]||Cf.paint).slice();(n.c||[]).slice(0,3).forEach((l,d)=>{If[l]&&(o[[0,2,1][d]]=If[l])});let c=n.k==="relief",h=n.k==="graffiti",u=(l,d,x,g)=>{let m=A=>[l+A[0]*x*g,d-A[1]*x],y=(A,S)=>{s.beginPath(),A.forEach((E,T)=>{let v=m(E);T?s.lineTo(v[0],v[1]):s.moveTo(v[0],v[1])}),S&&s.closePath()},_=(A,S)=>{c?(s.save(),s.translate(x*.012+1,x*.012+1),S("rgba(25,18,12,.75)"),s.restore(),s.save(),s.translate(-x*.006-1,-x*.006-1),S("rgba(255,246,222,.6)"),s.restore(),S("#a89a82")):S(A)},b={f:(A,S)=>_(A,E=>{s.fillStyle=E,y(S,!0),s.fill(),c||(s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=Math.max(1,x*.007),s.stroke())}),l:(A,S,E)=>_(A,T=>{if(s.strokeStyle=T,s.lineWidth=Math.max(1,S*x),s.lineJoin=s.lineCap="round",y(E),!c&&S>.028){let v=s.lineWidth;s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=v+Math.max(2,x*.012),s.stroke(),s.strokeStyle=T,s.lineWidth=v}s.stroke()}),e:(A,S,E,T,v)=>_(A,M=>{let C=m([S,E]);s.fillStyle=M,s.beginPath(),s.ellipse(C[0],C[1],T*x,v*x,0,0,7),s.fill(),c||(s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=Math.max(1,x*.007),s.stroke())}),o:(A,S,E,T,v)=>_(A,M=>{let C=m([S,E]);s.strokeStyle=M,s.lineWidth=v*x,s.beginPath(),s.arc(C[0],C[1],T*x,0,7),s.stroke()})};return b.c=(A,S,E,T)=>b.e(A,S,E,T,T),b.moon=(A,S,E,T)=>{let v=[];for(let M=0;M<=12;M++){let C=-1.9+M*.317;v.push([S+Math.cos(C)*T,E+Math.sin(C)*T])}for(let M=12;M>=0;M--){let C=-1.9+M*.317;v.push([S+Math.cos(C)*T*.55-T*.12,E+Math.sin(C)*T*.85])}b.f(A,v)},b},f=(n.m||[]).filter(l=>be[l]);if(h){s.lineCap="round";let l=5+Math.floor(t/60);for(let d=0;d<l;d++){let x=r()*t*.75+8,g=r()*e*.8+e*.12,m=e*(.05+r()*.05);s.strokeStyle=["rgba(236,226,200,.75)","rgba(30,22,16,.8)","rgba(150,48,32,.8)"][Math.floor(r()*3)],s.lineWidth=Math.max(1.4,m*.14);let y=3+Math.floor(r()*8);for(let _=0;_<y;_++){s.beginPath();let b=2+Math.floor(r()*3);s.moveTo(x+r()*m*.3,g);for(let A=0;A<b;A++)s.lineTo(x+r()*m*.75,g-r()*m*1.5);s.stroke(),x+=m}}return f.slice(0,2).forEach((d,x)=>{s.globalAlpha=.75;let g=Array(7).fill("rgba(0,0,0,0)");s.save(),be[d](u(t*(.3+x*.4),e*.8,e*.5,1),g,r),s.restore(),s.globalAlpha=1}),i}if(c)s.fillStyle="#978a74",s.fillRect(0,0,t,e);else{let d=(n.k==="mosaic"?["#e9dfc6","#d6c18a","#2c5668"]:["#dccba0","#e2d6b8","#c9a86a"])[Math.floor(r()*3)];s.fillStyle=d,s.fillRect(0,0,t,e)}let p=Math.max(6,e*.06);if(n.f){let l=Math.min(t,e)/2;s.save(),s.translate(t/2,e/2);for(let g=0;g<4;g++)s.beginPath(),s.arc(0,0,l*(1-g*.09),0,7),s.fillStyle=[o[0],o[4],o[2],o[4]][g],s.fill();for(let g=0;g<28;g++)s.rotate(Math.PI/14),s.fillStyle=o[g%2?1:3],s.beginPath(),s.moveTo(l*.75,-l*.05),s.lineTo(l*.88,0),s.lineTo(l*.75,l*.05),s.fill();s.restore();let d=f.length?f[Math.floor(r()*f.length)]:"geom",x=l*1.15;be[d](u(t/2,e/2+x*.5,x,1),o,r)}else{let l=(m,y)=>{if(c)s.fillStyle="rgba(30,22,14,.35)",s.fillRect(0,m,t,y),s.fillStyle="#b3a58c",s.fillRect(0,m+2,t,y-4);else{s.fillStyle=o[2],s.fillRect(0,m,t,y),s.fillStyle=o[1];for(let _=0;_<t;_+=y)s.beginPath(),s.moveTo(_,m+y-2),s.lineTo(_+y/2,m+2),s.lineTo(_+y,m+y-2),s.fill();s.fillStyle=o[0],s.fillRect(0,m,t,2),s.fillRect(0,m+y-2,t,2)}};l(0,p),l(e-p,p);let d=f.length?f:["priest","woman","man","soldier"].slice(0,2+Math.floor(r()*3)),x=e>300&&t>e*1.5&&d.length>3?2:1,g=(e-2*p)/x;for(let m=0;m<x;m++){let y=p+(m+1)*g-g*.05;s.fillStyle=c?"rgba(40,30,20,.4)":o[5],s.fillRect(0,y,t,Math.max(2,g*.015));let _=g*.34,b=Math.floor(r()*d.length)*(x>1?1:0);for(;_<t-g*.2;){let A=d[b++%d.length],S=Y1.has(A),E=g*(S?.72:.84),T=S?E*1.02:E*.62;if(_+T*.4>t)break;if(be[A](u(_+(S?g*.06:0),y,E,r()<.3?-1:1),o,r),!c&&r()<.6){let v=3+Math.floor(r()*4),M=_+T*.5;s.fillStyle=o[5];for(let C=0;C<v;C++){let D=y-g*.85+C*g*.055,O=g*.03;[()=>s.fillRect(M,D,O,O*.5),()=>{s.beginPath(),s.arc(M+O/2,D,O/2,0,7),s.fill()},()=>{s.beginPath(),s.moveTo(M,D+O),s.lineTo(M+O/2,D),s.lineTo(M+O,D+O),s.fill()}][Math.floor(r()*3)]()}}_+=T*(.95+r()*.25)}}}if(n.k==="mosaic"){let l=Math.max(4,Math.round(e/70)),d=s.getImageData(0,0,t,e),x=d.data;for(let g=0;g<e;g+=l)for(let m=0;m<t;m+=l){let y=(Math.min(e-1,g+(l>>1))*t+Math.min(t-1,m+(l>>1)))*4,_=.86+r()*.28,b=x[y]*_,A=x[y+1]*_,S=x[y+2]*_;for(let E=g;E<Math.min(e,g+l);E++)for(let T=m;T<Math.min(t,m+l);T++){let v=(E*t+T)*4,M=E===g||T===m?.62:1;x[v]=b*M,x[v+1]=A*M,x[v+2]=S*M}}s.putImageData(d,0,0)}for(let l=0;l<26;l++)s.fillStyle=`rgba(${c?"40,32,24":"70,54,36"},${.04+r()*.07})`,s.beginPath(),s.ellipse(r()*t,r()*e,r()*e*.3,r()*e*.2,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";let a=n.o?34:c?0:7;for(let l=0;l<a;l++){let d=r()*t,x=n.o||r()<.5?r()*e:e-r()*e*.2,g=e*(n.o?.03+r()*.16:.01+r()*.05);s.beginPath();for(let m=0;m<6.28;m+=.5)s.lineTo(d+Math.cos(m)*g*(.6+r()*.6),x+Math.sin(m)*g*(.6+r()*.6));s.fill()}return n.f&&(s.globalCompositeOperation="destination-in",s.beginPath(),s.arc(t/2,e/2,Math.min(t,e)/2-1,0,7),s.fill()),s.globalCompositeOperation="source-over",i}var s2=Object.keys(be);var Js=2,ol=class{constructor(t,e,i){this.L=t,this.groups=[],this.R=Un(Date.now()%1e9);let s=this.R,r=h=>{let u=h.match(/^(.*)-(\d+)/);return u?[u[1],+u[2]]:["",0]},o=t.rooms.map(h=>r(h.id)),c=[];for(let h of e){let u=t.rooms.filter((f,p)=>h.e.some(([a,l,d])=>o[p][0]===String(a)&&o[p][1]>=l&&o[p][1]<=d));u.length&&h.g.length&&c.push([h,u])}for(let[h,u]of c){let f=Math.min(4,1+Math.round(u.length/14));for(let p=0;p<f&&this.groups.length<16;p++)this.spawn(h.g[Math.floor(s()*h.g.length)],u)}}spawn(t,e){let i=this.R,s=this.L,r=[];for(let o of t)for(let c=0;c<Math.min(o.c,6)&&r.length<8;c++)r.push({u:o,s:{S:.72,M:1,L:1.5}[o.s]*(.95+i()*.1),seed:Math.floor(i()*4)});if(r.length)for(let o=0;o<12;o++){let c=e[Math.floor(i()*e.length)],h=s.settle(c.cx??c.x,c.y,c.cz??c.z,12);if(!(!h||r.some(u=>u.u.w)!==!!(s.at(h.p,h.x,h.z).f&1)&&o<11)){this.groups.push({p:h.p,x:h.x,z:h.z,y:h.y,yaw:i()*6,trail:[[h.x,h.y,h.z]],path:null,wait:i()*4,mem:r,name:t.map(u=>u.n.replace(/\\/g,"").trim()).join(", "),sp:r.some(u=>/zomb|jelly|golem|plant/.test(u.u.a))?2.6:4.6,fly:r[0].u.f});return}}}route(t){let{L:e}=this,i=t.p,s=Math.ceil(i.w*i.cell/Js),r=Math.ceil(i.h*i.cell/Js),o=(A,S)=>S*s+A,c=A=>i.x+(A+.5)*Js,h=A=>i.z+(A+.5)*Js,u=new Map,f=new Map,p=t.mem[0].u.w,a=(A,S)=>{let E=o(A,S);if(f.has(E))return f.get(E);let T=e.at(i,c(A),h(S)),v=T?T.h+(T.f&4?1e5:0):null;return v!==null&&(p&&!(T.f&1)||!e.clear(i,c(A),h(S),1.1))&&(v=null),f.set(E,v),v},l=Math.floor((t.x-i.x)/Js),d=Math.floor((t.z-i.z)/Js),x=[[l,d]];u.set(o(l,d),-1);let g=0,m=2500+this.R()*5e3;for(;g<x.length&&x.length<m;g++){let[A,S]=x[g],E=a(A,S);for(let[T,v]of[[1,0],[-1,0],[0,1],[0,-1]]){let M=A+T,C=S+v;if(M<0||C<0||M>=s||C>=r||u.has(o(M,C)))continue;let D=a(M,C);if(D===null)continue;let O=E>5e4||D>5e4;E!==null&&Math.abs((E>5e4?E-1e5:E)-(D>5e4?D-1e5:D))>(O||t.fly?14:2.6)||(u.set(o(M,C),o(A,S)),x.push([M,C]))}}if(x.length<6)return null;let y=x[Math.floor(x.length*(.55+this.R()*.44))],_=o(...y),b=[];for(;_!==-1;)b.push([c(_%s),h(Math.floor(_/s))]),_=u.get(_);return b.reverse().slice(1)}step(t,e,i){let s=1;for(let r of this.groups){if(r.wait>0){r.wait-=t;continue}if(!r.path){if(s--<=0)continue;if(r.path=this.route(r),!r.path){r.wait=8;continue}}let o=r.sp*t;for(r.move=!0;o>0&&r.path.length;){let[u,f]=r.path[0],p=u-r.x,a=f-r.z,l=Math.hypot(p,a);if(l>.01){let x=Math.atan2(p,a)-r.yaw;x=Math.atan2(Math.sin(x),Math.cos(x)),r.yaw+=x*Math.min(1,t*6)}l<=o?(r.x=u,r.z=f,o-=l,r.path.shift()):(r.x+=p/l*o,r.z+=a/l*o,o=0)}let c=this.L.at(r.p,r.x,r.z);c&&(r.y+=(c.h-r.y)*Math.min(1,t*7));let h=r.trail[0];Math.hypot(h[0]-r.x,h[2]-r.z)>1&&(r.trail.unshift([r.x,r.y,r.z]),r.trail.length>40&&r.trail.pop()),r.path.length||(r.path=null,r.wait=2+this.R()*7,r.move=!1)}}*each(){for(let t of this.groups)for(let e=0;e<t.mem.length;e++){let i=t.mem[e],s=Math.floor(e/2),r=e%2?1:-1,o=t.x,c=t.y,h=t.z,u=t.yaw;if(e){let f=t.trail[Math.min(t.trail.length-1,Math.max(0,Math.round((s+.6)*4.2*i.s)-1))],p=t.trail[Math.min(t.trail.length-1,Math.max(0,Math.round((s+.6)*4.2*i.s)-3))];o=f[0],c=f[1],h=f[2],p!==f&&(u=Math.atan2(p[0]-o,p[2]-h));let a=Math.cos(u)*r*1.3,l=-Math.sin(u)*r*1.3;this.L.at(t.p,o+a*1.5,h+l*1.5)&&(o+=a,h+=l)}yield[o,c,h,u,i,t,e]}}};var Lf=null,Df=null,$1=null;function Z1(){let t=new Uint8Array(262144),e=Un(7),i=(h,u=h)=>{let f=Float32Array.from({length:h*u},e);return(p,a)=>{let l=p/256*h,d=a/256*u,x=Math.floor(l),g=Math.floor(d),m=l-x,y=d-g,_=m*m*(3-2*m),b=y*y*(3-2*y),A=(S,E)=>f[E%u*h+S%h];return(A(x,g)*(1-_)+A(x+1,g)*_)*(1-b)+(A(x,g+1)*(1-_)+A(x+1,g+1)*_)*b}},s=[i(8),i(16),i(32),i(64),i(128)],r=i(64,4),o=i(128,8);for(let h=0;h<256;h++)for(let u=0;u<256;u++){let f=(h*256+u)*4;t[f]=255*(s[0](u,h)*.45+s[1](u,h)*.3+s[2](u,h)*.25),t[f+1]=255*(s[3](u,h)*.5+s[4](u,h)*.5),t[f+2]=255*(r(u,h)*.6+o(u,h)*.4),t[f+3]=255}let c=new kn(t,256,256);return c.wrapS=c.wrapT=bi,c.magFilter=Ye,c.minFilter=Gn,c.generateMipmaps=!0,c.needsUpdate=!0,c}function J1(){let e=document.createElement("canvas");e.width=e.height=512;let i=e.getContext("2d"),s=Un(5),r=(p,a)=>p+s()*(a-p),o=()=>{let p=Math.round(r(150,255));return`rgb(${p},${p},${Math.round(p*.93)})`},c=(p,a)=>{i.save(),i.beginPath(),i.rect(p%2*256,256-Math.floor(p/2)*256,256,256),i.clip(),i.translate(p%2*256+256/2,256-Math.floor(p/2)*256+256/2),a(),i.restore()},h=(p,a,l,d,x,g)=>{if(i.save(),i.translate(p,a),i.rotate(l),i.fillStyle=o(),i.beginPath(),i.moveTo(0,0),g){for(let m=1;m<=3;m++)i.quadraticCurveTo(x*(m%2?1.3:1.1),d*(m-.6)/3,x*.5,d*m/3.2);i.lineTo(0,d);for(let m=3;m>=1;m--)i.quadraticCurveTo(-x*1.25,d*(m-.4)/3,-x*.5,d*(m-1)/3.2)}else i.quadraticCurveTo(x,d*.4,0,d),i.quadraticCurveTo(-x,d*.4,0,0);i.fill(),i.strokeStyle="rgba(70,70,60,.55)",i.lineWidth=1,i.beginPath(),i.moveTo(0,0),i.lineTo(0,d*.9),i.stroke(),i.restore()},u=(p,a,l,d)=>{i.strokeStyle="#6a5c48",i.lineWidth=3;for(let x=0;x<7;x++){let g=x*.9;i.beginPath(),i.moveTo(0,0),i.lineTo(Math.cos(g)*88,Math.sin(g)*88),i.stroke()}for(let x=0;x<p;x++){let g=r(0,6.28),m=Math.sqrt(s())*98;h(Math.cos(g)*m,Math.sin(g)*m,g-1.57+r(-1,1),Math.min(a,122-m)*r(.7,1.05),l*r(.7,1.1),d)}};c(0,()=>u(80,36,11,!0)),c(1,()=>u(110,24,11,!1)),c(2,()=>{i.lineCap="round";for(let p=0;p<9;p++){let a=-1.57+(p-4)*.33,l=r(85,118);for(let d=0;d<34;d++){let x=d/34,g=Math.cos(a)*l*x,m=Math.sin(a)*l*x+96,y=24*(1.1-x*.6);i.strokeStyle=o(),i.lineWidth=2.4;for(let _ of[-1,1])i.beginPath(),i.moveTo(g,m),i.lineTo(g+Math.cos(a+_*.85)*y,m+Math.sin(a+_*.85)*y),i.stroke()}}}),c(3,()=>{for(let p=0;p<46;p++){let a=r(-90,90),l=r(90,236),d=r(-50,50);i.fillStyle=o(),i.beginPath(),i.moveTo(a-3.4,256/2),i.quadraticCurveTo(a,256/2-l*.6,a+d,256/2-l),i.quadraticCurveTo(a+4,256/2-l*.5,a+3.4,256/2),i.fill()}});let f=new si(e);return f.colorSpace=Pe,f.anisotropy=4,f}function $c(n=!1){let t=new Ur({vertexColors:!0,roughness:.9,metalness:0});return Lf||=Z1(),t.onBeforeCompile=e=>{e.uniforms.uNoise={value:Lf},n||(e.uniforms.uRelief={value:1}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aux; varying vec3 vOb; varying vec3 vOn; varying float vTy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOb = position; vOn = normal; vTy = aux.z;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${n?"":"uniform float uRelief;"}
uniform sampler2D uNoise; varying vec3 vOb; varying vec3 vOn; varying float vTy; float gRough, gMetal, gBump, gGlow;
vec2 gUv, gDx, gDy; int gT;
// height of the grain at a point; the same sum is read three times to tilt the surface
float grain(vec2 uv) {
  if (gT == 1) return texture2D(uNoise, uv * vec2(.55, .3)).b; if (gT == 8) return texture2D(uNoise, uv * vec2(1.6, .5)).b; vec3 f = texture2D(uNoise, uv * .9).rgb; if (gT == 2) return f.r; if (gT == 4) return f.g * .5 + f.r * .5; vec3 n = texture2D(uNoise, uv * .23).rgb; if (gT == 3) return n.r;
  return f.r * .6 + f.g * .35 + n.r * .4 - .08 * smoothstep(.465, .5, n.r) * smoothstep(.535, .5, n.r);
}
void finish(inout vec3 col) {
  vec3 a = abs(vOn); vec2 uv = a.y > max(a.x, a.z) ? vOb.xz : a.x > a.z ? vOb.zy : vOb.xy; int t = int(vTy + .5); gT = t; gGlow = 0.;
  vec3 n = texture2D(uNoise, uv * .23).rgb, f = texture2D(uNoise, uv * .9).rgb; gRough = .92; gMetal = 0.; gBump = .03;
  if (t == 0) { float crack = smoothstep(.47, .5, n.r) * smoothstep(.53, .5, n.r); col *= .74 + .32 * n.r + .16 * (f.g - .5) + .12 * f.r; col *= 1. - .05 * crack; gBump = .024; gRough = .84; }
  else if (t == 1) { uv = a.y > max(a.x, a.z) ? uv.yx : uv; float g = texture2D(uNoise, uv * vec2(.55, .3)).b; col *= .58 + .62 * g + .18 * (f.g - .5); gBump = .04; gRough = .72; }
  else if (t == 2) { col *= .9 + .45 * f.r + .15 * n.g; gRough = .34 + .3 * f.r; gMetal = .4; gBump = .012; }
  else if (t == 3) { float v = sin(uv.x * 170.) * sin(uv.y * 170.); float d = clamp(1.5 - fwidth(uv.x * 170.), 0., 1.); col *= .74 + .4 * n.r + .05 * v * d; gBump = .09; gRough = .96; }
  else if (t == 4) { col *= .82 + .26 * f.r + .1 * (f.g - .5); col.r *= 1.03; gBump = .014; gRough = .66; }
  else if (t == 5) { col *= .7 + .5 * f.r; gRough = .8; gBump = .03; }
  else if (t == 6) { gGlow = 1.; gBump = 0.; }
  else if (t == 7) { gRough = .1; gMetal = .1; gBump = 0.; col *= .85 + .3 * n.r; }
  else { float g = texture2D(uNoise, uv * vec2(1.6, .5)).b; col *= .56 + .62 * g + .24 * (n.r - .5); gBump = .06; gRough = .95; }
  gUv = uv; gDx = dFdx(uv); gDy = dFdy(uv);
}`).replace("#include <color_fragment>",`#include <color_fragment>
finish(diffuseColor.rgb);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = gMetal;").replace("#include <normal_fragment_maps>","{ float far = clamp(1.3 - length(vViewPosition) / 45., 0., 1.) * uRelief; if (far > 0. && gBump > 0.) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1), h0 = grain(gUv); vec2 dh = clamp(vec2(grain(gUv + gDx) - h0, grain(gUv + gDy) - h0), -.25, .25) * gBump * 2. * far; vec3 g = sign(dt) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(dt) * normal - g); } }").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb * gGlow * .9;")},t.customProgramCacheKey=()=>"av-solid",n?is(t,"solid",e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`gPolish = clamp(.95 - gRough, 0., .8);
#include <lights_fragment_begin>`)}):t}function K1(){let n=new Ln({vertexColors:!0,alphaTest:.42,side:He});return Df||=J1(),n.onBeforeCompile=t=>{t.uniforms.uLeaf={value:Df},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aux; varying vec2 vLf;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLf = aux.xy;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLeaf; varying vec2 vLf;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 lf = texture2D(uLeaf, vLf); diffuseColor.rgb *= lf.rgb * 1.25; diffuseColor.a = lf.a;`).replace("#include <normal_fragment_begin>","float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},is(n,"leaf")}var Uf=()=>$1||=[$c(!0),K1()];var al=class{constructor(t,e){this.side=e?-1:1,this.scene=new Si,this.cam=new Le(60,1,.05,10),this.arm=new De,this.swing=new De,this.arm.add(this.swing),this.scene.add(this.arm);let i=$c(),s=new En,r="#a87c36",o="#6e4f22";s.t=2,s.ring(r,.075,.011,0,-.075,0,0,0,20),s.cyl(r,.012,.012,.05,0,-.19,0,8),s.loft(r,[[0,-.36,0,.15,.15],[0,-.34,0,.155,.155],[0,-.3,0,.1,.1],[0,-.25,0,.055,.055],[0,-.215,0,.05,.05],[0,-.185,0,.012,.012]],18);for(let p=0;p<6;p++){let a=p*1.047;s.limb(o,[Math.cos(a)*.125,-.36,Math.sin(a)*.125],[Math.cos(a)*.125,-.68,Math.sin(a)*.125],.008,.008,6)}for(let p of[-.44,-.6])s.ring(o,.127,.006,0,p,0,Math.PI/2,0,24);s.loft(r,[[0,-.68,0,.15,.15],[0,-.7,0,.155,.155],[0,-.76,0,.125,.125],[0,-.8,0,.14,.14],[0,-.815,0,.14,.14]],18),s.cyl(o,.03,.025,.06,0,-.68,0,10),this.swing.add(new ce(s.geo(),i)),this.glass=new ce(new Hn(.112,.112,.31,20,1,!0),new Mi({color:"#ffb45a",transparent:!0,opacity:.16,blending:oi,depthWrite:!1,side:He})),this.glass.position.y=-.52,this.swing.add(this.glass),this.flame=new ce(new Lr(.026,10,10),new Mi({color:"#fff0c0"})),this.flame.position.y=-.555,this.flame.scale.y=2.1,this.swing.add(this.flame),this.halo=new Xi(new Ei({map:t,color:"#ffb868",transparent:!0,blending:oi,depthWrite:!1})),this.halo.position.y=-.54,this.halo.scale.setScalar(.62),this.swing.add(this.halo);let c=new En,h="#5a3d26",u="#4a4f3c";c.t=1,c.t=3,c.ball(h,.062,.05,.06,.012,-.002,.035);for(let p=0;p<4;p++){let a=-.036+p*.026;c.limb(h,[a,.03,.01],[a,.012,-.034],.017,.016,8),c.limb(h,[a,.012,-.034],[a,-.028,-.012],.016,.013,8)}c.limb(h,[.045,.02,.035],[.03,-.034,-.006],.019,.015,8),c.limb(h,[.014,-.004,.06],[.05,-.05,.19],.05,.058,12),c.loft(u,[[.044,-.044,.165,.07,.07],[.05,-.05,.19,.078,.078],[.13,-.16,.5,.1,.1],[.2,-.27,.8,.115,.115]],14,{fold:.05,n:7});let f=new ce(c.geo(),i);e&&(f.scale.x=-1,f.material=i.clone(),f.material.onBeforeCompile=i.onBeforeCompile,f.material.customProgramCacheKey=i.customProgramCacheKey),this.arm.add(f),this.light=new Ri("#ffbe78",1.1,4,1.4),this.light.position.y=-.5,this.swing.add(this.light),this.fill=new Ai("#ffdcae","#4a3420",1.5),this.scene.add(this.fill,new Br("#ffb870",.5)),this.a=this.b=this.va=this.vb=0,this.last=null,this.k=0}draw(t,e,i,s,r,o,c){let h=this.last,u=Math.min(.05,i||0),f=m=>Math.atan2(Math.sin(m),Math.cos(m));if(this.k+=((o?1:0)-this.k)*Math.min(1,u*6),h&&u){let m=Math.max(-6,Math.min(6,f(r.yaw-h.yaw)/u));this.va+=(-this.a*60-this.va*4+m*3.2+Math.sin(s*9)*this.k*5)*u,this.vb+=(-this.b*60-this.vb*4+Math.cos(s*4.5)*this.k*5+(r.air?r.vy*-.5:0))*u,this.a+=this.va*u,this.b+=this.vb*u}this.last={yaw:r.yaw},this.cam.aspect=e,this.cam.updateProjectionMatrix();let p=Math.tan(Math.PI/6)*1.18*e,a=this.side*Math.min(.5,p*.7),l=Math.min(.8,.3+p*.62),d=Math.sin(s*9)*.014*this.k;this.arm.scale.setScalar(l),this.arm.position.set(a+Math.sin(s*4.5)*.012*this.k,-.2-(1-l)*.34+d-(r.dip||0)*.1-Math.max(-.09,Math.min(.09,(r.vy||0)*.006)),-1.18),this.swing.rotation.set(Math.max(-.5,Math.min(.5,this.b)),.4,Math.max(-.7,Math.min(.7,this.a)));let x=.94+.06*Math.sin(s*11)*Math.sin(s*4.1);this.flame.scale.set(1,2.1*x,1),this.halo.material.opacity=.75*x,this.light.intensity=1.1*x;let g=t.toneMappingExposure;t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0,t.toneMappingExposure=g}};var at=n=>document.getElementById(n),we=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},Ht,Nf,Jc=n=>{let t=at("toast");t.textContent=n,t.hidden=!1,clearTimeout(Nf),Nf=setTimeout(()=>{t.hidden=!0},3500)};function Zc(n,t){return t.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|_[^_\n]+_)/).forEach(e=>{/^\*\*.+\*\*$/.test(e)?n.append(we("b","",e.slice(2,-2))):/^([*_]).+\1$/.test(e)?n.append(we("i","",e.slice(1,-1))):e&&n.append(e)}),n}function Ff(n,t){n.replaceChildren();let e=null;for(let i of(t||"").split(/\n+/)){let s=i.trim();if(!s||/^(-{3,}|\|[\s|:-]+\|)$/.test(s))continue;let r;(r=s.match(/^#+\s*(.*)/))?(e=null,n.append(Zc(we("h4"),r[1]))):(r=s.match(/^[-*]\s+(.*)/))?(e||n.append(e=we("ul")),e.append(Zc(we("li"),r[1]))):(e=null,n.append(Zc(we("p",s[0]==="|"?"row":""),s.replace(/^>\s*(\[!\w+\][-+]?\s*)?/,"").replace(/^\||\|$/g,"").replace(/\s*\|\s*/g,"  \xB7  "))))}}var Of=["mapPanel","journal","settings","find"],ll=n=>{let t=!at(n).hidden;return Of.forEach(e=>{at(e).hidden=!0}),at(n).hidden=t,document.body.classList.toggle("panel",!t),!t},jt={init(n){Ht=n;let t=Ht.store;at("bMap").onclick=at("mini").onclick=()=>jt.map(),at("bGod").onclick=()=>Ht.setMode(Ht.mode==="walk"?"god":"walk"),at("bAll").onclick=()=>Ht.setMode(Ht.mode==="all"?"god":"all"),at("bJournal").onclick=()=>{ll("journal")&&jt.journal()},at("bSet").onclick=()=>ll("settings"),at("bFind").onclick=()=>{ll("find")&&(jt.search(""),matchMedia("(pointer: fine)").matches&&at("q").focus())},document.querySelectorAll("[data-close]").forEach(f=>{f.onclick=()=>jt.closeMenus()}),at("jump").addEventListener("pointerdown",f=>{f.preventDefault(),Ht.leap()}),at("walkHere").onclick=()=>{at("card").hidden=!0,Ht.walkHere()},at("cardMore").onclick=()=>{let f=at("card").classList.toggle("open");at("cardMore").setAttribute("aria-expanded",f),at("cardMore").textContent=f?"Less":"More"},at("cardX").onclick=()=>{at("card").hidden=!0},at("q").oninput=f=>jt.search(f.target.value);let e=at("bright");e.value=t.bright,e.oninput=()=>{t.bright=+e.value,Ht.save()};let i=at("gm");i.checked=t.gm,i.onchange=()=>Ht.setGM(i.checked);let s=at("full");s.checked=!!t.fullmap,s.onchange=()=>{t.fullmap=s.checked,Ht.save()};let r=at("mobs");r.onchange=()=>{Ht.showMobs=r.checked},at("reset").onclick=()=>{at("reset").dataset.sure?(t.seen={},Ht.save(),location.reload()):(at("reset").dataset.sure=1,at("reset").textContent="Tap again to forget everything you have found")};let o=at("big"),c=null,h=new Map;o.addEventListener("pointerdown",f=>{o.setPointerCapture(f.pointerId),h.set(f.pointerId,[f.clientX,f.clientY]),c=null}),o.addEventListener("pointermove",f=>{let p=h.get(f.pointerId);if(!p)return;let a=o.width/o.clientWidth,l=Ht.mapZoom||3;if(h.size===1){let d=Ht.mapAt||[Ht.me.x,Ht.me.z];Ht.mapAt=[d[0]-(f.clientX-p[0])*a/l,d[1]-(f.clientY-p[1])*a/l]}if(h.set(f.pointerId,[f.clientX,f.clientY]),h.size===2){let[d,x]=[...h.values()],g=Math.hypot(d[0]-x[0],d[1]-x[1]);c&&(Ht.mapZoom=Math.min(14,Math.max(.6,l*g/c))),c=g}Ht.drawMap(o,!0)});for(let f of["pointerup","pointercancel"])o.addEventListener(f,p=>{h.delete(p.pointerId),c=null});o.addEventListener("wheel",f=>{f.preventDefault(),Ht.mapZoom=Math.min(14,Math.max(.6,(Ht.mapZoom||3)*Math.exp(-f.deltaY*.0014))),Ht.drawMap(o,!0)},{passive:!1}),t.helped&&(at("help").hidden=!0);let u=f=>()=>{at("help").hidden=!0,t.helped=1,i.checked=f,Ht.setGM(f)};at("helpOk").onclick=u(!1),at("helpGM").onclick=u(!0),at("banner").onclick=()=>{at("banner").hidden=!0,at("card").hidden=!1},at("bHelp").onclick=()=>{jt.closeMenus(),at("help").hidden=!1}},loading(n){at("load").hidden=!n,n&&(at("loadT").textContent=n)},fail(n){at("load").hidden=!1,at("loadT").textContent=n,at("load").classList.add("bad")},level(n,t){at("levelName").textContent=n.n,jt.count(t,n.r.length)},count(n,t){at("found").textContent=`${n} of ${t} rooms found`},mode(n){at("bGod").textContent=n==="walk"?"God view":"Walk",at("bAll").setAttribute("aria-pressed",n==="all"),n!=="walk"&&(at("card").hidden=!0,jt.prompt([]))},prompt(n){let t=at("acts"),e=n.join("|");t.hidden=!n.length,t._k!==e&&(t._k=e,t.replaceChildren(...n.map((i,s)=>{let r=we("button");return r.append(we("span","",i)),s||(r.id="prompt",r.firstChild.id="promptT"),r.onclick=()=>Ht.act(s),r})))},banner(n,t,e){let i=at("banner");at("bnA").textContent=n,at("bnB").textContent=t,i.hidden=!1,i.classList.remove("go_"),i.offsetWidth,i.classList.add("go_"),clearTimeout(jt._b),jt._b=setTimeout(()=>{i.hidden=!0},e?6e3:3500)},card(n,t,e,i,s,r){let o=at("card");if(!n){o.hidden=!0;return}o.hidden=!!r&&o.hidden,o.classList.toggle("new",!!i),o.classList.remove("open"),at("cardMore").textContent="More",at("cardMore").setAttribute("aria-expanded",!1),at("cardId").textContent=n.id,at("cardT").textContent=n.t||"Unnamed room",Ff(at("cardP"),t||"");let c=at("cardG");c.hidden=!e,e&&Ff(c,e),at("walkHere").hidden=!s,requestAnimationFrame(()=>{at("cardMore").hidden=!(e||at("cardP").scrollHeight>at("cardP").clientHeight+4)}),at("cardP").scrollTop=0},leave(){at("card").classList.contains("open")||(at("card").hidden=!0)},closeMenus(){Of.forEach(n=>{at(n).hidden=!0}),document.body.classList.remove("panel")},map(){if(ll("mapPanel")){Ht.mapAt=null;let n=at("big"),t=Math.min(2,devicePixelRatio);n.width=n.clientWidth*t,n.height=n.clientHeight*t,Ht.mapZoom=3*t*.8,Ht.drawMap(n,!0)}},journal(){let n=at("jList");n.replaceChildren();let t=0,e=0;for(let i of Ht.index){let s=Ht.store.seen[i.k]?.rooms||[],r=i.k===Ht.L.key;t+=s.length,e+=i.r.length;let o=we("details"),c=we("summary");o.open=r,c.append(we("span","",i.n),we("em","",`${s.length} / ${i.r.length}`)),o.append(c);let h=new Map(i.r.map(u=>[u[0],u[1]]));if(!s.length){let u=we("button","go","Go to this level");u.onclick=()=>{jt.closeMenus(),Ht.openLevel(i.k)},o.append(we("p","dim","Nothing found yet.")),Ht.store.gm&&o.append(u)}for(let u of Ht.store.seen[i.k]?.stairs||[]){let f=we("button","room");f.append(we("b","","Way"),` ${u.n}`),f.onclick=()=>{jt.closeMenus(),Ht.travel(i.k,u.p)},o.append(f)}for(let u of s){let f=we("button","room");f.append(we("b","",u),` ${Ht.title({t:h.get(u)})}`),f.onclick=()=>{jt.closeMenus(),Ht.goRoom(i.k,u)},o.append(f)}n.append(o)}at("jSum").textContent=`${t} of ${e} rooms found`},search(n){let t=at("fList");t.replaceChildren(),n=n.trim().toLowerCase();let e=0,i=Ht.store.gm,s=r=>Ht.store.seen[r.k]?.rooms||[];if(at("findNote").textContent=i?"Any room, on any level.":"Places you have already found.",!n){for(let r of Ht.index){if(!i&&!s(r).length)continue;let o=we("button","room",r.n);o.onclick=()=>{jt.closeMenus(),i?Ht.openLevel(r.k):Ht.goRoom(r.k,s(r)[0])},t.append(o)}return}for(let r of Ht.index)for(let o of r.r){if(e>=60)break;if(!i&&!s(r).includes(o[0]))continue;let c=Ht.title({t:o[1]});if(o[0].toLowerCase().startsWith(n)||c.toLowerCase().includes(n)){e++;let h=we("button","room");h.append(we("b","",o[0]),` ${c}`),h.onclick=()=>{jt.closeMenus(),Ht.goRoom(r.k,o[0])},t.append(h)}}e||t.append(we("p","dim",i?"No room matches. Try a number such as 3-12, or a word from its title.":"You have not found a room by that name."))},pickLevel(n,t){jt.card({id:"",t:n.n},`${n.r.length} rooms, about ${Math.abs(n.e)} feet below the city.`,null,!1,!0),at("walkHere").hidden=!0;let e=at("cardP"),i=we("button","go","Open this level");i.onclick=()=>{at("card").hidden=!0,t()},e.append(i)}};var Bf=new It("#b4c8d4"),xl=5.1,zf=.95,$f=3.1,Li=matchMedia("(pointer: coarse)").matches,Vt=(()=>{try{return JSON.parse(localStorage.getItem("av-walk")||"{}")}catch{return{}}})(),ir=()=>{try{localStorage.setItem("av-walk",JSON.stringify(Vt))}catch{}};Vt.seen||={};Vt.bright??=1;Vt.gm??=!1;var hn=at("view"),ui=new tl({canvas:hn,antialias:!Li,powerPreference:"high-performance"});ui.setPixelRatio(Math.min(devicePixelRatio,Li?1.6:2));ui.toneMapping=ha;ui.info.autoReset=!1;var de=new Si,Oe=new Le(72,1,.25,420),ul=new It("#0a0807");de.background=ul.clone();de.fog=new wr(ul,.011);Oe.rotation.order="YXZ";var fl=new Ai("#b9c4d6","#5a4632",.5),dl=new Bs("#fff1d8",0),js=new Ri("#ffcf98",60,110,1.12);dl.position.set(.5,1,.35);de.add(fl,dl,js);var Ks=Array.from({length:2},()=>{let n=new Ri("#ffa24d",0,60,1.3);return n.userData={src:null,k:0},de.add(n),n}),_l=Uf(),Qs=new Yr(de,_l),tr=new Yr(de,_l),j1=new ie,Q1=new on,Xn=new U,tx=new U,ex=new Ve(0,0,0,"YXZ"),Zf=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,225,170,.75)"),e.addColorStop(.5,"rgba(255,170,90,.2)"),e.addColorStop(1,"rgba(255,140,60,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new si(n)})(),Kc=new al(Zf,Li),N={x:0,y:0,z:0,p:null,yaw:0,pitch:0,eye:0},Pt={x:0,y:0,z:0,d:260,az:.5,po:.85},J=null,Ke=[],Zt="walk",sr=null,Fn=-2,yn=[],Di=null,pl=[],er=null,hl=[],Kr=!1,oh={},nr={},qn=[1e9,0,0,""],nx=null,gt=window.app={me:N,god:Pt,store:Vt,get L(){return J},get mode(){return Zt},get wander(){return sr}};async function as(n,t){if(!Kr){Kr=!0,jt.loading(Ke.find(e=>e.k===n)?.n||n);try{let[e,i]=await Promise.all([vf(n),Ke[0].text?fetch(`data/text/${n}.json`).then(o=>o.ok?o.json():{}).catch(()=>({})):{}]);if(J){_f(),de.remove(J.group),J.dispose(),Qs.clear(),tr.clear();for(let o of pl)lh(o);for(let o of yn)o.obj&&de.remove(o.obj);Di&&(de.remove(Di),Di.geometry.dispose()),nn&&(de.remove(nn),nn=null)}J=e,oh=i,nr={},Vt.level=n,de.add(J.group),Fn=-2,qn[0]=1e9;let s=J.J;yn=s.doors.map(([o,c,h,u,f,p,a,l,d,x=l,g=d])=>({x:o,y:c,z:h,r:u,w:f,t:p,H:a,mat:l,tint:d,mat2:x,tint2:g,id:`${Math.round(o)},${Math.round(h)}`,k:0,open:p===3&&!!Vt.seen[n]?.open?.includes(`${Math.round(o)},${Math.round(h)}`)})),pl=s.murals.map(o=>({m:o,mesh:null})),sr=new ol(J,Ke.find(o=>o.k===n)?.w||[],n),lx(s.lights),ix(),Tx(),ed(),hl=[],Vt.gm&&await ah();let r=t&&J.settle(t[0],t[1],t[2],40)||J.settle(...sx(),60);r&&Qr(r),Pt.x=N.x,Pt.z=N.z,Pt.y=N.y,jt.level(Ke.find(o=>o.k===n),Vt.seen[n]?.rooms?.length||0),ir(),Ui(Zt==="all"?"god":Zt)}catch(e){console.error(e),Jc("That level did not load. Check your connection and try again.")}finally{if(jt.loading(null),Kr=!1,J?.key===n&&Zt==="walk"){let e=Ke.find(i=>i.k===n);jt.banner(e.n,Jf(),!0)}}}}function ix(){for(let n of J.J.links){let t=J.settle(n.p[0],n.p[1],n.p[2],40);if(!t)continue;let e=1.5,i=new Set,s=(h,u)=>h*100003+u,r=[[t.x,t.z,t.y]],o=new Set,c=0;for(i.add(s(Math.round(t.x/e),Math.round(t.z/e)));c<4e3;){if(!r.length){let p=[...o].find(a=>!a.inner);if(!p)break;p.inner=!0,o.delete(p),r=p.wait}let[h,u,f]=r.pop();c++;for(let[p,a]of[[e,0],[-e,0],[0,e],[0,-e]]){let l=h+p,d=u+a,x=s(Math.round(l/e),Math.round(d/e));if(i.has(x))continue;let g=J.at(t.p,l,d,to);if(!g||Math.abs(g.h-f)>(g.f&4?13:$f))continue;i.add(x);let m=g.h,y=yn.find(_=>_.t===3&&!_.inner&&!_.open&&Math.abs(_.y-m)<6&&Math.abs((l-_.x)*Math.cos(_.r)-(d-_.z)*Math.sin(_.r))<_.w/2+1.2&&Math.abs((l-_.x)*Math.sin(_.r)+(d-_.z)*Math.cos(_.r))<1.6);y?(o.add(y),(y.wait||=[]).push([l,d,m])):r.push([l,d,m])}}for(let h of yn)h.wait=null}}var Pi={d:.011,see:170},kf=()=>J.J.sky?Li?330:460:Pi.see,Jf=()=>{let n=Math.round(-N.y/5)*5;return n>4?`${n} ft below the city`:n<-4?`${-n} ft above the city`:"At city level"},sx=()=>{if(J.J.sky){let e=J.rooms.find(i=>i.id==="AV-1");return[e.x,e.y,e.z]}let n=J.J.links.filter(e=>e.q[1]>e.p[1]);if(n.length)return n[0].p;let t=J.rooms[0];return[t.cx??t.x,t.y,t.cz??t.z]};function Qr(n){N.x=n.x,N.z=n.z,N.y=n.y,N.eye=n.y+xl,N.p=n.p,N.air=!1,N.vy=0,rx(),qn[0]=1e9,ox()}function rx(){let n=[...J.J.props.filter(e=>jr[e.t]).map(e=>[e.x,e.z,e.t==="column"?(e.s||1)+1:jr[e.t]+.8]),...J.J.npcs.map(e=>[e[0],e[2],(/wolf|lizard$|squid|jelly|centipede|spider/.test(e[4])?4.6:2.2)*e[5]])].filter(e=>Math.abs(e[0]-N.x)<24&&Math.abs(e[1]-N.z)<24),t=(e,i)=>n.every(s=>Math.hypot(s[0]-e,s[1]-i)>s[2]+1);for(let e=0;e<16;e+=1.5)for(let i=0;i<(e?12:1);i++){let s=N.x+Math.cos(i*.524)*e,r=N.z+Math.sin(i*.524)*e,o=J.at(N.p,s,r);if(o&&Math.abs(o.h-N.y)<3&&J.clear(N.p,s,r,1.4)&&t(s,r)){N.x=s,N.z=r,N.y=o.h,N.eye=o.h+xl;return}}}function ox(){let n=0,t=N.yaw;for(let e=0;e<16;e++){let i=e*Math.PI/8,s=0;for(;s<60&&J.at(N.p,N.x-Math.sin(i)*s,N.z-Math.cos(i)*s);)s+=2;s>n&&(n=s,t=i)}N.yaw=t,N.pitch=0}var ah=async()=>{let n=J.key;if(!(!Ke[0].text||nr._k===n))try{let t=await(await fetch(`data/text/${n}.gm.json`)).json();J.key===n&&(nr=t,nr._k=n)}catch{Jc("GM notes are not included in this copy.")}},Qc=[],ax=new mn({transparent:!0,depthWrite:!1,side:He,blending:oi,uniforms:{uTime:Je.uTime,uCol:{value:new It("#ffe9c0")}},vertexShader:"varying vec2 vU; varying vec3 vW; varying float vF; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vec3 n = normalize(mat3(modelMatrix) * normal); vF = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec2 vU; varying vec3 vW; varying float vF; uniform float uTime; uniform vec3 uCol; void main(){ float s = .75 + .25 * sin(vU.x * 44. + sin(vU.x * 17.) * 3. + uTime * .13); float d = distance(cameraPosition, vW); gl_FragColor = vec4(uCol, vF * vF * s * .16 * smoothstep(0., .25, vU.y) * smoothstep(1., 60., 260. - d) * smoothstep(1., 7., d)); 
#include <colorspace_fragment>
}`});function lx(n){let t=[],e=[],i=[],s={torch:2.6,brazier:4.4,candle:1.1,fire:5,ember:4,globe:3.4,magic:3.2,panel:2.2,shaft:0,glow:0};for(let c of Qc.splice(0))de.remove(c),c.geometry.dispose();for(let c of n){let h=s[c[5]]??3;if(c[5]==="shaft"){let f=J.settle(c[0],c[1]-20,c[2],6),p=f?f.y:c[1]-12,a=c[1]+.7-p,l=new Hn(3,5.2,a,20,1,!0),d=new ce(l,ax);d.position.set(c[0],p+a/2,c[2]),d.renderOrder=4,de.add(d),Qc.push(d)}if(!h)continue;t.push(c[0],c[1]+(c[5]==="magic"||c[5]==="globe"?0:.3),c[2]);let u=new It(c[3]);e.push(u.r,u.g,u.b),i.push(h)}let r=new Re;r.setAttribute("position",new fe(t,3)),r.setAttribute("color",new fe(e,3)),r.setAttribute("size",new fe(i,1));let o=new Fs({map:Zf,size:1,transparent:!0,depthWrite:!1,blending:oi,vertexColors:!0,fog:!0});o.onBeforeCompile=c=>{c.uniforms.uTime=Je.uTime,c.vertexShader=c.vertexShader.replace("uniform float size;","attribute float size; uniform float uTime;").replace("gl_PointSize = size;","gl_PointSize = size * (.93 + .07 * sin(uTime * 11. + position.x * 3.1) * sin(uTime * 6.3 + position.z));")},Di=new Cr(r,o),Di.frustumCulled=!1,de.add(Di)}var cx={torch:1,brazier:1,fire:1.3,candle:.5,ember:.8,globe:.8,glow:.4,magic:.9,panel:.7,shaft:.6};function hx(n,t){let e=J.J.lights.map(i=>[(i[0]-N.x)**2+(i[1]-N.y)**2*4+(i[2]-N.z)**2,i]).filter(i=>i[0]<4900&&J.at(N.p,i[1][0],i[1][2],to)).sort((i,s)=>i[0]-s[0]).slice(0,Ks.length).map(i=>i[1]);for(let i of Ks){let s=i.userData;s.src&&!e.includes(s.src)?(s.k-=n*2.5,s.k<=0&&(s.src=null)):s.src&&(s.k=Math.min(1,s.k+n*2.5))}for(let i of e)if(!Ks.some(s=>s.userData.src===i)){let s=Ks.find(r=>!r.userData.src);s&&(s.userData.src=i,s.userData.k=.02,s.position.set(i[0],i[1]+(i[5]==="magic"?-1:.4),i[2]),s.color.set(i[3]))}Ks.forEach((i,s)=>{let r=i.userData,o=r.src&&r.src[5],c=/torch|brazier|fire|candle|ember/.test(o||"");i.intensity=r.src?r.k*r.src[4]*34*(cx[o]||1)*(c?.8+.2*Math.sin(t*9+s*2)*Math.sin(t*5.3+s):1)*Vt.bright:0})}function ux(n){let t=J.at(N.p,N.x,N.z,to);if(J.J.sky||!t)return;let e=t.room>=0?J.rooms[t.room]:null,i=Math.min(1,Math.max(0,(t.reg[1]-12)/45)+(e?Math.min(.45,e.a/22e3):0)),s=.0115-.0068*i;Pi.d+=(s-Pi.d)*Math.min(1,n*1.2),Pi.see=Math.min(330,1.85/Pi.d),de.fog.density=Pi.d}var th=(n,t,e,i,s,r=s,o=s,c=0,h=0)=>j1.compose(Xn.set(n,t,e),Q1.setFromEuler(ex.set(c,i,h)),tx.set(s,r,o));function Hf(n,t,e){Qs.begin();for(let i of J.J.props){if(Math.abs(i.x-n)>e||Math.abs(i.z-t)>e||Zt!=="walk"&&(i.t==="web"||i.t==="stalactite"))continue;let s=i.s||1,r=Zt!=="walk"||Math.max(Math.abs(i.x-n),Math.abs(i.z-t))>(i.t==="tree"?110:i.t==="column"?70:52);Qs.add((i._k||=Rf(i))+(r?"~":""),()=>Yc(i,r),i.t==="column"?th(i.x,i.y,i.z,i.r,s,1,s):th(i.x,i.y,i.z,i.r,s))}Qs.end()}var fx=n=>n.m.k==="relief"?1:n.m.k==="mosaic"?.97:.94;function lh(n){n.mesh&&(de.remove(n.mesh),n.mesh.material.map.dispose(),n.mesh.material.dispose(),n.mesh.geometry.dispose(),n.mesh=null)}function dx(n,t,e){let i=Zt==="walk"?85:0,s=0;for(let r of pl){let o=Math.hypot(r.m.x-n,r.m.z-t);if(r.mesh)o>i+40&&lh(r);else if(o<i&&s<e){s++;let c=r.m,h=Math.min(40,512/Math.max(c.w,c.h)*(c.w>14?1.7:1)),u=Pf(c,Math.round(c.w*h),Math.round(c.h*h)),f=new si(u);f.colorSpace=Pe,f.anisotropy=4;let p=new Yi(c.w,c.h);c.f&&p.rotateX(-Math.PI/2),r.mesh=new ce(p,is(new Ln({map:f,transparent:!0,opacity:fx(r),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,depthWrite:!1}),"mural")),r.mesh.position.set(c.x,c.y,c.z),r.mesh.rotation.y=c.r,r.mesh.renderOrder=1,de.add(r.mesh)}}return s}var eh=_l[0],Kf=7.6,px={},jf=(n,t,e,i,s)=>{let r=new De;for(let o of[1,-1]){let c=new Pn(t,e,i/2),h=c.attributes.position,u=c.attributes.normal,f=c.attributes.uv,p=J.J.mats[o>0?n.mat:n.mat2]||"ashlar",a=new It(`rgb(${((o>0?n.tint:n.tint2)||[150,140,120]).join(",")})`);for(let d=0;d<h.count;d++)f.setXY(d,(Math.abs(u.getX(d))>.5?h.getZ(d):h.getX(d))*8,(h.getY(d)+e/2+s+n.y-J.J.elev)*8);let l=new ce(c,px[p+a.getHexString()]||=zc(p,{color:a,vertexColors:!1},"p"));l.position.set(0,s+e/2,o*i/4),r.add(l)}return r};function mx(n){let t=new De,e=new De;if(e.add(jf(n,n.w+1,n.H+.3,1.6,0)),n.leaf=[e],t.add(e),Vt.gm){let i=Qf("S","Secret door","#ffb35c");i.position.y=5,i.scale.multiplyScalar(.6),i.material.depthTest=!1,t.add(i)}return t.position.set(n.x,n.y,n.z),t.rotation.y=n.r,t}var ss=[];function Qf(n,t,e="#f4e2b8"){let i=document.createElement("canvas"),s=i.getContext("2d");i.width=512,i.height=144,s.fillStyle="rgba(21,16,12,.86)",s.strokeStyle=e,s.lineWidth=5,s.beginPath(),s.roundRect(4,4,504,136,22),s.fill(),s.stroke(),s.textAlign="center",s.fillStyle=e,s.font="600 56px Georgia,serif",s.fillText(n,256,64,480),s.font="34px Georgia,serif",s.fillStyle="#e2d5b8",s.fillText(t,256,114,480);let r=new si(i);r.colorSpace=Pe;let o=new Xi(new Ei({map:r,transparent:!0,depthWrite:!1,fog:!0}));return o.scale.set(5.4,1.52,1),o.renderOrder=3,o}var td=n=>{n.removeFromParent(),n.material.map.dispose(),n.material.dispose()};function ed(){for(let n of ss)n&&td(n);ss=[]}function nd(n){let t=n.q[1]>n.p[1]+5,e=n.q[1]<n.p[1]-5,i=n.to===J.key?null:Ke.find(s=>s.k===n.to);return[`${t?"\u25B2 ":e?"\u25BC ":""}${i?hh(i):"This level"}`,i?i.n.split(" \xB7 ")[1]||i.n:n.n]}function gx(){J.J.links.forEach((n,t)=>{let e=Math.hypot(n.p[0]-N.x,n.p[2]-N.z),i=Zt==="walk"&&e<80&&Math.abs(n.p[1]-N.y)<25;if(i&&!ss[t]){let s=J.settle(n.p[0],n.p[1],n.p[2],12),r=ss[t]=Qf(...nd(n));r.position.set(n.p[0],(s?s.y:n.p[1])+6.6+1.6*J.J.links.slice(0,t).filter(o=>Math.hypot(o.p[0]-n.p[0],o.p[2]-n.p[2])<3).length,n.p[2]),de.add(r)}else!i&&ss[t]&&(td(ss[t]),ss[t]=null)})}function xx(n){if(n.t===3)return mx(n);let t=new De,e=n.w,i=Math.min(n.t===1?10:Kf,n.H-.3),s=1.5,r=["#8d8474","#b9bcc4","#666d58","#8a8172"][n.t],o=new En;n.H>i+.2&&t.add(jf(n,e+.8,n.H-i+.3,s,i));for(let h of[-1,1])o.box(r,.5,i,s+.25,h*(e/2+.1),0,0);n.t!==3&&o.box(r,e+1.2,.5,s+.3,0,i-.1,0),t.add(new ce(o.geo(),eh));let c=n.t===1?2:1;n.leaf=[];for(let h=0;h<c;h++){let u=new En,f=e/c;if(n.t===0){u.box("#6e4a2a",f-.1,i-.1,.3,f/2,.05,0);for(let l=1;l<5;l++)u.box("#4e3420",.06,i-.1,.34,f*l/5,.05,0);for(let l of[1.2,i-1.8])u.box("#4a4c50",f-.3,.35,.4,f/2,l,0);u.ring("#4a4c50",.3,.07,f-.6,3.4,.26,0,0,8),u.ring("#4a4c50",.3,.07,f-.6,3.4,-.26,0,0,8)}else n.t===1?(u.box("#9aa0ac",f,i-.1,.5,f/2,.05,0),u.box("#7f8694",f*.7,i*.28,.6,f/2,i*.1,0),u.box("#7f8694",f*.7,i*.28,.6,f/2,i*.58,0)):u.box(n.t===3?"#8f8674":"#5c6650",f-.06,i-.06,.7,f/2,.03,0);let p=new ce(u.geo(),eh),a=new De;a.add(p),h&&(a.scale.x=-1,p.material=id),a.position.x=h?e/2:-e/2,t.add(a),n.leaf.push(a)}return t.position.set(n.x,n.y,n.z),t.rotation.y=n.r,t}var id=eh.clone();id.side=He;function Vf(n,t,e,i){for(let s of yn){let r=Math.hypot(s.x-t,s.z-e);if(r>i+25){s.obj&&(de.remove(s.obj),s.obj.traverse(h=>{h.isSprite?(h.material.map.dispose(),h.material.dispose()):h.geometry?.dispose()}),s.obj=null);continue}if(r<i&&!s.obj&&de.add(s.obj=xx(s)),!s.obj)continue;let o=s.t===3?s.open:Zt==="walk"&&r<8&&Math.abs(s.y-N.y)<8;if(!o&&s.t!==3){for(let h of sr.groups)if(Math.hypot(h.x-s.x,h.z-s.z)<8){o=!0;break}}s.k+=(o?1:-1)*n*(s.t?1.1:1.8),s.k=Math.min(1,Math.max(0,s.k));let c=s.k*s.k*(3-2*s.k);s.leaf.forEach((h,u)=>{s.t===0?h.rotation.y=-c*1.65:s.t===1?h.position.x=(u?1:-1)*(s.w/2+c*s.w*.46):h.position.y=-c*(s.t===3?s.H+.4:Kf)*.985})}}function Gf(n,t,e,i){tr.begin();let s=0,r=(o,c,h,u,f,p,a,l,d,x,g)=>{let m=/petrif/i.test(c),y=`${o}|${(c||"").slice(0,40)}|${h%3}`,_=f,b=0,A=0;m||(d||o==="fish"?_+=(o==="fish"?.2:5.2)+Math.sin(n*1.7+x)*.5:o==="ghost"?_+=Math.sin(n+x)*.3:g?(_+=Math.abs(Math.sin(n*6+x))*.14,b=Math.sin(n*6+x)*.035):(b=Math.sin(n*1.1+x)*.012,A=Math.sin(n*.8+x*2)*.012,a+=Math.sin(n*.35+x)*.1));let S=Zt!=="walk"||(u-t)**2+(p-e)**2>(l>1.4?5200:2300);tr.add(S?y+"~":y,()=>qc(o,c,h%3,S),th(u,_,p,a,l,l*(m||g?1:1+Math.sin(n*1.6+x)*.008),l,A,b)),s++};for(let o of J.J.npcs)Math.abs(o[0]-t)<i&&Math.abs(o[2]-e)<i&&r(o[4],o._n??=o[6]||_x(o),o[9],o[0],o[1],o[2],o[3],o[5],o[8],o[9],!1);for(let[o,c,h,u,f,p]of sr.each())Math.abs(o-t)<i&&Math.abs(h-e)<i&&r(f.u.a,f.u.n,f.seed,o,c,h,u,f.s,f.u.f,f.seed*2+f.s*9,p.move);return tr.end(),s}var _x=n=>{let t=J.J.npcs.indexOf(n);for(let e=t;e>=0;e--)if(J.J.npcs[e][7]===n[7]&&J.J.npcs[e][4]===n[4]&&J.J.npcs[e][6])return J.J.npcs[e][6];return""},Ce={f:0,s:0,run:!1,keys:new Set},jr={column:1,statue:1.6,altar:2.4,sarcophagus:2.4,throne:1.8,fountain:3.6,well:2.4,obelisk:1.4,table:1.7,bookcase:1.4,cabinet:1.2,machine:1.8,tank:1.7,forge:2,cauldron:1.2,brazier:.8,pedestal:1,basin:1.4,barrel:.9,crate:1.2,cage:2.2,tent:0,orb:.8,tree:1.2};function nh(n,t){let e=J.at(N.p,n,t);if(!e)return"wall";let i=rd(n,t,e.h),s=e.f,r=J.at(N.p,N.x,N.z,sd),o=r?r.f:0,c=i-N.y;if(N.air?c>2.2:Math.abs(c)>((s|o)&4?13:$f))return c;for(let h=0;h<8;h++){let u=J.at(N.p,n+Math.cos(h*.785)*zf,t+Math.sin(h*.785)*zf,to);if(!u||Bc(i,e.reg[1],u))return"wall"}for(let h of yn)if(h.t===3&&!h.open&&Math.abs(h.y-N.y)<6){let u=n-h.x,f=t-h.z,p=Math.cos(h.r),a=Math.sin(h.r),l=u*p-f*a,d=u*a+f*p;if(Math.abs(l)<h.w/2+.5&&Math.abs(d)<1.5){let x=(N.x-h.x)*a+(N.z-h.z)*p;if(Math.abs(d)<Math.abs(x))return"secret"}}return{h:i}}var sd={},to={},ih={table:2.65,altar:3.15,sarcophagus:2.8,crate:2.3,barrel:2.8,basin:2.7,pedestal:3.15,forge:2.9},yx=31,vx=14.6;function rd(n,t,e){for(let i of ch){let s=ih[i.t];if(s&&Math.abs(i.y-e)<1&&N.y>i.y+s-1.2&&Math.hypot(n-i.x,t-i.z)<jr[i.t]+.5)return i.y+s}return e}gt.input=Ce;gt.doors=()=>yn;gt.leap=()=>{Zt==="walk"&&!N.air&&!Kr&&(N.air=!0,N.vy=vx)};function bx(n){let t=J.at(N.p,N.x,N.z,sd);if(!t){N.air=!1;return}let e=rd(N.x,N.z,t.h),i=t.h+t.reg[1]-xl-.7;N.vy-=yx*n,N.y+=N.vy*n,N.vy>0&&N.y>Math.max(e,i)&&(N.y=Math.max(e,i),N.vy=0),N.y<=e&&(N.vy<=0||e-N.y>.6)&&(N.y=e,N.air=!1,N.dip=Math.min(1.1,Math.max(0,-N.vy)*.035),N.vy=0)}function Mx(n,t){return n.filter(e=>Math.abs(e.x-N.x)<t&&Math.abs(e.z-N.z)<t)}var ch=[];function Sx(n){let t=Ce.f+(Ce.keys.has("w")?1:0)-(Ce.keys.has("s")?1:0),e=Ce.s+(Ce.keys.has("d")?1:0)-(Ce.keys.has("a")?1:0);Ce.keys.has("q")&&(N.yaw+=n*1.9),Ce.keys.has("e")&&(N.yaw-=n*1.9);let i=Math.hypot(t,e);gt.moving=i>.05;let s=null;if(i>.05){let r=J.at(N.p,N.x,N.z),o=(Ce.run||i>.97&&Ce.touch?15:8)*Math.min(1,i)*(r&&r.f&1?.6:1),c=(-Math.sin(N.yaw)*t+Math.cos(N.yaw)*e)/i*o*n,h=(-Math.cos(N.yaw)*t-Math.sin(N.yaw)*e)/i*o*n,u=Math.max(1,Math.ceil(Math.hypot(c,h)/.4));for(let f=0;f<u;f++){let p=N.x+c/u,a=N.z+h/u;for(let x of ch){if(ih[x.t]&&N.y>x.y+ih[x.t]-1.2)continue;let g=(x.t==="column"?x.s||1:jr[x.t])+.75,m=p-x.x,y=a-x.z,_=Math.hypot(m,y);_<g&&_>.01&&Math.abs(x.y-N.y)<5&&Math.hypot(N.x-x.x,N.z-x.z)>_-.001&&(p=x.x+m/_*g,a=x.z+y/_*g)}let l=nh(p,a);if(typeof l=="object"){N.x=p,N.z=a,N.air||(N.y=l.h);continue}typeof l=="number"&&(s=[l,p,a]);let d=!1;for(let[x,g]of Math.abs(c)>Math.abs(h)?[[p,N.z],[N.x,a]]:[[N.x,a],[p,N.z]])if(l=nh(x,g),typeof l=="object"){N.x=x,N.z=g,N.air||(N.y=l.h),d=!0;break}if(!d)break}}N.air&&bx(n),N.dip=(N.dip||0)*Math.exp(-n*8),N.eye+=(N.y+xl-N.eye)*Math.min(1,n*(N.air?26:9)),s&&!N.air?gt.ledge={dy:s[0],x:s[1],z:s[2],t:3}:gt.ledge&&(gt.ledge.t-=n)<=0&&(gt.ledge=null)}function Ex(){let n=null,t=[],e=J.J.links.filter(i=>Math.abs(i.p[1]-N.y)<25).map(i=>[Math.hypot(i.p[0]-N.x,i.p[2]-N.z),i]).sort((i,s)=>i[0]-s[0]);if(e[0]?.[0]<9){let i=e[0][1].p;for(let[s,r]of e){if(t.length>3||s>26||s>=9&&Math.hypot(r.p[0]-i[0],r.p[2]-i[2])>18)continue;let o=r.q[1]>r.p[1]+5,c=r.q[1]<r.p[1]-5,h=Ke.find(f=>f.k===r.to),u=`${o?"Go up":c?"Go down":"Go on"} to ${r.to===J.key?r.n:hh(h)}`;t.some(f=>f.text===u)||t.push({text:u,go:()=>r.to===J.key?ml(r.q):as(r.to,r.q)})}n=t[0]}for(let i of yn)i.t===3&&!i.open&&(Vt.gm||i.inner)&&Math.hypot(i.x-N.x,i.z-N.z)<6.5&&Math.abs(i.y-N.y)<6&&t.unshift(n={id:"S"+i.x,text:Vt.gm?"Open the secret door":"Open the hidden door",go:()=>{i.open=!0,(Vt.seen[J.key].open||=[]).push(i.id),ir()}});if(!n&&gt.ledge){let i=gt.ledge;n={id:"C"+Math.round(i.x)+Math.round(i.z),text:`Climb ${i.dy>0?"up":"down"} ${Math.round(Math.abs(i.dy))} ft`,go:()=>{let s=J.settle(i.x+(i.x-N.x)*3,N.y+i.dy,i.z+(i.z-N.z)*3,8);if(s){let r=N.yaw;Qr(s),N.yaw=r}gt.ledge=null}}}if(!n&&J){let i=wx().find(s=>Math.hypot(s.x-N.x,s.z-N.z)<7&&s.p===N.p);i&&(n={id:"H"+i.x,text:Vt.gm?i.text:i.text.replace(/ to .*/,""),go:()=>ml(i.to)})}gt.acts=t.length?t:n?[n]:[],nx=n,jt.prompt(gt.acts.map(i=>i.text))}var hh=n=>(n?.n||"").split(" \xB7 ")[0],ml=n=>{let t=J.settle(n[0],n[1],n[2],40);t&&Qr(t)},wx=()=>J._h||=(Ke.find(n=>n.k===J.key)?.h||[]).map(n=>({...n,p:J.pieces[n.p]}));gt.act=(n=0)=>gt.acts?.[n]?.go();function Tx(){let n=Vt.seen[J.key]||={rooms:[],c:""};er=new Set(n.c?n.c.split(","):[]),Array.isArray(n.rooms)||(n.rooms=[])}var sh=()=>J.J.sky?16:8;function Ax(){let n=J.at(N.p,N.x,N.z);if(!n)return;let t=J.pieces.indexOf(N.p),e=!1,i=(p,a)=>{let l=`${t}.${Math.floor((p-N.p.x)/sh())}.${Math.floor((a-N.p.z)/sh())}`;er.has(l)||(er.add(l),e=!0)},s=yn.filter(p=>p.t===3&&!p.open&&Math.hypot(p.x-N.x,p.z-N.z)<52),r=(p,a)=>s.some(l=>{let d=Math.cos(l.r),x=Math.sin(l.r),g=(p-l.x)*d-(a-l.z)*x,m=(p-l.x)*x+(a-l.z)*d,y=(N.x-l.x)*x+(N.z-l.z)*d;return Math.abs(g)<l.w/2+2&&(Math.abs(m)<2||m*y<0&&Math.abs(m)<6)});i(N.x,N.z);let o=J.J.sky,c=o?40:24,h=o?140:44,u=o?8:4;for(let p=0;p<c;p++){let a=p/c*6.283;for(let l=4;l<h;l+=u){let d=N.x+Math.cos(a)*l,x=N.z+Math.sin(a)*l;if(!J.at(N.p,d,x,to)||r(d,x))break;i(d,x)}}for(let p of J.J.links)if(Math.hypot(p.p[0]-N.x,p.p[2]-N.z)<14&&Math.abs(p.p[1]-N.y)<25){let a=Vt.seen[J.key].stairs||=[],l=nd(p).join(" ");a.some(d=>d.n===l&&d.p[0]===p.p[0])||(a.push({n:l,p:p.p}),gt.dirty=!0)}e&&(Vt.seen[J.key].c=[...er].join(","),gt.dirty=!0);let f=n.reg[3]?-1:n.room;f!==Fn&&!(f<0&&Fn>=0&&Math.hypot(J.rooms[Fn].cx-N.x,J.rooms[Fn].cz-N.z)<14)&&(Fn=f,f>=0?fh(f):jt.leave())}var uh=n=>{let t=n.t||"Unnamed room";return Vt.gm?t:/secret|hidden|conceal|trap|false|fake|illus|ambush|disguis|decoy|lair|nest|den\b|treasur|wight|wraith|ghoul|ghost|zombie|undead|demon|dragon|wyrm|troll|goblin|ogre|giant|golem|spider|beast|monster|guard/i.test(t)?/cave|tunnel|cavern/i.test(t)?"Unmarked cave":"Unmarked chamber":t.replace(/\s*\(.*$|[,;:]? (with|leading|leads|containing|guarded)\b.*$|:.*$/i,"").trim()||"Unmarked chamber"};gt.title=uh;var Rx=n=>({...n,t:uh(n)});function fh(n){let t=J.rooms[n],e=Vt.seen[J.key],i=!e.rooms.includes(t.id);i&&(e.rooms.push(t.id),gt.dirty=!0),jt.banner(uh(t),`${Ke.find(s=>s.k===J.key).n}, ${Jf().toLowerCase()}`,i),jt.card(Rx(t),oh[t.id]||od(n),Vt.gm?nr[t.id]:null,i,!1,!0),jt.count(e.rooms.length,J.rooms.length)}var Wf={bench:"benches",torch:"torches",bookcase:"bookcases",niche:"niches",shelf:"shelves",trash:"litter",reeds:"reeds",rubble:"rubble",bones:"bones",corpse:"corpses",coins:"coins",straw:"straw",lichen:"lichen",coral:"coral",manacles:"manacles",dais:"daises",sarcophagus:"sarcophagi",web:"webs"},Cx=new Set(["trash","rubble","bones","coins","straw","lichen","coral","manacles","reeds"]),Ix=n=>`${n.a>9e3?"A wide stretch":n.a>2500?"A stretch":"A small patch"} of open ground in the ruined city.`,Px={set:"Set",thoth:"Thoth",heqet:"Heqet",geom:"patterns",magic:"magical signs",woman:"women",sea:"the sea",sun:"the sun",moon:"the moon",feast:"a feast",hand:"hands",ibis:"ibises",croc:"crocodiles",building:"buildings"},Xf={paint:"Wall paintings",mosaic:"Mosaics",relief:"Carved reliefs",graffiti:"Graffiti"},qf=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;function od(n){if(!J._in){J._in=J.rooms.map(()=>new Map);for(let h of J.J.props)for(let u of J.pieces){let f=J.at(u,h.x,h.z);if(f&&Math.abs(f.h-h.y)<2){if(f.room>=0){let p=J._in[f.room];p.set(h.t,(p.get(h.t)||0)+1)}break}}}let t=J.rooms[n],e=[],i=t.a>3500?"huge ":t.a>1400?"large ":t.a<220?"small ":"";if(t.o&&e.push(Ix(t)),!t.st&&!t.o)return"";let s=t.st==="cave"?`${i}cave`:`${i}${{pebbled:"pebble-walled",fused:"smooth white",dark:"dark stone",carved:"carved"}[t.st]||"stone"} chamber`;t.o||e.push(`${/^[aeiou]/i.test(s)?"An":"A"} ${s}, about ${Math.round(t.h)} feet high.`);let r=[...J._in[n]].map(([h,u])=>Cx.has(h)?Wf[h]:u===1?`${/^[aeiou]/.test(h)?"an":"a"} ${h}`:`${u>6?"many":["","","two","three","four","five","six"][u]} ${Wf[h]||h+"s"}`);r.length&&e.push(`It holds ${qf(r.slice(0,8))}.`);let o=new Map;for(let h of J.J.murals)if(h.room===n){let u=o.get(h.k)||o.set(h.k,new Set).get(h.k);h.m.forEach(f=>u.add(Px[f]||`${f}s`))}for(let[h,u]of o)e.push(u.size?`${Xf[h]} show ${qf([...u].slice(0,5))}.`:`${Xf[h]} ${h==="graffiti"?"covers":"cover"} the walls.`);let c=[...new Set(J.J.npcs.filter(h=>h[7]===n&&h[6]).map(h=>h[6]))];return c.length&&Vt.gm&&e.push(`Here: ${c.slice(0,5).join("; ")}.`),e.join(" ")}function Lx(n){if(hl[n])return hl[n];let t=J.pieces[n],e=Math.round(1/t.cell),i=Math.floor(t.w/e),s=Math.floor(t.h/e),r=[92,134,150],o=document.createElement("canvas");o.width=i,o.height=s;let c=o.getContext("2d"),h=c.createImageData(i,s),u=h.data;for(let f=0;f<s;f++)for(let p=0;p<i;p++){let a=(f*t.w+p)*e,l=t.reg[a];if(!l){if(t.fl[a]&1){let _=(f*i+p)*4;u[_]=r[0],u[_+1]=r[1],u[_+2]=r[2],u[_+3]=255}continue}let d=J.regs[l-1],x=t.fl[a],g=(f*i+p)*4,m=!(t.reg[a-1]&&t.reg[a+e]&&t.reg[a-t.w]&&t.reg[a+e*t.w]),y=m?[52,38,26]:x&1?[84,122,134]:x&4?[160,128,84]:J.J.sky&&d[4]?[170,178,128]:d[5]===1?[176,156,128]:d[3]?[196,180,148]:[222,207,172];u[g]=y[0],u[g+1]=y[1],u[g+2]=y[2],u[g+3]=255}return c.putImageData(h,0,0),hl[n]=o}function ad(n,t){let e=J.pieces.indexOf(N.p),i=N.p,s=n.getContext("2d"),r=n.width,o=n.height,c=(t?gt.mapZoom||3:2.2*(r/240))*(J.J.sky?.4:1),h=sh();s.setTransform(1,0,0,1,0,0),s.globalCompositeOperation="source-over",s.clearRect(0,0,r,o);let u=(t&&gt.mapAt?gt.mapAt[0]:N.x)-i.x,f=(t&&gt.mapAt?gt.mapAt[1]:N.z)-i.z;if(s.setTransform(c,0,0,c,r/2-u*c,o/2-f*c),!(Vt.gm&&Vt.fullmap)){s.beginPath();let d=u-r/c/2-h,x=u+r/c/2+h,g=f-o/c/2-h,m=f+o/c/2+h;for(let y=Math.floor(g/h);y*h<m;y++)for(let _=Math.floor(d/h);_*h<x;_++)er.has(`${e}.${_}.${y}`)&&s.rect(_*h-.1,y*h-.1,h+.2,h+.2);s.fillStyle="#000",s.fill(),s.globalCompositeOperation="source-in"}s.imageSmoothingEnabled=c<2,s.drawImage(Lx(e),0,0),s.globalCompositeOperation="source-over";let a=new Set(Vt.seen[J.key].rooms);if(t){s.setTransform(1,0,0,1,0,0),s.textAlign="center",s.font=`600 ${Math.max(11,Math.min(20,c*4.4))}px Georgia,serif`;for(let d of J.rooms){if(J.pieces[d.p]!==i||!(Vt.gm&&Vt.fullmap||a.has(d.id)))continue;let x=r/2+((d.cx??d.x)-i.x-u)*c,g=o/2+((d.cz??d.z)-i.z-f)*c;if(x<0||g<0||x>r||g>o)continue;s.lineWidth=3,s.strokeStyle="rgba(240,228,196,.9)";let m=d.id.replace(/^.*-/,"");s.strokeText(m,x,g),s.fillStyle="#5a1f16",s.fillText(m,x,g)}for(let d of J.J.links){let x=r/2+(d.p[0]-i.x-u)*c,g=o/2+(d.p[2]-i.z-f)*c;!(Vt.gm&&Vt.fullmap)&&!er.has(`${e}.${Math.floor((d.p[0]-i.x)/h)}.${Math.floor((d.p[2]-i.z)/h)}`)||(s.fillStyle="#b8641e",s.beginPath(),s.arc(x,g,5,0,7),s.fill())}}if(t&&Vt.gm){s.setTransform(1,0,0,1,0,0),s.font="700 14px Georgia,serif",s.textAlign="center";for(let d of yn)if(d.t===3){let x=r/2+(d.x-i.x-u)*c,g=o/2+(d.z-i.z-f)*c;s.fillStyle="#7a1fa0",s.beginPath(),s.arc(x,g,8,0,7),s.fill(),s.fillStyle="#fff",s.fillText("S",x,g+5)}}s.setTransform(1,0,0,1,r/2+(N.x-i.x-u)*c,o/2+(N.z-i.z-f)*c),s.rotate(-N.yaw);let l=t?1.5:r/240;s.scale(l,l),s.fillStyle="#c8321e",s.strokeStyle="#fff4d8",s.lineWidth=1.5,s.beginPath(),s.moveTo(0,-8),s.lineTo(6,7),s.lineTo(0,3.5),s.lineTo(-6,7),s.closePath(),s.fill(),s.stroke()}var nn=null,Dx=[];async function Ui(n){Vt.gm||(n="walk"),n!=="walk"&&ed(),Zt=n;let t=n!=="walk";document.body.dataset.mode=n,document.pointerLockElement&&document.exitPointerLock(),J&&(J.group.visible=n!=="all",J.ceil.visible=n==="walk"),Di&&(Di.visible=n==="walk");for(let i of Qc)i.visible=n==="walk";let e=!t&&J?.J.sky;if(de.fog.density=t?0:e?.0017:Pi.d,de.fog.color.copy(e?Bf:ul),de.background.copy(e?Bf:ul),js.visible=!t,Ks.forEach(i=>{i.visible=!t}),dl.intensity=t?3:e?2.7:0,fl.intensity=t?4.6:1.05*Vt.bright,Oe.far=t?9e3:e?2600:420,Oe.near=t?2:e?.5:.25,Oe.fov=t?45:cd(),Oe.updateProjectionMatrix(),qn[0]=1e9,n==="god"){Pt.x=N.x,Pt.y=N.y,Pt.z=N.z,Pt.d=Math.min(Pt.d,420);for(let i of pl)lh(i)}if(n==="all"){Qs.begin(),Qs.end(),tr.begin(),tr.end();for(let r of yn)r.obj&&(de.remove(r.obj),r.obj=null);nn||await Ux();let i=new an().setFromObject(nn),s=i.getCenter(new U);Pt.x=s.x,Pt.y=s.y,Pt.z=s.z,Pt.d=i.getSize(Xn).length()*(innerWidth<innerHeight?1.15:.75),Pt.po=1.05}else nn&&(nn.visible=!1);n==="all"&&nn&&(nn.visible=!0),n==="all"&&(dl.intensity=1.6,fl.intensity=1.5),jt.mode(n),dh(0)}async function Ux(){let n=await(await fetch("data/overview.bin")).arrayBuffer(),t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let e=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e)));nn=new De,Dx=[],i.forEach((s,r)=>{let o=new Re;o.setAttribute("position",new Ee(new Int16Array(n,4+e+s.v[0],s.v[1]),3)),o.setIndex(new Ee(new Uint32Array(n,4+e+s.i[0],s.i[1]),1)),o.computeBoundingSphere();let c=new ce(o,new Ln({color:new It().setHSL(r*.137%1,.38,.58),flatShading:!0,side:He}));c.userData.key=s.k,c.userData.c=s.c,nn.add(c)}),de.add(nn)}var Jr=new zr;function ld(n,t){Jr.setFromCamera(new Ft(n/innerWidth*2-1,1-t/innerHeight*2),Oe);let e=Jr.ray.origin,i=Jr.ray.direction;if(Zt==="all"){let r=Jr.intersectObjects(nn.children)[0];if(r){let o=r.object.userData.key;jt.pickLevel(Ke.find(c=>c.k===o),()=>{Zt="god",o===J.key?Ui("god"):as(o)})}return}let s=null;for(let r of J.pieces)for(let o=0,c=1;o<3e3;o+=2){let h=e.x+i.x*o,u=e.y+i.y*o,f=e.z+i.z*o,p=J.at(r,h,f);if(p){if(u<=p.h+.2&&c>0){(!s||o<s.t)&&(s={t:o,x:h,y:p.h,z:f,room:p.room,p:r});break}c=u-p.h}if(u<-3500)break}if(!s)return jt.card(null);if(gt.pick=s,s.room>=0){let r=J.rooms[s.room];jt.card(r,oh[r.id]||od(s.room),Vt.gm?nr[r.id]:null,!1,!0)}else jt.card({id:"",t:"Passage"},"",null,!1,!0)}gt.walkHere=()=>{let n=gt.pick;if(n){let t=J.settle(n.x,n.y,n.z,14);t&&(Qr(t),Ui("walk"))}};gt.goRoom=async(n,t)=>{let e=()=>{let i=J.rooms.find(r=>r.id===t);if(!i)return;let s=J.settle(i.cx??i.x,i.y,i.cz??i.z,25);s&&Qr(s),Fn=-2,Zt!=="walk"&&(Zt="god",Ui("god"),Pt.d=150)};if(J.key!==n){let i=Ke.find(s=>s.k===n).r.find(s=>s[0]===t);await as(n,i&&[i[2],i[3],i[4]])}e()};var Nx=at("labels"),cl=[];function Fx(){let n=[];if(Zt==="god"&&J){for(let r of J.rooms)n.push([r.cx??r.x,r.y+9,r.cz??r.z,r.id.replace(/^.*-/,""),"r",r.t]);if(gt.showMobs!==!1){for(let r of J.J.npcs)r[6]&&n.push([r[0],r[1]+9*r[5],r[2],r[6],"n"]);for(let r of sr.groups)n.push([r.x,r.y+11,r.z,r.name,"w"])}}else if(Zt==="all"&&nn)for(let r of nn.children)n.push([...r.userData.c,hh(Ke.find(o=>o.k===r.userData.key)),"l"]);let t=0,e=[],i=innerWidth,s=innerHeight;for(let r of["l","w","r","n"])for(let o of n){if(o[4]!==r||t>=(Li?70:130)||(Xn.set(o[0],o[1],o[2]),Zt==="god"&&Xn.distanceTo(Oe.position)>(r==="n"?230:900))||(Xn.project(Oe),Xn.z>1||Math.abs(Xn.x)>1||Math.abs(Xn.y)>1))continue;let c=(Xn.x+1)/2*i,h=(1-Xn.y)/2*s,u=r==="r"&&Pt.d<190,f=u&&o[5]?`${o[3]} ${o[5]}`:o[3],p=Math.min(190,f.length*(r==="l"?7.6:6.6))/2+3;if(h<96||e.some(l=>Math.abs(l[0]-c)<l[2]+p&&Math.abs(l[1]-h)<15))continue;e.push([c,h,p]);let a=cl[t];a||(a=document.createElement("span"),Nx.append(a),cl.push(a)),t++,a._t!==f&&(a.textContent=a._t=f),a.className=o[4],a.style.transform=`translate(${c.toFixed(1)}px,${h.toFixed(1)}px) translate(-50%,-50%)`,a.hidden=!1}for(let r=t;r<cl.length;r++)cl[r].hidden=!0}var hi=0,jc=0,cd=()=>innerWidth<innerHeight?82:72;function dh(n,t){if(!J)return;ui.info.reset(),hi+=n;let e=innerWidth,i=innerHeight;if((hn._w!==e||hn._h!==i)&&(hn._w=e,hn._h=i,ui.setSize(e,i,!1),Oe.aspect=e/i,Zt==="walk"&&(Oe.fov=cd(Oe.aspect)),Oe.updateProjectionMatrix()),sr.step(n,N.x,N.z),Zt==="walk"){Math.hypot(N.x-qn[0],N.z-qn[1])>14&&(qn=[N.x,N.z],Hf(N.x,N.z,kf()),ch=Mx(J.J.props,40).filter(r=>jr[r.t])),Sx(n),dx(N.x,N.z,n?1:99),Vf(n,N.x,N.z,150),Gf(hi,N.x,N.z,kf()*.8),hx(n||1,hi);let s=gt.moving?Math.sin(hi*8.4)*.045:0;Oe.position.set(N.x,N.eye+s-N.dip,N.z),Oe.rotation.set(N.pitch,N.yaw,0),js.position.set(N.x+Math.cos(N.yaw)*1.1*Kc.side-Math.sin(N.yaw)*.6,N.eye-.2,N.z-Math.sin(N.yaw)*1.1*Kc.side-Math.cos(N.yaw)*.6),js.intensity=62*Vt.bright*(.96+.04*Math.sin(hi*11)*Math.sin(hi*4.1)),fl.intensity=(J.J.sky?2.1:.8+.7*(.0115-Pi.d)/.0068)*Vt.bright,J.J.sky&&(js.intensity=0),xf(J,N.p),ux(n||1),Je.uTime.value=hi,Je.uBake.value=1.15*Vt.bright,Je.uAo.value=1,Je.uLamp.value.copy(js.position),Je.uLampK.value=J.J.sky?0:1.4*Vt.bright,jc+=n,(jc>.2||!n)&&(jc=0,gx(),Ax(),Ex(),ad(at("mini"),!1))}else Je.uBake.value=Je.uAo.value=Je.uLampK.value=0,Ox(),Zt==="god"&&((qn[0]===1e9||Math.hypot(Pt.x-qn[0],Pt.z-qn[1])>60)&&(qn=[Pt.x,Pt.z],Hf(Pt.x,Pt.z,Li?260:500)),Gf(hi,Pt.x,Pt.z,Li?260:500),Vf(n,Pt.x,Pt.z,Li?200:400));t||(ui.render(de,Oe),Zt==="walk"&&!J.J.sky&&Kc.draw(ui,Oe.aspect,n,hi,N,gt.moving,Vt.bright),Zt!=="walk"&&Fx())}function Ox(){Pt.po=Math.min(1.5,Math.max(.08,Pt.po)),Pt.d=Math.min(8e3,Math.max(25,Pt.d));let n=Math.sin(Pt.po);Oe.position.set(Pt.x+Math.sin(Pt.az)*n*Pt.d,Pt.y+Math.cos(Pt.po)*Pt.d,Pt.z+Math.cos(Pt.az)*n*Pt.d),Oe.lookAt(Pt.x,Pt.y,Pt.z)}gt.render=dh;gt.openLevel=as;gt.setMode=Ui;gt.drawMap=ad;gt.loadGM=ah;gt.setGM=async n=>{Vt.gm=n,ir(),document.body.dataset.role=n?"gm":"player";for(let t of yn)t.obj&&(de.remove(t.obj),t.obj=null);!n&&Zt!=="walk"&&Ui("walk"),n&&await ah(),Fn>=0&&Zt==="walk"&&fh(Fn)};gt.travel=async(n,t)=>{n!==J.key?await as(n,t):ml(t),Zt!=="walk"&&(Zt="god",Ui("god"))};gt.enter=()=>{Fn>=0&&Zt==="walk"&&fh(Fn)};gt.save=ir;gt.jump=ml;gt.tap=ld;gt.can=nh;gt.scene=de;gt.renderer=ui;gt.THREE={Scene:Si,PerspectiveCamera:Le,Color:It,Vector3:U,Mesh:ce,BoxGeometry:Pn,MeshLambertMaterial:Ln,HemisphereLight:Ai,DirectionalLight:Bs,WebGLRenderTarget:Sn};gt.being=qc;gt.prop=Yc;gt.things=_l;gt.cam=Oe;gt.ray=Jr;gt.counts=()=>({info:ui.info.render,doors:yn.length});var Yf=0;gt.run=!0;function hd(n){let t=Math.min(.05,(n-Yf)/1e3||0);Yf=n,gt.run&&!Kr&&!document.hidden&&dh(t),requestAnimationFrame(hd)}setInterval(()=>{gt.dirty&&(gt.dirty=!1,Vt.pos=[N.x,N.y,N.z],ir())},4e3);addEventListener("pagehide",()=>{Vt.pos=[N.x,N.y,N.z],ir()});var os=new Map,rh=at("stick"),ud=at("nub"),ph=0,rs=null,Bx=(n,t)=>{let e=Pt.d*.0011,i=Math.cos(Pt.az),s=Math.sin(Pt.az);Pt.x-=(n*i+t*s)*e,Pt.z-=(-n*s+t*i)*e};hn.addEventListener("pointerdown",n=>{hn.setPointerCapture?.(n.pointerId);let t={x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,b:n.button,move:Zt==="walk"&&n.pointerType==="touch"&&n.clientX<innerWidth*.45,type:n.pointerType};t.move&&[...os.values()].some(e=>e.move)&&(t.move=!1),os.set(n.pointerId,t),ph=os.size>1?99:0,rs=null,t.move&&(rh.hidden=!1,rh.style.transform=`translate(${n.clientX}px,${n.clientY}px)`,ud.style.transform=""),jt.closeMenus(),Zt==="walk"&&n.pointerType==="mouse"&&gt.lock!==!1&&hn.requestPointerLock?.()?.catch?.(()=>{gt.lock=!1})});hn.addEventListener("pointermove",n=>{if(document.pointerLockElement===hn){N.yaw-=n.movementX*.0024,N.pitch=Math.max(-1.4,Math.min(1.4,N.pitch-n.movementY*.0024));return}let t=os.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,ph+=Math.abs(e)+Math.abs(i),Zt==="walk"){if(t.move){let r=t.x-t.sx,o=t.y-t.sy,c=Math.hypot(r,o),h=52;c>h&&(r*=h/c,o*=h/c),ud.style.transform=`translate(${r}px,${o}px)`;let u=c<7?0:1;Ce.s=r/h*u,Ce.f=-o/h*u,Ce.touch=!0}else{let r=t.type==="touch"?.0062:.004;N.yaw+=e*r,N.pitch=Math.max(-1.4,Math.min(1.4,N.pitch+i*r))}return}let s=[...os.values()];if(s.length===2){let[r,o]=s,c=Math.hypot(r.x-o.x,r.y-o.y),h=Math.atan2(r.y-o.y,r.x-o.x),u=(r.y+o.y)/2;if(rs){Pt.d*=rs.d/Math.max(20,c);let f=h-rs.an;f=Math.atan2(Math.sin(f),Math.cos(f)),Pt.az+=f,Pt.po-=(u-rs.my)*.005}rs={d:c,an:h,my:u}}else t.b===2||n.shiftKey?(Pt.az-=e*.006,Pt.po-=i*.005):Bx(e,i)});var fd=n=>{let t=os.get(n.pointerId);os.delete(n.pointerId),rs=null,t&&(t.move&&(rh.hidden=!0,Ce.f=Ce.s=0),ph<9&&Zt!=="walk"&&n.type==="pointerup"&&ld(n.clientX,n.clientY))};hn.addEventListener("pointerup",fd);hn.addEventListener("pointercancel",fd);hn.addEventListener("contextmenu",n=>n.preventDefault());hn.addEventListener("wheel",n=>{n.preventDefault(),Zt!=="walk"&&(Pt.d*=Math.exp(n.deltaY*.0012))},{passive:!1});var gl={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"q",ArrowRight:"e",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q"};addEventListener("keydown",n=>{n.target.matches?.("input,select,textarea")||(gl[n.code]&&(Ce.keys.add(gl[n.code]),Zt==="walk"&&n.preventDefault()),Ce.run=n.shiftKey,n.code==="Space"&&Zt==="walk"&&n.target===document.body&&(n.preventDefault(),gt.leap()),!n.repeat&&(/^Digit[1-4]$/.test(n.code)&&gt.act(+n.code[5]-1),(n.code==="KeyE"||n.code==="Enter"&&n.target===document.body)&&gt.act(),n.code==="KeyG"&&Ui(Zt==="walk"?"god":"walk"),n.code==="KeyM"&&jt.map(),n.code==="Escape"&&jt.closeMenus()))});addEventListener("keyup",n=>{gl[n.code]&&Ce.keys.delete(gl[n.code]),Ce.run=n.shiftKey});addEventListener("blur",()=>Ce.keys.clear());(async()=>{try{Ke=gt.index=await(await fetch("data/index.json")).json()}catch{jt.fail("The dungeon data did not load. If you opened this file directly, serve the folder from a web server instead.");return}document.body.dataset.role=Vt.gm?"gm":"player",jt.init(gt);let n=decodeURIComponent(location.hash.slice(1)),t=n&&Ke.flatMap(e=>e.r.map(i=>[e.k,i])).find(([,e])=>e[0]===n);t?await as(t[0],[t[1][2],t[1][3],t[1][4]]):await as(Ke.some(e=>e.k===Vt.level)?Vt.level:"AV",Vt.pos),gt.ready=!0,requestAnimationFrame(hd)})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
