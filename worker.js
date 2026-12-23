var Vn=0,Wn=1,kn=2,qn=3,Xn=4,Jn=5,Kn=6,Yn=7;var Zn=300;var Pn=1e3,ga=1001,Nn=1002;var Li=1006;var Oi=1008;var Bi=1009;var ji=1015;var Hi=1023;var ya=2300,Wa=2301,Ga=2302,zn=2400,Dn=2401,Fn=2402;var Qn="",nt="srgb",Un="srgb-linear",Ln="linear",Va="srgb";var On=35044;var xa=2e3,Bn=2001;var ea=class{addEventListener(t,a){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(a)===-1&&s[t].push(a)}hasEventListener(t,a){let s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(a)!==-1}removeEventListener(t,a){let s=this._listeners;if(s===void 0)return;let n=s[t];if(n!==void 0){let i=n.indexOf(a);i!==-1&&n.splice(i,1)}}dispatchEvent(t){let a=this._listeners;if(a===void 0)return;let s=a[t.type];if(s!==void 0){t.target=this;let n=s.slice(0);for(let i=0,l=n.length;i<l;i++)n[i].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,As=180/Math.PI;function cn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ie[e&255]+Ie[e>>8&255]+Ie[e>>16&255]+Ie[e>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[a&63|128]+Ie[a>>8&255]+"-"+Ie[a>>16&255]+Ie[a>>24&255]+Ie[s&255]+Ie[s>>8&255]+Ie[s>>16&255]+Ie[s>>24&255]).toLowerCase()}function be(e,t,a){return Math.max(t,Math.min(a,e))}function Ts(e,t){return(e%t+t)%t}function Mn(e,t,a){return(1-a)*e+a*t}function fa(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function je(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var _e=class e{constructor(t=0,a=0){e.prototype.isVector2=!0,this.x=t,this.y=a}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,a){return this.x=t,this.y=a,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let a=this.x,s=this.y,n=t.elements;return this.x=n[0]*a+n[3]*s+n[6],this.y=n[1]*a+n[4]*s+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,a){return this.x=be(this.x,t.x,a.x),this.y=be(this.y,t.y,a.y),this}clampScalar(t,a){return this.x=be(this.x,t,a),this.y=be(this.y,t,a),this}clampLength(t,a){let s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let a=Math.sqrt(this.lengthSq()*t.lengthSq());if(a===0)return Math.PI/2;let s=this.dot(t)/a;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let a=this.x-t.x,s=this.y-t.y;return a*a+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this}lerpVectors(t,a,s){return this.x=t.x+(a.x-t.x)*s,this.y=t.y+(a.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this}rotateAround(t,a){let s=Math.cos(a),n=Math.sin(a),i=this.x-t.x,l=this.y-t.y;return this.x=i*s-l*n+t.x,this.y=i*n+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class{constructor(t=0,a=0,s=0,n=1){this.isQuaternion=!0,this._x=t,this._y=a,this._z=s,this._w=n}static slerpFlat(t,a,s,n,i,l,h){let d=s[n+0],f=s[n+1],p=s[n+2],o=s[n+3],c=i[l+0],r=i[l+1],m=i[l+2],b=i[l+3];if(h===0){t[a+0]=d,t[a+1]=f,t[a+2]=p,t[a+3]=o;return}if(h===1){t[a+0]=c,t[a+1]=r,t[a+2]=m,t[a+3]=b;return}if(o!==b||d!==c||f!==r||p!==m){let u=1-h,g=d*c+f*r+p*m+o*b,x=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let M=Math.sqrt(y),_=Math.atan2(M,g*x);u=Math.sin(u*_)/M,h=Math.sin(h*_)/M}let v=h*x;if(d=d*u+c*v,f=f*u+r*v,p=p*u+m*v,o=o*u+b*v,u===1-h){let M=1/Math.sqrt(d*d+f*f+p*p+o*o);d*=M,f*=M,p*=M,o*=M}}t[a]=d,t[a+1]=f,t[a+2]=p,t[a+3]=o}static multiplyQuaternionsFlat(t,a,s,n,i,l){let h=s[n],d=s[n+1],f=s[n+2],p=s[n+3],o=i[l],c=i[l+1],r=i[l+2],m=i[l+3];return t[a]=h*m+p*o+d*r-f*c,t[a+1]=d*m+p*c+f*o-h*r,t[a+2]=f*m+p*r+h*c-d*o,t[a+3]=p*m-h*o-d*c-f*r,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,a,s,n){return this._x=t,this._y=a,this._z=s,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,a=!0){let s=t._x,n=t._y,i=t._z,l=t._order,h=Math.cos,d=Math.sin,f=h(s/2),p=h(n/2),o=h(i/2),c=d(s/2),r=d(n/2),m=d(i/2);switch(l){case"XYZ":this._x=c*p*o+f*r*m,this._y=f*r*o-c*p*m,this._z=f*p*m+c*r*o,this._w=f*p*o-c*r*m;break;case"YXZ":this._x=c*p*o+f*r*m,this._y=f*r*o-c*p*m,this._z=f*p*m-c*r*o,this._w=f*p*o+c*r*m;break;case"ZXY":this._x=c*p*o-f*r*m,this._y=f*r*o+c*p*m,this._z=f*p*m+c*r*o,this._w=f*p*o-c*r*m;break;case"ZYX":this._x=c*p*o-f*r*m,this._y=f*r*o+c*p*m,this._z=f*p*m-c*r*o,this._w=f*p*o+c*r*m;break;case"YZX":this._x=c*p*o+f*r*m,this._y=f*r*o+c*p*m,this._z=f*p*m-c*r*o,this._w=f*p*o-c*r*m;break;case"XZY":this._x=c*p*o-f*r*m,this._y=f*r*o-c*p*m,this._z=f*p*m+c*r*o,this._w=f*p*o+c*r*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,a){let s=a/2,n=Math.sin(s);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let a=t.elements,s=a[0],n=a[4],i=a[8],l=a[1],h=a[5],d=a[9],f=a[2],p=a[6],o=a[10],c=s+h+o;if(c>0){let r=.5/Math.sqrt(c+1);this._w=.25/r,this._x=(p-d)*r,this._y=(i-f)*r,this._z=(l-n)*r}else if(s>h&&s>o){let r=2*Math.sqrt(1+s-h-o);this._w=(p-d)/r,this._x=.25*r,this._y=(n+l)/r,this._z=(i+f)/r}else if(h>o){let r=2*Math.sqrt(1+h-s-o);this._w=(i-f)/r,this._x=(n+l)/r,this._y=.25*r,this._z=(d+p)/r}else{let r=2*Math.sqrt(1+o-s-h);this._w=(l-n)/r,this._x=(i+f)/r,this._y=(d+p)/r,this._z=.25*r}return this._onChangeCallback(),this}setFromUnitVectors(t,a){let s=t.dot(a)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*a.z-t.z*a.y,this._y=t.z*a.x-t.x*a.z,this._z=t.x*a.y-t.y*a.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,a){let s=this.angleTo(t);if(s===0)return this;let n=Math.min(1,a/s);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,a){let s=t._x,n=t._y,i=t._z,l=t._w,h=a._x,d=a._y,f=a._z,p=a._w;return this._x=s*p+l*h+n*f-i*d,this._y=n*p+l*d+i*h-s*f,this._z=i*p+l*f+s*d-n*h,this._w=l*p-s*h-n*d-i*f,this._onChangeCallback(),this}slerp(t,a){if(a===0)return this;if(a===1)return this.copy(t);let s=this._x,n=this._y,i=this._z,l=this._w,h=l*t._w+s*t._x+n*t._y+i*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=l,this._x=s,this._y=n,this._z=i,this;let d=1-h*h;if(d<=Number.EPSILON){let r=1-a;return this._w=r*l+a*this._w,this._x=r*s+a*this._x,this._y=r*n+a*this._y,this._z=r*i+a*this._z,this.normalize(),this}let f=Math.sqrt(d),p=Math.atan2(f,h),o=Math.sin((1-a)*p)/f,c=Math.sin(a*p)/f;return this._w=l*o+this._w*c,this._x=s*o+this._x*c,this._y=n*o+this._y*c,this._z=i*o+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,a,s){return this.copy(t).slerp(a,s)}random(){let t=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),n=Math.sqrt(1-s),i=Math.sqrt(s);return this.set(n*Math.sin(t),n*Math.cos(t),i*Math.sin(a),i*Math.cos(a))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,a=0){return this._x=t[a],this._y=t[a+1],this._z=t[a+2],this._w=t[a+3],this._onChangeCallback(),this}toArray(t=[],a=0){return t[a]=this._x,t[a+1]=this._y,t[a+2]=this._z,t[a+3]=this._w,t}fromBufferAttribute(t,a){return this._x=t.getX(a),this._y=t.getY(a),this._z=t.getZ(a),this._w=t.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{constructor(t=0,a=0,s=0){e.prototype.isVector3=!0,this.x=t,this.y=a,this.z=s}set(t,a,s){return s===void 0&&(s=this.z),this.x=t,this.y=a,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this.z=t.z+a.z,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this.z+=t.z*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this.z=t.z-a.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,a){return this.x=t.x*a.x,this.y=t.y*a.y,this.z=t.z*a.z,this}applyEuler(t){return this.applyQuaternion(Ai.setFromEuler(t))}applyAxisAngle(t,a){return this.applyQuaternion(Ai.setFromAxisAngle(t,a))}applyMatrix3(t){let a=this.x,s=this.y,n=this.z,i=t.elements;return this.x=i[0]*a+i[3]*s+i[6]*n,this.y=i[1]*a+i[4]*s+i[7]*n,this.z=i[2]*a+i[5]*s+i[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let a=this.x,s=this.y,n=this.z,i=t.elements,l=1/(i[3]*a+i[7]*s+i[11]*n+i[15]);return this.x=(i[0]*a+i[4]*s+i[8]*n+i[12])*l,this.y=(i[1]*a+i[5]*s+i[9]*n+i[13])*l,this.z=(i[2]*a+i[6]*s+i[10]*n+i[14])*l,this}applyQuaternion(t){let a=this.x,s=this.y,n=this.z,i=t.x,l=t.y,h=t.z,d=t.w,f=2*(l*n-h*s),p=2*(h*a-i*n),o=2*(i*s-l*a);return this.x=a+d*f+l*o-h*p,this.y=s+d*p+h*f-i*o,this.z=n+d*o+i*p-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let a=this.x,s=this.y,n=this.z,i=t.elements;return this.x=i[0]*a+i[4]*s+i[8]*n,this.y=i[1]*a+i[5]*s+i[9]*n,this.z=i[2]*a+i[6]*s+i[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,a){return this.x=be(this.x,t.x,a.x),this.y=be(this.y,t.y,a.y),this.z=be(this.z,t.z,a.z),this}clampScalar(t,a){return this.x=be(this.x,t,a),this.y=be(this.y,t,a),this.z=be(this.z,t,a),this}clampLength(t,a){let s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this.z+=(t.z-this.z)*a,this}lerpVectors(t,a,s){return this.x=t.x+(a.x-t.x)*s,this.y=t.y+(a.y-t.y)*s,this.z=t.z+(a.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,a){let s=t.x,n=t.y,i=t.z,l=a.x,h=a.y,d=a.z;return this.x=n*d-i*h,this.y=i*l-s*d,this.z=s*h-n*l,this}projectOnVector(t){let a=t.lengthSq();if(a===0)return this.set(0,0,0);let s=t.dot(this)/a;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return _n.copy(this).projectOnVector(t),this.sub(_n)}reflect(t){return this.sub(_n.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let a=Math.sqrt(this.lengthSq()*t.lengthSq());if(a===0)return Math.PI/2;let s=this.dot(t)/a;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let a=this.x-t.x,s=this.y-t.y,n=this.z-t.z;return a*a+s*s+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,a,s){let n=Math.sin(a)*t;return this.x=n*Math.sin(s),this.y=Math.cos(a)*t,this.z=n*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,a,s){return this.x=t*Math.sin(a),this.y=s,this.z=t*Math.cos(a),this}setFromMatrixPosition(t){let a=t.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(t){let a=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=a,this.y=s,this.z=n,this}setFromMatrixColumn(t,a){return this.fromArray(t.elements,a*4)}setFromMatrix3Column(t,a){return this.fromArray(t.elements,a*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this.z=t[a+2],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t[a+2]=this.z,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this.z=t.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(t),this.y=a,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new U,Ai=new it,Y=class e{constructor(t,a,s,n,i,l,h,d,f){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,a,s,n,i,l,h,d,f)}set(t,a,s,n,i,l,h,d,f){let p=this.elements;return p[0]=t,p[1]=n,p[2]=h,p[3]=a,p[4]=i,p[5]=d,p[6]=s,p[7]=l,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let a=this.elements,s=t.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(t,a,s){return t.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let a=t.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,a){let s=t.elements,n=a.elements,i=this.elements,l=s[0],h=s[3],d=s[6],f=s[1],p=s[4],o=s[7],c=s[2],r=s[5],m=s[8],b=n[0],u=n[3],g=n[6],x=n[1],y=n[4],v=n[7],M=n[2],_=n[5],w=n[8];return i[0]=l*b+h*x+d*M,i[3]=l*u+h*y+d*_,i[6]=l*g+h*v+d*w,i[1]=f*b+p*x+o*M,i[4]=f*u+p*y+o*_,i[7]=f*g+p*v+o*w,i[2]=c*b+r*x+m*M,i[5]=c*u+r*y+m*_,i[8]=c*g+r*v+m*w,this}multiplyScalar(t){let a=this.elements;return a[0]*=t,a[3]*=t,a[6]*=t,a[1]*=t,a[4]*=t,a[7]*=t,a[2]*=t,a[5]*=t,a[8]*=t,this}determinant(){let t=this.elements,a=t[0],s=t[1],n=t[2],i=t[3],l=t[4],h=t[5],d=t[6],f=t[7],p=t[8];return a*l*p-a*h*f-s*i*p+s*h*d+n*i*f-n*l*d}invert(){let t=this.elements,a=t[0],s=t[1],n=t[2],i=t[3],l=t[4],h=t[5],d=t[6],f=t[7],p=t[8],o=p*l-h*f,c=h*d-p*i,r=f*i-l*d,m=a*o+s*c+n*r;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return t[0]=o*b,t[1]=(n*f-p*s)*b,t[2]=(h*s-n*l)*b,t[3]=c*b,t[4]=(p*a-n*d)*b,t[5]=(n*i-h*a)*b,t[6]=r*b,t[7]=(s*d-f*a)*b,t[8]=(l*a-s*i)*b,this}transpose(){let t,a=this.elements;return t=a[1],a[1]=a[3],a[3]=t,t=a[2],a[2]=a[6],a[6]=t,t=a[5],a[5]=a[7],a[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let a=this.elements;return t[0]=a[0],t[1]=a[3],t[2]=a[6],t[3]=a[1],t[4]=a[4],t[5]=a[7],t[6]=a[2],t[7]=a[5],t[8]=a[8],this}setUvTransform(t,a,s,n,i,l,h){let d=Math.cos(i),f=Math.sin(i);return this.set(s*d,s*f,-s*(d*l+f*h)+l+t,-n*f,n*d,-n*(-f*l+d*h)+h+a,0,0,1),this}scale(t,a){return this.premultiply(wn.makeScale(t,a)),this}rotate(t){return this.premultiply(wn.makeRotation(-t)),this}translate(t,a){return this.premultiply(wn.makeTranslation(t,a)),this}makeTranslation(t,a){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,a,0,0,1),this}makeRotation(t){let a=Math.cos(t),s=Math.sin(t);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(t,a){return this.set(t,0,0,0,a,0,0,0,1),this}equals(t){let a=this.elements,s=t.elements;for(let n=0;n<9;n++)if(a[n]!==s[n])return!1;return!0}fromArray(t,a=0){for(let s=0;s<9;s++)this.elements[s]=t[s+a];return this}toArray(t=[],a=0){let s=this.elements;return t[a]=s[0],t[a+1]=s[1],t[a+2]=s[2],t[a+3]=s[3],t[a+4]=s[4],t[a+5]=s[5],t[a+6]=s[6],t[a+7]=s[7],t[a+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wn=new Y;function Gi(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function jn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var Ti={};function Hn(e){e in Ti||(Ti[e]=!0,console.warn(e))}var Ri=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ii=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rs(){let e={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(n,i,l){return this.enabled===!1||i===l||!i||!l||(this.spaces[i].transfer===Va&&(n.r=_t(n.r),n.g=_t(n.g),n.b=_t(n.b)),this.spaces[i].primaries!==this.spaces[l].primaries&&(n.applyMatrix3(this.spaces[i].toXYZ),n.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Va&&(n.r=$t(n.r),n.g=$t(n.g),n.b=$t(n.b))),n},workingToColorSpace:function(n,i){return this.convert(n,this.workingColorSpace,i)},colorSpaceToWorking:function(n,i){return this.convert(n,i,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Qn?Ln:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,i=this.workingColorSpace){return n.fromArray(this.spaces[i].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,i,l){return n.copy(this.spaces[i].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,i){return Hn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,i)},toWorkingColorSpace:function(n,i){return Hn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,i)}},t=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return e.define({[Un]:{primaries:t,whitePoint:s,transfer:Ln,toXYZ:Ri,fromXYZ:Ii,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:nt},outputColorSpaceConfig:{drawingBufferColorSpace:nt}},[nt]:{primaries:t,whitePoint:s,transfer:Va,toXYZ:Ri,fromXYZ:Ii,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:nt}}}),e}var at=Rs();function _t(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function $t(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var kt,ka=class{static getDataURL(t,a="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{kt===void 0&&(kt=jn("canvas")),kt.width=t.width,kt.height=t.height;let n=kt.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),s=kt}return s.toDataURL(a)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let a=jn("canvas");a.width=t.width,a.height=t.height;let s=a.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let n=s.getImageData(0,0,t.width,t.height),i=n.data;for(let l=0;l<i.length;l++)i[l]=_t(i[l]/255)*255;return s.putImageData(n,0,0),a}else if(t.data){let a=t.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(_t(a[s]/255)*255):a[s]=_t(a[s]);return{data:a,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Is=0,qa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Is++}),this.uuid=cn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?t.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?t.set(a.displayHeight,a.displayWidth,0):a!==null?t.set(a.width,a.height,a.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let a=t===void 0||typeof t=="string";if(!a&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},n=this.data;if(n!==null){let i;if(Array.isArray(n)){i=[];for(let l=0,h=n.length;l<h;l++)n[l].isDataTexture?i.push(Sn(n[l].image)):i.push(Sn(n[l]))}else i=Sn(n);s.url=i}return a||(t.images[this.uuid]=s),s}};function Sn(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ka.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cs=0,En=new U,ta=class e extends ea{constructor(t=e.DEFAULT_IMAGE,a=e.DEFAULT_MAPPING,s=ga,n=ga,i=Li,l=Oi,h=Hi,d=Bi,f=e.DEFAULT_ANISOTROPY,p=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cs++}),this.uuid=cn(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=n,this.magFilter=i,this.minFilter=l,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=d,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,a){this.updateRanges.push({start:t,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let a in t){let s=t[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let n=this[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}n&&s&&n.isVector2&&s.isVector2||n&&s&&n.isVector3&&s.isVector3||n&&s&&n.isMatrix3&&s.isMatrix3?n.copy(s):this[a]=s}}toJSON(t){let a=t===void 0||typeof t=="string";if(!a&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zn)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pn:t.x=t.x-Math.floor(t.x);break;case ga:t.x=t.x<0?0:1;break;case Nn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pn:t.y=t.y-Math.floor(t.y);break;case ga:t.y=t.y<0?0:1;break;case Nn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ta.DEFAULT_IMAGE=null;ta.DEFAULT_MAPPING=Zn;ta.DEFAULT_ANISOTROPY=1;var It=class{constructor(t=new U(1/0,1/0,1/0),a=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=a}set(t,a){return this.min.copy(t),this.max.copy(a),this}setFromArray(t){this.makeEmpty();for(let a=0,s=t.length;a<s;a+=3)this.expandByPoint(lt.fromArray(t,a));return this}setFromBufferAttribute(t){this.makeEmpty();for(let a=0,s=t.count;a<s;a++)this.expandByPoint(lt.fromBufferAttribute(t,a));return this}setFromPoints(t){this.makeEmpty();for(let a=0,s=t.length;a<s;a++)this.expandByPoint(t[a]);return this}setFromCenterAndSize(t,a){let s=lt.copy(a).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,a=!1){return this.makeEmpty(),this.expandByObject(t,a)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,a=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let i=s.getAttribute("position");if(a===!0&&i!==void 0&&t.isInstancedMesh!==!0)for(let l=0,h=i.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,lt):lt.fromBufferAttribute(i,l),lt.applyMatrix4(t.matrixWorld),this.expandByPoint(lt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Da.copy(s.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let n=t.children;for(let i=0,l=n.length;i<l;i++)this.expandByObject(n[i],a);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,a){return a.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,lt),lt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let a,s;return t.normal.x>0?(a=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(a=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(a+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(a+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(a+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(a+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),a<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ba),Fa.subVectors(this.max,ba),qt.subVectors(t.a,ba),Xt.subVectors(t.b,ba),Jt.subVectors(t.c,ba),Et.subVectors(Xt,qt),At.subVectors(Jt,Xt),Ut.subVectors(qt,Jt);let a=[0,-Et.z,Et.y,0,-At.z,At.y,0,-Ut.z,Ut.y,Et.z,0,-Et.x,At.z,0,-At.x,Ut.z,0,-Ut.x,-Et.y,Et.x,0,-At.y,At.x,0,-Ut.y,Ut.x,0];return!An(a,qt,Xt,Jt,Fa)||(a=[1,0,0,0,1,0,0,0,1],!An(a,qt,Xt,Jt,Fa))?!1:(Ua.crossVectors(Et,At),a=[Ua.x,Ua.y,Ua.z],An(a,qt,Xt,Jt,Fa))}clampPoint(t,a){return a.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,lt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(lt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vt=[new U,new U,new U,new U,new U,new U,new U,new U],lt=new U,Da=new It,qt=new U,Xt=new U,Jt=new U,Et=new U,At=new U,Ut=new U,ba=new U,Fa=new U,Ua=new U,Lt=new U;function An(e,t,a,s,n){for(let i=0,l=e.length-3;i<=l;i+=3){Lt.fromArray(e,i);let h=n.x*Math.abs(Lt.x)+n.y*Math.abs(Lt.y)+n.z*Math.abs(Lt.z),d=t.dot(Lt),f=a.dot(Lt),p=s.dot(Lt);if(Math.max(-Math.max(d,f,p),Math.min(d,f,p))>h)return!1}return!0}var Ps=new It,ua=new U,Tn=new U,Xa=class{constructor(t=new U,a=-1){this.isSphere=!0,this.center=t,this.radius=a}set(t,a){return this.center.copy(t),this.radius=a,this}setFromPoints(t,a){let s=this.center;a!==void 0?s.copy(a):Ps.setFromPoints(t).getCenter(s);let n=0;for(let i=0,l=t.length;i<l;i++)n=Math.max(n,s.distanceToSquared(t[i]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let a=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=a*a}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,a){let s=this.center.distanceToSquared(t);return a.copy(t),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let a=ua.lengthSq();if(a>this.radius*this.radius){let s=Math.sqrt(a),n=(s-this.radius)*.5;this.center.addScaledVector(ua,n/s),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tn.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(Tn)),this.expandByPoint(ua.copy(t.center).sub(Tn))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}};var qe=class e{constructor(t,a,s,n,i,l,h,d,f,p,o,c,r,m,b,u){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,a,s,n,i,l,h,d,f,p,o,c,r,m,b,u)}set(t,a,s,n,i,l,h,d,f,p,o,c,r,m,b,u){let g=this.elements;return g[0]=t,g[4]=a,g[8]=s,g[12]=n,g[1]=i,g[5]=l,g[9]=h,g[13]=d,g[2]=f,g[6]=p,g[10]=o,g[14]=c,g[3]=r,g[7]=m,g[11]=b,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let a=this.elements,s=t.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(t){let a=this.elements,s=t.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(t){let a=t.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(t,a,s){return t.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,a,s){return this.set(t.x,a.x,s.x,0,t.y,a.y,s.y,0,t.z,a.z,s.z,0,0,0,0,1),this}extractRotation(t){let a=this.elements,s=t.elements,n=1/Kt.setFromMatrixColumn(t,0).length(),i=1/Kt.setFromMatrixColumn(t,1).length(),l=1/Kt.setFromMatrixColumn(t,2).length();return a[0]=s[0]*n,a[1]=s[1]*n,a[2]=s[2]*n,a[3]=0,a[4]=s[4]*i,a[5]=s[5]*i,a[6]=s[6]*i,a[7]=0,a[8]=s[8]*l,a[9]=s[9]*l,a[10]=s[10]*l,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(t){let a=this.elements,s=t.x,n=t.y,i=t.z,l=Math.cos(s),h=Math.sin(s),d=Math.cos(n),f=Math.sin(n),p=Math.cos(i),o=Math.sin(i);if(t.order==="XYZ"){let c=l*p,r=l*o,m=h*p,b=h*o;a[0]=d*p,a[4]=-d*o,a[8]=f,a[1]=r+m*f,a[5]=c-b*f,a[9]=-h*d,a[2]=b-c*f,a[6]=m+r*f,a[10]=l*d}else if(t.order==="YXZ"){let c=d*p,r=d*o,m=f*p,b=f*o;a[0]=c+b*h,a[4]=m*h-r,a[8]=l*f,a[1]=l*o,a[5]=l*p,a[9]=-h,a[2]=r*h-m,a[6]=b+c*h,a[10]=l*d}else if(t.order==="ZXY"){let c=d*p,r=d*o,m=f*p,b=f*o;a[0]=c-b*h,a[4]=-l*o,a[8]=m+r*h,a[1]=r+m*h,a[5]=l*p,a[9]=b-c*h,a[2]=-l*f,a[6]=h,a[10]=l*d}else if(t.order==="ZYX"){let c=l*p,r=l*o,m=h*p,b=h*o;a[0]=d*p,a[4]=m*f-r,a[8]=c*f+b,a[1]=d*o,a[5]=b*f+c,a[9]=r*f-m,a[2]=-f,a[6]=h*d,a[10]=l*d}else if(t.order==="YZX"){let c=l*d,r=l*f,m=h*d,b=h*f;a[0]=d*p,a[4]=b-c*o,a[8]=m*o+r,a[1]=o,a[5]=l*p,a[9]=-h*p,a[2]=-f*p,a[6]=r*o+m,a[10]=c-b*o}else if(t.order==="XZY"){let c=l*d,r=l*f,m=h*d,b=h*f;a[0]=d*p,a[4]=-o,a[8]=f*p,a[1]=c*o+b,a[5]=l*p,a[9]=r*o-m,a[2]=m*o-r,a[6]=h*p,a[10]=b*o+c}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ns,t,zs)}lookAt(t,a,s){let n=this.elements;return We.subVectors(t,a),We.lengthSq()===0&&(We.z=1),We.normalize(),Tt.crossVectors(s,We),Tt.lengthSq()===0&&(Math.abs(s.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Tt.crossVectors(s,We)),Tt.normalize(),La.crossVectors(We,Tt),n[0]=Tt.x,n[4]=La.x,n[8]=We.x,n[1]=Tt.y,n[5]=La.y,n[9]=We.y,n[2]=Tt.z,n[6]=La.z,n[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,a){let s=t.elements,n=a.elements,i=this.elements,l=s[0],h=s[4],d=s[8],f=s[12],p=s[1],o=s[5],c=s[9],r=s[13],m=s[2],b=s[6],u=s[10],g=s[14],x=s[3],y=s[7],v=s[11],M=s[15],_=n[0],w=n[4],E=n[8],R=n[12],I=n[1],S=n[5],z=n[9],N=n[13],D=n[2],L=n[6],P=n[10],F=n[14],V=n[3],O=n[7],C=n[11],H=n[15];return i[0]=l*_+h*I+d*D+f*V,i[4]=l*w+h*S+d*L+f*O,i[8]=l*E+h*z+d*P+f*C,i[12]=l*R+h*N+d*F+f*H,i[1]=p*_+o*I+c*D+r*V,i[5]=p*w+o*S+c*L+r*O,i[9]=p*E+o*z+c*P+r*C,i[13]=p*R+o*N+c*F+r*H,i[2]=m*_+b*I+u*D+g*V,i[6]=m*w+b*S+u*L+g*O,i[10]=m*E+b*z+u*P+g*C,i[14]=m*R+b*N+u*F+g*H,i[3]=x*_+y*I+v*D+M*V,i[7]=x*w+y*S+v*L+M*O,i[11]=x*E+y*z+v*P+M*C,i[15]=x*R+y*N+v*F+M*H,this}multiplyScalar(t){let a=this.elements;return a[0]*=t,a[4]*=t,a[8]*=t,a[12]*=t,a[1]*=t,a[5]*=t,a[9]*=t,a[13]*=t,a[2]*=t,a[6]*=t,a[10]*=t,a[14]*=t,a[3]*=t,a[7]*=t,a[11]*=t,a[15]*=t,this}determinant(){let t=this.elements,a=t[0],s=t[4],n=t[8],i=t[12],l=t[1],h=t[5],d=t[9],f=t[13],p=t[2],o=t[6],c=t[10],r=t[14],m=t[3],b=t[7],u=t[11],g=t[15];return m*(+i*d*o-n*f*o-i*h*c+s*f*c+n*h*r-s*d*r)+b*(+a*d*r-a*f*c+i*l*c-n*l*r+n*f*p-i*d*p)+u*(+a*f*o-a*h*r-i*l*o+s*l*r+i*h*p-s*f*p)+g*(-n*h*p-a*d*o+a*h*c+n*l*o-s*l*c+s*d*p)}transpose(){let t=this.elements,a;return a=t[1],t[1]=t[4],t[4]=a,a=t[2],t[2]=t[8],t[8]=a,a=t[6],t[6]=t[9],t[9]=a,a=t[3],t[3]=t[12],t[12]=a,a=t[7],t[7]=t[13],t[13]=a,a=t[11],t[11]=t[14],t[14]=a,this}setPosition(t,a,s){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=a,n[14]=s),this}invert(){let t=this.elements,a=t[0],s=t[1],n=t[2],i=t[3],l=t[4],h=t[5],d=t[6],f=t[7],p=t[8],o=t[9],c=t[10],r=t[11],m=t[12],b=t[13],u=t[14],g=t[15],x=o*u*f-b*c*f+b*d*r-h*u*r-o*d*g+h*c*g,y=m*c*f-p*u*f-m*d*r+l*u*r+p*d*g-l*c*g,v=p*b*f-m*o*f+m*h*r-l*b*r-p*h*g+l*o*g,M=m*o*d-p*b*d-m*h*c+l*b*c+p*h*u-l*o*u,_=a*x+s*y+n*v+i*M;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/_;return t[0]=x*w,t[1]=(b*c*i-o*u*i-b*n*r+s*u*r+o*n*g-s*c*g)*w,t[2]=(h*u*i-b*d*i+b*n*f-s*u*f-h*n*g+s*d*g)*w,t[3]=(o*d*i-h*c*i-o*n*f+s*c*f+h*n*r-s*d*r)*w,t[4]=y*w,t[5]=(p*u*i-m*c*i+m*n*r-a*u*r-p*n*g+a*c*g)*w,t[6]=(m*d*i-l*u*i-m*n*f+a*u*f+l*n*g-a*d*g)*w,t[7]=(l*c*i-p*d*i+p*n*f-a*c*f-l*n*r+a*d*r)*w,t[8]=v*w,t[9]=(m*o*i-p*b*i-m*s*r+a*b*r+p*s*g-a*o*g)*w,t[10]=(l*b*i-m*h*i+m*s*f-a*b*f-l*s*g+a*h*g)*w,t[11]=(p*h*i-l*o*i-p*s*f+a*o*f+l*s*r-a*h*r)*w,t[12]=M*w,t[13]=(p*b*n-m*o*n+m*s*c-a*b*c-p*s*u+a*o*u)*w,t[14]=(m*h*n-l*b*n-m*s*d+a*b*d+l*s*u-a*h*u)*w,t[15]=(l*o*n-p*h*n+p*s*d-a*o*d-l*s*c+a*h*c)*w,this}scale(t){let a=this.elements,s=t.x,n=t.y,i=t.z;return a[0]*=s,a[4]*=n,a[8]*=i,a[1]*=s,a[5]*=n,a[9]*=i,a[2]*=s,a[6]*=n,a[10]*=i,a[3]*=s,a[7]*=n,a[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,a=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(a,s,n))}makeTranslation(t,a,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(t){let a=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(t){let a=Math.cos(t),s=Math.sin(t);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(t){let a=Math.cos(t),s=Math.sin(t);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,a){let s=Math.cos(a),n=Math.sin(a),i=1-s,l=t.x,h=t.y,d=t.z,f=i*l,p=i*h;return this.set(f*l+s,f*h-n*d,f*d+n*h,0,f*h+n*d,p*h+s,p*d-n*l,0,f*d-n*h,p*d+n*l,i*d*d+s,0,0,0,0,1),this}makeScale(t,a,s){return this.set(t,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,a,s,n,i,l){return this.set(1,s,i,0,t,1,l,0,a,n,1,0,0,0,0,1),this}compose(t,a,s){let n=this.elements,i=a._x,l=a._y,h=a._z,d=a._w,f=i+i,p=l+l,o=h+h,c=i*f,r=i*p,m=i*o,b=l*p,u=l*o,g=h*o,x=d*f,y=d*p,v=d*o,M=s.x,_=s.y,w=s.z;return n[0]=(1-(b+g))*M,n[1]=(r+v)*M,n[2]=(m-y)*M,n[3]=0,n[4]=(r-v)*_,n[5]=(1-(c+g))*_,n[6]=(u+x)*_,n[7]=0,n[8]=(m+y)*w,n[9]=(u-x)*w,n[10]=(1-(c+b))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,a,s){let n=this.elements,i=Kt.set(n[0],n[1],n[2]).length(),l=Kt.set(n[4],n[5],n[6]).length(),h=Kt.set(n[8],n[9],n[10]).length();this.determinant()<0&&(i=-i),t.x=n[12],t.y=n[13],t.z=n[14],ht.copy(this);let f=1/i,p=1/l,o=1/h;return ht.elements[0]*=f,ht.elements[1]*=f,ht.elements[2]*=f,ht.elements[4]*=p,ht.elements[5]*=p,ht.elements[6]*=p,ht.elements[8]*=o,ht.elements[9]*=o,ht.elements[10]*=o,a.setFromRotationMatrix(ht),s.x=i,s.y=l,s.z=h,this}makePerspective(t,a,s,n,i,l,h=xa,d=!1){let f=this.elements,p=2*i/(a-t),o=2*i/(s-n),c=(a+t)/(a-t),r=(s+n)/(s-n),m,b;if(d)m=i/(l-i),b=l*i/(l-i);else if(h===xa)m=-(l+i)/(l-i),b=-2*l*i/(l-i);else if(h===Bn)m=-l/(l-i),b=-l*i/(l-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=c,f[12]=0,f[1]=0,f[5]=o,f[9]=r,f[13]=0,f[2]=0,f[6]=0,f[10]=m,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,a,s,n,i,l,h=xa,d=!1){let f=this.elements,p=2/(a-t),o=2/(s-n),c=-(a+t)/(a-t),r=-(s+n)/(s-n),m,b;if(d)m=1/(l-i),b=l/(l-i);else if(h===xa)m=-2/(l-i),b=-(l+i)/(l-i);else if(h===Bn)m=-1/(l-i),b=-i/(l-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=0,f[12]=c,f[1]=0,f[5]=o,f[9]=0,f[13]=r,f[2]=0,f[6]=0,f[10]=m,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let a=this.elements,s=t.elements;for(let n=0;n<16;n++)if(a[n]!==s[n])return!1;return!0}fromArray(t,a=0){for(let s=0;s<16;s++)this.elements[s]=t[s+a];return this}toArray(t=[],a=0){let s=this.elements;return t[a]=s[0],t[a+1]=s[1],t[a+2]=s[2],t[a+3]=s[3],t[a+4]=s[4],t[a+5]=s[5],t[a+6]=s[6],t[a+7]=s[7],t[a+8]=s[8],t[a+9]=s[9],t[a+10]=s[10],t[a+11]=s[11],t[a+12]=s[12],t[a+13]=s[13],t[a+14]=s[14],t[a+15]=s[15],t}},Kt=new U,ht=new qe,Ns=new U(0,0,0),zs=new U(1,1,1),Tt=new U,La=new U,We=new U,Ci=new qe,Pi=new it,Ct=class e{constructor(t=0,a=0,s=0,n=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=a,this._z=s,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,a,s,n=this._order){return this._x=t,this._y=a,this._z=s,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,a=this._order,s=!0){let n=t.elements,i=n[0],l=n[4],h=n[8],d=n[1],f=n[5],p=n[9],o=n[2],c=n[6],r=n[10];switch(a){case"XYZ":this._y=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,r),this._z=Math.atan2(-l,i)):(this._x=Math.atan2(c,f),this._z=0);break;case"YXZ":this._x=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,r),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-o,i),this._z=0);break;case"ZXY":this._x=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-o,r),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(d,i));break;case"ZYX":this._y=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,r),this._z=Math.atan2(d,i)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-o,i)):(this._x=0,this._y=Math.atan2(h,r));break;case"XZY":this._z=Math.asin(-be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(c,f),this._y=Math.atan2(h,i)):(this._x=Math.atan2(-p,r),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,a,s){return Ci.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ci,a,s)}setFromVector3(t,a=this._order){return this.set(t.x,t.y,t.z,a)}reorder(t){return Pi.setFromEuler(this),this.setFromQuaternion(Pi,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],a=0){return t[a]=this._x,t[a+1]=this._y,t[a+2]=this._z,t[a+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ct.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ds=0,Ni=new U,Yt=new it,Mt=new qe,Oa=new U,pa=new U,Fs=new U,Us=new it,zi=new U(1,0,0),Di=new U(0,1,0),Fi=new U(0,0,1),Ui={type:"added"},Ls={type:"removed"},Zt={type:"childadded",child:null},Rn={type:"childremoved",child:null},Ot=class e extends ea{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ds++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,a=new Ct,s=new it,n=new U(1,1,1);function i(){s.setFromEuler(a,!1)}function l(){a.setFromQuaternion(s,void 0,!1)}a._onChange(i),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qe},normalMatrix:{value:new Y}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,a){this.quaternion.setFromAxisAngle(t,a)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,a){return Yt.setFromAxisAngle(t,a),this.quaternion.multiply(Yt),this}rotateOnWorldAxis(t,a){return Yt.setFromAxisAngle(t,a),this.quaternion.premultiply(Yt),this}rotateX(t){return this.rotateOnAxis(zi,t)}rotateY(t){return this.rotateOnAxis(Di,t)}rotateZ(t){return this.rotateOnAxis(Fi,t)}translateOnAxis(t,a){return Ni.copy(t).applyQuaternion(this.quaternion),this.position.add(Ni.multiplyScalar(a)),this}translateX(t){return this.translateOnAxis(zi,t)}translateY(t){return this.translateOnAxis(Di,t)}translateZ(t){return this.translateOnAxis(Fi,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mt.copy(this.matrixWorld).invert())}lookAt(t,a,s){t.isVector3?Oa.copy(t):Oa.set(t,a,s);let n=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mt.lookAt(pa,Oa,this.up):Mt.lookAt(Oa,pa,this.up),this.quaternion.setFromRotationMatrix(Mt),n&&(Mt.extractRotation(n.matrixWorld),Yt.setFromRotationMatrix(Mt),this.quaternion.premultiply(Yt.invert()))}add(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ui),Zt.child=t,this.dispatchEvent(Zt),Zt.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let a=this.children.indexOf(t);return a!==-1&&(t.parent=null,this.children.splice(a,1),t.dispatchEvent(Ls),Rn.child=t,this.dispatchEvent(Rn),Rn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ui),Zt.child=t,this.dispatchEvent(Zt),Zt.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,a){if(this[t]===a)return this;for(let s=0,n=this.children.length;s<n;s++){let l=this.children[s].getObjectByProperty(t,a);if(l!==void 0)return l}}getObjectsByProperty(t,a,s=[]){this[t]===a&&s.push(this);let n=this.children;for(let i=0,l=n.length;i<l;i++)n[i].getObjectsByProperty(t,a,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,Fs),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,Us,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return t.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(t){t(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].traverseVisible(t)}traverseAncestors(t){let a=this.parent;a!==null&&(t(a),a.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].updateMatrixWorld(t)}updateWorldMatrix(t,a){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let n=this.children;for(let i=0,l=n.length;i<l;i++)n[i].updateWorldMatrix(!1,!0)}}toJSON(t){let a=t===void 0||typeof t=="string",s={};a&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(h=>({...h})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function i(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=i(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let d=h.shapes;if(Array.isArray(d))for(let f=0,p=d.length;f<p;f++){let o=d[f];i(t.shapes,o)}else i(t.shapes,d)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let d=0,f=this.material.length;d<f;d++)h.push(i(t.materials,this.material[d]));n.material=h}else n.material=i(t.materials,this.material);if(this.children.length>0){n.children=[];for(let h=0;h<this.children.length;h++)n.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let h=0;h<this.animations.length;h++){let d=this.animations[h];n.animations.push(i(t.animations,d))}}if(a){let h=l(t.geometries),d=l(t.materials),f=l(t.textures),p=l(t.images),o=l(t.shapes),c=l(t.skeletons),r=l(t.animations),m=l(t.nodes);h.length>0&&(s.geometries=h),d.length>0&&(s.materials=d),f.length>0&&(s.textures=f),p.length>0&&(s.images=p),o.length>0&&(s.shapes=o),c.length>0&&(s.skeletons=c),r.length>0&&(s.animations=r),m.length>0&&(s.nodes=m)}return s.object=n,s;function l(h){let d=[];for(let f in h){let p=h[f];delete p.metadata,d.push(p)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,a=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),a===!0)for(let s=0;s<t.children.length;s++){let n=t.children[s];this.add(n.clone())}return this}};Ot.DEFAULT_UP=new U(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rt={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function In(e,t,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?e+(t-e)*6*a:a<1/2?t:a<2/3?e+(t-e)*6*(2/3-a):e}var ge=class{constructor(t,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,a,s)}set(t,a,s){if(a===void 0&&s===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,a,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,a=nt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,at.colorSpaceToWorking(this,a),this}setRGB(t,a,s,n=at.workingColorSpace){return this.r=t,this.g=a,this.b=s,at.colorSpaceToWorking(this,n),this}setHSL(t,a,s,n=at.workingColorSpace){if(t=Ts(t,1),a=be(a,0,1),s=be(s,0,1),a===0)this.r=this.g=this.b=s;else{let i=s<=.5?s*(1+a):s+a-s*a,l=2*s-i;this.r=In(l,i,t+1/3),this.g=In(l,i,t),this.b=In(l,i,t-1/3)}return at.colorSpaceToWorking(this,n),this}setStyle(t,a=nt){function s(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,l=n[1],h=n[2];switch(l){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,a);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,a);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=n[1],l=i.length;if(l===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,a);if(l===6)return this.setHex(parseInt(i,16),a);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,a);return this}setColorName(t,a=nt){let s=Vi[t.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_t(t.r),this.g=_t(t.g),this.b=_t(t.b),this}copyLinearToSRGB(t){return this.r=$t(t.r),this.g=$t(t.g),this.b=$t(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nt){return at.workingToColorSpace(Ce.copy(this),t),Math.round(be(Ce.r*255,0,255))*65536+Math.round(be(Ce.g*255,0,255))*256+Math.round(be(Ce.b*255,0,255))}getHexString(t=nt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,a=at.workingColorSpace){at.workingToColorSpace(Ce.copy(this),a);let s=Ce.r,n=Ce.g,i=Ce.b,l=Math.max(s,n,i),h=Math.min(s,n,i),d,f,p=(h+l)/2;if(h===l)d=0,f=0;else{let o=l-h;switch(f=p<=.5?o/(l+h):o/(2-l-h),l){case s:d=(n-i)/o+(n<i?6:0);break;case n:d=(i-s)/o+2;break;case i:d=(s-n)/o+4;break}d/=6}return t.h=d,t.s=f,t.l=p,t}getRGB(t,a=at.workingColorSpace){return at.workingToColorSpace(Ce.copy(this),a),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=nt){at.workingToColorSpace(Ce.copy(this),t);let a=Ce.r,s=Ce.g,n=Ce.b;return t!==nt?`color(${t} ${a.toFixed(3)} ${s.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(n*255)})`}offsetHSL(t,a,s){return this.getHSL(Rt),this.setHSL(Rt.h+t,Rt.s+a,Rt.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,a){return this.r=t.r+a.r,this.g=t.g+a.g,this.b=t.b+a.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,a){return this.r+=(t.r-this.r)*a,this.g+=(t.g-this.g)*a,this.b+=(t.b-this.b)*a,this}lerpColors(t,a,s){return this.r=t.r+(a.r-t.r)*s,this.g=t.g+(a.g-t.g)*s,this.b=t.b+(a.b-t.b)*s,this}lerpHSL(t,a){this.getHSL(Rt),t.getHSL(Ba);let s=Mn(Rt.h,Ba.h,a),n=Mn(Rt.s,Ba.s,a),i=Mn(Rt.l,Ba.l,a);return this.setHSL(s,n,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let a=this.r,s=this.g,n=this.b,i=t.elements;return this.r=i[0]*a+i[3]*s+i[6]*n,this.g=i[1]*a+i[4]*s+i[7]*n,this.b=i[2]*a+i[5]*s+i[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,a=0){return this.r=t[a],this.g=t[a+1],this.b=t[a+2],this}toArray(t=[],a=0){return t[a]=this.r,t[a+1]=this.g,t[a+2]=this.b,t}fromBufferAttribute(t,a){return this.r=t.getX(a),this.g=t.getY(a),this.b=t.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new ge;ge.NAMES=Vi;var Me=new U,ja=new _e,Os=0,Pe=class{constructor(t,a,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Os++}),this.name="",this.array=t,this.itemSize=a,this.count=t!==void 0?t.length/a:0,this.normalized=s,this.usage=On,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,a){this.updateRanges.push({start:t,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,a,s){t*=this.itemSize,s*=a.itemSize;for(let n=0,i=this.itemSize;n<i;n++)this.array[t+n]=a.array[s+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)ja.fromBufferAttribute(this,a),ja.applyMatrix3(t),this.setXY(a,ja.x,ja.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)Me.fromBufferAttribute(this,a),Me.applyMatrix3(t),this.setXYZ(a,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let a=0,s=this.count;a<s;a++)Me.fromBufferAttribute(this,a),Me.applyMatrix4(t),this.setXYZ(a,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let a=0,s=this.count;a<s;a++)Me.fromBufferAttribute(this,a),Me.applyNormalMatrix(t),this.setXYZ(a,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let a=0,s=this.count;a<s;a++)Me.fromBufferAttribute(this,a),Me.transformDirection(t),this.setXYZ(a,Me.x,Me.y,Me.z);return this}set(t,a=0){return this.array.set(t,a),this}getComponent(t,a){let s=this.array[t*this.itemSize+a];return this.normalized&&(s=fa(s,this.array)),s}setComponent(t,a,s){return this.normalized&&(s=je(s,this.array)),this.array[t*this.itemSize+a]=s,this}getX(t){let a=this.array[t*this.itemSize];return this.normalized&&(a=fa(a,this.array)),a}setX(t,a){return this.normalized&&(a=je(a,this.array)),this.array[t*this.itemSize]=a,this}getY(t){let a=this.array[t*this.itemSize+1];return this.normalized&&(a=fa(a,this.array)),a}setY(t,a){return this.normalized&&(a=je(a,this.array)),this.array[t*this.itemSize+1]=a,this}getZ(t){let a=this.array[t*this.itemSize+2];return this.normalized&&(a=fa(a,this.array)),a}setZ(t,a){return this.normalized&&(a=je(a,this.array)),this.array[t*this.itemSize+2]=a,this}getW(t){let a=this.array[t*this.itemSize+3];return this.normalized&&(a=fa(a,this.array)),a}setW(t,a){return this.normalized&&(a=je(a,this.array)),this.array[t*this.itemSize+3]=a,this}setXY(t,a,s){return t*=this.itemSize,this.normalized&&(a=je(a,this.array),s=je(s,this.array)),this.array[t+0]=a,this.array[t+1]=s,this}setXYZ(t,a,s,n){return t*=this.itemSize,this.normalized&&(a=je(a,this.array),s=je(s,this.array),n=je(n,this.array)),this.array[t+0]=a,this.array[t+1]=s,this.array[t+2]=n,this}setXYZW(t,a,s,n,i){return t*=this.itemSize,this.normalized&&(a=je(a,this.array),s=je(s,this.array),n=je(n,this.array),i=je(i,this.array)),this.array[t+0]=a,this.array[t+1]=s,this.array[t+2]=n,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==On&&(t.usage=this.usage),t}};var Ka=class extends Pe{constructor(t,a,s){super(new Uint16Array(t),a,s)}};var Ya=class extends Pe{constructor(t,a,s){super(new Uint32Array(t),a,s)}};var Ne=class extends Pe{constructor(t,a,s){super(new Float32Array(t),a,s)}},Bs=0,tt=new qe,Cn=new Ot,Qt=new U,ke=new It,ma=new It,Ee=new U,dt=class e extends ea{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bs++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gi(t)?Ya:Ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,a){return this.attributes[t]=a,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,a,s=0){this.groups.push({start:t,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,a){this.drawRange.start=t,this.drawRange.count=a}applyMatrix4(t){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(t),a.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let i=new Y().getNormalMatrix(t);s.applyNormalMatrix(i),s.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tt.makeRotationFromQuaternion(t),this.applyMatrix4(tt),this}rotateX(t){return tt.makeRotationX(t),this.applyMatrix4(tt),this}rotateY(t){return tt.makeRotationY(t),this.applyMatrix4(tt),this}rotateZ(t){return tt.makeRotationZ(t),this.applyMatrix4(tt),this}translate(t,a,s){return tt.makeTranslation(t,a,s),this.applyMatrix4(tt),this}scale(t,a,s){return tt.makeScale(t,a,s),this.applyMatrix4(tt),this}lookAt(t){return Cn.lookAt(t),Cn.updateMatrix(),this.applyMatrix4(Cn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qt).negate(),this.translate(Qt.x,Qt.y,Qt.z),this}setFromPoints(t){let a=this.getAttribute("position");if(a===void 0){let s=[];for(let n=0,i=t.length;n<i;n++){let l=t[n];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Ne(s,3))}else{let s=Math.min(t.length,a.count);for(let n=0;n<s;n++){let i=t[n];a.setXYZ(n,i.x,i.y,i.z||0)}t.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),a)for(let s=0,n=a.length;s<n;s++){let i=a[s];ke.setFromBufferAttribute(i),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xa);let t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let s=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),a)for(let i=0,l=a.length;i<l;i++){let h=a[i];ma.setFromBufferAttribute(h),this.morphTargetsRelative?(Ee.addVectors(ke.min,ma.min),ke.expandByPoint(Ee),Ee.addVectors(ke.max,ma.max),ke.expandByPoint(Ee)):(ke.expandByPoint(ma.min),ke.expandByPoint(ma.max))}ke.getCenter(s);let n=0;for(let i=0,l=t.count;i<l;i++)Ee.fromBufferAttribute(t,i),n=Math.max(n,s.distanceToSquared(Ee));if(a)for(let i=0,l=a.length;i<l;i++){let h=a[i],d=this.morphTargetsRelative;for(let f=0,p=h.count;f<p;f++)Ee.fromBufferAttribute(h,f),d&&(Qt.fromBufferAttribute(t,f),Ee.add(Qt)),n=Math.max(n,s.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,a=this.attributes;if(t===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=a.position,n=a.normal,i=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),h=[],d=[];for(let E=0;E<s.count;E++)h[E]=new U,d[E]=new U;let f=new U,p=new U,o=new U,c=new _e,r=new _e,m=new _e,b=new U,u=new U;function g(E,R,I){f.fromBufferAttribute(s,E),p.fromBufferAttribute(s,R),o.fromBufferAttribute(s,I),c.fromBufferAttribute(i,E),r.fromBufferAttribute(i,R),m.fromBufferAttribute(i,I),p.sub(f),o.sub(f),r.sub(c),m.sub(c);let S=1/(r.x*m.y-m.x*r.y);isFinite(S)&&(b.copy(p).multiplyScalar(m.y).addScaledVector(o,-r.y).multiplyScalar(S),u.copy(o).multiplyScalar(r.x).addScaledVector(p,-m.x).multiplyScalar(S),h[E].add(b),h[R].add(b),h[I].add(b),d[E].add(u),d[R].add(u),d[I].add(u))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let E=0,R=x.length;E<R;++E){let I=x[E],S=I.start,z=I.count;for(let N=S,D=S+z;N<D;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new U,v=new U,M=new U,_=new U;function w(E){M.fromBufferAttribute(n,E),_.copy(M);let R=h[E];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),v.crossVectors(_,R);let S=v.dot(d[E])<0?-1:1;l.setXYZW(E,y.x,y.y,y.z,S)}for(let E=0,R=x.length;E<R;++E){let I=x[E],S=I.start,z=I.count;for(let N=S,D=S+z;N<D;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Pe(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let c=0,r=s.count;c<r;c++)s.setXYZ(c,0,0,0);let n=new U,i=new U,l=new U,h=new U,d=new U,f=new U,p=new U,o=new U;if(t)for(let c=0,r=t.count;c<r;c+=3){let m=t.getX(c+0),b=t.getX(c+1),u=t.getX(c+2);n.fromBufferAttribute(a,m),i.fromBufferAttribute(a,b),l.fromBufferAttribute(a,u),p.subVectors(l,i),o.subVectors(n,i),p.cross(o),h.fromBufferAttribute(s,m),d.fromBufferAttribute(s,b),f.fromBufferAttribute(s,u),h.add(p),d.add(p),f.add(p),s.setXYZ(m,h.x,h.y,h.z),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(u,f.x,f.y,f.z)}else for(let c=0,r=a.count;c<r;c+=3)n.fromBufferAttribute(a,c+0),i.fromBufferAttribute(a,c+1),l.fromBufferAttribute(a,c+2),p.subVectors(l,i),o.subVectors(n,i),p.cross(o),s.setXYZ(c+0,p.x,p.y,p.z),s.setXYZ(c+1,p.x,p.y,p.z),s.setXYZ(c+2,p.x,p.y,p.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let a=0,s=t.count;a<s;a++)Ee.fromBufferAttribute(t,a),Ee.normalize(),t.setXYZ(a,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(h,d){let f=h.array,p=h.itemSize,o=h.normalized,c=new f.constructor(d.length*p),r=0,m=0;for(let b=0,u=d.length;b<u;b++){h.isInterleavedBufferAttribute?r=d[b]*h.data.stride+h.offset:r=d[b]*p;for(let g=0;g<p;g++)c[m++]=f[r++]}return new Pe(c,p,o)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new e,s=this.index.array,n=this.attributes;for(let h in n){let d=n[h],f=t(d,s);a.setAttribute(h,f)}let i=this.morphAttributes;for(let h in i){let d=[],f=i[h];for(let p=0,o=f.length;p<o;p++){let c=f[p],r=t(c,s);d.push(r)}a.morphAttributes[h]=d}a.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,d=l.length;h<d;h++){let f=l[h];a.addGroup(f.start,f.count,f.materialIndex)}return a}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(t[f]=d[f]);return t}t.data={attributes:{}};let a=this.index;a!==null&&(t.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let s=this.attributes;for(let d in s){let f=s[d];t.data.attributes[d]=f.toJSON(t.data)}let n={},i=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],p=[];for(let o=0,c=f.length;o<c;o++){let r=f[o];p.push(r.toJSON(t.data))}p.length>0&&(n[d]=p,i=!0)}i&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=t.name;let s=t.index;s!==null&&this.setIndex(s.clone());let n=t.attributes;for(let f in n){let p=n[f];this.setAttribute(f,p.clone(a))}let i=t.morphAttributes;for(let f in i){let p=[],o=i[f];for(let c=0,r=o.length;c<r;c++)p.push(o[c].clone(a));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let f=0,p=l.length;f<p;f++){let o=l[f];this.addGroup(o.start,o.count,o.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var va=class e extends dt{constructor(t=1,a=1,s=1,n=1,i=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:a,depth:s,widthSegments:n,heightSegments:i,depthSegments:l};let h=this;n=Math.floor(n),i=Math.floor(i),l=Math.floor(l);let d=[],f=[],p=[],o=[],c=0,r=0;m("z","y","x",-1,-1,s,a,t,l,i,0),m("z","y","x",1,-1,s,a,-t,l,i,1),m("x","z","y",1,1,t,s,a,n,l,2),m("x","z","y",1,-1,t,s,-a,n,l,3),m("x","y","z",1,-1,t,a,s,n,i,4),m("x","y","z",-1,-1,t,a,-s,n,i,5),this.setIndex(d),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(o,2));function m(b,u,g,x,y,v,M,_,w,E,R){let I=v/w,S=M/E,z=v/2,N=M/2,D=_/2,L=w+1,P=E+1,F=0,V=0,O=new U;for(let C=0;C<P;C++){let H=C*S-N;for(let J=0;J<L;J++){let G=J*I-z;O[b]=G*x,O[u]=H*y,O[g]=D,f.push(O.x,O.y,O.z),O[b]=0,O[u]=0,O[g]=_>0?1:-1,p.push(O.x,O.y,O.z),o.push(J/w),o.push(1-C/E),F+=1}}for(let C=0;C<E;C++)for(let H=0;H<w;H++){let J=c+H+L*C,G=c+H+L*(C+1),k=c+(H+1)+L*(C+1),fe=c+(H+1)+L*C;d.push(J,G,fe),d.push(G,k,fe),V+=6}h.addGroup(r,V,R),r+=V,c+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Wi(e){let t={};for(let a in e){t[a]={};for(let s in e[a]){let n=e[a][s];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[a][s]=null):t[a][s]=n.clone():Array.isArray(n)?t[a][s]=n.slice():t[a][s]=n}}return t}function Le(e){let t={};for(let a=0;a<e.length;a++){let s=Wi(e[a]);for(let n in s)t[n]=s[n]}return t}var aa=class e extends dt{constructor(t=1,a=1,s=1,n=32,i=1,l=!1,h=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:a,height:s,radialSegments:n,heightSegments:i,openEnded:l,thetaStart:h,thetaLength:d};let f=this;n=Math.floor(n),i=Math.floor(i);let p=[],o=[],c=[],r=[],m=0,b=[],u=s/2,g=0;x(),l===!1&&(t>0&&y(!0),a>0&&y(!1)),this.setIndex(p),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(r,2));function x(){let v=new U,M=new U,_=0,w=(a-t)/s;for(let E=0;E<=i;E++){let R=[],I=E/i,S=I*(a-t)+t;for(let z=0;z<=n;z++){let N=z/n,D=N*d+h,L=Math.sin(D),P=Math.cos(D);M.x=S*L,M.y=-I*s+u,M.z=S*P,o.push(M.x,M.y,M.z),v.set(L,w,P).normalize(),c.push(v.x,v.y,v.z),r.push(N,1-I),R.push(m++)}b.push(R)}for(let E=0;E<n;E++)for(let R=0;R<i;R++){let I=b[R][E],S=b[R+1][E],z=b[R+1][E+1],N=b[R][E+1];(t>0||R!==0)&&(p.push(I,S,N),_+=3),(a>0||R!==i-1)&&(p.push(S,z,N),_+=3)}f.addGroup(g,_,0),g+=_}function y(v){let M=m,_=new _e,w=new U,E=0,R=v===!0?t:a,I=v===!0?1:-1;for(let z=1;z<=n;z++)o.push(0,u*I,0),c.push(0,I,0),r.push(.5,.5),m++;let S=m;for(let z=0;z<=n;z++){let D=z/n*d+h,L=Math.cos(D),P=Math.sin(D);w.x=R*P,w.y=u*I,w.z=R*L,o.push(w.x,w.y,w.z),c.push(0,I,0),_.x=L*.5+.5,_.y=P*.5*I+.5,r.push(_.x,_.y),m++}for(let z=0;z<n;z++){let N=M+z,D=S+z;v===!0?p.push(D,D+1,N):p.push(D+1,D,N),E+=3}f.addGroup(g,E,v===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Za=class e extends dt{constructor(t=[],a=[],s=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:a,radius:s,detail:n};let i=[],l=[];h(n),f(s),p(),this.setAttribute("position",new Ne(i,3)),this.setAttribute("normal",new Ne(i.slice(),3)),this.setAttribute("uv",new Ne(l,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function h(x){let y=new U,v=new U,M=new U;for(let _=0;_<a.length;_+=3)r(a[_+0],y),r(a[_+1],v),r(a[_+2],M),d(y,v,M,x)}function d(x,y,v,M){let _=M+1,w=[];for(let E=0;E<=_;E++){w[E]=[];let R=x.clone().lerp(v,E/_),I=y.clone().lerp(v,E/_),S=_-E;for(let z=0;z<=S;z++)z===0&&E===_?w[E][z]=R:w[E][z]=R.clone().lerp(I,z/S)}for(let E=0;E<_;E++)for(let R=0;R<2*(_-E)-1;R++){let I=Math.floor(R/2);R%2===0?(c(w[E][I+1]),c(w[E+1][I]),c(w[E][I])):(c(w[E][I+1]),c(w[E+1][I+1]),c(w[E+1][I]))}}function f(x){let y=new U;for(let v=0;v<i.length;v+=3)y.x=i[v+0],y.y=i[v+1],y.z=i[v+2],y.normalize().multiplyScalar(x),i[v+0]=y.x,i[v+1]=y.y,i[v+2]=y.z}function p(){let x=new U;for(let y=0;y<i.length;y+=3){x.x=i[y+0],x.y=i[y+1],x.z=i[y+2];let v=u(x)/2/Math.PI+.5,M=g(x)/Math.PI+.5;l.push(v,1-M)}m(),o()}function o(){for(let x=0;x<l.length;x+=6){let y=l[x+0],v=l[x+2],M=l[x+4],_=Math.max(y,v,M),w=Math.min(y,v,M);_>.9&&w<.1&&(y<.2&&(l[x+0]+=1),v<.2&&(l[x+2]+=1),M<.2&&(l[x+4]+=1))}}function c(x){i.push(x.x,x.y,x.z)}function r(x,y){let v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let x=new U,y=new U,v=new U,M=new U,_=new _e,w=new _e,E=new _e;for(let R=0,I=0;R<i.length;R+=9,I+=6){x.set(i[R+0],i[R+1],i[R+2]),y.set(i[R+3],i[R+4],i[R+5]),v.set(i[R+6],i[R+7],i[R+8]),_.set(l[I+0],l[I+1]),w.set(l[I+2],l[I+3]),E.set(l[I+4],l[I+5]),M.copy(x).add(y).add(v).divideScalar(3);let S=u(M);b(_,I+0,x,S),b(w,I+2,y,S),b(E,I+4,v,S)}}function b(x,y,v,M){M<0&&x.x===1&&(l[y]=x.x-1),v.x===0&&v.z===0&&(l[y]=M/2/Math.PI+.5)}function u(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}};var Bt=class e extends Za{constructor(t=1,a=0){let s=(1+Math.sqrt(5))/2,n=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,i,t,a),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:a}}static fromJSON(t){return new e(t.radius,t.detail)}};var Ma=class e extends dt{constructor(t=1,a=.4,s=12,n=48,i=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:a,radialSegments:s,tubularSegments:n,arc:i},s=Math.floor(s),n=Math.floor(n);let l=[],h=[],d=[],f=[],p=new U,o=new U,c=new U;for(let r=0;r<=s;r++)for(let m=0;m<=n;m++){let b=m/n*i,u=r/s*Math.PI*2;o.x=(t+a*Math.cos(u))*Math.cos(b),o.y=(t+a*Math.cos(u))*Math.sin(b),o.z=a*Math.sin(u),h.push(o.x,o.y,o.z),p.x=t*Math.cos(b),p.y=t*Math.sin(b),c.subVectors(o,p).normalize(),d.push(c.x,c.y,c.z),f.push(m/n),f.push(r/s)}for(let r=1;r<=s;r++)for(let m=1;m<=n;m++){let b=(n+1)*r+m-1,u=(n+1)*(r-1)+m-1,g=(n+1)*(r-1)+m,x=(n+1)*r+m;l.push(b,u,x),l.push(u,g,x)}this.setIndex(l),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function Ha(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function js(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var jt=class{constructor(t,a,s,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new a.constructor(s),this.sampleValues=a,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let a=this.parameterPositions,s=this._cachedIndex,n=a[s],i=a[s-1];a:{e:{let l;t:{n:if(!(t<n)){for(let h=s+2;;){if(n===void 0){if(t<i)break n;return s=a.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===h)break;if(i=n,n=a[++s],t<n)break e}l=a.length;break t}if(!(t>=i)){let h=a[1];t<h&&(s=2,i=h);for(let d=s-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===d)break;if(n=i,i=a[--s-1],t>=i)break e}l=s,s=0;break t}break a}for(;s<l;){let h=s+l>>>1;t<a[h]?l=h:s=h+1}if(n=a[s],i=a[s-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return s=a.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,i,n)}return this.interpolate_(s,i,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,i=t*n;for(let l=0;l!==n;++l)a[l]=s[i+l];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends jt{constructor(t,a,s,n){super(t,a,s,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zn,endingEnd:zn}}intervalChanged_(t,a,s){let n=this.parameterPositions,i=t-2,l=t+1,h=n[i],d=n[l];if(h===void 0)switch(this.getSettings_().endingStart){case Dn:i=t,h=2*a-s;break;case Fn:i=n.length-2,h=a+n[i]-n[i+1];break;default:i=t,h=s}if(d===void 0)switch(this.getSettings_().endingEnd){case Dn:l=t,d=2*s-a;break;case Fn:l=1,d=s+n[1]-n[0];break;default:l=t-1,d=a}let f=(s-a)*.5,p=this.valueSize;this._weightPrev=f/(a-h),this._weightNext=f/(d-s),this._offsetPrev=i*p,this._offsetNext=l*p}interpolate_(t,a,s,n){let i=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=t*h,f=d-h,p=this._offsetPrev,o=this._offsetNext,c=this._weightPrev,r=this._weightNext,m=(s-a)/(n-a),b=m*m,u=b*m,g=-c*u+2*c*b-c*m,x=(1+c)*u+(-1.5-2*c)*b+(-.5+c)*m+1,y=(-1-r)*u+(1.5+r)*b+.5*m,v=r*u-r*b;for(let M=0;M!==h;++M)i[M]=g*l[p+M]+x*l[f+M]+y*l[d+M]+v*l[o+M];return i}},$a=class extends jt{constructor(t,a,s,n){super(t,a,s,n)}interpolate_(t,a,s,n){let i=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=t*h,f=d-h,p=(s-a)/(n-a),o=1-p;for(let c=0;c!==h;++c)i[c]=l[f+c]*o+l[d+c]*p;return i}},en=class extends jt{constructor(t,a,s,n){super(t,a,s,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Xe=class{constructor(t,a,s,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(a,this.TimeBufferType),this.values=Ha(s,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let a=t.constructor,s;if(a.toJSON!==this.toJSON)s=a.toJSON(t);else{s={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(s.interpolation=n)}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new en(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let a;switch(t){case ya:a=this.InterpolantFactoryMethodDiscrete;break;case Wa:a=this.InterpolantFactoryMethodLinear;break;case Ga:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let a=this.times;for(let s=0,n=a.length;s!==n;++s)a[s]+=t}return this}scale(t){if(t!==1){let a=this.times;for(let s=0,n=a.length;s!==n;++s)a[s]*=t}return this}trim(t,a){let s=this.times,n=s.length,i=0,l=n-1;for(;i!==n&&s[i]<t;)++i;for(;l!==-1&&s[l]>a;)--l;if(++l,i!==0||l!==n){i>=l&&(l=Math.max(l,1),i=l-1);let h=this.getValueSize();this.times=s.slice(i,l),this.values=this.values.slice(i*h,l*h)}return this}validate(){let t=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let s=this.times,n=this.values,i=s.length;i===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let h=0;h!==i;h++){let d=s[h];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,d),t=!1;break}if(l!==null&&l>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,d,l),t=!1;break}l=d}if(n!==void 0&&js(n))for(let h=0,d=n.length;h!==d;++h){let f=n[h];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),a=this.values.slice(),s=this.getValueSize(),n=this.getInterpolation()===Ga,i=t.length-1,l=1;for(let h=1;h<i;++h){let d=!1,f=t[h],p=t[h+1];if(f!==p&&(h!==1||f!==t[0]))if(n)d=!0;else{let o=h*s,c=o-s,r=o+s;for(let m=0;m!==s;++m){let b=a[o+m];if(b!==a[c+m]||b!==a[r+m]){d=!0;break}}}if(d){if(h!==l){t[l]=t[h];let o=h*s,c=l*s;for(let r=0;r!==s;++r)a[c+r]=a[o+r]}++l}}if(i>0){t[l]=t[i];for(let h=i*s,d=l*s,f=0;f!==s;++f)a[d+f]=a[h+f];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=a.slice(0,l*s)):(this.times=t,this.values=a),this}clone(){let t=this.times.slice(),a=this.values.slice(),s=this.constructor,n=new s(this.name,t,a);return n.createInterpolant=this.createInterpolant,n}};Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=Wa;var Pt=class extends Xe{constructor(t,a,s){super(t,a,s)}};Pt.prototype.ValueTypeName="bool";Pt.prototype.ValueBufferType=Array;Pt.prototype.DefaultInterpolation=ya;Pt.prototype.InterpolantFactoryMethodLinear=void 0;Pt.prototype.InterpolantFactoryMethodSmooth=void 0;var tn=class extends Xe{constructor(t,a,s,n){super(t,a,s,n)}};tn.prototype.ValueTypeName="color";var an=class extends Xe{constructor(t,a,s,n){super(t,a,s,n)}};an.prototype.ValueTypeName="number";var nn=class extends jt{constructor(t,a,s,n){super(t,a,s,n)}interpolate_(t,a,s,n){let i=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=(s-a)/(n-a),f=t*h;for(let p=f+h;f!==p;f+=4)it.slerpFlat(i,0,l,f-h,l,f,d);return i}},_a=class extends Xe{constructor(t,a,s,n){super(t,a,s,n)}InterpolantFactoryMethodLinear(t){return new nn(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Nt=class extends Xe{constructor(t,a,s){super(t,a,s)}};Nt.prototype.ValueTypeName="string";Nt.prototype.ValueBufferType=Array;Nt.prototype.DefaultInterpolation=ya;Nt.prototype.InterpolantFactoryMethodLinear=void 0;Nt.prototype.InterpolantFactoryMethodSmooth=void 0;var sn=class extends Xe{constructor(t,a,s,n){super(t,a,s,n)}};sn.prototype.ValueTypeName="vector";var rn=class{constructor(t,a,s){let n=this,i=!1,l=0,h=0,d,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=a,this.onError=s,this.abortController=new AbortController,this.itemStart=function(p){h++,i===!1&&n.onStart!==void 0&&n.onStart(p,l,h),i=!0},this.itemEnd=function(p){l++,n.onProgress!==void 0&&n.onProgress(p,l,h),l===h&&(i=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(p){n.onError!==void 0&&n.onError(p)},this.resolveURL=function(p){return d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,o){return f.push(p,o),this},this.removeHandler=function(p){let o=f.indexOf(p);return o!==-1&&f.splice(o,2),this},this.getHandler=function(p){for(let o=0,c=f.length;o<c;o+=2){let r=f[o],m=f[o+1];if(r.global&&(r.lastIndex=0),r.test(p))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ki=new rn,on=class{constructor(t){this.manager=t!==void 0?t:ki,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,a){let s=this;return new Promise(function(n,i){s.load(t,n,a,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};on.DEFAULT_MATERIAL_NAME="__DEFAULT";var $n="\\[\\]\\.:\\/",Hs=new RegExp("["+$n+"]","g"),ei="[^"+$n+"]",Gs="[^"+$n.replace("\\.","")+"]",Vs=/((?:WC+[\/:])*)/.source.replace("WC",ei),Ws=/(WCOD+)?/.source.replace("WCOD",Gs),ks=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ei),qs=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ei),Xs=new RegExp("^"+Vs+Ws+ks+qs+"$"),Js=["material","materials","bones","map"],Gn=class{constructor(t,a,s){let n=s||pe.parseTrackName(a);this._targetGroup=t,this._bindings=t.subscribe_(a,n)}getValue(t,a){this.bind();let s=this._targetGroup.nCachedObjects_,n=this._bindings[s];n!==void 0&&n.getValue(t,a)}setValue(t,a){let s=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=s.length;n!==i;++n)s[n].setValue(t,a)}bind(){let t=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=t.length;a!==s;++a)t[a].bind()}unbind(){let t=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=t.length;a!==s;++a)t[a].unbind()}},pe=class e{constructor(t,a,s){this.path=a,this.parsedPath=s||e.parseTrackName(a),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,a,s){return t&&t.isAnimationObjectGroup?new e.Composite(t,a,s):new e(t,a,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hs,"")}static parseTrackName(t){let a=Xs.exec(t);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},n=s.nodeName&&s.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let i=s.nodeName.substring(n+1);Js.indexOf(i)!==-1&&(s.nodeName=s.nodeName.substring(0,n),s.objectName=i)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,a){if(a===void 0||a===""||a==="."||a===-1||a===t.name||a===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(a);if(s!==void 0)return s}if(t.children){let s=function(i){for(let l=0;l<i.length;l++){let h=i[l];if(h.name===a||h.uuid===a)return h;let d=s(h.children);if(d)return d}return null},n=s(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,a){t[a]=this.targetObject[this.propertyName]}_getValue_array(t,a){let s=this.resolvedProperty;for(let n=0,i=s.length;n!==i;++n)t[a++]=s[n]}_getValue_arrayElement(t,a){t[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,a){this.resolvedProperty.toArray(t,a)}_setValue_direct(t,a){this.targetObject[this.propertyName]=t[a]}_setValue_direct_setNeedsUpdate(t,a){this.targetObject[this.propertyName]=t[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,a){this.targetObject[this.propertyName]=t[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,a){let s=this.resolvedProperty;for(let n=0,i=s.length;n!==i;++n)s[n]=t[a++]}_setValue_array_setNeedsUpdate(t,a){let s=this.resolvedProperty;for(let n=0,i=s.length;n!==i;++n)s[n]=t[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,a){let s=this.resolvedProperty;for(let n=0,i=s.length;n!==i;++n)s[n]=t[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,a){this.resolvedProperty[this.propertyIndex]=t[a]}_setValue_arrayElement_setNeedsUpdate(t,a){this.resolvedProperty[this.propertyIndex]=t[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,a){this.resolvedProperty[this.propertyIndex]=t[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,a){this.resolvedProperty.fromArray(t,a)}_setValue_fromArray_setNeedsUpdate(t,a){this.resolvedProperty.fromArray(t,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,a){this.resolvedProperty.fromArray(t,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,a){this.bind(),this.getValue(t,a)}_setValue_unbound(t,a){this.bind(),this.setValue(t,a)}bind(){let t=this.node,a=this.parsedPath,s=a.objectName,n=a.propertyName,i=a.propertyIndex;if(t||(t=e.findNode(this.rootNode,a.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let f=a.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let l=t[n];if(l===void 0){let f=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+n+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(i!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}d=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=i}else l.fromArray!==void 0&&l.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(d=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=n;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Gn;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sh=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Ks=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ys=`#ifdef USE_ALPHAHASH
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
#endif`,Zs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$s=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,er=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tr=`#ifdef USE_AOMAP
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
#endif`,ar=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nr=`#ifdef USE_BATCHING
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
#endif`,ir=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,or=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cr=`#ifdef USE_IRIDESCENCE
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
#endif`,lr=`#ifdef USE_BUMPMAP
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
#endif`,hr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,br=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ur=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gr=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xr=`#define PI 3.141592653589793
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
} // validated`,yr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vr=`vec3 transformedNormal = objectNormal;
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
#endif`,Mr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_r=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Er="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ar=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tr=`#ifdef USE_ENVMAP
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
#endif`,Rr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ir=`#ifdef USE_ENVMAP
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
#endif`,Cr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pr=`#ifdef USE_ENVMAP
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
#endif`,Nr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ur=`#ifdef USE_GRADIENTMAP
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
}`,Lr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Or=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Br=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jr=`uniform bool receiveShadow;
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
#endif`,Hr=`#ifdef USE_ENVMAP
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
#endif`,Gr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qr=`PhysicalMaterial material;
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
#endif`,Xr=`struct PhysicalMaterial {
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
}`,Jr=`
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
#endif`,Kr=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yr=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$r=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eo=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,to=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ao=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,no=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,io=`#if defined( USE_POINTS_UV )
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
#endif`,so=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ro=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oo=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,co=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lo=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ho=`#ifdef USE_MORPHTARGETS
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
#endif`,fo=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bo=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uo=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,po=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mo=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,go=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xo=`#ifdef USE_NORMALMAP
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
#endif`,yo=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vo=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mo=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_o=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wo=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,So=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eo=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ao=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,To=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ro=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Io=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Co=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Po=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,No=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zo=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Do=`float getShadowMask() {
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
}`,Fo=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uo=`#ifdef USE_SKINNING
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
#endif`,Lo=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oo=`#ifdef USE_SKINNING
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
#endif`,Bo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jo=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ho=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Go=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vo=`#ifdef USE_TRANSMISSION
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
#endif`,Wo=`#ifdef USE_TRANSMISSION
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
#endif`,ko=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jo=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ko=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yo=`uniform sampler2D t2D;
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
}`,Zo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qo=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$o=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ec=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tc=`#include <common>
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
}`,ac=`#if DEPTH_PACKING == 3200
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
}`,nc=`#define DISTANCE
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
}`,ic=`#define DISTANCE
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
}`,sc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oc=`uniform float scale;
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
}`,cc=`uniform vec3 diffuse;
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
}`,lc=`#include <common>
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
}`,hc=`uniform vec3 diffuse;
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
}`,dc=`#define LAMBERT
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
}`,fc=`#define LAMBERT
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
}`,bc=`#define MATCAP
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
}`,uc=`#define MATCAP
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
}`,pc=`#define NORMAL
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
}`,mc=`#define NORMAL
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
}`,gc=`#define PHONG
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
}`,xc=`#define PHONG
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
}`,yc=`#define STANDARD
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
}`,vc=`#define STANDARD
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
}`,Mc=`#define TOON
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
}`,_c=`#define TOON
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
}`,wc=`uniform float size;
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
}`,Sc=`uniform vec3 diffuse;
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
}`,Ec=`#include <common>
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
}`,Ac=`uniform vec3 color;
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
}`,Tc=`uniform float rotation;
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
}`,Rc=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Ks,alphahash_pars_fragment:Ys,alphamap_fragment:Zs,alphamap_pars_fragment:Qs,alphatest_fragment:$s,alphatest_pars_fragment:er,aomap_fragment:tr,aomap_pars_fragment:ar,batching_pars_vertex:nr,batching_vertex:ir,begin_vertex:sr,beginnormal_vertex:rr,bsdfs:or,iridescence_fragment:cr,bumpmap_pars_fragment:lr,clipping_planes_fragment:hr,clipping_planes_pars_fragment:dr,clipping_planes_pars_vertex:fr,clipping_planes_vertex:br,color_fragment:ur,color_pars_fragment:pr,color_pars_vertex:mr,color_vertex:gr,common:xr,cube_uv_reflection_fragment:yr,defaultnormal_vertex:vr,displacementmap_pars_vertex:Mr,displacementmap_vertex:_r,emissivemap_fragment:wr,emissivemap_pars_fragment:Sr,colorspace_fragment:Er,colorspace_pars_fragment:Ar,envmap_fragment:Tr,envmap_common_pars_fragment:Rr,envmap_pars_fragment:Ir,envmap_pars_vertex:Cr,envmap_physical_pars_fragment:Hr,envmap_vertex:Pr,fog_vertex:Nr,fog_pars_vertex:zr,fog_fragment:Dr,fog_pars_fragment:Fr,gradientmap_pars_fragment:Ur,lightmap_pars_fragment:Lr,lights_lambert_fragment:Or,lights_lambert_pars_fragment:Br,lights_pars_begin:jr,lights_toon_fragment:Gr,lights_toon_pars_fragment:Vr,lights_phong_fragment:Wr,lights_phong_pars_fragment:kr,lights_physical_fragment:qr,lights_physical_pars_fragment:Xr,lights_fragment_begin:Jr,lights_fragment_maps:Kr,lights_fragment_end:Yr,logdepthbuf_fragment:Zr,logdepthbuf_pars_fragment:Qr,logdepthbuf_pars_vertex:$r,logdepthbuf_vertex:eo,map_fragment:to,map_pars_fragment:ao,map_particle_fragment:no,map_particle_pars_fragment:io,metalnessmap_fragment:so,metalnessmap_pars_fragment:ro,morphinstance_vertex:oo,morphcolor_vertex:co,morphnormal_vertex:lo,morphtarget_pars_vertex:ho,morphtarget_vertex:fo,normal_fragment_begin:bo,normal_fragment_maps:uo,normal_pars_fragment:po,normal_pars_vertex:mo,normal_vertex:go,normalmap_pars_fragment:xo,clearcoat_normal_fragment_begin:yo,clearcoat_normal_fragment_maps:vo,clearcoat_pars_fragment:Mo,iridescence_pars_fragment:_o,opaque_fragment:wo,packing:So,premultiplied_alpha_fragment:Eo,project_vertex:Ao,dithering_fragment:To,dithering_pars_fragment:Ro,roughnessmap_fragment:Io,roughnessmap_pars_fragment:Co,shadowmap_pars_fragment:Po,shadowmap_pars_vertex:No,shadowmap_vertex:zo,shadowmask_pars_fragment:Do,skinbase_vertex:Fo,skinning_pars_vertex:Uo,skinning_vertex:Lo,skinnormal_vertex:Oo,specularmap_fragment:Bo,specularmap_pars_fragment:jo,tonemapping_fragment:Ho,tonemapping_pars_fragment:Go,transmission_fragment:Vo,transmission_pars_fragment:Wo,uv_pars_fragment:ko,uv_pars_vertex:qo,uv_vertex:Xo,worldpos_vertex:Jo,background_vert:Ko,background_frag:Yo,backgroundCube_vert:Zo,backgroundCube_frag:Qo,cube_vert:$o,cube_frag:ec,depth_vert:tc,depth_frag:ac,distanceRGBA_vert:nc,distanceRGBA_frag:ic,equirect_vert:sc,equirect_frag:rc,linedashed_vert:oc,linedashed_frag:cc,meshbasic_vert:lc,meshbasic_frag:hc,meshlambert_vert:dc,meshlambert_frag:fc,meshmatcap_vert:bc,meshmatcap_frag:uc,meshnormal_vert:pc,meshnormal_frag:mc,meshphong_vert:gc,meshphong_frag:xc,meshphysical_vert:yc,meshphysical_frag:vc,meshtoon_vert:Mc,meshtoon_frag:_c,points_vert:wc,points_frag:Sc,shadow_vert:Ec,shadow_frag:Ac,sprite_vert:Tc,sprite_frag:Rc},W={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},qi={basic:{uniforms:Le([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Le([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new ge(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Le([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Le([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Le([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new ge(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Le([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Le([W.points,W.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Le([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Le([W.common,W.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Le([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Le([W.sprite,W.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Le([W.common,W.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Le([W.lights,W.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};qi.physical={uniforms:Le([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Ht=(1+Math.sqrt(5))/2,na=1/Ht,Pp=[new U(-Ht,na,0),new U(Ht,na,0),new U(-na,0,Ht),new U(na,0,Ht),new U(0,Ht,-na),new U(0,Ht,na),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];var Np=new Float32Array(16),zp=new Float32Array(9),Dp=new Float32Array(4);var Fp={[Vn]:Wn,[kn]:Kn,[Xn]:Yn,[qn]:Jn,[Wn]:Vn,[Kn]:kn,[Yn]:Xn,[Jn]:qn};var ln=new ge,Xi=e=>(ln.set(e),[ln.r,ln.g,ln.b]),T=(e,t,a)=>"#"+new ge(e).lerp(new ge(t),a).getHexString();var Ic=new Set(["#9aa0a4","#a8813c","#8a6a30","#c9a040","#d8b040","#4a4c50","#44464a","#55575c","#4a4c52","#55575e","#8a8e92","#8a9098","#b08a3c","#5a5c60","#8f6a34","#d2a53a","#b8bcc2","#a5623a","#7a7c80","#d8ac3e","#60646c","#8a8e92","#7a7e84"]),Cc=new Set(["#6a4a2a","#5e4228","#4e3820","#7a5634","#6e4a2a","#4e3420","#4a3424","#3a2a20","#7a4b2a"]),ai=new Map,ia=(e,t)=>{if(!ai.has(e)){let a=t();a.index&&(a=a.toNonIndexed()),ai.set(e,a)}return ai.get(e)},ni=e=>(e=e.index?e.toNonIndexed():e,e.computeVertexNormals(),e),ri=()=>new U,X=ri(),Te=ri(),hn=ri(),wa=new it,dn=new Ct,ii=new qe,si=new Y,Pc=new U(0,1,0),sa=class{constructor(t=!1){this.lo=t,this.t=null,this.mono=null,this.p=[],this.n=[],this.c=[],this.a=[],this.leafP=[],this.leafN=[],this.leafC=[],this.leafA=[],this.m=new qe,this.stack=[]}push(t=0,a=0,s=0,n=0,i=1,l=0,h=0){return this.stack.push(this.m.clone()),this.m.multiply(ii.compose(X.set(t,a,s),wa.setFromEuler(dn.set(l,n,h,"YXZ")),Te.set(i,i,i))),this}pop(){return this.m=this.stack.pop(),this}tint(t){let a=Xi(t),s=this.t,n=typeof t=="string"?t.toLowerCase():"";if(this.mono){let i=Math.sqrt(a[0]*.3+a[1]*.6+a[2]*.1),l=Xi(this.mono),h=.74+.4*Math.min(1,i);return[l[0]*h,l[1]*h,l[2]*h,this.monoT??0]}return Ic.has(n)?s=2:Cc.has(n)&&s!==0&&(s=1),[...a,s??0]}add(t,a,s,n,i,l,h,d,f=0,p=0,o=0){let c=this.m.clone().multiply(ii.compose(X.set(s,n,i),wa.setFromEuler(dn.set(f,p,o,"YXZ")),Te.set(l,h,d))),r=si.getNormalMatrix(c),m=t.attributes.position,b=t.attributes.normal,[u,g,x,y]=this.tint(a);for(let v=0;v<m.count;v++)X.fromBufferAttribute(m,v).applyMatrix4(c),this.p.push(X.x,X.y,X.z),X.fromBufferAttribute(b,v).applyMatrix3(r).normalize(),this.n.push(X.x,X.y,X.z),this.c.push(u,g,x),this.a.push(0,0,y);return this}box(t,a,s,n,i=0,l=0,h=0,d=0,f=0,p=0){a=Math.abs(a),s=Math.abs(s),n=Math.abs(n);let o=Math.min(a,s,n);if(this.lo||o<.13)return this.add(ia("b",()=>ni(new va(1,1,1))),t,i,l+s/2,h,a,s,n,d,f,p);let c=Math.min(.07,o*.16),[r,m,b,u]=this.tint(t),g=this.m.clone().multiply(ii.compose(X.set(i,l+s/2,h),wa.setFromEuler(dn.set(d,f,p,"YXZ")),Te.set(1,1,1))),x=si.getNormalMatrix(g),y=[a/2,s/2,n/2],v=(_,w)=>{X.set(..._).applyMatrix4(g),this.p.push(X.x,X.y,X.z),X.set(...w).applyMatrix3(x).normalize(),this.n.push(X.x,X.y,X.z),this.c.push(r,m,b),this.a.push(0,0,u)},M=(_,w)=>{let E=Te.subVectors(new U(..._[1]),new U(..._[0])).cross(hn.subVectors(new U(..._[2]),new U(..._[0]))),R=E.x*w[0][0]+E.y*w[0][1]+E.z*w[0][2]>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let I of R)_[I]&&v(_[I],w[I])};for(let _=0;_<3;_++)for(let w of[-1,1]){let E=(_+1)%3,R=(_+2)%3,I=[0,0,0];I[_]=w,M([[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,z])=>{let N=[0,0,0];return N[_]=w*y[_],N[E]=S*(y[E]-c),N[R]=z*(y[R]-c),N}),[I,I,I,I]);for(let S of[-1,1]){let z=[0,0,0],N=[0,0,0];z[_]=w,N[E]=S;let D=(L,P)=>{let F=[0,0,0];return F[R]=P*(y[R]-c),L?(F[_]=w*y[_],F[E]=S*(y[E]-c)):(F[_]=w*(y[_]-c),F[E]=S*y[E]),F};M([D(1,-1),D(1,1),D(0,1),D(0,-1)],[z,z,N,N])}}for(let _ of[-1,1])for(let w of[-1,1])for(let E of[-1,1]){let R=[[_*y[0],w*(y[1]-c),E*(y[2]-c)],[_*(y[0]-c),w*y[1],E*(y[2]-c)],[_*(y[0]-c),w*(y[1]-c),E*y[2]]],I=[_,w,E],S=_*w*E>0?[0,1,2]:[0,2,1];for(let z of S)v(R[z],I)}return this}cyl(t,a,s,n,i=0,l=0,h=0,d=8,f=0,p=0,o=0){let c=Math.max(a,s)||1,r=Math.round(s/c*20)/20,m=Math.round(a/c*20)/20,b=d<=4?d:this.lo?Math.min(d,8):c<.12?Math.max(6,d):Math.max(12,Math.round(d*1.6));return this.add(ia(`c${b}|${m}|${r}`,()=>{let u=new aa(r,m,1,b);return b<=4?ni(u):u}),t,i,l+n/2,h,c,n,c,f,p,o)}ball(t,a,s,n,i=0,l=0,h=0,d=1,f=0,p=0,o=0){let c=Math.max(a,s??0,n??0),r=d<0||d===0&&c>.3&&!this.round?0:this.lo?1:c>.9?3:c>.16?2:1;return this.add(ia("s"+r+(d<0),()=>r===0?ni(new Bt(1,0)):Nc(r)),t,i,l,h,a,s??a,n??a,f,p,o)}rock(t,a,s,n,i=0,l=0,h=0,d=1,f=.22){let p=this.lo?1:Math.max(a,s,n)>.7?3:2;return this.add(ia(`r${p}|${d%7}|${f}`,()=>{let o=new Bt(1,p),c=o.attributes.position,r=d%7*5.1;for(let m=0;m<c.count;m++){X.fromBufferAttribute(c,m).normalize();let u=1+(Math.sin(X.x*3.1+r)*Math.cos(X.y*2.7-r)+Math.sin(X.z*4.3+r*2)*.7+Math.sin(X.x*9+X.y*7+r)*.25)*f,g=X.x*Math.cos(r)+X.z*Math.sin(r)+X.y*.4;g>.55&&(u*=.55/g*.3+.7),c.setXYZ(m,X.x*u,X.y*u,X.z*u)}return zc(o,.5)}),t,i,l,h,a,s,n,0,d*1.3,0)}ring(t,a,s,n=0,i=0,l=0,h=Math.PI/2,d=0,f=14){let p=this.lo?Math.min(12,f):Math.max(18,Math.round(f*1.5)),o=this.lo?5:s/a<.06?6:9;return this.add(ia(`t${p}|${o}|${(s/a).toFixed(2)}`,()=>new Ma(1,s/a,o,p)),t,n,i,l,a,a,a,h,d)}limb(t,a,s,n,i=n,l=6){if(Math.max(n,i)<.05||this.lo&&Math.max(n,i)<.2){X.set(...a),Te.set(...s);let b=hn.subVectors(Te,X),u=b.length()||.01,g=Math.max(n,i),x=Math.round(i/g*10)/10,y=Math.round(n/g*10)/10,v=this.lo?4:5,M=ia(`l${v}|${y}|${x}`,()=>new aa(x,y,1,v)),_=new Ct().setFromQuaternion(new it().setFromUnitVectors(Pc,b.normalize()),"YXZ");return this.add(M,t,(a[0]+s[0])/2,(a[1]+s[1])/2,(a[2]+s[2])/2,g,u,g,_.x,_.y,_.z)}let d=[s[0]-a[0],s[1]-a[1],s[2]-a[2]],f=Math.hypot(...d)||.01,p=d.map(b=>b/f),o=[],c=Math.max(n,i)<.17,r=this.lo?[0]:c?[.7]:[.35,.8],m=(b,u)=>[a[0]+p[0]*b,a[1]+p[1]*b,a[2]+p[2]*b,u,u];o.push(m(-n*.98,n*.12));for(let b of r)o.push(m(-n*Math.sqrt(1-(b*.95+.05)**2)*.98,n*(b*.95+.05)));o.push(m(0,n),m(f,i));for(let b of[...r].reverse())o.push(m(f+i*Math.sqrt(1-(b*.95+.05)**2)*.98,i*(b*.95+.05)));return o.push(m(f+i*.98,i*.12)),this.tube(t,o,this.lo?6:c?7:Math.max(9,l+3),{},p)}loft(t,a,s=14,n={}){return this.tube(t,a,this.lo?Math.max(6,Math.round(s*.55)):s,n,n.axis==="z"?[0,0,1]:n.axis==="x"?[1,0,0]:[0,1,0])}tube(t,a,s,n,i){let[l,h,d,f]=this.tint(t),p=Math.abs(i[1])>.9?[1,0,0]:[0,1,0],o=n.axis==="z",c,r;o?(c=[1,0,0],r=[0,1,0]):i[1]===1&&!i[0]?(c=[1,0,0],r=[0,0,1]):(X.set(...i).cross(Te.set(...p)).normalize(),c=[X.x,X.y,X.z],Te.set(...i).cross(X),r=[Te.x,Te.y,Te.z]);let m=a.length,b=[],u=n.sq||1,g=n.rough||0;for(let w=0;w<m;w++)for(let E=0;E<s;E++){let R=E/s*6.28319,I=Math.cos(R),S=Math.sin(R),[z,N,D,L,P=L,F]=a[w],V=1+(F??n.fold??0)*Math.cos(R*(n.n||6)+(n.ph||0)+(n.twist||0)*w)+(g?g*(Math.sin(R*3+w*1.7+(n.ph||0))+Math.sin(R*5-w*2.3))*.5:0),O=Math.sign(I)*Math.abs(I)**u*L*V,C=Math.sign(S)*Math.abs(S)**u*P*V;b.push([z+c[0]*O+r[0]*C,N+c[1]*O+r[1]*C,D+c[2]*O+r[2]*C])}let x=(w,E)=>b[Math.max(0,Math.min(m-1,w))*s+(E+s)%s],y=[],v=Math.sign((c[1]*r[2]-c[2]*r[1])*i[0]+(c[2]*r[0]-c[0]*r[2])*i[1]+(c[0]*r[1]-c[1]*r[0])*i[2])*Math.sign((a[m-1][0]-a[0][0])*i[0]+(a[m-1][1]-a[0][1])*i[1]+(a[m-1][2]-a[0][2])*i[2]||1);for(let w=0;w<m;w++)for(let E=0;E<s;E++)X.set(...x(w,E+1)).sub(Te.set(...x(w,E-1))),hn.set(...x(w+1,E)).sub(Te.set(...x(w-1,E))),X.cross(hn).multiplyScalar(v),X.lengthSq()<1e-14&&X.set(...i).multiplyScalar(w?1:-1),y.push([X.x,X.y,X.z]);let M=si.getNormalMatrix(this.m).clone(),_=(w,E)=>{X.set(...w).applyMatrix4(this.m),this.p.push(X.x,X.y,X.z),X.set(...E).applyMatrix3(M).normalize(),this.n.push(X.x,X.y,X.z),this.c.push(l,h,d),this.a.push(0,0,f)};for(let w=0;w<m-1;w++)for(let E=0;E<s;E++){let R=w*s+E,I=w*s+(E+1)%s,S=R+s,z=I+s;for(let N of v>0?[R,I,z,R,z,S]:[R,z,I,R,S,z])_(b[N],y[N])}for(let[w,E]of[[0,-1],[m-1,1]]){if(n.open||Math.max(a[w][3],a[w][4]??a[w][3])<.004)continue;let R=a[w].slice(0,3),I=Math.sign((a[m-1][0]-a[0][0])*i[0]+(a[m-1][1]-a[0][1])*i[1]+(a[m-1][2]-a[0][2])*i[2]||1)*E,S=i.map(z=>z*I);for(let z=0;z<s;z++){let N=b[w*s+z],D=b[w*s+(z+1)%s];for(let L of v*E>0?[R,N,D]:[R,D,N])_(L,S)}}return this}leaf(t,a,s,n,i,l,h,d,f=0,p=0,o=s,c=n-3,r=i){let[m,b,u]=this.tint(t),g=a%2*.5,x=Math.floor(a/2)*.5;wa.setFromEuler(dn.set(f,d,p,"YXZ"));for(let[y,v]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){X.set(y*l/2,a===3?v*h:(v-.5)*h,0).applyQuaternion(wa),X.x+=s,X.y+=n,X.z+=i,Te.set(X.x-o,(X.y-c)*.9+.6,X.z-r).normalize(),X.applyMatrix4(this.m),this.leafP.push(X.x,X.y,X.z),this.leafN.push(Te.x,Te.y,Te.z);let M=a===3?.55+v*.6:1;this.leafC.push(m*M,b*M,u*M),this.leafA.push(g+(y+1)/2*.5,x+v*.5,5)}return this}geo(){let t=new dt,a=(i,l,h)=>{let d=new Float32Array(i.length+l.length);return d.set(i),l.length&&d.set(l,i.length),new Pe(d,h)},s=this.p.length/3,n=this.leafP.length/3;return t.setAttribute("position",a(this.p,this.leafP,3)),t.setAttribute("normal",a(this.n,this.leafN,3)),t.setAttribute("color",a(this.c,this.leafC,3)),t.setAttribute("aux",a(this.a,this.leafA,3)),t.addGroup(0,s,0),n&&t.addGroup(s,n,1),t}};function Nc(e){let t=new Bt(1,e),a=t.attributes.position,s=t.attributes.normal;for(let n=0;n<a.count;n++)s.setXYZ(n,a.getX(n),a.getY(n),a.getZ(n));return t}function zc(e,t){e.computeVertexNormals();let a=e.attributes.position,s=e.attributes.normal,n=new Map,i=l=>`${a.getX(l).toFixed(3)},${a.getY(l).toFixed(3)},${a.getZ(l).toFixed(3)}`;for(let l=0;l<a.count;l++){let h=n.get(i(l))||n.set(i(l),[0,0,0]).get(i(l));h[0]+=s.getX(l),h[1]+=s.getY(l),h[2]+=s.getZ(l)}for(let l=0;l<a.count;l++){let h=n.get(i(l)),d=Math.hypot(...h)||1;X.set(s.getX(l)*t+h[0]/d*(1-t),s.getY(l)*t+h[1]/d*(1-t),s.getZ(l)*t+h[2]/d*(1-t)).normalize(),s.setXYZ(l,X.x,X.y,X.z)}return e}var ra=e=>()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},fn=e=>{let t=2166136261;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),16777619);return t>>>0};var Q=Math.PI,Oe=Q*2,K=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Je=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ne=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Sa=e=>Math.hypot(...e)||1e-6,Re=e=>ne(e,1/Sa(e)),as=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Z=(e,t,a)=>K(e,ne(Je(t,e),a)),A=(e,t,a)=>{let s=e.t;e.t=t,a(),e.t=s};function ce(e,t,a,s,n,i=1){e.lo&&(n=[n[0],Math.max(...n),n[n.length-1]]);let l=Je(s,a),h=Re(l),d=n.length-1,f=[],p=(o,c)=>[...K(a,ne(h,o)),c,c*i];f.push(p(-n[0]*.7,n[0]*.15)),f.push(p(-n[0]*.45,n[0]*.75)),n.forEach((o,c)=>f.push(p(Sa(l)*c/d,o))),f.push(p(Sa(l)+n[d]*.45,n[d]*.75)),f.push(p(Sa(l)+n[d]*.7,n[d]*.15)),e.tube(t,f,e.lo?5:Math.max(...n)>.16?10:7,{},h)}function te(e,t,a,s){e.lo&&(s=s.filter((m,b)=>b%2===0),a=a.filter((m,b)=>b%2===0));let n=e.lo?5:Math.max(...s)>.16?11:8,i=a.length,l=e.tint(t),h=[],d=[],f=e.m.elements,p=Math.hypot(f[0],f[1],f[2]),o=[Je(a[0],ne(Re(Je(a[1],a[0])),s[0]*.6)),...a,K(a[i-1],ne(Re(Je(a[i-1],a[i-2])),s[i-1]*.7))],c=[s[0]*.15,...s,s[i-1]*.15],r=null;for(let m=0;m<o.length;m++){let b=Re(Je(o[Math.min(o.length-1,m+1)],o[Math.max(0,m-1)])),u=r||(Math.abs(b[0])<.9?[1,0,0]:[0,0,1]);r=Re(Je(u,ne(b,as(u,b))));let g=[b[1]*r[2]-b[2]*r[1],b[2]*r[0]-b[0]*r[2],b[0]*r[1]-b[1]*r[0]];for(let x=0;x<n;x++){let y=x/n*Oe,v=K(ne(r,Math.cos(y)),ne(g,Math.sin(y))),M=K(o[m],ne(v,c[m]));h.push([f[0]*M[0]+f[4]*M[1]+f[8]*M[2]+f[12],f[1]*M[0]+f[5]*M[1]+f[9]*M[2]+f[13],f[2]*M[0]+f[6]*M[1]+f[10]*M[2]+f[14]]),d.push([(f[0]*v[0]+f[4]*v[1]+f[8]*v[2])/p,(f[1]*v[0]+f[5]*v[1]+f[9]*v[2])/p,(f[2]*v[0]+f[6]*v[1]+f[10]*v[2])/p])}}for(let m=0;m<o.length-1;m++)for(let b=0;b<n;b++){let u=m*n+b,g=m*n+(b+1)%n,x=u+n,y=g+n;for(let v of[u,g,y,u,y,x])e.p.push(...h[v]),e.n.push(...d[v]),e.c.push(l[0],l[1],l[2]),e.a.push(0,0,l[3])}}function bn(e,t,a,s,n,i){te(e,t,[a,Z(a,s,.3),Z(a,s,.72),s,Z(s,n,.3),Z(s,n,.72),n],[i[0],i[1],(i[1]+i[2])/2,i[2],i[3],(i[3]+i[4])/2,i[4]])}function un(e,t,a,s,n){let i=Je(t,e),l=Sa(i),h=Re(i);l=Math.min(l,(a+s)*.999);let d=(a*a-s*s+l*l)/(2*l),f=Math.sqrt(Math.max(0,a*a-d*d)),p=Re(Je(n,ne(h,as(n,h))));return[K(K(e,ne(h,d)),ne(p,f)),K(e,ne(h,l))]}function li(e,t,a,s,n,i,l){if(e.lo)return e.ball(t,n*.13,n*.15,n*.13,...a);let h=Re(s),d=Math.abs(h[1])>.97?[1,0,0]:Re([-h[2],0,h[0]]),f=Re([d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]]);f[1]>0&&(f=ne(f,-1)),e.ball(t,.09*n,.11*n,.09*n,...K(a,ne(h,.05*n)));for(let o=0;o<4;o++){let c=K(K(a,ne(h,.09*n)),ne(d,(o-1.5)*.055*n)),r=K(c,K(ne(h,.1*n),ne(f,(l?.07:.02)*n))),m=K(r,K(ne(h,(l?-.02:.08)*n),ne(f,(l?.09:.03)*n)));e.limb(t,c,r,.032*n,.028*n,5),e.limb(i||t,r,m,.028*n,(i?.006:.022)*n,5)}let p=K(a,ne(d,-.09*n));e.limb(t,p,K(p,K(ne(h,.13*n),ne(f,.1*n))),.04*n,.028*n,5)}function Dc(e,t,a,s){let{feet:n="boot",B:i,F:l}=t,h=l.fs,d=a[2],f=a[0];if(n==="boot")A(e,1,()=>{e.loft(t.boot||"#3f2c1c",[[f,.15*h,d-.2*h,.13*h,.15*h],[f,.19*h,d+.02,.17*h,.19*h],[f,.12*h,d+.34*h,.18*h,.12*h],[f,.08*h,d+.56*h,.13*h,.08*h],[f,.06*h,d+.62*h,.03,.02]],10,{axis:"z"}),ce(e,t.boot||"#3f2c1c",a,[f,a[1]+.42*h,d],[.15*i*h,.19*i*h])});else if(n==="hoof")A(e,0,()=>e.loft("#2a221c",[[f,0,d+.08,.19*h,.23*h],[f,.14*h,d+.06,.16*h,.19*h],[f,.3*h,d,.1*h,.11*h]],9));else{e.loft(t.skin,[[f,.11*h,d-.14*h,.1*h,.1*h],[f,.13*h,d+.06,.15*h,.13*h],[f,.08*h,d+.3*h,.17*h,.08*h]],10,{axis:"z"});let p=n==="web";for(let o=-1;o<=1;o++){let c=[f+(o*(p?.24:.12)+s*(p?.05:0))*h,.04,d+(.62-Math.abs(o)*.08)*h];e.limb(t.skin,[f+o*.08*h,.08*h,d+.24*h],c,.07*h,.035*h,5),!e.lo&&!p&&A(e,0,()=>e.limb("#2c261e",c,[c[0]+o*.03,.01,c[2]+.12*h],.03*h,.004,5)),p&&e.ball(t.skin,.06*h,.035,.08*h,...c)}if(p&&!e.lo)for(let o of[-1,1])De(e,T(t.skin,"#d8a070",.25),[f,.09,d+.2*h],[f+s*.05+o*.24*h,.05,d+.54*h],[f,.06,d+.62*h])}}function De(e,t,a,s,n){let i=e.tint(t),l=Re([(s[1]-a[1])*(n[2]-a[2])-(s[2]-a[2])*(n[1]-a[1]),(s[2]-a[2])*(n[0]-a[0])-(s[0]-a[0])*(n[2]-a[2]),(s[0]-a[0])*(n[1]-a[1])-(s[1]-a[1])*(n[0]-a[0])]),h=e.m.elements,d=o=>[h[0]*o[0]+h[4]*o[1]+h[8]*o[2]+h[12],h[1]*o[0]+h[5]*o[1]+h[9]*o[2]+h[13],h[2]*o[0]+h[6]*o[1]+h[10]*o[2]+h[14]],f=Math.hypot(h[0],h[1],h[2]),p=o=>[(h[0]*o[0]+h[4]*o[1]+h[8]*o[2])/f,(h[1]*o[0]+h[5]*o[1]+h[9]*o[2])/f,(h[2]*o[0]+h[6]*o[1]+h[10]*o[2])/f];for(let[o,c]of[[[a,s,n],1],[[a,n,s],-1]])for(let r of o)e.p.push(...d(r)),e.n.push(...p(ne(l,c))),e.c.push(i[0],i[1],i[2]),e.a.push(0,0,i[3])}function re(e,t){let a=t.H,s=a/6,n=t.B??1,i=t.lean||0,l=t.squat||0,h=t.legs||1,d=t.arms||1,f=t.skin,p=t.skinT??4,o=3.05*s*h*(1-l*.42),c=(t.torso||1)*1.85*s,r=o+c*Math.cos(Math.min(1.3,i)),m=c*Math.sin(Math.min(1.3,i))-i*.45*s,b=[0,o,-i*.45*s],u=[0,r,m],g=[0,r+.3*s*Math.cos(i*.7),m+.3*s*Math.sin(i*.7)+.02*s],x=(t.sh??.7)*s*(.55+n*.45),y=K(g,[0,.14*s,(t.jut||0)*s+.02*s]),v={fs:s*(t.footS||1)},M={H:a,u:s,B:n,hip:b,chest:u,neck:g,head:y,sh:x,hipY:o,lean:i,shoulder:[],elbow:[],hand:[],knee:[],ankle:[],F:v},_=(w,E,R,I=0)=>{let S=Z(b,u,w);return[S[0],S[1],S[2]+I*s+Math.sin(Q*Math.min(1,w))*(t.hump||0)*-.2*s,E*s*n,R*s*n]};M.rings=[_(-.12,.26,.22),_(0,.45,.33),_(.22,.4*(t.waist||1),.29*(t.waist||1)),_(.45,.47,.34,.02),_(.7,.6*(t.ribs||1),.4,.03),_(.9,.66,.39),_(1.02,.57,.31,-.02),[...Z(u,g,.6),.22*s*(t.neckR||1),.22*s*(t.neckR||1)],[...Z(g,y,.9),.18*s*(t.neckR||1),.18*s*(t.neckR||1)]],t.hidden||A(e,t.torsoT??(t.torsoC?3:p),()=>e.loft(t.torsoC||f,M.rings,18,{sq:.9})),!t.torsoC&&t.muscle&&!e.lo&&A(e,p,()=>{for(let E of[-1,1])e.ball(f,.26*s*n,.2*s*n,.2*s*n,E*x*.6,u[1]+.02,u[2]-.08*s);let w=Z(b,u,.8);e.limb(T(f,"#000",.12),[0,w[1]+.25*s,w[2]+.39*s*n],[0,w[1]-.6*s,w[2]+.33*s*n],.014*s,.01*s)});for(let w of[-1,1]){let E=w>0?0:1,R=K(b,[w*.26*s*n,-.05*s,0]),I=t.stance||.36,S=t.feetAt?ne(t.feetAt[E],a):[w*I*s*(.6+n*.4),.3*s,.02*s],z=1.45*s*h,N=1.45*s*h,D,L;if(t.hidden){let P=(3.05*s*h-.3*s)*.505;[D,L]=un(R,S,P,P,[w*(t.splay||.18),0,1]),M.knee[E]=D,M.ankle[E]=L}else if(t.hock){let P=K(S,[0,.6*s*h,-.32*s]);[D]=un(R,P,z*.92,N*.78,[w*.25,0,1]),M.knee[E]=D,M.ankle[E]=S,A(e,t.legT??(t.legC?3:p),()=>bn(e,t.legC||f,R,D,P,[.3*s*n,.3*s*n,.18*s*n,.17*s*n,.12*s*n])),A(e,p,()=>ce(e,t.shinC||f,P,S,[.13*s*n,.1*s*n]))}else{let P=(3.05*s*h-.3*s)*.505;[D,L]=un(R,S,P,P,[w*(t.splay||.18),0,1]),M.knee[E]=D,M.ankle[E]=L,A(e,t.legT??(t.legC?3:p),()=>bn(e,t.legC||f,R,D,L,[.29*s*n,.29*s*n,.17*s*n,.2*s*n,.11*s*n])),t.shinC&&A(e,3,()=>ce(e,t.shinC,Z(D,L,.12),L,[.18*s*n,.2*s*n,.14*s*n,.11*s*n]))}t.hidden||Dc(e,{...t,B:n,F:v},M.ankle[E],w)}for(let w of[-1,1]){let E=w>0?0:1,R=K(u,[w*x,-.04*s,-.02*s]),I=typeof t.hands?.[E]=="function"?t.hands[E](M):t.hands?.[E]?ne(t.hands[E],a):[R[0]+w*.22*s,R[1]-1.95*s*d,R[2]+.18*s],[S,z]=un(R,I,1.08*s*d,1.05*s*d,t.elbow?t.elbow[E]:[w*.6,-.2,-1]),N=n*(t.armB||1);M.shoulder[E]=R,M.elbow[E]=S,M.hand[E]=z;let D=K(R,[-w*.2*s*N,-.06*s,0]),L=[.19*s*N,.23*s*N,.135*s*N,.16*s*N,.08*s*N];t.hidden||(t.sleeve&&!t.long?(A(e,t.sleeveT??3,()=>bn(e,t.sleeve,D,Z(D,S,.5),S,[L[0],L[1]*1.08,L[1]*1.02,L[1]*.9,L[2]*1.1])),A(e,p,()=>ce(e,f,S,z,[L[2],L[3],L[4]*1.3,L[4]]))):A(e,t.sleeve?t.sleeveT??3:p,()=>bn(e,t.sleeve||f,D,S,z,L)),t.noHands||A(e,p,()=>li(e,t.handC||f,z,t.grips?.[E]?[0,-.3,1]:Re(Je(z,S)),s*(t.handS||1)*(.7+n*.3),t.claw,t.grips?.[E])))}return M}function ee(e,t,a,s,n=4,i=0){e.push(t.head[0],t.head[1]-.1*t.u,t.head[2],0,a*t.u,i),A(e,n,s),e.pop()}var Ke=(e,t,a,s,n,i,l,h)=>{if(e.lo){i&&A(e,6,()=>e.ball(i,n*.8,n*.8,n*.5,t,a,s+n*.3));return}A(e,7,()=>e.ball(l||i,n,n,n*.8,t,a,s)),l&&A(e,7,()=>e.ball(i,n*(h?.25:.55),n*(h?.8:.55),n*.4,t*1.03,a,s+n*.6))},B=e=>{for(let t of[-1,1])e(t)},Gt=(e,t,a,s,n)=>e.limb(t,a,K(a,s),n,.004,5),Fe=(e,t,a,s,n,i,l,h="#e8e0c4")=>{e.lo||A(e,0,()=>{for(let d=0;d<i;d++){let f=d/(i-1)-.5;e.cyl(h,l?n*.28:0,l?0:n*.28,n,f*s,t,a-Math.abs(f)*s*.5,5)}})};function Ze(e,t,a={}){let s=a.w||1,n=a.jaw||1;e.loft(t,[[0,-.02,0,.15*s*n,.16],[0,.06,.07,.19*s*n,.2],[0,.16,.06,.25*s*n,.25],[0,.3,.03,.29*s,.3],[0,.46,.01,.31*s,.32],[0,.62,-.02,.32*s,.34],[0,.76,-.05,.28*s,.31],[0,.87,-.06,.17*s,.2],[0,.92,-.06,.03,.04]],16),!(e.lo||a.noNose)&&e.limb(t,[0,.5,.3],[0,.34,.38+(a.nose||0)],.03,.055)}var ft=(e,t,a,s,n,i=.09)=>B(l=>e.loft(t,[[l*.28,a-.04,0,.03,i],[l*(.28+s*.45),a+n*.4,-.04,.025,i*1.15],[l*(.28+s),a+n,-.1,.006,.012]],8)),ze="#6a4a2a",He="#9aa0a4";function Ue(e,t,a,s=He){A(e,1,()=>e.cyl(ze,.05,.045,a,t[0],Math.max(.05,t[1]-a*.55),t[2]+.04,7));let n=Math.max(.05,t[1]-a*.55)+a;A(e,2,()=>e.loft(s,[[t[0],n-.1,t[2]+.04,.06,.06],[t[0],n+.12,t[2]+.04,.14,.03],[t[0],n+.35,t[2]+.04,.1,.025],[t[0],n+.75,t[2]+.04,.004,.004]],7))}function ye(e,t,a,s=0,n=.5,i=0){e.push(t[0],t[1],t[2]+.05,0,1,n,i),A(e,2,()=>e.loft("#b8bcc2",[[0,.18,0,.09,.02],[0,a*.4,s*.1,.08+s*.03,.018],[0,a*.75,s*.28,.07+s*.08,.015],[0,a,s*.55,.004,.004]],6,{sq:1.3})),A(e,2,()=>e.box("#8a6a30",.4,.07,.1,0,.12,0)),A(e,1,()=>e.cyl("#3a2a1c",.045,.045,.32,0,-.18,0,7)),e.pop()}function ns(e,t){e.push(t[0],t[1],t[2]+.05,0,1,.7),A(e,1,()=>e.cyl(ze,.045,.05,1.9,0,-.4,0,7)),A(e,2,()=>{e.ball("#5a5c60",.17,.2,.17,0,1.55,0);for(let a=0;a<6;a++)e.box("#5a5c60",.05,.32,.38,0,1.4,0,0,a*Q/6)}),e.pop()}function gt(e,t,a=3,s="#5e4228"){A(e,1,()=>ce(e,s,K(t,[0,-.35,0]),K(t,[.2,a*.72,a*.25]),[.08,.1,.17,.28,.24]))}function Ye(e,t,a,s="#7a4b2a",n=He,i=-.2){e.push(t[0]-.06,t[1]+.12,t[2]+.2,i,1),A(e,1,()=>e.loft(s,[[0,0,-.03,a*.98,a*.98],[0,0,.04,a,a],[0,0,.1,a*.72,a*.72],[0,0,.15,a*.3,a*.3]],18,{axis:"z"})),A(e,2,()=>{e.ring("#8a6a30",a*.96,.05,0,0,.04,0,0,18),e.ball(n,a*.22,a*.22,.14,0,0,.15)}),e.pop()}var zt=(e,t,a,s)=>{A(e,1,()=>e.cyl(ze,.055,.045,a,t[0],.05,t[2]+.04,7)),s&&s(t[0],a+.1,t[2]+.04)},j=(e,t)=>{let a=e.rings,s=Z(e.hip,e.chest,t),n=1;for(;n<a.length-2&&a[n][1]<s[1];)n++;return{p:s,rx:a[n][3],rz:a[n][4]}};function $(e,t,a,s="#4a3424",n=1.1,i=.17){let l=j(t,a);return A(e,1,()=>e.loft(s,[[l.p[0],l.p[1]-i/2,l.p[2],l.rx*n,l.rz*n],[l.p[0],l.p[1]+i/2,l.p[2],l.rx*n,l.rz*n]],16,{open:1})),l}function ie(e,t,a,s,n=1.25,i=.18,l=3,h=.07){let d=j(t,i);A(e,l,()=>e.loft(a,[[0,s,d.p[2]*.5,d.rx*n*1.18,d.rz*n*1.2,h],[0,(s+d.p[1])/2,d.p[2]*.8,d.rx*(1+n)*.57,d.rz*(1+n)*.6,h*.7],[0,d.p[1],d.p[2],d.rx*1.08,d.rz*1.08,.01]],22,{n:9,open:1}))}function bt(e,t,a,s,n=3,i=1.09){A(e,n,()=>e.loft(a,t.rings.slice(1,7).map(l=>[l[0],l[1],l[2],l[3]*i,l[4]*i]),18,{sq:.9,open:1})),ie(e,t,a,s,1.22,.15,n)}function xe(e,t,a,s=2,n=1.12){A(e,s,()=>e.loft(a,t.rings.slice(2,7).map(i=>[i[0],i[1],i[2],i[3]*n,i[4]*n]),18,{sq:.88,open:1}))}function wt(e,t,a,s=.12,n=.98,i=8,l=18){e.lo||A(e,2,()=>{for(let h=0;h<i;h++){let d=j(t,s+(n-s)*h/(i-1));for(let f=0;f<l;f++){let p=(f+h%2/2)/l*Oe,o=Math.sin(p),c=Math.cos(p),r=d.rx*Oe/l*.72;e.box(f%3?a:T(a,"#e0a060",.18),r,r,.05,d.p[0]+o*d.rx*1.15,d.p[1]-r/2,d.p[2]+c*d.rz*1.15,0,p,Q/4)}}})}function xt(e,t,a,s,n=14){let i=j(t,.06),l=i.p[1]-s;A(e,1,()=>{for(let h=0;h<n;h++){let d=h/n*Oe;e.box(a,i.rx*.34,l,.05,i.p[0]+Math.sin(d)*i.rx*1.2,s,i.p[2]+Math.cos(d)*i.rz*1.25,-.1,d)}})}function Be(e,t,a,s=.5){let n=t.chest,i=t.B,l=t.u;A(e,3,()=>e.loft(a,[[0,s,n[2]-.75*l*i,.8*l*i,.14,.13],[0,(s+n[1])*.52,n[2]-.66*l*i,.72*l*i,.11,.09],[0,n[1]-.3*l,n[2]-.5*l*i,.72*l*i,.1,.03],[0,n[1]+.2*l,n[2]-.24*l,.55*l*i,.14,0]],18,{n:8}))}function st(e,t,a,s=1){let n=j(t,.85),i=j(t,.12);if(A(e,1,()=>{B(l=>{e.limb(a,[l*n.rx*.72,n.p[1]+.1,n.p[2]+n.rz*.9],[0,j(t,.5).p[1],j(t,.5).p[2]+j(t,.5).rz*1.04],.06,.06),e.limb(a,[0,j(t,.5).p[1],j(t,.5).p[2]+j(t,.5).rz*1.04],[-l*i.rx*.8,i.p[1],i.p[2]+i.rz*.8],.06,.06)})}),$(e,t,.12,a,1.12,.2),!e.lo)for(let l=0;l<3*s;l++){let h=-1.1+l*1.1;A(e,1,()=>e.box(T(a,"#c0a070",.3),.2,.26,.14,Math.sin(h)*i.rx*1.25,i.p[1]-.34,i.p[2]+Math.cos(h)*i.rz*1.25,0,h))}}function St(e,t,a,s,n=.03){let i=t.chest,l=t.u,h=t.B;A(e,3,()=>{if(e.loft(a,[[0,n,0,.9*l*h,.76*l*h,.1],[0,t.hipY*.3,0,.72*l*h,.6*l*h,.08],[0,t.hipY*.72,t.hip[2],.57*l*h,.44*l*h,.045],...t.rings.slice(1,7).map((d,f)=>[d[0],d[1],d[2],d[3]*1.14,d[4]*1.18,f<2?.02:0])],26,{n:9}),s){let d=j(t,.2);e.loft(s,[[0,d.p[1]-.1,d.p[2],d.rx*1.2,d.rz*1.24],[0,d.p[1]+.1,d.p[2],d.rx*1.2,d.rz*1.24]],18,{open:1}),e.lo||e.limb(s,[0,d.p[1],d.p[2]+d.rz*1.24],[0,.1,.8*l*h],.08,.1)}})}function mn(e,t,a,s,n,i=1,l=!1){e.lo&&(s=s/3|0);let h=i*9301,d=()=>(h=(h*9301+49297)%233280)/233280;A(e,4,()=>{for(let f=0;f<s;f++){let p=.05+d()*.9,o=j(t,p),c=l?(d()-.5)*1.6:d()*Oe,r=n*(.5+d());e.ball(a,r,r*1.2,r*.5,o.p[0]+Math.sin(c)*o.rx*.93,o.p[1],o.p[2]+Math.cos(c)*o.rz*.93,0,0,c)}})}function hi(e,t,a,s,n){e.lo||A(e,4,()=>{[[t.shoulder[0],t.elbow[0]],[t.shoulder[1],t.elbow[1]],[t.elbow[0],t.hand[0]],[t.elbow[1],t.hand[1]],[t.hip,t.knee[0]],[t.hip,t.knee[1]]].forEach(([l,h],d)=>{for(let f=0;f<s;f++){let p=Z(l,h,.25+f*.6/s),o=d*2.1+f*2.4;e.ball(a,n,n*1.3,n,p[0]+Math.sin(o)*n*2.4,p[1],p[2]+Math.cos(o)*n*2.4)}})})}function Ta(e,t,a,s,n){let i=a;s.forEach((l,h)=>{let d=K(a,l);ce(e,t,i,d,[n[h],n[h+1]]),i=d})}var rt=["#b98a62","#a5754e","#8f6242","#c49a74"],ut=["#181210","#2a1c12","#3a2416"],Fc=["#6b4a2e","#4a5560","#7a3b2e","#50603a","#8a7a58","#3f3a4c"];function Ji(e,t){let a=t.col(t.pick(["#64341f","#572c1c","#6e3a20","#4e2a1c"])),s=t.role,n=t.pick(["#c8b48a","#8a3a2a","#3f4a5c","#6a5a3a","#d8ccb0"]),i=s==="robe",l=!i&&!t.lead&&s!=="war"&&t.R()<.45,h=i?null:l?t.pick(["club","mattock","mace",null]):t.pick(["sword","halberd","trident","staff",null]),d=re(e,{H:l?9.1:9,B:l?1.45:1.34,skin:a,muscle:!0,stance:.5,lean:l?.28:0,squat:l?.12:0,arms:l?1.2:1,jut:l?.16:0,legC:i?n:void 0,sleeve:i?n:void 0,long:i,feet:"bare",hands:[h||i?[.2,l?.36:i?.5:.45,.12]:null,null],grips:[!!h||i,!1]});i?(St(e,d,n,"#d0a850",.1),zt(e,d.hand[0],9.4,(p,o,c)=>A(e,2,()=>e.ring("#c9a040",.3,.06,p,o+.2,c,0)))):l?(ie(e,d,t.pick(["#4a3424","#5a4632","#6a5a3a"]),d.hipY*.62,1.15,.1,3,.16),$(e,d,.12,"#2e2016",1.18,.3),t.R()<.35&&Ye(e,d.hand[1],1.7,"#5a3a22")):(s==="war"||t.lead||t.R()<.55?(xe(e,d,"#6a6c72",2,1.1),wt(e,d,"#8a8e94",.2,.95,8,20),ie(e,d,"#5a5c62",d.hipY*.68,1.2,.1,2),xt(e,d,"#4a3424",d.hipY*.66,14),(t.lead||t.R()<.5)&&B(o=>A(e,2,()=>{e.ball("#8a6a34",.42,.28,.46,o*(d.sh+.06),d.chest[1],d.chest[2]),e.ball("#8a6a34",.33,.2,.37,o*(d.sh+.24),d.chest[1]-.24,d.chest[2],1,0,0,-o*.4)}))):(t.R()<.5?bt(e,d,n,d.hipY*.66):ie(e,d,n,d.hipY*.62,1.25,.16),st(e,d,"#4a3424",1)),$(e,d,.12,"#2e2016",1.2,.28),A(e,2,()=>e.box("#c9a040",.46,.36,.08,0,j(d,.12).p[1]-.18,j(d,.12).p[2]+j(d,.12).rz*1.2)),B(o=>{let c=o>0?0:1;A(e,2,()=>ce(e,"#8a6a34",Z(d.elbow[c],d.hand[c],.35),Z(d.elbow[c],d.hand[c],.82),[.3,.22]))})),t.lead&&Be(e,d,"#6a1f1a",.8);let f=d.hand[0];h==="sword"&&ye(e,f,5,.15),h==="staff"&&(A(e,1,()=>e.cyl(ze,.09,.09,9,f[0],.1,f[2]+.05,8)),A(e,2,()=>{for(let p of[.1,8.7])e.cyl("#5a5c60",.14,.14,.5,f[0],p,f[2]+.05,8)})),(h==="halberd"||h==="trident")&&(A(e,1,()=>e.cyl(ze,.09,.08,9.4,f[0],.1,f[2]+.05,8)),A(e,2,()=>{if(h==="trident"){e.box(He,1,.12,.1,f[0],9.4,f[2]+.05);for(let p of[-.45,0,.45])e.limb(He,[f[0]+p,9.45,f[2]+.05],[f[0]+p,10.4+(p?0:.25),f[2]+.05],.07,.006)}else e.limb(He,[f[0],9.4,f[2]+.05],[f[0],10.7,f[2]+.05],.1,.006),e.loft(He,[[f[0],8.6,f[2]+.1,.05,.08],[f[0],8.9,f[2]+.55,.03,.55],[f[0],9.5,f[2]+.5,.02,.45],[f[0],9.7,f[2]+.15,.03,.08]],8),e.limb(He,[f[0],9.1,f[2]],[f[0],9.25,f[2]-.55],.1,.008)})),h==="club"&&gt(e,f,3.8),h==="mace"&&(e.push(f[0],f[1],f[2]+.05,0,1.5,.6),A(e,1,()=>e.cyl(ze,.07,.08,1.9,0,-.4,0,7)),A(e,2,()=>e.ball("#5a5c60",.26,.3,.26,0,1.6,0)),e.pop()),h==="mattock"&&(A(e,1,()=>e.cyl(ze,.09,.09,5,f[0],f[1]-2.2,f[2]+.05,8)),A(e,2,()=>B(p=>e.limb("#5a5c60",[f[0],f[1]+2.7,f[2]+.05],[f[0]+p*1.1,f[1]+(p>0?2.3:2.5),f[2]+.05],.17,p>0?.02:.12)))),ee(e,d,.97,()=>{Ze(e,a,{w:1.02,jaw:l?1.45:1.22,nose:.02}),e.box(T(a,"#000",.15),l?.6:.52,l?.15:.09,l?.2:.14,0,l?.49:.5,.24),B(p=>{Ke(e,p*.12,.45,.29,.06,"#050404")}),ft(e,a,.44,.16,.08),e.lo||(e.box(T(a,"#000",.45),.24,.035,.05,0,.2,.3),t.lead&&A(e,2,()=>e.ring("#c9a040",.34,.03,0,.68,-.02)))})}function Uc(e,t){let a=t.col(t.pick(["#6e4430","#5e3a2a","#7a5038"])),s=re(e,{H:9,B:1.5,skin:a,muscle:!0,lean:.72,squat:.5,legs:.86,arms:1.45,stance:.58,splay:.45,hump:1.4,jut:.3,sh:.86,armB:1.2,handS:1.6,feet:"bare",claw:"#2a1c14",hands:[n=>[n.sh+.7,1.1,n.chest[2]+.5],n=>[-n.sh-.7,1.1,n.chest[2]+.5]],elbow:[[1,0,-.4],[-1,0,-.4]]});A(e,3,()=>ie(e,s,"#3f3226",s.hipY*.55,1.1,.05,3,.14)),e.lo||A(e,8,()=>{for(let n=0;n<16;n++){let i=j(s,.5+n%4*.15),l=Q+(n/16-.5)*2.4,h=[Math.sin(l)*i.rx,i.p[1]+n%3*.1,i.p[2]+Math.cos(l)*i.rz];e.limb(T(a,"#000",.5),h,K(h,[Math.sin(l)*.2,-.45,Math.cos(l)*.35]),.08,.008)}}),ee(e,s,.9,()=>{Ze(e,a,{w:1.08,jaw:1.5,noNose:!0}),e.ball(a,.2,.13,.14,0,.28,.32),e.box(T(a,"#000",.2),.6,.13,.2,0,.47,.24),B(n=>{Ke(e,n*.11,.42,.31,.045,"#0a0504"),e.lo||e.ball("#120804",.03,.025,.03,n*.06,.29,.45)}),ft(e,a,.42,.22,.1),e.box("#2a0e08",.34,.07,.06,0,.13,.3),Fe(e,.11,.33,.3,.11,4,1)},4,-.1)}function is(e,t){let a=/giant/.test(t.n),s=t.col(a&&/frost/.test(t.n)?"#a8bcd0":t.pick(["#9a8460","#8a7452","#a88a68"])),n=a?12:9,i=re(e,{H:n,B:1.55,skin:s,muscle:!0,waist:1.35,lean:.12,stance:.55,feet:"bare",hands:[[.2,.42,.12],null],grips:[!0,!1]});ie(e,i,"#5a4228",i.hipY*.55,1.25,.2,3,.14),$(e,i,.2,"#2e2016",1.18,.3),st(e,i,"#3f2c1c",0),/frost/.test(t.n)&&Be(e,i,"#d8d4c8",1),gt(e,i.hand[0],n*.4),ee(e,i,.86,()=>{Ze(e,s,{w:1.1,jaw:1.4,nose:.03}),e.box(T(s,"#000",.15),.55,.1,.15,0,.5,.25),B(l=>Ke(e,l*.12,.45,.3,.05,"#3a2008","#d8c890")),ft(e,s,.42,.22,.1),Fe(e,.14,.3,.26,.15,2,1),a&&A(e,8,()=>e.loft("#d8d8d0",[[0,-.3,.2,.08,.06],[0,-.02,.24,.24,.14],[0,.16,.18,.3,.2]],10,{fold:.08,n:9}))})}function ss(e,t,a,s,n){A(e,9,()=>{e.loft(t,[[0,.2,-.28,.24,.2],[0,.25,-.02,.42,.24],[0,.24,.3,.43,.2],[0,.21,.62,.33,.15],[0,.2,.84,.19,.1],[0,.2,.9,.06,.04]],14,{axis:"z"}),e.loft(T(t,a,.12),[[0,.05,-.1,.32,.11],[0,.06,.3,.37,.09],[0,.09,.66,.26,.06],[0,.11,.84,.1,.03]],12,{axis:"z"})}),e.lo||e.loft("#5a1a12",[[-.4,.13,.28,.012,.02],[-.3,.13,.62,.014,.025],[0,.14,.88,.016,.03],[.3,.13,.62,.014,.025],[.4,.13,.28,.012,.02]],5),B(i=>{A(e,6,()=>e.ball(s,.07,.075,.07,i*.3,.4,.36)),e.lo||(e.ball("#08060a",.018,.07,.045,i*.355,.4,.385),e.box("#08060a",.03,.09,.02,i*.41,.25,-.02))}),Fe(e,.075,.82,.34,.07,6),e.lo||A(e,4,()=>{for(let i=0;i<9;i++){let l=i*2.4+n;e.ball(a,.045,.025,.065,Math.sin(l)*.25,.43-Math.abs(Math.sin(l))*.09,-.15+i*.1)}})}var rs=e=>({skin:e.col(e.pick(["#16151a","#1c1a1e","#14161a"])),fleck:e.pick(["#e8701a","#f0b020","#d85a14"])});function Ki(e,t){let{skin:a,fleck:s}=rs(t),n=/builder/.test(t.n),i=/chosen/.test(t.n),l=t.role==="robe"||/weaver|old|tongue/.test(t.n)?"robe":t.pick(["spear","spear",null]),h=re(e,{H:n?6:6.3,B:n?1.05:.92,skin:a,skinT:9,torso:1.2,legs:n?.9:.72,arms:1.14,squat:n?.1:.4,lean:n?.1:.22,splay:n?.2:.6,stance:n?.4:.6,feet:"web",sh:.58,neckR:1.5,handS:1.25,hands:[l?[.2,.42,.14]:null,null],grips:[!!l,!1]});if((i||!n)&&A(e,9,()=>e.loft(i?"#e8e2d0":T(a,"#c8a878",.35),h.rings.slice(1,8).map(d=>[0,d[1],d[2]+d[4]*.3,d[3]*.78,d[4]*.8]),14)),Ta(e,a,h.hip,[[0,-.6,-.75],[.15,-1.1,-1.3]],[.26,.15,.03]),mn(e,h,s,34,.075,t.seed+2),hi(e,h,s,3,.055),l==="robe")ie(e,h,t.pick(["#5a1a14","#3a2a4a","#8a5a18"]),h.hipY*.3,1.3,.12),st(e,h,"#7a6a48",0),zt(e,h.hand[0],6.4,(d,f,p)=>A(e,0,()=>e.ball("#8a9a78",.26,.26,.26,d,f+.1,p)));else{let d=t.pick(["spear","spear","javelins","club"]);if(st(e,h,"#5a4a30",1),n&&(xe(e,h,"#6a4a2a",1,1.14),xt(e,h,"#4a3020",h.hipY*.55,10)),l&&(d==="club"?gt(e,h.hand[0],2.4,"#6a5a40"):Ue(e,h.hand[0],7,d==="spear"?"#8a8478":"#b8bcc2")),l&&d==="club"&&!e.lo&&A(e,0,()=>{for(let f=0;f<9;f++){let p=f*2.3,o=h.hand[0][1]+.6+f*.1;e.cyl("#2a2628",.07,.004,.24,h.hand[0][0]+.1+Math.cos(p)*.2,o,h.hand[0][2]+.3+Math.sin(p)*.2,4,Math.sin(p)*1.4,0,-Math.cos(p)*1.4)}}),d==="javelins")for(let f=-1;f<2;f++){let p=[f*.2-.5,h.hip[1]+.2,h.chest[2]-.75],o=[f*.3+.5,h.chest[1]+1.6,h.chest[2]-.9];A(e,1,()=>e.limb(ze,p,o,.035,.03,5)),A(e,2,()=>e.limb("#8a8e94",o,K(o,ne(Re(Je(o,p)),.5)),.08,.004,5))}}e.lo||A(e,9,()=>{B(d=>{let f=d>0?0:1,p=h.hand[f],o=Re(Je(p,h.elbow[f]));for(let c=-1.5;c<=1.5;c++)e.ball(T(a,"#c8a878",.45),.055,.055,.055,p[0]+c*.08,p[1]+o[1]*.3,p[2]+o[2]*.3)}),e.ball(T(a,"#c8a878",.45),.3,.22,.24,0,h.head[1]-.18,h.head[2]+.2)}),ee(e,h,1.05,()=>ss(e,a,s,t.pick(["#e8c020","#ff8a18","#e8e040"]),t.seed))}function Lc(e,t){let{skin:a,fleck:s}=rs(t),n=t.pick(["spear",null,null]),i=re(e,{H:6.2,B:1.14,skin:a,skinT:9,torso:1.18,legs:.86,arms:1.25,squat:.92,lean:.95,splay:1.1,stance:.82,feet:"web",sh:.66,neckR:1.9,handS:1.45,hands:[n?l=>[l.sh+.55,2.2,l.chest[2]+.7]:l=>[l.sh+.2,.35,l.chest[2]+.6],l=>[-l.sh-.2,.35,l.chest[2]+.6]],grips:[!!n,!1]});A(e,9,()=>e.loft(T(a,"#d0a870",.4),i.rings.slice(1,8).map(l=>[0,l[1]-l[4]*.25,l[2]+l[4]*.28,l[3]*.8,l[4]*.72]),14)),Ta(e,a,i.hip,[[0,-.5,-.85],[.3,-.75,-1.6]],[.32,.18,.04]),mn(e,i,s,46,.09,t.seed+5),hi(e,i,s,4,.07),st(e,i,"#5a4a30",0),n&&Ue(e,i.hand[0],5.8,"#8a8478"),ee(e,i,1.28,()=>ss(e,a,s,"#f0a818",t.seed),4,.05)}function Oc(e,t){let a=t.col("#cfc4a4"),s=t.pick(["#3a8aff","#ff3a20","#38d868","#b048f0"]),n=re(e,{H:5.8,B:.34,skin:a,skinT:0,torso:1.1,legs:.95,arms:1.2,squat:.78,lean:.7,splay:1,stance:.7,feet:"web",sh:1.1,noHands:!1,handS:2.2,torsoC:"#1a1612",torsoT:0,hands:[[.26,.34,.2],[-.26,.34,.2]],muscle:!1});A(e,0,()=>{for(let i=0;i<(e.lo?3:6);i++){let l=j(n,.25+i*(e.lo?.27:.13));e.ring(a,.4-i*.012,.045,0,l.p[1],l.p[2],Q/2,0,14)}if(!e.lo)for(let i=0;i<9;i++){let l=j(n,i/8);e.ball(a,.09,.09,.09,0,l.p[1],l.p[2]-.2)}[n.knee,n.elbow].flat().forEach(i=>e.ball(a,.14,.14,.14,...i))}),ee(e,n,1.15,()=>{e.loft(a,[[0,.2,-.25,.22,.18],[0,.27,.05,.4,.2],[0,.25,.4,.36,.13],[0,.22,.75,.2,.07],[0,.22,.86,.05,.03]],12,{axis:"z"}),e.loft(a,[[-.34,.02,.15,.03,.03],[-.22,-.04,.55,.035,.035],[0,-.05,.76,.04,.04],[.22,-.04,.55,.035,.035],[.34,.02,.15,.03,.03]],6),B(i=>{e.ball("#0a0806",.12,.09,.12,i*.2,.39,.22),A(e,6,()=>e.ball(s,.065,.065,.065,i*.22,.42,.29))}),Fe(e,.1,.7,.36,.12,7)},0)}function Bc(e,t){let a=t.col(t.pick(["#4f6a32","#6a6a30","#3f5a40"])),s=T(a,"#e8d8a0",.55);if(A(e,9,()=>{e.loft(a,[[0,.55,-1.5,.25,.2],[0,.85,-1.1,.75,.55],[0,1.2,-.3,.95,.72],[0,1.45,.45,.85,.6],[0,1.55,1,.72,.42],[0,1.5,1.5,.48,.24],[0,1.45,1.72,.1,.06]],18,{axis:"z"}),e.loft(s,[[0,.45,-.9,.5,.25],[0,.62,0,.78,.4],[0,1,.8,.68,.34],[0,1.22,1.4,.42,.15]],12,{axis:"z"}),B(n=>{ce(e,a,[n*.6,1,-.9],[n*1.55,.95,-.1],[.3,.42,.2]),ce(e,a,[n*1.55,.95,-.1],[n*1.25,.25,-1.25],[.2,.18,.11]),ce(e,a,[n*.62,1.05,.75],[n*1.05,.7,.9],[.22,.17]),ce(e,a,[n*1.05,.7,.9],[n*.98,.1,1.35],[.17,.09]);for(let[i,l,h]of[[.98,1.35,1],[1.25,-1.25,1.5]])for(let d=-1;d<2;d++){let f=[n*(i+d*.28*h),.05,l+.45*h];e.limb(a,[n*i,.12,l],f,.07,.035),e.ball(a,.07,.05,.07,...f)}e.ball(a,.26,.26,.26,n*.46,1.98,.95),A(e,7,()=>e.ball("#e0c838",.2,.2,.15,n*.5,2.02,1.09)),e.ball("#100c08",.15,.05,.06,n*.52,2.02,1.23)})}),!e.lo){e.loft("#3a140e",[[-.66,1.38,1.05,.02,.02],[-.4,1.36,1.55,.025,.025],[0,1.37,1.74,.025,.025],[.4,1.36,1.55,.025,.025],[.66,1.38,1.05,.02,.02]],6);for(let n=0;n<14;n++){let i=n*2.4;e.ball(T(a,"#101008",.5),.12,.06,.14,Math.sin(i)*.62,1.85-Math.abs(Math.sin(i))*.28,-.7+n*.12)}}}function jc(e,t){let a=/bugbear|hobgoblin/.test(t.n),s=t.col(t.pick(["#b4983c","#a89038","#c0a44a","#9a8a34"])),n=t.pick(["#9a2a22","#2a5a8a","#6a2a6a","#2a6a42","#c8781c"]),i=t.pick(["#5a4a34","#3a3a44","#6a5a3a"]),l="#141010",h=/chef|cook/.test(t.n),d=/slave|prisoner/.test(t.n),f=t.role==="war",p=d?null:h?"cleaver":f?"spear":t.pick(["sword","club",null,null]),o=re(e,{H:a?6:4.1,B:1.02,skin:s,legs:.8,torso:1.1,arms:1.24,squat:.24,lean:.16,splay:.9,stance:.48,sh:.66,neckR:1.1,handS:1.2,legC:i,shinC:void 0,feet:d?"bare":"boot",boot:"#4a2e1a",hands:[p?[.22,.46,.14]:null,null],grips:[!!p,!1]});if(B(d?c=>A(e,4,()=>ce(e,s,o.knee[c>0?0:1],o.ankle[c>0?0:1],[.11,.1])):c=>A(e,3,()=>{let r=c>0?0:1;ce(e,i,o.knee[r],K(o.hip,[c*.24,-.12,0]),[.14,.27,.26])})),f)xe(e,o,"#6e6a58",2,1.1),xt(e,o,"#4a3424",o.hipY*.7,10);else if(d)ie(e,o,"#6a5a44",o.hipY*.66,1.2,.1,3,.12);else{if(xe(e,o,n,3,1.1),!e.lo){let c=j(o,.65);e.limb(T(n,"#f0d060",.7),[0,j(o,.9).p[1],j(o,.9).p[2]+j(o,.9).rz*1.12],[0,j(o,.3).p[1],j(o,.3).p[2]+j(o,.3).rz*1.14],.025,.025)}h&&ie(e,o,"#d8d2c0",o.hipY*.5,1.15,.2)}if($(e,o,.14,"#2e2016",1.16,.14),!e.lo){let c=j(o,.1);A(e,1,()=>{e.ball("#6a4a2a",.17,.2,.11,-c.rx*1.05,c.p[1]-.22,c.p[2]+c.rz*.8,1),e.ball("#4a3020",.18,.06,.12,-c.rx*1.05,c.p[1]-.08,c.p[2]+c.rz*.8,1),e.limb("#2e2016",[c.rx*.9,j(o,.95).p[1],j(o,.95).p[2]+j(o,.95).rz],[-c.rx*.8,c.p[1],c.p[2]+c.rz*1.15],.04,.04)}),A(e,2,()=>e.box("#b08a3c",.14,.14,.05,0,c.p[1]-.02,c.p[2]+c.rz*1.2)),B(r=>{let m=r>0?0:1;A(e,1,()=>e.limb("#3a2414",Z(o.elbow[m],o.hand[m],.6),Z(o.elbow[m],o.hand[m],.86),.1,.09))})}p==="spear"&&(Ue(e,o.hand[0],5.2),Ye(e,o.hand[1],.8)),p==="sword"&&ye(e,o.hand[0],1.7,.5),p==="club"&&gt(e,o.hand[0],1.6),p==="cleaver"&&A(e,2,()=>e.box("#a8acb2",.05,.55,.8,o.hand[0][0],o.hand[0][1],o.hand[0][2]+.3)),ee(e,o,a?1.1:1.28,()=>{if(Ze(e,s,{w:1.08,jaw:.92,nose:.08}),B(r=>{Ke(e,r*.125,.46,.29,.075,"#181004","#ffd83a"),e.lo||e.box(T(s,"#000",.35),.2,.045,.07,r*.13,.55,.3,0,0,r*.3)}),ft(e,s,.46,a?.35:.55,.2),!e.lo){for(let r=0;r<6;r++){let m=r*2.4+t.seed;e.ball(T(s,"#5a3a10",.4),.022,.022,.022,Math.sin(m)*.2,.2+r%4*.13,.28+Math.cos(m)*.03)}A(e,8,()=>B(r=>e.limb(l,[r*.26,.42,.12],[r*.36,.1,.16],.055,.012)))}e.box("#3a1c10",.26,.035,.05,0,.2,.3),Fe(e,.2,.31,.18,.05,4);let c=!f&&!d&&!h&&t.R()<.45;A(e,8,()=>e.loft(l,[[0,.3,-.2,.28,.14],[0,.56,-.14,.36,.27],[0,.76,-.08,.33,.32],[0,.92,-.06,.2,.22],[0,.97,-.06,.03,.04]],14,{fold:.05,n:11})),c&&A(e,3,()=>{let r=t.pick(["#9a2a22","#2a5a8a","#2a6a42","#c8a03a"]);e.cyl(r,.34,.05,.8,0,.74,-.07,14,-.18),e.ring("#d8b040",.33,.035,0,.77,-.07,Q/2-.18,0,14)}),h&&A(e,3,()=>e.loft("#e8e2d0",[[0,.74,-.05,.3,.3],[0,1.1,-.06,.38,.36],[0,1.26,-.06,.26,.25],[0,1.3,-.06,.03,.03]],14,{fold:.08,n:9})),f&&A(e,2,()=>e.loft("#6e6a58",[[0,.62,-.04,.37,.39],[0,.82,-.05,.35,.37],[0,1,-.06,.2,.22],[0,1.14,-.06,.02,.02]],14))})}function di(e,t,a,s){let n=T(a,"#c89a88",.35);A(e,8,()=>{if(e.loft(a,[[0,.1,-.12,.2,.22],[0,.38,-.06,.3,.32],[0,.6,-.06,.3,.32],[0,.8,-.1,.2,.22],[0,.86,-.1,.03,.04]],14),t==="goat"||t==="bull"){let i=t==="bull";e.loft(a,[[0,.42,.1,.25,.25],[0,.3,.4,i?.2:.15,i?.2:.16],[0,.2,.62,i?.2:.12,i?.16:.12],[0,.18,.7,.07,.06]],12,{axis:"z"})}else t==="boar"?e.loft(a,[[0,.42,.1,.27,.27],[0,.32,.38,.19,.18],[0,.3,.62,.14,.13],[0,.3,.68,.14,.14]],12,{axis:"z"}):e.loft(a,[[0,.46,.1,.24,.22],[0,.36,.4,.14,.14],[0,.33,.68,.1,.1],[0,.33,.74,.05,.05]],12,{axis:"z"})}),B(i=>{Ke(e,i*.17,.5,.24,.055,"#120a04",t==="goat"?"#d8b040":"#8a5a20"),t==="goat"?(A(e,0,()=>{let l=[[.13,.72,.04],[.27,1.02,-.1],[.45,1.12,-.3],[.55,.98,-.48],[.54,.76,-.48]];for(let h=0;h<4;h++)e.limb("#bcae88",[l[h][0]*i,l[h][1],l[h][2]],[l[h+1][0]*i,l[h+1][1],l[h+1][2]],.1-h*.022,.08-h*.022,7)}),A(e,8,()=>e.limb(a,[i*.27,.52,-.08],[i*.55,.42,-.1],.08,.025))):t==="bull"?(A(e,0,()=>{e.limb("#cabc96",[i*.24,.72,-.04],[i*.62,.78,-.04],.12,.08,8),e.limb("#cabc96",[i*.62,.78,-.04],[i*.7,1.16,.08],.08,.01,8)}),A(e,8,()=>e.limb(a,[i*.28,.56,-.1],[i*.52,.48,-.12],.09,.03))):A(e,8,()=>{e.push(i*.2,.66,-.08,0,1,-.1,-i*.35),e.loft(a,[[0,0,0,.12,.07],[0,.2,0,.1,.04],[0,t==="dog"?.42:.34,0,.01,.015]],8),e.pop()}),t==="boar"&&A(e,0,()=>{e.limb("#e8e0c4",[i*.13,.2,.5],[i*.24,.27,.62],.045,.03),e.limb("#e8e0c4",[i*.24,.27,.62],[i*.24,.44,.62],.03,.006)}),e.lo||e.ball("#140a08",.032,.028,.03,i*.06,t==="dog"?.35:.27,t==="dog"?.75:.69)}),t==="boar"&&A(e,4,()=>e.ball(n,.14,.12,.04,0,.3,.69)),t==="dog"&&A(e,7,()=>e.ball("#140e0c",.065,.05,.05,0,.38,.74)),t==="goat"&&A(e,8,()=>e.cyl(T(a,"#000",.3),.015,.09,.34,0,-.16,.5,6)),t==="bull"&&A(e,2,()=>e.ring("#c9a040",.09,.022,0,.2,.74,0,0,10)),t==="boar"&&A(e,8,()=>{for(let i=0;i<6;i++)e.limb(T(a,"#000",.4),[0,.82-i*.02,.06-i*.07],[0,1-i*.03,-.02-i*.09],.05,.008)})}function Yi(e,t){let a=/goat|ram\b/.test(t.n)?"goat":/pig|boar|swine/.test(t.n)?"boar":/dog|hound/.test(t.n)?"dog":["goat","boar","dog"][t.seed%3],s=t.col(a==="goat"?t.pick(["#6a5038","#8a7456","#3f342c"]):a==="boar"?t.pick(["#5a4034","#6a4a3a"]):t.pick(["#7a5a38","#4a3a2c","#9a7a4a"])),n=T(s,"#c08a68",.18),i=/slave|prisoner|cook|smith/.test(t.n),l=/female/.test(t.n),h=/young/.test(t.n),d=t.lead||/sergeant|count|chief/.test(t.n),f=i||l||h||t.role==="robe",p=re(e,{H:d?6.2:5.4,B:l||h?.95:1.15,skin:n,skinT:8,muscle:!l,hock:!0,feet:a==="goat"?"hoof":"bare",stance:.46,legC:t.role==="robe"?"#5a3a26":n,sleeve:f?void 0:"#5a5c62",sleeveT:2,hands:[f?null:[.21,.46,.12],f?null:[-.21,.52,.16]],grips:[!f,!f]});e.lo||A(e,8,()=>B(o=>{let c=o>0?0:1;for(let r=0;r<7;r++){let m=r<4?Z(p.knee[c],p.ankle[c],.15+r*.2):Z(p.elbow[c],p.hand[c],.1+(r-4)*.22);Gt(e,T(s,"#000",r%2?.3:0),K(m,[o*.08,0,-.08]),[o*.08,-.24,-.14],.075)}})),f?t.role==="robe"?(St(e,p,"#5a3a26","#c8a860",.5),zt(e,p.hand[0],5.8,(o,c,r)=>A(e,0,()=>e.ball("#e8e0c4",.2,.22,.2,o,c+.05,r)))):(bt(e,p,t.pick(["#8a7a58","#6b5a3e","#5a4632"]),p.hipY*.62),$(e,p,.12)):(xe(e,p,"#55575e",2,1.1),e.lo||A(e,2,()=>{for(let o=0;o<9;o++){let c=j(p,.1+o*.11);e.loft("#8a8e94",[[c.p[0],c.p[1]-.025,c.p[2],c.rx*1.14,c.rz*1.15],[c.p[0],c.p[1]+.025,c.p[2],c.rx*1.14,c.rz*1.15]],14,{open:1})}}),ie(e,p,"#55575e",p.hipY*.72,1.18,.1,2),xt(e,p,"#5a3a24",p.hipY*.66,12),$(e,p,.14,"#3a2414",1.2,.18),Ue(e,p.hand[0],7.2),Ye(e,p.hand[1],1.25,t.pick(["#6a2a20","#7a4b2a","#4a3a5a"]),"#b08a3c"),A(e,1,()=>e.box("#3a2414",.14,1.3,.1,-p.sh*.8,j(p,.1).p[1]-1.2,.15,-.25)),d&&(Be(e,p,"#7a2a1c",.9),B(o=>A(e,2,()=>e.ball("#b08a3c",.3,.2,.32,o*(p.sh+.05),p.chest[1]-.02,p.chest[2]))))),ee(e,p,1.02,()=>di(e,a,s,t),8)}function Hc(e,t){let a=t.col(t.pick(["#4a3224","#2e241e","#6a442a"])),s=T(a,"#c08a68",.35),n=re(e,{H:8,B:1.42,skin:s,muscle:!0,hock:!0,feet:"hoof",lean:.14,stance:.56,hands:[[.22,.42,.14],null],grips:[!0,!1]});ie(e,n,"#5a3a24",n.hipY*.66,1.2,.14),xt(e,n,"#3a2414",n.hipY*.6,10),st(e,n,"#3a2414",0);let i=n.hand[0];A(e,1,()=>e.cyl(ze,.09,.08,5.6,i[0],i[1]-2.4,i[2]+.05,8)),A(e,2,()=>B(l=>{e.push(i[0],i[1]+2.6,i[2]+.05),e.loft(He,[[l*.08,0,0,.06,.24],[l*.5,0,0,.04,.5],[l*.85,0,0,.006,.78]],8),e.pop()})),ee(e,n,1.05,()=>di(e,"bull",a,t),8,.1)}function Zi(e,t,a){let s=t.col(t.pick(["#4a6a3a","#3f6050","#6a6a34","#556e44"])),n=T(s,"#e8d898",.5),i=/female/.test(t.n),l=/hatchling/.test(t.n),h=/elite|chief|sgraal|nisslok/.test(t.n),d=l?null:t.pick(["spear","spear","club","sword"]),f=re(e,{H:a?7:6.3,B:1.12,skin:s,muscle:!0,lean:.24,squat:.24,hock:!0,feet:"bare",stance:.48,jut:.22,neckR:1.45,claw:"#2a2418",handS:1.15,hands:[d?[.21,.46,.14]:null,d&&h?[-.21,.52,.16]:null],grips:[!!d,h]});if(A(e,4,()=>e.loft(n,f.rings.slice(0,8).map(p=>[0,p[1],p[2]+p[4]*.32,p[3]*.72,p[4]*.78,.03]),14,{n:2})),!e.lo){let p=T(s,"#000",.3);A(e,7,()=>{for(let o=0;o<6;o++){let c=j(f,.08+o*.11);e.loft(T(n,"#000",.18),[[0,c.p[1]-.018,c.p[2]+c.rz*.36,c.rx*.7,c.rz*.76],[0,c.p[1]+.018,c.p[2]+c.rz*.36,c.rx*.7,c.rz*.76]],14,{open:1})}for(let o=0;o<30;o++){let c=j(f,.15+o%8*.11),r=Q+(o*.618%1-.5)*2.6;e.ball(p,.085,.06,.035,c.p[0]+Math.sin(r)*c.rx*.98,c.p[1],c.p[2]+Math.cos(r)*c.rz*.98,0,0,r)}}),A(e,0,()=>B(o=>{let c=o>0?0:1;Gt(e,"#d8ceac",f.elbow[c],[o*.12,.1,-.34],.075),Gt(e,"#d8ceac",f.knee[c],[o*.06,.16,.28],.07)}))}Ta(e,s,K(f.hip,[0,-.1,-.2]),[[0,-.9,-.9],[.15,-1.9,-1.75],[.55,-2.35,-2.7],[1.1,-2.4,-3.3]].map(p=>[p[0],Math.max(p[1],.1-f.hip[1]),p[2]]),[.36,.28,.18,.1,.02]),A(e,0,()=>{for(let p=0;p<(e.lo?4:11);p++){let o=1.02-p*(e.lo?.24:.09),c=j(f,o);e.cyl(T(s,"#000",.35),.11,.004,a?.55:.3,0,c.p[1],c.p[2]-c.rz*.95,5,-1.2)}}),l||(ie(e,f,t.pick(["#7a5a34","#5a3a24","#8a7a4a"]),f.hipY*.64,1.15,.06,3,.12),st(e,f,"#4a3420",0),e.lo||A(e,0,()=>{for(let p=0;p<9;p++){let o=j(f,.96),c=-1.1+p*.27;e.cyl("#e0d6b8",.03,.004,.2,Math.sin(c)*o.rx*1.02,o.p[1]-.12-Math.cos(c)*.1,o.p[2]+Math.cos(c)*o.rz*1.1,4,Q)}})),d==="spear"&&Ue(e,f.hand[0],7.2,"#8a8478"),d==="club"&&gt(e,f.hand[0],2.8),d==="sword"&&ye(e,f.hand[0],2.4,.7),d&&h&&(Ye(e,f.hand[1],1.1,"#3a4a30","#e0d6b8"),B(p=>A(e,1,()=>e.ball("#5a4028",.32,.22,.34,p*(f.sh+.06),f.chest[1]-.02,f.chest[2])))),ee(e,f,1.08,()=>{e.loft(s,[[0,.2,-.2,.24,.22],[0,.34,.06,.33,.27],[0,.3,.34,.27,.2],[0,.25,.66,.18,.13],[0,.24,.94,.14,.11],[0,.23,1.02,.07,.05]],14,{axis:"z"}),e.loft(n,[[0,.09,-.1,.22,.1],[0,.09,.3,.2,.08],[0,.11,.66,.13,.06],[0,.13,.94,.09,.035]],10,{axis:"z"}),B(p=>{Ke(e,p*.22,.5,.22,.07,"#0c0804","#e0b028",1),e.box(T(s,"#000",.25),.13,.07,.24,p*.2,.55,.22,0,0,p*.25),e.lo||e.ball("#100a06",.022,.02,.03,p*.06,.31,1)}),Fe(e,.1,.9,.22,.09,5),Fe(e,.1,.66,.34,.08,4),A(e,0,()=>{for(let p=0;p<4;p++)e.cyl(T(s,i?"#d86a3a":"#000",i?.6:.35),.08,.004,a||h?.48-p*.05:.24-p*.02,0,.56-p*.03,.05-p*.12,5,-.6)})})}var Ea="#9a4c22",pn="#6e1414";function Gc(e,t){let a=T(t,"#200400",.45);A(e,2,()=>{e.loft(t,[[0,.56,-.07,.37,.39],[0,.72,-.04,.39,.41],[0,.9,-.06,.3,.32],[0,1.03,-.07,.1,.12]],16),e.ring(a,.39,.045,0,.62,-.04,Q/2,0,16),e.limb(t,[0,.84,.24],[0,.84,.62],.17,.12,8),e.limb(t,[0,.84,.62],[0,.66,.84],.12,.075,8),e.limb(a,[0,.66,.84],[0,.5,.86],.07,.05,8),B(s=>{e.push(s*.24,.88,-.06,0,1,-.08,-s*.22),e.box(t,.17,.6,.08,0,0,0),e.box(a,.19,.07,.1,0,.6,0),e.pop(),e.box(t,.07,.42,.2,s*.34,.14,.1,0,0,-s*.05),e.ball("#140604",.05,.035,.03,s*.2,.76,.34)}),e.box(t,.5,.42,.07,0,.18,-.36,.2)})}function Vc(e,t,a){xe(e,t,pn,2,1.1),wt(e,t,"#8e1c18",.14,.96,8,19),xt(e,t,"#5a1410",t.hipY*.64,13),$(e,t,.14,"#3a1a12",1.2,.18),B(s=>{let n=s>0?0:1;A(e,2,()=>{ce(e,Ea,Z(t.knee[n],t.ankle[n],.08),Z(t.knee[n],t.ankle[n],.86),[.19,.22,.17,.13]),ce(e,Ea,Z(t.elbow[n],t.hand[n],.2),Z(t.elbow[n],t.hand[n],.82),[.18,.13]),e.ball(a>1?"#d8b040":Ea,.28,.2,.3,s*(t.sh+.04),t.chest[1]-.02,t.chest[2])})})}function Wc(e,t){let a=t.col(t.pick(rt)),s=/elite|sergeant/.test(t.n),n=re(e,{H:5.6+(s?.25:0),B:1.04,skin:a,legC:"#3a1a16",shinC:"#3a1a16",sleeve:pn,boot:"#3a2416",hands:[[.19,.48,.13],[-.19,.54,.17]],grips:[!0,!0]});xe(e,n,"#7a1a16",2,1.1),wt(e,n,"#97241c",.16,.95,7,18),ie(e,n,"#6e1a16",n.hipY*.66,1.15,.1),xt(e,n,"#3a1c12",n.hipY*.72,12),$(e,n,.14,"#2e1a10",1.2,.16),s&&xe(e,n,"#9a7438",2,1.16),B(i=>A(e,2,()=>{for(let l=0;l<3;l++)e.ball(l?"#8a2018":"#b0683a",.3-l*.025,.13,.32-l*.02,i*(n.sh+.03+l*.07),n.chest[1]+.04-l*.17,n.chest[2],2,0,0,-i*.35)})),Ue(e,n.hand[0],7),Ye(e,n.hand[1],1.2,"#6a3020","#b0683a"),ee(e,n,.93,()=>{t.head("man",a,t.pick(ut)),A(e,2,()=>{e.loft("#8a5a34",[[0,.55,-.08,.37,.36],[0,.75,-.05,.38,.39],[0,.94,-.06,.24,.25],[0,1.04,-.06,.03,.03]],14),e.ring("#6e1a16",.37,.045,0,.6,-.06,Q/2,0,14),e.box("#8a5a34",.06,.34,.05,0,.3,.36),B(i=>e.box("#8a5a34",.06,.34,.22,i*.34,.14,.12,0,0,-i*.08))}),A(e,8,()=>{for(let i=0;i<(e.lo?4:11);i++){let l=i/(e.lo?3:10);Gt(e,"#a82018",[0,.98+Math.sin(Q*l)*.08,.22-l*.58],[0,(s?.42:.26)*(.6+Math.sin(Q*l)*.5),-.12],.06)}})})}function kc(e,t){let a=t.col(t.pick(rt)),s=/pontif/.test(t.n)?3:/deacon/.test(t.n)?2:1,n=/junienos/.test(t.n),i=re(e,{H:5.7,B:1.02,skin:a,legC:"#5a1410",shinC:n?void 0:"#5a1410",sleeve:n?"#8a1a14":pn,long:n,boot:"#3a2416",hands:[[.2,.5,.15],null],grips:[!0,!1]});n?(St(e,i,"#8a1a14","#d8b040"),A(e,2,()=>ce(e,"#8a1a14",i.elbow[0],i.hand[0],[.2,.16]))):(Vc(e,i,s),s>1&&Be(e,i,s>2?"#2a0c0a":"#8a1a14",.6)),n?B(l=>{let h=l>0?0:1;A(e,2,()=>ce(e,"#b8201a",Z(i.elbow[h],i.hand[h],.3),Z(i.elbow[h],i.hand[h],.85),[.21,.15]))}):A(e,2,()=>{let l=j(i,.97),h=j(i,.66),d=s>2?"#d8b040":Ea;if(e.loft(d,[[0,l.p[1]-.3,l.p[2]+.05,l.rx*1.16,l.rz*1.3],[0,l.p[1],l.p[2],l.rx*.92,l.rz*1.14],[0,l.p[1]+.12,l.p[2],l.rx*.46,l.rz*.8]],18,{open:1}),s>1){let f=h.p[2]+h.rz*1.24;e.ball(d,.2,.24,.05,0,h.p[1],f),e.ball(pn,.09,.11,.05,0,h.p[1],f+.03),B(p=>e.limb(d,[p*.05,h.p[1]-.2,f],[p*.2,h.p[1]-.46,f+.02],.04,.012))}}),s>2?oi(e,i.hand[0],"#1a1210"):oi(e,i.hand[0],s>1?"#7a4a2a":"#c8b488"),n||ns(e,K(i.hand[1],[0,-.25,-.1])),ee(e,i,.93,()=>{t.head("bald",a,t.pick(ut)),n?A(e,3,()=>{e.loft("#8a1a14",[[0,.5,-.14,.36,.34],[0,.8,-.06,.39,.4],[0,1.02,-.07,.2,.22],[0,1.08,-.07,.03,.03]],14),e.limb("#8a1a14",[0,.82,.24],[0,.66,.7],.14,.05),B(l=>e.box("#8a1a14",.14,.36,.06,l*.2,.96,-.1))}):Gc(e,s>2?"#c8843c":Ea)})}function oi(e,t,a){let s=t[0],n=t[2]+.05;A(e,1,()=>{e.cyl(a,.045,.045,3.3,s,.35,n,7),B(i=>e.limb(a,[s,.4,n],[s+i*.17,.04,n],.04,.025)),e.limb(a,[s,3.6,n],[s,3.94,n+.14],.055,.07),e.limb(a,[s,3.94,n+.14],[s,3.76,n+.55],.075,.035),B(i=>e.box(a,.055,.2,.055,s+i*.07,3.95,n+.07))})}function qc(e,t){let a=t.R(),s=a<.68?"human":a<.8?"goblin":a<.9?"lizard":"small",n=t.col(s==="goblin"?t.pick(["#b4983c","#a89038"]):s==="lizard"?t.pick(["#4a6a3a","#556e44"]):t.pick(rt)),i=t.pick(["#6e1c18","#561414","#7a2a1c","#4a1a1c"]),l=t.R()<.45,h=t.R()<.35,d=t.pick(["dagger","dagger","staff","flail",null]),f=s==="goblin"?4.1:s==="small"?t.pick([3.4,4.3]):t.pick([5.4,5.6,5.75]),p=re(e,{H:f,B:t.pick([.9,1,1.05]),skin:n,torsoC:h?"#8a7450":"#7a6a52",legC:h?"#3a2420":i,sleeve:h?"#7a1a16":i,long:!0,boot:"#3a2416",hands:[d?[.19,.48,.14]:[.04,.52,.2],d?null:[-.04,.52,.2]],grips:[!!d,!1]}),o=t.pick(["#c8a050","#1a1210","#b0683a"]);if(h?(bt(e,p,"#8a7450",p.hipY*.6,3,1.12),ie(e,p,i,p.hipY*.4,1.2,.05,3,.1),$(e,p,.14,"#2e1a10",1.22,.16),e.lo||A(e,1,()=>{for(let r=-2;r<=2;r++){let m=j(p,.35),b=j(p,.85);e.limb("#6a5636",[r*m.rx*.34,m.p[1],m.p[2]+m.rz*1.14-Math.abs(r)*.05],[r*b.rx*.34,b.p[1],b.p[2]+b.rz*1.12-Math.abs(r)*.05],.02,.02)}})):St(e,p,i,o),A(e,2,()=>{let r=j(p,.72),m=r.p[2]+r.rz*1.24,b=p.u;B(u=>{e.limb("#c8843c",[0,r.p[1]-.1*b,m],[u*.14*b,r.p[1]+.16*b,m-.02],.035*b,.016*b)}),e.limb("#c8843c",[0,r.p[1]-.32*b,m],[0,r.p[1]-.1*b,m],.03*b,.035*b)}),d==="dagger"&&ye(e,p.hand[0],1.1,.2,1.3),d==="staff"&&oi(e,p.hand[0],"#4a3424"),d==="flail"){let r=p.hand[0];A(e,1,()=>e.cyl(ze,.05,.05,1.3,r[0],r[1]-.25,r[2]+.08,7)),A(e,2,()=>{e.limb("#5a5c60",[r[0],r[1]+1.05,r[2]+.08],[r[0]+.35,r[1]+.5,r[2]+.2],.025,.025),e.ball("#5a5c60",.15,.15,.15,r[0]+.38,r[1]+.4,r[2]+.2);for(let m=0;m<6;m++)e.box("#5a5c60",.4,.04,.04,r[0]+.38,r[1]+.38,r[2]+.2,0,m,m*.9)})}let c=()=>A(e,3,()=>e.loft(i,[[0,-.02,-.2,.4,.24],[0,.4,-.2,.43,.34],[0,.76,-.14,.42,.38],[0,1.02,-.12,.26,.3],[0,1.1,-.14,.03,.05]],16,{fold:.03,n:9}));s==="goblin"?ee(e,p,1.25,()=>{Ze(e,n,{w:1.08,jaw:.92,nose:.08}),B(r=>Ke(e,r*.125,.46,.29,.075,"#181004","#ffd83a")),ft(e,n,.46,.55,.2),Fe(e,.2,.31,.18,.05,4),l&&c()}):s==="lizard"?ee(e,p,1.05,()=>{e.loft(n,[[0,.2,-.2,.24,.22],[0,.34,.06,.33,.27],[0,.3,.34,.27,.2],[0,.25,.66,.18,.13],[0,.24,.9,.13,.1],[0,.23,.98,.05,.04]],14,{axis:"z"}),e.loft(T(n,"#e8d898",.5),[[0,.09,-.1,.22,.1],[0,.09,.3,.2,.08],[0,.11,.66,.13,.06],[0,.13,.9,.08,.03]],10,{axis:"z"}),B(r=>Ke(e,r*.22,.5,.22,.07,"#0c0804","#e0b028",1)),Fe(e,.1,.86,.22,.09,5),l&&c()}):ee(e,p,s==="small"?1.2:.93,()=>{let r=t.pick(ut);t.head(t.R()<.35?"woman":"man",n,r),!l&&t.R()<.5&&A(e,4,()=>B(m=>e.box("#8a1410",.03,.2,.02,m*.17,.3,.3,0,m*.3))),l&&c()})}function Xc(e,t){let a=/greater/.test(t.n),s=t.col(a?"#5a4634":"#6a5a4a"),n="#e4dcc4",i=re(e,{H:a?8:6.6,B:.72,skin:s,torso:1.05,legs:1.08,arms:1.15,sh:.75,feet:"bare",hands:[[.2,.47,.13],[-.2,.47,.13]],grips:[!0,!0]});ie(e,i,n,i.hipY*.6,1.3,.08,3,.1),$(e,i,.1,"#c9a040",1.2,.22),A(e,2,()=>{let l=j(i,.97);e.loft("#c9a040",[[0,l.p[1]-.42,l.p[2]+.05,l.rx*1.05,l.rz*1.2],[0,l.p[1],l.p[2],l.rx*.8,l.rz*1.05],[0,l.p[1]+.16,l.p[2],l.rx*.36,l.rz*.7]],18,{open:1}),e.loft("#2a5a8a",[[0,l.p[1]-.24,l.p[2]+.05,l.rx*.99,l.rz*1.22],[0,l.p[1]-.14,l.p[2]+.05,l.rx*.94,l.rz*1.2]],18,{open:1})}),a&&B(l=>{let h=K(i.chest,[l*i.sh*.8,-.55,-.15]),d=K(h,[l*1.25,.25,-.1]),f=K(d,[l*.1,1.05,.9]);A(e,4,()=>{ce(e,s,h,d,[.16,.14,.1]),ce(e,s,d,f,[.1,.11,.06]),li(e,s,f,[0,.3,1],1.2,"#1a1410",!0)}),ye(e,f,2.5,.9,.2,-l*.3)}),B(l=>ye(e,i.hand[l>0?0:1],2.5,.9,.7)),a?ee(e,i,.95,()=>t.head("baboon",T(s,"#888",.3),"#8a7a5a"),8):ee(e,i,1.02,()=>{A(e,3,()=>e.loft("#2a5a8a",[[0,-.35,-.12,.44,.2],[0,.1,-.18,.42,.22],[0,.5,-.14,.34,.25],[0,.72,-.05,.2,.22],[0,.78,-.04,.03,.05]],16,{fold:.04,n:14})),e.loft("#e8e4d8",[[0,-.05,-.04,.15,.15],[0,.2,0,.18,.2],[0,.46,.04,.24,.28],[0,.64,.02,.16,.2],[0,.7,.02,.03,.04]],14),A(e,0,()=>{e.limb("#2a2420",[0,.42,.24],[0,.34,.62],.095,.07),e.limb("#2a2420",[0,.34,.62],[0,.14,.92],.07,.045),e.limb("#2a2420",[0,.14,.92],[0,-.14,1.06],.045,.015)}),B(h=>Ke(e,h*.2,.46,.2,.055,"#ffb828"))},8)}var Qi={spotted:["#e8e2d2",4.2,.62],red:["#c01c14",3.3,.66],blue:["#8ab4e0",5,.66],yellow:["#e8d468",5.1,.66],black:["#1c181c",7,.82]};function Jc(e,t){let a=Object.keys(Qi).find(b=>t.n.includes(b))||t.pick(["spotted","red","blue","blue","yellow","yellow"]),[s,n,i]=Qi[a],l=t.col(s),h="#cdc4a8",d=a==="black",f=re(e,{H:n,B:i,skin:h,skinT:5,torso:1.1,arms:1.25,legs:.96,neckR:1.7,sh:.7,feet:"bare",splay:.34,elbow:[[1,-.6,-.2],[-1,-.6,-.2]],hands:[[.28,.42,.1],[-.3,.5,.12]],grips:[d,!1]}),p=f.head,o=f.u,c=a==="red"?1.18:1,r=a==="red"?.92:d?1.12:1,m=b=>p[1]+(.34+(b-.34)*c)*o;A(e,5,()=>{if(e.loft("#d8ccb0",[[p[0],p[1]-.1,p[2],.22*o,.22*o],[p[0],p[1]+.42*o,p[2],.26*o,.26*o]],12),e.loft("#c8b898",[[p[0],p[1]+.42*o,p[2],.24*o,.24*o],[p[0],p[1]+.34*o,p[2],.86*o*r,.86*o*r,.03]],26,{n:26,open:1}),e.loft(l,[[p[0],m(.34),p[2],.88*o*r,.88*o*r],[p[0],m(.56),p[2],.82*o*r,.82*o*r],[p[0],m(.98),p[2],.5*o*r,.5*o*r],[p[0],m(1.28),p[2],.18*o,.18*o],[p[0],m(1.34),p[2],.02,.02]],20,{rough:.04}),!e.lo&&a==="spotted")for(let b=0;b<14;b++){let u=b*2.4,g=(.16+b*.045)*o;e.ball("#7a5030",.1*o,.055*o,.1*o,p[0]+Math.cos(u)*g,p[1]+(1.27-(g/o)**2*1.05)*o,p[2]+Math.sin(u)*g)}}),B(b=>A(e,7,()=>e.ball("#1a1410",.07*o,.09*o,.05*o,p[0]+b*.1*o,p[1]+.16*o,p[2]+.22*o))),A(e,5,()=>{if(e.ball("#2a1a14",.07*o,.035*o,.03*o,p[0],p[1]-.02*o,p[2]+.23*o),B(b=>{let u=b>0?0:1;e.ball(h,.17*o*i,.24*o*i,.17*o*i,...f.hand[u])}),d)for(let b=0;b<9;b++){let u=b*.7-2.8;e.limb("#b8ac90",[p[0]+Math.sin(u)*.7*o,p[1]+.36*o,p[2]+Math.cos(u)*.7*o],[p[0]+Math.sin(u)*.74*o,p[1]-(.3+b%3*.2)*o,p[2]+Math.cos(u)*.74*o],.03*o,.008)}if(!e.lo)for(let b=0;b<7;b++){let u=j(f,.2+b*.11),g=b*2.4;e.ball(T(l,h,.55),.08,.05,.08,Math.sin(g)*u.rx,u.p[1],u.p[2]+Math.cos(g)*u.rz)}}),d?zt(e,f.hand[0],n+.4,(b,u,g)=>A(e,5,()=>e.ball(l,.42,.2,.42,b,u,g))):t.R()<.45&&st(e,f,"#6a5a40",1)}function Kc(e,t,a,s,n){if(e.lo)return e.ball(t,n*.12,n*.16,n*.12,...a);let i=Re(s),l=Math.abs(i[1])>.97?[1,0,0]:Re([-i[2],0,i[0]]);A(e,4,()=>{e.ball(t,.08*n,.11*n,.07*n,...K(a,ne(i,.06*n)));for(let d=-1;d<2;d++){let f=K(K(a,ne(i,.12*n)),ne(l,d*.065*n)),p=K(f,K(ne(i,.2*n),ne(l,d*.03*n))),o=K(p,K(ne(i,.17*n),[0,0,.04*n]));e.limb(t,f,p,.034*n,.027*n,5),e.limb(t,p,o,.027*n,.018*n,5)}let h=K(a,ne(l,-.08*n));e.limb(t,h,K(h,K(ne(i,.2*n),[0,0,.12*n])),.04*n,.022*n,5)})}function Yc(e,t){let a=t.col(t.pick(["#a5784e","#7a4a30","#8e603c"])),s=/robot|tactical|security/.test(t.n),n=/malachite/.test(t.n)?"#2a7a58":t.pick(["#c8641c","#c8641c","#b85a1c"]),i=T(n,"#200800",.42),l="#5a5c64",h=re(e,{H:7.6,B:.74,skin:a,torso:1,legs:1.1,arms:1.2,sh:.74,torsoC:n,legC:n,sleeve:n,boot:"#4a4c52",noHands:!0,hands:[null,null]});if(B(d=>{let f=d>0?0:1;Kc(e,a,h.hand[f],Re(Je(h.hand[f],h.elbow[f])),h.u*.9),A(e,2,()=>e.limb("#8a8e94",Z(h.elbow[f],h.hand[f],.82),Z(h.elbow[f],h.hand[f],.96),.12,.11)),A(e,1,()=>e.limb(l,Z(h.knee[f],h.ankle[f],.7),Z(h.knee[f],h.ankle[f],.8),.15,.15))}),st(e,h,l,1),$(e,h,.34,l,1.14,.12),A(e,3,()=>{let d=j(h,1);e.loft(i,[[0,h.neck[1]-.1,h.neck[2],.25,.25],[0,h.neck[1]+.14,h.neck[2]+.03,.22,.22]],12,{open:1}),e.lo||e.limb(i,[0,d.p[1],d.p[2]+d.rz*1.12],[0,j(h,.4).p[1],j(h,.4).p[2]+j(h,.4).rz*1.14],.03,.03)}),A(e,6,()=>e.ball("#6ae8ff",.07,.07,.05,0,j(h,.12).p[1],j(h,.12).p[2]+j(h,.12).rz*1.22)),!e.lo){let d=j(h,.12);for(let[f,p]of[[-.9,"#3a3c44"],[1.2,"#6a6c74"]])A(e,2,()=>e.box(p,.26,.34,.16,Math.sin(f)*d.rx*1.24,d.p[1]-.36,d.p[2]+Math.cos(f)*d.rz*1.26,0,f));t.R()<.4&&A(e,2,()=>e.limb("#9aa0a8",h.hand[0],K(h.hand[0],[0,.05,1.1]),.09,.06))}ee(e,h,1,()=>{if(e.loft(a,[[0,-.03,0,.12,.13],[0,.14,.07,.18,.2],[0,.34,.05,.28,.3],[0,.58,-.02,.42,.44],[0,.84,-.07,.44,.47],[0,1.04,-.1,.28,.32],[0,1.1,-.1,.04,.05]],18),B(d=>{Ke(e,d*.14,.44,.28,.075,"#140c08",s?"#202428":"#e8c068"),A(e,0,()=>{e.limb("#d8c8a0",[d*.26,.9,.1],[d*.42,1.16,.06],.075,.045),e.limb("#d8c8a0",[d*.42,1.16,.06],[d*.4,1.38,-.1],.045,.006)})}),!e.lo){e.box("#3a1c10",.18,.025,.04,0,.19,.26);for(let d=0;d<1+t.seed%4;d++)A(e,2,()=>e.ball(["#3ac8e8","#e85a3a","#58d868","#e8d040"][d],.045,.045,.045,.41,.66-d*.1,-.02-d*.09))}s&&Fe(e,.17,.28,.14,.07,4)})}function Zc(e,t){let a=t.col(t.pick(["#a8843c","#9a7a34","#b0924a"])),s=T(a,"#000",.35),n=[[0,.55,-3],[0,.75,-2.2],[0,1.3,-1.3],[0,2.2,-.55],[0,3.2,-.2],[0,4.3,-.05],[0,5.1,.05],[0,5.6,.2]],i=[.05,.2,.38,.46,.42,.45,.24,.2];A(e,9,()=>{if(e.tube(a,n.map((d,f)=>[...d,i[f]*1.05,i[f]]),e.lo?8:14,{},[0,1,0]),!e.lo)for(let d=1;d<6;d++)e.ball(s,.1,.16,.1,0,n[d][1],n[d][2]-i[d]*.95)});let l=[[[.35,2.1,-.7],[.95,1.5,-.1],[.72,.1,-.35],.2],[[.38,3.55,-.1],[1.05,3.1,.45],[.55,3.35,1.25],.11],[[.4,4.6,-.05],[1.15,4.1,.2],[1.05,4.2,1.15],.18]];B(d=>l.forEach(([f,p,o,c],r)=>A(e,9,()=>{let m=b=>[d*b[0],b[1],b[2]];ce(e,a,m(f),m(p),[c,c*1.1,c*.7]),ce(e,a,m(p),m(o),[c*.7,c*.75,c*.42]),li(e,a,m(o),r?[0,-.2,1]:[0,-.3,1],r===1?1.2:1.7,s,r===2&&d>0)})));let h=t.pick(["sword","spear","daggers"]);if(h==="sword"&&ye(e,[1.05,4.2,1.2],2.8,1.2),h==="spear"&&(Ue(e,[1.05,4.2,1.2],6.5),e.lo||A(e,2,()=>{for(let d=0;d<3;d++)B(f=>e.limb(He,[1.05,6.95-d*.2,1.24],[1.05+f*.17,6.72-d*.2,1.24],.035,.004,4))})),h==="daggers"&&B(d=>ye(e,[d*1.05,4.2,1.2],1.3,1.3,1.1)),!e.lo)for(let d=0;d<14;d++){let f=d*Oe/14+.2,p=d%2?4.25:3,o=.53,c=[Math.sin(f)*o,p,-.15+Math.cos(f)*o],r=.25+d*7%5*.08,m=[c[0]*1.05,p-r,c[2]*1.05];A(e,1,()=>e.limb("#5a3a24",c,m,.014,.012,4));let b=d%4;b===0?A(e,2,()=>e.ball("#d8b040",.07,.09,.04,...m)):b===1?A(e,8,()=>{for(let u=-1;u<2;u++)e.limb(["#2a1c14","#c8a060","#d8d0c0"][d%3],m,[m[0]+u*.06,m[1]-.28,m[2]],.03,.004,4)}):b===2?A(e,0,()=>e.cyl("#e0d6b8",.05,.004,.22,m[0],m[1],m[2],5,Q)):A(e,3,()=>e.box(["#8a2a2a","#2a5a6a"][d%2],.12,.2,.04,m[0],m[1]-.2,m[2],0,f))}A(e,1,()=>{if(e.ring("#4a3020",.48,.07,0,3,-.2),e.ring("#4a3020",.5,.07,0,4.25,-.05),e.limb("#4a3020",[-.42,4.6,.3],[.4,3,.3],.06,.06),e.limb("#4a3020",[.42,4.6,.3],[-.4,3,.3],.06,.06),!e.lo)for(let d=0;d<7;d++){let f=-1.5+d*.5;e.box(t.pick(["#6a4a30","#8a6a3a"]),.16,.26,.13,Math.sin(f)*.5,2.68,-.2+Math.cos(f)*.5,0,f),d%2&&A(e,9,()=>e.ball(t.pick(["#38b8a0","#d8b040","#b04060"]),.07,.08,.07,Math.sin(f)*.52,3.04,-.2+Math.cos(f)*.52))}}),e.push(0,5.5,.22,0,1,.12),A(e,9,()=>{e.loft(a,[[0,.1,-.2,.2,.15],[0,.22,.05,.42,.2],[0,.24,.38,.56,.16],[0,.22,.66,.3,.1],[0,.2,.92,.09,.05]],14,{axis:"z"}),B(d=>{ce(e,T(a,"#c84a3a",.4),[d*.15,.02,-.1],[d*.48,-.08,-.2],[.1,.06]);for(let[f,p,o]of[[.42,.42,.075],[.23,.62,.06]])A(e,6,()=>e.ball("#f0c830",o,o,o,d*f,.34,p))})}),e.lo||(e.box("#2a1008",.28,.03,.08,0,.12,.76),e.box(s,.03,.03,.2,0,.3,.78)),Fe(e,0,.8,.2,.16,2),Fe(e,.07,.72,.3,.07,6),e.pop()}function Qc(e,t){let a=/ghast|lord|zhoul/.test(t.n),s=/frost/.test(t.n),n=t.col(s?"#a8c0cc":a?"#5a6248":t.pick(["#8a8e72","#7a8068","#989682"])),i=re(e,{H:/lord/.test(t.n)?6.8:5.8,B:.78,skin:n,lean:.62,squat:.42,arms:1.3,hump:1,jut:.24,stance:.5,splay:.6,feet:"bare",claw:"#1c1a12",handS:1.5,ribs:1.1,waist:.7,hands:[l=>[l.sh+.35,l.hipY*.7,l.chest[2]+.9],l=>[-l.sh-.2,l.chest[1]-.7,l.chest[2]+1.25]]});ie(e,i,t.pick(["#3f3a30","#4a3c30","#33342c"]),i.hipY*.52,1.1,.02,3,.22),A(e,0,()=>{for(let l=0;l<(e.lo?4:10);l++){let h=j(i,.2+l*(e.lo?.25:.095));Gt(e,T(n,"#d8d0b0",.4),[0,h.p[1],h.p[2]-h.rz*.9],[0,.08,-.2],.075)}e.lo||B(l=>{let h=i.hand[l>0?0:1];for(let d=-1.5;d<=1.5;d++)Gt(e,"#2a2416",[h[0]+d*.08,h[1]-.12,h[2]+.2],[d*.03,-.2,.2],.025)})}),e.lo||A(e,4,()=>{for(let l=0;l<4;l++){let h=j(i,.5+l*.1);B(d=>e.limb(T(n,"#000",.22),[d*.08,h.p[1],h.p[2]+h.rz*.98],[d*h.rx*.92,h.p[1]+.1,h.p[2]+h.rz*.45],.03,.022))}}),ee(e,i,.95,()=>{Ze(e,n,{w:.92,jaw:.9,noNose:!0}),B(l=>{e.ball("#100c08",.085,.075,.06,l*.13,.46,.26),A(e,6,()=>e.ball(s?"#8ae0ff":"#e8d850",.03,.03,.03,l*.13,.46,.31)),e.lo||e.ball("#100c08",.025,.04,.02,l*.04,.34,.33)}),e.ball("#1a0806",.16,.09,.08,0,.17,.24),Fe(e,.2,.31,.2,.08,5),e.lo||A(e,4,()=>e.limb("#7a3a3a",[0,.15,.3],[.05,-.22,.42],.06,.02)),ft(e,n,.44,.2,.14,.07),e.lo||A(e,8,()=>{for(let l=0;l<9;l++)e.limb("#1a1812",[(l-4)*.06,.86-Math.abs(l-4)*.03,-.1],[(l-4)*.12,.2+l%3*.15,-.45],.022,.006)})},4,-.25)}function $c(e,t){let a=t.col(t.pick(["#b8a880","#a89870","#c4b690"])),s=T(a,"#2a2010",.3),n=/greater|fungal/.test(t.n),i=re(e,{H:n?6.4:5.7,B:1.02,skin:a,skinT:3,lean:.1,stance:.34,feet:"bare",hands:[l=>[l.sh*.9,l.chest[1]-.35,l.chest[2]+1.9],l=>[-l.sh,l.hipY+.2,l.chest[2]+.5]]});A(e,3,()=>{for(let l=0;l<(e.lo?5:12);l++){let h=j(i,l/(e.lo?4.5:11)),d=(l%2?1:-1)*.06;e.loft(l%3?s:T(a,"#fff8e0",.3),[[h.p[0],h.p[1]-.045+d,h.p[2],h.rx*1.04,h.rz*1.06],[h.p[0],h.p[1]+.045-d,h.p[2],h.rx*1.04,h.rz*1.06]],14,{open:1})}if(!e.lo)for(let[l,h]of[[i.shoulder[0],i.elbow[0]],[i.elbow[0],i.hand[0]],[i.shoulder[1],i.elbow[1]],[i.elbow[1],i.hand[1]],[i.hip,i.knee[0]],[i.knee[0],i.ankle[0]],[i.hip,i.knee[1]],[i.knee[1],i.ankle[1]]])for(let d of[.3,.66])e.limb(s,Z(l,h,d),Z(l,h,d+.05),.17-d*.06,.17-d*.06);e.limb(s,i.hand[0],K(i.hand[0],[.1,-1.3,-.2]),.05,.02)}),n&&(ie(e,i,"#4a3a5a",i.hipY*.35,1.15,.1,3,.2),A(e,2,()=>e.ball("#d8b040",.14,.14,.06,0,j(i,.8).p[1],j(i,.8).p[2]+j(i,.8).rz*1.18))),ee(e,i,.95,()=>{Ze(e,a,{noNose:!0});for(let l=0;l<4;l++)e.ring(l%2?s:a,.31-Math.abs(l-1.5)*.02,.026,0,.15+l*.2,0,Q/2+(l%2?.14:-.14),0,14);e.box("#140e08",.34,.09,.05,0,.42,.31),B(l=>A(e,6,()=>e.ball("#f0a020",.03,.025,.02,l*.1,.465,.33)))},3,.08)}function el(e,t){let a=t.col("#a8a48c"),s=re(e,{H:6,B:.82,skin:a,torsoC:"#2a2c30",legC:"#2e2a26",shinC:"#3a3a3e",sleeve:"#2e2a28",boot:"#2a2420",lean:.1,hands:[[.2,.46,.15],null],grips:[!0,!1]});xe(e,s,"#4a4c52",2,1.1),ie(e,s,"#2c2624",s.hipY*.5,1.15,.1,3,.2),$(e,s,.14,"#2a1c14",1.18,.14),Be(e,s,"#1c1a22",.25),B(n=>A(e,2,()=>e.ball("#5a5c60",.26,.2,.3,n*(s.sh+.04),s.chest[1]-.02,s.chest[2]))),ye(e,s.hand[0],3,0,.9),ee(e,s,.95,()=>{t.head("skull",a),B(n=>A(e,6,()=>e.ball("#7ae8ff",.055,.05,.04,n*.145,.45,.34))),A(e,2,()=>{e.loft("#4a4a42",[[0,.5,-.06,.4,.42],[0,.78,-.05,.38,.4],[0,.98,-.06,.2,.22],[0,1.04,-.06,.03,.03]],16);for(let n=0;n<7;n++){let i=n/7*Oe;e.cyl("#8a7a3a",.05,.004,.26,Math.sin(i)*.37,.72,Math.cos(i)*.39-.05,5)}})},0)}function os(e,t,a,s,n){A(e,s?3:7,()=>{e.loft(a,[[.3,.5,-.8,.05,.04,.3],[.16,1.2,-.45,.42,.26,.3],[.04,2.3,-.1,.6,.4,.18],[0,3.4,0,.48,.34,.07],[0,4.3,.05,.74,.4,.03],[0,4.7,.08,.48,.3,0],[0,4.95,.1,.2,.18,0]],22,{n:7,twist:.25}),B(i=>{ce(e,a,[i*.66,4.45,.05],[i*1.05,3.8,.55],[.22,.14]),ce(e,a,[i*1.05,3.8,.55],[i*.72,3.95,1.45],[.14,.05]);for(let l=-1;l<2;l++)e.limb(a,[i*.72,3.95,1.45],[i*(.72+l*.13),3.78-Math.abs(l)*.03,1.95],.045,.008)});for(let i=0;i<(e.lo?3:8);i++){let l=i*2.4;e.limb(a,[Math.sin(l)*.42,2.2+i%3*.5,Math.cos(l)*.3-.2],[Math.sin(l)*.95,.8+i%4*.35,-.9-i%3*.3],.1,.006)}})}function tl(e,t){let a=t.col("#0c0a12");os(e,t,a,!0),A(e,3,()=>e.loft(a,[[0,4.85,.1,.2,.2],[0,5.25,.14,.34,.34],[0,5.65,.14,.28,.3],[0,5.85,.12,.04,.05]],14)),B(s=>A(e,6,()=>e.ball("#b8a8ff",.045,.03,.02,s*.11,5.35,.47)))}function al(e,t){let a=t.col("#22202a");os(e,t,a,!0),A(e,3,()=>e.loft(a,[[0,4.7,-.15,.55,.35],[0,5.3,-.15,.52,.46],[0,5.8,-.05,.34,.4],[0,6.05,-.14,.05,.08]],16,{fold:.05,n:9})),e.ball("#050406",.3,.38,.18,0,5.33,.2),B(s=>A(e,6,()=>e.ball("#ff3018",.055,.045,.03,s*.11,5.4,.38)))}function nl(e,t){let a=t.col("#c8bc98");t.bones(a,9),A(e,0,()=>B(s=>{e.limb("#e0d4ac",[s*.34,8.6,.12],[s*.72,9.15,.04],.11,.07),e.limb("#e0d4ac",[s*.72,9.15,.04],[s*.68,9.6,-.18],.07,.01)}))}function il(e,t){let a=t.col("#7a6a58");A(e,0,()=>{e.loft(a,[[0,1,0,.8,.8],[0,1.6,0,1.25,1.25],[0,2.8,0,1.3,1.3],[0,3.6,0,.95,.95],[0,4,0,.45,.45]],20,{rough:.07});for(let s=0;s<3;s++){let n=s*Oe/3+Q,i=Math.sin(n),l=Math.cos(n);ce(e,a,[i*.7,1.3,l*.7],[i*1.35,.1,l*1.35],[.4,.3,.34]);let h=s*Oe/3+Q/3;ce(e,a,[Math.sin(h)*1.15,2.7,Math.cos(h)*1.15],[Math.sin(h)*2.05,2.1,Math.cos(h)*2.05],[.28,.22]),ce(e,a,[Math.sin(h)*2.05,2.1,Math.cos(h)*2.05],[Math.sin(h)*2.4,3,Math.cos(h)*2.4],[.2,.14]);for(let f=-1;f<2;f++)e.limb("#3a3028",[Math.sin(h)*2.4,3,Math.cos(h)*2.4],[Math.sin(h+f*.1)*2.75,3.3,Math.cos(h+f*.1)*2.75],.09,.008);let d=s*Oe/3;e.ball("#1a1410",.3,.26,.16,Math.sin(d)*1.26,2.6,Math.cos(d)*1.26,1,0,d),A(e,6,()=>e.ball("#f0c030",.14,.12,.08,Math.sin(d)*1.37,2.6,Math.cos(d)*1.37,1,0,d))}e.ball("#200c08",.55,.12,.55,0,3.98,0)});for(let s=0;s<12;s++)A(e,0,()=>{let n=s/12*Oe;e.cyl("#e0d4b8",.09,.004,.42,Math.sin(n)*.5,3.95,Math.cos(n)*.5,5,-Math.cos(n)*.5,0,Math.sin(n)*.5)})}function sl(e,t){let a=t.col("#8a2a20"),s="#3a3230";A(e,8,()=>{e.ball(a,1.7,1.9,1.7,0,7,0,2),e.ball(T(a,"#f0a040",.4),1.3,1.2,1.2,0,6.4,.7);for(let n=0;n<14;n++){let i=n/14*Oe;e.limb(T(a,"#000",.3),[Math.sin(i)*1.4,6.3,Math.cos(i)*1.4],[Math.sin(i)*1.9,5.2,Math.cos(i)*1.9],.2,.01)}for(let n=-2;n<3;n++)e.limb(T(a,"#f0a040",.3),[n*.3,8.6,-.2],[n*.7,10-Math.abs(n)*.3,-.8],.16,.01)}),A(e,0,()=>{e.limb(s,[0,7.5,1.55],[0,7.1,2.6],.55,.1,10),e.limb(s,[0,6.8,1.5],[0,6.75,2.25],.3,.06,8)}),B(n=>{A(e,7,()=>{e.ball("#f0e0a0",.26,.26,.2,n*.75,7.85,1.35),e.ball("#100804",.12,.14,.1,n*.78,7.85,1.53)});for(let i of[-1,1])A(e,4,()=>{let l=[n*.9,5.9,i*.7],h=[n*2,4.6,i*1.6],d=[n*1.7,.3,i*1.4];ce(e,"#c8a050",l,h,[.32,.2]),ce(e,"#c8a050",h,d,[.18,.12]);for(let f=-1;f<2;f++)e.limb("#c8a050",d,[d[0]+f*.5,.06,d[2]+.7*(f?.7:1)],.1,.03)})})}function rl(e,t){let a=t.col("#c8d0d8"),s=re(e,{H:3,B:.66,skin:a,lean:.3,squat:.3,legs:1.1,arms:1.1,torsoC:t.pick(["#2a5a7a","#5a2a6a"]),legC:"#2a2a3a",boot:"#1a1a24",hands:[[.25,.5,.18],null],grips:[!0,!1]});ye(e,s.hand[0],.9,.3,1.1),ee(e,s,1.25,()=>{Ze(e,a,{w:.9,jaw:.7,nose:.05}),B(n=>Ke(e,n*.12,.46,.29,.065,"#1a2a5a","#e8f0ff")),ft(e,a,.48,.42,.35,.08),A(e,8,()=>{for(let n=0;n<8;n++)e.limb("#f0f0ff",[(n%3-1)*.12,.84,-.05-n%2*.1],[(n%3-1)*.3,1.1-n%4*.1,-.5-n%3*.12],.07,.006)})})}function ol(e,t){let a=t.col("#86868a"),s=re(e,{H:2.2,B:1.1,skin:a,skinT:8,legs:.75,arms:1.2,squat:.4,feet:"bare",claw:"#2a2420",hands:[[.42,.5,.06],[-.42,.5,.06]]});B(n=>{let i=n>0?0:1;A(e,4,()=>{De(e,T(a,"#a86a6a",.4),s.shoulder[i],s.elbow[i],j(s,.1).p),De(e,T(a,"#a86a6a",.4),s.elbow[i],s.hand[i],j(s,.1).p)})}),Ta(e,a,s.hip,[[0,-.2,-.4],[.15,-.3,-.75]],[.09,.06,.02]),ee(e,s,1.6,()=>{Ze(e,a,{w:1.05,jaw:.9,noNose:!0}),B(n=>{e.ball("#3a6ac8",.14,.12,.08,n*.13,.46,.26),Ke(e,n*.13,.46,.32,.065,"#10101a","#e8c040"),A(e,0,()=>e.limb("#d8ccaa",[n*.18,.8,0],[n*.3,1.12,-.08],.065,.008))}),ft(e,a,.5,.3,.2),e.ball("#1a1214",.07,.05,.05,0,.3,.33),Fe(e,.1,.31,.18,.13,2)},8)}function $i(e,t,a){let s=t.col(a?t.pick(rt):"#d8cbb8"),n=re(e,{H:a?5.9:5.6,B:a?1.14:.9,skin:s,muscle:!0,lean:a?0:.3,squat:a?0:.25,feet:a?"boot":"bare",claw:a?void 0:"#2a2018",hands:[i=>[i.sh*.8,i.chest[1]-.2,i.chest[2]+1.1],i=>[-i.sh,i.chest[1]-.8,i.chest[2]+.8]]});ie(e,n,a?"#d8ccb0":"#4a4034",n.hipY*(a?.72:.5),1.1,.08,3,a?.08:.2),$(e,n,.08),a&&B(i=>{let l=i>0?0:1;A(e,1,()=>ce(e,"#4a3020",Z(n.elbow[l],n.hand[l],.3),Z(n.elbow[l],n.hand[l],.85),[.17,.12]))}),ee(e,n,.93,()=>{t.head("bald",s,"#181210"),a?A(e,2,()=>e.ball("#b0683a",.2,.22,.06,0,.6,-.36)):A(e,8,()=>{for(let i=0;i<14;i++){let l=Q*.45+i/13*Q*1.1;e.limb("#c8c0a8",[Math.sin(l)*.3,.7,Math.cos(l)*.3-.04],[Math.sin(l)*.42,-.05-i%3*.12,Math.cos(l)*.38-.1],.035,.008)}})})}function cs(e,t,a,s=.72,n=.2){let i=j(t,s),l=i.p[2]+i.rz*1.2;A(e,2,()=>{if(e.ball(a,n,n,.045,0,i.p[1],l),!e.lo)for(let h=0;h<9;h++){let d=-Q/2+h*Q/8;e.limb(a,[Math.sin(d)*n*1.15,i.p[1]+Math.cos(d)*n*1.15,l],[Math.sin(d)*n*2,i.p[1]+Math.cos(d)*n*2,l-.02],.028,.004,4)}e.box(a,n*3.4,.04,.04,0,i.p[1]-n*.5,l)})}function cl(e,t){let a=t.col(t.pick(["#26262c","#1e2026","#2a2830"])),s=t.pick(["#d8ac3e","#d8ac3e","#c4c8d0"]),n=T(a,"#fff",.1),i=re(e,{H:t.pick([5.8,6,6.2]),B:1.12,skin:a,skinT:2,waist:.85,torsoC:a,torsoT:2,legC:a,legT:2,sleeve:a,sleeveT:2,boot:a,handC:"#34343a",hands:[[.19,.48,.15],[-.2,.53,.17]],grips:[!0,!1]});xe(e,i,a,2,1.1),cs(e,i,s),A(e,2,()=>{for(let h=0;h<4;h++){let d=j(i,.1-h*.11);e.loft(h%2?a:n,[[0,d.p[1]-.1-h*.06,d.p[2],d.rx*(1.2+h*.09),d.rz*(1.2+h*.1)],[0,d.p[1]+.1-h*.06,d.p[2],d.rx*(1.12+h*.08),d.rz*(1.12+h*.09)]],16,{open:1})}B(h=>{let d=h>0?0:1;e.ball(a,.42,.27,.44,h*(i.sh+.08),i.chest[1]-.02,i.chest[2]),e.ring(s,.36,.03,h*(i.sh+.1),i.chest[1]+.02,i.chest[2],Q/2,0,14),e.ball(a,.17,.17,.17,...i.knee[d]),e.ball(a,.15,.15,.15,...i.elbow[d]),e.cyl(s,.09,.004,.3,i.elbow[d][0]+h*.12,i.elbow[d][1],i.elbow[d][2],6,0,0,-h*Q/2);for(let[p,o]of[[i.elbow[d],i.hand[d]],[i.knee[d],i.ankle[d]]])e.limb(s,K(Z(p,o,.15),[0,0,.15]),K(Z(p,o,.8),[0,0,.13]),.022,.016,5);let f=[h*i.sh*.75,i.chest[1],i.chest[2]-.42];for(let p=0;p<(e.lo?2:5);p++){let o=p*(e.lo?2.6:1),c=[h*(i.sh*.75+.3+o*.16),i.chest[1]+2.1-o*.34,i.chest[2]-.7-o*.07];e.limb(a,f,c,.075,.012,5),e.lo||e.limb(s,Z(f,c,.55),c,.028,.006,4)}})}),Be(e,i,"#141218",.45);let l=i.hand[0];A(e,1,()=>e.cyl("#d8d0b8",.06,.06,3.2,l[0],l[1]-1.5,l[2]+.06,8)),A(e,2,()=>{e.cyl("#141418",.1,.07,1,l[0],l[1]+1.7,l[2]+.06,8),e.limb("#141418",[l[0],l[1]+2.7,l[2]+.06],[l[0],l[1]+3.15,l[2]+.06],.1,.006),e.ring(s,.1,.028,l[0],l[1]+1.8,l[2]+.06,Q/2,0,10)}),A(e,6,()=>e.ball("#ffd860",.05,.08,.05,l[0],l[1]+2.35,l[2]+.15)),B(h=>{let d=h>0?0:1;A(e,2,()=>e.ring("#c8743c",.12,.03,...Z(i.elbow[d],i.hand[d],.9),Q/2,0,10))}),ye(e,i.hand[1],1.4,0,2.9),ee(e,i,1,()=>A(e,2,()=>{e.loft(a,[[0,-.02,.02,.24,.26],[0,.2,.06,.34,.4],[0,.42,.04,.36,.42],[0,.66,-.02,.36,.4],[0,.9,-.08,.22,.26],[0,1,-.14,.03,.05]],16),A(e,6,()=>e.box("#ffb840",.42,.028,.03,0,.48,.42)),e.box("#050506",.5,.075,.07,0,.455,.405),e.loft(a,[[0,.2,.4,.02,.05],[0,.36,.5,.03,.06],[0,.44,.42,.02,.03]],8),e.box(s,.045,.4,.045,0,.62,.36,-.5),B(h=>{for(let d=0;d<3;d++)e.limb(d?a:s,[h*.32,.62-d*.09,-.08],[h*(.62-d*.05),1.3-d*.24,-.34-d*.1],.045,.006,5)}),e.loft(a,[[0,.2,-.34,.3,.1],[0,.12,-.56,.2,.04],[0,.1,-.68,.02,.02]],8)}),2)}function ll(e,t){let a=/smoke/.test(t.n),s=t.col(a?"#5a5a62":"#c84a18"),n=re(e,{H:3.4,B:.8,skin:s,lean:.3,squat:.35,arms:1.15,claw:"#1a1008",feet:"bare",hands:[[.3,.52,.16],[-.3,.52,.16]]});B(i=>{let l=[i*.15,n.chest[1],n.chest[2]-.2],h=[i*1.2,n.chest[1]+.8,-.6],d=[[i*2.1,n.chest[1]+.4,-.8],[i*1.7,n.chest[1]-.5,-.8],[i*.9,n.chest[1]-.7,-.6]];A(e,4,()=>{e.limb(s,l,h,.07,.05),d.forEach(f=>e.limb(s,h,f,.035,.01)),De(e,T(s,"#200808",.4),h,d[0],d[1]),De(e,T(s,"#200808",.4),h,d[1],d[2]),De(e,T(s,"#200808",.4),h,d[2],l)})}),Ta(e,s,n.hip,[[0,-.6,-.6],[.2,-.8,-1.3]],[.1,.06,.01]),ee(e,n,1.15,()=>{Ze(e,s,{w:.95,jaw:.85,nose:.09}),B(i=>{A(e,6,()=>e.ball("#ffe060",.055,.045,.04,i*.12,.47,.29)),e.limb("#241008",[i*.18,.82,.02],[i*.32,1.1,-.12],.07,.006)}),ft(e,s,.46,.34,.2),Fe(e,.2,.3,.2,.08,4)})}function hl(e,t){let a=t.col("#a89a6a"),s=re(e,{H:3,B:.72,skin:a,lean:.25,squat:.28,arms:1.25,handS:1.7,claw:"#2a2014",torsoC:t.pick(["#4a5a2a","#6a4a22","#5a2a1a"]),legC:"#3a3020",boot:"#4a2e1a",hands:[[.26,.5,.2],null]});ie(e,s,"#4a3a22",s.hipY*.6,1.2,.1,3,.16),$(e,s,.12),ee(e,s,1.35,()=>{Ze(e,a,{w:.9,jaw:.85,noNose:!0}),e.limb(a,[0,.46,.3],[0,.3,.72],.06,.012),B(n=>Ke(e,n*.12,.48,.29,.06,"#100804","#d8e060")),ft(e,a,.46,.55,.4,.1),Fe(e,.2,.3,.22,.08,5),A(e,3,()=>{e.cyl("#7a2a1a",.36,.02,.8,0,.72,-.1,12,-.45)})})}function dl(e,t){if(/giant|ogre/.test(t.n))return is(e,t);let a=t.R,s=/thorcin|wiskin|halfbest|sir /.test(t.n),n=/woman|female|witch|priestess|queen|lady|girl|harpy/.test(t.n)||a()<.28,i=/child|boys?\b/.test(t.n),l=/king|lord|prince|emperor/.test(t.n),h=t.role==="poor"||/slave|cook/.test(t.n),d=/bandit|brigand|thief|assassin/.test(t.n),f=t.role==="war"||d,p=t.role==="robe"||l||n&&!f&&a()<.65,o=t.col(t.pick(s?["#d8ac88","#c99a72","#e0b896"]:rt)),c=t.pick(s?["#8a6a3a","#a0602a","#5a3a1e","#777777"]:ut),r=t.col(t.pick(Fc)),m=i?3.6:n?5.2+a()*.35:5.4+a()*(s?.7:.35),b=l?t.pick(["#5a1a4a","#7a1a1a","#1a3a6a"]):r,u=h?null:t.role==="robe"?t.pick(["staff","book",null]):f?t.pick(d?["dagger","dagger",null]:["spear","sword","shield"]):l?"staff":null,g=f&&!d&&a()<.7,x=t.pick(["#3a2a20","#2e2e36","#4a3a28"]),y=a()<.5?[.03,.5,.19]:null,v=[u==="book"?[.08,.6,.17]:u?[.19,.48,.13]:p?y:null,u==="book"?[-.08,.6,.17]:u==="shield"||u==="spear"?[-.19,.54,.17]:p&&y?[-y[0],y[1],y[2]]:null],M=re(e,{H:m,B:n?.86:/smith|arena|wrangler|sergeant/.test(t.n)?1.18:.96+a()*.12,sh:n?.62:.7,waist:n?.84:1,skin:o,torsoC:h?"#8a7a60":b,legC:p?b:h?o:x,sleeve:h?void 0:b,long:p||a()<.5,feet:h?"bare":"boot",hands:v,grips:[!!u,u==="shield"||u==="spear"||u==="book"]}),_=t.pick(["#c8a050","#8a3a2a","#2a4a6a","#d8ccb0"]);if(p?St(e,M,b,l?"#d8b040":_):h?(ie(e,M,"#7a6a50",M.hipY*.62,1.2,.1,3,.14),$(e,M,.12,"#6a5a3a")):(bt(e,M,r,M.hipY*(n?.55:.66)),$(e,M,.14)),g&&(xe(e,M,"#7a7e84",2,1.12),wt(e,M,"#8a8e94",.2,.92,6,16),xt(e,M,"#4a3424",M.hipY*.68,11)),/cook/.test(t.n)&&ie(e,M,"#d8d2c0",M.hipY*.5,1.12,.2),(t.lead||l||!h&&!g&&a()<.28)&&Be(e,M,t.pick(["#6a1f1a","#2a3a5a","#3a4a2a","#4a2a4a"]),.55),u==="spear"&&(Ue(e,M.hand[0],m+1.4),Ye(e,M.hand[1],1.1)),u==="sword"&&ye(e,M.hand[0],2.3),u==="dagger"&&ye(e,M.hand[0],1.1,.1,1.2),u==="shield"&&(ye(e,M.hand[0],2.2),Ye(e,M.hand[1],1.2)),u==="staff"&&zt(e,M.hand[0],m+.6,(w,E,R)=>A(e,2,()=>e.ball("#c9a040",.14,.18,.14,w,E,R))),u==="book"){let w=Z(M.hand[0],M.hand[1],.5);A(e,1,()=>e.box("#7a3b2e",.9,.08,.6,w[0],w[1]-.08,w[2]+.1,.5)),A(e,3,()=>e.box("#e6dcc0",.8,.06,.52,w[0],w[1]+0,w[2]+.1,.5))}ee(e,M,i?1.15:.93,()=>t.head(g?"soldier":l?"king":n?"woman":h&&a()<.4?"bald":"man",o,c))}function fi(e,t,a,s=0){if(t==="bald")return;let n=(i=0)=>e.loft(a,[[0,.42,-.17,.33,.22],[0,.6,-.11,.358,.32],[0,.76+i*.5,-.06,.345,.37],[0,.91+i,-.05,.26,.29],[0,1+i,-.05,.05,.06]],16,{fold:.03,n:13});A(e,8,()=>{if(t==="tonsure")return e.loft(a,[[0,.36,-.16,.34,.22],[0,.55,-.11,.355,.31],[0,.68,-.08,.34,.34]],16,{open:1});if(n(t==="curls"||t==="mop"?.04:0),t==="curls")for(let i=0;i<(e.lo?7:24);i++){let l=i*2.4+s,h=.6+i%5*.085,d=.33-Math.max(0,h-.76)*.7,f=Math.cos(l)*d-.07;f>.16&&h<.78||e.ball(a,.1,.095,.1,Math.sin(l)*d,h,f)}if(t==="mop")for(let i=-3;i<=3;i++)e.limb(a,[i*.075,.88,.14],[i*.1+.03,.66-(i&1)*.05,.29],.075,.012);(t==="long"||t==="shaggy")&&e.loft(a,[[0,t==="long"?-.45:-.1,-.22,.28,.1],[0,.02,-.22,.37,.16],[0,.4,-.18,.38,.24],[0,.7,-.1,.34,.3]],14,{fold:t==="long"?.05:.12,n:10}),t==="braids"&&B(i=>{let l=[i*.31,.5,-.05];for(let h=0;h<(e.lo?2:6);h++){let d=[i*(.34+h*(e.lo?.03:.008)),l[1]-(e.lo?.45:.14),.02+h*.025];e.ball(a,.085,.1,.085,...Z(l,d,.5)),l=d}e.ball("#a83a2a",.05,.04,.05,...l)}),t==="bun"&&(e.ball(a,.2,.19,.19,0,.84,-.34),e.ring("#a83a2a",.13,.025,0,.8,-.27,Q/2-.8,0,10)),t==="tail"&&(e.limb(a,[0,.66,-.36],[0,.34,-.52],.14,.09),e.limb(a,[0,.34,-.52],[0,-.08,-.46],.09,.02),e.ring("#4a2a1a",.1,.025,0,.52,-.44,Q/2-.5,0,10))})}function Aa(e,t,a){t&&A(e,8,()=>{if(t==="full"||t==="braided"||t==="long"){let s=t==="full"?-.2:-.55;e.loft(a,[[0,s,.26,.04,.035],[0,s*.45,.24,.17,.09],[0,0,.22,.25,.15],[0,.16,.14,.29,.19],[0,.32,.04,.31,.23]],14,{fold:.08,n:9}),t==="braided"&&B(n=>{e.limb(a,[n*.09,-.3,.3],[n*.13,-.72,.32],.055,.02),e.ring("#c9a040",.045,.016,n*.115,-.56,.31,Q/2,0,8)})}t==="chin"&&e.loft(a,[[0,-.12,.26,.03,.03],[0,.02,.26,.1,.06],[0,.15,.24,.13,.07]],10),t!=="sideburns"&&t!=="chin"&&B(s=>e.limb(a,[s*.02,.3,.36],[s*.17,.2,.31],.04,.012,5)),t==="sideburns"&&B(s=>e.loft(a,[[s*.24,.12,.14,.06,.07],[s*.3,.32,.08,.07,.11],[s*.31,.55,.02,.05,.09]],8))})}var bi={cap:(e,t,a)=>A(e,3,()=>{e.loft(t,[[0,.72,-.05,.38,.4],[0,.92,-.07,.34,.36],[0,1.06,-.12,.2,.24],[0,1.1,-.14,.03,.04]],14),e.limb(["#c8402a","#d8d0b0","#3a7a4a"][a%3],[.3,.86,-.05],[.52,1.28,-.34],.055,.006)}),brim:(e,t)=>A(e,3,()=>{e.cyl(t,.56,.54,.06,0,.74,-.04,18),e.loft(t,[[0,.76,-.04,.36,.37],[0,1.02,-.05,.3,.31],[0,1.08,-.05,.06,.06]],14),e.ring("#c8a050",.35,.03,0,.82,-.04,Q/2,0,14)}),scarf:(e,t)=>A(e,3,()=>{e.loft(t,[[0,.46,-.2,.34,.24],[0,.68,-.1,.375,.37],[0,.9,-.07,.28,.31],[0,1.01,-.07,.04,.05]],16,{fold:.02,n:9}),e.ball(t,.11,.08,.09,0,.48,-.42),e.limb(t,[0,.46,-.42],[.1,.14,-.44],.07,.012)}),hood:(e,t)=>A(e,3,()=>e.loft(t,[[0,-.05,-.2,.38,.24],[0,.4,-.2,.42,.34],[0,.76,-.14,.41,.38],[0,1.02,-.12,.25,.29],[0,1.1,-.14,.03,.05]],16,{fold:.03,n:9})),helm:(e,t)=>A(e,2,()=>{e.loft(t,[[0,.62,-.05,.39,.41],[0,.84,-.05,.37,.39],[0,1.01,-.06,.2,.22],[0,1.08,-.06,.03,.03]],16),e.ring(T(t,"#000",.3),.39,.035,0,.65,-.05,Q/2,0,16)})};function ls(e,t,a,s=3){e.lo||A(e,2,()=>{for(let n=0;n<s;n++){let i=j(t,.25+n*.7/s);for(let l=0;l<11;l++){let h=(l+n%2/2)/11*Oe;e.ball(a,.022,.022,.022,i.p[0]+Math.sin(h)*i.rx*1.14,i.p[1],i.p[2]+Math.cos(h)*i.rz*1.14)}}})}function ci(e,t,a,s=.34){let n=j(t,s),i=t.u;A(e,3,()=>{let l=n.p[2]+n.rz*1.36;e.loft(a,[[0,t.hipY*.36,l+.12*i,n.rx*.82,.03],[0,t.hipY*.75,l+.07*i,n.rx*.72,.03],[0,n.p[1],l,n.rx*.56,.025]],12,{fold:.03,n:7})})}function es(e,t,a){let s=j(t,.1);e.lo||A(e,1,()=>{e.limb("#6a4a2a",[a*s.rx*1.12,s.p[1],s.p[2]+.05],[a*s.rx*1.2,s.p[1]-.42,s.p[2]+.18],.018,.018,5),e.ball("#4a3020",.07,.09,.06,a*s.rx*1.2,s.p[1]-.45,s.p[2]+.18)})}function fl(e,t){let a=t.R,s=t.n,n=/automaton/.test(s),i=/phlebotomas|plumthorn|chief/.test(s),l=/roskelly|carloman|lieutenant/.test(s),h=/thie(f|ves)/.test(s),d=!h&&/fighter|guard/.test(s),f=/female|kerrie|phoebe/.test(s)||!i&&!/\bmale|big jacoby|milo|corbel/.test(s)&&a()<(d||h||l?.3:.45);n&&(e.mono="#b08a4a");let p=t.col(t.pick(["#d8ac88","#c99a72","#b98a62","#e0b896"])),o=t.pick(["#5a3a20","#8a5a28","#2a1c12","#a0602a","#c89a58"]),c=t.pick(["#d8ccb0","#c8b890","#b8c0b8","#d0a888"]),r=t.pick(["#6a7a3a","#8a4a2a","#3a5a6a","#7a3a4a","#b0842a","#4a6a4a","#7a5a8a"]),m=t.pick(["#5a4028","#3a3a44","#6a5a3a"]),b=i?1.3:f?1.02:t.pick([1,1.12,1.24]),u=i?"axe":l?"sword":h?"dagger":d?t.pick(["spear","spear","club"]):null,g=re(e,{H:t.pick([3.05,3.2,3.35])+(i?.15:0),B:b,legs:.86,sh:f?.64:.7,waist:f?.86:1.08,skin:p,torsoC:i?"#70747a":c,torsoT:i?2:3,legC:f&&!d&&!h?c:m,sleeve:i?"#70747a":h?"#2e2a2c":c,sleeveT:i?2:3,long:i||h||a()<.4,feet:"bare",footS:1.6,hands:[u?[.22,.47,.14]:null,d||i?[-.2,.5,.17]:null],grips:[!!u,d||i]});e.lo||A(e,8,()=>B(M=>{let _=g.ankle[M>0?0:1],w=g.u*1.6;for(let E=0;E<5;E++)e.ball(T(o,"#000",.15),.03*w,.025*w,.035*w,_[0]+(E%3-1)*.045*w,_[1]-.14*w,_[2]+(.12+E*.045)*w)})),i?(wt(e,g,"#8a8e94",.1,.98,8,16),ie(e,g,"#5a5e66",g.hipY*.6,1.18,.12,2),$(e,g,.14,"#3a2414",1.18,.14),Be(e,g,"#7a1a2a",.45),A(e,8,()=>e.ring("#d8c8a8",.34,.1,0,g.chest[1]+.1,g.chest[2]-.05,Q/2-.25,0,14)),Ye(e,g.hand[1],.72,"#5a2a20","#b08a3c")):d?(xe(e,g,"#6a4424",1,1.12),ls(e,g,"#b8b4a8"),xt(e,g,"#4a2e18",g.hipY*.66,10),$(e,g,.14,"#2e1c10",1.2,.14),Ye(e,g.hand[1],.72,t.pick(["#7a4b2a","#5a3a1a","#6a5a2a"])),es(e,g,1)):h?(xe(e,g,"#3a2c22",1,1.11),ie(e,g,"#2e2420",g.hipY*.7,1.14,.12,1),$(e,g,.14,"#1a1210",1.18,.12),st(e,g,"#2a1c14",1),es(e,g,-1)):l?(bt(e,g,r,g.hipY*.42,3,1.14),$(e,g,.14,"#2e2016",1.24,.14),e.lo||A(e,2,()=>{for(let M=0;M<4;M++){let _=j(g,.34+M*.18);e.ball("#d8b040",.035,.035,.025,0,_.p[1],_.p[2]+_.rz*1.18)}})):f?(xe(e,g,r,3,1.1),ie(e,g,t.pick(["#6a4a5a","#4a6a5a","#8a5a3a","#5a5a7a","#9a7a3a"]),g.hipY*.22,1.4,.24,3,.1),a()<.6&&ci(e,g,t.pick(["#e8e2d0","#d8c8a0","#c8d0c0"])),$(e,g,.24,"#4a3020",1.14,.1)):(xe(e,g,r,3,1.12),$(e,g,.14,"#3a2414",1.16,.12),ie(e,g,r,g.hipY*.8,1.1,.12),e.lo||A(e,2,()=>{for(let M=0;M<3;M++){let _=j(g,.3+M*.2);e.ball("#d8b040",.03,.03,.02,.05,_.p[1],_.p[2]+_.rz*1.16)}}),a()<.35&&ci(e,g,"#7a5a3a",.2));let x=g.hand[0];u==="spear"&&Ue(e,x,4.3),u==="club"&&gt(e,x,1.5),u==="sword"&&ye(e,x,1.5,.2),u==="dagger"&&(ye(e,x,.9,.1,1.1),a()<.5&&ye(e,g.hand[1],.8,.1,1.3)),u==="axe"&&(A(e,1,()=>e.cyl(ze,.045,.045,2.6,x[0],x[1]-.8,x[2]+.08,7)),A(e,2,()=>B(M=>{e.push(x[0],x[1]+1.6,x[2]+.08,0,.8),e.loft(He,[[M*.06,0,0,.04,.18],[M*.34,0,0,.03,.34],[M*.56,0,0,.004,.5]],8),e.pop()})),A(e,1,()=>{e.limb("#8a5a2a",[-.55,g.hipY*.7,g.chest[2]-.55],[.45,g.chest[1]+.75,g.chest[2]-.62],.035,.035,5),e.limb("#d8d0c0",[-.55,g.hipY*.7,g.chest[2]-.55],[.45,g.chest[1]+.75,g.chest[2]-.62],.006,.006,4)}));let y=f?t.pick(["braids","bun","long","curls","tail"]):t.pick(["curls","curls","curls","mop","shaggy"]),v=d?a()<.45?"helm":null:h?a()<.65?"hood":null:l?"brim":i||n?null:f?a()<.3?"scarf":null:a()<.2?"cap":a()<.12?"brim":null;ee(e,g,1.32,()=>{t.head("bald",p,o),fi(e,v==="hood"?"mop":y,o,t.seed),A(e,4,()=>{e.lo||(e.ball(T(p,"#c85a4a",.3),.07,.062,.07,0,.35,.38),B(M=>e.ball(T(p,"#c85a4a",.22),.085,.07,.05,M*.17,.34,.24)))}),f||Aa(e,i?"sideburns":a()<.4?t.pick(["sideburns","sideburns","chin"]):null,o),i&&Aa(e,"chin",o),v&&bi[v](e,v==="helm"?"#8a8e94":v==="hood"?"#2a2826":v==="brim"?T(r,"#000",.3):r,t.seed)}),e.mono=null}function bl(e,t){let a=t.col(t.pick(["#c99a72","#a87a5a","#8a7a74"])),s=t.pick(["#7a4a24","#3a2a1a","#9a9a9a","#a04a20"]),n=re(e,{H:4.3,B:1.5,legs:.82,arms:1.08,skin:a,torsoC:"#5a4030",legC:"#3a2a20",sleeve:"#5a4030",long:!0,stance:.46,hands:[[.24,.46,.15],null],grips:[!0,!1]});xe(e,n,"#6a6e74",2,1.1),wt(e,n,"#7a7e84",.2,.92,5,16),ie(e,n,"#4a3424",n.hipY*.6,1.2,.1,1),$(e,n,.14,"#2e2016",1.2,.2);let i=n.hand[0];A(e,1,()=>e.cyl(ze,.06,.055,3.2,i[0],.5,i[2]+.05,8)),A(e,2,()=>{e.push(i[0],3.3,i[2]+.05),e.loft(He,[[0,0,-.12,.09,.13],[0,0,.1,.08,.14],[0,-.02,.4,.05,.3],[0,-.05,.62,.012,.48]],10,{axis:"z"}),e.pop()}),ee(e,n,1.22,()=>{t.head("man",a,s),A(e,8,()=>e.loft(s,[[0,-.7,.34,.05,.04],[0,-.4,.34,.2,.1],[0,-.08,.32,.3,.17],[0,.2,.2,.32,.2],[0,.32,.08,.3,.22]],14,{fold:.08,n:9}))})}function ul(e,t){let a=t.col(t.pick(["#7f8466","#8a8a72","#6e7460"])),s=t.pick(["#4c443a","#5a5348","#3f4440"]),n=re(e,{H:5.6,B:.96,skin:a,lean:.28,squat:.14,stance:.4,torsoC:s,legC:s,shinC:void 0,feet:"bare",hands:[i=>[i.sh*.9,i.chest[1]-.3-t.R()*.5,i.chest[2]+1.8],i=>[-i.sh*1.1,i.chest[1]-.9-t.R()*.8,i.chest[2]+1.3]]});if(ie(e,n,s,n.hipY*.6,1.2,.14,3,.25),mn(e,n,"#4a2a22",9,.08,t.seed+3,!0),!e.lo){let i=t.seed%2?1:-1;A(e,4,()=>{let l=j(n,.62);e.ball("#3a120e",l.rx*.42,.34,.12,i*l.rx*.5,l.p[1],l.p[2]+l.rz*.86,2)}),A(e,0,()=>{for(let l=0;l<4;l++){let h=j(n,.5+l*.075);e.limb("#c8bc98",[i*h.rx*.12,h.p[1],h.p[2]+h.rz*1.1],[i*h.rx*.84,h.p[1]+.06,h.p[2]+h.rz*.74],.03,.022,5)}}),A(e,3,()=>{for(let l=0;l<12;l++){let h=l*2.4+t.seed,d=j(n,l<7?.06:.86),f=[Math.sin(h)*d.rx*1.16,d.p[1],d.p[2]+Math.cos(h)*d.rz*1.2],p=.5+l%4*.22;De(e,T(s,"#000",l%3*.14),K(f,[-.11,0,0]),K(f,[.11,0,0]),K(f,[l%2?.08:-.08,-p,.05]))}})}ee(e,n,.95,()=>{Ze(e,a,{w:.95,jaw:.95,noNose:!0}),B(i=>{e.ball("#1a1410",.075,.06,.05,i*.12,.46,.28),A(e,7,()=>e.ball("#c8c8a0",.035,.035,.03,i*.12,.46,.31))}),e.box("#1a0a06",.2,.09,.05,0,.16,.29,0,0,.15),A(e,8,()=>{for(let i=0;i<9;i++)e.limb("#2a2620",[(i-4)*.06,.86-Math.abs(i-4)*.025,-.08],[(i-4)*.1,.3+i%3*.15,-.4+i%2*.1],.03,.006)})},4,.18)}var Vt=["#d8ac88","#c99a72","#e0b896"],gn=["#c89a58","#a0602a","#b84a1a","#8a6a3a"],yt=(e,t=.35)=>/female|woman/.test(e.n)||!/\bmale\b/.test(e.n)&&e.R()<t,Ra=e=>/child|boys\b/.test(e.n);function pt(e,t,a){let s=a.female,n=Ra(t),i=a.H??(n?3.6:s?5.25+t.R()*.3:5.45+t.R()*.35);return re(e,{H:i,B:a.B??(s?.88:1),sh:s?.62:.7,waist:s?.84:1,...a})}function mt(e,t,a,s){ee(e,a,s.s??(Ra(t)?1.15:.93),()=>{t.head("bald",s.skin,s.hair),fi(e,s.style,s.hair,t.seed),Aa(e,s.beard,s.hair),s.hat&&bi[s.hat](e,s.hatC,t.seed),s.extra&&s.extra()})}function pl(e,t){let a=yt(t,.4),s=/war mage|wizard/.test(t.n),n=t.col(t.pick([...rt,...Vt])),i=t.pick([...ut,...gn]),l=t.pick(["#1e3470","#24407e","#1a2a5a"]),h="#c8ccd8",d=pt(e,t,{female:a,skin:n,torsoC:s?l:"#70747c",torsoT:s?3:2,legC:"#22263a",sleeve:s?l:"#70747c",sleeveT:s?3:2,long:!0,boot:"#2a2026",hands:[[.19,.49,.14],s?null:[-.2,.53,.17]],grips:[!0,!s]});if(s?(St(e,d,l,h),xe(e,d,"#4a2a6a",3,1.2),$(e,d,.3,h,1.26,.1),Be(e,d,"#101830",.4),zt(e,d.hand[0],d.H+.7,(f,p,o)=>{A(e,2,()=>e.ring(h,.17,.03,f,p+.12,o,0,0,12)),A(e,6,()=>e.ball("#8ab8ff",.09,.15,.09,f,p+.12,o))})):(wt(e,d,"#8a8e94",.2,.95,6,16),bt(e,d,l,d.hipY*.55,3,1.14),$(e,d,.14,"#1a1418",1.26,.14),ye(e,d.hand[0],2.3),Ye(e,d.hand[1],1,l,h)),!e.lo){let f=j(d,.72),p=f.p[2]+f.rz*(s?1.3:1.22);A(e,2,()=>{for(let c=0;c<8;c++)e.box(h,.025,.34,.025,0,f.p[1]-.17,p,0,0,c*Q/8)});let o=j(d,.12);A(e,1,()=>e.box("#4a2a1a",.34,.4,.18,o.rx*1.3,o.p[1]-.46,o.p[2]+.1,0,.9))}mt(e,t,d,{skin:n,hair:i,style:a?t.pick(["bun","tail","long"]):t.pick(["curls","shaggy","tail","tonsure"]),beard:!a&&t.R()<.3?t.pick(["chin","full"]):null,hat:s&&t.R()<.35?"hood":!s&&t.R()<.5?"helm":null,hatC:s?l:"#9aa0aa"})}function ml(e,t){let a=yt(t,.5),s=t.col(t.pick([...rt,...Vt])),n=t.pick(ut),i=pt(e,t,{female:a,H:a?5:5.3,B:.9,skin:s,torsoC:"#2a2830",legC:"#24222a",sleeve:"#2a2830",long:!0,boot:"#1c1a1e",hands:[[.19,.48,.14],null],grips:[!0,!1]});bt(e,i,"#1c1a22",i.hipY*.62,3,1.14),$(e,i,.14,"#4a3420",1.24,.14),cs(e,i,"#d8ac3e",.7,.16),st(e,i,"#4a3420",1),A(e,1,()=>e.box("#6a5232",.9*i.u,1*i.u,.45*i.u,0,i.chest[1]-1.1*i.u,i.chest[2]-.75*i.u)),ye(e,i.hand[0],2),mt(e,t,i,{skin:s,hair:n,style:a?t.pick(["tail","bun"]):t.pick(["shaggy","curls","mop"])})}function gl(e,t){let a=t.col(t.pick(["#c8a890","#b89880","#d0b4a0"])),s="#e4e2da",n="#c0a84a",i=/publius|commander/.test(t.n),l=pt(e,t,{female:!1,H:5.6,B:.94,skin:a,torsoC:"#6a6e74",torsoT:2,legC:"#5a5e64",legT:2,sleeve:"#6a6e74",sleeveT:2,long:!0,lean:.14,boot:"#3a2a1c",hands:[[.19,.47,.14],[-.2,.53,.17]],grips:[!0,!0]});if(wt(e,l,"#8a8e94",.2,.95,7,16),bt(e,l,n,l.hipY*.55,3,1.14),$(e,l,.14,"#3a2414",1.24,.14),!e.lo){let h=j(l,.68),d=h.p[2]+h.rz*1.22,f="#4a1a1a",p=h.p[1]-.16;A(e,3,()=>{for(let[o,c,r,m]of[[-.24,0,-.24,.32],[-.24,.32,-.15,.14],[-.15,.14,-.06,.32],[-.06,.32,-.06,0],[.1,0,.1,.32],[.03,0,.17,0],[.03,.32,.17,.32]])e.limb(f,[o,p+c,d],[r,p+m,d],.025,.025,4);for(let o=0;o<9;o++){let c=j(l,.02),r=o*.7;De(e,T(n,"#3a2a10",.3),[Math.sin(r)*c.rx*1.2,l.hipY*.57,Math.cos(r)*c.rz*1.3],[Math.sin(r+.25)*c.rx*1.2,l.hipY*.57,Math.cos(r+.25)*c.rz*1.3],[Math.sin(r+.12)*c.rx*1.3,l.hipY*(.36+o%3*.05),Math.cos(r+.12)*c.rz*1.4])}})}i&&Be(e,l,"#8a7430",.5),ye(e,l.hand[0],3,0,.5),Ye(e,l.hand[1],1.05,"#8a7a3a","#6a6050"),mt(e,t,l,{skin:a,hair:s,style:"long",beard:t.pick(["full","long","chin"]),extra:()=>{e.lo||A(e,4,()=>B(h=>{for(let d=0;d<3;d++)e.limb(T(a,"#000",.28),[h*.06,.62+d*.055,.325],[h*.2,.63+d*.05,.3],.008,.006,4);e.limb(T(a,"#000",.25),[h*.09,.36,.36],[h*.17,.2,.31],.009,.006,4)}))}})}function xl(e,t){let a=yt(t),s=Ra(t),n=t.lead||/sub-chief/.test(t.n),i=t.col(t.pick(["#a8724a","#97653f","#b98a62"])),l=t.pick(["#181210","#3a2416","#5a3a1e"]),h=t.pick(["#7a5a34","#5a3e26","#8a7050","#4a3a2a"]),d=pt(e,t,{female:a,H:s?3.4:a?5:5.6,B:a?1:1.22,skin:i,muscle:!a,lean:.26,squat:.16,arms:1.12,jut:.14,stance:.46,feet:"bare",hands:[s?null:[.21,.45,.15],null],grips:[!s,!1]});ie(e,d,h,d.hipY*.46,1.6,.2,8,.14),a?xe(e,d,h,8,1.1):A(e,8,()=>{let f=j(d,.96),p=j(d,.15);e.limb(h,[-d.sh*.7,f.p[1]+.1,f.p[2]+f.rz*.5],[p.rx*.7,p.p[1],p.p[2]+p.rz*.9],.16,.2),e.limb(h,[-d.sh*.7,f.p[1]+.1,f.p[2]+f.rz*.3],[p.rx*.5,p.p[1],p.p[2]-p.rz],.16,.2)}),$(e,d,.1,"#3a2a1a",1.2,.1),n&&(Be(e,d,"#4a3420",.9),A(e,0,()=>{for(let f=0;f<9;f++){let p=j(d,.94),o=-1+f*.25;e.cyl("#e0d6b8",.035,.004,.24,Math.sin(o)*p.rx*1.05,p.p[1]-.2-Math.cos(o)*.14,p.p[2]+Math.cos(o)*p.rz*1.2,4,Q)}})),s||(t.R()<.5?gt(e,d.hand[0],2.3):Ue(e,d.hand[0],5.6,"#6a6660")),mt(e,t,d,{skin:i,hair:l,style:t.pick(["shaggy","long","shaggy"]),beard:!a&&!s?t.pick(["full","long","full"]):null,extra:()=>A(e,4,()=>e.box(T(i,"#000",.12),.5,.1,.14,0,.54,.25))})}function yl(e,t){let a=/master|sergeant|overseer/.test(t.n),s=yt(t,.2),n=t.col(t.pick(rt)),i=t.pick(ut),l=a?"#8a6a1a":"#b08a2a",h="#4a2e1c",d=pt(e,t,{female:s,B:a?1.14:void 0,skin:n,torsoC:h,legC:h,sleeve:h,long:!0,boot:"#2e1e12",hands:[[.19,.48,.14],null],grips:[!0,!1]});if(bt(e,d,l,d.hipY*.6),$(e,d,.14,"#2e1e12",1.2,.18),!e.lo){let f=j(d,.1);A(e,2,()=>{e.ring("#b8b0a0",.11,.022,-f.rx*.9,f.p[1]-.16,f.p[2]+f.rz*1.05,0,0,10);for(let p=0;p<3;p++)e.box("#8a8a80",.04,.3,.03,-f.rx*.9+(p-1)*.08,f.p[1]-.54,f.p[2]+f.rz*1.08,0,0,(p-1)*.18)})}a?(Be(e,d,"#3a2416",.55),A(e,2,()=>{let f=j(d,.8);e.ring("#d8b040",f.rx*.7,.035,0,f.p[1]+.16,f.p[2]+f.rz*.55,Q/2-.7,0,18)}),ns(e,d.hand[0])):t.R()<.5?gt(e,d.hand[0],1.6):zt(e,d.hand[0],d.H+.2,null),mt(e,t,d,{skin:n,hair:i,style:s?t.pick(["bun","tail"]):t.pick(["curls","shaggy","tonsure","bald"]),beard:!s&&t.R()<.35?t.pick(["chin","full","sideburns"]):null,hat:t.R()<.35?"brim":null,hatC:h})}function vl(e,t){let a=yt(t,.45),s=t.col(t.pick([...rt,...Vt])),n=t.pick([...ut,...gn]),i=t.pick(["#8a7a5a","#7a6a50","#968870"]),l=pt(e,t,{female:a,B:a?.8:.88,skin:s,lean:.28,squat:.1,feet:"bare",hands:t.R()<.4?[[.04,.5,.2],[-.04,.5,.2]]:[null,null]});xe(e,l,i,3,1.1),ie(e,l,i,l.hipY*(a?.36:.5),1.55,.2,3,.1),$(e,l,.14,"#5a4a30",1.16,.07),A(e,2,()=>e.ring("#5a5c60",.22*l.u,.045*l.u,0,l.neck[1]+.02,l.neck[2],Q/2+.2,0,14)),mt(e,t,l,{skin:s,hair:n,style:a?t.pick(["long","shaggy"]):t.pick(["shaggy","mop","bald"]),beard:!a&&t.R()<.35?"full":null})}function Ml(e,t){let a=yt(t,.2),s=t.col(t.pick([...rt,...Vt])),n=t.pick(ut),i=t.pick(["whip","fork","whip"]),l=pt(e,t,{female:a,B:a?1:1.24,skin:s,muscle:!a,legC:"#3a2a20",torsoC:a?"#5a4030":void 0,boot:"#2e1e12",stance:.46,hands:[[.22,.46,.14],null],grips:[!0,!1]});ie(e,l,"#5a3a22",l.hipY*.6,1.16,.2,1),st(e,l,"#3a2414",1),$(e,l,.14,"#2e1a10",1.2,.22),B(d=>{let f=d>0?0:1;A(e,1,()=>ce(e,"#4a3020",Z(l.elbow[f],l.hand[f],.35),Z(l.elbow[f],l.hand[f],.86),[.17,.12]))}),A(e,1,()=>e.ball("#4a3020",.34,.22,.36,l.sh+.05,l.chest[1],l.chest[2]));let h=l.hand[0];i==="whip"?A(e,1,()=>{e.limb("#2a1a10",K(h,[0,-.2,0]),K(h,[0,.35,.2]),.06,.045);let d=K(h,[0,.35,.2]);for(let f=1;f<=12;f++){let p=f/12,o=[h[0]+Math.sin(p*9)*.5*p+p*.4,Math.max(.06,h[1]+.35-p*(h[1]+.5)),h[2]+.2+Math.sin(p*Q)*.7];e.limb("#2a1a10",d,o,.04*(1-p*.7),.04*(1-p*.75),5),d=o}}):(Ue(e,h,6.4),A(e,2,()=>B(d=>{e.limb(He,[h[0],h[1]+2.9,h[2]+.04],[h[0]+d*.28,h[1]+3.1,h[2]+.04],.04,.04),e.limb(He,[h[0]+d*.28,h[1]+3.1,h[2]+.04],[h[0]+d*.28,h[1]+3.65,h[2]+.04],.04,.006)}))),mt(e,t,l,{skin:s,hair:n,style:a?"tail":t.pick(["bald","bald","shaggy","tail"]),beard:!a&&t.R()<.6?t.pick(["full","chin","sideburns"]):null})}function _l(e,t){let a=yt(t,.3),s=t.col(t.pick(rt)),n=t.pick([...ut,"#8a8a8a"]),i=t.pick(["#7a1a3a","#6a2a7a","#1a3a6a"]),l="#e4dcc8",h=pt(e,t,{female:a,skin:s,torsoC:l,legC:l,sleeve:l,long:!0,boot:"#6a4a2a",hands:[[.08,.58,.18],null],grips:[!0,!1]});St(e,h,l,i),A(e,3,()=>{let f=j(h,.98),p=j(h,.5),o=j(h,.08);e.limb(T(l,"#000",.08),[h.sh*.85,f.p[1]+.1,f.p[2]],[0,p.p[1],p.p[2]+p.rz*1.2],.2,.17),e.limb(T(l,"#000",.08),[0,p.p[1],p.p[2]+p.rz*1.2],[-o.rx*1.05,o.p[1],o.p[2]+o.rz*.8],.17,.15),e.limb(i,[h.sh*.85,f.p[1]+.16,f.p[2]+.1],[-o.rx*.9,o.p[1]+.12,o.p[2]+o.rz*1.3],.05,.05)});let d=h.hand[0];A(e,3,()=>e.limb("#e8ddba",K(d,[-.3,-.1,.1]),K(d,[.2,.12,.1]),.08,.08)),A(e,1,()=>{e.ball(ze,.1,.1,.1,d[0]-.32,d[1]-.11,d[2]+.1),e.ball(ze,.1,.1,.1,d[0]+.22,d[1]+.13,d[2]+.1)}),mt(e,t,h,{skin:s,hair:n,style:a?t.pick(["bun","bun","braids"]):t.pick(["tonsure","curls","bald"]),beard:!a&&t.R()<.3?"chin":null})}function wl(e,t){let a=yt(t,.3),s=/wiskin|thorcin/.test(t.n),n=t.col(t.pick(s?Vt:rt)),i=t.pick(s?gn:ut),l=t.pick(["#6a1f4a","#1f5a4a","#8a3a1a","#2a3a7a"]),h=t.pick(["#c8a860","#d8ccb0"]),d=pt(e,t,{female:a,B:a?.98:1.18,skin:n,torsoC:h,legC:"#3a2a20",sleeve:l,long:!0,boot:"#4a2e1a",hands:[[.14,.52,.2],null],grips:[!0,!1]});St(e,d,l,"#d8b040",d.hipY*.28),$(e,d,.2,"#4a2e1a",1.3,.16),A(e,8,()=>e.ring(t.pick(["#d8ccb0","#5a3a24"]),.27*d.u,.085*d.u,0,d.neck[1]-.04,d.neck[2]-.02,Q/2+.15,0,14));let f=j(d,.1);A(e,1,()=>{e.ball("#6a4a2a",.19,.22,.14,f.rx*1.12,f.p[1]-.25,f.p[2]+f.rz*.9),e.box("#5a3a20",.4,.46,.2,-f.rx*1.2,f.p[1]-.5,f.p[2]+.2,0,-.8)});let p=d.hand[0];A(e,1,()=>e.ball("#8a6a3a",.2,.24,.2,...p)),A(e,2,()=>e.ball("#d8b040",.07,.03,.07,p[0],p[1]+.24,p[2])),mt(e,t,d,{skin:n,hair:i,style:a?t.pick(["bun","long","braids"]):t.pick(["curls","tonsure","bald"]),beard:!a&&t.R()<.6?t.pick(["full","chin","sideburns"]):null,hat:a?t.R()<.5?"scarf":null:t.pick(["brim","cap",null]),hatC:T(l,"#000",.15)})}function Sl(e,t){let a=yt(t),s=Ra(t),n=t.col(t.pick(Vt)),i=t.pick(["#c89a58","#d8b468","#b84a1a","#a0602a"]),l=t.pick(["#2a4a6a","#6a2a22","#3a5a3a","#7a6a4a"]),h=pt(e,t,{female:a,H:s?3.8:a?5.65:6.2,B:a?.96:1.14,skin:n,torsoC:l,legC:"#4a3a2c",sleeve:l,long:t.R()<.5,boot:"#4a3020",hands:[s?null:[.21,.46,.14],s?null:[-.2,.53,.17]],grips:[!s,!s]});if(bt(e,h,l,h.hipY*(a?.4:.62)),$(e,h,.14,"#3a2414",1.2,.16),!s&&t.R()<.55&&(xe(e,h,"#6a6e74",2,1.14),wt(e,h,"#8a8e94",.25,.92,5,16)),A(e,8,()=>{e.ring("#8a7a68",.34*h.u,.13*h.u,0,h.chest[1]+.08,h.chest[2]-.08,Q/2-.2,0,16)}),!s){Be(e,h,t.pick(["#5a4a3a","#3a2e24","#6a6660"]),.6),Ye(e,h.hand[1],1.3,t.pick(["#7a2a1a","#2a4a6a","#8a7a3a"]));let d=h.hand[0];A(e,1,()=>e.cyl(ze,.055,.05,3.2,d[0],d[1]-1.1,d[2]+.06,8)),A(e,2,()=>{e.push(d[0],d[1]+1.95,d[2]+.06),e.loft(He,[[0,0,-.1,.08,.12],[0,0,.1,.07,.13],[0,-.03,.38,.04,.28],[0,-.08,.6,.01,.46]],10,{axis:"z"}),e.pop()})}mt(e,t,h,{skin:n,hair:i,style:a?"braids":t.pick(["long","long","braids","tail"]),beard:!a&&!s?t.pick(["braided","full","braided"]):null,hat:!s&&t.R()<.35?"helm":null,hatC:"#8a8e94"})}function El(e,t){let a=yt(t),s=Ra(t),n=t.col(t.pick(Vt)),i=t.pick(gn),l=t.pick(["#5a6a2a","#8a5a1a","#5a3a2a","#3a5a5a"]),h=T(l,"#f0e0b0",.4),d=pt(e,t,{female:a,skin:n,torsoC:l,legC:a?l:"#8a7a5a",sleeve:l,long:!0,boot:"#5a3a20",hands:[s||a?null:[.19,.48,.14],null],grips:[!s&&!a,!1]});bt(e,d,l,d.hipY*(a?.24:.62)),$(e,d,.14,"#4a2e1a",1.18,.13),e.lo||A(e,3,()=>{let f=j(d,.06),p=d.hipY*(a?.3:.66);for(let o=0;o<16;o++){let c=o/16*Oe;e.limb(h,[Math.sin(c)*f.rx*1.14,f.p[1],f.p[2]+Math.cos(c)*f.rz*1.18],[Math.sin(c)*f.rx*1.46,p,Math.cos(c)*f.rz*1.52],.018,.018,4)}for(let o of[.35,.7]){let c=1.14+o*.3;e.loft(h,[[0,f.p[1]+(p-f.p[1])*o-.018,f.p[2]*.7,f.rx*(c+.012),f.rz*(c+.05)],[0,f.p[1]+(p-f.p[1])*o+.018,f.p[2]*.7,f.rx*(c+.012),f.rz*(c+.05)]],18,{open:1})}a||B(o=>{let c=o>0?0:1;for(let r=0;r<4;r++){let m=Z(d.knee[c],d.ankle[c],.12+r*.2);e.ring("#4a3020",.16*d.u-r*.012,.018,...m,Q/2+(r%2?.35:-.35),0,10)}})}),a&&ci(e,d,"#d8ccb0"),!s&&!a&&(Ue(e,d.hand[0],d.H+1.2),A(e,1,()=>e.box("#4a2e1a",.11,1.1,.08,-j(d,.1).rx*1.2,j(d,.1).p[1]-1.05,.12,-.3))),mt(e,t,d,{skin:n,hair:i,style:a?t.pick(["braids","bun","long"]):t.pick(["shaggy","curls","mop"]),beard:!a&&!s?t.pick(["sideburns","full","sideburns"]):null,hat:a&&t.R()<.45?"scarf":null,hatC:"#d8ccb0",extra:()=>{!a&&!s&&A(e,8,()=>B(f=>e.limb(i,[f*.02,.3,.37],[f*.2,.08,.33],.045,.008,5)))}})}function Al(e,t){let a=t.col(t.pick(["#8a96a4","#7a8490","#9a9cae"])),s=t.pick(["#e8e4d8","#c8c0a0"]),n=/leader|lieutenant/.test(t.n),i=re(e,{H:4,B:1.02,skin:a,legs:.84,arms:1.15,lean:.2,squat:.14,torsoC:"#3a2e34",legC:"#2e2a30",sleeve:"#3a2e34",long:!1,boot:"#24201e",hands:[[.23,.47,.15],null],grips:[!0,!1]});xe(e,i,"#4a3a30",1,1.1),ls(e,i,"#8a8478"),ie(e,i,"#2e2428",i.hipY*.66,1.18,.1,3,.16),$(e,i,.14,"#1a1414",1.18,.14),n&&Be(e,i,"#4a1a3a",.4),t.R()<.5?Ue(e,i.hand[0],5.2,"#8a7a90"):ye(e,i.hand[0],1.5,1.4),ee(e,i,1.3,()=>{Ze(e,a,{w:1,jaw:.8,nose:.05}),B(l=>{A(e,7,()=>e.ball("#e8f0ff",.09,.09,.06,l*.13,.47,.28)),e.lo||e.ball("#6a7890",.028,.028,.02,l*.13,.47,.34)}),ft(e,a,.44,.22,.14),e.box("#20141c",.2,.03,.05,0,.2,.3),A(e,8,()=>{for(let l=0;l<(e.lo?7:18);l++){let h=l*2.4,d=.7+l%3*.09;Math.cos(h)>.55||e.limb(s,[Math.sin(h)*.24,d,Math.cos(h)*.25-.06],[Math.sin(h)*.55,d+.16-l%4*.14,Math.cos(h)*.52-.1],.06,.006,5)}}),Aa(e,n?"long":"chin",s)})}function Tl(e,t){let a=t.col("#8a857c");e.mono=a,e.monoT=0;let s=re(e,{H:4.3,B:1.5,legs:.82,arms:1.08,skin:a,torsoC:a,legC:a,sleeve:a,long:!0,stance:.46,hands:[[.24,.46,.15],null],grips:[!0,!1]});xe(e,s,a,0,1.1),ie(e,s,a,s.hipY*.6,1.2,.1,0),$(e,s,.14,a,1.2,.2);let n=s.hand[0];A(e,0,()=>{e.cyl(a,.07,.065,3,n[0],.5,n[2]+.05,8),B(i=>e.limb(a,[n[0],3.3,n[2]+.05],[n[0],3.05-(i>0?0:.15),n[2]+.05+i*.9],.12,i>0?.012:.08))}),ee(e,s,1.22,()=>{t.head("bald",a,a),fi(e,"shaggy",a),Aa(e,"full",a),B(i=>e.ball("#14100c",.06,.045,.03,i*.118,.5,.34)),bi.cap(e,a,0)}),e.mono=null}function Rl(e,t){let a=t.col(t.pick(["#3f7a5a","#4a8468","#356a52"])),s=re(e,{H:5.9,B:1.06,skin:a,skinT:9,muscle:!0,lean:.14,squat:.18,stance:.46,feet:"web",neckR:1.7,claw:"#1c2a20",handS:1.4,hands:[[.21,.45,.14],null],grips:[!0,!1]});A(e,9,()=>e.loft("#b8d0a0",s.rings.slice(1,7).map(n=>[0,n[1],n[2]+n[4]*.3,n[3]*.72,n[4]*.8]),14)),mn(e,s,T(a,"#000",.3),40,.07,t.seed+1),hi(e,s,"#38d890",3,.03),ie(e,s,"#3a4a30",s.hipY*.68,1.15,.06,5,.2),t.R()<.5?Ue(e,s.hand[0],6.8,"#d8ccb0"):gt(e,s.hand[0],2.4,"#c8bc9c"),ee(e,s,1.05,()=>{t.head("fish",a),A(e,0,()=>B(n=>e.limb("#d8ccaa",[n*.24,.62,.12],[n*.46,1,-.02],.07,.006)))},9)}function ui(e,t,a){let s=t.col(a.col||"#8a857c");e.mono=s,e.monoT=/iron|bronze|gold|metal/.test(t.n)?2:/crystal|glass/.test(t.n)?7:0;let n=re(e,{H:a.H,B:a.B,skin:s,muscle:!0,stance:.42,feet:"bare",hands:a.hands||[null,null],grips:a.grips});if(a.dress&&a.dress(n,s),ee(e,n,a.hs||.93,()=>{a.head?a.head():t.head("bald",s)},0),e.mono=null,a.eyes){let i=a.hs||.93;e.push(n.head[0],n.head[1]-.1*n.u,n.head[2],0,i*n.u),A(e,6,()=>B(l=>e.ball(a.eyes,.05,.04,.03,l*(a.ex||.12),a.ey||.46,a.ez||.31))),e.pop()}return n}var pi=(e,t,a)=>s=>{xe(e,s,t,0,1.12),ie(e,s,t,s.hipY*.64,1.2,.1),xt(e,s,t,s.hipY*.72,12),$(e,s,.14,t,1.2),a&&Be(e,s,t,.6)};function Il(e,t){let a=/iron|steel|bronze|metal/.test(t.n),s=/clay/.test(t.n),n=/flesh/.test(t.n),i=t.col(a?"#5a5e66":s?"#9a5e3c":n?"#a87868":"#8a8478"),l=T(i,"#000",.3),h=T(i,"#fff",.12),d=a?"#ff5a18":"#ffb840",f=a?2:s||n?4:0,p=8.4,o=(r,m,b,u)=>A(e,f,()=>{s||n?ce(e,i,r,m,[b,b*1.18,u]):e.limb(i,r,m,b,u,a?10:6)}),c=(r,m,b,u,g,x,y=0,v=i)=>A(e,f,()=>{s||n?e.ball(v,r/2,m/2,b/2,u,g+m/2,x,2,0,y):e.box(v,r,m,b,u,g,x,0,y)});if(B(r=>{o([r*.72,4,0],[r*.9,2.35,.12],.5,.42),o([r*.9,2.25,.12],[r*.95,.55,0],.46,.5),c(1.15,.62,1.55,r*.98,0,.2,r*.06,l),c(.95,.7,.95,r*.9,1.92,.2,r*.1,h),o([r*1.7,6.05,0],[r*2.3,4.35,-.05],.46,.38),o([r*2.3,4.25,-.05],[r*2.38,2.6,.35],.42,.56),c(.85,.7,.85,r*2.3,3.95,-.05,r*.2,l),c(1.15,1.15,1.2,r*2.4,1.45,.45,r*.1,h);for(let m=0;m<4;m++)c(.22,.5,.26,r*(2+m*.26),1.05,.95-Math.abs(m-1.5)*.06,0,i);A(e,f,()=>s||n?e.ball(i,.95,.78,.9,r*1.62,6.15,-.05,2):a?e.loft(h,[[r*1.62,5.55,-.05,.92,.9],[r*1.62,6.3,-.05,.86,.84],[r*1.62,6.75,-.05,.5,.5],[r*1.62,6.85,-.05,.08,.08]],16):e.rock(h,.98,.82,.92,r*1.65,6.2,-.05,t.seed+r+2,.12))}),c(1.75,.9,1.25,0,3.55,0,0,l),A(e,f,()=>{e.loft(i,[[0,4.3,0,.72,.55],[0,4.9,.05,.95,.72],[0,5.7,.1,1.62,1.02],[0,6.45,0,1.55,.92],[0,6.85,-.05,.72,.6]],s||n?20:a?14:8,{rough:s?.07:n?.04:0,sq:s||n?1:.72})}),c(1.05,.95,.95,0,6.65,.3,0,h),c(1.2,.24,.3,0,7.3,.72,0,l),A(e,6,()=>B(r=>e.box(d,.24,.1,.06,r*.22,7.12,.78))),c(.62,.2,.16,0,6.78,.76,0,l),a)A(e,2,()=>{for(let[r,m,b]of[[4.55,.8,.62],[5.55,1.55,1],[6.35,1.58,.95]])if(e.loft("#8a6a34",[[0,r-.06,.06,m,b],[0,r+.06,.06,m,b]],14,{sq:.72,open:1}),!e.lo)for(let u=0;u<14;u++){let g=u/14*Oe,x=Math.sin(g),y=Math.cos(g);e.ball("#b8bcc2",.07,.07,.07,Math.sign(x)*Math.abs(x)**.72*m,r,.06+Math.sign(y)*Math.abs(y)**.72*b,0)}e.ring("#8a6a34",.34,.07,0,5.55,1.1,0),A(e,6,()=>e.ball(d,.22,.22,.08,0,5.55,1.08))});else if(!e.lo){let r=m=>{for(let b=0;b<m.length-1;b++)e.limb(s?T(i,"#200800",.5):"#2e2a24",m[b],m[b+1],.035,.025,5)};if(r([[-.5,6.3,.98],[-.2,5.85,1.1],[-.45,5.45,.98],[-.15,5,.76]]),r([[.9,6.4,.86],[.65,6.05,1.02],[.8,5.7,.9]]),r([[-.95,1.7,.5],[-.8,1.25,.52],[-1,.8,.46]]),A(e,6,()=>{for(let[m,b]of[[[0,6.2,1.06],[0,5.35,1.04]],[[-.34,5.95,1.07],[.34,5.95,1.07]],[[-.24,5.55,1.03],[.24,5.75,1.05]]])e.limb(d,m,b,.03,.03,5)}),n)for(let m=0;m<9;m++)e.limb("#2a1210",[-.55+m*.13,5.1+m*.11-.07,1.04],[-.45+m*.13,5.1+m*.11+.07,1.04],.02,.02,5)}}function Cl(e,t){let a=t.col("#d2c8ac"),s=T(a,"#3a2a10",.4),n="#7a5a44",i=t.pick(["sword","spear","axe","sword"]),l=i!=="spear"&&t.R()<.5,h=t.R()*.18,d=re(e,{H:5.8,B:.5,skin:a,skinT:0,torsoC:"#14100c",torsoT:0,lean:.08+h*.5,squat:h*.5,stance:.38,noHands:!0,legT:9,feet:"none",hidden:!0,hands:[[.19,.47,.15],l?[-.17,.55,.17]:null]});if(A(e,0,()=>{let f=r=>{let m=j(d,r);return[0,m.p[1],m.p[2]-.14]};for(let r=0;r<(e.lo?4:13);r++){let m=f(r/(e.lo?3:12));e.ball(a,.11,.075,.11,...m,1),e.lo||Gt(e,s,[0,m[1],m[2]-.08],[0,-.05,-.13],.045)}for(let r=0;r<(e.lo?3:6);r++){let m=.48+r*(e.lo?.18:.085),b=f(m),u=.34+Math.sin((r+.8)*(e.lo?.9:.5))*.14,g=.25+Math.sin((r+1)*(e.lo?.8:.45))*.1;B(x=>te(e,a,[[x*.06,b[1]+.08,b[2]],[x*u*.8,b[1]+.04,b[2]+.05],[x*u,b[1]-.06,b[2]+g],[x*u*.72,b[1]-.13,b[2]+g*1.75],[x*.08,b[1]-.15,b[2]+g*1.95]],[.045,.042,.038,.034,.03]))}let p=j(d,.95),o=j(d,.62);e.limb(a,[0,p.p[1],p.p[2]+.36],[0,o.p[1],o.p[2]+.4],.065,.045),B(r=>{let m=r>0?0:1;e.limb(a,[0,p.p[1]+.02,p.p[2]+.34],d.shoulder[m],.045,.05),e.ball(a,.2,.26,.06,r*.32,p.p[1]-.22,p.p[2]-.28,1,0,r*.3),e.loft(a,[[r*.1,d.hip[1]-.18,d.hip[2]+.02,.08,.08],[r*.28,d.hip[1]+.05,d.hip[2]-.04,.2,.09],[r*.34,d.hip[1]+.34,d.hip[2]-.1,.15,.05]],8);let b=d.shoulder[m],u=d.elbow[m],g=d.hand[m],x=[r*.2,d.hip[1],d.hip[2]],y=d.knee[m],v=d.ankle[m];for(let[M,_,w]of[[b,u,.065],[u,g,.042],[x,y,.085],[y,v,.062]])e.limb(a,M,_,w,w*.82,6),e.ball(a,w*1.55,w*1.3,w*1.55,...M,1),e.ball(a,w*1.3,w*1.2,w*1.3,..._,1);e.lo||(e.limb(s,K(u,[r*.07,0,0]),K(g,[r*.05,0,0]),.025,.022),e.limb(s,K(y,[r*.09,-.05,-.02]),K(v,[r*.06,0,-.03]),.028,.024));for(let M=-1.5;M<=1.5;M++){let _=[v[0]+M*.085+r*.02,.04,v[2]+.48-Math.abs(M)*.05];if(e.limb(a,[v[0],.16,v[2]+.02],_,.045,.028,5),!e.lo){let w=[g[0]+M*.05,g[1]-.17,g[2]+.08];e.limb(a,g,w,.028,.022,5),e.limb(a,w,[w[0],w[1]-.1,w[2]+.05],.022,.012,5)}}e.ball(a,.09,.08,.12,v[0],.14,v[2]-.06)});let c=j(d,1.08);e.limb(a,f(.98),d.head,.075,.065)}),e.lo||A(e,3,()=>ie(e,d,t.pick(["#4a3a2a","#3a3028","#4a2a22"]),d.hipY*.66,1.35,.04,3,.26)),A(e,1,()=>e.loft("#3a2a1c",[[0,d.hip[1]+.1,d.hip[2],.42,.3],[0,d.hip[1]+.28,d.hip[2],.42,.3]],12,{open:1})),i==="sword"&&ye(e,d.hand[0],2.5,.2,.75),i==="spear"&&Ue(e,d.hand[0],7,n),i==="axe"){let f=d.hand[0];A(e,1,()=>e.cyl(ze,.055,.05,2.8,f[0],f[1]-.9,f[2]+.05,7)),A(e,2,()=>{e.push(f[0],f[1]+1.55,f[2]+.05),e.loft(n,[[0,0,-.1,.08,.12],[0,0,.1,.07,.12],[0,-.02,.36,.045,.26],[0,-.04,.56,.01,.44]],10,{axis:"z"}),e.pop()})}l&&Ye(e,d.hand[1],.9,"#4a3a26",n),ee(e,d,.92,()=>{t.head("skull",a),B(f=>A(e,6,()=>e.ball(t.pick(["#ff5020","#60c8ff","#80ff60"]),.025,.025,.02,f*.145,.45,.345)))},0,.05)}function Pl(e,t){let a=/orator/.test(t.n),s=/chess/.test(t.n),i=ui(e,t,{H:s?4:a?8:6.4,B:a?1:1.12,eyes:"#40d0a0",hands:[s||!a?[.2,.48,.13]:[.1,.6,.17],null],grips:[!0,!1],dress:(l,h)=>a||s?St(e,l,h,h):pi(e,h)(l)});e.mono=t.col("#8a857c"),a?A(e,0,()=>e.cyl("#e8e2d4",.14,.14,1.2,i.hand[0][0]-.5,i.hand[0][1],i.hand[0][2]+.1,8,0,0,Q/2)):s?zt(e,i.hand[0],4.4):Ue(e,i.hand[0],8),e.mono=null}function ts(e,t,a){let s="#e8e2d4";ui(e,t,{H:11.2,B:1.3,eyes:"#30e0a0",hs:1.05,ex:a==="ibis"?.2:.17,ey:a==="ibis"?.46:.5,ez:a==="ibis"?.24:.27,dress:pi(e,"#8a857c"),head:()=>{e.mono=s,a==="ibis"?t.head("ibis",s,s):di(e,"boar",s,t)}})}function Nl(e,t){let a=/huldug/.test(t.n),s=ui(e,t,{H:a?6:9,B:1.4,col:"#8f887a",eyes:"#ff9030",hands:[[.2,.42,.12],null],grips:[!0,!1],dress:(n,i)=>pi(e,i,!0)(n),head:()=>t.head("soldier","#8f887a")});e.mono=t.col("#8f887a"),gt(e,s.hand[0],a?2.6:3.8),e.mono=null}var xn={troll:Ji,goatman:Yi,frogman:Ki,human:dl,halfling:fl,dwarf:bl,priscian:pl,varlet:ml,oathbound:gl,caveman:xl,guildsman:yl,slave:vl,wrangler:Ml,official:_l,merchant:wl,wiskin:Sl,thorcin:El,derro:Al,miner:Tl,zombie:ul,fishman:Rl,golem:Il,skeleton:Cl,c_guard:Pl,c_boar:(e,t)=>ts(e,t,"boar"),c_ibis:(e,t)=>ts(e,t,"ibis"),stoneguard:Nl,mephit:ll,spriggan:hl,varumani:Ji,bestial:Uc,ogre:is,heqeti:Ki,hopper:Lc,hopdead:Oc,frog:Bc,goblin:jc,beastman:Yi,minotaur:Hc,lizardman:Zi,varuda:(e,t)=>Zi(e,t,!0),setguard:Wc,setpriest:kc,cultist:qc,ibisguard:Xc,forester:Jc,rudishva:Yc,kaliyani:Zc,ghoul:Qc,mummy:$c,wight:el,shadow:tl,wraith:al,giantbones:nl,xorn:il,achaierai:sl,quickling:rl,baindara:ol,monk:$i,disciplined:(e,t)=>$i(e,t,!0),knight:cl};var Wt=Math.PI,hs=Wt*2,q=(e,t,a)=>{let s=e.t;e.t=t,a(),e.t=s},de=e=>{for(let t of[-1,1])e(t)},ds=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Ge=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],we=(e,t,a,s,n)=>e.limb(t,a,ds(a,s),n,.004,5);function Pa(e,t,a,s,n,i,l=!1){if(e.lo)return q(e,6,()=>e.ball(i,n,n,n,t,a,s));q(e,7,()=>{e.ball(i,n,n,n*.8,t,a,s),e.ball("#0a0604",n*(l?.22:.5),n*(l?.8:.5),n*.35,t*1.02,a,s+n*.65)})}function Ca(e,t,a,s,n,i){e.lo||q(e,0,()=>{for(let l=0;l<s;l++){let h=Ge(t,a,l/(s-1));we(e,"#e8e0c4",h,[0,n*(l===0||l===s-1?1.5:1),0],i)}})}function zl(e,t,a,s,n,i="#241c16"){if(e.loft(t,[[a,n*.8,s-n*.8,n*.7,n*.6],[a,n*.75,s+n*.1,n*1.1,n*.75],[a,n*.5,s+n*.9,n*1.05,n*.5],[a,n*.35,s+n*1.25,n*.5,n*.25]],10,{axis:"z"}),!e.lo)for(let l=-1.5;l<=1.5;l++){let h=[a+l*n*.55,n*.34,s+n*1.15];e.ball(t,n*.32,n*.3,n*.42,...h),q(e,0,()=>we(e,i,[h[0],n*.3,h[2]+n*.35],[0,-n*.22,n*.35],n*.11))}}function gi(e,t){let a=t.c,s=t.rings.map(([n,i,l,h])=>[0,i,n,l,h]);e.loft(a,s,18,{axis:"z"}),t.belly&&e.loft(t.belly,s.slice(1,-1).map(([n,i,l,h,d])=>[0,i-d*.42,l,h*.72,d*.62]),12,{axis:"z"}),de(n=>{for(let[i,l]of[t.fore,t.hind]){let h=i.map(f=>[n*f[0],f[1],f[2]]);te(e,a,h,l);let d=h[h.length-1];zl(e,t.pawC||a,d[0],d[2],t.paw)}})}function mi(e,t,a,s,n,i,l,h=.1){if(!e.lo)for(let d=0;d<n;d++){let f=Ge(a,s,d/(n-1||1)),p=Math.sin(d*7.3)*h;we(e,t,[f[0]+p,f[1],f[2]],[i[0]+p,i[1]+Math.cos(d*5.1)*h*.5,i[2]],l)}}function oa(e,t,a,s,n,i,l=13,h=1){e.loft(t,[[0,a,s+i*.5,n*.7,n*.7*h,.03],[0,a,s+i*.1,n,n*h,.1],[0,a-i*.08,s-i*.45,n*1.04,n*1.04*h,.14],[0,a-i*.1,s-i*.8,n*.72,n*.72*h,.2]],30,{axis:"z",n:l})}function fs(e,t,a,s,n,i,l){e.push(s[0],s[1],s[2],0,1,-.15,l),e.loft(t,[[0,0,0,i,i*.55],[0,n*.55,0,i*.66,i*.3],[0,n,0,.012,.012]],8),e.lo||e.loft(a,[[0,n*.12,i*.32,i*.55,i*.2],[0,n*.5,i*.22,i*.36,i*.12],[0,n*.8,i*.08,.01,.01]],6),e.pop()}function xi(e,t,a){let{L:s=1,W:n=1,gape:i=.12,nose:l="#14100e",iris:h="#e0a018"}=a;q(e,8,()=>{e.loft(t,[[0,.02,-.42,.24*n,.26],[0,.08,-.16,.36*n,.34],[0,.08,.1,.33*n,.29],[0,.02,.26,.2*n,.19],[0,-.01,.28+.34*s,.15*n,.14],[0,-.03,.28+.62*s,.1*n,.095],[0,-.03,.3+.66*s,.04,.04]],14,{axis:"z"}),e.loft(T(t,"#000",.18),[[0,-.2,-.05,.2*n,.1],[0,-.19-i*.4,.3,.13*n,.065],[0,-.17-i,.26+.55*s,.075*n,.045],[0,-.16-i,.28+.6*s,.02,.02]],10,{axis:"z"})}),q(e,9,()=>e.ball(l,.085*n,.065,.065,0,.015,.3+.66*s)),e.lo||(e.loft("#4a1210",[[0,-.13,.05,.14*n,.06],[0,-.14-i*.5,.25+.3*s,.085*n,.04],[0,-.14-i*.8,.25+.52*s,.03,.015]],8,{axis:"z"}),e.limb("#a8463e",[0,-.17-i*.55,.2],[.03,-.17-i,.26+.52*s],.05,.03)),de(d=>{Ca(e,[d*.13*n,-.09,.3],[d*.065*n,-.1,.26+.6*s],5,-.085,.024),Ca(e,[d*.1*n,-.17-i*.4,.34],[d*.05*n,-.14-i,.24+.55*s],4,.07,.02),Pa(e,d*.2*n,.18,.24,.055,h),e.lo||q(e,8,()=>e.limb(T(t,"#000",.28),[d*.07,.27,.32],[d*.3*n,.28,.12],.055,.03))})}function Dl(e,t){let a=t.col(t.pick(["#8a8074","#94826a","#6e6a66"])),s=T(a,"#d8ccb0",.5),n=T(a,"#000",.35);q(e,8,()=>{gi(e,{c:a,belly:s,paw:.17,rings:[[-1.55,2.05,.14,.16],[-1.3,2.05,.4,.44],[-.75,2.02,.42,.46],[-.15,2.1,.36,.4],[.45,1.96,.46,.62],[.95,2.02,.5,.66],[1.3,2.18,.36,.5],[1.5,2.3,.14,.2]],fore:[[[.26,2.3,.95],[.4,1.85,.86],[.42,1.35,.7],[.4,.8,.86],[.4,.2,.94]],[.25,.25,.17,.11,.1]],hind:[[[.24,2.2,-1.02],[.42,1.75,-.9],[.43,1.2,-.72],[.4,.72,-1.38],[.4,.2,-1.22]],[.27,.3,.17,.1,.09]]}),te(e,a,[[0,2.15,1.05],[0,2.55,1.45],[0,2.9,1.75]],[.46,.36,.27]),oa(e,T(a,n,.3),2.5,1.42,.5,.55),te(e,a,[[0,2.2,-1.45],[.02,1.85,-1.95],[.08,1.35,-2.3],[.14,.98,-2.55],[.2,.8,-2.9]],[.16,.24,.27,.18,.02]),mi(e,s,[.05,1.6,-2.1],[.15,.85,-2.65],6,[0,-.14,-.16],.07)}),e.push(0,3.02,1.95,0,1,.12),xi(e,a,{L:1,iris:"#e8b020"}),de(i=>q(e,8,()=>fs(e,a,"#5a3a34",[i*.22,.32,-.2],.46,.15,-i*.2))),e.pop()}function Fl(e,t){let a=t.col(t.pick(["#3e2a1c","#4a3626","#2e2018"])),s=T(a,"#000",.3),n=T(a,"#c8a070",.45);q(e,8,()=>{gi(e,{c:a,paw:.34,pawC:s,rings:[[-1.95,2.5,.25,.3],[-1.65,2.5,.8,.86],[-.9,2.35,.92,.92],[0,2.3,.94,.96],[.75,2.7,1.04,1.16],[1.35,2.65,.84,.96],[1.75,2.65,.4,.5]],fore:[[[.6,3,1.05],[.78,2.1,1],[.8,1.45,.9],[.76,.85,1.1],[.76,.36,1.18]],[.5,.48,.34,.27,.24]],hind:[[[.55,2.6,-1.3],[.82,1.85,-1.15],[.82,1.25,-.95],[.78,.7,-1.5],[.78,.34,-1.3]],[.56,.58,.36,.25,.23]]}),te(e,a,[[0,2.8,1.4],[0,3,2],[0,3.08,2.45]],[.8,.58,.44]),oa(e,a,3,1.85,.76,.6,15),e.ball(a,.24,.24,.3,0,2.6,-1.95)}),e.push(0,3.15,2.62,0,1.35,.14),xi(e,a,{L:.62,W:1.22,gape:.15,iris:"#3a2008"}),q(e,8,()=>e.loft(n,[[0,0,.3,.2,.17],[0,-.03,.6,.155,.125],[0,-.03,.71,.09,.08]],10,{axis:"z"})),q(e,7,()=>e.ball("#14100e",.1,.075,.075,0,.03,.72)),de(i=>q(e,8,()=>{e.ball(a,.17,.18,.09,i*.3,.4,-.2),e.lo||e.ball(s,.1,.11,.05,i*.3,.4,-.13)})),e.pop()}function Ul(e,t,a){let s=t.col(t.pick(["#b8894a","#a87a40","#c09458"])),n=T(s,"#f0e4c8",.65),i=T(s,"#1a0c04",.65);q(e,8,()=>{gi(e,{c:s,belly:n,paw:.24,rings:[[-1.75,1.95,.16,.18],[-1.45,1.95,.46,.5],[-.8,1.85,.46,.48],[-.1,1.8,.42,.44],[.6,1.85,.54,.66],[1.15,1.95,.54,.64],[1.55,2.1,.3,.4]],fore:[[[.3,2.2,1.05],[.46,1.6,.98],[.48,1.1,.86],[.46,.65,1.08],[.46,.26,1.2]],[.32,.32,.2,.15,.15]],hind:[[[.28,2.05,-1.2],[.48,1.6,-1.02],[.48,1.1,-.8],[.46,.68,-1.5],[.46,.26,-1.28]],[.34,.38,.2,.13,.13]]}),te(e,s,[[0,2.05,1.25],[0,2.4,1.65],[0,2.6,1.95]],[.48,.36,.3]),te(e,s,[[0,2.1,-1.65],[0,1.45,-2.25],[.05,.85,-2.75],[.2,.7,-3.3],[.42,1.05,-3.6]],[.17,.14,.12,.11,.1]),e.ball(i,.14,.16,.16,.45,1.1,-3.62)}),e.push(0,2.75,2.15,0,1.12,.06),xi(e,s,{L:.38,W:1.3,gape:.12,nose:"#5a2a22",iris:"#c8d030"}),q(e,8,()=>{de(l=>{if(e.ball(n,.13,.1,.12,l*.09,-.06,.46),e.ball(s,.13,.14,.07,l*.3,.4,-.18),!e.lo){e.ball("#4a2a22",.07,.08,.04,l*.3,.39,-.12);for(let h=0;h<3;h++)e.limb("#e8e0d0",[l*.14,-.03-h*.035,.52],[l*.6,.02-h*.11,.42],.007,.003)}})}),e.pop()}function Ll(e,t){let a=t.col(t.pick(["#7a6a4a","#6a5a40"])),s=/albino|white/.test(t.n),n=s?"#d8a090":"#4a3632",i=s?"#d89488":"#3a2a28",l=T(a,"#fff",s?.25:.12),h=T(a,"#000",.22);q(e,8,()=>{e.loft(a,[[0,1.95,-1.3,.14,.16],[0,2,-1.05,.38,.42],[0,2.05,-.55,.34,.38],[0,2.2,-.05,.44,.5],[0,2.55,.45,.72,.78],[0,2.75,.9,.66,.72],[0,2.9,1.2,.32,.4]],18,{axis:"z"}),e.loft(l,[[0,2.45,-.05,.3,.32],[0,2.75,.4,.82,.8],[0,2.95,.85,.78,.76],[0,3.1,1.2,.48,.52]],20,{axis:"z",fold:.08,n:11}),oa(e,l,2.98,1.12,.78,.75,17),oa(e,T(l,a,.5),2.8,.6,.84,.8,15),de(d=>{te(e,a,[[d*.42,2.75,.85],[d*.72,2.1,.78],[d*.74,1.55,.7],[d*.7,.9,1.05],[d*.68,.24,1.2]],[.34,.3,.19,.17,.11]),te(e,a,[[d*.26,2.05,-.9],[d*.5,1.6,-.6],[d*.52,1.15,-.45],[d*.46,.65,-1.05],[d*.46,.22,-.85]],[.27,.29,.17,.11,.09]);for(let[f,p,o]of[[.68,1.22,1],[.46,-.83,.9]])q(e,4,()=>{e.ball(n,.15*o,.1*o,.2*o,d*f,.12,p+.04);for(let c=-1.5;c<=1.5;c++){let r=[d*f+c*.07*o,.13,p+.16],m=[d*f+c*.1*o,.07,p+.36*o],b=[m[0],.02,p+.45*o];e.limb(n,r,m,.045*o,.038*o,5),e.lo||e.limb("#3a2a24",m,b,.034*o,.008,5)}})}),te(e,h,[[0,2.15,-1.2],[0,2.6,-1.6],[.05,2.45,-2.05],[.1,1.8,-2.25],[.14,1.15,-2.3]],[.16,.12,.1,.09,.12]),e.ball(l,.16,.24,.16,.14,1.05,-2.3),e.ball(n,.3,.26,.12,0,1.92,-1.3),te(e,a,[[0,2.8,.95],[0,3.05,1.35],[0,3.2,1.6]],[.5,.42,.32])}),e.push(0,3.3,1.82,0,1.1,.1),q(e,8,()=>{e.loft(a,[[0,.02,-.4,.3,.32],[0,.1,-.12,.42,.4],[0,.12,.1,.36,.3],[0,.08,.18,.2,.18]],14,{axis:"z"}),oa(e,l,.04,-.14,.48,.46,15)}),q(e,4,()=>{e.loft(i,[[0,.08,.04,.25,.23],[0,.03,.32,.17,.17],[0,-.05,.62,.145,.15],[0,-.09,.8,.14,.13],[0,-.1,.87,.08,.08]],14,{axis:"z"}),de(d=>{e.limb(T(i,s?"#8a4a8a":"#6a7a9a",.3),[d*.09,.17,.28],[d*.085,.06,.76],.07,.045),e.lo||e.ball("#1a0806",.035,.025,.025,d*.055,-.05,.9)}),e.loft(T(i,"#000",.15),[[0,-.22,.02,.19,.1],[0,-.3,.35,.11,.07],[0,-.34,.72,.09,.05],[0,-.34,.78,.03,.02]],10,{axis:"z"}),de(d=>e.limb(T(i,"#000",.2),[d*.03,.25,.24],[d*.24,.27,.15],.06,.045))}),e.lo||e.loft("#4a0e0c",[[0,-.19,.1,.15,.07],[0,-.23,.5,.09,.06],[0,-.23,.74,.05,.03]],8,{axis:"z"}),de(d=>{Ca(e,[d*.1,-.14,.5],[d*.07,-.17,.82],3,-.07,.025),q(e,0,()=>{we(e,"#efe6c8",[d*.1,-.14,.76],[d*.01,-.24,.03],.042),we(e,"#efe6c8",[d*.07,-.31,.73],[0,.15,0],.03)}),Pa(e,d*.13,.18,.26,.055,s?"#e02418":"#d09020"),q(e,8,()=>fs(e,a,n,[d*.38,.22,-.14],.24,.11,-d*.9))}),e.pop()}function Ol(e,t){let a=t.col(t.pick(["#5a4e44","#4a3e36","#6a5848"])),s="#b8837a",n=T(a,"#000",.35),i=T(a,"#d8c0a8",.45);q(e,8,()=>{e.loft(a,[[0,.55,-1.05,.14,.16],[0,.72,-.85,.48,.5],[0,.82,-.45,.58,.62],[0,.72,.05,.46,.48],[0,.62,.42,.36,.38],[0,.68,.72,.28,.3],[0,.68,.9,.14,.16]],18,{axis:"z"}),e.loft(i,[[0,.5,-.8,.28,.24],[0,.45,-.4,.38,.28],[0,.45,.3,.25,.2]],10,{axis:"z"}),mi(e,n,[0,1.12,.5],[0,1.2,-.9],18,[0,.16,-.2],.045,.09),de(l=>mi(e,a,[l*.48,.9,.1],[l*.45,.8,-.9],7,[l*.14,.04,-.22],.045,.06)),de(l=>{te(e,a,[[l*.28,.65,.42],[l*.44,.42,.36],[l*.42,.12,.64]],[.19,.11,.065]),te(e,a,[[l*.36,.8,-.65],[l*.66,.48,-.35],[l*.5,.14,-.72]],[.28,.17,.075])})}),q(e,4,()=>{de(h=>{for(let[d,f,p]of[[.42,.1,.68],[.5,.1,-.68]])for(let o=-1.5;o<=1.5;o++){let c=[h*(d+o*.075),.03,p+.2-Math.abs(o)*.03];e.limb(s,[h*d,f,p],c,.034,.022,5),e.lo||q(e,0,()=>we(e,"#d8ccb8",c,[0,-.02,.09],.018))}});let l=[[0,.55,-1],[.05,.28,-1.5],[.28,.12,-2],[.62,.09,-2.35],[.95,.08,-2.3],[1.12,.08,-1.95],[1.08,.09,-1.6]];if(te(e,s,l,[.13,.1,.082,.067,.052,.036,.015]),!e.lo)for(let h=1;h<5;h++)for(let d of[0,.5]){let f=Ge(l[h],l[h+1],d),p=.1-(h+d)*.012;e.ball(T(s,"#4a2a24",.4),p*1.08,p*1.08,p*1.08,...f,0)}}),e.push(0,.72,.95,0,1,.18),q(e,8,()=>{e.loft(a,[[0,0,-.2,.24,.26],[0,.06,.06,.28,.27],[0,-.01,.32,.17,.17],[0,-.06,.56,.09,.09],[0,-.07,.63,.045,.045]],14,{axis:"z"}),e.loft(n,[[0,-.19,0,.14,.07],[0,-.22,.25,.09,.05],[0,-.2,.45,.035,.025]],8,{axis:"z"})}),q(e,4,()=>{e.ball(s,.055,.05,.05,0,-.055,.65),de(l=>{e.ball(T(s,a,.25),.17,.19,.035,l*.28,.32,-.06,1,0,l*.5),e.lo||e.ball(T(s,"#7a3a3a",.3),.1,.12,.025,l*.285,.31,-.025,1,0,l*.5)})}),de(l=>{if(Pa(e,l*.17,.12,.22,.055,"#8a1408"),q(e,0,()=>we(e,"#e0c878",[l*.032,-.13,.52],[0,-.14,-.02],.03)),!e.lo)for(let h=0;h<4;h++)e.limb("#d8d0c0",[l*.08,-.06-h*.015,.5],[l*(.55+h*.03),.08-h*.11,.42],.006,.003)}),e.pop()}function Bl(e,t){let a=t.col(t.pick(["#5e6e3e","#6a6240","#4e6248"])),s=T(a,"#efe0b0",.55),n=T(a,"#140c04",.5),i=T(a,/fire/.test(t.n)?"#ffc030":"#c87830",.55),l=[[0,.2,-5.2,.02,.02],[.5,.24,-4.45,.09,.09],[.55,.38,-3.5,.2,.19],[.22,.65,-2.5,.36,.34],[0,.9,-1.6,.58,.5],[0,1.05,-.7,.86,.68],[0,1.05,.3,.9,.7],[0,1.1,1.15,.72,.62],[0,1.24,1.8,.42,.4],[0,1.34,2.2,.34,.32]];if(q(e,4,()=>{if(e.loft(a,l,20,{axis:"z"}),e.loft(s,l.slice(2,-1).map(([h,d,f,p,o])=>[h,d-o*.45,f,p*.74,o*.62]),14,{axis:"z"}),!e.lo)for(let h=1;h<l.length-3;h++){let d=Ge(l[h],l[h+1],.5),f=(l[h][3]+l[h+1][3])/2,p=(l[h][4]+l[h+1][4])/2;e.loft(n,[[d[0],d[1]+p*.06,d[2]-.12,f*.99,p*.99],[d[0],d[1]+p*.06,d[2]+.12,f*.99,p*.99]],16,{axis:"z",open:1})}de(h=>{for(let d of[-.95,1.1]){let f=d>0?1:-1,p=[h*1.45,.95,d-f*.25],o=[h*1.55,.18,d+.2];te(e,a,[[h*.5,1,d],[h*1.05,1.05,d-f*.15],p,[h*1.56,.55,d-f*.02],o],[.4,.3,.2,.16,.13]);for(let c=-2;c<=2;c++){let r=c*.38+h*.25,m=[o[0]+Math.sin(r)*.5,.07,o[2]+Math.cos(r)*.5];e.limb(a,o,m,.075,.045,5),q(e,0,()=>we(e,"#2a2014",m,[Math.sin(r)*.2,-.06,Math.cos(r)*.2],.045))}}})}),q(e,0,()=>{for(let h=0;h<(e.lo?7:22);h++){let d=(e.lo?h*3.2:h)/22*7+.7,f=Math.floor(d),p=l[Math.min(f,l.length-2)],o=l[Math.min(f+1,l.length-1)],c=Ge(p,o,d-f),r=p[4]+(o[4]-p[4])*(d-f);we(e,i,[c[0],c[1]+r*.9,c[2]],[0,.12+r*.42,-.14],.04+r*.09)}}),e.lo||q(e,4,()=>{for(let h=0;h<40;h++){let d=(h*.618%1-.5)*2.6,f=-1.4+h%14*.2;e.ball(T(a,"#e8d890",.25),.08,.045,.1,Math.sin(d)*.86,1.05+Math.cos(d)*.68,f,0,0,0,-d)}}),e.push(0,1.42,2.55,0,1,.02),q(e,4,()=>{e.loft(a,[[0,0,-.45,.34,.32],[0,.08,-.1,.48,.34],[0,.09,.2,.4,.27],[0,.04,.6,.27,.18],[0,.02,1,.19,.13],[0,.02,1.15,.08,.07]],16,{axis:"z"}),e.loft(s,[[0,-.3,-.35,.3,.18],[0,-.33,.1,.33,.14],[0,-.36,.6,.2,.075],[0,-.37,1,.12,.045],[0,-.37,1.08,.04,.02]],14,{axis:"z"}),e.loft(s,[[0,-.55,-.7,.06,.1],[0,-.6,-.15,.1,.3],[0,-.46,.35,.05,.1]],10,{axis:"z"})}),!e.lo){e.loft("#5a120c",[[0,-.17,0,.33,.07],[0,-.19,.55,.2,.09],[0,-.18,1,.1,.05]],10,{axis:"z"});let h=[0,-.24,1.2];e.limb("#b02a4a",[0,-.22,.6],h,.04,.03),de(d=>we(e,"#b02a4a",h,[d*.16,-.03,.34],.028))}de(h=>{Ca(e,[h*.33,-.11,.15],[h*.1,-.09,1.05],8,-.12,.032),Ca(e,[h*.26,-.27,.2],[h*.09,-.32,.98],7,.1,.028),q(e,4,()=>e.ball(a,.16,.13,.2,h*.3,.3,.02)),Pa(e,h*.38,.32,.12,.09,"#e8b820",!0),e.lo||(e.ball("#140c06",.035,.025,.045,h*.1,.11,1.07),q(e,0,()=>{for(let d=0;d<4;d++)we(e,i,[h*(.42-d*.015),-.12-d*.06,-.2-d*.12],[h*.2,-.04,-.14],.05)}))}),e.pop()}function jl(e,t){let a=t.col(t.pick(["#352a26","#2a2428","#3e2e22"])),s=T(a,"#000",.4),n=t.pick(["#c04a24","#c89a30","#b8b0a0"]),i=T(a,"#c0a080",.3);q(e,8,()=>{if(e.loft(a,[[0,1.55,-2.65,.1,.1],[0,1.75,-2.4,.68,.62],[0,1.95,-1.7,1.08,.98],[0,1.85,-1,.86,.8],[0,1.55,-.55,.42,.38],[0,1.35,-.3,.16,.16]],22,{axis:"z",fold:.015,n:14}),e.loft(a,[[0,1.28,-.38,.2,.18],[0,1.34,-.1,.5,.36],[0,1.36,.35,.6,.45],[0,1.33,.72,.4,.34],[0,1.3,.9,.18,.18]],18,{axis:"z"}),!e.lo)for(let l=0;l<44;l++){let h=(l*.618%1-.5)*3.6,d=-2.3+l%11*.15,f=1.08-Math.abs(d+1.7)*.36,p=[Math.sin(h)*f*.94,1.9+Math.cos(h)*f*.88,d];we(e,i,p,[Math.sin(h)*.22,Math.cos(h)*.22,-.14],.025)}}),q(e,4,()=>{for(let l=0;l<4;l++){let h=-2.2+l*.42,d=1.08-Math.abs(h+1.7)*.36;e.ball(n,.26-l*.035,.07,.13,0,1.93+d*.93,h,1,(-1.7-h)*.35),e.lo||de(f=>e.ball(n,.09,.05,.16,f*d*.55,1.93+d*.76,h-.1,1,0,f*.4,-f*.6))}}),de(l=>{for(let h=0;h<4;h++){let d=.62-h*.27,f=[2.75,1.2,-.7,-2.35][h],p=[2.3,2.85,2.85,2.35][h],o=[2.55,2.75,2.7,2.6][h],c=[l*.46,1.3,d],r=[l*(p*.55),o,d+(f-d)*.4],m=[l*(p*.84),o*.55,d+(f-d)*.72],b=[l*p,.06,f];q(e,8,()=>{te(e,a,[c,Ge(c,r,.5),r],[.19,.17,.12]),te(e,T(a,n,.18),[r,Ge(r,m,.5),m],[.14,.125,.09]),te(e,a,[m,Ge(m,b,.5),b],[.1,.07,.02])}),q(e,4,()=>{e.ball(s,.14,.14,.14,...r),e.ball(s,.105,.105,.105,...m)}),e.lo||q(e,8,()=>{for(let u=1;u<5;u++)we(e,i,Ge(c,r,u/5),[l*.03,.24,-.05],.022),we(e,i,Ge(r,m,u/5),[l*.14,.17,.04],.02),we(e,i,Ge(m,b,u/6),[l*.15,.06,-.05],.018)})}q(e,8,()=>{te(e,a,[[l*.3,1.2,.75],[l*.55,1.3,1.3],[l*.5,.62,1.55]],[.13,.11,.075]),e.ball(s,.1,.12,.1,l*.5,.6,1.56),te(e,a,[[l*.18,1.3,.8],[l*.22,1.08,1.15],[l*.2,.8,1.14]],[.19,.17,.12])}),q(e,0,()=>te(e,"#160e0c",[[l*.2,.8,1.14],[l*.2,.52,1.14],[l*.07,.38,1]],[.1,.065,.008]))}),q(e,7,()=>{for(let[l,h,d,f]of[[.11,1.62,.78,.1],[.3,1.6,.68,.065],[.13,1.79,.66,.055],[.34,1.74,.52,.06]])de(p=>e.ball("#a81e14",f,f,f,p*l,h,d))})}function Hl(e,t){let a=/bee|wasp|fly/.test(t.n),s=t.col(a?"#d89c14":"#5a4426"),n="#17110c",i=T(s,"#000",.35),l=1.5;q(e,10,()=>{let h=[[0,l-.12,-.42,.09,.09],[0,l-.08,-.66,.34,.32],[0,l-.1,-.98,.52,.48],[0,l-.18,-1.34,.56,.52],[0,l-.3,-1.7,.5,.46],[0,l-.46,-2.04,.38,.35],[0,l-.66,-2.34,.24,.22],[0,l-.86,-2.54,.07,.07]];for(let d=0;d<h.length-1;d++){let f=Ge(h[d],h[d+1],.55),p=h[d][3]+(h[d+1][3]-h[d][3])*.55,o=h[d][4]+(h[d+1][4]-h[d][4])*.55;e.loft(s,[h[d],[...f,p*1.04,o*1.04]],16,{axis:"z",open:1}),e.loft(n,[[...f,p*1.04,o*1.04],h[d+1]],16,{axis:"z",open:d<h.length-2?1:0})}e.limb(n,[0,l,-.15],[0,l-.1,-.5],.1,.08),e.loft(n,[[0,l-.02,-.22,.16,.18],[0,l+.06,.08,.42,.42],[0,l+.05,.42,.4,.4],[0,l,.68,.18,.2]],16,{axis:"z"}),e.loft(n,[[0,l-.02,.66,.2,.2],[0,l-.03,.86,.4,.34],[0,l-.1,1.1,.3,.28],[0,l-.24,1.24,.13,.13]],16,{axis:"z"}),e.loft(s,[[0,l-.04,1.02,.17,.2],[0,l-.2,1.24,.12,.13],[0,l-.3,1.3,.05,.05]],10,{axis:"z"})}),q(e,0,()=>we(e,"#2a0c04",[0,l-.86,-2.54],[0,-.3,-.22],.065)),q(e,8,()=>oa(e,T(s,"#3a2000",.45),l+.05,.38,.46,.34,19,.96)),de(h=>{q(e,10,()=>e.ball(T("#8a1c08",s,.15),.17,.28,.2,h*.3,l+.02,.98,2,0,h*.5,-h*.22)),e.limb(n,[h*.12,l+.18,1.14],[h*.38,l+.66,1.45],.035,.028,5),e.limb(n,[h*.38,l+.66,1.45],[h*.56,l+.5,1.95],.028,.016,5),q(e,0,()=>te(e,"#4a1c0a",[[h*.17,l-.24,1.18],[h*.25,l-.4,1.42],[h*.04,l-.46,1.52]],[.08,.055,.008]));for(let d=0;d<3;d++){let f=.48-d*.3,p=[h*.28,l-.25,f],o=[h*(.95+d*.08),l-.12-d*.06,f+(1-d)*.45],c=[h*(1.1+d*.1),.55,f+(1-d)*.72],r=[h*(1.35+d*.1),.03,f+(1-d)*.95];te(e,i,[p,o,c],[.11,.085,.055]),e.limb(n,c,r,.045,.016,5),e.lo||we(e,n,r,[h*.08,-.02,.12],.022)}if(a)for(let[d,f,p,o,c]of[[.3,3.1,1.25,-1.5,.5],[.02,2.2,.7,-1.7,.36]])q(e,10,()=>{let r=[h*.22,l+.36,d],m=[h*f*.72,l+.36+p,d+o],b=(g,x)=>ds(Ge(r,m,g),[0,-Math.sin(Wt*g)*.06,x]),u=[0,.22,.5,.78,1];for(let g=0;g<4;g++){let x=u[g],y=u[g+1],v=Math.sin(Wt*Math.min(.92,x))*c,M=Math.sin(Wt*Math.min(.92,y))*c;De(e,"#e0dcc8",b(x,v*.55),b(y,M*.55),b(y,-M*.55)),De(e,"#e0dcc8",b(x,v*.55),b(y,-M*.55),b(x,-v*.55)),e.limb("#3a2c1c",b(x,v*.55),b(y,M*.55),.02,.016,5)}if(!e.lo){e.limb("#4a3a28",r,m,.016,.008,5);for(let g of[.3,.55,.75])e.limb("#4a3a28",b(g-.12,0),b(g+.1,-c*.4),.01,.006,5)}})})}function Gl(e,t){let a=t.col(t.pick(["#7a3a20","#6a2a1c","#7a4a22"])),s=T(a,"#000",.3),n="#c08a34",i=15,l=c=>Math.sin(c*.58)*.5,h=c=>.46+Math.max(0,3-c)**2*.085,d=c=>2.5-c*.4;for(let c=0;c<i;c++){let r=l(c),m=h(c),b=d(c),u=.4-Math.max(0,c-9)*.035;q(e,10,()=>{e.loft(c%2?a:s,[[l(c+.55),h(c+.55),d(c+.55),u*.7,.16],[l(c+.2),h(c+.2)+.03,d(c+.2),u,.23],[l(c-.3),h(c-.3)+.02,d(c-.3),u*.92,.21],[l(c-.5),h(c-.5),d(c-.5),u*.6,.13]],10,{axis:"z"}),e.lo||e.ball(T(a,"#e0b060",.3),u*.45,.05,.12,r,m+.24,b,0)}),q(e,10,()=>de(g=>{let x=(1-c/(i-1))*.2-.1,y=Math.sin(c*1.3+g)*.12,v=[r+g*u*.7,m-.08,b],M=[r+g*(u+.42),m+.2,b+x+y],_=[r+g*(u+.72),.02,b+x*2+y];e.limb(n,v,M,.07,.05,6),e.limb(n,M,_,.05,.012,5),e.lo||e.ball(s,.058,.058,.058,...M,0)}))}let f=h(-.6)+.02;q(e,10,()=>{e.loft(s,[[l(-.3),h(-.3),d(-.3),.24,.18],[l(-.8),f,d(-.8),.4,.25],[l(-1.35),f-.03,d(-1.35),.32,.19],[l(-1.55),f-.06,d(-1.55),.1,.07]],14,{axis:"z"})});let p=l(-1),o=d(-1.2);de(c=>{q(e,10,()=>{te(e,a,[[p+c*.2,f-.1,o-.1],[p+c*.55,f-.2,o+.25],[p+c*.42,f-.32,o+.62]],[.13,.1,.065])}),q(e,0,()=>we(e,"#140806",[p+c*.42,f-.32,o+.62],[-c*.32,-.04,.14],.06)),q(e,10,()=>{e.ball("#0c0806",.075,.065,.075,p+c*.24,f+.14,o+.08),te(e,n,[[p+c*.14,f+.14,o+.2],[p+c*.55,f+.55,o+.8],[p+c*1.05,f+.5,o+1.2]],[.045,.03,.008])}),q(e,10,()=>te(e,n,[[l(i-.5)+c*.1,h(i),d(i-.5)],[l(i)+c*.34,.5,d(i)-.45],[l(i)+c*.5,.08,d(i)-1.05]],[.075,.05,.008]))})}function Vl(e,t){let a=t.col(t.pick(["#6e6a30","#7a5a2c","#4e5a34"])),s=T(a,"#100800",.58),n=T(a,"#f0dca0",.62),i=[],l=[],h=e.lo?20:54;for(let p=0;p<=h;p++){let o=p/h,c=o*12.6-1.4,r=1.85-o*.95;i.push([Math.cos(c)*r,.2+Math.max(0,o-.12)*.75,Math.sin(c)*r]),l.push(.04+Math.min(.34,o*1.5))}let d=i[h],f=[[d[0]*.55,1.3,d[2]*.6],[0,1.85,.1],[0,2.5,-.1],[0,3,.12],[0,3.14,.52]];if(q(e,4,()=>{te(e,a,[...i,...f],[...l,.34,.3,.27,.23,.2]);for(let o=4;o<h-1;o+=e.lo?3:2){let c=i[o],r=l[o],m=o/h*12.6-1.4;e.ball(s,r*.72,r*.34,r*1.05,c[0],c[1]+r*.8,c[2],1,0,-m)}let p=[[0,1.7,.38],[0,2.1,.26],[0,2.5,.15],[0,2.82,.24],[0,2.95,.46]];if(te(e,n,p,[.14,.17,.17,.13,.09]),!e.lo)for(let o=0;o<9;o++){let c=o/8*3.999,r=Math.floor(c),m=Ge(p[r],p[r+1],c-r);e.ball(T(n,"#8a7040",.4),.14,.018,.06,m[0],m[1],m[2]+.14,0)}}),e.push(0,3.18,.62,0,1.15,.1),q(e,4,()=>{e.loft(a,[[0,0,-.3,.2,.18],[0,.05,-.02,.36,.2],[0,.05,.25,.3,.17],[0,.02,.55,.16,.11],[0,0,.7,.07,.06]],16,{axis:"z"}),e.loft(n,[[0,-.19,-.22,.2,.09],[0,-.28,.05,.25,.075],[0,-.37,.38,.15,.05],[0,-.4,.56,.06,.025]],12,{axis:"z"}),e.loft(s,[[0,.2,-.2,.06,.03],[0,.24,.1,.14,.04],[0,.15,.45,.04,.02]],8,{axis:"z"})}),!e.lo){e.loft("#6a140e",[[0,-.13,-.05,.25,.07],[0,-.19,.3,.17,.1],[0,-.2,.52,.08,.08]],10,{axis:"z"});let p=[.02,-.27,.88];e.limb("#a81e3a",[0,-.26,.3],p,.022,.016),de(o=>we(e,"#a81e3a",p,[o*.08,-.02,.2],.016))}de(p=>{q(e,0,()=>te(e,"#efe6cc",[[p*.11,-.09,.52],[p*.115,-.24,.57],[p*.11,-.34,.5]],[.035,.022,.004])),Pa(e,p*.27,.1,.2,.075,"#e8c820",!0),q(e,4,()=>{e.limb(s,[p*.12,.21,.38],[p*.34,.17,.02],.045,.035),e.limb(s,[p*.34,.06,.08],[p*.24,-.04,-.26],.04,.02)})}),e.pop()}function Wl(e,t){let a=t.col("#6a9cc4"),s=/large/.test(t.n)?1.45:/small/.test(t.n)?.7:1,n=T(a,"#e8f4ff",.6),i=T(a,"#2a3a6a",.4),l=3.3;e.push(0,0,0,0,s),q(e,9,()=>{let h=[[0,l-.72,0,.36,.36],[0,l-.35,0,.66,.66],[0,l+.15,0,.54,.54],[0,l+.7,0,.68,.68],[0,l+1.35,0,.92,.92],[0,l+1.95,0,.74,.74],[0,l+2.35,0,.36,.36],[0,l+2.48,0,.04,.04]];e.loft(a,h,24,{fold:.075,n:8,twist:.12});for(let d=0;d<8;d++){let f=d*hs/8+.2;te(e,n,[[-.3,.7],[.15,.59],[.7,.73],[1.35,.97],[1.95,.78],[2.33,.39]].map(([o,c])=>[Math.sin(f+o*.12)*c,l+o,Math.cos(f+o*.12)*c]),[.02,.028,.035,.04,.032,.012])}if(!e.lo)for(let d=0;d<10;d++){let f=d*2.4+.5,p=.7+d%5*.3,o=[.77,.9,.99,.92,.76][d%5];q(e,6,()=>e.ball(d%2?"#8ae0e8":"#c8b0f0",.06,.1,.06,Math.sin(f)*o,l+p,Math.cos(f)*o,0))}for(let d=0;d<3;d++){let f=d*hs/3,p=Math.sin(f),o=Math.cos(f),c=(r,m)=>[p*r,l+m,o*r];e.ball(i,.26,.25,.17,...c(.57,-.12),1,0,f),e.ball("#e8ecd8",.19,.18,.13,...c(.65,-.12),1,0,f),q(e,6,()=>e.ball("#c8f050",.105,.12,.07,...c(.75,-.12),1,0,f)),e.ball("#060608",.032,.1,.03,...c(.82,-.12),1,0,f),e.lo||te(e,a,[c(.62,.06),[p*.74+o*.02,l+.13,o*.74-p*.02],c(.62,.2)],[.05,.08,.05])}de(d=>q(e,0,()=>te(e,"#2a1c14",[[d*.17,l-.7,.08],[d*.2,l-1.02,.12],[d*.02,l-1.22,.1]],[.14,.09,.006])));for(let d=0;d<4;d++){let f=d*Wt/2+Wt/4,p=Math.sin(f),o=Math.cos(f),c=[],r=[],m=e.lo?6:10;for(let b=0;b<=m;b++){let u=b/m,g=Math.sin(u*5.5+d*1.8)*.55*u,x=.34+Math.sin(u*Wt*.8)*.95+u*u*.7;c.push([p*x+o*g,l-.55-u*2.9+Math.max(0,u-.72)**2*9,o*x-p*g]),r.push(.21*(1-u*.86)+.012)}if(te(e,a,c,r),!e.lo)for(let b=1;b<m;b++){let u=c[b],g=r[b];e.ball(n,g*.55,g*.4,g*.55,u[0]-p*g*.82,u[1],u[2]-o*g*.82,0),b%3===1&&q(e,6,()=>e.ball("#b8e8f0",g*.28,g*.28,g*.28,u[0]+p*g,u[1],u[2]+o*g,0))}}}),e.pop()}var kl=[[/black|pudding/,"#141018"],[/ochre/,"#b08a2a"],[/ooze|grey|gray/,"#6e7274"],[/red/,"#9a2a1e"],[/blue/,"#2a6a9a"],[/lavender/,"#9a82c0"],[/purple/,"#5a2a72"],[/yellow/,"#c8b428"],[/orange/,"#c86a1a"],[/white/,"#d8dcd0"],[/stone/,"#86827a"],[/green/,"#4e8a34"],[/./,"#6a9060"]];function Ia(e,t,a,s,n){e.push(a[0],a[1],a[2],s,1,n),t===0?q(e,0,()=>{e.ball("#d8ccaa",.24,.22,.27,0,.06,0,2),e.box("#d8ccaa",.24,.14,.2,0,-.18,.12),de(i=>e.ball("#14100a",.07,.075,.05,i*.095,.05,.25)),e.ball("#14100a",.03,.045,.02,0,-.06,.27)}):t===1?q(e,2,()=>{e.loft("#8a8e92",[[0,0,0,.07,.02],[0,1,0,.06,.018],[0,1.2,0,.005,.005]],6),e.box("#8a6a30",.42,.07,.1,0,-.05,0),e.cyl("#4a3020",.04,.04,.32,0,-.37,0,6)}):q(e,0,()=>{e.limb("#d8ccaa",[-.35,0,0],[.35,.05,0],.055,.05),de(i=>{e.ball("#d8ccaa",.085,.075,.075,i*.37,.05*(i>0?1:0),.04),e.ball("#d8ccaa",.085,.075,.075,i*.37,.05*(i>0?1:0),-.04)})}),e.pop()}function ql(e,t){let a=kl.find(([l])=>l.test(t.n))[1],s=T(a,"#ffffff",.1),n=T(a,"#000000",.28),i=t.seed%3;if(/cube/.test(t.n)){let l=T("#9ac0b0",a,.25);q(e,9,()=>{e.loft(l,[[0,0,0,2.55,2.55],[0,.35,0,2.32,2.32],[0,4.3,0,2.3,2.3],[0,4.62,0,2.05,2.05]],28,{sq:.22,rough:.008});for(let h=0;h<9;h++)e.ball(T(l,"#fff",.45),.13,.13,.06,Math.sin(h*4.1)*1.8,.7+h*.4,2.3,1)}),Ia(e,0,[-1,1.7,2.3],.2,.4),Ia(e,1,[.9,1.5,2.34],0,-.7),Ia(e,2,[-.2,3.1,2.34],0,0),q(e,2,()=>{for(let h=0;h<6;h++)e.ball("#d8ac3e",.11,.11,.03,.4+Math.sin(h*2.4)*.7,.9+Math.cos(h*1.7)*.4,2.33)});return}q(e,9,()=>{e.loft(a,[[0,.02,0,2.15,1.95,.2],[0,.18,0,2,1.82,.16],[.05,.48,-.05,1.55,1.42,.09],[.15,.95,-.1,1.22,1.12,.07],[.22,1.38,-.12,.82,.76,.05],[.26,1.62,-.12,.34,.32,.02],[.27,1.68,-.12,.03,.03,0]],34,{n:5,ph:i*2,twist:.3});for(let h=0;h<4;h++){let d=h*1.7+i+.4,f=1.7+h%2*.5,p=[Math.sin(d)*f,.2,Math.cos(d)*f],o=[Math.sin(d+.25)*(f+.85),.09,Math.cos(d+.25)*(f+.85)];te(e,a,[[Math.sin(d)*.8,.45,Math.cos(d)*.8],p,o],[.5,.24,.1]),e.ball(a,.3,.09,.3,...o)}let l=[[1,.8,.7],[1.45,1.55,1.05],[1.55,1.75,1.6]];te(e,a,l,[.34,.17,.1]),e.ball(a,.18,.2,.18,...l[2]),e.limb(a,l[2],[1.56,1.25,1.66],.05,.02,5),e.ball(a,.07,.09,.07,1.56,1.2,1.66);for(let h=0;h<9;h++){let d=h*2.4+i,f=.35+h%4*.28,p=1.62-f*f*.72;e.ball(h%3?T(a,"#fff",.08):s,.32-h%3*.06,.2,.3-h%3*.05,Math.sin(d)*f,p,Math.cos(d)*f-.1)}if(!e.lo){for(let h=0;h<16;h++){let d=h*2.4,f=.25+h%7*.25;e.ball(T(a,"#ffffff",.25),.04+h%3*.015,.035,.04+h%3*.015,Math.sin(d)*f,1.78-f*f*.42-f*.12,Math.cos(d)*f-.1)}for(let h=0;h<6;h++){let d=h*1.15+.5;e.ball(n,.34,.08,.24,Math.sin(d)*1.45,.55,Math.cos(d)*1.35,1,0,d)}}}),/pudding/.test(t.n)||(Ia(e,i,[-.75,i===1?.75:1.05,.95],.5,i===1?-.55:-.35),Ia(e,(i+2)%3,[1.25,.68,-.55],2.2,.25))}var yi={wolf:(e,t)=>/bear/.test(t.n)?Fl(e,t):/cat|lion|leopard|panther|tiger/.test(t.n)?Ul(e,t):Dl(e,t),baboon:Ll,rat:Ol,lizard:Bl,spider:jl,insect:Hl,centipede:Gl,snake:Vl,cephalopod:Wl,jelly:ql};var Xl=["#c99a72","#a97850","#8a5c3c","#d8b08c","#6e4a32"],ps=["#6b4a2e","#4a5560","#7a3b2e","#50603a","#8a7a58","#3f3a4c","#94602e","#2f5560"],me=(e,t)=>t.test(e),vi=Math.PI,Qe=(e,t,a,s,n,i="#3a2a1a",l="#e9e2d2",h)=>{if(e.lo)return;let d=e.t;for(let f of[-1,1])e.t=7,e.ball(l,n,n,n*.8,f*t,a,s),e.ball(i,n*(h?.3:.55),n*(h?.75:.55),n*.4,f*t*1.03,a,s+n*.55);e.t=d},Ve=(e,t,a,s,n,i=4,l=0)=>{if(e.lo)return;let h=e.t;e.t=0;for(let d=0;d<i;d++)e.cyl("#e4dcc0",l?n*.3:0,l?0:n*.3,n,(d/(i-1)-.5)*s,t,a-Math.abs(d/(i-1)-.5)*s*.25,5);e.t=h};function oe(e,t,a,s,n,i="#2a2320",l="#3a2a1c",h=4){let d=(...o)=>e.ball(...o),f=e.t,p=o=>{let c=e.t;e.t=8,o(),e.t=c};switch(e.push(0,a,0,0,s),e.t=h,t){case"ibis":e.loft(n,[[0,-.25,-.12,.2,.2],[0,.05,-.05,.16,.17],[0,.3,.02,.24,.3],[0,.5,.04,.25,.31],[0,.66,.02,.15,.2],[0,.71,0,.04,.05]]),e.limb(i,[0,.4,.24],[0,.3,.62],.1,.07),e.limb(i,[0,.3,.62],[0,.08,.9],.07,.05),e.limb(i,[0,.08,.9],[0,-.2,1.02],.05,.02),Qe(e,.21,.46,.16,.05,"#1a1410","#c8a060"),e.t=3,e.loft(l,[[0,-.5,-.12,.42,.2],[0,-.1,-.18,.42,.2],[0,.4,-.14,.33,.24],[0,.7,-.06,.2,.22],[0,.78,-.04,.04,.05]],16,{fold:.04,n:14});break;case"baboon":p(()=>{e.loft(l,[[0,-.3,-.15,.5,.36],[0,.05,-.2,.62,.42],[0,.4,-.22,.62,.4],[0,.7,-.18,.44,.32],[0,.85,-.12,.1,.1]],16,{fold:.07,n:11}),d(n,.4,.42,.36,0,.42,.05)}),e.loft(T(n,"#aa5544",.4),[[0,.3,.2,.24,.24],[0,.24,.5,.2,.19],[0,.2,.78,.17,.16],[0,.18,.86,.1,.09]],12,{axis:"z"}),e.box(l,.46,.09,.14,0,.5,.32);for(let o of[-.06,.06])d(i,.025,.03,.02,o,.26,.87);Qe(e,.13,.46,.4,.05,"#6a3a14","#d8b060"),Ve(e,.05,.82,.18,.1,2);break;case"sethound":e.t=8,e.loft(n,[[0,.05,-.25,.24,.26],[0,.36,-.14,.32,.34],[0,.4,.12,.29,.3],[0,.34,.42,.17,.19],[0,.27,.68,.1,.12],[0,.12,.92,.07,.08],[0,-.08,1.02,.045,.045]],14,{axis:"z"});for(let o of[-1,1])e.box(n,.17,.46,.07,o*.24,.6,-.12,-.1,0,-o*.16),e.box("#2a1410",.15,.04,.075,o*.315,1.04,-.165,-.1,0,-o*.16);Qe(e,.17,.46,.24,.055,"#2a0804","#ffb020"),Ve(e,.2,.66,.14,.1,2);break;case"jackal":case"set":case"bear":case"wolf":{let o=t==="bear",c=o||t==="wolf";e.t=c?8:h,e.loft(n,[[0,.05,-.3,.22,.26],[0,.36,-.18,.33,.34],[0,.42,.06,.33,.33],[0,.36,.28,.24,.25],[0,.24,.5,.16,.17],[0,.17,.82,.12,.12],[0,.15,.98,.08,.08]],14,{axis:"z"}),e.loft(T(n,"#000",.2),[[0,.08,.2,.15,.06],[0,.06,.5,.11,.06],[0,.05,.85,.07,.04]],8,{axis:"z"}),e.t=7,d(i,.07,.055,.05,0,.2,1),e.t=c?8:h;for(let r of[-1,1])o?e.ball(n,.13,.14,.07,r*.27,.68,-.1):(e.push(r*.19,.62,-.1,0,1,c?0:-.05,-r*.12),e.loft(n,[[0,0,0,.13,.08],[0,.28,.01,t==="set"?.13:.1,.05],[0,t==="set"?.62:.5,0,t==="set"?.12:.02,.02]],8),e.pop());Qe(e,.17,.46,.26,.05,"#1a1208","#d8a83a"),c&&Ve(e,.02,.92,.14,.1,2);break}case"lion":p(()=>{for(let o=0;o<(e.lo?7:15);o++){let c=o/(e.lo?7:15)*6.28;e.limb(l,[Math.cos(c)*.3,.36+Math.sin(c)*.3,-.05],[Math.cos(c)*.64,.32+Math.sin(c)*.64,-.3],.22,.07)}d(l,.55,.58,.4,0,.35,-.16),d(n,.38,.4,.36,0,.4,.14)}),e.t=8,e.loft(n,[[0,.28,.3,.22,.2],[0,.22,.52,.2,.17],[0,.2,.62,.13,.1]],12,{axis:"z"}),e.t=7,d(i,.1,.06,.05,0,.33,.62),e.t=8;for(let o of[-1,1])d(n,.12,.12,.06,o*.32,.74,.02);Qe(e,.16,.47,.44,.055,"#1a1208","#d8a83a"),Ve(e,.03,.58,.18,.11,2);break;case"frog":e.loft(n,[[0,.2,-.45,.3,.24],[0,.26,-.1,.54,.36],[0,.24,.25,.52,.3],[0,.18,.5,.36,.2],[0,.16,.62,.12,.08]],16,{axis:"z"}),e.loft(T(n,"#f0e8b0",.5),[[0,.02,-.3,.3,.16],[0,.03,.1,.47,.18],[0,.06,.48,.3,.1]],12,{axis:"z"}),e.t=7;for(let o of[-1,1])d(n,.17,.17,.17,o*.33,.52,.12),d("#d8c840",.13,.13,.1,o*.36,.56,.22),d("#14100c",.09,.035,.06,o*.37,.56,.29);e.t=h,e.lo||e.loft(i,[[-.46,.14,.3,.02,.015],[-.3,.13,.5,.02,.015],[0,.12,.61,.02,.015],[.3,.13,.5,.02,.015],[.46,.14,.3,.02,.015]],6);break;case"snake":if(e.loft(n,[[0,-.5,-.05,.24,.22],[0,-.2,-.1,.62,.12],[0,.1,-.08,.68,.12],[0,.32,-.02,.4,.16],[0,.45,.05,.28,.2],[0,.52,.1,.1,.1]],18),e.loft(n,[[0,.36,-.05,.27,.18],[0,.38,.2,.27,.18],[0,.34,.5,.19,.12],[0,.32,.66,.07,.05]],14,{axis:"z"}),e.loft(T(n,"#fff0b0",.4),[[0,-.5,.08,.17,.1],[0,-.1,.02,.28,.06],[0,.2,.05,.2,.08]],10),Qe(e,.2,.42,.4,.055,"#100c08","#e0c030",1),Ve(e,.14,.55,.16,.14,2),!e.lo)for(let o of[-.04,.04])e.limb("#a02a2a",[0,.27,.62],[o,.22,.95],.012,.008);break;case"falcon":case"eagle":e.loft(n,[[0,-.25,-.1,.28,.26],[0,.1,-.04,.27,.28],[0,.42,.02,.32,.36],[0,.62,0,.24,.28],[0,.72,-.02,.06,.07]],14),e.t=7,e.limb("#d0a040",[0,.42,.3],[0,.34,.5],.11,.08),e.limb("#3a3028",[0,.34,.5],[0,.18,.56],.07,.015),Qe(e,.24,.46,.2,.065,"#100c08","#e0b030");break;case"goat":case"horned":{let o=t==="goat";e.t=o?8:h,o?(e.loft(n,[[0,.08,-.28,.22,.26],[0,.4,-.1,.31,.34],[0,.36,.18,.25,.26],[0,.2,.45,.17,.17],[0,.1,.66,.15,.13],[0,.08,.74,.08,.07]],14,{axis:"z"}),Qe(e,.2,.43,.2,.05,"#100c08","#d8b040")):(bs(e,n,i),Qe(e,.125,.5,.29,.05,"#200808","#f0c030"));for(let c of[-1,1]){e.t=0;let r=[[.15,.7,.02],[.32,.98,-.08],[.5,1.12,-.28],[.6,1.05,-.5],[.6,.86,-.6]];for(let m=0;m<4;m++)e.limb("#c5b78f",[r[m][0]*c,r[m][1],r[m][2]],[r[m+1][0]*c,r[m+1][1],r[m+1][2]],.115-m*.025,.095-m*.027);e.t=8,o&&e.limb(n,[c*.28,.52,-.05],[c*.52,.42,-.08],.08,.03)}o?(e.t=8,e.cyl(l,.02,.1,.36,0,-.32,.56,6)):Ve(e,.13,.33,.16,.09,2,1);break}case"horse":e.t=8,e.loft(n,[[0,.1,-.35,.2,.3],[0,.48,-.12,.26,.34],[0,.44,.15,.24,.28],[0,.24,.5,.16,.19],[0,.08,.82,.15,.15],[0,.04,.94,.08,.08]],14,{axis:"z"});for(let o of[-1,1])e.loft(n,[[o*.13,.74,-.12,.07,.06],[o*.15,.92,-.1,.06,.03],[o*.14,1.04,-.1,.01,.01]],8);for(let o=0;o<5;o++)e.limb(l,[0,.76-o*.16,-.26-o*.1],[.1,.6-o*.18,-.4-o*.1],.1,.04);Qe(e,.22,.5,.16,.055);break;case"croc":case"dragon":case"lizard":if(e.loft(n,[[0,.16,-.4,.32,.26],[0,.32,-.1,.38,.3],[0,.3,.15,.33,.23],[0,.25,.5,.22,.14],[0,.23,.95,.17,.11],[0,.23,1.2,.15,.1],[0,.22,1.27,.07,.04]],14,{axis:"z"}),e.loft(T(n,"#efe6c0",.4),[[0,.06,-.2,.28,.12],[0,.08,.3,.22,.08],[0,.1,.9,.15,.06],[0,.12,1.2,.1,.04]],10,{axis:"z"}),Qe(e,.24,.53,.12,.075,"#100c08","#d8b030",1),!e.lo)for(let o of[-1,1])for(let c=0;c<6;c++)e.t=0,e.cyl("#e8e0c4",.003,.026,.1,o*(.2-c*.008),.1,.4+c*.14,5);if(e.t=h,t==="dragon")for(let o of[-1,1])e.t=0,e.limb("#c5b78f",[o*.2,.55,-.15],[o*.36,.86,-.5],.1,.06),e.limb("#c5b78f",[o*.36,.86,-.5],[o*.34,1.02,-.85],.06,.015);else for(let o=0;o<4;o++)e.cyl(T(n,"#000",.3),.07,.01,.16,0,.53-o*.02,-.05-o*.14,5);break;case"rat":e.t=8,e.loft(n,[[0,.2,-.35,.26,.28],[0,.32,-.05,.3,.31],[0,.28,.25,.22,.22],[0,.18,.55,.12,.12],[0,.14,.76,.06,.06]],12,{axis:"z"}),e.t=4,d("#b07a74",.05,.045,.05,0,.15,.78);for(let o of[-1,1])d(T(n,"#d99",.5),.15,.17,.04,o*.25,.58,-.08,1,0,o*.4);if(Qe(e,.17,.38,.3,.045,"#100808","#1a1010"),Ve(e,.02,.7,.06,.1,2),!e.lo)for(let o of[-1,1])for(let c=0;c<3;c++)e.limb("#cfc6b8",[o*.06,.16,.66],[o*.4,.1+c*.07,.6],.006,.004);break;case"fish":e.loft(n,[[0,.2,-.45,.3,.38],[0,.34,-.1,.42,.46],[0,.32,.25,.36,.38],[0,.24,.5,.24,.24],[0,.2,.6,.1,.1]],16,{axis:"z"}),e.t=7;for(let o of[-1,1])d("#e8e4d0",.15,.16,.16,o*.3,.45,.2),d("#101418",.08,.09,.08,o*.38,.46,.29);e.t=4;for(let o=0;o<5;o++)e.limb(T(n,"#c05a4a",.35),[0,.62-Math.abs(o-2)*.02,.15-o*.16],[0,1.02-Math.abs(o-1.5)*.08,-.05-o*.2],.04,.015);for(let o of[-1,1])for(let c=0;c<3;c++)e.limb(T(n,"#c05a4a",.35),[o*.33,.25-c*.12,-.1],[o*.72,.3-c*.2,-.35],.05,.015);e.lo||e.loft(i,[[-.24,.12,.44,.025,.03],[0,.13,.585,.03,.035],[.24,.12,.44,.025,.03]],6);break;case"skull":if(e.t=0,e.loft(n,[[0,.2,.02,.24,.27],[0,.36,-.02,.33,.38],[0,.56,-.03,.36,.42],[0,.74,-.05,.3,.36],[0,.87,-.06,.14,.18],[0,.9,-.06,.03,.04]],18),e.loft(n,[[0,.02,.2,.2,.13],[0,.14,.22,.19,.13],[0,.26,.22,.21,.14]],12,{sq:.8}),e.loft(n,[[0,-.12,.2,.14,.11],[0,-.02,.18,.2,.15]],12),!e.lo)for(let o of[-1,1])d("#0c0a08",.095,.085,.07,o*.145,.45,.3),e.limb(n,[o*.24,.32,.22],[o*.31,.3,-.05],.035,.03);if(d("#0c0a08",.045,.07,.04,0,.3,.345),!e.lo)for(let o=0;o<6;o++)e.box("#efe6cc",.042,.075,.035,(o-2.5)*.052,-.01,.32-Math.abs(o-2.5)*.018);break;default:{if(bs(e,n,i),Qe(e,.118,.5,.3,.042,t==="woman"?"#3a5a4a":"#3a2a1a"),!e.lo){for(let o of[-1,1])e.box(l,.13,.03,.04,o*.12,.575,.325,0,o*.2),d(n,.045,.09,.06,o*.325,.46,-.01);e.t=4,d(T(n,"#a03a34",.4),.09,.028,.03,0,.25,.315)}if(t!=="bald"&&p(()=>e.loft(l,[[0,.38,-.16,.33,.22],[0,.58,-.1,.355,.32],[0,.74,-.06,.34,.37],[0,.9,-.05,.25,.28],[0,.99,-.05,.05,.06]],16,{fold:.025,n:13})),t==="woman"&&p(()=>e.loft(l,[[0,-.5,-.2,.3,.1],[0,-.1,-.22,.36,.15],[0,.4,-.18,.37,.24],[0,.7,-.1,.34,.3]],14,{fold:.06,n:10})),t==="king"){e.t=2,e.cyl("#d8b040",.36,.39,.16,0,.7,-.03,16);for(let o=0;o<8;o++)e.cyl("#d8b040",.06,.005,.2,Math.cos(o*.785)*.37,.84,Math.sin(o*.785)*.37-.03,5);e.t=7,d("#a02a2a",.05,.05,.03,0,.78,.36)}if((t==="king"||t==="man"&&n.charCodeAt(2)%2)&&p(()=>e.loft(l,[[0,-.22,.24,.06,.05],[0,-.02,.2,.18,.12],[0,.16,.14,.27,.2],[0,.3,.06,.3,.24]],12,{fold:.06,n:9})),t==="soldier"){e.t=2,e.loft("#a8813c",[[0,.36,-.08,.37,.36],[0,.62,-.04,.4,.42],[0,.82,-.04,.35,.38],[0,1,-.05,.16,.18],[0,1.05,-.05,.03,.03]],18),e.box("#a8813c",.07,.34,.05,0,.34,.37);for(let o of[-1,1])e.box("#a8813c",.06,.34,.22,o*.33,.12,.12,0,0,-o*.08);e.t=8;for(let o=0;o<9;o++)e.limb("#8c2f26",[0,1-Math.abs(o-3)*.035,.28-o*.1],[0,1.3-Math.abs(o-3.5)*.05,.3-o*.12],.05,.035)}t==="priest"&&(e.t=3,e.loft("#e4dcc4",[[0,.64,-.02,.36,.38],[0,.8,-.04,.36,.38],[0,1.15,-.08,.3,.3],[0,1.42,-.1,.16,.16],[0,1.48,-.1,.03,.03]],16))}}e.t=f,e.pop()}function bs(e,t,a){if(e.loft(t,[[0,-.2,-.03,.17,.17],[0,.04,-.01,.17,.18],[0,.1,.08,.16,.2],[0,.18,.07,.235,.25],[0,.32,.03,.285,.3],[0,.46,.01,.31,.325],[0,.62,-.02,.32,.34],[0,.78,-.05,.285,.32],[0,.9,-.06,.16,.19],[0,.95,-.06,.03,.04]],20),!e.lo){e.limb(t,[0,.53,.3],[0,.37,.39],.028,.052);for(let s of[-1,1])e.ball(t,.032,.03,.035,s*.045,.355,.365);e.ball(t,.1,.07,.08,0,.12,.24);for(let s of[-1,1])e.ball(t,.1,.08,.08,s*.16,.37,.21)}}function Dt(e,t){let{skin:a=Xl[0],cloth:s=ps[0],kind:n="man",bulk:i=1,robe:l=!1,hold:h=null,h:d=5.8,hair:f,pose:p=0,tail:o,legs:c=T(s,"#000",.35),armour:r,wings:m,bone:b,skinT:u=4,cloak:g}=t,x=d/5.8,y=i,v=e.lo;e.push(0,0,0,0,x);let M=.74*y,_="#5b3f22",w=/troll|goat|croc|frog|horned|fish/.test(n),E=P=>{let F=e.t;e.t=b?0:u,P(),e.t=F},R=(P,F=3)=>{let V=e.t;e.t=F,P(),e.t=V};if(l)R(()=>{if(e.loft(s,[[0,.02,0,.92*y,.8*y,.09],[0,.5,0,.8*y,.68*y,.08],[0,1.6,0,.62*y,.5*y,.055],[0,2.8,0,.5*y,.37*y,.02],[0,3.1,.01,.5*y,.36*y,.01],[0,3.9,.03,.6*y,.4*y,.012],[0,4.45,0,.7*y,.36*y,0],[0,4.72,-.02,.4*y,.27*y,0],[0,4.9,-.02,.2*y,.19*y,0]],28,{n:9}),e.loft(T(s,"#d8b060",.55),[[0,2.86,0,.525*y,.395*y],[0,3.06,0,.525*y,.395*y]],20,{open:1}),!v){e.box(T(s,"#d8b060",.55),.17,1.7,.04,.08,1.2,.5*y,-.1);for(let P of[-1,1])e.box(T(c,"#000",.3),.2,.13,.5,P*.24,0,.62*y)}});else for(let P of[-1,1]){let F=[P*.27*y,2.8,0],V=[P*.33*y,1.52,.08],O=[P*.35*y,.3,-.04];if(b){e.t=0,e.limb(a,F,V,.085,.075),e.limb(a,V,O,.08,.05),e.ball(a,.12,.12,.12,...V),e.limb(a,[O[0],.1,-.1],[O[0],.06,.45],.08,.09);continue}let C=!!(w&&!r);(C?E:R)(()=>{e.loft(C?a:c,[[F[0],2.95,0,.29*y,.31*y],[P*.29*y,2.45,.02,.29*y,.31*y],[P*.31*y,1.95,.06,.225*y,.24*y],[V[0],1.52,.08,.175*y,.19*y],[P*.34*y,1.36,.05,.165*y,.17*y]],14)}),(C?E:R)(()=>e.loft(C?a:T(c,"#3a2a1c",.5),[[P*.34*y,1.45,.06,.17*y,.18*y],[P*.35*y,1.05,-.03,.195*y,.21*y],[P*.35*y,.6,-.04,.135*y,.14*y],[O[0],.25,-.04,.125*y,.14*y]],14),1);let H=C?a:"#3f2c1c",J=()=>{if(e.loft(H,[[O[0],.13,-.2,.1*y,.12],[O[0],.16,.02,.15*y,.17],[O[0],.11,.3,.17*y,.11],[O[0],.07,.5,.13*y,.07],[O[0],.06,.57,.05,.03]],12,{axis:"z"}),C&&!v)for(let G=-1;G<2;G++)e.t=0,e.limb("#3a3024",[O[0]+G*.1*y,.07,.5],[O[0]+G*.13*y,.03,.72],.04,.01),e.t=u};C?E(J):R(J,1)}if(b){e.t=0;for(let P=0;P<(v?1:9);P++)v?e.limb(a,[0,2.7,-.08],[0,4.8,-.05],.09,.08):e.ball(a,.085,.1,.1,0,2.95+P*.225,-.1);for(let P=0;P<(v?3:6);P++){let F=v?P*2:P;e.push(0,3.42+F*.2,0,0,1,.22),e.ring(a,.34+.09*Math.sin((F+1)*.5),.032,0,0,.04,vi/2,0,16),e.pop()}e.box(a,.08,1,.05,0,3.45,.42),e.loft(a,[[0,2.62,0,.22,.16],[0,2.8,0,.4,.22],[0,2.98,-.03,.46,.2]],14,{fold:.08,n:2});for(let P of[-1,1])e.limb(a,[P*.08,4.62,.25],[P*.66,4.62,.02],.045,.05),e.loft(a,[[P*.4,3.9,-.3,.05,.02],[P*.42,4.5,-.3,.2,.035]],8);!l&&t.cloth&&R(()=>{e.loft(s,[[0,1.9,.03,.5,.36,.1],[0,2.5,0,.46,.32,.06],[0,2.95,0,.47,.3,.02]],18,{n:7,open:1})})}else if(!l){let P=r||(w&&n!=="fish"&&i>1.1?null:s),F=[[0,2.72,0,.46*y,.34*y],[0,3.1,.01,.44*y,.32*y],[0,3.5,.03,.5*y,.36*y],[0,3.95,.05,.6*y,.41*y],[0,4.3,.02,.68*y,.4*y],[0,4.55,-.02,.62*y,.33*y],[0,4.72,-.03,.38*y,.26*y],[0,4.92,-.03,.19*y,.19*y]];if(P?R(()=>e.loft(P,F,22,{sq:.9}),r?2:3):E(()=>e.loft(a,F,22,{sq:.9})),!P&&!v&&E(()=>{for(let V of[-1,1]){e.ball(a,.27*y,.2*y,.14*y,V*.26*y,4.12,.33*y);for(let O=0;O<3;O++)e.ball(a,.13*y,.1*y,.07*y,V*.13*y,3.76-O*.23,.34*y)}}),R(()=>{e.loft(P&&!r?s:T(s,"#000",.15),[[0,1.95,.02,.6*y,.5*y,.08],[0,2.4,0,.54*y,.43*y,.05],[0,2.95,0,.47*y,.35*y,.01]],24,{n:9,open:1})}),r&&!v){for(let V=0;V<10;V++){let O=V*.628;e.t=1,e.box(_,.2*y,.85,.05,Math.sin(O)*.5*y,2,Math.cos(O)*.4*y,.1,O)}for(let V of[-1,1])e.t=2,e.ball(r,.27*y,.2*y,.29*y,V*M,4.55,0),e.ball(r,.22*y,.17*y,.13*y,V*.24*y,4.12,.33*y);e.t=null}R(()=>{e.loft(_,[[0,2.88,0,.49*y,.37*y],[0,3.06,0,.49*y,.37*y]],20,{open:1})},1),v||(e.t=2,e.box("#b08a3c",.17,.17,.05,0,2.89,.38*y),e.t=1,e.box(_,.24,.28,.14,.34*y,2.62,.3*y,0,.6),e.t=null)}g&&!b&&R(()=>e.loft(g,[[0,.7,-.5*y,.72*y,.16,.14],[0,2.5,-.42*y,.64*y,.13,.1],[0,4.2,-.34*y,.66*y,.12,.04],[0,4.72,-.16*y,.5*y,.18,.01]],22,{n:9}));let I=(P,F)=>{let V=[P*M,4.46,-.01],O=[P*(M+.17),3.6,F?.1:-.08],C=F?[P*(M+.06),3.38,.92]:[P*(M+.16),2.72,.16],H=C.map((J,G)=>O[G]+(J-O[G])*.86);if(b)e.t=0,e.limb(a,V,O,.07,.06),e.limb(a,O,C,.055,.045),e.ball(a,.085,.085,.085,...O);else{let J=l||r||!w;(J?R:E)(()=>{e.limb(J?s:a,V,O,(l?.22:.2)*y,.155*y,9),l&&e.limb(s,O,H,.17*y,.26*y,9)}),l||E(()=>{e.limb(a,O,O.map((G,k)=>G+(C[k]-G)*.35),.15*y,.155*y,8),e.limb(a,O.map((G,k)=>G+(C[k]-G)*.35),C,.155*y,.09*y,8)}),r&&!v&&(e.t=1,e.limb("#4a3020",O.map((G,k)=>G+(C[k]-G)*.4),H,.165*y,.125*y,8),e.t=null)}return E(()=>{if(v)return e.ball(a,.13*y,.13*y,.13*y,...C);let J=F?[0,0,1]:[0,-1,.15],G=b?.035:.042*y;b||e.ball(a,.095*y,.11*y,.11*y,...C);for(let k=0;k<4;k++){let fe=(k-1.5)*.065*y,he=F?[C[0]+.03*P,C[1]+fe,C[2]+.06]:[C[0],C[1]-.06,C[2]+fe],le=[he[0]+J[0]*.13,he[1]+J[1]*.13,he[2]+J[2]*.1],et=F?[le[0]-P*.12,le[1],le[2]-.02]:[le[0]-P*.05,le[1]-.11,le[2]+.02];e.limb(a,he,le,G,G),e.limb(w?T(a,"#000",.4):a,le,et,G,G*(w?.3:.8))}e.limb(a,[C[0]-P*.05,C[1],C[2]],F?[C[0]-P*.13,C[1]+.08,C[2]+.12]:[C[0]-P*.08,C[1]-.12,C[2]+.14],G*1.1,G*.8)}),C},S=I(1,!!h||p),z=I(-1,h==="shield"||h==="book"||p>1),N="#6a4a2a",D="#9aa0a4";if(e.t=null,(h==="spear"||h==="staff")&&(e.t=1,e.cyl(N,.055,.05,7,S[0],.1,S[2]+.08,8),h==="spear"?(e.t=2,e.loft(D,[[S[0],6.9,S[2]+.08,.05,.05],[S[0],7.08,S[2]+.08,.055,.05],[S[0],7.2,S[2]+.08,.16,.035],[S[0],7.4,S[2]+.08,.13,.03],[S[0],7.95,S[2]+.08,.005,.005]],8),e.cyl("#8a6a30",.075,.075,.14,S[0],6.8,S[2]+.08,8)):(e.t=2,e.ring("#c9a040",.24,.045,S[0],7.32,S[2]+.08,0),e.t=7,e.ball("#7ab8d0",.15,.15,.15,S[0],7.32,S[2]+.08))),(h==="sword"||h==="shield")&&(e.push(S[0],S[1],S[2]+.1,0,1,.5),e.t=2,e.loft(D,[[0,.22,0,.085,.022],[0,1.9,0,.07,.02],[0,2.35,0,.035,.015],[0,2.55,0,.004,.004]],8,{sq:1.4}),e.box("#8a6a30",.5,.08,.12,0,.16,0),e.ball("#8a6a30",.075,.075,.075,0,-.26,0),e.t=1,e.cyl("#4a3020",.042,.042,.38,0,-.2,0,8),e.pop()),h==="shield"){if(e.push(z[0]-.1,z[1]+.1,z[2]+.16,-.25,1,0),e.t=1,e.loft("#7a4b2a",[[0,0,-.04,.98,.98],[0,0,.03,1,1],[0,0,.09,.8,.8],[0,0,.16,.4,.4],[0,0,.18,.1,.1]],26,{axis:"z"}),e.t=2,e.ring("#8a6a30",.97,.055,0,0,.03,0,0,24),e.ball(D,.24,.24,.15,0,0,.17),!v)for(let P=0;P<8;P++)e.ball(D,.045,.045,.04,Math.cos(P*.785)*.72,Math.sin(P*.785)*.72,.11);e.pop()}if(h==="club"&&(e.t=1,e.loft(N,[[S[0],S[1]-.35,S[2]+.02,.08,.08],[S[0],S[1]+.2,S[2]+.14,.09,.09],[S[0]+.1,S[1]+1.2,S[2]+.32,.2,.2],[S[0]+.14,S[1]+1.8,S[2]+.42,.29,.27],[S[0]+.16,S[1]+2.12,S[2]+.48,.2,.19],[S[0]+.16,S[1]+2.2,S[2]+.5,.05,.05]],12,{rough:.12}),!v))for(let P=0;P<7;P++){let F=P*2.2;e.cyl("#5a5c60",.05,.004,.22,S[0]+.13+Math.cos(F)*.28,S[1]+1.35+P*.1,S[2]+.38+Math.sin(F)*.28,5,Math.sin(F)*1.5,0,-Math.cos(F)*1.5)}if(h==="axe"&&(e.t=1,e.cyl(N,.06,.055,3.4,S[0],S[1]-1,S[2]+.1,8),e.t=2,e.push(S[0],S[1]+1.95,S[2]+.1),e.loft(D,[[0,0,-.12,.09,.13],[0,0,.1,.08,.14],[0,-.02,.4,.05,.3],[0,-.05,.62,.012,.5]],12,{axis:"z"}),e.pop()),h==="book"){e.t=1,e.push(0,3.38,1.02,0,1,.4),e.box("#7a3b2e",1,.05,.72),e.t=3;for(let P of[-1,1])e.box("#e6dcc0",.46,.07,.64,P*.24,.05,0,0,0,P*.06);e.pop()}if(e.t=u,o){let P=[[0,2.7,-.3,.26],[0,2,-.75,.22],[0,1.1,-1.2,.16],[.1,.45,-1.75,.1],[.25,.2,-2.4,.03]];for(let F=0;F<4;F++)e.limb(a,P[F],P[F+1],P[F][3]*y,P[F+1][3]*y,9)}if(m)for(let P of[-1,1]){let F=[P*.3,4.4,-.35],V=[P*1.5,5.9,-.8],O=[[P*3.3,5.3,-1.2],[P*3.1,3.6,-1.1],[P*2.2,2.5,-.95],[P*1.1,2.3,-.7]],C=T(a,"#000",.3);e.limb(C,F,V,.13,.09),O.forEach(G=>e.limb(C,V,G,.07,.02));let H=T(a,"#1a0808",.5),J=[...O,[P*.3,3,-.4]];for(let G=0;G<4;G++)$e(e,H,V,J[G],J[G+1]);$e(e,H,V,J[4],F)}oe(e,n,n==="man"||n==="woman"?4.82:4.85,(i>1.35?1.2:.98)*(d<4.5?1.12:1),a,void 0,f,u),e.t=null,e.pop()}function $e(e,t,a,s,n){let i=e.tint(t),l=[(s[1]-a[1])*(n[2]-a[2])-(s[2]-a[2])*(n[1]-a[1]),(s[2]-a[2])*(n[0]-a[0])-(s[0]-a[0])*(n[2]-a[2]),(s[0]-a[0])*(n[1]-a[1])-(s[1]-a[1])*(n[0]-a[0])],h=Math.hypot(...l)||1,d=e.m.elements,f=c=>[d[0]*c[0]+d[4]*c[1]+d[8]*c[2]+d[12],d[1]*c[0]+d[5]*c[1]+d[9]*c[2]+d[13],d[2]*c[0]+d[6]*c[1]+d[10]*c[2]+d[14]],p=Math.hypot(d[0],d[1],d[2]),o=c=>[(d[0]*c[0]+d[4]*c[1]+d[8]*c[2])/p,(d[1]*c[0]+d[5]*c[1]+d[9]*c[2])/p,(d[2]*c[0]+d[6]*c[1]+d[10]*c[2])/p];for(let[c,r]of[[[a,s,n],1],[[a,n,s],-1]])for(let m of c)e.p.push(...f(m)),e.n.push(...o(l.map(b=>b/h*r))),e.c.push(i[0],i[1],i[2]),e.a.push(0,0,i[3])}function us(e,{c:t,L:a=3,H:s=2.4,r:n=.6,kind:i="wolf",tail:l=1.4,legw:h=.16,hair:d,belly:f,t:p=8}){let o=s-n*.55,c=a/2,r=h*.98,m=f||T(t,"#e8dcc0",.18);e.t=p,e.loft(t,[[0,o,-c*1.02,n*.3,n*.35],[0,o+.04,-c*.85,n*.78,n*.82],[0,o,-c*.5,n*.9,n*.92],[0,o-n*.02,0,n*.84,n*.84],[0,o-n*.08,c*.4,n*1.02,n*1.08],[0,o+n*.05,c*.75,n*.88,n*.98],[0,o+n*.3,c*1.05,n*.55,n*.62],[0,o+n*.5,c*1.2,n*.3,n*.35]],18,{axis:"z"}),e.loft(m,[[0,o-n*.35,-c*.5,n*.5,n*.52],[0,o-n*.4,c*.1,n*.55,n*.52],[0,o-n*.45,c*.5,n*.55,n*.6]],12,{axis:"z"});for(let b of[-1,1]){let u=c*.62,g=-c*.68,x=b*n*.62;e.limb(t,[x,o-n*.1,u],[x*1.08,s*.5,u-.06],r*1.5,r),e.limb(t,[x*1.08,s*.5,u-.06],[x*1.05,.2,u+.02],r,r*.62),e.limb(t,[x,o,g],[x*1.1,s*.52,g+.22],r*2,r*1.1),e.limb(t,[x*1.1,s*.52,g+.22],[x*1.1,s*.3,g-.22],r*1.1,r*.7),e.limb(t,[x*1.1,s*.3,g-.22],[x*1.08,.18,g-.1],r*.7,r*.62);for(let y of[u+.06,g-.04])if(e.ball(t,r*.95,.13,r*1.35,x*1.06,.12,y+.1),!e.lo)for(let v=-1;v<2;v++)e.t=0,e.limb("#2c2620",[x*1.06+v*r*.5,.1,y+r*1.2],[x*1.06+v*r*.55,.03,y+r*1.7],r*.18,.01),e.t=p}if(i==="wolf"&&!e.lo)for(let b=0;b<9;b++)e.limb(T(t,"#000",.25),[0,o+n*.85,c*(.8-b*.14)],[0,o+n*1.02,c*(.55-b*.14)],.09,.03);if(e.limb(t,[0,o+n*.25,c*.85],[0,o+n*1.05,c*1.25],n*.62,n*.46,10),e.push(0,0,c*1.25),oe(e,i,o+n*.72,n*1.35,t,void 0,d,p),e.pop(),e.t=p,l){let b=[0,o+n*.3,-c*.98],u=[0,o-.1,-c-l*.5],g=[.1,o-.55,-c-l];e.limb(t,b,u,n*.22,n*.24),e.limb(t,u,g,n*.24,.05)}}var Jl=(e,t,a)=>{e.push(0,0,t),a(),e.pop()};function Mi(e,t,a,s=!1){let n=new sa(s),i=ra(a+fn(t||e)),l=r=>r[Math.floor(i()*r.length)],h=(t||"").toLowerCase(),d=r=>{for(let[m,b]of[["purple","#5a2a6a"],["orange","#b0561c"],["lavender","#9a86b8"],["black","#25242a"],["white","#e4e0d4"],["albino","#e9e2d8"],["red","#a03a2a"],["green","#4f7a3a"],["blue","#3f5f94"],["brown","#6a4a30"],["grey","#86868a"],["gray","#86868a"],["yellow","#c8a83a"],["gold","#c89a3a"],["violet","#6a4a8a"],["bronze","#8a6a34"],["iron","#5a5c60"],["stone","#8f8a80"],["crystal","#a8c8d8"],["fire","#c8521e"],["clay","#9a6a4a"],["obsidian","#1d1b22"]])if(h.includes(m))return b;return r};/petrif|statue/.test(h)&&(n.mono="#8f8a80",n.monoT=0);let f=me(h,/priest|cleric|acolyte|cultist|monk|wizard|mage|magic|sorcer|scholar|sage|oracle|alchem|shaman|necro|warlock|druid/)?"robe":me(h,/guard|soldier|warrior|fighter|legion|captain|leader|chief|knight|merc|thegn|marine|hoplite/)?"war":me(h,/slave|prisoner|captive|child|servant|worker/)?"poor":"any",p=r=>Dt(n,r),o=me(h,/captain|leader|chief|king|lord|queen|general/);n.t=4;let c={n:h,R:i,pick:l,seed:a,lead:o,role:f,col:d,head:(r,m,b)=>oe(n,r,0,1,m,void 0,b),bones:r=>Dt(n,{skin:r,cloth:"#3a3028",bone:!0,kind:"skull",h:9,bulk:1.35,hold:l(["club","sword","axe"])})};if(xn[e])return xn[e](n,c),n.geo();if(yi[e]&&!(e==="baboon"&&/thoth|priest|scribe/.test(h)))return yi[e](n,c),n.geo();switch(e){case"troll":p({skin:d("#5f7a58"),cloth:"#5a4632",kind:"troll",bulk:1.55,h:me(h,/child|young|whelp/)?5:8.4,hair:"#2c3a2c",hold:f==="robe"?"staff":l(["club",null,"axe"]),robe:f==="robe"});break;case"goblin":p({skin:d("#8a8a4a"),cloth:l(ps),kind:"goblin",h:me(h,/bugbear|hobgoblin|ogre/)?6.4:3.9,bulk:1.05,armour:f==="war"?"#6e6a58":void 0,hold:l(["spear","sword","club",null])});break;case"robot":{let r=d("#9a8a5c");n.t=2,n.loft(r,[[0,1.5,0,.55,.55],[0,1.8,0,.95,.9],[0,2.9,0,1.12,1.02],[0,3.8,0,1.05,.95],[0,4.1,0,.7,.65]],24),n.loft(r,[[0,4.05,0,.95,.92],[0,4.4,0,1,.98],[0,4.85,0,.72,.7],[0,5.05,0,.2,.2]],24);for(let m of[2.1,3.6])n.ring("#6e5f38",m>3?1.08:1.02,.05,0,m,0);if(n.ring("#4a4a48",.32,.07,0,4.45,.93,0),n.t=6,n.ball("#7fe0ff",.27,.27,.14,0,4.45,.95),n.t=2,!s)for(let m=0;m<16;m++)n.ball("#6e5f38",.05,.05,.05,Math.cos(m*.393)*1.13,2.9,Math.sin(m*.393)*1.03);for(let m of[-1,1]){n.limb("#5e5a50",[m*.5,1.8,0],[m*.85,1,.25],.2,.17),n.limb("#5e5a50",[m*.85,1,.25],[m*.8,.2,0],.17,.15),n.loft("#4a4a48",[[m*.8,0,.08,.36,.5],[m*.8,.2,.05,.28,.38]],16),n.ball("#6e5f38",.3,.3,.3,m*1.12,3.7,0),n.limb("#5e5a50",[m*1.15,3.7,0],[m*1.55,2.8,.1],.17,.15),n.limb("#5e5a50",[m*1.55,2.8,.1],[m*1.45,2.3,.8],.15,.13);for(let b of[-1,1])n.limb("#4a4a48",[m*1.45,2.3+b*.1,.8],[m*1.42,2.3+b*.06,1.2],.07,.03)}break}case"ghost":{let r="#b9d4dc";n.t=7,n.loft(r,[[.25,.7,-.5,.1,.06,.2],[.12,1.4,-.25,.38,.24,.2],[0,2.4,-.05,.55,.38,.12],[0,3.4,0,.5,.34,.05],[0,4.2,0,.72,.38,.02],[0,4.55,0,.5,.3,0],[0,4.8,0,.2,.18,0]],24,{n:7,twist:.2});for(let m of[-1,1]){n.limb(r,[m*.68,4.3,0],[m*.9,3.6,.4],.19,.15),n.limb(r,[m*.9,3.6,.4],[m*.7,3.6,1.2],.15,.06);for(let b=-1;b<2;b++)n.limb(r,[m*.7,3.6,1.2],[m*(.7+b*.09),3.52,1.55],.035,.012)}oe(n,"skull",4.6,1,r);break}case"baboon":p({skin:"#7a6a50",cloth:"#d8ccb0",kind:"baboon",h:5,robe:!0,hair:"#8a7a5a",skinT:8});break;case"demon":p({skin:d("#8a3428"),cloth:"#2a1e1c",kind:"horned",h:7.2,bulk:1.35,wings:i()>.35,tail:!0,hold:l(["sword",null])});break;case"bat":{let r=me(h,/stirge|bloodsucker/),m=d(r?"#7a3a30":"#3a302c");n.t=8,n.loft(m,[[0,-.05,-.6,.08,.08],[0,0,-.35,.25,.27],[0,.05,.05,.32,.34],[0,.06,.35,.2,.22],[0,.06,.45,.08,.08]],14,{axis:"z"}),Jl(n,.38,()=>oe(n,r?"ibis":"rat",-.12,.62,m,void 0,void 0,8)),n.t=4;let b=T(m,"#a66",.25),u=T(m,"#000",.2);for(let g of[-1,1]){let x=[g*.2,.12,.1],y=[g*1.1,.55,.25],v=[[g*2.6,.5,.1],[g*2.3,.25,-.8],[g*1.5,.1,-1],[g*.8,0,-.95]];n.limb(u,x,y,.06,.045),v.forEach(_=>n.limb(u,y,_,.035,.012));let M=[...v,[g*.15,0,-.45]];for(let _=0;_<4;_++)$e(n,b,y,M[_],M[_+1]);$e(n,b,y,M[4],x)}break}case"squid":{let r=d("#7a4a52"),m=T(r,"#e8c8b8",.45);n.loft(r,[[0,1.6,-3,.1,.08],[0,1.65,-2.5,.6,.5],[0,1.6,-1.5,1.08,.95],[0,1.5,-.5,1,.92],[0,1.35,.15,.75,.7],[0,1.2,.5,.5,.45]],20,{axis:"z"}),n.t=7;for(let b of[-1,1])n.ball("#e0d8b0",.27,.27,.27,b*.78,1.65,-.05),n.ball("#101010",.1,.16,.1,b*.98,1.67,.08);n.t=4;for(let b=0;b<8;b++){let u=(b-3.5)*.36,g=Math.sin(b*2.1),x=[[Math.sin(u)*.5,1.05,.3],[Math.sin(u)*1.5,.55+b%2*.7,1.1+Math.cos(u)*.6],[Math.sin(u)*2.6,.25+b%3*.6,1.2+Math.cos(u)*1.6],[Math.sin(u+g*.2)*3.4,.2+b%3*.95,1+Math.cos(u)*2.9],[Math.sin(u+g*.35)*3.6,.55+b%3*1.1,.9+Math.cos(u)*3.7]];for(let y=0;y<4;y++)n.limb(r,x[y],x[y+1],.26-y*.06,.2-y*.06,8);if(!s)for(let y=1;y<4;y++)for(let v of[0,.5])n.ball(m,.075,.05,.075,x[y][0]+(x[y+1][0]-x[y][0])*v,x[y][1]+(x[y+1][1]-x[y][1])*v-.17+y*.03,x[y][2]+(x[y+1][2]-x[y][2])*v)}break}case"fish":{let r=d("#7f98a0");n.t=7,n.loft(r,[[0,0,-1.2,.05,.12],[0,0,-.9,.1,.2],[0,.02,-.3,.27,.5],[0,0,.35,.29,.5],[0,-.03,.8,.2,.3],[0,-.05,1.02,.07,.1]],16,{axis:"z"});let m=T(r,"#000",.3);$e(n,m,[0,0,-1.1],[0,.55,-1.75],[0,.02,-1.45]),$e(n,m,[0,0,-1.1],[0,.02,-1.45],[0,-.5,-1.7]),$e(n,m,[0,.45,.3],[0,.95,-.2],[0,.4,-.6]);for(let b of[-1,1])$e(n,m,[b*.27,-.1,.4],[b*.65,-.35,-.05],[b*.27,-.25,.15]),n.ball("#e8e4d0",.075,.08,.08,b*.2,.12,.68),n.ball("#101010",.04,.045,.045,b*.255,.13,.71);break}case"setbeast":{let r=d("#8a3a20"),m=me(h,/mother|greater/),b=me(h,/mother/);us(n,{c:b?"#5a5048":r,L:3.4,H:2.7,r:.6,kind:"sethound",tail:0,legw:.16,t:8});let u=[[0,2.35,-1.7],[0,2.9,-2.35],[0,3.55,-2.6]];n.limb(r,u[0],u[1],.13,.1),n.limb(r,u[1],u[2],.1,.09);for(let g of[-1,1])n.limb(r,u[2],[g*.32,4.05,-2.65],.09,.06),n.limb("#2a1410",[g*.32,4.05,-2.65],[g*.44,4.35,-2.55],.06,.004);if(b)for(let g=0;g<5;g++)for(let x of[-1,1])n.limb("#d8ccaa",[x*.58,2.6,.5-g*.28],[x*.5,1.75,.45-g*.28],.04,.02);break}case"dragon":{let r=d(me(h,/red/)?"#8a2418":me(h,/green/)?"#2e5a2a":"#4a5a3a"),m=me(h,/wyvern/),b=T(r,"#000",.35),u=T(r,"#e8c878",.5);n.t=4,n.loft(r,[[0,2.2,-2.6,.45,.5],[0,2.5,-1.4,1.15,1.2],[0,2.7,0,1.3,1.4],[0,3,1.2,1,1.1],[0,3.4,1.9,.55,.6]],18,{axis:"z"}),n.loft(u,[[0,1.6,-1.6,.6,.45],[0,1.6,0,.85,.55],[0,2.2,1.4,.6,.55]],12,{axis:"z"});let g=[[0,3.3,1.7],[0,4.6,2.5],[0,5.9,2.7],[0,6.6,3.3]];for(let y=0;y<3;y++)n.limb(r,g[y],g[y+1],.62-y*.13,.5-y*.1,12);n.push(0,0,3.2),oe(n,"dragon",6,2,r),n.pop(),n.t=4;let x=[[0,2.2,-2.4],[.2,1.4,-4],[1.1,.6,-5.4],[2.4,.35,-5.8],[3.4,.35,-5]];for(let y=0;y<4;y++)n.limb(r,x[y],x[y+1],.55-y*.12,.43-y*.12,10);m&&n.limb("#2a1c14",x[4],[3.7,1.1,-4.3],.14,.004);for(let y of[-1,1]){n.limb(r,[y*.8,2.3,-1.6],[y*1.6,1.6,-.9],.6,.35),n.limb(r,[y*1.6,1.6,-.9],[y*1.45,.25,-1.7],.3,.2),m||(n.limb(r,[y*.85,2.5,1],[y*1.45,1.4,1.1],.42,.25),n.limb(r,[y*1.45,1.4,1.1],[y*1.35,.2,1.8],.24,.17));for(let[E,R]of m?[[1.45,-1.7]]:[[1.45,-1.7],[1.35,1.8]])for(let I=-1;I<2;I++)n.limb("#d8ccaa",[y*E,.2,R+.1],[y*(E+I*.28),.03,R+.62],.12,.006);let v=[y*.7,3.6,.6],M=[y*2.6,6,-.3],_=[[y*6.2,5.6,-1.2],[y*5.6,3.4,-2.2],[y*4,2.4,-2.6],[y*2.2,2.3,-2.4]];n.limb(b,v,M,.24,.16),_.forEach(E=>n.limb(b,M,E,.12,.025));let w=[..._,[y*.8,2.9,-1.6]];for(let E=0;E<4;E++)De(n,T(r,"#c86a30",.3),M,w[E],w[E+1]);De(n,T(r,"#c86a30",.3),M,w[4],v)}for(let y=0;y<(s?4:9);y++)n.cyl(b,.16,.005,.65,0,3.75-Math.abs(y-2)*.14,1.1-y*.48,5,-.5);break}case"salamander":{let r=d(me(h,/warning/)?"#1e2a5a":me(h,/fire/)?"#b0441c":me(h,/acid/)?"#4a6a22":me(h,/phase/)?"#5a4a7a":"#3a3a44"),m=me(h,/warning/)?"#b8d838":"#e8a020",b=me(h,/riding/);n.t=9,n.loft(r,[[0,.3,-3.6,.03,.03],[.4,.4,-2.8,.15,.14],[.25,.6,-1.9,.3,.28],[0,.85,-1.1,.55,.42],[0,.92,-.1,.7,.5],[0,.9,.9,.58,.42],[0,.95,1.6,.38,.3],[0,1,2.05,.55,.28],[0,.98,2.55,.42,.2],[0,.96,2.85,.12,.08]],18,{axis:"z"});for(let u of[-1,1]){for(let g of[-.95,.95]){let x=g>0?1:-1;n.limb(r,[u*.45,.8,g],[u*1.15,.8,g-x*.15],.2,.14),n.limb(r,[u*1.15,.8,g-x*.15],[u*1.3,.12,g+.12],.14,.08);for(let y=-1;y<2;y++){let v=[u*(1.3+y*.2),.04,g+.5-Math.abs(y)*.1];n.limb(r,[u*1.3,.12,g+.12],v,.06,.03),n.ball(r,.07,.05,.07,...v)}}n.t=6,n.ball("#ffcf30",.11,.11,.11,u*.42,1.18,2.2),n.t=7,n.ball("#100804",.03,.09,.05,u*.5,1.19,2.26)}for(let u=0;u<(s?8:26);u++){let g=u*2.4;n.ball(m,.11,.05,.15,Math.sin(g)*.42,1.38-Math.abs(Math.sin(g))*.17,-1.2+u*.1)}b&&(n.t=1,n.box("#5a3420",1,.22,.9,0,1.36,0),n.box("#3a2414",.7,.35,.18,0,1.55,-.4),n.ring("#3a2414",.68,.05,0,.95,.1,0));break}case"dragonfly":{let r=d("#9a7a3a"),m=me(h,/poison/);n.t=2,n.loft(r,[[0,0,-2.4,.05,.05],[0,0,-1.4,.13,.13],[0,.02,-.3,.2,.2],[0,.05,.2,.36,.34],[0,.06,.7,.28,.28],[0,.08,.85,.1,.1]],12,{axis:"z"});for(let b=0;b<5;b++)n.ring("#6e5f38",.17-b*.018,.035,0,0,-.5-b*.38,0,0,12);n.ball(r,.3,.28,.26,0,.1,1.05),n.t=6;for(let b of[-1,1])n.ball(m?"#60ff50":"#7fe0ff",.18,.2,.18,b*.22,.18,1.14);n.t=7;for(let b of[-1,1])for(let[u,g]of[[.45,.5],[-.05,-.5]]){let x=[b*.25,.3,u],y=[b*2.1,.75,u+g*.7],v=[b*2.2,.7,u+g*.7-.45];De(n,"#c8d8d8",x,y,v),De(n,"#c8d8d8",x,v,[b*.25,.3,u-.22]),n.t=2,n.limb("#6e5f38",x,y,.03,.012),n.t=7}n.t=2;for(let b of[-1,1])for(let u=0;u<3;u++)n.limb("#5e5a50",[b*.2,-.15,.6-u*.25],[b*.55,-.45,.75-u*.3],.035,.025),n.limb("#5e5a50",[b*.55,-.45,.75-u*.3],[b*.5,-.85,.7-u*.35],.025,.008);m&&n.limb("#3a3a38",[0,0,-2.35],[0,-.25,-2.85],.05,.004);break}case"spiderbot":{let r=d("#9a8a5c"),m=me(h,/battle/),b=m?"#55575e":"#6e5f38";n.t=2,n.loft(r,[[0,1.3,0,.6,.6],[0,1.6,0,1.5,1.5],[0,2.3,0,1.6,1.6],[0,2.8,0,1,1],[0,2.95,0,.3,.3]],24),n.ring(b,1.6,.08,0,1.9,0),m&&(n.cyl("#55575e",.6,.55,.6,0,2.9,0,16),n.ring("#c9a040",.6,.05,0,3.35,0)),n.t=6,n.ball("#7fe0ff",.3,.3,.14,0,m?3.2:2.15,m?.58:1.55),n.t=2;for(let u=0;u<8;u++){let g=(u+.5)*vi/4,x=Math.sin(g),y=Math.cos(g),v=m&&y>.2,M=[x*1.3,1.8,y*1.3],_=v?[x*2.4,2.8,y*2.4]:[x*2.5,2.9,y*2.5],w=v?[x*2.6,2.1,y*3.2]:[x*3.3,.08,y*3.3];n.limb(b,M,_,.2,.15),n.limb(b,_,w,.14,v?.12:.05),n.ball(r,.22,.22,.22,..._),v&&n.limb("#b8bcc2",w,[w[0]+x*.2,w[1]-.4,w[2]+.9],.12,.004)}break}case"vorantes":{let r=d("#6a4a2e"),m=me(h,/greater/)?1.4:1;n.push(0,0,0,0,m),n.t=4,n.loft(r,[[0,.55,0,.3,.3],[0,.75,0,.72,.66],[0,1.45,0,.85,.75],[0,2.15,0,.65,.6],[0,2.45,0,.15,.15]],18,{rough:.04}),n.ball("#1a0604",.62,.38,.2,0,1.15,.66),Ve(n,1.42,.86,.98,.24,8),Ve(n,.88,.86,.86,.22,7,1),Ve(n,1.3,.7,.6,.12,6),n.t=7,n.ball("#e8d8b0",.28,.24,.14,0,1.92,.63),n.t=6,n.ball("#ff4018",.12,.14,.06,0,1.92,.77),n.t=4;for(let b of[-1,1]){n.limb(r,[b*.75,1.4,0],[b*1.35,1,.25],.14,.09),n.limb(r,[b*1.35,1,.25],[b*1.3,.65,.7],.09,.06);for(let u=-1;u<2;u++)n.limb("#2a1a10",[b*1.3,.65,.7],[b*(1.3+u*.12),.45,.9],.045,.004);n.limb(r,[b*.35,.65,0],[b*.55,.3,.3],.18,.12),n.limb(r,[b*.55,.3,.3],[b*.5,.08,.1],.12,.09),n.ball(r,.16,.08,.24,b*.5,.07,.25)}n.pop();break}case"keqemander":{let r=d("#5a6a44"),m=T(r,"#d8c890",.45);Dt(n,{skin:r,cloth:r,kind:"bald",bulk:1.5,h:7,legs:r}),n.t=4,n.push(0,0,0,0,1.2),n.ball(r,.62,.42,.55,0,4.35,.12,2),n.ball(m,.55,.2,.42,0,4.12,.3);for(let b of[-1,1])n.t=6,n.ball("#c060ff",.14,.12,.08,b*.28,4.55,.55),n.t=4;n.limb("#3a100c",[-.45,4.22,.5],[.45,4.22,.5],.05,.05),Ve(n,4.2,.58,.7,.16,8);for(let b=0;b<22;b++){let u=b*2.4;n.ball(T(r,"#000",.2),.1,.09,.08,Math.sin(u)*.6,2.4+b%8*.19,.28+Math.cos(u)*.25)}n.pop();break}case"c_lion":{let r=d("#8a857c");n.mono=r,n.monoT=0,us(n,{c:r,L:5,H:4,r:1,kind:"lion",tail:2.2,legw:.3,hair:T(r,"#000",.2),t:0}),n.mono=null,n.t=6;for(let m of[-1,1])n.ball("#ffb020",.1,.09,.08,m*.22,5,4.15);break}case"selenite":{let r=d("#dce8e4"),m=me(h,/large/)?1.4:1;n.push(0,0,0,0,m),n.t=7,n.cyl(r,1.05,1.05,4.4,0,1.5,0,8),n.cyl(T(r,"#fff",.4),1.05,.25,1.2,0,5.9,0,8),n.cyl(T(r,"#789",.2),.5,1.05,.7,0,.8,0,8);for(let b=0;b<6;b++){let u=b*vi/3+.3,g=b%2,x=g?4.2:2,y=[Math.sin(u)*1.9,g?4.6:1.8,Math.cos(u)*1.9],v=g?[Math.sin(u)*2.5,3.2,Math.cos(u)*2.5+.4]:[Math.sin(u)*2.1,.08,Math.cos(u)*2.1];n.limb(r,[Math.sin(u)*.9,x,Math.cos(u)*.9],y,.46,.34,6),n.limb(T(r,"#aab",.2),y,v,.34,.18,6)}n.pop();break}case"elemental":{let r=me(h,/fire/),m=me(h,/water/),b=r?"#ff7018":m?"#3a8ac0":"#8a7a68",u=r?"#ffd040":m?"#a8e0f0":"#a89a88";n.t=r?6:m?7:0,n.loft(b,[[0,.05,0,1.6,1.6,.2],[0,1.2,.1,.8,.8,.16],[.15,2.8,0,.6,.55,.12],[0,4.6,.1,1.3,.8,.1],[0,5.8,0,.7,.55,.1],[0,6.2,0,.3,.3]],22,{n:7,twist:.5}),n.ball(b,.6,.7,.6,0,6.8,.1,2);for(let g of[-1,1])n.limb(b,[g*1.1,5,0],[g*2.2,4,.4],.42,.3),n.limb(b,[g*2.2,4,.4],[g*2.1,2.9,1.3],.3,.5),n.t=6,n.ball(u,.12,.09,.08,g*.22,6.9,.66),n.t=r?6:m?7:0;for(let g=0;g<(s?5:14);g++){let x=g*2.4,y=1+g%7*.85;n.limb(u,[Math.sin(x)*.7,y,Math.cos(x)*.7],[Math.sin(x+.6)*1.3,y+1.1,Math.cos(x+.6)*1.3],.2,.004)}break}case"plant":{let r=d("#5a7a3a");if(me(h,/fung|mushroom|shriek|mold|myc/)){n.loft("#c8bca0",[[0,0,0,.7,.7,.06],[0,.4,0,.48,.48,.03],[.05,1.6,0,.38,.38],[0,2.7,0,.34,.34]],16);let m=d("#8a4a6a");if(n.loft("#d8ccb0",[[0,2.5,0,.4,.4,0],[0,2.42,0,1.45,1.4,.015]],30,{n:30,open:1}),n.loft(m,[[0,2.42,0,1.5,1.45],[0,2.62,0,1.6,1.55],[0,3.05,0,1.25,1.2],[0,3.38,0,.6,.58],[0,3.46,0,.06,.06]],24,{rough:.05}),!s)for(let b=0;b<9;b++)n.ball(T(m,"#fff",.55),.15,.07,.15,Math.cos(b*2.4)*(.3+b*.11),3.36-b*b*.012,Math.sin(b*2.4)*(.3+b*.11))}else{n.t=5;for(let m=0;m<11;m++){let b=m*.7,u=1+m%3*.5,g=1.5+m%4*.7,x=[Math.cos(b)*u*.55,g*.7,Math.sin(b)*u*.55],y=[Math.cos(b)*u,g,Math.sin(b)*u];n.limb(r,[0,.1,0],x,.16,.11),n.limb(r,x,y,.11,.05);for(let v=0;v<2;v++)n.leaf(T(r,"#fff",.12),1,y[0],y[1]+.1,y[2],1.5,1.5,b+v*1.57,.5,m,0,1,0)}n.t=4,n.ball("#8a2a3a",.5,.42,.5,0,1.2,0),Ve(n,1.4,.4,.5,.22,5,1)}break}case"eye":{let r=d("#8a5a4a");if(n.ball(r,1.7,1.62,1.62,0,0,0,2),!s)for(let m=0;m<16;m++){let b=m*2.4,u=1-m/8,g=Math.sqrt(1-u*u);Math.sin(b)*g>.5||n.ball(T(r,"#000",.2),.22,.22,.22,Math.cos(b)*g*1.6,u*1.5,Math.sin(b)*g*1.5)}n.t=7,n.ball("#e8e0cc",.78,.78,.5,0,.25,1.28,2),n.ball("#2a5a3a",.4,.4,.2,0,.25,1.66),n.ball("#080808",.18,.24,.12,0,.25,1.82),n.t=4;for(let m of[1,-1])n.loft(r,[[-.8,.25+m*.15,1.3,.07,.1],[-.4,.25+m*.68,1.5,.1,.13],[0,.25+m*.84,1.55,.11,.14],[.4,.25+m*.68,1.5,.1,.13],[.8,.25+m*.15,1.3,.07,.1]],8);n.ball("#2a1410",.8,.24,.3,0,-.88,1.22),Ve(n,-.82,1.5,1.2,.26,9),Ve(n,-1.12,1.46,1,.22,7,1);for(let m=0;m<9;m++){let b=m*.698,u=Math.cos(b),g=Math.sin(b)*.8-.1;n.limb(r,[u*.7,1.35,g*.7],[u*1.1,2,g*1.1],.13,.09),n.limb(r,[u*1.1,2,g*1.1],[u*1.35,2.45,g*1.35+.1],.09,.08),n.t=7,n.ball("#e8e0cc",.19,.19,.19,u*1.38,2.58,g*1.38+.12),n.ball("#101010",.09,.09,.06,u*1.38,2.6,g*1.38+.28),n.t=4}break}default:xn.human(n,c)}return n.geo()}var Kl={red:"#a03426",white:"#ece4d2",blue:"#31609a",gold:"#d3a43a",golden:"#d3a43a",purple:"#6a3f86",orange:"#c56d28",yellow:"#d6b23c",black:"#2a252c",green:"#4d7a3e",brown:"#6a4a2e"};function ca(e){let t=1,a=1,s=null;e=e.replace(/@([\d.]+)/,(d,f)=>(s=+f,"")).replace(/\^([\d.]*\d)/,(d,f)=>(a=+f,"")).replace(/\*(\d+)/,(d,f)=>(t=+f,""));let n=e[0]==="#",[i,...l]=(n?e.slice(1):e).split("."),h=new Set(l);return{creature:n,head:i,tags:h,has:(...d)=>d.some(f=>h.has(f)),n:t,scale:a,at:s,colour:l.map(d=>Kl[d]).find(Boolean)}}var ms=e=>["kilt","robe","gown","toga","armor","uniform","nude","rags","cloak","wrap","straps","apron","bust"].find(t=>e.tags.has(t))||"kilt";function gs(e){let t=p=>e.tags.has(p),a={hip:2.8,lean:0,seat:null,lie:!1};a.a={knee:[0,1.5,.34],foot:[-.12,.18,.36]},a.b={knee:[.22,1.52,.34],foot:[.42,.18,.36]},(t("walk")||t("dance")||t("stab")||t("trample"))&&(a.a={knee:[-.3,1.5,.34],foot:[-.8,.22,.36]},a.b={knee:[.6,1.55,.34],foot:[.85,.18,.36]}),t("dance")&&(a.b={knee:[.8,2.5,.5],foot:[.6,1.35,.45]}),t("trample")&&(a.b={knee:[1,2.2,.36],foot:[1.15,.85,.36]}),t("crouch")&&(a.hip=1.75,a.lean=.25,a.a={knee:[.9,1.5,.55],foot:[.15,.18,.55]},a.b={knee:[1,1.5,.55],foot:[.35,.18,.55]}),(t("kneel")||t("bow"))&&(a.hip=1.7,a.a={knee:[.05,.25,.36],foot:[-1.3,.2,.36]},a.b={knee:[1.15,1.6,.36],foot:[1.1,.18,.36]},t("bow")&&(a.lean=.9)),(t("throne")||t("sit"))&&(a.hip=1.95,a.seat="chair",a.a={knee:[1.35,1.95,.36],foot:[1.4,.18,.38]},a.b={knee:[1.35,1.95,.36],foot:[1.4,.18,.38]}),t("sit")&&t("book")&&(a.hip=.55,a.seat="cross",a.a={knee:[.75,.4,1.25],foot:[1.05,.22,-.25]},a.b={knee:[.75,.4,1.25],foot:[.85,.22,-.35]}),t("brood")&&(a.lean=.55);let s=a.hip+1.72,n=(p,o)=>({elbow:[p[0]+a.lean,s+p[1]-(a.lean>.7?.25:0),p[2]],hand:[o[0]+a.lean,s+o[1]-(a.lean>.7?.4:0),o[2]]}),i=n([0,-.95,.9],[.06,-1.85,.92]),l=n([.2,-.95,.86],[1.1,-1.5,.45]),h=n([.85,-.2,.74],[1.75,-.15,.66]),d=n([.15,.5,1.15],[.25,1.55,1]),f=n([.5,-.85,.76],[1.4,-.65,.34]);return a.A=a.seat?l:i,a.B=a.seat?l:i,(t("offer")||t("carry"))&&(a.A=a.B=f),(t("point")||t("wand"))&&(a.A=h),t("arms")&&(a.A=a.B=i),(t("raise")||t("applaud")&&!1)&&(a.A=a.B=d),t("sing")&&(a.A=a.B=n([.45,-.55,1.1],[1.1,.15,1.2])),t("book")&&!t("write")&&(a.seat?a.A=a.B=n([.4,-1.15,.82],[1.05,-1.35,.34]):a.B=n([.35,-.85,.84],[1.05,-.55,.3])),t("write")&&(a.B=n([.35,-1,.84],[1.05,-1.05,.28]),a.A=n([.55,-.8,.84],[1.15,-.55,.12])),e.has("spear","staff","was","glaive","trident")&&!t("stab")&&(a.A=n([.35,-.8,.98],[.75,-.55,1])),t("hammer")&&e.tags.size&&!t("raise")&&!t("point")&&!t("dance")&&!t("throne")&&(a.A=n([.25,-.9,.95],[.85,-.8,.75])),e.has("sword","axe","club","hammer","pick","whip","torch","dagger","mace","lantern")&&t("raise")&&(a.A=n([.3,.55,.95],[.55,1.45,.7]),a.B=i),t("stab")&&(a.A=n([.1,.45,.95],[.75,.95,.55]),a.B=n([.7,-.5,.7],[1.4,-.5,.4])),t("ankh")&&!t("raise")&&!t("offer")&&!a.seat&&(a.B=n([.1,-.95,.95],[.35,-1.7,1])),t("shield")&&(a.B=n([.45,-.85,.9],[.9,-.7,.55])),t("cross")&&(a.A=a.B=n([.25,-.9,.82],[.55,-.45,-.3])),t("applaud")&&(a.A=a.B=n([.45,-.7,.85],[.95,-.35,.07])),t("flail")&&t("wrap")&&(a.A=n([.25,-.95,.8],[.55,-.4,-.25]),a.B=a.A),t("stop")&&(a.A=n([.65,-.55,.8],[1.05,.25,.75])),t("blow")&&(a.A=n([.5,-.7,.8],[1.1,-.35,.4])),t("brood")&&(a.A=a.B=n([.45,-1.35,.42],[.35,-.05,.12])),t("knees")&&(a.A=a.B=n([.3,-.95,.7],[1.15,-1.55,.42])),a.lie=t("fall")||t("dead")||t("fallen"),a.S=s,a}var ve=Math.PI,Ae="#d2a53a",Ft="#e8dfc4",xs={limestone:"#c4b595",granite:"#85817e",basalt:"#47464c",onyx:"#2b2730",marble:"#dad6cc",sandstone:"#bc9a66",bronze:"#8d6a36",brass:"#b08a3c",copper:"#a5623a",gold:"#d2a53a",silver:"#bfc3c8",ivory:"#e4dabc",soapstone:"#77807a",obsidian:"#25222c",ironwood:"#3c2c24",iron:"#5a5c62",painted:"#c9b890",setgold:"#857871",setpaint:"#c9b890",paintedark:"#c9b890",goldmarble:"#dcd4be",marbleebony:"#d6d2c8",marblegold:"#dcd6c4",varuda:"#8a5c38",blackyellow:"#26242a",porphyry:"#7d3b3f",redgranite:"#96635a"},Yl=new Set(["bronze","brass","copper","gold","silver","iron"]);function _i(e,t,a,s="limestone"){let n=ca(t),i=ra(fn(t)%9999),l=xs[s]||xs.limestone,h=T(l,"#000",.2),d=Yl.has(s)?2:s==="obsidian"?7:s==="ironwood"?1:0,f=ms(n),p=f==="bust",o=p?0:1,c=p?Math.min(3.6,Math.max(2.4,5-a)):Math.min(2.2,Math.max(.6,a*.11)),r=Math.max(2,Math.min(a*.44,11));e.t=d;let m=["#labourpillar","#feet","#torso","#gisant","#stump","#face"].includes("#"+n.head)&&n.creature;if(!m){let g=p?Math.max(1.6,a*.55):n.creature&&/kauket|maw|slug|salamander|croc|serpent|dragon|wormidol/.test(n.head)?r*1.3:r;if(e.box(h,g*1.12,c*.22,g*1.12),e.box(l,g*.96,c*.56,g*.96,0,c*.2),e.box(h,g*1.06,c*.24,g*1.06,0,c*.76),a>12)for(let x of[1,-1])for(let y=-2;y<=2;y++)e.box(y%2?Ae:T(l,"#000",.35),g*.09,c*.3,.06,y*g*.16,c*.34,x*g*.485)}let b=s==="painted"||s==="setpaint"||s==="paintedark";b||(e.mono=l,e.monoT=d),e.push(0,m?0:c,0);let u=a-(m?0:c);return n.creature?$l(e,n,u,{c:l,dk:h,finish:d,mt:s,R:i,painted:b}):la(e,n,u,{c:l,dk:h,finish:d,mt:s,R:i,painted:b,g:f}),e.pop(),e.mono=null,o}var se=(e,t,a=2)=>{let s=e.mono,n=e.t;e.mono=null,e.t=a,t(),e.mono=s,e.t=n},Zl={pschent:1.75,nemes:1.15,disc:1.8,feather:2.1,hat:1.55,crown:1.2,ishat:1.45,horns:1.7,helm:1.2,crest:1.45,anktop:1.7};function la(e,t,a,s){let n=gs(t),{c:i,painted:l,g:h}=s,d=C=>t.tags.has(C),f=d("fat")?1.35:["troll"].includes(t.head)?1.4:t.head==="dwarf"?1.25:["woman"].includes(t.head)?.88:1,p=l?s.mt==="setpaint"?"#8a5530":s.mt==="paintedark"?"#2a2428":t.head==="woman"?"#d29a70":t.head==="heqeti"||t.head==="troll"?"#6a7c50":"#a9693f":i,o=l?s.mt==="setpaint"?"#d8b030":t.colour||{robe:"#e8dfc8",gown:"#d9d2c0",toga:"#ece6d8",armor:"#a8813c",kilt:"#e6dcc0",cloak:"#3f5a44"}[h]||"#8a7a58":T(i,"#fff",.07),c=l?"#9c3b26":T(i,"#000",.14),r=l?d("redhair")?"#9a3a1a":"#241a14":T(i,"#000",.22),m=/^(man|woman|king|knight|dwarf|hood|boarhead)$/.test(t.head)||!t.head,b=Math.max(0,...[...t.tags].map(C=>Zl[C]||0)),u=t.has("spear","staff","glaive","trident","was","canopy"),g=n.S+.28+(h==="bust"?0:.97),x=h==="bust"?2.2:n.lie?6:Math.max(g+b*.75,d("raise")?n.S+1.8:0,u?7.2:0,n.seat?4.6:6),y=a/x;if(h==="bust"){e.push(0,0,0,0,y*1.15),e.loft(o,[[0,0,0,.6,.4],[0,.25,0,.74,.42],[0,.6,-.02,.7,.36],[0,.82,-.02,.34,.26],[0,1.1,0,.17,.17]],20),e.push(0,1.05,0,0,1.15),yn(e,t,1,p,r,s),e.pop(),e.pop();return}n.lie?e.push(0,.45*y,-2.8*y,0,y,ve/2*.98):e.push(0,0,-(n.seat==="chair"?.35:0)*y,0,y),d("kneel")&&d("offer");let v=n.hip,M=n.S,_=n.lean,w=C=>_*Math.max(0,Math.min(1,(C-v)/1.72));if(n.seat==="chair"){se(e,()=>{},0);let C=d("throne");if(e.box(s.dk,2.6,v-.3,1.9,0,0,-.25),e.box(i,2.8,.25,2.1,0,v-.45,-.2),e.box(i,2.6,C?3.8:1.3,.4,0,v-.2,-1.1),C){for(let H of[-1.25,1.25])e.box(i,.34,1,1.9,H,v-.2,-.15),e.ball(i,.25,.25,.25,H,v+.9,.75),e.cyl(i,.2,.06,1,H,v+3.55,-1.1,8);se(e,()=>{e.ring(Ae,.55,.07,0,v+4.1,-1.1,0,0,24)})}}n.seat==="cross"&&e.box(s.dk,3.4,.22,2.6,0,-.05,.2);let E=(C,H)=>[C*H[2]*(f>1.2?1.15:1),H[1],H[0]],R=h==="robe"||h==="gown"||h==="toga"||h==="cloak",I=/^(troll|heqeti|croc|lizard|demon|horned|varuda|kaliyani)$/.test(t.head);if(h!=="wrap")for(let[C,H]of[[-1,n.a],[1,n.b]]){let J=[C*.27*f,v,0],G=E(C,H.knee),k=E(C,H.foot),he=h==="uniform"||h==="armor"&&!1?o:p;if(e.limb(he,J,G,.28*f,.175*f,12),e.ball(he,.18*f,.18*f,.19*f,...G),e.limb(he,G,k,.19*f,.11*f,12),e.ball(he,.17*f,.26,.18*f,(G[0]*2+k[0])/3,(G[1]*2+k[1])/3,(G[2]*2+k[2])/3-.06),e.loft(p,[[k[0],k[1]-.08,k[2]-.2,.11*f,.1],[k[0],k[1]-.06,k[2]+.08,.15*f,.12],[k[0],k[1]-.1,k[2]+.38,.17*f,.08],[k[0],k[1]-.12,k[2]+.56,.05,.03]],10,{axis:"z"}),I)for(let le=-1;le<2;le++)e.limb(s.dk,[k[0]+le*.1,.08,k[2]+.45],[k[0]+le*.15,.02,k[2]+.72],.045,.01);h==="armor"&&e.limb(c,[G[0],G[1]-.15,G[2]+.03],[k[0],k[1]+.15,k[2]+.03],.2*f,.13*f,10)}let S=f,z=[[v-.1,.44*S,.32*S],[v+.35,.42*S,.3*S],[v+.75,.48*S,.34*S],[v+1.2,.6*S,.4*S],[v+1.55,.68*S,.38*S],[M+.03,.6*S,.3*S],[M+.18,.3*S,.24*S],[M+.34,.19,.19]].map(([C,H,J])=>[0,C,w(C),H,J]),N=h==="kilt"||h==="straps"||h==="nude"||h==="rags"||h==="apron",D=N?p:o;e.loft(D,z,26,{sq:.9});let L=(C,H)=>w(C)+H;if(N)if(t.head==="woman"||t.head==="kaliyani")for(let C of[-1,1])e.ball(p,.19,.18,.16,C*.24,M-.58,L(M-.58,.3));else for(let C of[-1,1])e.ball(p,.27*S,.15*S,.05*S,C*.25*S,M-.4,L(M-.4,.3*S));let P=(C,H)=>{let J=E(C,H.knee),G=[C*.27*f,v,0];return[G,J.map((k,fe)=>G[fe]+(k-G[fe])*.82)]},F=!n.seat&&!d("kneel")&&!d("bow")&&!d("crouch"),V=(C,H,J)=>e.loft(o,[[0,C,.06,H*S,H*.72*S,J],[0,(C+v)/2,.02,(H*.5+.3)*S,(H*.3+.25)*S,J*.7],[0,v+.2,0,.47*S,.35*S,.01]],28,{n:9,open:1});if(h==="kilt"||h==="rags"||h==="straps"||h==="armor"||h==="apron"){if(F)V(h==="rags"?v-.8:v-1.05,.68,h==="rags"?.14:.07);else for(let[C,H]of[[-1,n.a],[1,n.b]]){let[J,G]=P(C,H);e.limb(o,J,G,.36*S,.25*S,12)}if(e.loft(c,[[0,v-.05,0,.49*S,.37*S],[0,v+.2,w(v+.2),.48*S,.36*S]],24,{open:1}),h==="kilt"&&(e.box(c,.34*S,1,.08,0,v-1,.5*S,F?-.08:-1.2),se(e,()=>e.box(Ae,.2,.2,.06,0,v-.03,.39*S))),h==="armor"){for(let C=0;C<13;C++){let H=C*ve*2/13;e.box(C%2?o:c,.2*S,.8,.05,Math.sin(H)*.6*S,v-.75,Math.cos(H)*.48*S,-.14,H)}for(let C of[-1,1])e.ball(c,.3*S,.2*S,.31*S,C*.7*S,M+.03,_),e.ball(o,.25*S,.18*S,.12*S,C*.25*S,M-.45,L(M-.45,.34*S));se(e,()=>e.ring(Ae,.15,.04,0,M-.5,L(M-.5,.46*S),0,0,16))}if(h==="straps")for(let C of[-1,1])e.limb(s.dk,[C*.55*S,M,L(M,.2)],[-C*.4*S,v+.15,.36*S],.07,.07);h==="apron"&&e.box(c,.85*S,2.3,.09,0,v-1.4,.5*S)}if(R){let C=h==="gown",H=C?.52:h==="toga"?.78:.86;if(F)e.loft(o,[[0,.12,.08,H*S,H*.8*S,C?.03:.09],[0,1,.04,(C?.42:.66)*S,(C?.34:.52)*S,C?.025:.07],[0,v-.6,.02,(C?.5:.55)*S,(C?.38:.42)*S,.03],[0,v+.25,0,.48*S,.36*S,.005]],32,{n:10,open:1});else for(let[J,G]of[[-1,n.a],[1,n.b]]){let[k,fe]=P(J,G),he=E(J,G.knee),le=E(J,G.foot);e.limb(o,k,fe,.4*S,.3*S,14),n.seat!=="cross"?(e.limb(o,fe,[he[0],he[1],he[2]],.3*S,.28*S,12),he[1]>.8&&e.limb(o,he,[le[0],le[1]+.1,le[2]],.3*S,.27*S,12)):e.limb(o,he,[J*.2,.3,le[2]],.28*S,.2*S,10)}!F&&n.seat==="chair"&&e.box(o,1.25*S,v-.2,.22,0,.15,1.45),se(e,()=>e.loft(l?Ae:T(i,"#fff",.12),[[0,v+.08,w(v+.08),.51*S,.39*S],[0,v+.26,w(v+.26),.5*S,.38*S]],22,{open:1}),l?2:s.finish),h==="toga"&&(e.limb(c,[.55*S,M+.02,L(M,.22)],[-.4*S,v+.3,.4*S],.14,.2,10),e.limb(c,[.55*S,M+.02,_-.2],[.6*S,v-1.2,-.3],.16,.24,10)),h==="robe"&&(e.box(c,.26,v+.9*F,.05,0,F?.2:v,L(v,.52*S),F?-.08:0),se(e,()=>e.ring(l?Ae:i,.34,.05,0,M-.25,L(M-.25,.2),1.1,0,24),l?2:s.finish))}if(h==="uniform"&&(e.loft(c,[[0,v,0,.49*S,.37*S],[0,v+.22,0,.48*S,.36*S]],20,{open:1}),e.ring(c,.24,.06,0,M+.3,_,ve/2,0,20)),h==="wrap"){let C=n.seat?null:1;if(C)e.loft(o,[[0,.2,.1,.3,.36],[0,.5,0,.34,.3],[0,1.5,0,.42,.33],[0,v,0,.5,.37]],24);else for(let[H,J]of[[-1,n.a],[1,n.b]]){let[G,k]=P(H,J);e.limb(o,G,k,.38,.3,14),e.limb(o,E(H,J.knee),E(H,J.foot),.3,.2,12)}for(let H=.7;H<M;H+=.42)(C||H>v)&&e.ring(c,H>v?.5:.24+H*.09,.03,0,H,0,ve/2+.12*Math.sin(H*3),0,22)}if(h==="nude"&&d("writhe")&&e.ring(s.dk,.7,.14,0,v,0,1.3,.4,20),(N||h==="gown")&&se(e,()=>{for(let C=0;C<2;C++)e.ring(l?[Ae,"#2a6a86"][C]:T(i,"#000",.15*C),.42+C*.13,.06,0,M+.12-C*.12,L(M,.02),ve/2-.5,0,26)},l?2:s.finish),(h==="cloak"||d("cloak"))&&e.loft(l?t.colour||"#3f6a44":c,[[0,.25,-.55,.9,.16,.16],[0,v-.4,-.45,.72,.13,.1],[0,M-.2,-.34,.74,.13,.04],[0,M+.15,-.12,.5,.2,.01]],22,{n:9}),d("patch")||d("cloak")&&h!=="cloak")for(let C=0;C<3;C++)e.box(s.dk,.22,.22,.05,-.3+C*.3,v-.4+C*.5,.5);let O=[];for(let[C,H]of[[-1,n.A],[1,n.B]]){let J=[C*.72*S,M-.03,_],G=E(C,H.elbow),k=E(C,H.hand),he=h==="robe"||h==="uniform"||h==="cloak"||h==="wrap"?o:p;e.ball(he,.2*S,.19*S,.2*S,...J),e.limb(he,J,G,.2*S,.145*S,12),e.ball(he,.15*S,.15*S,.15*S,...G),e.limb(he,G,k,.15*S,.085*S,12),h==="robe"&&e.limb(o,G,G.map((le,et)=>le+(k[et]-le)*.8),.17*S,.27*S,14),h==="toga"&&C>0&&e.limb(o,J,G,.24,.2,10),e.ball(p,.11*S,.14*S,.12*S,...k);for(let le=0;le<3;le++)e.limb(p,[k[0]-.07+le*.07,k[1]-.02,k[2]+.05],[k[0]-.07+le*.07,k[1]-.2,k[2]+.1],.033,.026);(N||h==="gown")&&se(e,()=>{let le=G.map((et,vn)=>et+(k[vn]-et)*.82);e.limb(l?Ae:T(i,"#000",.14),le,G.map((et,vn)=>et+(k[vn]-et)*.94),.12*S,.115*S,10)},l?2:s.finish),O.push(k)}if(t.head==="kaliyani"||d("fourarm"))for(let C of[-1,1]){let H=[C*.6,M-.6,_],J=[C*1.25,M-1.2,.2],G=[C*1.3,M-.7,.9];e.limb(p,H,J,.17,.12,10),e.limb(p,J,G,.12,.08,10),e.ball(p,.12,.13,.12,...G)}(d("wings")||t.head==="demon")&&vs(e,s.dk,M),Ql(e,t,O,{...s,P:n,S:M,skin:p,cl:o,cl2:c,painted:l}),d("headless")?e.rock(i,.2,.09,.2,0,M+.36,_,3):(e.push(0,M+.25,_+(_>.5?.15:0),0,t.head==="man"||!t.head?1.02:1.14,d("brood")||d("bow")||d("kneel")&&!d("offer")?.25:d("sing")?-.2:0),yn(e,t,1,s.mt==="setpaint"?"#1b191e":p,r,{...s,cl:o,cl2:c}),s.mt==="setpaint"&&se(e,()=>{for(let C of[-1,1])e.ball("#2aa0e8",.085,.06,.05,C*.17,.48,.3)},7),d("jade")&&se(e,()=>{for(let C of[-1,1])e.ball("#35c080",.095,.095,.075,C*.2,.47,.18)},7),e.pop()),e.pop()}function yn(e,t,a,s,n,i){let l=b=>t.tags.has(b),{c:h,painted:d}=i,f=t.head,p=e.mono,o=i.mt==="setgold"||l("ivoryhead");if(o){e.mono=i.mt==="setgold"?Ae:Ft;let b=e.monoT;e.monoT=i.mt==="setgold"?2:0,i.monoWas=b}e.push(0,0,0,0,a);let c=o?i.mt==="setgold"?Ae:Ft:s,r=t.has("nemes","helm","crown","pschent","hat","cap","turban","veil");if(f==="hood"||f==="knight")if(f==="knight"){e.t=2,e.loft(h,[[0,-.05,0,.3,.32],[0,.2,.02,.37,.39],[0,.6,0,.38,.4],[0,.9,-.02,.3,.32],[0,1.05,-.02,.08,.1]],16),e.box(i.dk,.5,.07,.06,0,.52,.38),e.box(i.dk,.06,.42,.06,0,.12,.39);for(let b of[-1,1])e.limb(h,[b*.3,.75,0],[b*.62,1.15,-.1],.09,.015)}else e.loft(i.cl,[[0,-.25,-.02,.62,.42],[0,.1,-.08,.45,.4],[0,.55,-.1,.43,.45],[0,.95,-.12,.34,.4],[0,1.2,-.2,.08,.1]],18),se(e,()=>e.ball("#0e0c0c",.25,.33,.1,0,.45,.27),0);else if(f==="boarhead"){e.loft(c,[[0,.2,-.3,.28,.3],[0,.42,0,.38,.38],[0,.34,.32,.27,.27],[0,.26,.62,.17,.16],[0,.26,.74,.17,.16]],16,{axis:"z"});for(let b of[-1,1])e.loft(c,[[b*.24,.65,-.1,.13,.07],[b*.36,1.02,-.1,.02,.02]],8),se(e,()=>e.limb(Ft,[b*.15,.16,.6],[b*.3,.4,.74],.06,.01),0),e.ball(i.dk,.05,.05,.04,b*.07,.28,.75),e.ball(i.dk,.05,.05,.04,b*.2,.5,.3);for(let b=0;b<6;b++)e.limb(i.dk,[0,.8-b*.03,.1-b*.1],[0,1.02-b*.05,-.02-b*.12],.05,.01)}else if(f==="cat"||f==="catfull"){e.loft(c,[[0,-.1,-.05,.19,.19],[0,.15,0,.24,.24],[0,.45,.02,.36,.3],[0,.7,-.02,.27,.25],[0,.82,-.04,.05,.05]],16),e.ball(c,.17,.12,.16,0,.28,.27);for(let b of[-1,1])e.loft(c,[[b*.2,.68,-.02,.15,.07],[b*.3,1.12,-.02,.01,.01]],8),se(e,()=>e.ball("#d8a83a",.075,.055,.03,b*.13,.47,.28),7),e.ball(i.dk,.022,.05,.02,b*.13,.47,.31);se(e,()=>e.ring(Ae,.06,.014,.36,.36,-.02,0,ve/2),2)}else if(f==="cobra")oe(e,"snake",0,1,c,"#1a1410",n);else if(f==="heqeti")oe(e,"frog",0,1.05,c,i.dk,n);else if(f==="varuda"){oe(e,"falcon",0,1.05,c,i.dk,n);for(let b=0;b<5;b++)e.limb(i.dk,[0,.66,-.05-b*.06],[0,1.05-b*.07,-.25-b*.13],.06,.01)}else if(f==="demon")oe(e,"horned",0,1,c,i.dk,n);else if(f==="kaliyani")e.loft(c,[[0,-.2,0,.18,.18],[0,.15,.03,.2,.2],[0,.45,.08,.46,.26],[0,.7,.06,.52,.24],[0,.92,0,.3,.18],[0,1,-.02,.04,.04]],18),se(e,()=>{for(let b of[-.34,-.15,.15,.34])e.ball("#e0a030",.075,.055,.04,b,.66-Math.abs(b)*.1,.28-Math.abs(b)*.12)},7),e.box(i.dk,.04,.2,.04,0,.3,.27);else if(f==="snakehead")oe(e,"snake",0,1,c);else if(f==="lizard")oe(e,"lizard",0,1,c);else{let b=f==="man"||f==="dwarf"||!f?l("helm")?"soldier":l("hat")&&!d?"priest":l("crown")?"king":l("bald")||r?"bald":"man":f==="woman"?r?"bald":"woman":f==="king"?"king":f;if(oe(e,b,0,1,c,d?"#2a2320":T(h,"#000",.25),n),l("beard")||f==="dwarf"){let u=f==="dwarf";e.loft(n,[[0,u?-.85:-.34,.28,.05,.04],[0,-.1,.24,.2,.12],[0,.16,.15,.28,.2],[0,.3,.06,.3,.24]],14,{fold:.07,n:9})}if(l("moustache"))for(let u of[-1,1])e.limb(n,[u*.02,.28,.38],[u*.3,.12,.28],.07,.015);l("patch")&&e.ball(i.dk,.09,.07,.04,.12,.5,.33),(l("hair")||l("redhair")&&f!=="woman")&&e.loft(n,[[0,-.3,-.22,.3,.1],[0,.2,-.22,.4,.2],[0,.6,-.14,.38,.3]],14,{fold:.08,n:10})}let m=b=>d||o?se(e,()=>b(Ae),2):b(T(h,"#fff",.05));if(l("hat")&&(f!=="man"&&f!==""||d)&&(e.cyl(d?"#e8e0cc":T(h,"#fff",.05),.34,.31,.72,0,.72,-.05,20),m(b=>e.ring(b,.34,.04,0,.76,-.05,ve/2,0,22))),l("pschent")&&(m(()=>{}),e.cyl(d?"#a03426":h,.34,.39,.42,0,.72,-.04,18),e.box(d?"#a03426":h,.34,.8,.12,0,.9,-.36,-.18),e.loft(d?"#ece4d2":T(h,"#fff",.1),[[0,1.05,-.06,.27,.27],[0,1.35,-.08,.26,.26],[0,1.75,-.14,.13,.13],[0,1.95,-.17,.12,.12],[0,2.02,-.18,.02,.02]],16),m(b=>e.limb(b,[0,.8,.34],[0,1.12,.44],.05,.035))),l("nemes")){let b=d?i.mt==="setpaint"?"#5c2a8a":"#d6b23c":T(h,"#fff",.05);e.loft(b,[[0,.55,-.02,.37,.4],[0,.82,-.05,.34,.36],[0,.98,-.06,.14,.16]],18);for(let u of[-1,1])e.loft(b,[[u*.33,.68,-.05,.08,.26],[u*.47,.2,-.08,.1,.24],[u*.42,-.28,.08,.13,.08]],12,{fold:.08,n:6});e.loft(b,[[0,.5,-.34,.3,.1],[0,-.2,-.36,.18,.08]],10),m(u=>e.limb(u,[0,.72,.36],[0,1,.46],.05,.03))}if(l("disc")){let b=f==="ibis"?1.3:1.4;m(u=>{if(e.push(0,b,-.05),e.ball(u,.42,.42,.07),f==="ibis"){let g=[];for(let x=0;x<=10;x++){let y=ve*(1.15+.7*x/10);g.push([Math.cos(y)*.6,Math.sin(y)*.42-.02])}for(let x=0;x<10;x++)e.limb(u,[...g[x],0],[...g[x+1],0],.075-Math.abs(x-5)*.011,.075-Math.abs(x-4)*.011)}e.pop()})}if(l("feather")&&m(b=>{e.loft(b,[[0,.9,-.08,.06,.03],[0,1.4,-.1,.2,.04],[0,2.1,-.14,.26,.045],[0,2.45,-.24,.14,.03],[0,2.52,-.32,.02,.02]],12),e.limb(b,[0,.9,-.04],[0,2.3,-.12],.03,.015)}),l("horns")&&m(b=>{for(let u of[-1,1])e.limb(b,[u*.2,.85,-.04],[u*.55,1.35,-.06],.09,.06),e.limb(b,[u*.55,1.35,-.06],[u*.42,1.95,-.08],.06,.015);e.ball(b,.32,.32,.07,0,1.4,-.07)}),l("crown")&&m(b=>{e.cyl(b,.37,.41,.2,0,.74,-.03,18);for(let u=0;u<8;u++)e.cyl(b,.065,.005,.34,Math.cos(u*.785)*.38,.92,Math.sin(u*.785)*.38-.03,6)}),l("crest")){let b=d?"#9c3026":T(h,"#000",.1);for(let u=0;u<9;u++)e.limb(b,[0,1-Math.abs(u-3)*.035,.28-u*.1],[0,1.4-Math.abs(u-3.5)*.05,.3-u*.12],.06,.04)}if(l("laurel")&&m(b=>{for(let u=0;u<18;u++){let g=u/18*ve*2;Math.sin(g)>.85||e.limb(b,[Math.cos(g)*.36,.76,Math.sin(g)*.37-.03],[Math.cos(g+.3)*.4,.9+.05*(u%2),Math.sin(g+.3)*.4-.03],.045,.01)}}),l("cap")&&e.loft(d?"#3f6a3a":i.cl2||h,[[0,.66,-.02,.38,.4],[0,.9,-.04,.32,.34],[0,1.18,-.14,.08,.1]],16),l("turban")&&(e.loft(i.cl,[[0,.68,-.02,.38,.4],[0,.82,-.04,.48,.48],[0,1.02,-.05,.38,.4],[0,1.12,-.05,.08,.08]],20,{fold:.06,n:7}),m(b=>e.ball(b,.08,.1,.05,0,.86,.42))),l("veil")&&e.loft(T(h,"#fff",.1),[[0,-.4,-.2,.55,.2],[0,.3,-.18,.45,.3],[0,.8,-.06,.4,.42],[0,1.02,-.05,.06,.06]],18,{fold:.04,n:11}),l("anktop")&&m(b=>ys(e,b,0,1.25,-.05,.75)),l("ibishat")&&(e.cyl(i.cl2||h,.3,.34,.26,0,.76,-.05,16),oe(e,"ibis",1,.48,h)),l("scorpion")){let b=d?"#5a3018":i.dk;se(e,()=>{e.ball(b,.2,.09,.26,0,1,-.02);for(let u of[-1,1]){e.limb(b,[u*.1,1,.18],[u*.32,1.02,.4],.05,.05),e.ball(b,.09,.05,.11,u*.32,1.02,.42);for(let g=0;g<3;g++)e.limb(b,[u*.15,1,.06-g*.1],[u*.42,.86,.1-g*.14],.025,.012)}e.limb(b,[0,1.02,-.24],[0,1.3,-.42],.07,.05),e.limb(b,[0,1.3,-.42],[0,1.45,-.2],.05,.012)},0)}e.pop(),e.mono=p,o&&(e.monoT=i.monoWas,i.mt==="setgold"&&se(e,()=>{for(let b of[-1,1])e.ball("#c01828",.075,.06,.05,b*.17*a,.46*a,.27*a)},7))}function ys(e,t,a,s,n,i){e.limb(t,[a,s-.7*i,n],[a,s+.06*i,n],.07*i,.07*i),e.limb(t,[a-.3*i,s,n],[a+.3*i,s,n],.07*i,.07*i),e.push(a,s+.34*i,n,0,1,0,0),e.ring(t,.21*i,.065*i,0,0,0,0,0,18),e.pop()}function vs(e,t,a,s=1){for(let n of[-1,1]){let i=[n*.3,a-.2,-.35],l=[n*1.6*s,a+1.3,-.7];e.limb(t,i,l,.15,.1);for(let h=0;h<7;h++){let d=h/6,f=[i[0]+(l[0]-i[0])*(1-d*.75),i[1]+(l[1]-i[1])*(1-d*.75),-.55],p=[n*(3.4-d*2.6)*s,a+.9-d*2.9,-.95];e.limb(t,f,p,.16,.03),e.limb(t,[f[0],f[1]-.2,f[2]-.03],[p[0]*.82,p[1]-.35,p[2]],.15,.03)}}}function Ql(e,t,a,s){let n=u=>t.tags.has(u),[i,l]=a,{painted:h,c:d}=s,f=h?"#6a4a2a":T(d,"#000",.08),p=h?"#c9a040":T(d,"#fff",.1),o=u=>h?se(e,u,2):u(),c=(u,g,x=.065)=>o(()=>e.cyl(p,x,x*.85,g-.05,u[0],.05,u[2]+.05,10)),r=u=>[...t.tags].filter(g=>g===u).length;if(n("spear")||n("glaive")||n("trident")){let u=n("throne")||n("sit")?5:6.6;c(i,u),o(()=>{if(n("trident"))for(let g of[-.2,0,.2])e.limb(p,[i[0],u-.1,i[2]+.05],[i[0]+g,u+.1,i[2]+.05],.045,.045),e.limb(p,[i[0]+g,u+.1,i[2]+.05],[i[0]+g,u+.6,i[2]+.05],.045,.01);else e.loft(p,[[i[0],u,i[2]+.05,.07,.06],[i[0],u+.25,i[2]+.05,n("glaive")?.28:.17,.035],[i[0],u+.85,i[2]+.05,.004,.004]],8)})}if(n("staff")&&(c(i,6.4),o(()=>e.ring(p,.2,.05,i[0],6.65,i[2]+.05,0,0,18))),n("was")&&(c(i,6),o(()=>{e.limb(p,[i[0],6,i[2]+.05],[i[0]+.28,6.3,i[2]+.25],.07,.07),e.limb(p,[i[0]+.28,6.3,i[2]+.25],[i[0]+.46,6.12,i[2]+.34],.08,.03);for(let u of[-.07,.07])e.limb(p,[i[0]+u*.5,.5,i[2]+.05],[i[0]+u*2.4,.02,i[2]+.05],.035,.025)})),n("ankh")){let u=t.has("spear","staff","was")||n("raise")?l:t.has("book","scroll")?i:l;o(()=>ys(e,p,u[0],u[1]-.05,u[2]+.12,.95))}if(n("book")){let u=n("write")||s.P.seat,g=u?[0,(l[1]+i[1])/2-.12,(l[2]+i[2])/2+.15]:[l[0]-.2,l[1],l[2]+.2],x=s.mt==="onyx"?Ft:h?"#7a3b2e":p,y=h||s.mt==="onyx"?Ft:T(d,"#fff",.18);se(e,()=>{},0);let v=()=>{if(e.push(...g,0,1,u?.25:1.35),u){e.box(x,1.25,.08,.85);for(let M of[-1,1])e.box(y,.57,.09,.76,M*.3,.08,0,0,0,M*.07)}else e.box(x,.7,.2,.9),e.box(y,.66,.13,.86,.04,.035,0);e.pop()};s.mt==="onyx"?se(e,v,0):v()}if(n("write")){let u=()=>{e.limb(Ft,[i[0],i[1]-.15,i[2]+.2],[i[0]-.25,i[1]+.55,i[2]-.05],.035,.025),e.loft(Ft,[[i[0]-.2,i[1]+.4,i[2]-.02,.02,.02],[i[0]-.32,i[1]+.75,i[2]-.08,.12,.02],[i[0]-.38,i[1]+1.05,i[2]-.14,.01,.01]],8)};s.mt==="onyx"?se(e,u,0):u()}if(n("scroll")){let u=t.has("staff","spear")?l:i;e.limb(h?Ft:T(d,"#fff",.18),[u[0]-.4,u[1]+.05,u[2]+.15],[u[0]+.4,u[1]+.1,u[2]+.15],.13,.13,12);for(let g of[-.46,.46])e.ball(f,.09,.11,.11,u[0]+g,u[1]+.07,u[2]+.15)}if(n("flail")){let u=n("wrap")?l:i;o(()=>{e.limb(p,u,[u[0],u[1]+.8,u[2]+.1],.045,.045);for(let g of[-.12,0,.12])e.limb(p,[u[0],u[1]+.8,u[2]+.1],[u[0]+.35+g,u[1]+.25+g,u[2]+.1],.045,.02);n("wrap")&&(e.limb(p,i,[i[0],i[1]+.7,i[2]+.1],.05,.05),e.limb(p,[i[0],i[1]+.7,i[2]+.1],[i[0]-.3,i[1]+.85,i[2]+.1],.05,.05))})}if(n("whip")){let u=[i[0],i[1],i[2]+.1];o(()=>{e.limb(p,[u[0],u[1]-.2,u[2]],u,.06,.06);for(let g=1;g<=10;g++){let x=[i[0]+Math.sin(g*.7)*.5,i[1]+.1-g*.2+Math.sin(g)*.15,i[2]+.2+g*.08];e.limb(p,u,x,.05-g*.003,.047-g*.003),u=x}})}let m=u=>o(()=>{e.push(u[0],u[1],u[2]+.08,0,1,.25),e.loft(p,[[0,.18,0,.1,.025],[0,1.7,0,.085,.022],[0,2.1,0,.004,.004]],8,{sq:1.4}),e.box(p,.55,.09,.13,0,.12,0),e.ball(p,.08,.08,.08,0,-.22,0),e.pop()});if(n("sword")&&m(i),n("dagger")&&o(()=>{e.loft(p,[[i[0],i[1]+.1,i[2]+.1,.09,.025],[i[0],i[1]+.75,i[2]+.2,.004,.004]],8),e.box(p,.32,.07,.1,i[0],i[1]+.06,i[2]+.1)}),n("hammer")){let u=r("hammer")>0&&n("mace"),g=x=>o(()=>{e.limb(f,[x[0],x[1]-.5,x[2]],[x[0],x[1]+1.1,x[2]+.2],.07,.07),e.box(p,.42,.45,.85,x[0],x[1]+.95,x[2]+.2)});g(i),(t.tags.has("twin")||u)&&g(l)}if(n("axe")&&o(()=>{e.limb(f,[i[0],i[1]-1.2,i[2]],[i[0],i[1]+1.5,i[2]+.2],.065,.065),e.push(i[0],i[1]+1.3,i[2]+.18),e.loft(p,[[0,0,-.1,.09,.14],[0,0,.3,.06,.28],[0,0,.6,.012,.5]],12,{axis:"z"}),e.pop()}),n("pick")&&o(()=>{e.limb(f,[i[0],i[1]-.8,i[2]],[i[0],i[1]+1.1,i[2]+.2],.06,.06),e.limb(p,[i[0],i[1]+1.1,i[2]+.2],[i[0],i[1]+.85,i[2]+.9],.09,.02),e.limb(p,[i[0],i[1]+1.1,i[2]+.2],[i[0],i[1]+.9,i[2]-.5],.09,.02)}),n("club")&&e.loft(f,[[i[0],i[1]-.3,i[2],.08,.08],[i[0],i[1]+1.1,i[2]+.2,.18,.18],[i[0],i[1]+1.8,i[2]+.35,.27,.26],[i[0],i[1]+2.05,i[2]+.4,.04,.04]],12,{rough:.1}),n("wand")&&o(()=>{e.limb(p,[i[0],i[1],i[2]-.2],[i[0],i[1]+.1,i[2]+1.1],.05,.035),e.ball(p,.09,.09,.09,i[0],i[1]+.11,i[2]+1.16)}),n("shield")){e.push(l[0]+.25,l[1]-.25,l[2]+.2,.35,.85);let u=h?"#7a4b2a":d;e.loft(u,[[0,0,-.05,1,1.25],[0,0,.04,1.02,1.28],[0,0,.12,.8,1],[0,0,.2,.35,.45],[0,0,.22,.05,.05]],28,{axis:"z"}),o(()=>{e.ball(p,.24,.24,.16,0,0,.2);for(let g=0;g<10;g++)e.ball(p,.05,.05,.04,Math.cos(g*.628)*.78,Math.sin(g*.628)*.98,.11)}),e.pop()}let b=[(l[0]+i[0])/2,(l[1]+i[1])/2,(l[2]+i[2])/2];if(n("bowl")&&e.loft(p,[[b[0],b[1]+.02,b[2]+.1,.14,.14],[b[0],b[1]+.24,b[2]+.1,.44,.44],[b[0],b[1]+.3,b[2]+.1,.46,.46]],18),n("jewels")&&se(e,()=>{for(let u=0;u<7;u++)e.ball(["#c01828","#2a60c0","#1e9050",Ae][u%4],.09,.09,.09,b[0]-.25+u%4*.17,b[1]+.2+(u>3)*.12,b[2]+.1)},7),n("orb")&&se(e,()=>e.ball(h?"#e88030":"#b8d8e8",.26,.26,.26,b[0],b[1]+.28,b[2]+.12),7),n("scales")&&o(()=>{e.limb(p,[l[0],l[1]+.1,l[2]],[i[0],i[1]+.1,i[2]],.045,.045);for(let u of[l,i]){for(let g of[-.2,.2])e.limb(p,[u[0],u[1],u[2]],[u[0]+g,u[1]-.8,u[2]],.016,.016);e.cyl(p,.28,.34,.08,u[0],u[1]-.88,u[2],14)}}),n("compass")&&o(()=>{for(let u of[-.3,.3])e.limb(p,[i[0],i[1]+.5,i[2]+.1],[i[0]+u,i[1]-.45,i[2]+.35],.05,.015);e.ball(p,.09,.09,.09,i[0],i[1]+.52,i[2]+.1)}),n("lyre")&&o(()=>{let[u,g,x]=[l[0]-.2,l[1]+.2,l[2]+.15];for(let y of[-1,1])e.limb(p,[u+y*.2,g-.4,x],[u+y*.5,g+.2,x],.07,.06),e.limb(p,[u+y*.5,g+.2,x],[u+y*.35,g+.8,x],.06,.04);e.box(p,1.05,.1,.1,u,g+.66,x),e.box(p,.6,.3,.2,u,g-.55,x);for(let y=-2;y<=2;y++)e.limb(p,[u+y*.12,g-.3,x],[u+y*.12,g+.68,x],.012,.012)}),n("lantern")&&(o(()=>{e.ring(p,.1,.025,i[0],i[1]-.1,i[2]+.2,0),e.cyl(p,.2,.26,.14,i[0],i[1]-.35,i[2]+.2,8),e.cyl(p,.24,.24,.08,i[0],i[1]-.95,i[2]+.2,8)}),se(e,()=>e.cyl("#ffd070",.18,.18,.52,i[0],i[1]-.87,i[2]+.2,8),6)),n("torch")&&(e.limb(f,i,[i[0],i[1]+.8,i[2]+.2],.07,.09),se(e,()=>e.loft("#ffa030",[[i[0],i[1]+.8,i[2]+.2,.14,.14],[i[0],i[1]+1.05,i[2]+.2,.2,.2],[i[0],i[1]+1.5,i[2]+.24,.01,.01]],10),6)),n("rose")&&se(e,()=>{e.limb("#4a7a30",i,[i[0],i[1]+.7,i[2]+.2],.025,.02);for(let u=0;u<6;u++)e.ball("#a0182c",.11,.09,.11,i[0]+Math.cos(u)*.09,i[1]+.76+u%2*.05,i[2]+.2+Math.sin(u)*.09)},3),n("sack")&&e.rock(h?"#8a6a40":s.cl2,.5,.62,.42,.55,s.S-.1,-.55,4,.08),n("mace")&&o(()=>{e.limb(f,[l[0],l[1]-.4,l[2]],[l[0],l[1]+.9,l[2]+.1],.06,.06),e.ball(p,.24,.26,.24,l[0],l[1]+1.05,l[2]+.1)}),n("disc")&&n("held")&&o(()=>e.ball(p,.5,.5,.06,b[0],b[1]+.3,b[2]+.2)),n("canopy")){for(let u of[-2.4,2.4])for(let g of[-1.7,1.7])e.cyl(p,.14,.12,7.2,u,-.05,g,12);e.box(s.cl2,5.4,.22,3.9,0,7.15,0),e.loft(s.cl,[[0,7.35,0,2.6,1.9],[0,8.1,0,.2,.15]],4,{sq:.4})}}function $l(e,t,a,s){let n=u=>t.tags.has(u),{c:i,dk:l,R:h,painted:d}=s,f=t.head,p=(u,g,x,y,v,M)=>e.ball(i,u,g,x,y,v,M),o=(u,g,x,y,v=10)=>e.limb(i,u,g,x,y,v),c=(u,g,x,y,v)=>se(e,()=>e.ball(u,g,g,g*.7,x,y,v),7),r=(u,g)=>{e.push(0,0,0,0,a/u),g(),e.pop()},m=(u,g,x,y,v,M)=>se(e,()=>{for(let _=0;_<v;_++)e.cyl(b,M?y*.22:0,M?0:y*.22,y,(_/(v-1)-.5)*x,u,g-Math.abs(_/(v-1)-.5)*x*.3,6)},0),b=s.mt==="bronze"||s.mt==="gold"?"#c8ccd4":T(i,"#fff",.35);if(f==="baboon")r(n("smash")||n("raise")?7.2:4.9,()=>{if(n("smash")||n("raise")||n("angry")&&!1){for(let u of[-1,1])o([u*.55,2.3,-.3],[u*1,1.4,.5],.55,.34),o([u*1,1.4,.5],[u*.8,.2,-.2],.3,.18),p(.3,.17,.5,u*.82,.15,.1),o([u*.9,4,.1],[u*1.55,5.1,.35],.42,.27),o([u*1.55,5.1,.35],[u*.85,6.35,.6],.26,.18),p(.34,.34,.34,u*.82,6.5,.65);e.loft(i,[[0,1.8,-.45,.6,.55],[0,2.7,-.15,.66,.6],[0,3.6,.05,1.05,.78],[0,4.3,.05,.95,.66],[0,4.6,.1,.4,.4]],22),oe(e,"baboon",4.35,1.75,i,l,i),o([0,2,-.8],[.2,1,-1.5],.2,.12),o([.2,1,-1.5],[.9,.5,-1.6],.12,.08)}else{e.loft(i,[[0,.1,-.25,.9,1.05],[0,.9,-.3,1.02,1.05],[0,1.8,-.1,.86,.86],[0,2.7,.1,.82,.76],[0,3.1,.15,.45,.45]],24);for(let u of[-1,1])e.loft(i,[[u*.85,.6,-.7,.3,.5],[u*.95,.72,0,.42,.64],[u*.85,.78,.75,.34,.4],[u*.82,.6,1.05,.15,.18]],16,{axis:"z"}),o([u*.82,.65,.85],[u*.82,.2,.95],.27,.2),p(.24,.15,.42,u*.82,.15,1.2),o([u*.66,2.65,.3],[u*.85,1.7,.7],.3,.22),o([u*.85,1.7,.7],[u*.75,1.05,1.15],.22,.17),p(.2,.16,.28,u*.75,1.02,1.2);oe(e,"baboon",2.95,1.7,i,l,i),n("angry")&&m(3.35,1.45,.4,.3,4),o([.3,.3,-1.1],[1.3,.15,.2],.18,.1)}});else if(f==="pukel"||f==="worn"&&!1)r(5,()=>{e.loft(i,[[0,0,0,1.3,1.05],[0,.9,.1,1.55,1.3],[0,1.8,.15,1.45,1.25],[0,2.7,0,1.15,.9],[0,3.1,0,.7,.6]],14,{rough:.05});for(let u of[-1,1])o([u*1.15,2.7,.1],[u*1.55,1.5,.5],.42,.34),o([u*1.55,1.5,.5],[u*.55,1,1.35],.34,.26),p(.34,.26,.34,u*.48,1,1.4),o([u*1,.7,.3],[u*1.25,.5,1.3],.5,.34),p(.4,.22,.55,u*1.2,.2,1.4);e.loft(i,[[0,2.9,.15,.72,.7],[0,3.5,.3,.95,.8],[0,4.2,.2,.85,.75],[0,4.8,.1,.5,.5],[0,5,.05,.1,.1]],14,{rough:.05}),e.box(i,1.7,.32,.5,0,4.05,.85),e.box(l,1.15,.14,.14,0,3.35,1.02),p(.3,.4,.3,0,3.75,1.05);for(let u of[-.4,.4])c(l,.14,u,3.95,.98)});else if(f==="ibis")r(n("wings")?4.6:4.4,()=>{let u=n("sit")||n("fall"),g=u?.9:2.2;e.loft(i,[[0,g,-1.3,.08,.08],[0,g+.05,-.9,.42,.36],[0,g,0,.66,.62],[0,g+.2,.6,.5,.5],[0,g+.4,.85,.2,.2]],18,{axis:"z"});for(let x of[-1,1]){if(u)p(.2,.25,.7,x*.45,.3,.1);else{o([x*.25,g-.3,.05],[x*.28,1,-.2],.13,.09),o([x*.28,1,-.2],[x*.28,.08,.1],.09,.08);for(let y=-1;y<2;y++)o([x*.28,.08,.1],[x*.28+y*.2,.04,.6],.055,.03)}n("wings")||e.loft(i,[[x*.58,g,-1.5,.03,.05],[x*.66,g+.1,-.4,.12,.45],[x*.55,g+.2,.5,.08,.3]],12,{axis:"z"})}o([0,g+.3,.7],[0,g+1.2,1.05],.26,.15),o([0,g+1.2,1.05],[0,g+1.85,.85],.15,.17),p(.26,.25,.3,0,g+1.95,.9),o([0,g+1.95,1.1],[0,g+1.75,1.75],.11,.07),o([0,g+1.75,1.75],[0,g+1.2,2.05],.07,.02);for(let x of[-.2,.2])c(Ae,.06,x,g+2.02,1.05);n("wings")&&vs(e,i,g+.3,.9)});else if(f==="croc"||f==="crochead")r(3,()=>{e.t=s.finish;let u=n("bite");e.loft(i,[[0,.7,-3.2,.06,.08],[.5,.55,-2.4,.25,.22],[0,.75,-1.3,.66,.5],[0,.85,0,.85,.62],[0,.95,.9,.66,.52],[0,1.2,1.5,.5,.42]],18,{axis:"z"});for(let g of[-1,1])for(let x of[-1,.8])o([g*.6,.7,x],[g*1.25,.45,x+.2],.26,.18),o([g*1.25,.45,x+.2],[g*1.2,.08,x+.6],.18,.13);e.loft(i,[[0,1.3,1.4,.55,.3],[0,u?1.8:1.3,2.4,.36,.18],[0,u?2.35:1.2,3.3,.24,.13],[0,u?2.45:1.18,3.5,.1,.08]],14,{axis:"z"}),e.loft(i,[[0,.85,1.4,.5,.22],[0,u?.65:.95,2.4,.32,.13],[0,u?.55:.95,3.35,.18,.08]],12,{axis:"z"}),u&&se(e,()=>{for(let g of[-1,1])for(let x=0;x<7;x++){let y=x/6;e.cyl(b,.005,.06,.24,g*(.4-y*.22),1.5+y*.66,1.8+y*1.55,5),e.cyl(b,.06,.005,.24,g*(.34-y*.18),.82-y*.2,1.8+y*1.5,5)}},0);for(let g of[-.32,.32])p(.2,.2,.22,g,1.66,1.6),c("#d8b030",.11,g,1.72,1.78);for(let g=0;g<12;g++)e.cyl(i,.12,.01,.28,0,1.36-Math.max(0,g-7)*.08,1-g*.28,6)});else if(f==="serpent"||f==="snake"||f==="ouroboros")r(5,()=>{let u=[];if(f==="ouroboros"){for(let g=0;g<=40;g++){let x=-ve/2+g/40*ve*1.93;u.push([Math.cos(x)*2.1,2.5+Math.sin(x)*2.1,0,.14+Math.min(.34,g/40)])}for(let g=0;g<40;g++)o(u[g].slice(0,3),u[g+1].slice(0,3),u[g][3],u[g+1][3]);e.push(.35,.15,0,ve/2),oe(e,"snake",0,1.2,i),e.pop();return}for(let g=0;g<=56;g++){let x=g/56,y=x*18,v=1.6-x*.8;u.push([Math.cos(y)*v,.35+x*1.9,Math.sin(y)*v,.1+Math.min(.34,x*2)])}u.push([.1,2.9,.25,.42],[0,3.7,.15,.4],[0,4.3,0,.36]);for(let g=0;g<u.length-1;g++)o(u[g].slice(0,3),u[g+1].slice(0,3),u[g][3],u[g+1][3],9);oe(e,"snake",4.5,1.2,i)});else if(f==="cobra")r(5,()=>{for(let u=0;u<26;u++){let g=u*.5,x=1.3;o([Math.cos(g)*x,.3+u*.03,Math.sin(g)*x],[Math.cos(g+.5)*x,.33+u*.03,Math.sin(g+.5)*x],.34,.34,8)}e.loft(i,[[0,1,.2,.42,.36],[0,2,.4,.46,.3],[0,2.9,.3,1.15,.24],[0,3.6,.2,.85,.22],[0,4.2,.3,.36,.3]],20),oe(e,"snake",4.05,1.3,i);for(let u=0;u<9;u++)e.box(l,.9-u*.04,.08,.06,0,1.5+u*.22,.7-Math.abs(u-4)*.02)});else if(f==="slug")r(4,()=>{let u=s.mt==="blackyellow";e.loft(i,[[0,.5,-4.6,.15,.15],[0,.9,-3.2,.8,.75],[0,1.4,-1.2,1.45,1.25],[0,1.5,.8,1.55,1.3],[0,1.9,2.3,1.15,1.2],[0,2.4,3.2,.8,.85]],24,{axis:"z",rough:.04});for(let g of[-1,1])o([g*1.3,1.5,-.9],[g*2.1,1.1,-.3],.6,.4),o([g*2.1,1.1,-.3],[g*1.9,.2,.5],.4,.38),p(.5,.2,.6,g*1.9,.15,.7),o([g*.5,3,3],[g*1,3.8,3.4],.2,.09),c("#d8c030",.2,g*1.02,3.85,3.45),o([g*.9,1.6,2.4],[g*1.3,.9,3.3],.3,.2);e.box(l,1.3,.16,.2,0,2.1,3.9),u&&se(e,()=>{for(let g=0;g<34;g++){let x=-3+h()*5.5,y=h()*2.6-1.3,v=x<-1.5?.9:1.45;e.ball("#d8b820",.14+h()*.22,.06,.14+h()*.22,Math.sin(y)*v,1.35+Math.cos(y)*v*.9,x,1,0,0,-y)}},0)});else if(f==="salamander"||f==="lizard"||f==="heqeti"&&!n("spear")&&!n("raise")&&!n("headless")&&s.H)r(3.4,()=>{e.loft(i,[[0,.25,-2.6,.05,.05],[.4,.4,-1.8,.2,.2],[0,.8,-.8,.55,.48],[0,1.1,.3,.7,.6],[0,1.7,1,.5,.48]],18,{axis:"z"});for(let u of[-1,1])o([u*.5,1,-.6],[u*1.3,1.2,-.1],.34,.24),o([u*1.3,1.2,-.1],[u*1.25,.15,.1],.22,.16),o([u*.5,1.2,.7],[u*.95,.7,1.2],.2,.15),o([u*.95,.7,1.2],[u*.8,.08,1.5],.15,.1);oe(e,"frog",2,1.35,i,l)});else if(f==="heqeti")la(e,{...t,creature:!1,head:"heqeti",tags:new Set([...t.tags,"nude"])},a,{...s,g:"nude"});else if(f==="kaliyani")r(8.4,()=>{let u=[[0,.2,-2.2],[0,.5,-1.1],[0,1.4,-.2],[0,2.8,.1],[0,4.2,-.1],[0,5.4,.1],[0,6.6,.25]],g=[.12,.35,.55,.6,.55,.5,.3];for(let x=0;x<6;x++)o(u[x],u[x+1],g[x],g[x+1],14);for(let[x,y,v]of[[1.4,-.2,1.4],[4.4,-.05,1],[5.5,.1,1.1]])for(let M of[-1,1]){let _=x<2,w=[M*v,_?1.5:x-.4,y+.3];o([M*.4,x,y],w,.24,.16),o(w,_?[M*1.1,.1,y+.5]:[M*(v+.2),x+.25,y+1.2],.16,.1),p(.16,.12,.24,_?M*1.1:M*(v+.2),_?.1:x+.25,y+(_?.7:1.3))}yn(e.push(0,6.5,.3,0,1.5),{head:"kaliyani",tags:new Set,has:()=>!1},1,i,l,s),e.pop(),se(e,()=>{for(let x of[-.5,-.22,.22,.5])e.ball("#e8a020",.1,.08,.05,x,7.45-Math.abs(x)*.15,.75-Math.abs(x)*.2)},7)});else if(f==="varuda")r(7.6,()=>{let u=(v,M)=>d?v:i;d&&(e.mono=null);let g=d?"#7a4a28":i,x=d?"#2f5f9a":i,y=d?"#d8b030":l;for(let v of[-1,1]){e.limb(g,[v*.6,2.6,-.2],[v*1.5,2.3,1],.55,.34,12),e.limb(g,[v*1.5,2.3,1],[v*1.05,.9,.1],.32,.2,10),e.limb(g,[v*1.05,.9,.1],[v*1.1,.15,.5],.2,.16,8);for(let M=-1;M<2;M++)e.limb(d?"#c8ccd4":l,[v*1.1,.15,.5],[v*1.1+M*.35,.05,1.25],.11,.02);e.limb(g,[v*.9,4.5,0],[v*1.5,3.3,.6],.3,.2,10),e.limb(g,[v*1.5,3.3,.6],[v*1.2,2.5,1.45],.2,.12,10);for(let M=-1;M<2;M++)e.limb(d?"#c8ccd4":l,[v*1.2,2.5,1.45],[v*1.2+M*.22,2.2,1.9],.07,.01);for(let M=0;M<13;M++){let _=M/12,w=[v*.35,4.3-_*.8,-.55],E=[v*(.5+Math.sin(_*2.7)*4),8-_*6.2,-1.2];e.limb(y,w,E,.26,.04,8)}}e.loft(g,[[0,2.3,-.2,.6,.5],[0,3.3,0,.7,.62],[0,4.3,.05,1.05,.72],[0,4.85,.05,.7,.5],[0,5.2,.15,.25,.25]],20),oe(e,"falcon",5,1.6,x,l,x);for(let v=0;v<5;v++)e.limb(x,[0,6,-.05-v*.1],[0,6.75-v*.13,-.4-v*.25],.1,.015)});else if(f==="nataraja")r(9,()=>{e.push(0,0,0),la(e,ca("horned.nude.dance.raise.wings_no"),7.2*1,{...s,g:"nude"}),e.pop();for(let u of[-1,1])o([u*.7,5.2,0],[u*1.9,4.6,.3],.2,.14),o([u*1.9,4.6,.3],[u*2.6,5.5,.6],.14,.09),p(.16,.2,.16,u*2.65,5.65,.65);se(e,()=>{e.ring(s.mt==="bronze"?"#b07a30":T(i,"#fff",.1),4.2,.16,0,4.4,-.6,0,0,60);for(let u=0;u<34;u++){let g=u/34*ve*2;e.limb("#d8a040",[Math.cos(g)*4.2,4.4+Math.sin(g)*4.2,-.6],[Math.cos(g+.12)*4.85,4.4+Math.sin(g+.12)*4.85,-.6],.17,.01)}},2)});else if(f==="fourarm"||f==="sixarm")r(7.6,()=>{let u=f==="sixarm";la(e,ca(u?"demon.nude.dance.raise":"troll.kilt"),7.4,{...s,g:u?"nude":"kilt"});for(let g of[-1,1])for(let x=0;x<(u?2:1);x++){let y=4.9-x*.9,v=[g*(1.9-x*.2),y-.2-x*.5,.3],M=[g*(2.5-x*.5),y+1.1-x*1.4,.9];o([g*.8,y,0],v,.26,.18),o(v,M,.18,.11),p(.2,.2,.2,...M);for(let _=-1;_<2;_++)o(M,[M[0]+_*.18,M[1]+.25,M[2]+.35],.06,.01)}u||(m(6,.75,.5,.3,5),m(5.65,.72,.4,.26,4,1))});else if(f==="kauket")r(7.4,()=>{let u=n("fallen");u&&e.push(0,.6,-2.6,0,.9,ve/2*.96),e.loft(i,[[0,0,.1,.8,.66,.05],[0,1,0,.5,.44,.02],[0,2.8,0,.6,.46],[0,3.4,0,.42,.34],[0,4.6,0,.72,.46],[0,5.1,0,.4,.3],[0,5.4,0,.22,.22]],24,{n:9});for(let g of[-1,1])p(.24,.22,.2,g*.3,4.45,.36),o([g*.75,4.8,0],[g*1.15,3.8,.3],.22,.16),o([g*1.15,3.8,.3],[g*.5,3.7,1.15],.16,.1),p(.16,.18,.16,g*.48,3.72,1.2);oe(e,"frog",5.25,1.75,i,l),se(e,()=>{for(let g=0;g<3;g++)e.ring(Ae,.5+g*.18,.08,0,5.15-g*.16,.05,ve/2-.45,0,28);e.ring(Ae,.62,.09,0,3.4,0,ve/2,0,28),e.ball(Ae,.5,.5,.1,0,7,-.1);for(let g of[-1,1])e.limb(Ae,[g*.35,6.6,-.1],[g*.9,7.5,-.1],.1,.02);for(let g of[-.48,.48])e.ball("#1e9050",.16,.16,.12,g,6.2,.62)},2),u&&e.pop()});else if(f==="head"||f==="ladyhead"||f==="ardenbust"||f==="olmec")r(4.4,()=>{let u=f==="ladyhead",g=f==="ardenbust";if(e.push(0,0,0,0,1),g&&e.loft(i,[[0,0,0,2.1,1.1],[0,.7,0,2.3,1.2],[0,1.2,0,1.3,.9],[0,1.4,0,.6,.6]],24),e.push(0,g?1.2:.2,0,0,g?3:f==="olmec"?3.9:3.7),oe(e,u||g?"woman":f==="olmec"?"bald":"man",0,1,i,l,i),g){e.loft(i,[[0,.7,-.04,.36,.38],[0,1,-.08,.26,.28],[0,1.45,-.14,.03,.03]],16);for(let x of[-1,1])for(let y=0;y<7;y++)o([x*(.36+.03*Math.sin(y*2)),.6-y*.15,-.04],[x*(.36+.03*Math.sin(y*2+2)),.46-y*.15,-.04],.07,.07)}if(f==="olmec"){e.loft(i,[[0,.5,-.05,.39,.41],[0,.85,-.06,.36,.38],[0,1.02,-.07,.12,.14]],18),e.box(i,.72,.09,.1,0,.7,.32);for(let x of[-1,1])e.cyl(i,.1,.1,.09,x*.37,.34,0,12,0,0,ve/2)}e.pop(),e.pop()});else if(f==="maw")r(4,()=>{e.rock(i,2.4,2.1,1.4,0,1.9,-.5,5,.08),se(e,()=>e.ball("#100606",1.55,1.15,.5,0,1.6,.72),0);for(let u of[-1,1])p(.55,.4,.45,u*.95,3.15,.7),c("#e0b020",.24,u*.95,3.1,1.1),o([u*1.7,3.4,.7],[u*.3,3.7,1],.2,.26);m(2.25,1.2,2.5,.75,9),m(.5,1.2,2.3,.65,8,1)});else if(f==="wormidol")r(7,()=>{let u=[];for(let g=0;g<=20;g++){let x=g/20;u.push([Math.sin(x*9)*(1-x)*1.6,.4+Math.max(0,x-.35)*8,Math.cos(x*9)*(1-x)*1.4])}se(e,()=>{for(let g=0;g<20;g++)e.limb("#e8dfc4",u[g],u[g+1],.35+g*.022,.37+g*.022,14);for(let g=3;g<20;g+=2)e.ring("#c8bc98",.42+g*.022,.05,...u[g],ve/2,0,22);e.push(u[20][0],u[20][1]-.3,u[20][2],0,1.9),oe(e,"man",0,1,"#d2a53a","#8a6a20","#d2a53a"),e.pop();for(let g of[-.22,.22])e.ball("#ffd040",.12,.09,.08,u[20][0]+g,u[20][1]+.6,u[20][2]+.6);for(let g=0;g<7;g++)e.cyl("#b8c0c8",.004,.06,.22,u[20][0]-.24+g*.08,u[20][1]+.1,u[20][2]+.62,5)},0)});else if(f==="heron")r(5,()=>{for(let u of[-1,1]){o([u*.2,2,0],[u*.25,1.1,-.25],.08,.06),o([u*.25,1.1,-.25],[u*.25,.05,.1],.06,.06);for(let g=-1;g<2;g++)o([u*.25,.05,.1],[u*.25+g*.18,.03,.55],.04,.02);e.loft(i,[[u*.42,2.2,-1.2,.02,.04],[u*.46,2.4,-.3,.08,.3],[u*.36,2.6,.4,.05,.2]],12,{axis:"z"})}e.loft(i,[[0,2.2,-1.3,.05,.05],[0,2.3,-.6,.34,.3],[0,2.45,.1,.44,.42],[0,2.7,.55,.2,.22]],16,{axis:"z"}),o([0,2.6,.45],[0,3.6,.15],.17,.11),o([0,3.6,.15],[0,4.6,.55],.11,.1),p(.15,.16,.22,0,4.65,.65),o([0,4.65,.8],[0,4.45,1.75],.08,.01),o([0,4.75,.55],[0,4.6,-.1],.04,.01)});else if(f==="dog"||f==="panther"||f==="antelope"||f==="cat")r(f==="antelope"?5:4,()=>{if((f==="cat"||f==="dog")&&!n("stand")){e.loft(i,[[0,.15,-.45,.62,.7],[0,.8,-.35,.66,.66],[0,1.6,-.05,.42,.42],[0,2.3,.15,.46,.38],[0,2.75,.2,.24,.24]],22);for(let g of[-1,1])o([g*.28,2.1,.35],[g*.26,.15,.7],.18,.12),p(.16,.11,.24,g*.26,.1,.84),p(.28,.45,.62,g*.52,.45,-.2);o([.55,.14,-.7],[.7,.12,.75],.15,.08),f==="cat"?(yn(e.push(0,2.65,.25,0,1.25),{head:"cat",tags:new Set,has:()=>!1},1,i,l,s),e.pop()):(e.push(0,2.6,.25,0,1.25),oe(e,"jackal",0,1,i),e.pop()),n("black")}else{let g=f==="antelope"?1.6:1;for(let x of[-1,1])for(let y of[-1,1])o([x*.45,1.6*g,y*.95],[x*.48,.8*g,y*.95+(y<0?-.3:.05)],f==="antelope"?.15:.26,.11),o([x*.48,.8*g,y*.95+(y<0?-.3:.05)],[x*.48,.1,y*.95+.08],.11,.09),p(.13,.1,.2,x*.48,.08,y*.95+.18);e.loft(i,[[0,1.7*g,-1.35,.2,.22],[0,1.72*g,-.9,.52,.54],[0,1.65*g,0,.46,.48],[0,1.8*g,.9,.55,.62],[0,2.1*g,1.35,.28,.3]],18,{axis:"z"}),o([0,2*g,1.1],[0,2.6*g,1.65],.3,.24),e.push(0,2.5*g,1.65,0,1.05),oe(e,f==="antelope"?"goat":"lion",0,1,i,l,f==="antelope"?i:T(i,"#000",.1)),e.pop(),o([0,1.8*g,-1.3],[.3,1.1,-2],.11,.08),o([.3,1.1,-2],[.2,1.5,-2.6],.08,.04)}});else if(f==="dragon")r(7,()=>{let u=s.mt==="gold";e.loft(i,[[0,.6,-2.8,.1,.1],[.8,.5,-2,.3,.3],[0,1.1,-1.2,.75,.7],[0,1.9,-.1,.95,.95],[0,2.7,.6,.7,.75],[0,3.3,.9,.4,.4]],20,{axis:"z"});for(let g of[-1,1]){o([g*.7,1.5,-.8],[g*1.55,1.3,-.2],.55,.32),o([g*1.55,1.3,-.2],[g*1.3,.15,-.3],.3,.2),o([g*.6,2.3,.7],[g*.95,1.3,1.25],.32,.2),o([g*.95,1.3,1.25],[g*.85,.15,1.5],.2,.15);for(let v of[[g*1.3,-.3],[g*.85,1.5]])for(let M=-1;M<2;M++)o([v[0],.15,v[1]],[v[0]+M*.3,.04,v[1]+.65],.12,.02);let x=[g*2.3,5.6,-.6];o([g*.5,2.9,.2],x,.28,.16);let y=[[g*4.6,5.4,-1],[g*4.3,3.6,-1],[g*3,2.4,-.9],[g*1.3,1.9,-.7]];for(let v of y)o(x,v,.14,.03);for(let v=0;v<3;v++)for(let M=1;M<4;M++)o(x.map((_,w)=>_+(y[v][w]-_)*M/4),x.map((_,w)=>_+(y[v+1][w]-_)*M/4),.06,.06)}o([0,3,.85],[0,4.5,.75],.42,.32),o([0,4.5,.75],[0,5.4,1.35],.32,.3),oe(e,"dragon",5.05,1.6,i,l);for(let g=0;g<9;g++)e.cyl(i,.14,.01,.42,0,3.1-Math.abs(g-2)*.25+(g<3?.5:0),.3-g*.28,6)});else if(f==="face"){let u=a/1.45,g=n("troll")?"troll":n("horned")?"horned":n("arden")?"woman":"bald";if(e.push(0,.3*u,0,0,u),oe(e,g,0,1,i,l,i),(n("beard")||n("dwarf"))&&e.loft(i,[[0,n("dwarf")?-.55:-.32,.2,.06,.05],[0,-.08,.2,.24,.14],[0,.16,.14,.3,.2],[0,.3,.05,.32,.22]],18,{fold:.09,n:11}),n("moustache")||n("dwarf"))for(let x of[-1,1])e.limb(i,[x*.02,.29,.38],[x*.38,.08,.26],.09,.02);if(n("ringlets"))for(let x of[-1,1])for(let y=0;y<7;y++)e.ball(i,.11,.11,.11,x*(.36+.04*(y%2)),.7-y*.14,.05);if(n("warts"))for(let x=0;x<14;x++)e.ball(i,.04,.04,.04,(h()-.5)*.5,.1+h()*.7,.3);!n("troll")&&!n("arden")&&e.loft(l,[[0,.7,-.05,.37,.38],[0,.86,-.06,.33,.34],[0,1,-.07,.1,.12]],18),e.pop()}else if(f==="feet"){let u=Math.min(a,12);for(let g of[-1,1]){let x=u/5;e.loft(i,[[g*1.6*x,.1*x,-1.4*x,.7*x,.55*x],[g*1.6*x,.2*x,0,.95*x,.7*x],[g*1.6*x,.05*x,1.8*x,1.1*x,.42*x],[g*1.6*x,-.05*x,2.6*x,.9*x,.2*x]],18,{axis:"z"});for(let y=0;y<5;y++)e.ball(i,.24*x,.24*x,.42*x,(g*1.6+(y-2)*.42)*x,.2*x,2.75*x);e.loft(i,[[g*1.6*x,.2*x,-.4*x,.85*x,.8*x],[g*1.6*x,1.5*x,-.5*x,.6*x,.65*x],[g*1.6*x,3.2*x,-.5*x,.75*x,.8*x],[g*1.6*x+.2*x*g,(g>0?3.9:5)*x,-.5*x,.8*x,.85*x]],16,{rough:.09})}e.box(l,u*1.3,u*.12,u*1.3,0,-u*.12,.1*u)}else if(f==="torso"){let u=a/7;e.push(0,1.2*u,0,.5,u,0,1.35),e.loft(i,[[0,-2.8,0,1.3,1],[0,-1,0,1.15,.85],[0,1.2,0,1.9,1.2],[0,2.6,0,1.8,.9],[0,3.1,0,.6,.55]],24,{rough:.05});for(let g of[-1,1])e.ball(i,.85,.65,.5,g*.75,1.5,.85);for(let g=0;g<9;g++)e.box(l,.55,1.6,.16,Math.sin(g*.7)*1.35,-3,Math.cos(g*.7)*1,-.1,g*.7);e.pop()}else if(f==="stump"){for(let u=0;u<2;u++){let g=u?.5:-.5,x=a/3;e.loft(i,[[g*x,0,0,.34*x,.42*x],[g*x,.6*x,0,.22*x,.26*x],[g*x,(u?1.8:2.6)*x,.02*x,.3*x,.32*x],[g*1.2*x,(u?2.1:2.9)*x,.05*x,.12*x,.1*x]],12,{rough:.16})}for(let u=0;u<9;u++)e.rock(i,.2+h()*.5,.2+h()*.3,.2+h()*.5,(h()-.5)*3.4,h()*.2,(h()-.2)*3,u+2)}else if(f==="gisant"){e.box(l,4.2,.4,7.6),e.box(i,3.6,1.8,7,0,.4),e.box(l,4,.3,7.4,0,2.2),e.push(0,2.9,-2.9,0,1,ve/2),e.loft(i,[[0,0,0,.5,.38],[0,1,0,.75,.42],[0,2.4,0,.55,.38],[0,4.4,0,.4,.3],[0,5,-.05,.42,.34]],20,{fold:.05,n:10}),oe(e,"man",4.85,1,i,l,i),e.pop();for(let u of[-.12,.12])e.limb(i,[u*4,3.2,-1.4],[u,3.5,-.8],.14,.1);e.box(i,1.4,.3,.9,0,2.45,-3.1)}else if(f==="labourpillar"){let u=a/10;e.cyl(i,2.1*u,2.1*u,.7*u,0,0,0,20),e.cyl(i,1.55*u,1.45*u,8.6*u,0,.7*u,0,28),e.cyl(i,1.6*u,2.2*u,.7*u,0,9.3*u,0,20);for(let g=0;g<4;g++){e.ring(l,1.56*u,.09*u,0,(1.2+g*2)*u,0,ve/2,0,30);for(let x=0;x<6;x++){let y=x*ve/3+g*.5;e.push(Math.sin(y)*1.5*u,(1.35+g*2)*u,Math.cos(y)*1.5*u,y,u*.27,0);let v=e.lo;e.lo=!0,la(e,ca(["woman.armor.helm.spear.stab","troll.kilt.club.raise","woman.armor.raise","man.rags.fall","man.robe.point","woman.armor.helm.hammer.raise"][(x+g)%6]),6,{...s,g:(x+g)%2?"kilt":"armor"}),e.lo=v,e.pop()}}}else la(e,ca("man.kilt"),a,{...s,g:"kilt"})}var ot=Math.PI,ct="#d2a53a",ha="#7a4b26",Na=(e,t,a,s,n,i,l=.08)=>e.loft(t,[[0,n,i-l/2,a*.98,s*.98],[0,n,i+l/2,a,s]],36,{axis:"z"});function eh(e,t,a,s,n,i,l,h,d){if(e.push(a,s,n,i,l),d===1){e.ball(t,.42,.4,.34,0,0,0),e.ball(t,.2,.16,.42,0,-.12,.26);for(let f of[-1,1])e.box(t,.14,.62,.1,f*.24,.28,0,0,0,-f*.18),e.ball("#181210",.06,.05,.04,f*.17,.08,.3)}else if(d===2){e.ball(t,.36,.3,.3,0,0,0),e.loft(t,[[0,-.05,.2,.22,.16],[0,-.12,.85,.08,.06]],10,{axis:"z"});for(let f of[-1,1])e.ball("#e0b040",.07,.07,.05,f*.2,.18,.22)}else{e.ball(t,.34,.46,.24,0,0,0),e.ball(h,.38,.24,.27,0,.28,-.03),e.box(T(t,"#000",.15),.09,.24,.12,0,-.14,.22);for(let f of[-1,1])e.ball("#efe6d2",.09,.055,.04,f*.14,.07,.21),e.ball("#181210",.035,.035,.03,f*.14,.07,.245),e.box(h,.2,.05,.06,f*.14,.14,.21);e.box("#6a2a20",.2,.05,.05,0,-.24,.2)}e.pop()}function Ms(e,t,a){let{R:s,h:n,L:i,W:l,fire:h,lo:d}=a,f=(o,c)=>o+s()*(c-o),p=t.v||"";switch(t.t){case"block":e.box("#000000",.02,.02,.02,0,-3,0);break;case"heap":{e.t=1;for(let o=0;o<26;o++){let c=f(0,6.28),r=f(0,2.6),m=Math.max(.05,(2.6-r)*f(.1,.5));o%4===0?e.box("#6a4a2a",f(1.4,3),.16,f(.2,.6),Math.cos(c)*r,m,Math.sin(c)*r,f(-.5,.5),f(0,3),f(-.5,.5)):o%4===1?(e.t=2,e.ball(["#6a6c70","#8f6a34"][o%2],f(.25,.55),f(.12,.3),f(.25,.5),Math.cos(c)*r,m,Math.sin(c)*r),e.t=1):o%4===2?e.limb("#cfc5aa",[Math.cos(c)*r,m,Math.sin(c)*r],[Math.cos(c)*r+f(-.8,.8),m+f(-.1,.4),Math.sin(c)*r+f(-.8,.8)],.06,.05):(e.t=3,e.box("#5a3a24",f(.6,1.4),.12,f(.4,1),Math.cos(c)*r,m*.6,Math.sin(c)*r,f(-.4,.4),f(0,3)),e.t=1)}e.ring("#4a3424",.9,.1,f(-1,1),.5,f(-1,1),1.2,f(0,3),18);break}case"slumped":{let o=p==="woman"?"#b79a82":"#8a8472",c=p==="woman"?"#c8b8a0":"#5a4030";e.t=3,e.loft(c,[[0,.2,.5,.7,.4],[0,1,.2,.55,.34],[0,1.9,-.1,.66,.32],[0,2.3,-.2,.3,.24]],18),e.push(.1,2.3,-.15,.3,.95,.45,.3),oe(e,p==="woman"?"woman":"man",0,.9,o,"#20160e","#3a2618"),e.pop();for(let r of[-1,1])e.limb(c,[r*.35,.35,.5],[r*.7,.55,2.2],.28,.2,10),e.limb(p==="woman"?o:c,[r*.7,.55,2.2],[r*.6,.2,3.8],.2,.12,10),e.limb(c,[r*.6,1.9,-.1],[r*1,.9,.3],.18,.14,10),e.limb(o,[r*1,.9,.3],[r*.8,.2,1.3],.12,.08,8);e.t=0,e.loft("#4a0e0c",[[.3,.02,.8,1.2,.9],[.3,.06,.8,1,.7],[.3,.07,.8,.05,.05]],16);break}case"sconce":{e.t=2,e.box("#8f6a34",.5,.9,.12,0,-.3,0);for(let o of[-.45,.45])e.limb("#8f6a34",[0,0,0],[o,.35,.55],.08,.06),e.cyl("#8f6a34",.26,.14,.22,o,.45,.55,10),h(e,o,.58,.55,.42,.9);break}case"lilypool":{let o=i||30,c=l||6,r="#c8bfae";e.t=0;for(let m of[-1,1])e.box(r,o+1.6,.55,.8,0,0,m*(c/2+.4)),e.box(r,.8,.55,c,m*(o/2+.4),0,0);e.t=7,e.box("#173a36",o,.18,c),e.t=5;for(let m=0;m<(d?14:46);m++){let b=f(-o/2+.8,o/2-.8),u=f(-c/2+.8,c/2-.8),g=f(.35,.75);if(e.cyl(["#3f6a30","#52803a","#2f5a2c"][m%3],g,g,.05,b,.2,u,12),m%7===0){for(let x=0;x<6;x++)e.limb("#e8d8dc",[b,.22,u],[b+Math.cos(x)*.3,.55,u+Math.sin(x)*.3],.08,.01,5);e.ball("#e8c040",.1,.1,.1,b,.34,u)}}break}case"dais3":{let o=i||24,c=l||16,r=n||8,m="#8a2a22";e.t=0;for(let b=0;b<3;b++){let u=c-b*3.4;e.box(b%2?T(m,"#000",.15):m,o-b*3.4,r/3,u,0,b*r/3,-b*1.7),e.box(ct,o-b*3.4,.16,.12,0,(b+1)*r/3-.2,u/2-b*1.7)}break}case"bigaltar":{let o="#a8231c";e.t=7,e.box(T(o,"#000",.35),6.6,.5,3.6),e.box(o,5.4,3,2.6,0,.5,0),e.box(T(o,"#fff",.05),6,.5,3,0,3.5,0),e.t=6,e.box("#ff3a24",4.2,.04,.1,0,4.02,.9),e.box("#ff3a24",4.2,.04,.1,0,4.02,-.9),e.ball("#7a120e",.42,.06,.42,-2.1,4.02,0),e.ball("#7a120e",1.1,.06,.5,-.6,4.02,0);for(let c of[-1,1])e.ball("#7a120e",1,.05,.18,1.1,4.02,c*.3);e.t=2;for(let c of[-2.4,2.4])for(let r of[-.95,.95])e.ring("#c87040",.24,.07,c,4.1,r);e.limb("#8a8e92",[-.6,4.1,1.1],[.3,4.12,1.15],.1,.02),e.limb("#3a5a30",[-1.1,4.1,1.1],[-.6,4.1,1.1],.1,.1),e.cyl("#4a9a6a",.2,.34,.55,1.7,4,-1.05,12);for(let c of[-2.6,2.6])e.t=0,e.cyl("#141014",.14,.14,.8,c,4,-1.1,8),h(e,c,4.85,-1.1,.16,.5);break}case"eyeoval":{let o=i||10,c=t.H||40,r=n||28;e.t=2;for(let m of[-o*.2,o*.2])e.cyl("#b08a3c",.08,.08,Math.max(.3,c-r-o*.34),m,r+o*.34,0,6);Na(e,ct,o/2,o*.36,r,0,.5),e.t=6;for(let m of[-1,1]){e.push(0,0,m*.3),Na(e,"#f4f1e4",o*.44,o*.24,r,0,.08),Na(e,"#2f7a94",o*.15,o*.15,r,m*.08),Na(e,"#10141a",o*.07,o*.07,r,m*.14),e.t=2;for(let b=0;b<14;b++){let u=b/13,g=(u-.5)*o*.92,x=Math.sin(u*ot);e.limb("#17202c",[g,r+x*o*.28,m*.08],[g+o*.07,r+Math.sin(Math.min(1,u+.077)*ot)*o*.28,m*.08],.16,.16,6),b<13&&e.limb("#17202c",[g,r-x*o*.22,m*.08],[g+o*.07,r-Math.sin(Math.min(1,u+.077)*ot)*o*.22,m*.08],.1,.1,6)}e.limb("#17202c",[-o*.08,r-o*.2,m*.1],[-o*.12,r-o*.32,m*.1],.2,.06),e.limb("#17202c",[o*.1,r-o*.2,m*.1],[o*.34,r-o*.3,m*.1],.18,.05),e.t=6,e.pop()}break}case"plinth":{let o=i||20,c=l||20,r=n||2;e.t=0,e.box("#2a272c",o,r*.5,c),e.box("#3a363c",o-1.6,r*.5,c-1.6,0,r*.5,0),e.box(ct,o-1.6,.14,.08,0,r-.25,c/2-.8);break}case"captive":{let o="#b07a50";e.t=4;for(let r of[-1,1])e.limb(o,[r*.3,1.4,0],[r*.42,.2,.9],.28,.18,10),e.limb(o,[r*.42,.2,.9],[r*.35,.2,-.7],.18,.1,10);e.loft(o,[[0,1.3,0,.42,.3],[0,2.3,.15,.5,.3],[0,2.95,.35,.62,.3],[0,3.15,.4,.22,.2]],18),e.t=3,e.loft("#d8ccae",[[0,.9,.05,.52,.42],[0,1.55,0,.46,.34]],16),e.t=4;for(let r of[-1,1])e.limb(o,[r*.6,2.9,.38],[r*.75,1.9,.55],.15,.11,10),e.limb(o,[r*.75,1.9,.55],[r*.25,1.2,.9],.11,.07,8),e.t=2,e.ring("#5a5c60",.14,.05,r*.3,1.25,.85,0,0,12),e.limb("#5a5c60",[r*.3,1.2,.85],[r*.9,.15,-.6],.05,.05,5),e.t=4;e.push(0,3.2,.5,0,1,.35),e.ball(o,.3,.36,.3,0,.35,0),e.t=2;let c="#8f6a34";if(e.ball(c,.37,.28,.37,0,.55,0),p==="hawk"){e.ball(c,.26,.2,.24,0,.5,.28),e.limb(ct,[0,.52,.42],[0,.3,.62],.1,.01);for(let r of[-1,1])e.ball("#181210",.06,.06,.04,r*.16,.57,.42)}else p==="ibis"?(e.ball("#d8d0bc",.34,.26,.34,0,.58,.04),e.limb("#d8d0bc",[0,.5,.3],[0,.3,.75],.09,.05),e.limb("#d8d0bc",[0,.3,.75],[0,-.05,.92],.05,.015)):(e.ring("#a02c20",.17,.06,0,1.05,0,0,0,14),e.box("#a02c20",.12,.34,.08,0,.66,.02),e.box("#a02c20",.46,.09,.08,0,.76,.04));e.pop();break}case"stall":{let o=["#8a3428","#38586a","#8a6a28"][+p.slice(-1)%3],c=p.startsWith("food");e.t=1,e.box("#6a4a2a",6,.25,2.4,0,2.6,.4);for(let r of[-2.8,2.8])for(let m of[-1,1.4])e.box("#5e4228",.22,m<0?7.4:6.4,.22,r,0,m);e.box("#5a3e24",5.6,2.6,.15,0,0,1.45),e.t=3;for(let r=0;r<6;r++)e.box(r%2?o:"#d8ccae",1.05,.12,3.2,-2.62+r*1.05,6.75,.15,.3);for(let r=0;r<11;r++){let m=-2.6+r*.52,b=f(-.1,.9);c?(e.t=4,r%3===0?e.cyl("#8a5a34",.34,.24,.3,m,2.85,b,10):e.ball(["#c88a3a","#a83a24","#6a8a30","#d8b060"][r%4],.24,.2,.24,m,3.02,b)):(e.t=r%2?2:3,r%3===0?e.cyl("#a5673f",.14,.26,f(.5,.9),m,2.85,b,10):r%3===1?e.box(["#5c3a78","#365a90","#a82a22"][r%3],.45,.3,.8,m,2.85,b,0,f(-.3,.3)):e.ball("#b08a3c",.2,.22,.2,m,3.05,b))}c&&(e.t=2,e.cyl("#34363a",.7,.55,.7,-3.9,1.2,.5,14),e.t=6,h(e,-3.9,.1,.5,.7,1.1)),e.t=1,e.cyl("#6a4a2a",.7,.7,1.8,3.9,0,.4,12);break}case"stonebench":{let o=i||8;e.t=0;for(let c of[-o/2+.7,0,o/2-.7])e.box("#8a8070",.9,1.35,1.3,c,0,0);e.box("#a89c86",o,.42,1.7,0,1.35,0);break}case"wallizard":{let o=["#5f8a3a","#8a9a40","#3f7a68"][+p%3];e.t=4,e.push(0,0,.12,0,1,0,(+p-1)*1.1),e.loft(o,[[0,-.55,0,.06,.05],[0,0,.03,.2,.11],[0,.45,.02,.15,.09],[0,.62,.02,.06,.05]],10),e.ball(o,.14,.2,.09,0,.74,.04),e.limb(o,[0,-.5,0],[.28,-1.15,0],.06,.01,5),e.limb(o,[.28,-1.15,0],[.12,-1.5,0],.025,.006,5);for(let c of[-1,1])for(let r of[-.28,.36])e.limb(o,[c*.14,r,.02],[c*.42,r+.06,0],.045,.03,5),e.limb(o,[c*.42,r+.06,0],[c*.5,r+.26,0],.03,.012,5);e.pop();break}case"padchair":{e.t=1;for(let o of[-1.4,1.4])for(let c of[-1.2,1.2])e.box("#5e4228",.3,2,.3,o,0,c);e.box("#6a4a2a",3.2,.4,2.8,0,1.6,0),e.box("#6a4a2a",3.2,3.6,.3,0,2,-1.3);for(let o of[-1.45,1.45])e.box("#6a4a2a",.3,.3,2.6,o,3.1,0);e.t=3,e.box("#7a2a34",2.7,.55,2.3,0,2,.1),e.box("#7a2a34",2.6,2.4,.4,0,2.7,-1.05);break}case"podium":{e.t=0,e.box("#8a7a64",5,.8,4),e.box("#a89878",3.6,.6,2.8,0,.8,0),e.box("#a89878",2.4,2.4,.5,0,1.4,1),e.t=2,e.box(ct,2.6,.18,.7,0,3.8,1);for(let o of[-2.4,2.4])e.limb("#b08a3c",[o,0,.6],[o,4.4,.6],.18,.18,10),e.limb("#b08a3c",[o,4.4,.6],[o*.85,4.9,1.2],.18,.18,10),e.loft("#c89c44",[[o*.85,4.9,1.2,.18,.18],[o*.7,5,2,.34,.34],[o*.66,5.05,2.5,.75,.75]],16,{axis:"z"});break}case"facepillar":{let o=i||10,c=n||60,r=o/2,m="#8a7a66";e.t=0,e.loft(m,[[0,-1,0,r*1.18,r*1.18],[0,1.2,0,r*.98,r*.98],[0,c*.5,0,r*.9,r*.9],[0,c-1.5,0,r*.98,r*.98],[0,c+.5,0,r*1.25,r*1.25]],30,{rough:.03});let b=["#c49470","#d0a680","#a9764e","#b89068","#7a8a52","#9a8a76","#b8a890"],u=["#a8381c","#b84420","#8a2a14"],g=d?8:16,x=0;for(let y=0;y<g;y++){let v=2.2+y*((Math.min(c,34)-2.2)/g)*(y>g*.7?1.25:1),M=d?7:11;if(v>c-2)break;for(let _=0;_<M;_++){x++;let w=(_+y%2*.5+f(-.2,.2))/M*ot*2,E=x%9===0,R=E?3:f(.75,1.9),I=r*.93+R*.08,S=x%7===3?1:x%11===5?2:0;eh(e,b[x*5%7],Math.sin(w)*I,v+f(-.3,.3),Math.cos(w)*I,w,R,u[x%3],S)}}break}case"crag":{let o=n||8,c="#756c62";e.t=0,e.loft(c,[[0,-.6,0,o*.3,o*.27],[f(-.3,.3),o*.28,f(-.3,.3),o*.2,o*.22],[f(-.6,.6),o*.58,f(-.6,.6),o*.15,o*.13],[f(-.7,.7),o*.84,f(-.5,.5),o*.11,o*.1],[f(-.7,.7),o,f(-.5,.5),.15,.15]],11,{rough:.3});for(let r=0;r<7;r++){let m=f(0,6.28),b=o*f(.22,.36),u=f(.5,1.3);e.rock(T(c,"#000",f(0,.2)),u,u*.8,u,Math.cos(m)*b,u*.4,Math.sin(m)*b,r)}break}case"wainscot":{let o=i||6,c=n||10;e.t=1,e.box(ha,o,c,.25,0,0,0),e.box(T(ha,"#000",.35),o,.7,.42,0,0,.05);for(let r of[3.2,c-.45])e.box(T(ha,"#fff",.12),o,.45,.46,0,r,.05);for(let r of[-o/2+.16,0,o/2-.16])e.box(T(ha,"#000",.2),.32,c-.5,.38,r,0,.04);if(!d)for(let r of[-o/4,o/4])e.box(T(ha,"#fff",.07),o*.32,2,.34,r,.9,.02),e.box(T(ha,"#fff",.07),o*.32,c-5.2,.34,r,4.3,.02);break}case"rib":{let o=i||30,c=t.H||25,r=n||15,m=d?10:24,b="#b4ab9a";e.t=0;let u=g=>[(g-.5)*(o-.6),r+(c-r-.35)*Math.pow(Math.sin(ot*g),.75),0];for(let g=0;g<m;g++)e.limb(b,u(g/m),u((g+1)/m),.42,.42,8);for(let g of[-1,1]){e.box(b,.9,r-9.8,.8,g*(o/2-.45),9.8,0),e.box(T(b,"#fff",.1),1.5,.6,1.3,g*(o/2-.6),r-.5,0);for(let x=0;x<m/2;x++){let y=x/(m/2),v=M=>{let _=u(g<0?M/2:1-M/2);return[_[0],_[1],g*7*M]};e.limb(b,v(y),v((x+1)/(m/2)),.24,.24,6),e.limb(b,[v(y)[0],v(y)[1],-v(y)[2]],[v((x+1)/(m/2))[0],v((x+1)/(m/2))[1],-v((x+1)/(m/2))[2]],.24,.24,6)}}e.ball(T(b,"#fff",.15),.8,.55,.8,0,c-.55,0);break}case"wallhole":{let o=i||3;e.t=6,e.push(0,0,.12),Na(e,"#050404",o/2,o/2,0,0,.1),e.pop(),e.t=0,e.ring("#6a6258",o/2,.28,0,0,.15,0,0,22);break}case"smashed":{let o="#d8d2c4";e.t=0,e.box(o,3.2,.7,3.2),e.box("#77767a",.9,1.3,.8,-.4,.7,0);for(let r=0;r<22;r++){let m=f(.2,.8);e.rock(r%3?"#77767a":o,m,m*.7,m*.8,f(-2.6,2.6),m*.3,f(-.6,3.4),r)}e.ball(o,.55,.5,.55,1.2,.5,2.2),e.t=2;let c=[.2,.9,2.6];e.ball("#b08a3c",.2,.2,.2,...c);for(let r of[-.7,.7])e.limb("#b08a3c",c,[c[0]+r,.15,c[2]+1.2],.09,.03);break}case"carvedcol":{let o=n||20,c="#d6ccb8";e.t=0,e.box("#9a8a78",2.4,.5,2.4),e.loft(c,[[0,.5,0,.85,.85],[0,o*.5,0,.72,.72],[0,o-1,0,.68,.68]],20);for(let r=0;r<7;r++){let m=2+r*(o-4.6)/6;if(e.ring("#a8453a",.82,.1,0,m,0),!d&&r<6)for(let b=0;b<8;b++){let u=b*ot/4+r*.4;e.ball(T(c,"#000",.12),.17,.55,.13,Math.sin(u)*.74,m+1.2,Math.cos(u)*.74,1,0,u)}}e.box(c,2.2,.5,2.2,0,o-.6,0);break}case"toad":{let o=["#5c6a34","#6d6236","#4a5a40"][Math.floor(s()*2.99)];e.t=4,p==="cling"&&e.push(0,0,-.3,0,1,-1.35),e.ball(o,.42,.28,.5,0,.3,0),e.ball(o,.3,.2,.26,0,.42,.42);for(let c of[-1,1])e.ball(o,.11,.11,.11,c*.18,.58,.5),e.ball("#d8a828",.065,.065,.05,c*.19,.59,.59),e.limb(o,[c*.3,.3,-.15],[c*.6,.14,.1],.15,.09,6),e.limb(o,[c*.6,.14,.1],[c*.42,.04,-.3],.09,.04,6),e.limb(o,[c*.24,.3,.28],[c*.34,.03,.46],.09,.05,6);p==="cling"&&e.pop();break}case"lzig":{let o=i||11,c=n||20,r=10,m="#5f6a56";e.t=0;for(let b=0;b<r;b++){let u=o*(1-b/(r+1.5));e.box(T(m,"#000",b%2*.1),u,c/r+.02,u,0,b*c/r,0),e.box(T(m,"#fff",.1),u*.34,.1,.5,0,(b+1)*c/r-.02,u/2-.25)}break}case"obsgate":{let o=i||17,c=n||20,r="#15121c",m="#4c5448",b="#b8782c";e.t=0;for(let _ of[-1,1])e.box(m,1.8,c+1.6,1.8,_*(o/2+.9),0,-.2);e.box(m,o+4.6,2.2,2,0,c+1.4,-.2),e.box(T(m,"#000",.2),o+6,.5,3.4,0,0,.3),e.t=7;for(let _ of[-1,1])e.box(r,o/2-.08,c,.7,_*(o/4+.02),.5,-.35);e.t=2;for(let _ of[-1,1])e.ring("#6a5a30",.24,.07,_*.9,5.2,.08,0);e.t=11;let u=.06,g=(_,w)=>e.limb(b,[_[0],_[1],u],[w[0],w[1],u],.13,.13,6),x=(_,w,E)=>{for(let R=0;R<18;R++)g([_+Math.cos(R*.349)*E,w+Math.sin(R*.349)*E],[_+Math.cos((R+1)*.349)*E,w+Math.sin((R+1)*.349)*E])},y=-o/4,v=9.5;x(y-.8,v+.9,.75),x(y+.8,v+.9,.75),g([y-.8,v+.9],[y+.8,v+.9]),g([y-1.5,v+4],[y,v+1.2]),g([y+1.5,v+4],[y,v+1.2]),y=o/4;let M=[[-.7,0],[-.7,2.8],[-.45,3.55],[0,3.85],[.45,3.55],[.7,2.8],[.7,0]];for(let _=0;_<6;_++)g([y+M[_][0],v+M[_][1]],[y+M[_+1][0],v+M[_+1][1]]);for(let _ of[-1,1])g([y+_*.7,v+1.4],[y+_*1.5,v+2.1]),g([y+_*1.5,v+2.1],[y+_*1.7,v+1.2]);break}case"plank":{let o=i||17,c=l||3;e.t=1;for(let r=0;r<3;r++)e.box(["#6a4c2c","#5c4026","#745634"][r],c/3-.08,.28,o-r%2*.6,(r-1)*c/3,-.12,0);for(let r=-o/2+1;r<o/2;r+=3.2)e.box("#4a3420",c+.3,.12,.4,0,.12,r);e.t=3;for(let r of[-1,1])e.limb("#8a7a58",[r*c/2,.15,-o/2],[r*c/2,-.45,o/2],.05,.05,5);break}case"spanstub":{let o=l||10,c="#8a8478";e.t=0;for(let r=0;r<9;r++){let m=-o/2+.6+r*(o-1.2)/8;e.rock(T(c,"#000",f(0,.25)),f(.6,1.1),f(.8,1.6),f(.5,1.2),m,-1.2-f(0,.5),f(-.2,.5),r)}for(let r=0;r<9;r++){let m=-r*2.2-.5,b=1+r*r*.085;e.box(T(c,"#000",r%2?.28:.18),o*.92,1.4,2.25,0,-b-1.45,m)}for(let r of[-1,1])for(let m=1;m<6;m++)s()>.3&&e.box(c,.7,f(.4,1.6),f(1,2.4),r*(o/2-.4),0,-m*2.6);break}case"waterfall":{let o=i||12,c=n||60,r=d?9:26;e.t=9;for(let m=0;m<r;m++){let b=f(-o/2,o/2),u=f(-.8,.8),g=f(.15,.7),x=f(0,c*.25);e.loft(["#4a7084","#6c94a6","#38586c"][m%3],[[b*1.25,x,u+1.6,g,.12],[b*1.1,c*.5,u+.8,g*.7,.1],[b,c,u,g*.5,.08]],6)}e.t=7;for(let m=0;m<(d?5:16);m++)e.ball("#d8ecf2",f(.4,1.3),f(.3,.7),f(.4,1.1),f(-o/2,o/2),f(0,2),f(0,3));e.t=0,e.box("#5a544c",o+2,1.6,3,0,c,-1);break}case"vines":{let o=n||50,c=["#4a6a34","#5c7a3a","#3a5a30"];e.t=5;for(let r=0;r<(d?6:14);r++){let m=f(-6,6),b=o,u=f(-1.5,1.5);for(let g=0;g<7;g++){let x=m+f(-.8,.8),y=b-o/9*f(.6,1.3),v=u+f(-.5,.5);if(e.limb(c[r%3],[m,b,u],[x,y,v],.14,.09,5),!d)for(let M=0;M<3;M++)e.ball(c[(r+M)%3],f(.25,.6),.08,f(.2,.45),x+f(-.5,.5),y+f(-.6,.9),v+f(-.4,.4),0,0,f(0,3));m=x,b=y,u=v}}break}case"lightshaft":{let o=n||25,c=i||5;e.t=6,e.cyl("#fff8da",c/2-.1,c/2-.1,.06,0,.05,0,30),e.cyl("#fffbe8",c/2,c/2,.1,0,o-.15,0,30);for(let r=0;r<(d?10:26);r++){let m=f(0,6.28),b=Math.sqrt(s())*(c/2-.2);e.cyl("#fff2c0",.018,.018,o-.4,Math.cos(m)*b,.1,Math.sin(m)*b,4)}e.t=2,e.ring("#b08a3c",c/2+.15,.14,0,o-.25,0,Math.PI/2,0,30);for(let r=0;r<(d?8:22);r++){let m=r*2.4;e.ball("#e8f0f4",.22,.22,.12,Math.cos(m)*(c/2),o-.3-r%5*.16,Math.sin(m)*(c/2))}break}case"muck":{let o=i||5;e.t=0,e.ring("#8a7a4a",o/2+.25,.22,0,.1,0,Math.PI/2,0,30);for(let c=0;c<(d?8:24);c++){let r=f(0,6.28),m=f(.3,o/2);e.rock("#4a3a22",f(.2,.5),f(.06,.16),f(.2,.5),Math.cos(r)*m,.08,Math.sin(r)*m,c)}if(!d)for(let c=0;c<40;c++){let r=f(0,6.28),m=f(.3,o/2+.6),b=f(0,6.28);e.limb("#cfc8b4",[Math.cos(r)*m,.2,Math.sin(r)*m],[Math.cos(r)*m+Math.cos(b)*.5,.24,Math.sin(r)*m+Math.sin(b)*.5],.012,.004,3)}break}case"steelbit":{e.t=2;let o="#8a9098";p==="0"?(e.limb(o,[-2,.1,0],[2,.12,.2],.1,.1,8),e.ball(o,.18,.18,.18,2,.12,.2)):p==="1"?e.ring(o,1.1,.12,0,.14,0,Math.PI/2,0,24):(e.limb(o,[-.9,.1,-.3],[.9,.12,.1],.09,.09,8),e.limb(o,[.9,.12,.1],[1.2,.1,1.1],.09,.09,8));break}case"gmush":{let o=n||12,c=["#c87438","#a85a40","#b8964a"][+p%3],r=o*.36;if(e.t=4,e.loft("#d8caa8",[[0,-.4,0,o*.09,o*.09],[.2,o*.35,.1,o*.06,o*.06],[.3,o*.78,0,o*.048,o*.048]],d?10:18,{rough:.06}),e.loft(c,[[.3,o*.74,0,r*.96,r*.96],[.3,o*.8,0,r,r],[.3,o*.92,0,r*.66,r*.66],[.3,o,0,r*.12,r*.12]],d?12:26,{rough:.05}),e.t=6,e.cyl(T(c,"#ffb060",.5),r*.86,r*.86,.05,.3,o*.735,0,d?10:22),!d){e.t=4;for(let m=0;m<12;m++){let b=f(0,6.28),u=f(.2,.85)*r;e.ball("#e8d8b0",o*.025,o*.012,o*.025,.3+Math.cos(b)*u,o*.8+(1-u/r)*o*.2,Math.sin(b)*u)}for(let m=0;m<4;m++){let b=m*1.7,u=o*.14,g=f(.6,1.8);e.cyl("#d8caa8",.12,.18,g,Math.cos(b)*u,0,Math.sin(b)*u,8),e.ball(c,.5,.24,.5,Math.cos(b)*u,g,Math.sin(b)*u)}}break}case"mulch":{let o=i||14;e.t=0;for(let c=0;c<(d?14:44);c++){let r=f(0,6.28),m=Math.sqrt(s())*o/2;e.rock(["#4a3a24","#3a2c1c","#5a4a2c"][c%3],f(.6,1.6),f(.15,.4),f(.6,1.6),Math.cos(r)*m,.05,Math.sin(r)*m,c)}break}case"cliff":{let o=i||14,c=n||100;e.t=6;for(let r=-c/2;r<c/2;r+=d?9:5){let m=["#1c2a38","#2a3a46","#3a4e56","#22323a","#30443c"][Math.floor(s()*5)];for(let b=-o/2;b<o/2;b+=6)e.ball(T(m,"#000",Math.min(.7,Math.abs(r)*1.4/c)),f(3.6,5.2),f(3.2,4.6),f(.8,2.2),b+f(-1,1),r+f(-1,1),f(-1,.6),0,f(-.5,.5),f(0,3),f(-.5,.5))}break}case"glowfungus":{e.t=6;for(let o=0;o<(d?4:9);o++)e.ball(["#6fd890","#8ae8a8","#4ab878"][o%3],f(.25,.8),f(.18,.55),.14,f(-2,2),f(-1.4,1.4),f(0,.15),0);break}case"flyer":{e.t=2;let o=p==="1"?"#5a7a3a":"#b08a3c";e.limb(o,[0,0,-1.3],[0,0,.3],.08,.18,10),e.ball(o,.3,.28,.42,0,0,.5),e.ball(o,.2,.2,.2,0,.05,.98),e.t=6;for(let c of[-1,1])e.ball("#ff5030",.07,.07,.07,c*.14,.12,1.12);e.t=7;for(let c of[-1,1])for(let r of[.3,.75])e.ball("#cfe8e8",1.15,.025,.24,c*1.3,.28,r,1,0,c*(r-.5)*.5);break}case"stump":{let o=n||5,c="#b4a890";e.t=0,e.box(T(c,"#000",.2),6,.6,6),e.loft(c,[[0,.6,0,2.5,2.5],[0,1.2,0,2.2,2.2],[0,o,0,2.1,2.1]],26,{fold:.04,n:16});for(let r=0;r<7;r++){let m=r*.9+f(0,.5),b=f(.3,1.6);e.rock(c,f(.5,1),f(.6,1.8),f(.5,1),Math.cos(m)*b,o,Math.sin(m)*b,r)}for(let r=0;r<6;r++){let m=f(0,6.28),b=f(3.2,4.6);e.rock(c,f(.3,.9),f(.2,.6),f(.3,.9),Math.cos(m)*b,.25,Math.sin(m)*b,r+3)}break}case"fallen":{let o=i||13,c="#a89c86";e.t=0;let r=-o/2,m=0;for(;r<o/2-1;){let b=f(2.6,4.4);e.loft(c,[[r,1.75-f(0,.3),f(-.3,.3),1.9,1.9],[r+b,1.75-f(0,.3),f(-.3,.3),1.85,1.85]],20,{axis:"x",fold:.04,n:16}),r+=b+f(.3,.9),m++}for(let b=0;b<9;b++)e.rock(c,f(.3,1),f(.3,.7),f(.3,1),f(-o/2,o/2),.2,f(-2.8,2.8),b);break}case"arrows":{e.t=1;for(let o=0;o<5;o++){let c=f(-1.6,1.6),r=f(-1.6,1.6),m=f(0,6.28),b=f(.7,1.9),u=Math.cos(m)*b,g=Math.sin(m)*b;e.limb("#8a6a42",[c,.07,r],[c+u,.07,r+g],.035,.035,4),o%2?e.limb("#8a8e92",[c+u,.07,r+g],[c+u*1.18,.07,r+g*1.18],.07,.006,4):e.ball("#d8d0c0",.12,.025,.2,c,.08,r,1,0,-m+1.57)}break}case"scorch":{e.t=0;for(let o=0;o<9;o++)e.cyl(["#14100e","#1e1814","#2a221c"][o%3],f(.5,1.6),f(.5,1.6),.02+o*.002,f(-1.6,1.6),0,f(-1.6,1.6),14);break}case"sconcebare":{e.t=2,e.box("#55575c",.3,.8,.12,0,-.3,0),e.limb("#55575c",[0,0,0],[0,.15,.5],.08,.08,6),e.cyl("#55575c",.2,.11,.45,0,.1,.55,10);break}case"hornbell":{e.t=2,e.loft("#b08a3c",[[0,0,0,.18,.18],[0,0,.5,.34,.34],[0,0,.9,.9,.9]],20,{axis:"z"}),e.ball("#2a1c10",.7,.7,.08,0,0,.9),e.ring("#d2a53a",.92,.1,0,0,.92,0,0,24);break}case"highbridge":{let o=i||60,c=l||8,r="#a89c86";e.t=0,e.box(r,o,1.4,c,0,0,0);for(let m of[-c/2+.3,c/2-.3]){e.box(T(r,"#fff",.08),o,.4,.6,0,4.4,m);for(let b=-o/2+1.5;b<o/2;b+=d?8:4)e.box(r,.5,3,.5,b,1.4,m)}for(let m of[-1,1])for(let b=0;b<6;b++)e.box(T(r,"#000",.15),o*.05,1.2,c*.8,m*(o/2-o*.025-b*o*.045),-1.2*(b+1)*(1-b*.08),0);for(let m of[-1,1])for(let b=-16;b<=16;b+=8)e.cyl(r,.7,.7,9,m*(o/2-.8),1.4,b,10),b<16&&e.box(r,1.6,1.4,8,m*(o/2-.8),10.4,b+4);break}case"highshrine":{let o=i||18,c="#b4a890";e.t=0,e.box(c,o,3,9,0,0,0);for(let r of[-1,1])for(let m=0;m<4;m++)e.box(T(c,"#000",.12*m),2.6-m*.5,1.6,7-m*1.4,r*(o/2-2.2),-1.6*(m+1),-1-m*.7);e.t=2,e.box(ct,o,.3,.2,0,2.6,4.6);break}case"gargoyle":{let o="#77706a";e.t=0,e.box("#1a1612",4,5,.2,0,-.5,-.1),e.box(o,4.8,.8,2.6,0,-1.3,.9),e.ball(o,.7,.95,.7,0,.6,.9),e.ball(o,.45,.45,.45,0,1.75,1.2),e.limb(o,[0,1.85,1.5],[0,1.1,2.6],.14,.03,8);for(let c of[-1,1])e.limb(o,[c*.5,1.1,.6],[c*2,2.4,.4],.16,.05,6),e.ball(o,.9,.65,.07,c*1.35,1.35,.45,1,0,c*.6),e.limb(o,[c*.35,0,1.2],[c*.45,-.6,1.9],.18,.1,6);e.t=6;for(let c of[-.18,.18])e.ball("#d86020",.07,.07,.05,c,1.85,1.62);break}case"setrail":{let o=i||8,c="#9a3a30";e.t=0,e.box(T(c,"#000",.3),.7,.35,o,0,0,0);for(let r=-o/2+.9;r<o/2;r+=1.9){for(let m of[-.22,.22])e.limb(c,[m,.35,r-.4],[m,1.7,r-.35],.13,.15,6),e.limb(c,[m,.35,r+.4],[m,1.7,r+.35],.13,.15,6);e.ball(c,.3,.42,.62,0,1.95,r),e.limb(c,[0,2.1,r+.45],[0,3,r+.7],.2,.15,8),e.ball(c,.2,.22,.26,0,3.1,r+.75),e.limb(c,[0,3.1,r+.9],[0,2.75,r+1.25],.11,.05,6);for(let m of[-.11,.11])e.box(c,.08,.55,.16,m,3.2,r+.65);e.limb(c,[0,2.1,r-.55],[0,3.2,r-.85],.09,.04,5)}e.box(c,.5,.3,o,0,3.7,0);break}case"mpillar":{let o=n||8,c="#e4dfd4";e.t=7,e.box(T(c,"#000",.15),1.8,.5,1.8),e.cyl(c,.55,.66,o-1.3,0,.5,0,18),e.box(c,1.6,.5,1.6,0,o-.8,0),e.t=2,e.cyl(ct,.5,.3,.4,0,o-.3,0,12),h(e,0,o+.15,0,.3,.9);break}case"bigorb":{let o=i||5,c=t.H||80,r=n||40;e.t=2,e.cyl("#8a8e92",.05,.05,Math.max(.5,c-r-o/2),0,r+o/2,0,5),e.cyl("#8a8e92",.35,.5,.4,0,r+o/2-.1,0,12),e.t=6,e.ball(t.co||"#ffe27a",o/2,o/2,o/2,0,r,0),e.t=2,e.ring("#8a8e92",o/2+.05,.07,0,r,0,Math.PI/2,0,30),e.ring("#8a8e92",o/2+.05,.07,0,r,0,0,0,30);break}case"specbox":{let o=i||30,c=n||25,r="#7a7260";e.t=0,e.box(T(r,"#000",.15),o,1.4,o*.34,0,0,o*.17);for(let m=-o/2+1;m<=o/2;m+=3)e.box(r,.45,3.2,.45,m,1.4,o*.34-.4);e.box(T(r,"#fff",.1),o,.5,.9,0,4.6,o*.34-.4);for(let m=0;m<9;m++){let b=m/9*ot,u=(m+1)/9*ot;for(let g=0;g<5;g++){let x=g/5*ot/2,y=(g+1)/5*ot/2,v=(M,_)=>[-Math.cos(M)*Math.cos(_)*o/2,8+Math.sin(_)*(c-9),Math.sin(M)*Math.cos(_)*o*.34];e.limb(T(r,"#000",(m+g)%2*.12),v((b+u)/2,x),v((b+u)/2,y),o*.5*Math.cos(x)*.16,o*.5*Math.cos(y)*.16,5)}}for(let m of[-1,0,1])e.box(r,1,8,1,m*(o/2-.5),0,m?.6:o*.3);break}case"cabdoor":{e.t=1,e.box("#5a3e24",11,7,.3);for(let o of[-2.75,2.75]){e.box("#6e4e2e",5,6.2,.2,o,.4,.2);for(let c of[1,3.3,5.6])e.box("#3c2a18",5,.3,.12,o,c,.34)}e.t=2;for(let o of[-.5,.5])e.ring("#8a8e92",.35,.08,o,3.4,.42,0,0,14);break}case"lordbox":{let o=i||12,c="#6a6252";e.t=0,e.box(c,o,1.2,4,0,0,2);for(let r of[-1,1])e.box(c,1.1,10,1.1,r*(o/2-.55),1.2,3.4),e.box(T(c,"#000",.2),1.4,3,2.4,r*(o/2-1),-3,1.1);e.box(c,o+1,1.4,4.6,0,11.2,2.2);for(let r=-o/2+1.8;r<o/2-1;r+=1.7)e.box(c,.3,2.6,.3,r,1.2,3.7);e.box(ct,o-1.6,.35,.5,0,3.8,3.7),e.box("#0e0a08",o-2.4,9,.15,0,1.2,.05),e.t=3;for(let r of[-1,1])e.box("#7a1a20",2,9,.25,r*(o/2-2.2),1.2,.5);e.t=1,e.box("#4a2c1a",2.6,4.2,.6,0,1.2,.9),e.box("#4a2c1a",2.6,1.6,2,0,1.2,1.8);break}case"boxwindow":{e.t=6,e.box("#c89a58",5,5,.1,0,1,.05),e.t=0;for(let o of[-2.7,2.7])e.box("#6a6252",.6,5.6,.5,o,.7,.2);for(let o of[.5,6])e.box("#6a6252",6,.6,.7,0,o,.3);e.box("#3a342c",.25,5,.2,0,1,.2);break}case"ballista":{e.t=0,e.box("#6a6252",7,1,6,0,-1,-.5),e.box("#4a443a",3,3,2,0,-4,-2.4),e.t=1,e.box("#5e4228",.7,2.6,.7,0,0,-.6),e.push(0,2.8,0,0,1,.42),e.box("#6e4e2e",.9,.5,6,0,-.3,0);for(let o of[-1,1])e.limb("#4a3420",[o*.4,0,2.2],[o*3.4,.1,1],.28,.1,8);e.t=3;for(let o of[-1,1])e.limb("#c8b890",[o*3.4,.1,1],[0,.15,-1.6],.045,.045,4);e.t=2,e.limb("#8a8e92",[0,.35,-1.6],[0,.35,3.6],.1,.1,6),e.limb("#b8bcc2",[0,.35,3.6],[0,.35,4.4],.22,.01,6),e.pop();break}case"counter":{let o=i||10,c="#5c2a1a";e.t=1,e.box(c,o,3.2,1.8),e.t=7,e.box(T(c,"#fff",.12),o+.5,.3,2.3,0,3.2,0),e.t=1;for(let r=-o/2+1;r<o/2;r+=2)e.box(T(c,"#000",.25),1.5,2.2,.1,r,.5,.93);e.t=3,e.box("#d8ccae",1.3,.12,.9,1,3.5,0),e.t=2,e.ball(ct,.22,.18,.22,-2.4,3.65,.2);break}case"pigeonholes":{e.t=1;let o="#6a4a2a";e.box(T(o,"#000",.3),6,4,.2);for(let c=0;c<=5;c++)e.box(o,.16,4,.7,-3+c*1.2,0,.3);for(let c=0;c<=3;c++)e.box(o,6.16,.16,.7,0,c*1.3,.3);e.t=2;for(let c=0;c<15;c++)if(s()>.35){let r=-2.4+c%5*1.2,m=.4+Math.floor(c/5)*1.3;e.limb("#55575c",[r,m+.5,.3],[r,m,.35],.06,.06,5),e.ring("#55575c",.13,.045,r,m+.6,.3,0,0,10),e.box("#55575c",.2,.07,.06,r+.1,m,.35)}break}case"bar":{let o=i||13,c="#6a3e22";e.t=1,e.box(c,o,3.4,2),e.box(T(c,"#fff",.15),o+.5,.3,2.6,0,3.4,0),e.box("#3c2818",o,6,.4,0,0,-4);for(let r of[2.6,4.4])e.box("#5e4228",o,.18,1,0,r,-3.6);e.t=7;for(let r=0;r<(d?10:26);r++)e.cyl(["#4a7a5a","#8a5a2a","#6a2a2a","#a9c8c8"][r%4],.09,.17,f(.6,1),-o/2+.4+r*(o-.8)/26,r%2?4.58:2.78,-3.5,8);e.t=1;for(let r of[-3,.5,3.6])e.cyl("#8a6a42",.22,.2,.45,r,3.7,.2,10);for(let r of[-4.5,-1.5,1.5,4.5])e.cyl("#5e4228",.5,.5,.2,r,2,2.3,12),e.cyl("#4a3420",.12,.2,2,r,0,2.3,8);break}case"stage":{let o=i||14,c=l||8;e.t=1,e.box("#4a2e1a",o,1.1,c);for(let r=-c/2+.5;r<c/2;r+=1)e.box("#6e4e2e",o-.2,.05,.9,0,1.1,r);e.box("#5e4228",1.2,.18,1.2,-o*.25,2.6,0);for(let r of[-.4,.4])e.box("#4a3420",.14,1.5,.9,-o*.25+r,1.1,0);break}case"booth":{e.t=1;let o="#5a3a22";e.box(o,4.6,.25,2.2,0,2.5,0),e.box(T(o,"#000",.3),.5,2.5,.5,0,0,0);for(let c of[-3,3])e.box(o,1.3,.3,4,c*.9,1.4,0),e.box(o,.35,5,4.2,c*1.1,0,0);break}case"bluecrystal":{e.t=2,e.box("#55575c",.6,.6,.2),e.t=6;for(let o=0;o<5;o++){let c=o*1.26;e.loft(["#6a9aff","#90b8ff"][o%2],[[Math.cos(c)*.15,.1,.25,.14,.14],[Math.cos(c)*.35,.5+o%3*.2,.35,.11,.11],[Math.cos(c)*.42,.9+o%3*.25,.4,.01,.01]],6)}break}case"hearth":{let o=i||16,c="#8a8274";e.t=0;for(let r of[-1,1])e.box(c,1.6,6,2.6,r*(o/2-.8),0,0);e.box(T(c,"#fff",.08),o+.8,1.2,3,0,6,0),e.box(T(c,"#000",.1),o*.7,3,1.8,0,7.2,-.4),e.box("#14100c",o-3,6,.2,0,0,-1.1);for(let r=0;r<6;r++)e.limb("#3a2a1c",[-o*.3+r*o*.1,.2,-.4],[-o*.3+r*o*.12,.5,.7],.24,.2,8);for(let r=-o*.32;r<=o*.33;r+=o*.16)h(e,r,.5,0,.5,f(1.2,2.2));e.t=2,e.limb("#44464a",[-o*.4,3.6,.1],[o*.4,3.6,.1],.09,.09,6);for(let r of[-2.5,2])e.ball("#2c2e32",1,.85,1,r,2.1,.1),e.limb("#44464a",[r,3.6,.1],[r,2.9,.1],.05,.05,4);break}case"cooktable":{let o=i||9;e.t=1,e.box("#8a6a42",o,.35,3.2,0,2.6,0);for(let c of[-1,1])for(let r of[-1,1])e.box("#5e4228",.35,2.6,.35,c*(o/2-.4),0,r*1.2);for(let c=0;c<9;c++){let r=-o/2+.8+c*(o-1.6)/8,m=f(-.9,.9);e.t=4,c%3===0?e.ball(["#c88a3a","#a83a24","#6a8a30"][c/3%3],.3,.24,.3,r,3.2,m):c%3===1?(e.t=2,e.cyl("#a5673f",.4,.3,.5,r,2.95,m,12)):(e.t=2,e.box("#b8bcc2",.9,.06,.22,r,2.98,m,0,f(-1,1)),e.t=1,e.box("#5e4228",.4,.1,.14,r-.6,2.98,m))}break}case"potrack":{e.t=2,e.box("#55575c",8,.15,.15,0,2.6,.3);for(let o=0;o<6;o++){let c=-3.4+o*1.35,r=.35+o%3*.16;e.limb("#55575c",[c,2.6,.35],[c,1.9,.35],.04,.04,4),o%2?e.cyl("#a5623a",r,r*.8,r,c,1.2,.4,14):e.cyl("#3a3c40",r*1.3,r*1.3,.14,c,1.3,.35,16,Math.PI/2)}break}case"triplebunk":{e.t=1;let o="#5e4228";for(let c of[-1.6,1.6])for(let r of[-3.2,3.2])e.box(o,.25,7.6,.25,c,0,r);for(let c=0;c<3;c++){let r=.8+c*2.5;e.t=1,e.box(o,3.4,.25,6.6,0,r,0),e.t=3,e.box("#a89c80",3,.4,6.2,0,r+.25,0),e.box(["#5a3a34","#3c4a36","#6a5a3a"][(c+Math.floor(s()*2))%3],3.1,.18,4,0,r+.62,.9),e.box("#c8bca0",2,.3,1,0,r+.65,-2.4)}e.t=1;for(let c of[-1.9,0,1.9])e.box("#4a3420",1.3,.7,1.5,-.7+(c?.2:1),0,c);break}case"kingbed":{e.t=1;let o="#4a2414";e.box(o,8,1.4,9),e.box(o,8.4,6,.5,0,0,-4.5),e.box(o,8.4,2.6,.4,0,0,4.6),e.t=3,e.box("#e0d8c0",7.4,.9,8.4,0,1.4,0),e.box("#6a1c24",7.7,.35,5.6,0,2.2,1.4);for(let c of[-1.8,1.8])e.ball("#efe8d4",1.4,.45,.8,c,2.6,-3.1);e.t=2;for(let c of[-4.1,4.1])e.ball(ct,.35,.35,.35,c,6.2,-4.5);break}case"candelabra":{e.t=2;let o="#b08a3c";e.cyl(o,.2,.7,.35,0,0,0,12),e.cyl(o,.1,.1,4.6,0,.3,0,8);for(let c of[-.75,0,.75])e.limb(o,[0,4,0],[c,c?4.6:5,0],.07,.06,6),e.t=4,e.cyl("#e8dcb8",.09,.08,.6,c,c?4.6:5,0,8),e.t=6,e.ball("#ffd890",.05,.13,.05,c,c?5.35:5.75,0),e.t=2;break}case"armoire":{e.t=1;let o="#4e2e1c";e.box(o,4.6,7.4,2.2),e.box(T(o,"#fff",.1),5,.4,2.5,0,7.4,0);for(let c of[-1.1,1.1])e.box("#2f5a54",1.9,5.8,.1,c,.9,1.13),e.box("#c8a24a",1.3,2,.06,c,4,1.2),e.box("#8a2a22",1.3,2,.06,c,1.5,1.2);e.t=2;for(let c of[-.2,.2])e.ball(ct,.1,.1,.1,c,3.8,1.22);break}case"daybed":{e.t=1,e.box("#5a3a22",6,1.3,2.8),e.box("#5a3a22",.4,3,2.8,-3,0,0),e.t=3,e.box("#2f4a6a",5.6,.5,2.6,.1,1.3,0),e.ball("#8a2a30",.6,.7,1.1,-2.2,2.2,0);break}case"shutter":{e.t=6,e.box("#1c2430",2,4,.08),e.t=0;for(let o of[-1.15,1.15])e.box("#8a8274",.3,4.4,.3,o,-.2,.1);e.t=1;for(let o of[-1,1]){e.push(o*1.9,0,.4,o*.5),e.box("#5e4228",1.3,4,.2);for(let c of[.5,3.3])e.box("#3c2a18",1.3,.25,.1,0,c,.14);e.pop()}break}case"tripod":{e.t=2;for(let o=0;o<3;o++){let c=o*2.094;e.limb("#44464a",[Math.cos(c)*1,0,Math.sin(c)*1],[0,3.8,0],.09,.09,6)}e.cyl("#44464a",.2,.1,1.2,0,3.6,0,8),e.limb("#6a4a2a",[0,4.6,0],[0,5.6,0],.11,.16,8),t.on&&h(e,0,5.7,0,.24,.9);break}case"pedlar":{let o=+p%3,c=o===1,r=["#e8e4da","#6a4a7a","#4a6a4a"][o];e.t=3,e.box(["#7a2e2a","#34586a","#7a6a2a"][o],5,.08,3.2,0,0,1);for(let m=0;m<9;m++){let b=-2.1+m*.52,u=1+f(-.9,.9);m%3===0?(e.t=2,e.cyl("#a5673f",.16,.28,f(.4,.9),b,.08,u,10)):m%3===1?(e.t=7,e.cyl(["#4a9a6a","#8a3a7a"][m%2],.08,.18,.55,b,.08,u,8)):(e.t=4,e.ball(["#c8a878","#8a5a3a"][m%2],.28,.18,.28,b,.2,u))}e.push(0,0,-1.1),Dt(e,{skin:c?"#8a8a4a":"#b08060",cloth:r,legs:"#4a3a2a",robe:o!==0,kind:c?"goblin":"man",hair:o?"#8a8078":"#2a1c10",h:c?3.9:5.7,bulk:1}),e.pop();break}case"mule":{let o="#6a5444";e.t=8,e.ball(o,.85,.95,1.9,0,3,0);for(let c of[-.55,.55])for(let r of[-1.25,1.25])e.limb(o,[c,2.7,r],[c,1.2,r+.1],.28,.17,8),e.limb(o,[c,1.2,r+.1],[c,0,r],.15,.12,8);e.limb(o,[0,3.4,1.5],[0,4.6,2.5],.55,.32,10),e.limb(o,[0,4.7,2.5],[0,4,3.5],.38,.2,10);for(let c of[-.22,.22])e.limb(o,[c,4.9,2.4],[c*2,6,2.2],.14,.03,6);e.limb("#2a1c14",[0,3.3,-1.8],[0,1.6,-2.3],.08,.2,6),e.t=3;for(let c of[-1,1])e.box("#8a7a50",.6,1.4,1.6,c*1.05,2.4,-.1);e.box("#7a2e2a",1.8,.2,1.8,0,3.95,-.1);break}case"tombdoor":{let o=1+ +p%3*.18,c="#9a9078";e.push(0,0,0,0,o),e.t=0;for(let r of[-2.6,2.6])e.box(c,1.1,8,1,r,0,.3),e.box(T(c,"#fff",.1),1.5,.5,1.4,r,8,.3);e.box(c,7.2,1.2,1.4,0,8.5,.3),e.box(T(c,"#000",.15),6,.5,1.2,0,9.7,.3),e.box("#06080a",4.2,8,.3,0,0,.1),+p%3===1&&e.box(T(c,"#000",.3),2.6,7.4,.35,-.8,0,.25,0,0,.05),e.box(c,7.6,.7,2.4,0,-.7,.9),e.pop();break}case"eel":{let o="#4a5a32",c=[[0,-5,-9],[1.5,-2,-5],[0,1.5,-2],[-.5,4,0],[0,4.6,2.6]];e.t=7;for(let r=0;r<4;r++)e.limb(o,c[r],c[r+1],1.7-r*.1,1.6-r*.12,18),e.ball(o,1.6-r*.11,1.6-r*.11,1.6-r*.11,...c[r+1]);e.loft(o,[[0,4.9,2.6,1.2,.8],[0,4.9,4.4,.95,.6],[0,4.8,5.8,.3,.2]],18,{axis:"z"}),e.loft(T(o,"#d8c888",.4),[[0,3.8,2.6,1,.5],[0,3.2,4.2,.75,.3],[0,2.9,5.3,.2,.12]],16,{axis:"z"}),e.ball("#2a0c0a",.7,.45,1.2,0,4.1,3.4),e.t=6;for(let r of[-1,1])e.ball("#e8c030",.24,.24,.18,r*.8,5.35,3.9);e.t=0;for(let r of[-1,1])for(let m=0;m<5;m++)e.limb("#e8e0c8",[r*(.75-m*.1),4.4,3.2+m*.45],[r*(.68-m*.1),3.9,3.3+m*.45],.09,.01,5),e.limb("#e8e0c8",[r*(.6-m*.08),3.6,3+m*.45],[r*(.55-m*.08),4.05,3.1+m*.45],.08,.01,5);break}case"stonepier":{let o=n||50,c="#8a8272";e.t=0,e.loft(c,[[0,-.5,0,2.9,2.9],[0,2,0,2.3,2.3],[0,o*.5,0,1.9,1.9],[0,o-2,0,2.2,2.2],[0,o,0,3,3]],d?10:20,{rough:.1}),e.t=1,e.ring("#5e4228",2.3,.2,0,3.6,0,Math.PI/2,0,24),e.t=5;for(let r=0;r<(d?8:18);r++){let m=f(0,6.28),b=f(4,o*.7);e.ball(["#4a6a34","#5c7a3a"][r%2],f(.3,.8),f(.4,1.2),.25,Math.cos(m)*2.15,b,Math.sin(m)*2.15,0,0,-m+1.57)}break}case"creeper":{let o=n||30;e.t=5;for(let c=0;c<(d?5:11);c++){let r=f(-4,4),m=0,b=f(0,.25);for(let u=0;u<6;u++){let g=r+f(-1,1),x=m+o/6*f(.6,1.2);if(e.limb("#3a5228",[r,m,b],[g,x,b],.12,.08,4),!d)for(let y=0;y<2;y++)e.ball(["#4a6a34","#5c7a3a","#38562c"][(u+y)%3],f(.35,.8),f(.3,.55),.1,g+f(-.7,.7),x+f(-1,1),b+.1,0);r=g,m=x}}break}case"ropefence":{let o=i||20;e.t=1;for(let c=-o/2;c<=o/2;c+=4)e.box("#5e4228",.3,3.4,.3,c,0,0);e.t=3;for(let c of[2,3.2])for(let r=-o/2;r<o/2-3;r+=4)e.limb("#a89468",[r,c,0],[r+2,c-.4,0],.07,.07,5),e.limb("#a89468",[r+2,c-.4,0],[r+4,c,0],.07,.07,5);break}case"zforge":{let o=i||12,c="#8a3830";e.t=7,e.box(T(c,"#000",.2),o+1,.5,7.4),e.box(c,o,3,6.4,0,.5,0),e.t=2,e.box("#55575c",o-3,.18,4.4,0,3.5,0),e.t=6,e.box("#ff8a20",o-3.6,.1,3.8,0,3.66,0);for(let r=0;r<(d?16:46);r++)e.rock(["#ff5a10","#ff9a30","#c82a08","#ffc050"][r%4],f(.25,.6),f(.2,.45),f(.25,.55),f(-o/2+2,o/2-2),3.85,f(-1.7,1.7),r);for(let r of[-2.4,0,2.6])h(e,r,4,f(-.6,.6),.3,f(.6,1.2));e.t=7,e.ball(T(c,"#fff",.12),1.35,1.25,.35,0,1.9,3.25),e.ball("#8a8e92",1.5,.6,.45,0,3,3.2);for(let r of[-.45,.45])e.ball("#1a0c0a",.2,.14,.1,r,2.35,3.58);e.ball(c,.24,.34,.28,0,2,3.6),e.t=6,e.ball("#ff7a20",.26,.26,.1,0,1.25,3.56),e.t=3,e.loft(T(c,"#000",.15),[[0,.5,3.3,.2,.15],[0,1,3.4,1.2,.25],[0,1.6,3.35,.7,.2]],16,{fold:.1,n:9}),e.t=0;for(let r=-o/2+.8;r<o/2;r+=1.1)Math.abs(r)>1.8&&e.box("#e8c890",.12,.7,.06,r,1.6,3.22,0,0,r*3%1*.6);break}case"xbasin":{let o="#8a3830";for(let c of[.785,-.785]){e.push(0,0,0,c),e.t=7,e.box(o,9,3,2.4),e.box("#1c2a20",8.4,.06,1.7,0,2.98,0),e.t=0;for(let r=-3.8;r<4;r+=.9)e.box("#e8c890",.1,.8,.05,r,1.4,1.22,0,0,r*7%1*.5);e.pop()}break}case"bellows":{e.t=1,e.box("#5e4228",1.2,2.4,2),e.push(0,2.8,0,0,1,0);for(let o of[0,1])e.loft("#6e4e2e",[[0,o,-2.4,1.6,.14],[0,o*.35,1.2,.5,.14]],12,{axis:"z"});e.t=4,e.loft("#4a3020",[[0,.45,-2.2,1.45,.55],[0,.2,1,.4,.2]],14,{axis:"z",fold:.09,n:7}),e.t=2,e.limb("#55575c",[0,.15,1.2],[0,-.3,2.6],.22,.1,8),e.pop();break}case"lavabin":{e.t=2;for(let[o,c,r,m]of[[0,1.6,4,.25],[0,-1.6,4,.25],[2,0,.25,3.4],[-2,0,.25,3.4]])e.box("#44464a",r,2.2,m,o,0,c);e.t=0;for(let o=0;o<34;o++)e.rock(["#3a2a26","#241a18","#5a342a"][o%3],f(.3,.65),f(.25,.5),f(.3,.65),f(-1.6,1.6),1+f(0,1.4),f(-1.2,1.2),o);break}case"altarbasin":{let o=i||8;e.t=2;let c="#a5623a";e.ring(c,o/2,.35,0,.25,0,Math.PI/2,0,34),e.cyl(T(c,"#000",.25),o/2,o/2,.12,0,0,0,34),e.t=7,e.cyl("#4a0c0a",o*.32,o*.32,.04,0,.14,0,24),e.cyl("#060202",.28,.28,.06,0,.16,0,14),e.t=2;for(let r=0;r<4;r++){let m=r*ot/2+ot/4,b=Math.cos(m)*(o/2+.4),u=Math.sin(m)*(o/2+.4),g=-Math.cos(m),x=-Math.sin(m);e.limb(c,[b,0,u],[b,4.4,u],.17,.15,8),e.limb(c,[b,4.4,u],[b+g*.4,5,u+x*.4],.15,.13,8),e.limb(c,[b+g*.4,5,u+x*.4],[b+g*.95,4.6,u+x*.95],.13,.11,8),e.limb("#6a3a24",[b+g*.9,4.6,u+x*.9],[b+g*.7,3.2,u+x*.7],.05,.05,5),e.ring("#8a5030",.3,.07,b+g*.7,2.9,u+x*.7,0,m,12)}break}case"relics":{let o=i||9,c="#6a7260";e.t=0,e.box(T(c,"#000",.2),o-1.4,4.4,2.2),e.box(c,o,.6,3.4,0,4.4,0),e.t=0;for(let r=0;r<3;r++)e.limb("#e8dcc0",[-3.6+r*.6,5.05,-.6],[-3.3+r*.6,5.15,.6],.18,.01,7);e.t=2,e.cyl("#a5623a",.55,.35,.45,-1.3,5,0,16),e.t=6;for(let r=0;r<7;r++)e.ball("#f4f4ff",.1,.14,.1,-1.3+Math.cos(r)*.28,5.45,Math.sin(r)*.28);e.t=1,e.limb("#141014",[-.4,5.15,1.2],[4.2,5.15,1.2],.09,.09,8),e.t=2,e.limb("#44464a",[4.2,5.15,1.2],[5,5.15,1.2],.2,.01,6);for(let[r,m]of[[.2,ct],[.8,"#dfe4ea"]])e.limb(m,[r,5.08,-.9],[r,5.08,.5],.09,.09,8);e.t=7,e.box("#7a4aa8",2,.5,1.8,2.6,5,-.3);for(let r=0;r<7;r++)e.loft("#9a6ac8",[[1.9+r%4*.45,5.5,-.9+r%3*.5,.22,.22],[1.9+r%4*.45,6.1+r%3*.35,-.9+r%3*.5,.02,.02]],6);break}case"bloodpillar":{let o="#5f6a56";e.t=0,e.cyl(T(o,"#000",.2),1.4,1.4,.4,0,0,0,8),e.cyl(o,.8,1,4.2,0,.4,0,8),e.cyl(o,1.2,.8,.4,0,4.6,0,8),e.t=2,e.loft("#a5623a",[[0,5,0,.5,.5],[0,5.3,0,1,1],[0,5.55,0,1.15,1.15]],22,{open:1}),e.t=7,e.cyl("#5a0e0a",.95,.95,.04,0,5.4,0,20),e.limb("#5a0e0a",[0,10,0],[0,5.5,0],.025,.025,4);break}case"wallhorn":{let o=t.co||"#e8e2d0";e.t=7,e.loft(o,[[0,0,.1,.32,.32],[0,.1,1,.24,.24],[0,.45,1.9,.13,.13],[0,1.05,2.5,.03,.03]],12,{axis:"z"}),e.ring("#4a0c0a",.34,.09,0,1.05,2.5,.8,0,14),e.t=6,e.ball("#f4f4ff",.28,.36,.28,0,1.15,2.55);break}case"sunken":{let o=i||26,c=l||24;e.t=0;for(let r of[-1,1])e.box("#5a1a1c",o,.28,1.4,0,0,r*c/2),e.box("#5a1a1c",1.4,.28,c,r*o/2,0,0);e.t=7,e.box("#2a1014",o-1.4,.05,c-1.4),e.t=3,e.box("#9a1c22",o+12,.03,5,0,.02,c/2+3.2),e.box("#9a1c22",o+12,.03,5,0,.02,-c/2-3.2),e.box("#9a1c22",5,.03,c+1.4,o/2+3.2,.02,0),e.box("#9a1c22",5,.03,c+1.4,-o/2-3.2,.02,0);break}case"silkbed":{let o=i||12,c=l||7;e.t=1,e.box("#3a1c18",o,1.1,c),e.t=3,e.box("#b01e28",o-.5,.55,c-.5,0,1.1,0),e.box("#b01e28",o-.3,1,.2,0,.5,c/2);for(let r=0;r<8;r++){let m=f(-o/2+1.2,o/2-1.2),b=r<5?-c/2+1.1:f(-c/4,c/3);e.ball(r%3?"#c22a30":"#8a121c",f(.7,1.1),.42,f(.5,.8),m,1.95,b,2,0,f(0,3))}break}case"colossus":{let o=n||30,c=o/30,r="#b9ab8c",m=T(r,"#000",.18);e.t=0,e.push(0,0,0,0,c),e.box(m,20,2.5,20),e.box(r,15,9,11,0,2.5,-3.5),e.box(r,15,17,3.4,0,11.5,-7.6);for(let b of[-1,1])e.box(m,2.4,3.2,12,b*8.6,11.5,-2.6),e.box(r,2.4,9,2.8,b*8.6,2.5,2);for(let b of[-1,1])e.loft(r,[[b*3.2,13.6,-4,2.9,2.2],[b*3.3,13.4,1,2.6,2],[b*3.4,13,4.6,2.3,2]],20,{axis:"z"}),e.loft(r,[[b*3.4,2.5,5,2.4,1.7],[b*3.4,7,4.9,2.1,1.7],[b*3.4,13.6,4.4,2.6,2.2]],20),e.box(r,3.4,1.4,4.6,b*3.4,2.5,7);e.loft(r,[[0,3,4.2,6.2,1.9],[0,9,3.6,5.6,1.8],[0,13,3.2,5.2,1.6]],28,{fold:.07,n:14}),e.loft(r,[[0,11.5,-3.6,6.4,3.6],[0,16,-4,5.4,3.2],[0,21,-4.2,6.6,3.4],[0,25,-4.4,6.8,3],[0,26.6,-4.4,3,2.4],[0,27.4,-4.4,2,1.9]],32,{fold:.025,n:12});for(let b of[-1,1])e.ball(r,2.4,2,2.3,b*6.4,24.6,-4.2),e.limb(r,[b*6.8,24.4,-4],[b*7.2,17,-2.6],2,1.5,16),e.limb(r,[b*7.2,17,-2.6],[b*4.4,15.8,2.2],1.5,1.05,16),e.rock(m,1.05,.9,.5,b*4.3,15.8,2.7,b+3);e.rock(m,2.1,.7,1.8,0,27.6,-4.4,9);for(let b=0;b<9;b++){let u=f(.6,1.6);e.rock(r,u,u*.7,u,f(-11,11),2.6+u*.3*(b%2),f(9,13),b+2)}e.pop();break}default:return!1}return!0}var _s={wood:"#7a5634",oak:"#6e4a2a",ebony:"#2c2422",stone:"#8f8a7f",marble:"#d9d4c8",granite:"#77767a",basalt:"#3c3c42",obsidian:"#1f1d26",limestone:"#c2b596",sandstone:"#b99a68",alabaster:"#e8dfce",porphyry:"#6a3440",slate:"#545a62",onyx:"#26232a",jade:"#5a9a78",bronze:"#8f6a34",brass:"#b08a3c",copper:"#a5623a",iron:"#55575c",steel:"#8a9098",gold:"#d2a53a",silver:"#b8bcc2",lead:"#60646c",bone:"#d9d0b8",ivory:"#e6dcc0",crystal:"#a9cfe0",glass:"#a9c8c8",clay:"#a5673f",leather:"#6a4426",cloth:"#7a3b36",metal:"#7a7c80",ceramic:"#b07a52",wicker:"#a5834e"},Ss={red:"#9a3226",crimson:"#8a1e26",scarlet:"#a82a22",green:"#48703a",blue:"#365a90",azure:"#4a86b8",purple:"#5c3a78",violet:"#5c3a78",yellow:"#c8a63e",golden:"#c89a34",gold:"#c89a34",gilded:"#c89a34",black:"#24222a",white:"#e4ded0",grey:"#85858a",gray:"#85858a",brown:"#6a4a2e",orange:"#b8682a",pink:"#c08a8a",silver:"#b8bcc2",bronze:"#8f6a34",ochre:"#b8863a"},ue=(e,t)=>_s[e.mt]||Ss[e.co]||_s[t]||t,Se=(e,t)=>Ss[e.co]||t;var ws={wood:1,oak:1,ebony:1,wicker:1,bronze:2,brass:2,copper:2,iron:2,steel:2,gold:2,silver:2,lead:2,metal:2,crystal:7,glass:7,jade:7,obsidian:7,leather:4,cloth:3},th={table:1,desk:1,chair:1,bench:1,workbench:1,bookcase:1,shelf:1,cabinet:1,chest:1,bed:1,bunk:1,barrel:1,crate:1,rack:1,ladder:1,boat:1,cart:1,gong:1,tree:1,bedroll:3,sack:3,rug:3,tapestry:3,banner:3,drape:3,tent:3,straw:5,nest:5,reeds:5,shrub:5,plant:5,lichen:5,web:3,cauldron:2,brazier:2,torch:1,candle:2,lantern:2,anvil:2,manacles:2,lever:2,crank:2,portcullis:2,cage:2,coins:2,spike:2,machine:2,tank:2,mirror:2,orb:7,crystal:7,mushroom:4,egg:4};function wi(e,t=!1){let a=new sa(t),s=ra(Math.abs(Math.round(e.x*7+e.z*13))%3+11),n=Math.round((e.h||0)*2)/2,i=Math.round((e.L||0)*2)/2,l=Math.round((e.W||0)*2)/2,h="#8f8a7f",d=ue(e,"wood"),f=T(d,"#000",.3),p=(c,r)=>c+s()*(r-c);a.t=ws[e.mt]??th[e.t]??0;let o=a.t;if(Ms(a,e,{R:s,h:n,L:i,W:l,fire:da,lo:t}))return a.geo();switch(e.t){case"pilaster":{let c=e.c?"#"+new ge(`rgb(${e.c.join(",")})`).getHexString():"#8f8a7f",r=n||10;if(a.t=0,a.box(c,2.3,.5,.95,0,0,.3),a.box(T(c,"#fff",.06),2.05,.35,.8,0,.5,.25),a.box(c,1.7,r-2,.6,0,.85,.2),!t)for(let m of[-.45,0,.45])a.box(T(c,"#000",.16),.16,r-3.4,.66,m,1.5,.2);a.box(T(c,"#fff",.06),2,.4,.8,0,r-1.2,.25),a.box(c,2.4,.8,1.05,0,r-.8,.3);break}case"globe":{let c=e.co||"#fff0c8",r=e.H||10;a.t=2,a.cyl("#8f6a34",.03,.03,Math.max(.2,r-n-.5),0,n+.5,0,6),a.cyl("#8f6a34",.22,.1,.2,0,n+.42,0,10),a.t=6,a.ball(c,.48,.48,.48,0,n,0),a.t=2,a.ring("#8f6a34",.5,.035,0,n,0,Math.PI/2,0,20);break}case"column":{let c=ue(e,{fused:"#c9ccd2",dark:"#6c6a72",pebbled:"#5f6858",carved:"#a58a66",cave:"#756c62"}[e.st]||"limestone"),r=n||10,m=T(c,"#000",.1),b=T(c,"#fff",.08);if(e.br){a.box(m,2.3,.5,2.3),a.loft(c,[[0,.4,0,1,1],[0,.8,0,.92,.92],[0,r*.7,0,.88,.88],[.05,r*.78,.05,.8,.84],[.2,r*.84,.12,.5,.6],[.3,r*.87,.2,.15,.2]],32,{fold:.025,n:16});for(let x=0;x<4;x++)a.rock(c,.45,.35,.4,Math.cos(x*1.7)*1.5,.25,Math.sin(x*1.7)*1.5,x+1);break}if(e.st==="cave"){let x=[];for(let y=0;y<=10;y++){let v=y/10,M=.62+1.05*Math.pow(Math.abs(v-.52)*2,2.2);x.push([Math.sin(v*5)*.12,r*v,Math.cos(v*4)*.12,M,M*.94])}a.loft(c,x,18,{rough:.16});break}a.box(m,2.15,.38,2.15),a.loft(m,[[0,.38,0,1.02,1.02],[0,.5,0,1.08,1.08],[0,.62,0,1.02,1.02],[0,.7,0,.9,.9],[0,.8,0,.94,.94],[0,.9,0,.86,.86]],28);let u=r-1.7,g={fold:.03,n:16,open:1};a.loft(c,[[0,.85,0,.82,.82],[0,r*.35,0,.84,.84],[0,u,0,.72,.72]],t?16:48,g),a.loft(b,[[0,u-.1,0,.78,.78],[0,u+.05,0,.8,.8],[0,u+.15,0,.74,.74]],24),a.loft(b,[[0,u+.12,0,.72,.72,0],[0,u+.5,0,.76,.76,.03],[0,u+.95,0,.92,.92,.06],[0,u+1.22,0,1.14,1.14,.08],[0,u+1.3,0,1.08,1.08,.06]],t?16:40,{n:8}),a.box(m,2.2,.45,2.2,0,r-.45,0);break}case"tree":{let c=e.v||"oak",r={birch:"#c9c4b4",dead:"#6e6558",pine:"#5b4433"}[c]||"#5d4a36",m=c==="pine"?32:c==="birch"?24:25,b={oak:0,maple:0,birch:1,pine:2}[c];if(a.t=1,c==="pine"){a.loft(r,[[0,-.8,0,1.3,1.3,.12],[0,.6,0,.85,.85,.08],[.1,m*.4,0,.6,.6],[0,m*.93,.1,.08,.08]],10,{n:5}),a.t=5;let E=["#3c5a34","#466640","#33502e"];for(let R=0;R<(t?7:13);R++){let I=R/(t?7:13),S=5+I*(m-5),z=7.4*(1-I)+.7,N=t?4:Math.round(8-I*3);for(let D=0;D<N;D++){let L=D/N*6.283+R*1.1+p(-.2,.2),P=z*p(.85,1.1);!t&&I<.8&&(a.t=1,a.limb(r,[0,S+.3,0],[Math.sin(L)*P*.7,S-.5,Math.cos(L)*P*.7],.1,.04),a.t=5),a.leaf(E[(R+D)%3],2,Math.sin(L)*P*.55,S-P*.1,Math.cos(L)*P*.55,P*(t?1.6:1.05),P*1.15,L,-1.15-p(0,.25),0,0,S-5,0)}}for(let R=0;R<2;R++)a.leaf(E[0],2,0,m-.4,0,2.4,3.6,R*1.57,0,0,0,m-6,0);break}let u=c==="birch"?.62:1.15,g=[p(-.9,.9),p(-.9,.9)],x=m*(c==="birch"?.5:.36),y=[g[0],x,g[1]];if(a.loft(r,[[0,-1,0,u*1.9,u*1.9,.22],[0,.1,0,u*1.45,u*1.4,.16],[g[0]*.1,1.4,g[1]*.1,u,u,.07],[g[0]*.45,x*.55,g[1]*.5,u*.82,u*.8,.04],[...y,u*.7,u*.68,.02]],14,{n:5,twist:.15}),c==="birch"&&!t)for(let E=0;E<12;E++){let R=E*2.4,I=1.5+E*.85,S=I/x;a.box("#2e2a26",.45,.09,.05,g[0]*S*.9+Math.sin(R)*u*.84,I,g[1]*S*.9+Math.cos(R)*u*.84,0,R)}let v=c==="dead"?6:c==="birch"?7:6,M={oak:["#5f7d3a","#6d8b42","#527034"],maple:["#7f9040","#8f9a48","#6c823a"],birch:["#8ba65a","#9ab265","#7a964c"]}[c],_=[],w=[g[0],m*.72,g[1]];for(let E=0;E<=v;E++){let R=E===v,I=E*6.283/v+p(-.35,.35),S=R?p(0,1.5):p(4.6,7)*(c==="birch"?.72:1),z=R?m*.84:m*p(.52,.8),N=[y[0]+Math.cos(I)*S*.45,x+(z-x)*.55+.6,y[2]+Math.sin(I)*S*.45],D=[y[0]+Math.cos(I)*S,z,y[2]+Math.sin(I)*S],L=u*.42;if(a.limb(r,[y[0],x-.4-E%3*.5,y[2]],N,L,L*.66,7),a.limb(r,N,D,L*.66,L*.3,6),_.push(D),!t)for(let P=0;P<(c==="dead"?4:2);P++){let F=I+(P%2?.9:-.8)+p(-.2,.2),V=P<2?N:D,O=[V[0]+Math.cos(F)*S*.42,V[1]+p(1.2,3.4),V[2]+Math.sin(F)*S*.42];if(a.limb(r,V,O,L*.36,L*.1,5),c!=="dead")_.push(O);else for(let C of[-.5,.5])a.limb(r,O,[O[0]+Math.cos(F+C)*1.4,O[1]+p(.5,1.6),O[2]+Math.sin(F+C)*1.4],.05,.015)}}if(M){a.t=5;let E=t?5:9;_.forEach((R,I)=>{let S=(t?3.4:2.7)*(c==="birch"?.8:1);for(let z=0;z<E;z++){let N=1-2*(z+.5)/E,D=Math.sqrt(1-N*N)*S,L=z*2.4+I,P=R[0]+Math.cos(L)*D,F=R[1]+.8+N*S*.72,V=R[2]+Math.sin(L)*D,O=p(3,4.2)*(t?1.5:1)*(c==="birch"?.85:1);a.leaf(M[(I+z)%3],b,P,F,V,O,O,L+p(-.6,.6),p(-.9,.5),p(0,6),w[0],w[1]-3,w[2])}})}break}case"shrub":{let c=["#6d8644","#7f944e","#5d7638","#8c9654"];if(a.t=1,!t)for(let r=0;r<6;r++)a.limb("#5d4a36",[0,-.2,0],[p(-1,1),p(.7,1.6),p(-1,1)],.07,.025);a.t=5;for(let r=0;r<(t?9:26);r++){let m=r*2.4,b=Math.sqrt(r/(t?9:26))*1.7,u=p(1.2,1.9)*(t?1.5:1);a.leaf(c[(r+Math.floor(s()*2))%4],r%3?1:0,Math.cos(m)*b,1.5-b*.45+p(-.3,.3),Math.sin(m)*b,u,u,m+p(-.5,.5),p(-.8,.4),p(0,6),0,-.4,0)}break}case"reeds":{let c=["#8c9a54","#a3a266","#75864a"];for(let r=0;r<(t?4:11);r++)a.leaf(c[r%3],3,p(-1.4,1.4),-.8,p(-1.4,1.4),p(2,3),p(3.4,5.8),p(0,3),p(-.1,.1),0,0,-6,0);for(let r=0;r<(t?2:5);r++){let m=p(-1.4,1.4),b=p(-1.4,1.4),u=p(3.4,5.4);a.limb(c[2],[m,-.8,b],[m,u,b],.035,.025),a.loft("#5e4228",[[m,u,b,.04,.04],[m,u+.1,b,.12,.12],[m,u+.75,b,.12,.12],[m,u+.85,b,.03,.03]],9)}break}case"statue":{let c=n||7;if(e.v&&/[.#]/.test(e.v)){_i(a,e.v,c,e.mt);break}if(e.br){let b=ue(e,"stone"),u=Math.min(1.6,c*.16),g=Math.min(3.4,c*.42);a.box(T(b,"#000",.2),g,u,g);for(let x of[-1,1])a.cyl(b,.16*c/5,.12*c/5,c*(x>0?.28:.4),x*.3*c/6,u,0,10);for(let x=0;x<6;x++)a.rock(b,p(.25,.6),p(.2,.45),p(.25,.55),p(-1.9,1.9),.2,p(1,2.1),x);break}let r=e.v||"man";_i(a,{man:"man.kilt",soldier:"man.armor.helm.spear",king:"man.robe.crown.staff",priest:"man.robe.hat.staff",woman:"woman.gown",frog:"#salamander",baboon:"#baboon.sit",snake:"#snake",lion:"lion.kilt",dragon:"#dragon",horned:"demon.kilt",croc:"croc.kilt",horse:"#antelope",goat:"goat.kilt"}[r]||`${r}.kilt${r==="ibis"?".ankh":""}`,c,e.mt||"limestone");break}case"altar":{let c=ue(e,"stone"),r=i||6,m=l||3,b=T(c,"#000",.15);if(a.box(b,r,.32,m),a.box(b,r*.92,.24,m*.9,0,.3,0),a.box(c,r*.8,1.9,m*.76,0,.52,0),!t)for(let u of[-1,1])for(let g=0;g<4;g++)a.box(T(c,"#000",.28),r*.15,1.3,.06,(g-1.5)*r*.19,.8,u*(m*.38+.01));a.box(T(c,"#fff",.03),r*.9,.2,m*.88,0,2.42,0),a.box(T(c,"#fff",.06),r,.5,m,0,2.62,0);for(let u of[-1,1])for(let g of[-1,1])a.loft(T(c,"#fff",.06),[[u*r*.46,3.1,g*m*.44,.16,.16],[u*r*.47,3.3,g*m*.45,.12,.12],[u*r*.49,3.45,g*m*.47,.02,.02]],8);e.br&&(a.rock(c,r*.16,.4,m*.25,r*.5,.3,m*.7,3),a.rock(c,.5,.3,.4,r*.3,.25,m*.85,5));break}case"sarcophagus":{let c=ue(e,"stone"),r=i||7,m=l||3.2,b=T(c,"#fff",.08),u=T(c,"#000",.2);if(a.box(u,r*1.02,.36,m*1.03),a.box(c,r*.92,1.75,m*.86,0,.36,0),a.box(u,r*.95,.2,m*.9,0,2.05,0),!t)for(let x of[-1,1])for(let y=0;y<5;y++)a.box(T(c,"#000",.25),r*.12,1.15,.06,(y-2)*r*.17,.62,x*(m*.43+.01));a.push(e.br?r*.12:0,2.24,e.br?m*.3:0,e.br?.3:0),a.box(b,r*.95,.3,m*.9),a.push(0,.28,0,Math.PI/2);let g=m*.3;if(a.loft(b,[[0,.1,r*.4,g*.5,.3],[0,.1,r*.34,g*.55,.34],[0,.12,r*.1,g*.8,.42],[0,.14,-r*.1,g*1.02,.48],[0,.1,-r*.2,g*1.1,.42],[0,.1,-r*.24,g*.5,.3]],18,{axis:"z"}),a.ball(b,g*.5,.5,g*.56,0,.22,-r*.32),a.loft(T(b,"#000",.1),[[0,.05,-r*.24,g*.78,.3],[0,.15,-r*.32,g*.72,.48],[0,.1,-r*.4,g*.55,.35]],14,{axis:"z",fold:.05,n:16}),!t){for(let x of[-1,1])a.limb(b,[x*g*.85,.4,-r*.16],[-x*g*.25,.6,-r*.02],.13,.11);a.limb(T(b,"#000",.2),[g*.2,.6,0],[g*.55,.62,-r*.16],.05,.05)}a.pop(),a.pop();break}case"throne":{let c=ue(e,"stone"),r=T(c,"#000",.15);a.box(T(c,"#000",.2),5.2,.32,4.4),a.box(T(c,"#000",.2),4.4,.3,3.7,0,.3,0),a.box(c,3,1.5,2.4,0,.58,-.2),a.box(c,3,5.2,.5,0,.6,-1.5),a.loft(c,[[-1.4,5.8,-1.5,.1,.24],[-.9,6.35,-1.5,.1,.24],[0,6.75,-1.5,.16,.25],[.9,6.35,-1.5,.1,.24],[1.4,5.8,-1.5,.1,.24]],8),a.box(T(c,"#fff",.05),2.2,3,.1,0,2.5,-1.2),a.t=2,a.ring("#b08a3c",.55,.07,0,4.4,-1.12,0),a.ball("#d2a53a",.26,.26,.08,0,4.4,-1.12),a.t=o;for(let m of[-1,1])a.box(r,.5,1.2,2.3,m*1.42,2.05,-.25),a.loft(r,[[m*1.42,3.28,-1.2,.27,.14],[m*1.42,3.3,.6,.27,.15],[m*1.42,3.3,.95,.33,.24],[m*1.42,3.3,1.1,.2,.14]],12,{axis:"z"}),a.box(r,.55,.25,.6,m*1.42,.56,.95),a.loft(c,[[m*1.4,5.75,-1.5,.3,.3],[m*1.4,6.05,-1.5,.16,.16],[m*1.4,6.35,-1.5,.27,.27],[m*1.4,6.6,-1.5,.22,.22],[m*1.4,6.68,-1.5,.04,.04]],14);a.t=3,a.loft("#8a2e2a",[[0,2.06,-.15,1,.92],[0,2.18,-.15,1.08,1],[0,2.32,-.15,.95,.87],[0,2.36,-.15,.3,.3]],20,{sq:.5});break}case"dais":{let c=ue(e,h),r=i||10,m=l||i||6;i&&!l?(a.cyl(T(c,"#000",.1),r/2,r/2,.5,0,0,0,20),a.cyl(c,r*.4,r*.4,.4,0,.5,0,20)):(a.box(T(c,"#000",.1),r,.5,m),a.box(c,r*.82,.4,m*.8,0,.5,0));break}case"pedestal":{let c=ue(e,"stone");a.box(T(c,"#000",.15),2,.4,2),a.box(c,1.4,2.4,1.4,0,.4,0),a.box(c,1.9,.35,1.9,0,2.8,0);break}case"obelisk":{let c=ue(e,"granite"),r=T(c,"#000",.15);if(a.box(r,3,.35,3),a.box(r,2.5,.4,2.5,0,.34,0),a.cyl(c,1.25,.84,7,0,.72,0,4,0,Math.PI/4),a.cyl(T(c,"#d2a53a",.4),.86,.02,1.05,0,7.7,0,4,0,Math.PI/4),!t)for(let m=0;m<4;m++){let b=m*1.5708;a.push(0,0,0,b);for(let u=0;u<7;u++)a.box(T(c,"#000",.35),.16+u*7%3*.12,.1+u%3*.1,.05,(u*5%3-1)*.16,1.6+u*.78,.845-u*.034,-.042);a.pop()}break}case"fountain":case"basin":case"well":case"pool":{let c=ue(e,"stone"),r=i?i/2:{fountain:4,basin:1.8,well:2.4,pool:4}[e.t],m={fountain:1.8,basin:2.6,well:2.6,pool:.7}[e.t];if(a.loft(c,[[0,0,0,r*(e.t==="basin"?.5:1.08),r*(e.t==="basin"?.5:1.08)],[0,.25,0,r*(e.t==="basin"?.42:1.06),r*(e.t==="basin"?.42:1.06)],[0,.3,0,r*(e.t==="basin"?.34:1),r*(e.t==="basin"?.34:1)],[0,m*.55,0,r*(e.t==="basin"?.36:.98),r*(e.t==="basin"?.36:.98)],[0,m-.22,0,r*1,r*1],[0,m-.08,0,r*1.09,r*1.09],[0,m+.12,0,r*1.09,r*1.09],[0,m+.18,0,r*1.03,r*1.03],[0,m+.12,0,r*.94,r*.94],[0,m-.1,0,r*.93,r*.93]],32,{open:1}),a.t=7,a.cyl(e.t==="well"?"#0a0c10":Se(e,"#33606a"),r*.93,r*.93,.05,0,m-.06,0,18),a.t=o,e.t==="fountain"&&(a.loft(c,[[0,m-.1,0,.75,.75],[0,m+.3,0,.5,.5],[0,m+1.1,0,.34,.34],[0,m+1.5,0,.5,.5],[0,m+1.9,0,.32,.32],[0,m+2.4,0,.5,.5],[0,m+2.65,0,1.45,1.45,.04],[0,m+2.85,0,1.6,1.6,.04],[0,m+2.8,0,1.45,1.45,.03],[0,m+2.62,0,.5,.5]],28,{n:12}),a.loft(c,[[0,m+2.6,0,.28,.28],[0,m+3.2,0,.18,.18],[0,m+3.5,0,.32,.32],[0,m+3.8,0,.05,.05]],14)),e.t==="well"){for(let b of[-1,1])a.box("#5e4228",.3,6.4,.3,b*r,0,0);a.cyl("#5e4228",.18,.18,r*2,0,6.2-r,0,6,0,0,Math.PI/2)}break}case"table":{let c=i||6,r=l||3;a.box(d,c,.25,r,0,2.4,0,e.br?.12:0,0,e.br?.14:0);for(let m of[-1,1])for(let b of[-1,1])(!e.br||m+b<2)&&a.box(f,.3,2.4,.3,m*(c/2-.35),0,b*(r/2-.3));s()>.4&&(a.cyl("#8a8e92",.22,.25,.5,c*.2,2.65,.2,6),a.cyl("#a5673f",.5,.6,.1,-c*.2,2.65,-.3,8));break}case"desk":a.box(d,i||5,.25,l||2.4,0,2.5,0),a.box(f,1.3,2.5,2,-1.6,0,0),a.box(f,.3,2.5,2,2.1,0,0),a.box("#d8ccae",.9,.05,1.2,.4,2.76,.2,0,.2),a.cyl("#222",.12,.1,.25,1.4,2.75,-.4,6);break;case"chair":if(e.br){a.box(d,1.5,.18,1.5,0,.3,0,1.3,.3),a.box(d,1.5,1.8,.18,.6,.1,-.6,-1.4);break}a.box(d,1.5,.18,1.5,0,1.5,0),a.box(d,1.5,2,.16,0,1.6,-.68);for(let c of[-1,1])for(let r of[-1,1])a.box(f,.16,1.5,.16,c*.6,0,r*.6);break;case"bench":a.box(ue(e,"wood"),i||5.6,.3,1.3,0,1.4,0);for(let c of[-2.1,2.1])a.box(f,.35,1.4,1.1,c,0,0);break;case"workbench":a.box(d,i||6.6,.35,l||2.4,0,2.7,0);for(let c of[-2.8,2.8])for(let r of[-.8,.8])a.box(f,.35,2.7,.35,c,0,r);a.box("#8a8e92",.9,.2,.3,1,3.05,.3,0,.6),a.box("#5e4228",.2,.2,1.1,1.4,3.05,0,0,.6),a.cyl("#a9c8c8",.3,.12,.8,-1.5,3.05,-.3,7),a.box("#55575c",.8,.7,.7,-2.4,3.05,.2);break;case"bookcase":case"shelf":{let c=e.t==="shelf"?4:4.8;a.box(f,c,7,.2,0,0,-.5);for(let r of[-1,1])a.box(d,.22,7,1.1,r*c/2,0,0);for(let r=0;r<5;r++){let m=r*1.68+.1;if(a.box(d,c,.15,1.1,0,m,0),r<4)for(let b=-c/2+.3;b<c/2-.4;){let u=p(.16,.34);s()>(e.br?.6:.2)&&(e.t==="shelf"?a.cyl(["#a5673f","#a9c8c8","#8a8e92"][Math.floor(s()*3)],.2,.16,p(.5,1),b+.15,m+.15,0,6):a.box(["#6a2a22","#2a4a3a","#7a5a2a","#2f3f5a","#4a3040","#8a7a58"][Math.floor(s()*6)],u*.9,p(.9,1.3),.75,b+u/2,m+.15,0)),b+=e.t==="shelf"?.6:u}}break}case"cabinet":a.box(d,3.6,6,1.5),a.box(f,.08,5.4,.05,0,.3,.78);for(let c of[-.3,.3])a.ball("#b08a3c",.09,.09,.09,c,3,.82);a.box(f,3.9,.3,1.7,0,6,0);break;case"chest":{let c=i||3,r=l||1.7;a.box(d,c,1.25,r),a.box(f,c+.06,.14,r+.06),a.push(0,1.27,e.br?-.8:0,0,1,e.br?-1.1:0);let m=[];for(let b=0;b<=8;b++){let u=b/8*Math.PI;m.push([Math.cos(u)*r/2,Math.sin(u)*r*.36])}for(let[b,u,g,x]of[[c,0,d,1],...[-1,0,1].map(y=>[.2,y*c*.4,"#55575c",2])]){a.t=x;let y=x===2?1.05:1;for(let v=0;v<8;v++){let[M,_]=[m[v],m[v+1]].map(w=>[w[0]*y,w[1]*y]);$e(a,g,[u-b/2,M[1],M[0]],[u+b/2,M[1],M[0]],[u+b/2,_[1],_[0]]),$e(a,g,[u-b/2,M[1],M[0]],[u+b/2,_[1],_[0]],[u-b/2,_[1],_[0]]);for(let w of[-1,1])$e(a,g,[u+w*b/2,0,0],[u+w*b/2,M[1],M[0]],[u+w*b/2,_[1],_[0]])}}a.pop(),a.t=2;for(let b of[-1,0,1])a.box("#55575c",.2,1.28,r+.07,b*c*.4,0,0);a.box("#b08a3c",.42,.5,.12,0,.86,r/2+.04),a.ring("#8a6a30",.12,.03,0,.85,r/2+.12,0,0,12);break}case"bed":case"bunk":{let c=e.t==="bunk"?2:1,r=i||6.6,m=Math.min(l||3.3,5),b=!i;a.push(0,0,0,b?Math.PI/2:0);for(let u=0;u<c;u++){let g=.9+u*3;a.box(d,r,.35,m,0,g,0),a.t=3,a.box(e.br?"#6a6048":"#b8ab8c",r*.96,.42,m*.9,0,g+.33,0),a.box(e.br?"#5a4a3a":Se(e,"#6a4040"),r*.6,.16,m*.97,r*.17,g+.7,0),a.box(T(e.br?"#5a4a3a":Se(e,"#6a4040"),"#fff",.18),r*.08,.19,m*.98,-r*.12,g+.7,0),a.loft("#d8ccae",[[-r*.4,g+.85,-m*.34,.1,.06],[-r*.4,g+.87,-m*.28,r*.07,.16],[-r*.4,g+.87,m*.28,r*.07,.16],[-r*.4,g+.85,m*.34,.1,.06]],12,{axis:"z"}),a.t=1}for(let u of[-1,1])for(let g of[-1,1])a.box(f,.3,c>1?5.6:u<0?3:1.6,.3,u*r*.49,0,g*m*.47);a.pop();break}case"bedroll":a.box(Se(e,["#6a4040","#4a5a40","#6a5a3a"][Math.floor(s()*3)]),2.4,.22,5.6),a.cyl("#a08a60",.3,.3,2.2,0,-.8,-2.4,7,0,0,Math.PI/2);break;case"straw":case"nest":for(let c=0;c<(t?4:9);c++)a.leaf(["#c9ab58","#ad9040","#d8bc6c"][c%3],3,p(-.9,.9),.12+c*.02,p(-.9,.9),2.2,2.6,c*2.4,-1.45,0,0,-5,0);if(a.loft("#93793a",[[0,0,0,2.1,1.9,.08],[0,.16,0,1.6,1.5,.1],[0,.24,0,.5,.5,.1]],18,{n:7}),e.t==="nest"&&(a.ring("#7a6230",1.8,.35,0,.35,0,Math.PI/2,0,16),!t))for(let c=0;c<24;c++){let r=c*.262;a.limb(["#8a7038","#6a5428"][c%2],[Math.cos(r)*1.8,.2+c%3*.2,Math.sin(r)*1.8],[Math.cos(r+.5)*1.95,.6-c%3*.15,Math.sin(r+.5)*1.95],.05,.03)}break;case"barrel":a.loft(d,[[0,0,0,.72,.72],[0,.06,0,.74,.74],[0,.7,0,.87,.87],[0,1.4,0,.92,.92],[0,2.1,0,.87,.87],[0,2.74,0,.74,.74],[0,2.8,0,.7,.7],[0,2.7,0,.66,.66]],30,{fold:.012,n:15,open:1}),a.cyl(T(d,"#000",.15),.67,.67,.06,0,2.66,0,16),a.t=2;for(let[c,r]of[[.3,.815],[.95,.905],[1.85,.905],[2.5,.815]])a.loft("#4a4c50",[[0,c-.07,0,r,r],[0,c+.07,0,r+(c<1.4?.012:-.012),r+(c<1.4?.012:-.012)]],26,{open:1});a.t=1,e.br&&a.box(d,.3,2,.12,1.1,0,.6,1.4,.5);break;case"crate":{let c=Math.min(i||2.6,5);a.box(d,c,2.3,l||2.3);for(let r of[0,1.05,2])a.box(f,c+.08,.24,(l||2.3)+.08,0,r,0);break}case"sack":{let c=Se(e,"#a08a60");a.loft(c,[[0,0,0,.62,.55,.03],[0,.18,0,.8,.72,.04],[0,.6,0,.78,.7,.05],[0,1,0,.5,.46,.09],[0,1.16,0,.2,.2,.14],[.02,1.28,0,.26,.26,.2],[.05,1.46,0,.36,.34,.24]],22,{n:7}),a.ring("#6a5334",.21,.035,0,1.17,0),a.push(.95,0,.45,.7,.8),a.loft("#94804e",[[0,0,0,.7,.62,.04],[0,.22,0,.85,.74,.04],[0,.55,0,.74,.66,.06],[0,.82,.1,.36,.34,.1],[0,.92,.15,.16,.16,.1],[0,1.02,.2,.22,.2,.2]],20,{n:6}),a.pop();break}case"urn":{let c=ue(e,"clay"),r=T(c,"#000",.35);a.t=ws[e.mt]??0,a.loft(c,[[0,0,0,.42,.42],[0,.12,0,.4,.4],[0,.2,0,.34,.34],[0,.7,0,.68,.68],[0,1.15,0,.82,.82],[0,1.5,0,.68,.68],[0,1.75,0,.38,.38],[0,1.95,0,.33,.33],[0,2.1,0,.46,.46],[0,2.15,0,.48,.48],[0,2.1,0,.38,.38],[0,1.8,0,.28,.28]],26,{open:1});for(let m of[1,1.3])a.ring(r,(m<1.2,.79),.025,0,m,0);for(let m of[-1,1])a.limb(c,[m*.36,1.92,0],[m*.72,1.85,0],.06,.06),a.limb(c,[m*.72,1.85,0],[m*.74,1.42,0],.06,.05);e.br&&(a.rock(c,.35,.1,.3,1,.08,.5,2,.3),a.rock(c,.25,.08,.3,.8,.08,.9,4,.3));break}case"cauldron":a.loft(ue(e,"iron"),[[0,.35,0,.3,.3],[0,.42,0,.7,.7],[0,.8,0,1.15,1.15],[0,1.4,0,1.32,1.32],[0,1.95,0,1.15,1.15],[0,2.15,0,1.08,1.08],[0,2.25,0,1.24,1.24],[0,2.33,0,1.24,1.24],[0,2.3,0,1.08,1.08],[0,2,0,1.05,1.05]],28,{open:1});for(let c of[-1,1])a.ring(ue(e,"iron"),.25,.05,c*1.3,1.95,0,0,0);a.t=7,a.cyl(Se(e,"#3a4a2a"),1.1,1.1,.05,0,2.15,0,12);for(let c=0;c<3;c++)a.limb("#44464a",[Math.cos(c*2.1)*.9,.8,Math.sin(c*2.1)*.9],[Math.cos(c*2.1)*1.3,0,Math.sin(c*2.1)*1.3],.12,.1);break;case"brazier":{let c=ue(e,"bronze");a.loft(c,[[0,2.25,0,.3,.3],[0,2.4,0,.7,.7],[0,2.75,0,1,1],[0,3.05,0,1.08,1.08],[0,3.14,0,1.18,1.18],[0,3.14,0,1.02,1.02],[0,2.9,0,.92,.92]],24,{open:1}),a.ring(c,.72,.05,0,1.1,0);for(let r=0;r<3;r++)a.limb(c,[Math.cos(r*2.1)*.4,2.4,Math.sin(r*2.1)*.4],[Math.cos(r*2.1)*.95,0,Math.sin(r*2.1)*.95],.1,.09);a.t=0,a.cyl("#2a2420",.92,.92,.1,0,2.9,0,12);for(let r=0;r<9;r++)a.t=e.on&&r%2?6:0,a.rock(e.on?r%2?"#ff6a1e":"#4a2418":"#2a2420",.24,.18,.22,Math.cos(r*2.4)*.22*Math.sqrt(r),3.06,Math.sin(r*2.4)*.22*Math.sqrt(r),r);e.on&&da(a,0,3,0,.6,1.5);break}case"torch":a.box("#4a4c50",.3,.5,.15,0,5.4,-.35),a.limb("#6a4a2a",[0,5.1,-.25],[0,6.5,.15],.09,.14),a.ball("#2a221c",.17,.2,.17,0,6.5,.15),e.on&&da(a,0,6.5,.17,.2,.75);break;case"candle":a.cyl(ue(e,"iron"),.6,.5,.15,0,0,0,8),a.cyl(ue(e,"iron"),.07,.07,3,0,0,0,5),a.cyl(ue(e,"iron"),.3,.55,.12,0,3,0,8);for(let c of[-.3,0,.3])a.t=4,a.cyl("#e8dcb8",.085,.075,c?.4:.6,c,3.1,0,8),a.t=6,a.ball("#ffd890",.035,.09,.035,c,c?3.6:3.8,0);break;case"lantern":{let c=Math.max(2,(n||10)-2.8);a.cyl("#4a4c50",.03,.03,2.2,0,c+1,0,4),a.cyl("#4a4c50",.3,.3,.12,0,c,0,6),a.t=e.on?6:7,a.cyl(e.on?"#ffd27a":"#8a9a94",.22,.22,.6,0,c+.12,0,8),a.t=2;for(let r=0;r<4;r++)a.limb("#4a4c50",[Math.cos(r*1.57+.8)*.27,c+.1,Math.sin(r*1.57+.8)*.27],[Math.cos(r*1.57+.8)*.27,c+.74,Math.sin(r*1.57+.8)*.27],.02,.02);a.cyl("#4a4c50",.36,.05,.35,0,c+.72,0,6);break}case"bighead":{let c="#c9c2b0",r="#8a7440",m="#141210";a.t=0,a.ball(c,2.25,2.85,2.2,0,2.9,0),a.cyl(c,1.25,1.5,1.1,0,-.1,-.2,18);for(let b of[-.82,.82])a.ball(T(c,"#000",.12),.68,.4,.3,b,3.35,1.88),a.ball(m,.5,.25,.2,b,3.35,2.08);a.loft(T(c,"#000",.06),[[0,1.75,2.1,.46,.3],[0,2.4,2.12,.26,.26],[0,3.6,1.95,.14,.14]],8),a.box(T(c,"#000",.3),1.15,.14,.2,0,1.25,1.98),a.ball(c,.65,.2,.25,0,1,1.92),a.t=2,a.ball(r,2.5,2,2.45,0,4.55,-.3),a.ring(r,2.35,.16,0,3.95,-.15,Math.PI/2+.1,0,28);for(let b of[-1,1])a.box(r,.5,2.7,1.5,b*1.98,1.35,.75,0,b*-.35,b*.08),a.box(r,.9,.28,.3,b*.8,3.9,2.15,0,b*.22,b*-.1);a.box(r,.3,1.5,.25,0,2.55,2.33),a.t=3;for(let b=0;b<11;b++){let u=-.95+b*.24;a.box(b%2?"#8e2f26":"#a23a2c",.42,1.35,.78,0,4.55+Math.cos(u)*1.75-.55,-.35-Math.sin(u)*2.25,-u)}break}case"fireplace":{let c=ue(e,"stone");for(let r of[-1,1])a.box(c,1.1,4.4,1.7,r*2.7,0,0);a.box(T(c,"#fff",.06),7,.9,2,0,4.4,0),a.box("#17130f",4.3,4.4,.2,0,0,-.7);for(let r=0;r<3;r++)a.limb("#4a3424",[-1.2,.3+r*.22,r*.2-.2],[1.2,.35+r*.2,.2-r*.2],.2,.2);if(e.on)for(let r of[-.7,0,.7])da(a,r,.5,0,.35,1.3);break}case"campfire":for(let c=0;c<8;c++)a.rock(h,.36,.28,.34,Math.cos(c*.785)*1.4,.15,Math.sin(c*.785)*1.4,c);for(let c=0;c<4;c++)a.limb("#3a2a20",[Math.cos(c*1.57)*1,.1,Math.sin(c*1.57)],[0,.8,0],.14,.12);a.t=0,a.ball("#2a2624",.8,.16,.8,0,.06,0),e.on&&da(a,0,.2,0,.55,1.7);break;case"forge":a.box("#7a6a60",4.6,2.8,2.6),a.box("#5e504a",3,5,1.4,0,2.8,-.6),a.t=e.on?6:0,a.box(e.on?"#ff6a20":"#241e1c",2.2,.1,1,0,2.8,.6),e.on&&da(a,0,2.85,.6,.45,1),a.t=0,a.box("#55575c",1.2,.9,.6,3,1.6,.4),a.cyl("#5e4228",.5,.6,1.6,3,0,.4,8);break;case"anvil":a.cyl("#5e4228",.8,.9,1.6,0,0,0,9),a.box("#4a4c52",.8,.5,.6,0,1.6,0),a.box("#55575e",2,.5,.75,0,2.1,0),a.cyl("#55575e",.3,.03,.9,1.4,1.9,0,6,0,0,-1.57);break;case"rug":a.box(Se(e,"#7a2e2a"),i||7,.06,(i||7)*.66),a.box(T(Se(e,"#7a2e2a"),"#d8b060",.5),(i||7)*.9,.07,(i||7)*.56),a.box(Se(e,"#7a2e2a"),(i||7)*.84,.08,(i||7)*.5);break;case"tapestry":case"banner":case"drape":{let c=Se(e,{tapestry:"#6a3038",banner:"#7a2a24",drape:"#5a3048"}[e.t]),r=i||(e.t==="banner"?2.6:6),m=Math.min(n||10,13)-1.4,b=e.t==="drape"?.2:m*.32;a.cyl("#5e4228",.1,.1,r+.6,0,m-r/2-.3,0,5,0,0,Math.PI/2);let u=Math.max(3,Math.round(r/(e.t==="drape"?.8:1.5)));for(let g=0;g<u;g++)a.box(g%2?c:T(c,"#000",e.t==="drape"?.25:.06),r/u+.02,m-b-(e.br?s()*3:0),.08,(g+.5)*r/u-r/2,b+(e.br?s()*2:0),e.t==="drape"&&g%2?.12:0);if(e.t!=="drape"){let g=T(c,"#d8b060",.7),x=(m+b)/2;for(let y of[b+.3,m-.5])a.box(g,r,.22,.12,0,y,0),a.box(g,r,.07,.12,0,y+(y<x?.34:-.16),0);a.ring(g,r*.24,.07,0,x,.06,0),a.ring(g,r*.16,.05,0,x,.06,0);for(let y=0;y<8;y++)a.ball(g,.1,.1,.04,Math.cos(y*.785)*r*.2,x+Math.sin(y*.785)*r*.2,.07);if(!t)for(let y=0;y<r*3;y++)a.limb(g,[(y+.5)/3-r/2,b,.02],[(y+.5)/3-r/2,b-.32,.02],.03,.04)}break}case"rack":a.box(f,.3,5,.3,-2.2,0,0),a.box(f,.3,5,.3,2.2,0,0),a.box(d,4.8,.3,.4,0,1.4,0),a.box(d,4.8,.3,.4,0,4,0);for(let c=0;c<5;c++)if(s()>.25){let r=-1.7+c*.85;a.limb("#6a4a2a",[r,.1,.4],[r,5.8,0],.06,.06,4),a.cyl("#8a9098",.14,.01,.8,r,5.7,0,4)}break;case"manacles":for(let c of[-.8,.8]){a.box("#44464a",.3,.3,.2,c,5.4,-.1);for(let r=0;r<4;r++)a.ring("#55575c",.15,.04,c,5.2-r*.28,.02,r%2?0:1.57,r%2?0:1.57,6);a.ring("#55575c",.26,.06,c,3.95,.05,0,0,8)}break;case"niche":a.box("#3b352d",2.4,3.6,.14,0,2.4,-.12),a.box("#1c1814",2.4,.5,.16,0,5.5,-.11),a.box("#26211b",.35,3.6,.16,-1.05,2.4,-.11),a.box(h,3,.3,.5,0,2.1,.05),a.box(h,.3,3.6,.3,-1.35,2.4,-.05),a.box(h,.3,3.6,.3,1.35,2.4,-.05),a.box(h,3,.35,.4,0,6,0);break;case"mirror":a.box("#b08a3c",2.8,5,.15,0,2,-.1),a.box("#a9bcc4",2.4,4.6,.18,0,2.2,-.09);break;case"lever":a.box("#55575c",.5,1,.2,0,3.6,-.1),a.limb("#8a8e92",[0,4.1,0],[0,5,.7],.07,.06),a.ball("#8a2a22",.14,.14,.14,0,5,.7);break;case"crank":a.box(ue(e,"iron"),1.4,3,1),a.ring(ue(e,"iron"),1.1,.1,0,2.6,.7,0);for(let c of[0,1.05,2.1])a.box(ue(e,"iron"),2.2,.12,.12,0,2.55,.7,0,0,c);break;case"portcullis":{let c=n||10;for(let r=-2;r<=2;r++)a.cyl("#4a4c50",.1,.1,c-1.2,r*.95,1,0,5),a.cyl("#4a4c50",.02,.1,.6,r*.95,.4,0,5);for(let r=2;r<c;r+=1.8)a.box("#4a4c50",4.6,.16,.16,0,r,0);break}case"cage":for(let c=0;c<16;c++){let r=c%4,m=(Math.floor(c/4)-1.5)*1.1,b=[[m,2.2],[m,-2.2],[2.2,m],[-2.2,m]][r];a.cyl("#4a4c50",.07,.07,5,b[0],0,b[1],5)}a.box("#44464a",4.8,.2,4.8),a.box("#44464a",4.8,.2,4.8,0,5,0);break;case"ladder":{let c=Math.max(8,n||10);for(let r of[-.7,.7])a.box(d,.16,c,.16,r,0,0);for(let r=.8;r<c;r+=1)a.box(d,1.4,.12,.12,0,r,0);break}case"gong":for(let c of[-1.4,1.4])a.box("#5e4228",.25,5.6,.25,c,0,0);a.box("#5e4228",3.4,.25,.25,0,5.5,0),a.cyl(ue(e,"bronze"),1.1,1.1,.16,0,3.6,0,16,Math.PI/2);break;case"tent":a.loft(Se(e,"#a08a60"),[[0,0,0,3.7,3.7,.05],[0,.4,0,3.4,3.4,.05],[0,2.4,0,1.9,1.9,.06],[0,4.6,0,.75,.75,.08],[0,6,0,.1,.1]],36,{n:8}),a.t=1;for(let c=0;c<3;c++)a.limb("#6a4a2a",[Math.cos(c*2.1)*.1,5.6,Math.sin(c*2.1)*.1],[Math.cos(c*2.1)*-.5,7,Math.sin(c*2.1)*-.5],.06,.04);a.t=3,$e(a,"#1c1610",[-.8,.02,3.45],[.8,.02,3.45],[0,4,1.18]);break;case"boat":a.box(d,7,.25,1.8,0,.2,0);for(let c of[-1,1])a.box(d,7.4,1.2,.15,0,.35,c*1.05,c*.25);for(let c of[-1,1])a.box(d,.15,1.4,1.8,c*3.7,.35,0,0,0,-c*.4);for(let c of[-1.6,1.4])a.box(f,.8,.12,2.2,c,1.1,0);break;case"cart":a.box(d,5,.25,2.8,0,1.6,0);for(let c of[-1,1]){a.box(d,5,.9,.15,0,1.8,c*1.35);for(let r of[-1.5,1.5])a.ring("#4e3820",1.1,.14,r,1.1,c*1.6,0,0,12)}a.limb(d,[2.5,1.6,0],[5,.4,0],.1,.1);break;case"machine":case"tank":{let c=ue(e,"brass");if(e.t==="tank")a.cyl("#55575c",1.6,1.6,.6,0,0,0,12),a.cyl(Se(e,"#7ab0a8"),1.35,1.35,5,0,.6,0,12),a.cyl("#55575c",1.6,1.6,.5,0,5.6,0,12);else{a.box(T(c,"#000",.35),i?Math.min(i,6):4.4,4,2,0,0,0),a.cyl(c,.7,.7,6,-1.4,0,0,10),a.ring(c,.8,.14,.9,2.7,1.05,0,0,12),a.cyl("#bfe6e6",.4,.4,.12,1,1.3,1,10,1.57);for(let r=0;r<3;r++)a.ball(["#c84a3a","#4ab87a","#d8c04a"][r],.13,.13,.1,-.4+r*.4,3.6,1.02);a.limb(c,[-1.4,5.4,0],[1.6,5,0],.16,.16),a.limb(c,[1.6,5,0],[1.6,4,0],.16,.16)}break}case"orb":a.cyl(ue(e,"brass"),.8,.3,.9,0,0,0,8),a.cyl(ue(e,"brass"),.3,.6,1.6,0,.9,0,8),a.ball(Se(e,"#9ad0e8"),.85,.85,.85,0,3.2,0,2);break;case"crystal":for(let c=0;c<9;c++){let r=c*.7,m=p(.8,3.4)*(c%3?.7:1),b=p(.3,1.2),u=p(.16,.34),g=Se(e,["#a9cfe0","#b8a0d8","#a0d8c0"][Math.floor(s()*2.99)]);a.push(Math.cos(r)*.3,0,Math.sin(r)*.3,0,1,Math.sin(r)*b*.35,-Math.cos(r)*b*.35),a.cyl(g,u,u*.9,m*.8,0,0,0,6),a.cyl(g,u*.9,.01,m*.2,0,m*.8,0,6),a.pop()}break;case"egg":for(let c=0;c<4;c++)a.loft(Se(e,"#c8bca0"),[[Math.cos(c*1.7)*.6,0,Math.sin(c*1.7)*.6,.12,.12],[Math.cos(c*1.7)*.6,.12,Math.sin(c*1.7)*.6,.34,.34],[Math.cos(c*1.7)*.6,.42,Math.sin(c*1.7)*.6,.46,.46],[Math.cos(c*1.7)*.6,.8,Math.sin(c*1.7)*.6,.33,.33],[Math.cos(c*1.7)*.6,1.08,Math.sin(c*1.7)*.6,.1,.1],[Math.cos(c*1.7)*.6,1.1,Math.sin(c*1.7)*.6,.01,.01]],16);break;case"mushroom":for(let c=0;c<7;c++){let r=p(-1.2,1.2),m=p(-1.2,1.2),b=p(.35,2.2),u=Se(e,["#8a5a3a","#a08a70","#7a4a5a"][Math.floor(s()*3)]),g=p(-.1,.1)*b;a.loft("#cfc4a8",[[r,0,m,b*.15,b*.15],[r+g*.3,b*.4,m,b*.09,b*.09],[r+g,b*.95,m,b*.08,b*.08]],10),a.loft(u,[[r+g,b*.9,m,b*.1,b*.1],[r+g,b*.84,m,b*.42,b*.42],[r+g,b*.92,m,b*.45,b*.45],[r+g,b*1.1,m,b*.33,b*.33],[r+g,b*1.2,m,b*.12,b*.12],[r+g,b*1.22,m,.02,.02]],16)}break;case"lichen":case"coral":for(let c=0;c<7;c++)e.t==="lichen"?a.ball(Se(e,["#7a9a5a","#9a9a5a","#5a8a7a"][c%3]),p(.4,1),.07,p(.4,1),p(-2,2),.06,p(-1.4,1.4)):a.limb(Se(e,["#b86a5a","#c89a6a"][c%2]),[p(-.6,.6),0,p(-.4,.4)],[p(-1.6,1.6),p(1,2.8),p(-1,1)],.16,.07,5);break;case"stalagmite":for(let c=0;c<3;c++){let r=p(.4,.9),m=p(1.4,4.4),b=p(-1,1),u=p(-1,1);a.loft("#81776b",[[b,-.2,u,r*1.5,r*1.4],[b,m*.12,u,r,r],[b+.05,m*.4,u,r*.62,r*.6],[b,m*.75,u+.04,r*.3,r*.3],[b,m,u,.05,.05]],14,{rough:.16,ph:c})}break;case"stalactite":{let c=n||10;for(let r=0;r<3;r++){let m=Math.min(p(1,3.6),c-6.5>1?c-6.5:1),b=p(.3,.7),u=p(-1,1),g=p(-1,1);a.loft("#81776b",[[u,c-m-.4,g,.03,.03],[u,c-m*.7,g+.03,b*.3,b*.3],[u,c-m*.3,g,b*.62,b*.6],[u,c+.6,g,b*1.4,b*1.3]],12,{rough:.15,ph:r})}break}case"plant":{let c=["#5c863f","#6c964b","#4d7642"];s()>.5&&(a.t=0,a.loft("#a5673f",[[0,-.1,0,.45,.45],[0,.5,0,.62,.62],[0,.75,0,.72,.72],[0,.85,0,.72,.72],[0,.8,0,.6,.6]],18,{open:1})),a.t=5;for(let r=0;r<(t?5:13);r++){let m=r*2.4,b=p(.4,1.3),u=p(.8,2.6),g=Se(e,c[r%3]);t||a.limb(g,[0,.2,0],[Math.cos(m)*b,u,Math.sin(m)*b],.05,.02),a.leaf(g,1,Math.cos(m)*b,u,Math.sin(m)*b,1.3,1.3,m,-.6,r,0,0,0)}break}case"web":{let c=Math.min(n||10,12);for(let r=0;r<9;r++)a.limb("#c8c8c4",[p(-2.4,2.4),c-p(.2,1),p(-.5,.5)],[p(-2.4,2.4),c-p(3,7),p(-.6,1.4)],.025,.025,3);break}case"rubble":for(let c=0;c<13;c++){let r=p(.14,.8)*(c>8?.45:1);a.rock(T("#8a8376","#6a6056",s()),r,r*.72,r*.9,p(-1.8,1.8),r*.35,p(-1.8,1.8),Math.floor(s()*7))}break;case"bones":a.t=0;for(let c=0;c<(t?5:12);c++){let r=p(0,3.1),m=p(-1.1,1.1),b=p(-1.1,1.1),u=p(.25,.65),g=[m-Math.cos(r)*u,.08,b-Math.sin(r)*u],x=[m+Math.cos(r)*u,.1,b+Math.sin(r)*u];if(a.limb("#cfc5aa",g,x,.045,.04),!t)for(let y of[g,x])a.ball("#cfc5aa",.08,.07,.08,...y)}if(!t)for(let c=0;c<5;c++)a.push(-.5+c*.17,.12,-.6,0,1,0,1.4),a.ring("#cfc5aa",.3,.025,0,0,0,0,0,10),a.pop();oe(a,"skull",.1,.8,"#cfc5aa");break;case"corpse":a.push(0,.45,-2.7,0,1,Math.PI/2*.98),Dt(a,{skin:"#8a8472",cloth:["#4a4038","#5a3a30","#3a4048"][Math.floor(s()*3)],kind:"man",h:5.5}),a.pop();break;case"skeleton":a.push(0,.3,-2.7,0,1,Math.PI/2),Dt(a,{skin:"#d9d0b8",cloth:"#5a4a3a",bone:!0,kind:"skull",h:5.5}),a.pop();break;case"trash":for(let c=0;c<9;c++)a.box(["#6a5a44","#8a7a5a","#4a4038","#7a4a38","#8f8a7f"][c%5],p(.2,.9),p(.04,.2),p(.2,.8),p(-1.4,1.4),0,p(-1.4,1.4),0,p(0,3));break;case"coins":a.t=2,a.loft("#c89c34",[[0,0,0,1.1,1,.12],[0,.14,0,.75,.7,.1],[.05,.26,0,.3,.3,.1],[.05,.28,0,.04,.04]],18,{n:7});for(let c=0;c<(t?10:60);c++){let r=c*2.4,m=Math.sqrt(s())*1.4;a.cyl(s()>.25?"#d8ac3e":"#b8bcc2",.11,.11,.035,Math.cos(r)*m,Math.max(.01,.3-m*.26)+s()*.03,Math.sin(r)*m,9,p(-.5,.5),0,p(-.4,.4))}break;case"spike":for(let c=0;c<3;c++)a.limb("#5a5c60",[p(-.6,.6),0,p(-.6,.6)],[p(-.6,.6),p(1,1.8),p(-.6,.6)],.1,.01,4);break;default:a.box(d,1.5,1.5,1.5)}return a.geo()}function da(e,t,a,s,n,i){let l=e.t;e.t=6;for(let h=0;h<5;h++){let d=h*2.4,f=h?n*.5:0,p=i*(h?.62:1),o=t+Math.cos(d)*f,c=s+Math.sin(d)*f,r=Math.sin(d*2)*n*.3;e.loft(["#ffe2a0","#ff9a34","#ff7a1e","#ffb04a","#ff6a18"][h],[[o,a,c,n*.3,n*.3],[o,a+p*.2,c,n*.42,n*.42],[o+r*.5,a+p*.55,c,n*.24,n*.24],[o+r,a+p,c,.01,.01]],9)}e.t=l}var r1=(function(){var e="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:Nf8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Ecj;abae9Uc;WFbGcjdaeca0Egicl4cifcd4aifae2adfabaifcufai9U2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;uvdDue998Jjjjjbcjd9Rgo8Kjjjjbdndndnadcd4grTmbc:CucbavEhwaohdarhDinadawBdbadclfhdaDcufgDmbkavcd9hmbaeTmbarcdthqcbhkalhxinaohdaxhDarhwinadadydbgmaDydbcL4cFeGc:cufgPamaP9kEBdbaDclfhDadclfhdawcufgwmbkaxaqfhxakcefgkae9hmbxdkkaeTmekarcdthxavce9hhqcbhkindndndnaqmbarTmdc:CuhwalhdarhDinawadydbcL4cFeGc:cufgmawam9kEhwadclfhdaDcufgDmbxdkkdndndndnavPleddbdkarTmlaohdalhDarhwinadcbaDydbcL4cFeGgmc:cufgPaPam0EBdbadclfhdaDclfhDawcufgwmbxikkarTmicbhdarhDindnaladfIdbgsJbbbb9Bmbaoadfas:8cL4cFeGgwc8Aawc8A0Ec:cufBdbkadclfhdaDcufgDmbxdkkarTmdkc:CuhwkcbhdarhminawhDdnavceSmbaoadfydbhDkdndnaladfIdbgscjjj;8iaDai9RcefgPcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:OhDxekcjjjj94hDkabadfaDcFFFiaDcFFFi9iEcFFFrGaPcKtVBdbadclfhdamcufgmmbkkabaxfhbalaxfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a,s=WebAssembly.instantiate(n(e),{}).then(function(r){a=r.instance,a.exports.__wasm_call_ctors(),a.exports.meshopt_encodeVertexVersion(1),a.exports.meshopt_encodeIndexVersion(1)});function n(r){for(var m=new Uint8Array(r.length),b=0;b<r.length;++b){var u=r.charCodeAt(b);m[b]=u>96?u-97:u>64?u-39:u+4}for(var g=0,b=0;b<r.length;++b)m[g++]=m[b]<60?t[m[b]]:(m[b]-60)*64+m[++b];return m.buffer.slice(0,g)}function i(r){if(!r)throw new Error("Assertion failed")}function l(r){return new Uint8Array(r.buffer,r.byteOffset,r.byteLength)}function h(r,m,b,u){var g=a.exports.sbrk,x=g(m.length*4),y=g(b*4),v=new Uint8Array(a.exports.memory.buffer),M=l(m);v.set(M,x),u&&u(x,x,m.length,b);var _=r(y,x,m.length,b);v=new Uint8Array(a.exports.memory.buffer);var w=new Uint32Array(b);new Uint8Array(w.buffer).set(v.subarray(y,y+b*4)),M.set(v.subarray(x,x+m.length*4)),g(x-g(0));for(var E=0;E<m.length;++E)m[E]=w[m[E]];return[w,_]}function d(r,m,b,u){var g=a.exports.sbrk,x=g(b*4),y=g(b*u),v=new Uint8Array(a.exports.memory.buffer);v.set(l(m),y),r(x,y,b,u),v=new Uint8Array(a.exports.memory.buffer);var M=new Uint32Array(b);return new Uint8Array(M.buffer).set(v.subarray(x,x+b*4)),g(x-g(0)),M}function f(r,m,b,u,g,x,y){var v=a.exports.sbrk,M=v(m),_=v(u*g),w=new Uint8Array(a.exports.memory.buffer);w.set(l(b),_);var E=r(M,m,_,u,g,x,y),R=new Uint8Array(E);return R.set(w.subarray(M,M+E)),v(M-v(0)),R}function p(r){for(var m=0,b=0;b<r.length;++b){var u=r[b];m=m<u?u:m}return m}function o(r,m){if(i(m==2||m==4),m==4)return new Uint32Array(r.buffer,r.byteOffset,r.byteLength/4);var b=new Uint16Array(r.buffer,r.byteOffset,r.byteLength/2);return new Uint32Array(b)}function c(r,m,b,u,g,x,y){var v=a.exports.sbrk,M=v(b*u),_=v(b*x),w=new Uint8Array(a.exports.memory.buffer);w.set(l(m),_),r(M,b,u,g,_,y);var E=new Uint8Array(b*u);return E.set(w.subarray(M,M+b*u)),v(M-v(0)),E}return{ready:s,supported:!0,reorderMesh:function(r,m,b){i(r instanceof Uint32Array||r instanceof Int32Array),i(!m||r.length%3==0);var u=m?b?a.exports.meshopt_optimizeVertexCacheStrip:a.exports.meshopt_optimizeVertexCache:void 0;return h(a.exports.meshopt_optimizeVertexFetchRemap,r,p(r)+1,u)},reorderPoints:function(r,m){return i(r instanceof Float32Array),i(r.length%m==0),i(m>=3),d(a.exports.meshopt_spatialSortRemap,r,r.length/m,m*4)},encodeVertexBuffer:function(r,m,b){i(b>0&&b<=256),i(b%4==0);var u=a.exports.meshopt_encodeVertexBufferBound(m,b);return f(a.exports.meshopt_encodeVertexBuffer,u,r,m,b)},encodeVertexBufferLevel:function(r,m,b,u,g){i(b>0&&b<=256),i(b%4==0),i(u>=0&&u<=3),i(g===void 0||g==0||g==1);var x=a.exports.meshopt_encodeVertexBufferBound(m,b);return f(a.exports.meshopt_encodeVertexBufferLevel,x,r,m,b,u,g===void 0?-1:g)},encodeIndexBuffer:function(r,m,b){i(b==2||b==4),i(m%3==0);var u=o(r,b),g=a.exports.meshopt_encodeIndexBufferBound(m,p(u)+1);return f(a.exports.meshopt_encodeIndexBuffer,g,u,m,4)},encodeIndexSequence:function(r,m,b){i(b==2||b==4);var u=o(r,b),g=a.exports.meshopt_encodeIndexSequenceBound(m,p(u)+1);return f(a.exports.meshopt_encodeIndexSequence,g,u,m,4)},encodeGltfBuffer:function(r,m,b,u,g){var x={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return i(x[u]),x[u](r,m,b,2,g===void 0?0:g)},encodeFilterOct:function(r,m,b,u){return i(b==4||b==8),i(u>=2&&u<=16),c(a.exports.meshopt_encodeFilterOct,r,m,b,u,16)},encodeFilterQuat:function(r,m,b,u){return i(b==8),i(u>=4&&u<=16),c(a.exports.meshopt_encodeFilterQuat,r,m,b,u,16)},encodeFilterExp:function(r,m,b,u,g){i(b>0&&b%4==0),i(u>=1&&u<=24);var x={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return i(!g||g in x),c(a.exports.meshopt_encodeFilterExp,r,m,b,u,b,g?x[g]:1)},encodeFilterColor:function(r,m,b,u){return i(b==4||b==8),i(u>=2&&u<=16),c(a.exports.meshopt_encodeFilterColor,r,m,b,u,16)}}})();var c1=(function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",a=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(a)?h(t):h(e),i,l=WebAssembly.instantiate(n,{}).then(function(g){i=g.instance,i.exports.__wasm_call_ctors()});function h(g){for(var x=new Uint8Array(g.length),y=0;y<g.length;++y){var v=g.charCodeAt(y);x[y]=v>96?v-97:v>64?v-39:v+4}for(var M=0,y=0;y<g.length;++y)x[M++]=x[y]<60?s[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,M)}function d(g,x,y,v,M,_,w){var E=g.exports.sbrk,R=v+3&-4,I=E(R*M),S=E(_.length),z=new Uint8Array(g.exports.memory.buffer);z.set(_,S);var N=x(I,v,M,S,_.length);if(N==0&&w&&w(I,R,M),y.set(z.subarray(I,I+v*M)),E(I-E(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var f={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},p={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},o=[],c=0;function r(g){var x={object:new Worker(g),pending:0,requests:{}};return x.object.onmessage=function(y){var v=y.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function m(g){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+u.name+";"+d.toString()+u.toString(),y=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(y),M=o.length;M<g;++M)o[M]=r(v);for(var M=g;M<o.length;++M)o[M].object.postMessage({});o.length=g,URL.revokeObjectURL(v)}function b(g,x,y,v,M){for(var _=o[0],w=1;w<o.length;++w)o[w].pending<_.pending&&(_=o[w]);return new Promise(function(E,R){var I=new Uint8Array(y),S=++c;_.pending+=g,_.requests[S]={resolve:E,reject:R},_.object.postMessage({id:S,count:g,size:x,source:I,mode:v,filter:M},[I.buffer])})}function u(g){var x=g.data;self.ready.then(function(y){if(!x.id)return self.close();try{var v=new Uint8Array(x.count*x.size);d(y,y.exports[x.mode],v,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:l,supported:!0,useWorkers:function(g){m(g)},decodeVertexBuffer:function(g,x,y,v,M){d(i,i.exports.meshopt_decodeVertexBuffer,g,x,y,v,i.exports[f[M]])},decodeIndexBuffer:function(g,x,y,v){d(i,i.exports.meshopt_decodeIndexBuffer,g,x,y,v)},decodeIndexSequence:function(g,x,y,v){d(i,i.exports.meshopt_decodeIndexSequence,g,x,y,v)},decodeGltfBuffer:function(g,x,y,v,M,_){d(i,i.exports[p[M]],g,x,y,v,i.exports[f[_]])},decodeGltfBufferAsync:function(g,x,y,v,M){return o.length>0?b(g,x,y,p[v],f[M]):l.then(function(){var _=new Uint8Array(g*x);return d(i,i.exports[p[v]],_,g,x,y,i.exports[f[M]]),_})}}})();var za=(function(){var e="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a,s=WebAssembly.instantiate(n(e),{}).then(function(v){a=v.instance,a.exports.__wasm_call_ctors()});function n(v){for(var M=new Uint8Array(v.length),_=0;_<v.length;++_){var w=v.charCodeAt(_);M[_]=w>96?w-97:w>64?w-39:w+4}for(var E=0,_=0;_<v.length;++_)M[E++]=M[_]<60?t[M[_]]:(M[_]-60)*64+M[++_];return M.buffer.slice(0,E)}function i(v){if(!v)throw new Error("Assertion failed")}function l(v){return new Uint8Array(v.buffer,v.byteOffset,v.byteLength)}function h(v,M,_,w){var E=a.exports.sbrk,R=E(_*4),I=E(_*w*4),S=new Uint8Array(a.exports.memory.buffer);S.set(l(M),I),v(R,I,_,w*4),S=new Uint8Array(a.exports.memory.buffer);var z=new Uint32Array(_);return new Uint8Array(z.buffer).set(S.subarray(R,R+_*4)),E(R-E(0)),z}function d(v,M,_){var w=a.exports.sbrk,E=w(M.length*4),R=w(_*4),I=new Uint8Array(a.exports.memory.buffer),S=l(M);I.set(S,E);var z=v(R,E,M.length,_);I=new Uint8Array(a.exports.memory.buffer);var N=new Uint32Array(_);new Uint8Array(N.buffer).set(I.subarray(R,R+_*4)),w(E-w(0));for(var D=0;D<M.length;++D)M[D]=N[M[D]];return[N,z]}function f(v){for(var M=0,_=0;_<v.length;++_){var w=v[_];M=M<w?w:M}return M}function p(v,M,_,w,E,R,I,S,z){var N=a.exports.sbrk,D=N(4),L=N(_*4),P=N(E*R),F=N(_*4),V=new Uint8Array(a.exports.memory.buffer);V.set(l(w),P),V.set(l(M),F);var O=v(L,F,_,P,E,R,I,S,z,D);V=new Uint8Array(a.exports.memory.buffer);var C=new Uint32Array(O);l(C).set(V.subarray(L,L+O*4));var H=new Float32Array(1);return l(H).set(V.subarray(D,D+4)),N(D-N(0)),[C,H[0]]}function o(v,M,_,w,E,R,I,S,z,N,D,L,P){var F=a.exports.sbrk,V=F(4),O=F(_*4),C=F(E*R),H=F(E*S),J=F(z.length*4),G=F(_*4),k=N?F(E):0,fe=new Uint8Array(a.exports.memory.buffer);fe.set(l(w),C),fe.set(l(I),H),fe.set(l(z),J),fe.set(l(M),G),N&&fe.set(l(N),k);var he=v(O,G,_,C,E,R,H,S,J,z.length,k,D,L,P,V);fe=new Uint8Array(a.exports.memory.buffer);var le=new Uint32Array(he);l(le).set(fe.subarray(O,O+he*4));var et=new Float32Array(1);return l(et).set(fe.subarray(V,V+4)),F(V-F(0)),[le,et[0]]}function c(v,M,_,w,E,R,I,S,z,N,D,L,P){var F=a.exports.sbrk,V=F(4),O=F(E*R),C=F(E*S),H=F(z.length*4),J=F(_*4),G=N?F(E):0,k=new Uint8Array(a.exports.memory.buffer);k.set(l(w),O),k.set(l(I),C),k.set(l(z),H),k.set(l(M),J),N&&k.set(l(N),G);var fe=v(J,_,O,E,R,C,S,H,z.length,G,D,L,P,V);k=new Uint8Array(a.exports.memory.buffer),l(M).set(k.subarray(J,J+fe*4)),l(w).set(k.subarray(O,O+E*R)),l(I).set(k.subarray(C,C+E*S));var he=new Float32Array(1);return l(he).set(k.subarray(V,V+4)),F(V-F(0)),[fe,he[0]]}function r(v,M,_,w){var E=a.exports.sbrk,R=E(_*w),I=new Uint8Array(a.exports.memory.buffer);I.set(l(M),R);var S=v(R,_,w);return E(R-E(0)),S}function m(v,M,_,w,E,R,I,S){var z=a.exports.sbrk,N=z(S*4),D=z(_*w),L=E?z(_*R):0,P=new Uint8Array(a.exports.memory.buffer);P.set(l(M),D),E&&P.set(l(E),L);var F=v(N,D,_,w,L,R,I,S);P=new Uint8Array(a.exports.memory.buffer);var V=new Uint32Array(F);return l(V).set(P.subarray(N,N+F*4)),z(N-z(0)),V}function b(v,M,_,w,E,R,I,S,z){var N=a.exports.sbrk,D=N(4),L=N(_*4),P=N(E*R),F=N(_*4),V=I?N(E):0,O=new Uint8Array(a.exports.memory.buffer);O.set(l(w),P),O.set(l(M),F),I&&O.set(l(I),V);var C=v(L,F,_,P,E,R,V,S,z,D);O=new Uint8Array(a.exports.memory.buffer);var H=new Uint32Array(C);l(H).set(O.subarray(L,L+C*4));var J=new Float32Array(1);return l(J).set(O.subarray(D,D+4)),N(D-N(0)),[H,J[0]]}function u(v,M,_,w,E,R,I){var S=a.exports.sbrk,z=S(_*4),N=S(E*R),D=S(_*4),L=new Uint8Array(a.exports.memory.buffer);L.set(l(w),N),L.set(l(M),D);var P=v(z,D,_,N,E,R,I);L=new Uint8Array(a.exports.memory.buffer);var F=new Uint32Array(P);return l(F).set(L.subarray(z,z+P*4)),S(z-S(0)),F}function g(v,M,_,w,E,R){var I=a.exports.sbrk,S=I(_.byteLength),z=I(M.byteLength),N=new Uint8Array(a.exports.memory.buffer);N.set(l(_),S),N.set(l(M),z);var D=_.byteLength/w,L=v(0,0,z,M.length,S,D,w,E,R),P=I(L*9*4),F=v(P,L,z,M.length,S,D,w,E,R);i(F<=L),N=new Uint8Array(a.exports.memory.buffer);var V=new Float32Array(F*9);return l(V).set(N.subarray(P,P+V.byteLength)),I(S-I(0)),V}var x={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},y={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:s,supported:!0,compactMesh:function(v){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0);var M=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),_=d(a.exports.meshopt_optimizeVertexFetchRemap,M,f(v)+1);if(v!==M)for(var w=0;w<M.length;++w)v[w]=M[w];return _},generatePositionRemap:function(v,M){return i(v instanceof Float32Array),i(v.length%M==0),i(M>=3),h(a.exports.meshopt_generatePositionRemap,v,v.length/M,M)},simplify:function(v,M,_,w,E,R){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w>=0&&w<=v.length),i(w%3==0),i(E>=0);for(var I=0,S=0;S<(R?R.length:0);++S)i(R[S]in x),I|=x[R[S]];var z=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),N=p(a.exports.meshopt_simplify,z,v.length,M,M.length/_,_*4,w,E,I);return N[0]=v instanceof Uint32Array?N[0]:new v.constructor(N[0]),N},simplifyWithAttributes:function(v,M,_,w,E,R,I,S,z,N){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w instanceof Float32Array),i(w.length==E*(M.length/_)),i(E>=0),i(I==null||I instanceof Uint8Array),i(I==null||I.length==M.length/_),i(S>=0&&S<=v.length),i(S%3==0),i(z>=0),i(Array.isArray(R)),i(E>=R.length),i(R.length<=32);for(var D=0;D<R.length;++D)i(R[D]>=0);for(var L=0,D=0;D<(N?N.length:0);++D)i(N[D]in x),L|=x[N[D]];var P=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),F=o(a.exports.meshopt_simplifyWithAttributes,P,v.length,M,M.length/_,_*4,w,E*4,new Float32Array(R),I,S,z,L);return F[0]=v instanceof Uint32Array?F[0]:new v.constructor(F[0]),F},simplifyWithUpdate:function(v,M,_,w,E,R,I,S,z,N){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w instanceof Float32Array),i(w.length==E*(M.length/_)),i(E>=0),i(I==null||I instanceof Uint8Array),i(I==null||I.length==M.length/_),i(S>=0&&S<=v.length),i(S%3==0),i(z>=0),i(Array.isArray(R)),i(E>=R.length),i(R.length<=32);for(var D=0;D<R.length;++D)i(R[D]>=0);for(var L=0,D=0;D<(N?N.length:0);++D)i(N[D]in x),L|=x[N[D]];var P=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),F=c(a.exports.meshopt_simplifyWithUpdate,P,v.length,M,M.length/_,_*4,w,E*4,new Float32Array(R),I,S,z,L);if(v!==P)for(var D=0;D<F[0];++D)v[D]=P[D];return F},getScale:function(v,M){return i(v instanceof Float32Array),i(v.length%M==0),i(M>=3),r(a.exports.meshopt_simplifyScale,v,v.length/M,M*4)},simplifyPoints:function(v,M,_,w,E,R){return i(v instanceof Float32Array),i(v.length%M==0),i(M>=3),i(_>=0&&_<=v.length/M),w?(i(w instanceof Float32Array),i(w.length%E==0),i(E>=3),i(v.length/M==w.length/E),m(a.exports.meshopt_simplifyPoints,v,v.length/M,M*4,w,E*4,R||0,_)):m(a.exports.meshopt_simplifyPoints,v,v.length/M,M*4,void 0,0,0,_)},simplifySloppy:function(v,M,_,w,E,R){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w==null||w instanceof Uint8Array),i(w==null||w.length==M.length/_),i(E>=0&&E<=v.length),i(E%3==0),i(R>=0);var I=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),S=b(a.exports.meshopt_simplifySloppy,I,v.length,M,M.length/_,_*4,w,E,R);return S[0]=v instanceof Uint32Array?S[0]:new v.constructor(S[0]),S},simplifyPrune:function(v,M,_,w){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w>=0);var E=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),R=u(a.exports.meshopt_simplifyPrune,E,v.length,M,M.length/_,_*4,w);return R=v instanceof Uint32Array?R:new v.constructor(R),R},remesh:function(v,M,_,w,E){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w>=4&&w<=256);for(var R=0,I=0;I<(E?E.length:0);++I)i(E[I]in y),R|=y[E[I]];var S=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v);return g(a.exports.meshopt_remesh,S,M,_*4,w,R)}}})();var d1=(function(){var e="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgza80a8Z:tg8XaUa83:tg8YNa8YaBa81:tg8ZNa8Za8XNMMUdbazaYfaPIdyaPIdK:tg8XaPIdaaPIdz:tg8YNa8YaPId8KaPIdC:tg8ZNa8Za8XNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a,s=WebAssembly.instantiate(n(e),{}).then(function(b){a=b.instance,a.exports.__wasm_call_ctors()});function n(b){for(var u=new Uint8Array(b.length),g=0;g<b.length;++g){var x=b.charCodeAt(g);u[g]=x>96?x-97:x>64?x-39:x+4}for(var y=0,g=0;g<b.length;++g)u[y++]=u[g]<60?t[u[g]]:(u[g]-60)*64+u[++g];return u.buffer.slice(0,y)}function i(b){if(!b)throw new Error("Assertion failed")}function l(b){return new Uint8Array(b.buffer,b.byteOffset,b.byteLength)}var h=48,d=16;function f(b,u){var g=b.meshlets[u*4+0],x=b.meshlets[u*4+1],y=b.meshlets[u*4+2],v=b.meshlets[u*4+3];return{vertices:b.vertices.subarray(g,g+y),triangles:b.triangles.subarray(x,x+v*3)}}function p(b,u,g,x,y,v,M,_,w,E){var R=a.exports.sbrk,I=a.exports.meshopt_buildMeshletsBound(u.length,v,M),S=R(I*d),z=R(u.length*4),N=R(u.length),D=R(u.byteLength),L=R(g.byteLength),P=new Uint8Array(a.exports.memory.buffer);P.set(l(u),D),P.set(l(g),L);var F=b(S,z,N,D,u.length,L,x,y,v,M,_,w,E);P=new Uint8Array(a.exports.memory.buffer);for(var V=P.subarray(S,S+F*d),O=new Uint32Array(V.buffer,V.byteOffset,V.byteLength/4).slice(),C=0;C<F;++C){var H=O[C*4+0],J=O[C*4+1],x=O[C*4+2],G=O[C*4+3];a.exports.meshopt_optimizeMeshlet(z+H*4,N+J,G,x)}var k=F?O[(F-1)*4+0]+O[(F-1)*4+2]:0,fe=F?O[(F-1)*4+1]+O[(F-1)*4+3]*3:0,he={meshlets:O,vertices:new Uint32Array(P.buffer,z,k).slice(),triangles:new Uint8Array(P.buffer,N,fe).slice(),meshletCount:F};return R(S-R(0)),he}function o(b){var u=new Float32Array(a.exports.memory.buffer,b,h/4);return{centerX:u[0],centerY:u[1],centerZ:u[2],radius:u[3],coneApexX:u[4],coneApexY:u[5],coneApexZ:u[6],coneAxisX:u[7],coneAxisY:u[8],coneAxisZ:u[9],coneCutoff:u[10]}}function c(b,u,g,x){var y=a.exports.sbrk,v=[],M=y(u.byteLength),_=y(b.vertices.byteLength),w=y(b.triangles.byteLength),E=y(h),R=new Uint8Array(a.exports.memory.buffer);R.set(l(u),M),R.set(l(b.vertices),_),R.set(l(b.triangles),w);for(var I=0;I<b.meshletCount;++I){var S=b.meshlets[I*4+0],z=b.meshlets[I*4+1],N=b.meshlets[I*4+3];a.exports.meshopt_computeMeshletBounds(E,_+S*4,w+z,N,M,g,x),v.push(o(E))}return y(M-y(0)),v}function r(b,u,g,x){var y=a.exports.sbrk,v=y(h),M=y(b.byteLength),_=y(u.byteLength),w=new Uint8Array(a.exports.memory.buffer);w.set(l(b),M),w.set(l(u),_),a.exports.meshopt_computeClusterBounds(v,M,b.length,_,g,x);var E=o(v);return y(v-y(0)),E}function m(b,u,g,x,y){var v=a.exports.sbrk,M=v(h),_=v(b.byteLength),w=x?v(x.byteLength):0,E=new Uint8Array(a.exports.memory.buffer);E.set(l(b),_),x&&E.set(l(x),w),a.exports.meshopt_computeSphereBounds(M,_,u,g,w,x?y:0);var R=o(M);return v(M-v(0)),R}return{ready:s,supported:!0,buildMeshlets:function(b,u,g,x,y,v){i(b.length%3==0),i(u instanceof Float32Array),i(u.length%g==0),i(g>=3),i(x>=3&&x<=256),i(y>=1&&y<=512),v=v||0;var M=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b);return p(a.exports.meshopt_buildMeshletsFlex,M,u,u.length/g,g*4,x,y,y,v,0)},buildMeshletsFlex:function(b,u,g,x,y,v,M,_){i(b.length%3==0),i(u instanceof Float32Array),i(u.length%g==0),i(g>=3),i(x>=3&&x<=256),i(y>=1&&v<=512),i(y<=v),M=M||0,_=_||0;var w=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b);return p(a.exports.meshopt_buildMeshletsFlex,w,u,u.length/g,g*4,x,y,v,M,_)},buildMeshletsSpatial:function(b,u,g,x,y,v,M){i(b.length%3==0),i(u instanceof Float32Array),i(u.length%g==0),i(g>=3),i(x>=3&&x<=256),i(y>=1&&v<=512),i(y<=v),M=M||0;var _=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b);return p(a.exports.meshopt_buildMeshletsSpatial,_,u,u.length/g,g*4,x,y,v,M)},extractMeshlet:function(b,u){return i(u>=0&&u<b.meshletCount),f(b,u)},computeClusterBounds:function(b,u,g){i(b.length%3==0),i(b.length/3<=512),i(u instanceof Float32Array),i(u.length%g==0),i(g>=3);var x=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b);return r(x,u,u.length/g,g*4)},computeMeshletBounds:function(b,u,g){return i(u instanceof Float32Array),i(u.length%g==0),i(g>=3),c(b,u,u.length/g,g*4)},computeSphereBounds:function(b,u,g,x){return i(b instanceof Float32Array),i(b.length%u==0),i(u>=3),i(!g||g instanceof Float32Array),i(!g||g.length%x==0),i(!g||x>=1),i(!g||b.length/u==g.length/x),x=x||0,m(b,b.length/u,u*4,g,x*4)}}})();var b1=(function(){var e="b9H79Tebbbe9vx9Geueu9Geub9Gbb9Gkuuuuuuuuuuub9Gouuuuuub9Gwuuuuuu9999b9Giuuueu9Ge98e999Gvuuuuueu9Gd99ueu9Ge99e999Gd98ue98isPdilvboberrwDqklve9Weiiviebeoweuecj:Gdkr9Avo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbK9TW79O9V9Wt9F9NW9UWV9HtW9u9H9U9NW9Ut7beL9TW79O9V9Wt9F9NW9UWV9HtW9o9VV9T9H27bil79IV9RblDwebcekdorq;X9PPdbk;e8EvHuw99euv99wu8Jjjjjbc;Wb9Rgk8Kjjjjbakcxfcbc;Kbz:fjjjb8AakcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgxBdxakceBd2adci9Uhmalcd4alfhPcehsinasgzcethsazaP6mbkakcuazcdtgsazcFFFFi0Ecbyd:W:2:cjbHjjjjbbgPBdzakcdBd2aPcFeasz:fjjjbhHaDcd4hOarcd4hAavcd4hCdnalTmbazcufhrcbhvindndnaHcbaiavaC2cdtfgzydlgDaDcjjjj94SEgPcH4cbaoavaA2cdtfgsydlgXcs4aXcjjjj94SE7aP7c:F:b:DD2cbazydbgQaQcjjjj94SEgPcH4cbasydbgLcs4aLcjjjj94SE7aP7c;D;O:B8J27cbazydwgKaKcjjjj94SEgzcH4cbasydwgYcs4aYcjjjj94SE7az7c:3F;N8N27awavaO2cdtfgzydlg8AazydbgE7cFFFFrGgzcm4az7c:fjjK27arGgPcdtfgzydbgscuSmba8A::h3aE::h5aY::h8EaX::h8FaL::haaK::hhaD::hgaQ::h8JcehDinaDhzdnaiasaC2cdtfgDIdba8J9CmbaDIdlag9CmbaDIdwah9CmbaoasaA2cdtfgDIdbaa9CmbaDIdla8F9CmbaDIdwa8E9CmbawasaO2cdtfgDIdba59CmbaDIdla39BmikazcefhDaHaPazfarGgPcdtfgzydbgscu9hmbkkazavBdbavhskaxavcdtfasBdbavcefgval9hmbkkcbhPaHcbyd:0:2:cjbH:bjjjbbakceBd2ak9cb83ibakaeadaxalakcxfz:cjjjbcuamcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbh8Kakcxfakyd2gKcdtfa8KBdbakaKcefgYBd2dnadci6mbaehsa8KhzamhvindndnaeTmbascwfydbhDasclfydbhHasydbhrxekaPcdfhDaPcefhHaPhrkJbbbbh8JJbbbbJbbbbJbbbbJbbbbJbbjZJbbj:;awaHaO2cdtfgXIdbawaraO2cdtfgQIdbga:tawaDaO2cdtfgLIdlaQIdlgh:tggNaXIdlah:tghaLIdbaa:tN:tgaJbbbb9EEaaJbbbb9BEg5aiaraC2cdtfgrIdwgaaiaHaC2cdtfgHIdwg39BEa5arIdlg8FaHIdlg8L9BEa5arIdbg8EaHIdbg8M9BEg5aaaiaDaC2cdtfgDIdwg8N9BEa5a8FaDIdlgy9BEa5a8EaDIdbg8P9BEg5a3a8N9BEa5a8Lay9BEa5a8Ma8P9BEh5dnaga3aa:tNaha8Naa:tN:tgaaaNaga8Ma8E:tNaha8Pa8E:tN:tg8Ea8ENaga8La8F:tNahaya8F:tN:tggagNMMghJbbbb9Bmba5ah:r:vh8Jkazcxfa5Udbazcwfaaa8JNUdbazclfaga8JNUdbaza8Ea8JNUdbascxfhsazczfhzaPcifhPavcufgvmbkkcbhzakcxfaYcdtfcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdbakaKcdfgPBd2dnadTmbaDhsinasazBdbasclfhsadazcefgz9hmbkkakcxfaPcdtfcuamcdtadcFFFF970Ecbyd:W:2:cjbHjjjjbbgvBdbakaKcifgzBd2akcxfazcdtfamcbyd:W:2:cjbHjjjjbbgYBdbakaKclfBd2dnadci6mba8KcxfhsavhPcbhzinaPazBdbaYazfcdcbasIdbg8JJbbbb9DEa8JJbbbb9EV86bbaPclfhPasczfhsamazcefgz9hmbkkdnalTmbcbhIakydlh8Rakydbh8SinaIcdthzdna8SaIcefgIcdtfydbgsa8SazfydbgzSmbasaz9RhQa8RazcdtfhLcbhRinaLaRcdtfg8Uydbgzcd4g8Vci2g8WazciGcdtgsyd:e:G:cjbfhza8Wasydj:G:cjbfhsdnaeTmbaeazcdtfydbhzaeascdtfydbhskdnaRcefgRaQ9pmbaxazcdtfydbhKaxascdtfydbhEaYa8Vfh8Aava8Vcdtfh8XaRhwinaLawcdtfgXydbgzcd4gsci2gOazciGcdtgzyd:e:G:cjbfhPaOazydj:G:cjbfhzdnaeTmbaeaPcdtfydbhPaeazcdtfydbhzkdndnaxazcdtfydbaKSmbaxaPcdtfydbaE9hmekaYasfRbbgza8ARbbgPVciSmbdnazaPGmba8VhPdna8Va8XydbgzSmba8XhHinaHavazgPcdtfgrydbgzBdbarhHaPaz9hmbkkdnasavascdtfgHydbgzSmbinaHavazgscdtfgrydbgzBdbarhHasaz9hmbkkaPasSmbaYasfgHRbbaYaPfgzRbbVciSmeavascdtfaPBdbazazRbbaHRbbV86bbkdna8UydbciGa8WfgsaDascdtfgPydbgzSmbinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkdnaXydbciGaOfgPaDaPcdtfgHydbgzSmbinaHaDazgPcdtfgrydbgzBdbarhHaPaz9hmbkkasaPSmbaDaPcdtfasBdbkawcefgwaQ9hmbkkaRaQ9hmbkkaIal9hmbkkdnadTmbcbhrinarhsdnaraDarcdtfgwydbgzSmbawhPinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkawasBdbarcefgrad9hmbkcbh8Vabcbadcltz:fjjjbhQdnadci6mbaqceGhKaDhLaeh8Acbh8Windna8Ka8WcltfgPIdxJbbbb9Bmbaea8Wci2gEcdtfhXcbhsa8VhwinaQaLasfydbcltfhzdndnaeTmba8AasfydbhHaXasc:e:G:cjbfydbcdtfydbhOaXascj:G:cjbfydbcdtfydbhxxekasc:e:G:cjbfydbaEfhOascj:G:cjbfydbaEfhxawhHkazaPIdbghaoaHaA2cdtfgrIdbg8JaPIdwg8EarIdwggNaha8JNaPIdlg5arIdlghNMMgaN:tg8FJbbbbJbbjZa8EagaaN:tg8Ea8ENa8Fa8FNa5ahaaN:tgaaaNMMg8F:r:va8FJbbbb9BEJ;As6nJbbjZaiaxaC2cdtfgrIdwaiaHaC2cdtfgHIdwg3:tg8Faga8FagNarIdbaHIdbg8L:tg8Ma8JNaharIdlaHIdlg8N:tgyNMMg8FN:tg5aiaOaC2cdtfgHIdwa3:tg3aga3agNaHIdba8L:tg8Pa8JNahaHIdla8N:tg8NNMMg3N:tggNa8Ma8Ja8FN:tg8La8Pa8Ja3N:tg8JNayaha8FN:tg8Fa8Naha3N:tghNMMJbbbbJbbjZa5a5Na8La8LNa8Fa8FNMMagagNa8Ja8JNahahNMMNg8J:rgg:va8JJbbbb9BENgh:lg8Ja8JJbbjZ9EEg8Ja8JJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZa8J:t:rNg8J:ta8JahJbbbb9DENg8Jaga8JNaKEg8JNazIdbMUdbazaaa8JNazIdlMUdlaza8Ea8JNazIdwMUdwawcefhwasclfgscx9hmbkkaLcxfhLa8Acxfh8Aa8Vcifh8Va8Wcefg8Wam9hmbkcbhrinarhsdnaravarcdtfgPydbgzSmbinaPavazgscdtfgHydbgzBdbaHhPasaz9hmbkkaQarc8W2fgzc3fJbbjZJbbj:;aYasfRbbceGEg8JUdbazc8Sfa8JUdbaza8JUdxarcefgram9hmbkkaqcdGhvcbhsaDhPaQhzindnasaPydb9hmbdndnazcwfgHIdbg8Ja8JNazIdbggagNazclfgrIdbghahNMMgaJbbbb9BmbaHa8JJbbjZaa:r:vgaNUdbarahaaNUdbazagaaNg8JUdbxekaHa8JJbbbbNUdbarahJbbbbNUdbazagJbbbbNg8JUdba8JJbbjZavEh8Jkaza8JUdbkaPclfhPazczfhzadascefgs9hmbkcbhzaQhsindnazaDydbgPSmbasaQaPcltfgPydwBdwasaP8Pdb83dbkaDclfhDasczfhsadazcefgz9hmbkkdnakyd2gsTmbascdtakcxffc98fhzinazydbcbyd:0:2:cjbH:bjjjbbazc98fhzascufgsmbkkakc;Wbf8Kjjjjbk;:levucualcefgocdtaocFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdbcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdlabydbclfcbalcdtz:fjjjbhoadci9UhwdnadTmbdnaeTmbaehvadhrinaoaiavydbcdtfydbcdtfgDaDydbcefBdbavclfhvarcufgrmbxdkkadhraihvinaoavydbcdtfgDaDydbcefBdbavclfhvarcufgrmbkkdnalTmbcbhraohvinavydbhDavarBdbavclfhvaDarfhralcufglmbkkdnadci6mbabydlhrcbhlcdhvindndnaeTmbaiaealfgqydbcdtfhDaiaqcwfydbcdtfhdaiaqclfydbcdtfhqxekaialfgDcwfhdaDclfhqkadydbhdaqydbhqaoaDydbcdtfgDaDydbgDcefBdbaraDcdtfavc9:fBdbaoaqcdtfgDaDydbgDcefBdbaraDcdtfavcufBdbaoadcdtfgDaDydbgDcefBdbaraDcdtfavBdbalcxfhlavclfhvawcufgwmbkkabydbcbBdbk:SEvxui99duv99xu8Jjjjjbc;Wb9Rgw8Kjjjjbawcxfcbc;Kbz:fjjjb8AawcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdxawceBd2adci9Uhqalcd4alfhkaoz:mjjjbhocehxinaxgmcethxamak6mbkawcuamcdtgxamcFFFFi0Ecbyd:W:2:cjbHjjjjbbgkBdzawcdBd2akcFeaxz:fjjjbhPavcd4hsdnalTmbamcufhzcbhHindndnaPcbaiaHas2cdtfgmydlgvavcjjjj94SEgxcH4ax7c:F:b:DD2cbamydbgOaOcjjjj94SEgxcH4ax7c;D;O:B8J27cbamydwgAaAcjjjj94SEgmcH4am7c:3F;N8N27azGgkcdtfgmydbgxcuSmbaA::hCav::hXaO::hQcehvinavhmdnaiaxas2cdtfgvIdbaQ9CmbavIdlaX9CmbavIdwaC9BmikamcefhvaPakamfazGgkcdtfgmydbgxcu9hmbkkamaHBdbaHhxkaDaHcdtfaxBdbaHcefgHal9hmbkkcbhkaPcbyd:0:2:cjbH:bjjjbbawceBd2aw9cb83ibawaeadaDalawcxfz:cjjjbcuaqcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbhLawcxfawyd2gKcdtfaLBdbawaKcefgOBd2dnadci6mbaehxaLhmaqhHindndnaeTmbaxcwfydbhzaxclfydbhvaxydbhPxekakcdfhzakcefhvakhPkJbbbbhQdnaiavas2cdtfgvIdbaiaPas2cdtfgPIdbgX:tgYaiazas2cdtfgzIdlaPIdlgC:tg8ANavIdlaC:tgCazIdbaX:tgEN:tgXaXNaCazIdwaPIdwg3:tg5NavIdwa3:tg3a8AN:tgCaCNa3aENaYa5N:tgYaYNMMg8AJbbbb9BmbJbbjZa8A:r:vhQkamcxfa8AJbbbb9CBdbamcwfaXaQNUdbamclfaYaQNUdbamaCaQNUdbaxcxfhxamczfhmakcifhkaHcufgHmbkkcbhmawcxfaOcdtfcuadcdtg8EadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgvBdbawaKcdfg8FBd2dnadTmbavhxinaxamBdbaxclfhxadamcefgm9hmbkkdnalTmbcbhaawydlhhawydbhginaacdthmdnagaacefgacdtfydbgxagamfydbgmSmbaxam9RhAahamcdtfh8Jcbh8Kina8Ja8Kcdtfg8Lydbgmcd4gkci2g8MamciGcdtgxyd:e:G:cjbfhma8Maxydj:G:cjbfhxdnaeTmbaeamcdtfydbhmaeaxcdtfydbhxkdna8Kcefg8KaA9pmbaLakcltfhOaDamcdtfydbh8NaDaxcdtfydbhya8KhHina8JaHcdtfg8Pydbgmcd4gkci2gzamciGgPcdtgmyd:e:G:cjbfhxazamydj:G:cjbfhmdnaeTmbaeaxcdtfydbhxaeamcdtfydbhmkdndnaDamcdtfydba8NSmbaDaxcdtfydbay9hmekaOIdwaLakcltfgmIdwNaOIdbamIdbNaOIdlamIdlNMMao9ETmbaOydxamydx9hmbdna8LydbciGa8MfgxavaxcdtfgkydbgmSmbinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbka8PydbciGhPkdnaPazfgkavakcdtfgPydbgmSmbinaPavamgkcdtfgzydbgmBdbazhPakam9hmbkkaxakSmbavakcdtfaxBdbkaHcefgHaA9hmbkka8KaA9hmbkkaaal9hmbkkdndndnadTmbcbhzinazhxdnazavazcdtfgHydbgmSmbaHhkinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbkkaHaxBdbazcefgzad9hmbkcbh8Mabcbadcx2z:fjjjbh8Padcd9nmeavhAaeh8NcbhyinaLaycltfhkaeayci2g8JcdtfhDcbhxa8MhHina8PaAaxfydbcx2fhmdndnaeTmba8NaxfydbhzaDaxc:e:G:cjbfydbcdtfydbhOaDaxcj:G:cjbfydbcdtfydbhPxekaxc:e:G:cjbfydba8JfhOaxcj:G:cjbfydba8JfhPaHhzkamakIdbaiaPas2cdtfgPIdwaiazas2cdtfgzIdwgC:tgoaoNaPIdbazIdbgY:tgQaQNaPIdlazIdlg8A:tgXaXNMMaiaOas2cdtfgPIdwaC:tgCaCNaPIdbaY:tgYaYNaPIdla8A:tg8Aa8ANMMNgE:rg3J;As6nJbbjZaoaCNaQaYNaXa8ANMMJbbbbJbbjZa3:vaEJbbbb9BENgQ:lgoaoJbbjZ9EEgoaoJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZao:t:rNgo:taoaQJbbbb9DENgoNamIdbMUdbamakIdlaoNamIdlMUdlamakIdwaoNamIdwMUdwaHcefhHaxclfgxcx9hmbkaAcxfhAa8Ncxfh8Na8Mcifh8MaycefgyaqSmdxbkkabcbadcx2z:fjjjb8Axekcbhxavhka8Phmindnaxakydb9hmbJbbbbhodnamcwfgPIdbgQaQNamIdbgXaXNamclfgzIdbgCaCNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaQaoNUdbazaCaoNUdbamaXaoNUdbkakclfhkamcxfhmadaxcefgx9hmbkkdnarJbbbb9ETmbawcxfa8Fcdtfcuadcltg8Pa8EcFFFFi0Ecbyd:W:2:cjbHjjjjbbg8JBdbdndnar:ngo:lJbbb9p9DTmbao:Ohmxekcjjjj94hmkaKcifh8Famce9imbamcqamcq9iEh8Nadci6hLcbhAina8Jcba8Pz:fjjjbhPdnaLmbcbhDavhOinavaDcx2fhecbhxinabaOaxfydbgzcx2fgmIdwhoabaeaxcj:G:cjbfydbcdtfydbgHcx2fgkIdwhQamIdbhXakIdbhCamIdlhYakIdlh8AaPazcltfgmamIdxJbbjZMUdxamamIdbaCaX:taoaQNaXaCNaYa8ANMMgXaXNJbbbbaXJbbbb9EEgXNgCMUdbamamIdla8AaY:taXNgYMUdlamaQao:taXNgoamIdwMUdwaPaHcltfgmamIdxJbbjZMUdxamamIdbaC:tUdbamamIdlaY:tUdlamamIdwao:tUdwaxclfgxcx9hmbkaOcxfhOaDcefgDaq9hmbkkdnadTmbaraA:Z:tgoJbbjZaoJbbjZ9DEJbbbZNh8AcbhxavhkabhzaPhmindnaxakydb9hmbamcxfIdbgQJbbbb9ETmbJbbbbhodnamcwfIdba8AaQ:vgQNazcwfgPIdbMgXaXNamIdbaQNazIdbMgCaCNamclfIdbaQNazclfgHIdbMgQaQNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaXaoNUdbaHaQaoNUdbazaCaoNUdbkakclfhkazcxfhzamczfhmadaxcefgx9hmbkkaAcefgAa8N9hmbkkdnadTmbcbhmabhxindnamavydbgkSmbaxabakcx2fgkydwBdwaxak8Pdb83dbkavclfhvaxcxfhxadamcefgm9hmbkkdna8FTmba8Fcdtawcxffc98fhminamydbcbyd:0:2:cjbH:bjjjbbamc98fhma8Fcufg8Fmbkkawc;Wbf8Kjjjjbk9teiucbcbyd:4:2:cjbgeabcifc98GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:4:2:cjbgeabcrfc94GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:4:2:cjbge9Rcifc98GaefgbBd:4:2:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk9pee98abab:Igbabab:Ige:Iab9e9P9q;U;G9c:t;58::I9e8N8Es;O:h;a9w:;:G:Iae9e9c86v;H9t9v:LZ:Iab9e:b9ExpFF;F:;:I9ebbbbbb;WZ:G:G:G:2k0ed98ababab:Ige:Igdaeae:I:Iae9e:NS87:m:h;n;g8::I9et;N;k;I;5bI:;:G:Iadae9e:Y;79U:jzH:bZ:I9e93:S;l9u9v9v;f:;:G:Iab:G:G:2k:K8Flqud98zul988Jjjjjbc:Wl9Rgv8Kjjjjbcbhoadc99fcK9Tgrcbarcb9kEgwc9O2adfhDdnalcdtc:q:G:cjbfydbgqaicufgkfgdcb9imbawak9RhxdnadTmbaqaifgdceGhmawcdtaicdt9Rc:O:G:cjbfhradc9:GhPavc;adfhdcbhoin9ebbbbbbbbhs9ebbbbbbbbhzdnaxaofgHcb9imbarc98fydb:3hzkadaz85ibdnaHcu9imbarydb:3hskadcwfas85ibadczfhdarcwfhraPaocdfgo9hmbkamTmeaxaofhxkdndnaxcb9omb9ebbbbbbbbhzxekaxcdtyd:G:G:cjb:3hzkavc;adfaocitfaz85ibkaDc9OfhOcbhdaqcbaqcb9kEhmaic;:FFFrGhHaiceGhAaicitavc;adffc9WfhPinadhxdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbaPhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaATmekabarcitf8Ribavc;adfaxakfar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibaPcwfhPaxcefhdaxam9hmbkaic;:FFFrGhHaiceGhCc8VaD9RhXc8WaD9RhQavc;Gifc98fgLaqcdtfhKawcdtc:G:G:cjbfhwavc;adfc94fhYavc;Gifc9Wfh8Aavc9WfhEaDc9Nfh3aqhxdninavaxcitgdf8Ribhzdnaxce9imbcbhrdndnaxce9hmbaxhdxekaxceGhmaxc;:FFFrGhPaEadfhdcbhravc;Gifhoinaoaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbaoclfadcwf8Ribas:Ggz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbad8Ribas:Ghzaocwfhoadc9WfhdaParcdfgr9hmbkamTmeaxar9Rhdkavc;Gifarcdtfaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbavadcitfc94f8Ribas:GhzkazaOz:njjjbgz9ebbbbbb;aZ:I:C9ebbbbbba;a:Iaz:Ggzaz;8dg5:3:HhzdndndndndnaOce9ig8Embavc;Gifaxcdtfc98fgdadydbgdadaQ91gdaQt9RgoBdbaoaX91h8Fada5fh5xekaOmeavc;Gifaxcdtfc98fydbcL91h8Fka8Fce9imdxekcdh8Faz9ebbbbbb;GZ9Mmbcbh8Fxekcehodnaxce9imbcbhrcbhPdnaxceSmbaxceGhaaxc;:FFFrGhAcbhravc;GifhdcbhPinadydbhodndndndnaPTmbcFFFrhPxekaoTmecjjjwhPkadaPao9RBdbcbhPxekcehPkadclfgmydbhodndndndnaPmbcFFFrhPxekaoTmecjjjwhPkamaPao9RBdbcehPcbhoxekcbhPcehokadcwfhdaAarcdfgr9hmbkaaTmekavc;GifarcdtfgrydbhddndnaPTmbcFFFrhoxekcehoadTmecjjjwhokaraoad9RBdbcbhokdna8EmbcFFFihddndna3PdebdkcFFFehdkavc;Gifaxcdtfc98fgrarydbadGBdbka5cefh5a8Fcd9hmb9ebbbbbb;WZaz:Hhzcdh8Faombaz9ebbbbbb;WZaOz:njjjb:Hhzkdnaz9ebbbbbbbb9Imbdnaxaq9mmbaxaq9RgdciGhrcbhoaxhPdndnaqax9Rc980mbadc98Ghma8AaxcdtfhdcbhoaxhPinadydbadclfydbadcwfydbadcxfydbaoVVVVhoadc9WfhdaPc98fhPamc98fgmmbkarTmekaLaPcdtfhdinadydbaoVhoadc98fhdarcufgrmbkkaoTmbavc;Gifaxcdtfc98fhdinaxcufhxaOc9OfhOadydbhoadc98fhdaoTmbxlkkaKhdaxhPinaPcefhPadydbhoadc98fhdaoTmbkaYaiaxfcitfhminavc;adfaxaifgAcitfawaxcefgxcdtfydb:385ibdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbamhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaCTmekabarcitf8Ribavc;adfaAar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibamcwfhmaxaP9imbkaPhxxekkdndnazcKaD9Rz:njjjbgz9ebbbbbb9Wc9MTmbavc;Gifaxcdtfaz9ebbbbbb9W8::I;8dgd:39ebbbbbb9W;b:Iaz:G;8dBdbaxcefhxaDhOxekaz;8dhdkavc;GifaxcdtfadBdbkdnaxcb9imb9ebbbbbb;WZaOz:njjjbhzdndnaxceGTmbaxhoxekavaxcitfazavc;Gifaxcdtfydb:3:I85ibaxcufhoaz9ebbbbbb9W8::IhzkdnaxTmbaocefhraocdtavc;Giffc98fhdaocitavfc94fhoinaoaz9ebbbbbb9W8::Igsadydb:3:I85ibaocwfazadclfydb:3:I85ibadc94fhdaoc9Wfhoas9ebbbbbb9W8::Ihzarc9:fgrmbkkavaxcitfhHaxhdindndnaqaxadgi9RgAaqaA9iEgdcb9omb9ebbbbbbbbhzxekadcefgociGhrdndnadci9pmbcbhd9ebbbbbbbbhzxekcbhPcbaoc98G9Rhm9ebbbbbbbbhzcbhdinadc1:2:cjbf8RibaHadfgocKf8Rib:Iadcj:2:cjbf8Ribaoczf8Rib:Iadc;4:1:cjbf8Ribaocwf8Rib:Iadc;W:1:cjbf8Ribao8Rib:Iaz:G:G:G:GhzadcafhdamaPc98fgP9hmbkarTmecbaP9Rhdkadcithdinadc;W:1:cjbf8RibaHadf8Rib:Iaz:Ghzadcwfhdarcufgrmbkkavc:GefaAcitfaz85ibaHc94fhHaicufhdaicb9kmbkkdndndndndnalPleddblk9ebbbbbbbbhhdnaxce9imbaxhddnaxceGTmbavc:Gefaxcitfgdc94fgoao8Ribgzad8Ribgs:Ggg85ibadasazag:H:G85ibaxcufhdkaxceSmbadcdfhoadcitavc:Geffc9Wfhdinadad8Ribgsadcwfgr8RibggadczfgH8Ribg8J:Ggz:Gg8K85ibaHa8Jagaz:H:G85ibarazasa8K:H:G85ibadc9Wfhdaoc9:fgocd9kmbkaxceSmbaxcefhoaxcitavc:Geffc94fhdinadad8Ribgzadcwfgr8Ribgs:Ggg85ibarasazag:H:G85ibadc94fhdaocufgocd0mbkaxcefhoavc:Gefaxcitfhd9ebbbbbbbbhhinahad8Rib:Ghhadc94fhdaocufgocd0mbkkav8Ri:Gehza8Fmdaeaz85ibaeah85izaeav8Ri:Oe85iwxikdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibxdkdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibav8Ri:Geaz:Hhzcehddnaxce9imbaxciGhodnaxcufci6mbaxc;8FFFrGhHavc:Gefcafhdcbhrinazadc9Of8Rib:Gadc9Wf8Rib:Gadc94f8Rib:Gad8Rib:GhzadcafhdaHarclfgr9hmbkaoTmearcefhdkavc:Gefadcitfhdinazad8Rib:Ghzadcwfhdaocufgombkkaeaz:Aaza8FE85iwxekaeaz:A85ibaeah:A85izaeav8Ri:Oe:A85iwkavc:Wlf8Kjjjjba5crGk:ediiue98eu8Jjjjjbcz9Rgd8Kjjjjbdndnab:8gicFFFFrGglc;A:F:K;Ul0mbaeab:7gvav9e:d;i;j9T8W9F;KZ:I9ebbbbbbUJ:G9ebbbbbbU;d:Ggv9ebbb9q;7h;5:;:I:Gav9e9J9I8A9H:0z9r:::I:G85ibav;8dhlxekdnalcjjj;8r6mbaeabab:t:785ibcbhlxekadalalcL4c;Q9:fgocLt9R:::785iwadcwfadaocecbz:kjjjbhlad8Ribhvdnaicu9kmbaeav:A85ibcbal9Rhlxekaeav85ibkadczf8Kjjjjbalk;piiiue99e988Jjjjjbcz9Rge8Kjjjjbdndnab:8gdcFFFFrGgic;A:F:K;6i0mbJbbjZhlaicjjj;mi6meab:7z1jjjbhlxekdnaic;r:N;T:dl0mbdnaic;K:x;Bjl6mb9eKR9e9u;7hDn9eKR9e9u;7hD;aadcb9iEab:7:Gz1jjjb:mhlxdkab:7hvdnadcu9kmbav9eKR9e9u;7h;5Z:Gz:jjjjbhlxdk9eKR9e9u;7h;5Zav:Hz:jjjjbhlxekdnaic;v;J1:hl0mbdnaic;G;B:;:fl6mb9eKR9e9u;7hYn9eKR9e9u;7hY;aadcb9iEab:7:Gz1jjjbhlxdkdnadcu9kmb9e;sh8Zu98;zO;aab:7:Hz:jjjjbhlxdkab:79e;sh8Zu98;zO;a:Gz:jjjjbhlxekdnaicjjj;8r6mbabab:thlxekabaecwfz:ljjjbhiae8RiwhvdndndndnaiciGPlbedibkavz1jjjbhlxikav:Az:jjjjbhlxdkavz1jjjb:mhlxekavz:jjjjbhlkaeczf8Kjjjjbalk:Uebdndnaecjw9imbab9ebbbbbb;Gu:IhbdnaecFs9pmbaec:b94fhexdkab9ebbbbbb;Gu:IhbaecpLaecpL6Ec:c9Wfhexekaec:b949kmbab9ebbbbbb9Gi:Ihbdnaec:49W9nmbaec;jrfhexekab9ebbbbbb9Gi:Ihbaec;W9Oaec;W9O0EcMsfhekabaecFrf:T9c80:g:;:Ikk;mQdbcj:Gdk:WQebbbdbbbbbbbebbbibbblbbblbbbobbb:d;5:Ib9e9o9Ub;88PXb;r9x8Nb;D80;1b9I;B;ab88:z:vbc:qJb9J9r;:b:7;E:Rb:39H;fb869U8Kb;s9n9cb6o;GbD;Q8Ub3M;rb;R5;:b8P:X3b;O8::Nb;181:cb9e:78Ub:C;P:eb:08M9Wbc9:9Fb;w:r85b9t:d85b:C;085b:l9F:eby;5:9b;48F87b;EF:xbs:yvbH8V;Vbq9A:lb9T8F9Tb;p9:BbD;l8NbS9p:3b:E9MZbR;Q9Fb:68N91b;L;R;hb8997;Xb;385rbM9s:kb;79R;Qb8F:X9Fbw9D:nb8Wi9wb97;8Sb;W:R9Rba:8;pbB;0:Ab;J:P5b9E9H:rbwE;Mb:f:zWb:GC9Fb:nn9Obj;yFb8N79nboo8Xb;k9wXb;j:O7b97;I9Gb9R:m;abY;e9hb;n9N;dbD;O;Cb9z:dIb:l4;eb:M3:wb9e:V;DbY9x;rb:L8:vbvrFb8Z9:Zb;c8Y;Ob:y9p;Eb:7998Yb8M89;db8E9R;Vb:F;49Eb818F86bu;Y;kb;X:h5b98:qhbf8K98b;v9U;6b8WR93bX87Jb:1C;gb;dY:Db:T;e;cb8S9ncbxb9Db:g99Sb;JGRb:B;g:Ab8Z9Ibb:0;s98b:0:N:xb839v;vb;x8:;2b:JzKb9n4;8b9K:DIb9W;x:Rb9J98;4b96:W9xbLX;Nb;a69wb87;w;zb:N:eUb8K8J;lb;w:k93b9A9u8Jbb8F:5b;XqEbY;o;Fb:F8XFb9M8Efb:z9x9Hb:S;79hb9:u;ybgW:3b8Y;O:jb;M:;9Gb;V;e;nb2BDb9DZ;ubQ;E;xb9y87;Eb;E:BMb;sgyby:g;Ob;I9y9nb;g;k8Ybw;JQb;G99;lbL;a9qb;Z5:NbK;G9Bb8UA80b:dO9Ib:d9ieb;1:o9Bb:T:Wub8E;P;Yb9i9kJbz9N;tb:Q;D;yb:U9F9cbf9H;obqy:Kb;t:z:0bo:M;Yb9C93ub:J;c:db9H881b:k794b:V:m9Ab9V;x:9bR:M9Jb;0:;;lb:n:b;Vb8M;b9Nb9v;kTb;k;zBby:O;sb;c9H:nbO;j93bl8MCbOS:Bb;e9z;eb;i;f9eb9n:Y:rbbL;Zb;uJ:Tb8P6;Lbp;vzbb::;8b8EN;mb9W;o;UbA8:;1b;S;Xjb:Z;N;db;h;4yb:tvNb;bG8:b8UD:ZbkT;Zb1O:Cb:Ra97b8U:1:Fb9hM;cb978Y8Vbx9v9TbV:N:qb9R;N8Fb8X;l:wb95Q9kbc95;Ib;0;F:jb;ON:xb;I;M:eb:z8X:xb1;T9Rb9F9FBb:7pPb9i:A:0b9N:K2bGV9cb:n9D8Yb:FX:4b:8;LDb:n8X8Lb;3t85b8Wv3bmxeb0w9Ob8S;U9yb9h:Q:qbt;Ndb:9;w8Kb;399:Mb9U9iVb:FQ;Vb:oN:Mb:0:r;2b;r9t9rb;pq;Yba:y8Zb;109:b:Y9J9Ob;D8:9Fbn9Dib:f:jub9v9s8Pb839K;ab9T;yzb8Y9i8Yb9B9m91b9oG;ubT9u9UbkD;bbI;19PbC9M;vb8Nr:Db9Dl9qb:087;Bb;Q4;fb:h;5Lb69R99b58N:6b:w9P8Pb;g;m:Sb:TC9ub:q;Ifb1;z:jb8SV9qbl:K::b93rNb;Z8W9Wbb;88Nb;QG:Ob9M;c6b9K;G89b:x;D:db:JZ:xbJNpbm:g:mb8Xc;EbM85:Db;D9W:mbL:3;Nbw;F87bX838Rb9Cj:Gb9Aj:tbzHMbs;O;yb2j:Vb;BF0bU:qsb9zK4b9I:LXb9H;l:7b;h:j:5bzn:9b;s;Ylb6918Nb;R:2;2b;Bg:7bqC:Qb:j8M8Vb9K:d4bD878ZbPN8Ab9r86:Qb5:J;cb:V;T:Ub9C8MOb9T;c9nbR96:Cb;a9w:xbiZ:dbD;W;2b8Rn:mb9T8X:zb85:0rbxaXb;y;d9Bb;1M;eb;g:T0b9o;k:Lb:N83;nb;M:PBb:RMNb;D9c9ObY9J;Eb4:m;Vb9O:l9sb;8;B83b:U:H:Rb;FX8Xbb:U:Hbx;7;Ab9K9n9Mb;Tv:3b8PW8Wb9x9w:;b9hF86bf;5:5b91::;Zby:t;Fb:Rj8Wb9M:m;2bl;lXb;6gob;z;K5b89:Z:Kb9xE:pbB;nDb9o9c;PbA:::Kb8Z8J:1b;W:Q8Ab9pW:Ob;s;b:LbkZsb9B94;nb8J;54b97:llb:jLVb;g:M9tb9V9U;Ib;V;Rbb:B9k9yb;e;A:3b:Q9M:6b4;p;pb;rd5b:X;XRb:m:z;bb;d:T93b:g9i;Ab;39D:Gb;gj;0b:S;W8Vb;D;S:AbZ9C:8b;q;E9Tb:q;h8FbI;B:2b:J8L86bb:V:Ab:T9t:tb:29xlb8PR:0b0j9:b;Ar:Nb4:QPb979z:HbQOIb;C:3Rb;6;Lpb:j;B;:b:j::pb;K42bo:P;8b8:j9Wb:f9UXbp:hFby8:rb9H9N8ZbIK:gb9n:9;Qb:Z;N:Vb:p9T9Ub:v9N85b8X:;9Bb:e;x9ib8W;FQb;hRJb8L9H81b;j9W;ob8W;l:4b:;2pb:Kb:Ibv2;Kb9A;D:Gbh9V9hb9IO;sb:59C:eb9W9H6b9R9w;Gb:z9seb9q9v83b8E;v:3b8Z;X;ebA9U9Fb9D8W;Kb:f8U:Pb5:Y;db:H8YBbw:3:Kb;Q:X;ubQ;3hb:p9P;Kb8NF93bxijb:nnRb9p;n:Gba:L:zb:Z:I;tb8V9Dqb:0;59cbH;A;lb99::;qb:B;B;bb:RL:9b;k:I:bbwf9Cb8U9vLb8Nb9vbuC;Wb;Hr:gbCk9Kb:wc:nb:h::;Eb;ApIb9R8L:2b97:j80bv;Z;:b:5:;:Eb9Of9pb9kI:Ob9p;e9AbR;4:8b;x9A:yb;0;h:vbm9n:nba86:Mb:K9x9FbCZ:XbjU:vb;maebG;D:gb;j;E:2b:;9G;1b9nWHber9Rb:m:W:Sb:Y;a;qb9r9v9ib8E;7Pb:vV;db:Jo87b;an81bo;C97b;GT;mb9o8P;6b;w;k;ib;O;Zcb989K;Eb:B9K;yb;z::8Xb:K:x;db939y;ub9P;J;fb;W;AAb:68688bSKSb9v919Fb;s:9;1b9UM;gb:S8U9DbP9e;Tb38:9cb9H;e:hb8Pp;Pb;N;w;Zbg98;kb9V:r81bw;G;fbF;x:nb9Uf;Ib:Wp;gb:tw;bb989Dtb9R:T:Yb;n9U:Db8:V97b;gHfb;3;p:Pb8P7;Fb:1;j:6b:3b9rb;I:Ymbt:68Kb;L999Gbt;y:kbmX8Sb:bKxb9:9MNbe8PQb:F964bpp::b9wT;Vb;z9:Bb;S;zAb:l:6:5b;e:x;8b8X:O8Nb;X9U;dbN;fBb;y:O9wb:0:O:1b;p;mPbO:jRb9V9x80b8S9w:jb:z;o;Jb;wa:5b9R9E:Qb8:I:CbH9F;mbpk9kb;H;0;7b:o879Tb;I:g8Sb;P;u:eb;8:0:Pb;V;U;rb8U81;jb8V859HbUh9ebE;z;ib:b;8qb;79kfb8V3;yb9t:0:eb9o:z:mb9ug;mbI9v;Cb;a;g;wbkY:wb8A9W:4b9P:v9Kb8M9A9GbZ9s;UbuHsb;0:1Hb;8;l;1b80:8Rb80:8;Ub;O9D;mb;D9E9Gb9N:o:BbM8Z;Vb;jL:4b9H9y:Bb;H9x:8b9r:d;gb;y8:zb;DG9ibR3;Db:VK:Hbh8SSb9z;Z;xb;z96:yb:E9u;ab9p:g;6b9wo;8b;L95:Ub:jgBbU:Tgb9N:t;Cb9v;O:Qb:c8MUb;k;N:Bb9rm:Kb:z8Z:Xb:P;xPb9Pv9ibW:Y;Wbu1:Nb19m:xb;5;rBbhM:Zb97:c9kb:y;phbn:F;Cb;C9h9vb;Ht86b9N;R9cb;::D;Fb9E;u9Fb979N:Kb:6:S96b9v;2:Ib8R18Jbc:69vb9z9UwbhI:gb859h:db:j;J;Mb;L:E;ub6;7nbF9w;Pb3s;kb;f9z:kbN;68Rb;t;b;fbs;f;pb;B9A:Ub9h;f:gb:fJ9Ibh:g87b8S95Nbz9H:hbI9m97bj8S8AbJ:;Ob18M:qb9488:jb:O;e;Kb;L;B97b;e86;cb8M;0;Qb;39N:kbmM:;bW:J8Rb89:t:Xb:998kb:K9r;Cb8N;D9Jb9P;H;Db:ANYb:O8P:vb9O;oybD;T:0b9e:Fab9o:y;kb9W:c9Jb9:988Jbs:58Yb:N;1:obC9w;Nbh;Xwb:1:DIb9V9:9nb:LY9rb:1;5:Rb:c;F;wb:w;D9HbQBdb;e86:Fb:d:I:HbV;T9Tb85:n96b:c:4:Pb9R8Y9CbS8N9Bbb80;Tb;sb93b;8;09vbe9z9nb;GGjbbbbbbbbbbbbn;7h;5ZbbbbR9et8:bbbj:yS;488bbb9G9r;m9487bbbj:dE;W85bbbna8L96Ubbbjg:c;JBbbbb5;Z9P81bc:W:2dkxebbbdbbbn:Bbb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a,s=WebAssembly.instantiate(n(e),{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function n(p){for(var o=new Uint8Array(p.length),c=0;c<p.length;++c){var r=p.charCodeAt(c);o[c]=r>96?r-97:r>64?r-39:r+4}for(var m=0,c=0;c<p.length;++c)o[m++]=o[c]<60?t[o[c]]:(o[c]-60)*64+o[++c];return o.buffer.slice(0,m)}function i(p){if(!p)throw new Error("Assertion failed")}function l(p){return new Uint8Array(p.buffer,p.byteOffset,p.byteLength)}function h(p,o,c,r,m,b,u,g,x,y){var v=a.exports.sbrk,M=v(o*16),_=p?v(p.byteLength):0,w=v(c.byteLength),E=v(b.byteLength),R=v(g.byteLength),I=new Uint8Array(a.exports.memory.buffer);p&&I.set(l(p),_),I.set(l(c),w),I.set(l(b),E),I.set(l(g),R),a.exports.meshopt_generateTangents(M,_,o,w,r,m*4,E,u*4,R,x*4,y),I=new Uint8Array(a.exports.memory.buffer);var S=new Float32Array(I.buffer,M,o*4).slice();return v(M-v(0)),S}function d(p,o,c,r,m,b,u){var g=a.exports.sbrk,x=g(o*12),y=p?g(p.byteLength):0,v=g(c.byteLength),M=new Uint8Array(a.exports.memory.buffer);p&&M.set(l(p),y),M.set(l(c),v),a.exports.meshopt_generateNormals(x,y,o,v,r,m*4,b,u),M=new Uint8Array(a.exports.memory.buffer);var _=new Float32Array(M.buffer,x,o*3).slice();return g(x-g(0)),_}var f={Compatible:1,ZeroFallback:2};return{ready:s,supported:!0,generateTangents:function(p,o,c,r,m,b,u,g){i(p===null||p instanceof Uint32Array||p instanceof Int32Array||p instanceof Uint16Array||p instanceof Int16Array),i(p===null||p.length%3==0),i(o instanceof Float32Array),i(o.length%c==0),i(c>=3),i(r instanceof Float32Array),i(r.length%m==0),i(m>=3),i(b instanceof Float32Array),i(b.length%u==0),i(u>=2),i(o.length/c==r.length/m),i(o.length/c==b.length/u),i(p!==null||o.length/c%3==0);for(var x=0,y=0;y<(g?g.length:0);++y)i(g[y]in f),x|=f[g[y]];var v=o.length/c,M=p?p.length:v,_=p===null||p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return h(_,M,o,v,c,r,m,b,u,x)},generateNormals:function(p,o,c,r,m){i(p===null||p instanceof Uint32Array||p instanceof Int32Array||p instanceof Uint16Array||p instanceof Int16Array),i(p===null||p.length%3==0),i(o instanceof Float32Array),i(o.length%c==0),i(c>=3),i(p!==null||o.length/c%3==0),i(r>=0&&r<=Math.PI),m=m||0;var b=o.length/c,u=p?p.length:b,g=p===null||p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return d(g,u,o,b,c,r,m)}}})();var Si=za.ready;function Ei(e,t){let a=e.attributes.position,s=e.attributes.normal,n=e.attributes.color,i=e.attributes.aux,l=a.count;if(!za.supported||l/3<=t*1.15||e.groups.some(_=>_.materialIndex&&_.count))return e;let h=new Map,d=[],f=new Uint32Array(l);for(let _=0;_<l;_++){let w=`${Math.round(a.getX(_)*500)},${Math.round(a.getY(_)*500)},${Math.round(a.getZ(_)*500)},${Math.round(n.getX(_)*60)},${Math.round(n.getY(_)*60)},${Math.round(n.getZ(_)*60)},${i.getZ(_)}`,E=h.get(w);E||h.set(w,E=[]);let R=E.find(I=>{let S=d[I];return s.getX(_)*s.getX(S)+s.getY(_)*s.getY(S)+s.getZ(_)*s.getZ(S)>-.3});R===void 0&&(E.push(R=d.length),d.push(_)),f[_]=R}let p=d.length,o=new Float32Array(p*3),c=new Float32Array(p*3),r=new Float32Array(p*3);d.forEach((_,w)=>{o.set([a.getX(_),a.getY(_),a.getZ(_)],w*3),c.set([n.getX(_),n.getY(_),n.getZ(_)],w*3)});for(let _=0;_<l;_++){let w=f[_]*3;r[w]+=s.getX(_),r[w+1]+=s.getY(_),r[w+2]+=s.getZ(_)}let m=new Float32Array(p*6);for(let _=0;_<p;_++){let w=Math.hypot(r[_*3],r[_*3+1],r[_*3+2])||1;r[_*3]/=w,r[_*3+1]/=w,r[_*3+2]/=w,m.set([r[_*3],r[_*3+1],r[_*3+2],c[_*3],c[_*3+1],c[_*3+2]],_*6)}let[b]=za.simplifyWithAttributes(f,o,3,m,6,[.02,.02,.02,.08,.08,.08],null,t*3,.012,["Prune","Permissive"]);b.length>t*4.5&&([b]=za.simplifySloppy(b,o,3,null,t*3,.03));let u=new dt,g=b.length,x=new Float32Array(g*3),y=new Float32Array(g*3),v=new Float32Array(g*3),M=new Float32Array(g*3);for(let _=0;_<g;_++){let w=b[_],E=d[w];for(let R=0;R<3;R++)x[_*3+R]=o[w*3+R],y[_*3+R]=r[w*3+R],v[_*3+R]=c[w*3+R];M[_*3+2]=i.getZ(E)}return u.setAttribute("position",new Pe(x,3)),u.setAttribute("normal",new Pe(y,3)),u.setAttribute("color",new Pe(v,3)),u.setAttribute("aux",new Pe(M,3)),u.addGroup(0,g,0),e.dispose(),u}var ah=600,nh=700;function Es(e){return e.p?e.lo?Ei(wi(e.p,!0),nh):wi(e.p,!1):e.lo?Ei(Mi(e.a,e.name,e.seed,!0),ah):Mi(e.a,e.name,e.seed,!1)}onmessage=async({data:e})=>{await Si;try{let t=Es(e.job),a={};for(let[s,n]of Object.entries(t.attributes))a[s]=[n.array,n.itemSize];postMessage({id:e.id,a,g:t.groups},Object.values(a).map(s=>s[0].buffer))}catch(t){postMessage({id:e.id,err:String(t&&t.stack||t)})}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
