var Fn=0,zn=1,Un=2,Ln=3,On=4,Bn=5,jn=6,kn=7;var Hn=300;var _n=1e3,sa=1001,wn=1002;var Ti=1006;var Ri=1008;var Ii=1009;var Ci=1015;var Pi=1023;var oa=2300,Fa=2301,Na=2302,Sn=2400,En=2401,An=2402;var Gn="",Je="srgb",Tn="srgb-linear",Rn="linear",Da="srgb";var In=35044;var ra=2e3,Cn=2001;var Bt=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(a)===-1&&s[e].push(a)}hasEventListener(e,a){let s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(a)!==-1}removeEventListener(e,a){let s=this._listeners;if(s===void 0)return;let n=s[e];if(n!==void 0){let i=n.indexOf(a);i!==-1&&n.splice(i,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let s=a[e.type];if(s!==void 0){e.target=this;let n=s.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cl=Math.PI/180,fs=180/Math.PI;function Za(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ee[t&255]+Ee[t>>8&255]+Ee[t>>16&255]+Ee[t>>24&255]+"-"+Ee[e&255]+Ee[e>>8&255]+"-"+Ee[e>>16&15|64]+Ee[e>>24&255]+"-"+Ee[a&63|128]+Ee[a>>8&255]+"-"+Ee[a>>16&255]+Ee[a>>24&255]+Ee[s&255]+Ee[s>>8&255]+Ee[s>>16&255]+Ee[s>>24&255]).toLowerCase()}function le(t,e,a){return Math.max(e,Math.min(a,t))}function bs(t,e){return(t%e+e)%e}function fn(t,e,a){return(1-a)*t+a*e}function ea(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function De(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var ye=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,s=this.y,n=e.elements;return this.x=n[0]*a+n[3]*s+n[6],this.y=n[1]*a+n[4]*s+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=le(this.x,e.x,a.x),this.y=le(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=le(this.x,e,a),this.y=le(this.y,e,a),this}clampLength(e,a){let s=this.length();return this.divideScalar(s||1).multiplyScalar(le(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let s=this.dot(e)/a;return Math.acos(le(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,s=this.y-e.y;return a*a+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let s=Math.cos(a),n=Math.sin(a),i=this.x-e.x,r=this.y-e.y;return this.x=i*s-r*n+e.x,this.y=i*n+r*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(e=0,a=0,s=0,n=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=s,this._w=n}static slerpFlat(e,a,s,n,i,r,c){let h=s[n+0],b=s[n+1],p=s[n+2],d=s[n+3],l=i[r+0],o=i[r+1],g=i[r+2],u=i[r+3];if(c===0){e[a+0]=h,e[a+1]=b,e[a+2]=p,e[a+3]=d;return}if(c===1){e[a+0]=l,e[a+1]=o,e[a+2]=g,e[a+3]=u;return}if(d!==u||h!==l||b!==o||p!==g){let f=1-c,m=h*l+b*o+p*g+d*u,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let M=Math.sqrt(y),_=Math.atan2(M,m*x);f=Math.sin(f*_)/M,c=Math.sin(c*_)/M}let v=c*x;if(h=h*f+l*v,b=b*f+o*v,p=p*f+g*v,d=d*f+u*v,f===1-c){let M=1/Math.sqrt(h*h+b*b+p*p+d*d);h*=M,b*=M,p*=M,d*=M}}e[a]=h,e[a+1]=b,e[a+2]=p,e[a+3]=d}static multiplyQuaternionsFlat(e,a,s,n,i,r){let c=s[n],h=s[n+1],b=s[n+2],p=s[n+3],d=i[r],l=i[r+1],o=i[r+2],g=i[r+3];return e[a]=c*g+p*d+h*o-b*l,e[a+1]=h*g+p*l+b*d-c*o,e[a+2]=b*g+p*o+c*l-h*d,e[a+3]=p*g-c*d-h*l-b*o,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,s,n){return this._x=e,this._y=a,this._z=s,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let s=e._x,n=e._y,i=e._z,r=e._order,c=Math.cos,h=Math.sin,b=c(s/2),p=c(n/2),d=c(i/2),l=h(s/2),o=h(n/2),g=h(i/2);switch(r){case"XYZ":this._x=l*p*d+b*o*g,this._y=b*o*d-l*p*g,this._z=b*p*g+l*o*d,this._w=b*p*d-l*o*g;break;case"YXZ":this._x=l*p*d+b*o*g,this._y=b*o*d-l*p*g,this._z=b*p*g-l*o*d,this._w=b*p*d+l*o*g;break;case"ZXY":this._x=l*p*d-b*o*g,this._y=b*o*d+l*p*g,this._z=b*p*g+l*o*d,this._w=b*p*d-l*o*g;break;case"ZYX":this._x=l*p*d-b*o*g,this._y=b*o*d+l*p*g,this._z=b*p*g-l*o*d,this._w=b*p*d+l*o*g;break;case"YZX":this._x=l*p*d+b*o*g,this._y=b*o*d+l*p*g,this._z=b*p*g-l*o*d,this._w=b*p*d-l*o*g;break;case"XZY":this._x=l*p*d-b*o*g,this._y=b*o*d-l*p*g,this._z=b*p*g+l*o*d,this._w=b*p*d+l*o*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let s=a/2,n=Math.sin(s);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,s=a[0],n=a[4],i=a[8],r=a[1],c=a[5],h=a[9],b=a[2],p=a[6],d=a[10],l=s+c+d;if(l>0){let o=.5/Math.sqrt(l+1);this._w=.25/o,this._x=(p-h)*o,this._y=(i-b)*o,this._z=(r-n)*o}else if(s>c&&s>d){let o=2*Math.sqrt(1+s-c-d);this._w=(p-h)/o,this._x=.25*o,this._y=(n+r)/o,this._z=(i+b)/o}else if(c>d){let o=2*Math.sqrt(1+c-s-d);this._w=(i-b)/o,this._x=(n+r)/o,this._y=.25*o,this._z=(h+p)/o}else{let o=2*Math.sqrt(1+d-s-c);this._w=(r-n)/o,this._x=(i+b)/o,this._y=(h+p)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let s=e.dot(a)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(le(this.dot(e),-1,1)))}rotateTowards(e,a){let s=this.angleTo(e);if(s===0)return this;let n=Math.min(1,a/s);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let s=e._x,n=e._y,i=e._z,r=e._w,c=a._x,h=a._y,b=a._z,p=a._w;return this._x=s*p+r*c+n*b-i*h,this._y=n*p+r*h+i*c-s*b,this._z=i*p+r*b+s*h-n*c,this._w=r*p-s*c-n*h-i*b,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let s=this._x,n=this._y,i=this._z,r=this._w,c=r*e._w+s*e._x+n*e._y+i*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=r,this._x=s,this._y=n,this._z=i,this;let h=1-c*c;if(h<=Number.EPSILON){let o=1-a;return this._w=o*r+a*this._w,this._x=o*s+a*this._x,this._y=o*n+a*this._y,this._z=o*i+a*this._z,this.normalize(),this}let b=Math.sqrt(h),p=Math.atan2(b,c),d=Math.sin((1-a)*p)/b,l=Math.sin(a*p)/b;return this._w=r*d+this._w*l,this._x=s*d+this._x*l,this._y=n*d+this._y*l,this._z=i*d+this._z*l,this._onChangeCallback(),this}slerpQuaternions(e,a,s){return this.copy(e).slerp(a,s)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),n=Math.sqrt(1-s),i=Math.sqrt(s);return this.set(n*Math.sin(e),n*Math.cos(e),i*Math.sin(a),i*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class t{constructor(e=0,a=0,s=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=s}set(e,a,s){return s===void 0&&(s=this.z),this.x=e,this.y=a,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(mi.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(mi.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,s=this.y,n=this.z,i=e.elements;return this.x=i[0]*a+i[3]*s+i[6]*n,this.y=i[1]*a+i[4]*s+i[7]*n,this.z=i[2]*a+i[5]*s+i[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,s=this.y,n=this.z,i=e.elements,r=1/(i[3]*a+i[7]*s+i[11]*n+i[15]);return this.x=(i[0]*a+i[4]*s+i[8]*n+i[12])*r,this.y=(i[1]*a+i[5]*s+i[9]*n+i[13])*r,this.z=(i[2]*a+i[6]*s+i[10]*n+i[14])*r,this}applyQuaternion(e){let a=this.x,s=this.y,n=this.z,i=e.x,r=e.y,c=e.z,h=e.w,b=2*(r*n-c*s),p=2*(c*a-i*n),d=2*(i*s-r*a);return this.x=a+h*b+r*d-c*p,this.y=s+h*p+c*b-i*d,this.z=n+h*d+i*p-r*b,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,s=this.y,n=this.z,i=e.elements;return this.x=i[0]*a+i[4]*s+i[8]*n,this.y=i[1]*a+i[5]*s+i[9]*n,this.z=i[2]*a+i[6]*s+i[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=le(this.x,e.x,a.x),this.y=le(this.y,e.y,a.y),this.z=le(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=le(this.x,e,a),this.y=le(this.y,e,a),this.z=le(this.z,e,a),this}clampLength(e,a){let s=this.length();return this.divideScalar(s||1).multiplyScalar(le(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let s=e.x,n=e.y,i=e.z,r=a.x,c=a.y,h=a.z;return this.x=n*h-i*c,this.y=i*r-s*h,this.z=s*c-n*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let s=e.dot(this)/a;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let s=this.dot(e)/a;return Math.acos(le(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,s=this.y-e.y,n=this.z-e.z;return a*a+s*s+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,s){let n=Math.sin(a)*e;return this.x=n*Math.sin(s),this.y=Math.cos(a)*e,this.z=n*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,s){return this.x=e*Math.sin(a),this.y=s,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=s,this.z=n,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(e),this.y=a,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new U,mi=new Ke,Y=class t{constructor(e,a,s,n,i,r,c,h,b){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,s,n,i,r,c,h,b)}set(e,a,s,n,i,r,c,h,b){let p=this.elements;return p[0]=e,p[1]=n,p[2]=c,p[3]=a,p[4]=i,p[5]=h,p[6]=s,p[7]=r,p[8]=b,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(e,a,s){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let s=e.elements,n=a.elements,i=this.elements,r=s[0],c=s[3],h=s[6],b=s[1],p=s[4],d=s[7],l=s[2],o=s[5],g=s[8],u=n[0],f=n[3],m=n[6],x=n[1],y=n[4],v=n[7],M=n[2],_=n[5],w=n[8];return i[0]=r*u+c*x+h*M,i[3]=r*f+c*y+h*_,i[6]=r*m+c*v+h*w,i[1]=b*u+p*x+d*M,i[4]=b*f+p*y+d*_,i[7]=b*m+p*v+d*w,i[2]=l*u+o*x+g*M,i[5]=l*f+o*y+g*_,i[8]=l*m+o*v+g*w,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],s=e[1],n=e[2],i=e[3],r=e[4],c=e[5],h=e[6],b=e[7],p=e[8];return a*r*p-a*c*b-s*i*p+s*c*h+n*i*b-n*r*h}invert(){let e=this.elements,a=e[0],s=e[1],n=e[2],i=e[3],r=e[4],c=e[5],h=e[6],b=e[7],p=e[8],d=p*r-c*b,l=c*h-p*i,o=b*i-r*h,g=a*d+s*l+n*o;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/g;return e[0]=d*u,e[1]=(n*b-p*s)*u,e[2]=(c*s-n*r)*u,e[3]=l*u,e[4]=(p*a-n*h)*u,e[5]=(n*i-c*a)*u,e[6]=o*u,e[7]=(s*h-b*a)*u,e[8]=(r*a-s*i)*u,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,s,n,i,r,c){let h=Math.cos(i),b=Math.sin(i);return this.set(s*h,s*b,-s*(h*r+b*c)+r+e,-n*b,n*h,-n*(-b*r+h*c)+c+a,0,0,1),this}scale(e,a){return this.premultiply(un.makeScale(e,a)),this}rotate(e){return this.premultiply(un.makeRotation(-e)),this}translate(e,a){return this.premultiply(un.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,s=e.elements;for(let n=0;n<9;n++)if(a[n]!==s[n])return!1;return!0}fromArray(e,a=0){for(let s=0;s<9;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){let s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}},un=new Y;function Ni(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Pn(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}var gi={};function Nn(t){t in gi||(gi[t]=!0,console.warn(t))}var xi=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yi=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function us(){let t={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(n,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===Da&&(n.r=rt(n.r),n.g=rt(n.g),n.b=rt(n.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[i].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Da&&(n.r=Ot(n.r),n.g=Ot(n.g),n.b=Ot(n.b))),n},workingToColorSpace:function(n,i){return this.convert(n,this.workingColorSpace,i)},colorSpaceToWorking:function(n,i){return this.convert(n,i,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gn?Rn:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,i=this.workingColorSpace){return n.fromArray(this.spaces[i].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,i,r){return n.copy(this.spaces[i].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,i){return Nn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(n,i)},toWorkingColorSpace:function(n,i){return Nn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(n,i)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return t.define({[Tn]:{primaries:e,whitePoint:s,transfer:Rn,toXYZ:xi,fromXYZ:yi,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:e,whitePoint:s,transfer:Da,toXYZ:xi,fromXYZ:yi,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),t}var Xe=us();function rt(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ot(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ct,za=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Ct===void 0&&(Ct=Pn("canvas")),Ct.width=e.width,Ct.height=e.height;let n=Ct.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),s=Ct}return s.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=Pn("canvas");a.width=e.width,a.height=e.height;let s=a.getContext("2d");s.drawImage(e,0,0,e.width,e.height);let n=s.getImageData(0,0,e.width,e.height),i=n.data;for(let r=0;r<i.length;r++)i[r]=rt(i[r]/255)*255;return s.putImageData(n,0,0),a}else if(e.data){let a=e.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(rt(a[s]/255)*255):a[s]=rt(a[s]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ps=0,Ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ps++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let s={uuid:this.uuid,url:""},n=this.data;if(n!==null){let i;if(Array.isArray(n)){i=[];for(let r=0,c=n.length;r<c;r++)n[r].isDataTexture?i.push(pn(n[r].image)):i.push(pn(n[r]))}else i=pn(n);s.url=i}return a||(e.images[this.uuid]=s),s}};function pn(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?za.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ms=0,mn=new U,jt=class t extends Bt{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,s=sa,n=sa,i=Ti,r=Ri,c=Pi,h=Ii,b=t.DEFAULT_ANISOTROPY,p=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=Za(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=n,this.magFilter=i,this.minFilter=r,this.anisotropy=b,this.format=c,this.internalFormat=null,this.type=h,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mn).x}get height(){return this.source.getSize(mn).y}get depth(){return this.source.getSize(mn).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let s=e[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let n=this[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}n&&s&&n.isVector2&&s.isVector2||n&&s&&n.isVector3&&s.isVector3||n&&s&&n.isMatrix3&&s.isMatrix3?n.copy(s):this[a]=s}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hn)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case sa:e.x=e.x<0?0:1;break;case wn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case sa:e.y=e.y<0?0:1;break;case wn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Hn;jt.DEFAULT_ANISOTROPY=1;var bt=class{constructor(e=new U(1/0,1/0,1/0),a=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a+=3)this.expandByPoint(Qe.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,s=e.count;a<s;a++)this.expandByPoint(Qe.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let s=Qe.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let s=e.geometry;if(s!==void 0){let i=s.getAttribute("position");if(a===!0&&i!==void 0&&e.isInstancedMesh!==!0)for(let r=0,c=i.count;r<c;r++)e.isMesh===!0?e.getVertexPosition(r,Qe):Qe.fromBufferAttribute(i,r),Qe.applyMatrix4(e.matrixWorld),this.expandByPoint(Qe);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Sa.copy(s.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let n=e.children;for(let i=0,r=n.length;i<r;i++)this.expandByObject(n[i],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qe),Qe.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,s;return e.normal.x>0?(a=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),a<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Ea.subVectors(this.max,ta),Pt.subVectors(e.a,ta),Nt.subVectors(e.b,ta),Dt.subVectors(e.c,ta),lt.subVectors(Nt,Pt),ht.subVectors(Dt,Nt),vt.subVectors(Pt,Dt);let a=[0,-lt.z,lt.y,0,-ht.z,ht.y,0,-vt.z,vt.y,lt.z,0,-lt.x,ht.z,0,-ht.x,vt.z,0,-vt.x,-lt.y,lt.x,0,-ht.y,ht.x,0,-vt.y,vt.x,0];return!gn(a,Pt,Nt,Dt,Ea)||(a=[1,0,0,0,1,0,0,0,1],!gn(a,Pt,Nt,Dt,Ea))?!1:(Aa.crossVectors(lt,ht),a=[Aa.x,Aa.y,Aa.z],gn(a,Pt,Nt,Dt,Ea))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qe).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qe).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(it[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),it[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),it[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),it[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),it[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),it[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),it[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),it[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(it),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},it=[new U,new U,new U,new U,new U,new U,new U,new U],Qe=new U,Sa=new bt,Pt=new U,Nt=new U,Dt=new U,lt=new U,ht=new U,vt=new U,ta=new U,Ea=new U,Aa=new U,Mt=new U;function gn(t,e,a,s,n){for(let i=0,r=t.length-3;i<=r;i+=3){Mt.fromArray(t,i);let c=n.x*Math.abs(Mt.x)+n.y*Math.abs(Mt.y)+n.z*Math.abs(Mt.z),h=e.dot(Mt),b=a.dot(Mt),p=s.dot(Mt);if(Math.max(-Math.max(h,b,p),Math.min(h,b,p))>c)return!1}return!0}var gs=new bt,aa=new U,xn=new U,La=class{constructor(e=new U,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let s=this.center;a!==void 0?s.copy(a):gs.setFromPoints(e).getCenter(s);let n=0;for(let i=0,r=e.length;i<r;i++)n=Math.max(n,s.distanceToSquared(e[i]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let s=this.center.distanceToSquared(e);return a.copy(e),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let a=aa.lengthSq();if(a>this.radius*this.radius){let s=Math.sqrt(a),n=(s-this.radius)*.5;this.center.addScaledVector(aa,n/s),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(xn)),this.expandByPoint(aa.copy(e.center).sub(xn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Be=class t{constructor(e,a,s,n,i,r,c,h,b,p,d,l,o,g,u,f){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,s,n,i,r,c,h,b,p,d,l,o,g,u,f)}set(e,a,s,n,i,r,c,h,b,p,d,l,o,g,u,f){let m=this.elements;return m[0]=e,m[4]=a,m[8]=s,m[12]=n,m[1]=i,m[5]=r,m[9]=c,m[13]=h,m[2]=b,m[6]=p,m[10]=d,m[14]=l,m[3]=o,m[7]=g,m[11]=u,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(e){let a=this.elements,s=e.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,s){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,a,s){return this.set(e.x,a.x,s.x,0,e.y,a.y,s.y,0,e.z,a.z,s.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,s=e.elements,n=1/Ft.setFromMatrixColumn(e,0).length(),i=1/Ft.setFromMatrixColumn(e,1).length(),r=1/Ft.setFromMatrixColumn(e,2).length();return a[0]=s[0]*n,a[1]=s[1]*n,a[2]=s[2]*n,a[3]=0,a[4]=s[4]*i,a[5]=s[5]*i,a[6]=s[6]*i,a[7]=0,a[8]=s[8]*r,a[9]=s[9]*r,a[10]=s[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,s=e.x,n=e.y,i=e.z,r=Math.cos(s),c=Math.sin(s),h=Math.cos(n),b=Math.sin(n),p=Math.cos(i),d=Math.sin(i);if(e.order==="XYZ"){let l=r*p,o=r*d,g=c*p,u=c*d;a[0]=h*p,a[4]=-h*d,a[8]=b,a[1]=o+g*b,a[5]=l-u*b,a[9]=-c*h,a[2]=u-l*b,a[6]=g+o*b,a[10]=r*h}else if(e.order==="YXZ"){let l=h*p,o=h*d,g=b*p,u=b*d;a[0]=l+u*c,a[4]=g*c-o,a[8]=r*b,a[1]=r*d,a[5]=r*p,a[9]=-c,a[2]=o*c-g,a[6]=u+l*c,a[10]=r*h}else if(e.order==="ZXY"){let l=h*p,o=h*d,g=b*p,u=b*d;a[0]=l-u*c,a[4]=-r*d,a[8]=g+o*c,a[1]=o+g*c,a[5]=r*p,a[9]=u-l*c,a[2]=-r*b,a[6]=c,a[10]=r*h}else if(e.order==="ZYX"){let l=r*p,o=r*d,g=c*p,u=c*d;a[0]=h*p,a[4]=g*b-o,a[8]=l*b+u,a[1]=h*d,a[5]=u*b+l,a[9]=o*b-g,a[2]=-b,a[6]=c*h,a[10]=r*h}else if(e.order==="YZX"){let l=r*h,o=r*b,g=c*h,u=c*b;a[0]=h*p,a[4]=u-l*d,a[8]=g*d+o,a[1]=d,a[5]=r*p,a[9]=-c*p,a[2]=-b*p,a[6]=o*d+g,a[10]=l-u*d}else if(e.order==="XZY"){let l=r*h,o=r*b,g=c*h,u=c*b;a[0]=h*p,a[4]=-d,a[8]=b*p,a[1]=l*d+u,a[5]=r*p,a[9]=o*d-g,a[2]=g*d-o,a[6]=c*p,a[10]=u*d+l}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xs,e,ys)}lookAt(e,a,s){let n=this.elements;return Le.subVectors(e,a),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),dt.crossVectors(s,Le),dt.lengthSq()===0&&(Math.abs(s.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),dt.crossVectors(s,Le)),dt.normalize(),Ta.crossVectors(Le,dt),n[0]=dt.x,n[4]=Ta.x,n[8]=Le.x,n[1]=dt.y,n[5]=Ta.y,n[9]=Le.y,n[2]=dt.z,n[6]=Ta.z,n[10]=Le.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let s=e.elements,n=a.elements,i=this.elements,r=s[0],c=s[4],h=s[8],b=s[12],p=s[1],d=s[5],l=s[9],o=s[13],g=s[2],u=s[6],f=s[10],m=s[14],x=s[3],y=s[7],v=s[11],M=s[15],_=n[0],w=n[4],E=n[8],A=n[12],I=n[1],S=n[5],D=n[9],N=n[13],F=n[2],L=n[6],P=n[10],z=n[14],k=n[3],O=n[7],C=n[11],B=n[15];return i[0]=r*_+c*I+h*F+b*k,i[4]=r*w+c*S+h*L+b*O,i[8]=r*E+c*D+h*P+b*C,i[12]=r*A+c*N+h*z+b*B,i[1]=p*_+d*I+l*F+o*k,i[5]=p*w+d*S+l*L+o*O,i[9]=p*E+d*D+l*P+o*C,i[13]=p*A+d*N+l*z+o*B,i[2]=g*_+u*I+f*F+m*k,i[6]=g*w+u*S+f*L+m*O,i[10]=g*E+u*D+f*P+m*C,i[14]=g*A+u*N+f*z+m*B,i[3]=x*_+y*I+v*F+M*k,i[7]=x*w+y*S+v*L+M*O,i[11]=x*E+y*D+v*P+M*C,i[15]=x*A+y*N+v*z+M*B,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],s=e[4],n=e[8],i=e[12],r=e[1],c=e[5],h=e[9],b=e[13],p=e[2],d=e[6],l=e[10],o=e[14],g=e[3],u=e[7],f=e[11],m=e[15];return g*(+i*h*d-n*b*d-i*c*l+s*b*l+n*c*o-s*h*o)+u*(+a*h*o-a*b*l+i*r*l-n*r*o+n*b*p-i*h*p)+f*(+a*b*d-a*c*o-i*r*d+s*r*o+i*c*p-s*b*p)+m*(-n*c*p-a*h*d+a*c*l+n*r*d-s*r*l+s*h*p)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,s){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=a,n[14]=s),this}invert(){let e=this.elements,a=e[0],s=e[1],n=e[2],i=e[3],r=e[4],c=e[5],h=e[6],b=e[7],p=e[8],d=e[9],l=e[10],o=e[11],g=e[12],u=e[13],f=e[14],m=e[15],x=d*f*b-u*l*b+u*h*o-c*f*o-d*h*m+c*l*m,y=g*l*b-p*f*b-g*h*o+r*f*o+p*h*m-r*l*m,v=p*u*b-g*d*b+g*c*o-r*u*o-p*c*m+r*d*m,M=g*d*h-p*u*h-g*c*l+r*u*l+p*c*f-r*d*f,_=a*x+s*y+n*v+i*M;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/_;return e[0]=x*w,e[1]=(u*l*i-d*f*i-u*n*o+s*f*o+d*n*m-s*l*m)*w,e[2]=(c*f*i-u*h*i+u*n*b-s*f*b-c*n*m+s*h*m)*w,e[3]=(d*h*i-c*l*i-d*n*b+s*l*b+c*n*o-s*h*o)*w,e[4]=y*w,e[5]=(p*f*i-g*l*i+g*n*o-a*f*o-p*n*m+a*l*m)*w,e[6]=(g*h*i-r*f*i-g*n*b+a*f*b+r*n*m-a*h*m)*w,e[7]=(r*l*i-p*h*i+p*n*b-a*l*b-r*n*o+a*h*o)*w,e[8]=v*w,e[9]=(g*d*i-p*u*i-g*s*o+a*u*o+p*s*m-a*d*m)*w,e[10]=(r*u*i-g*c*i+g*s*b-a*u*b-r*s*m+a*c*m)*w,e[11]=(p*c*i-r*d*i-p*s*b+a*d*b+r*s*o-a*c*o)*w,e[12]=M*w,e[13]=(p*u*n-g*d*n+g*s*l-a*u*l-p*s*f+a*d*f)*w,e[14]=(g*c*n-r*u*n-g*s*h+a*u*h+r*s*f-a*c*f)*w,e[15]=(r*d*n-p*c*n+p*s*h-a*d*h-r*s*l+a*c*l)*w,this}scale(e){let a=this.elements,s=e.x,n=e.y,i=e.z;return a[0]*=s,a[4]*=n,a[8]*=i,a[1]*=s,a[5]*=n,a[9]*=i,a[2]*=s,a[6]*=n,a[10]*=i,a[3]*=s,a[7]*=n,a[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,s,n))}makeTranslation(e,a,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),s=Math.sin(e);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let s=Math.cos(a),n=Math.sin(a),i=1-s,r=e.x,c=e.y,h=e.z,b=i*r,p=i*c;return this.set(b*r+s,b*c-n*h,b*h+n*c,0,b*c+n*h,p*c+s,p*h-n*r,0,b*h-n*c,p*h+n*r,i*h*h+s,0,0,0,0,1),this}makeScale(e,a,s){return this.set(e,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,a,s,n,i,r){return this.set(1,s,i,0,e,1,r,0,a,n,1,0,0,0,0,1),this}compose(e,a,s){let n=this.elements,i=a._x,r=a._y,c=a._z,h=a._w,b=i+i,p=r+r,d=c+c,l=i*b,o=i*p,g=i*d,u=r*p,f=r*d,m=c*d,x=h*b,y=h*p,v=h*d,M=s.x,_=s.y,w=s.z;return n[0]=(1-(u+m))*M,n[1]=(o+v)*M,n[2]=(g-y)*M,n[3]=0,n[4]=(o-v)*_,n[5]=(1-(l+m))*_,n[6]=(f+x)*_,n[7]=0,n[8]=(g+y)*w,n[9]=(f-x)*w,n[10]=(1-(l+u))*w,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,a,s){let n=this.elements,i=Ft.set(n[0],n[1],n[2]).length(),r=Ft.set(n[4],n[5],n[6]).length(),c=Ft.set(n[8],n[9],n[10]).length();this.determinant()<0&&(i=-i),e.x=n[12],e.y=n[13],e.z=n[14],$e.copy(this);let b=1/i,p=1/r,d=1/c;return $e.elements[0]*=b,$e.elements[1]*=b,$e.elements[2]*=b,$e.elements[4]*=p,$e.elements[5]*=p,$e.elements[6]*=p,$e.elements[8]*=d,$e.elements[9]*=d,$e.elements[10]*=d,a.setFromRotationMatrix($e),s.x=i,s.y=r,s.z=c,this}makePerspective(e,a,s,n,i,r,c=ra,h=!1){let b=this.elements,p=2*i/(a-e),d=2*i/(s-n),l=(a+e)/(a-e),o=(s+n)/(s-n),g,u;if(h)g=i/(r-i),u=r*i/(r-i);else if(c===ra)g=-(r+i)/(r-i),u=-2*r*i/(r-i);else if(c===Cn)g=-r/(r-i),u=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return b[0]=p,b[4]=0,b[8]=l,b[12]=0,b[1]=0,b[5]=d,b[9]=o,b[13]=0,b[2]=0,b[6]=0,b[10]=g,b[14]=u,b[3]=0,b[7]=0,b[11]=-1,b[15]=0,this}makeOrthographic(e,a,s,n,i,r,c=ra,h=!1){let b=this.elements,p=2/(a-e),d=2/(s-n),l=-(a+e)/(a-e),o=-(s+n)/(s-n),g,u;if(h)g=1/(r-i),u=r/(r-i);else if(c===ra)g=-2/(r-i),u=-(r+i)/(r-i);else if(c===Cn)g=-1/(r-i),u=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return b[0]=p,b[4]=0,b[8]=0,b[12]=l,b[1]=0,b[5]=d,b[9]=0,b[13]=o,b[2]=0,b[6]=0,b[10]=g,b[14]=u,b[3]=0,b[7]=0,b[11]=0,b[15]=1,this}equals(e){let a=this.elements,s=e.elements;for(let n=0;n<16;n++)if(a[n]!==s[n])return!1;return!0}fromArray(e,a=0){for(let s=0;s<16;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){let s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e[a+9]=s[9],e[a+10]=s[10],e[a+11]=s[11],e[a+12]=s[12],e[a+13]=s[13],e[a+14]=s[14],e[a+15]=s[15],e}},Ft=new U,$e=new Be,xs=new U(0,0,0),ys=new U(1,1,1),dt=new U,Ta=new U,Le=new U,vi=new Be,Mi=new Ke,ut=class t{constructor(e=0,a=0,s=0,n=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=s,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,s,n=this._order){return this._x=e,this._y=a,this._z=s,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,s=!0){let n=e.elements,i=n[0],r=n[4],c=n[8],h=n[1],b=n[5],p=n[9],d=n[2],l=n[6],o=n[10];switch(a){case"XYZ":this._y=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,o),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(l,b),this._z=0);break;case"YXZ":this._x=Math.asin(-le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,o),this._z=Math.atan2(h,b)):(this._y=Math.atan2(-d,i),this._z=0);break;case"ZXY":this._x=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-d,o),this._z=Math.atan2(-r,b)):(this._y=0,this._z=Math.atan2(h,i));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(l,o),this._z=Math.atan2(h,i)):(this._x=0,this._z=Math.atan2(-r,b));break;case"YZX":this._z=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,b),this._y=Math.atan2(-d,i)):(this._x=0,this._y=Math.atan2(c,o));break;case"XZY":this._z=Math.asin(-le(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(l,b),this._y=Math.atan2(c,i)):(this._x=Math.atan2(-p,o),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,s){return vi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vi,a,s)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return Mi.setFromEuler(this),this.setFromQuaternion(Mi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ut.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vs=0,_i=new U,zt=new Ke,st=new Be,Ra=new U,na=new U,Ms=new U,_s=new Ke,wi=new U(1,0,0),Si=new U(0,1,0),Ei=new U(0,0,1),Ai={type:"added"},ws={type:"removed"},Ut={type:"childadded",child:null},yn={type:"childremoved",child:null},_t=class t extends Bt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vs++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new U,a=new ut,s=new Ke,n=new U(1,1,1);function i(){s.setFromEuler(a,!1)}function r(){a.setFromQuaternion(s,void 0,!1)}a._onChange(i),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Be},normalMatrix:{value:new Y}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return zt.setFromAxisAngle(e,a),this.quaternion.multiply(zt),this}rotateOnWorldAxis(e,a){return zt.setFromAxisAngle(e,a),this.quaternion.premultiply(zt),this}rotateX(e){return this.rotateOnAxis(wi,e)}rotateY(e){return this.rotateOnAxis(Si,e)}rotateZ(e){return this.rotateOnAxis(Ei,e)}translateOnAxis(e,a){return _i.copy(e).applyQuaternion(this.quaternion),this.position.add(_i.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(wi,e)}translateY(e){return this.translateOnAxis(Si,e)}translateZ(e){return this.translateOnAxis(Ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(st.copy(this.matrixWorld).invert())}lookAt(e,a,s){e.isVector3?Ra.copy(e):Ra.set(e,a,s);let n=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?st.lookAt(na,Ra,this.up):st.lookAt(Ra,na,this.up),this.quaternion.setFromRotationMatrix(st),n&&(st.extractRotation(n.matrixWorld),zt.setFromRotationMatrix(st),this.quaternion.premultiply(zt.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ai),Ut.child=e,this.dispatchEvent(Ut),Ut.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(ws),yn.child=e,this.dispatchEvent(yn),yn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),st.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),st.multiply(e.parent.matrixWorld)),e.applyMatrix4(st),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ai),Ut.child=e,this.dispatchEvent(Ut),Ut.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let s=0,n=this.children.length;s<n;s++){let r=this.children[s].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,s=[]){this[e]===a&&s.push(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].getObjectsByProperty(e,a,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Ms),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,_s,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].updateMatrixWorld(e)}updateWorldMatrix(e,a){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",s={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(c=>({...c})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function i(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=i(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let b=0,p=h.length;b<p;b++){let d=h[b];i(e.shapes,d)}else i(e.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,b=this.material.length;h<b;h++)c.push(i(e.materials,this.material[h]));n.material=c}else n.material=i(e.materials,this.material);if(this.children.length>0){n.children=[];for(let c=0;c<this.children.length;c++)n.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];n.animations.push(i(e.animations,h))}}if(a){let c=r(e.geometries),h=r(e.materials),b=r(e.textures),p=r(e.images),d=r(e.shapes),l=r(e.skeletons),o=r(e.animations),g=r(e.nodes);c.length>0&&(s.geometries=c),h.length>0&&(s.materials=h),b.length>0&&(s.textures=b),p.length>0&&(s.images=p),d.length>0&&(s.shapes=d),l.length>0&&(s.skeletons=l),o.length>0&&(s.animations=o),g.length>0&&(s.nodes=g)}return s.object=n,s;function r(c){let h=[];for(let b in c){let p=c[b];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let s=0;s<e.children.length;s++){let n=e.children[s];this.add(n.clone())}return this}};_t.DEFAULT_UP=new U(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ft={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function vn(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var pe=class{constructor(e,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,s)}set(e,a,s){if(a===void 0&&s===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,a,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,a),this}setRGB(e,a,s,n=Xe.workingColorSpace){return this.r=e,this.g=a,this.b=s,Xe.colorSpaceToWorking(this,n),this}setHSL(e,a,s,n=Xe.workingColorSpace){if(e=bs(e,1),a=le(a,0,1),s=le(s,0,1),a===0)this.r=this.g=this.b=s;else{let i=s<=.5?s*(1+a):s+a-s*a,r=2*s-i;this.r=vn(r,i,e+1/3),this.g=vn(r,i,e),this.b=vn(r,i,e-1/3)}return Xe.colorSpaceToWorking(this,n),this}setStyle(e,a=Je){function s(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,r=n[1],c=n[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,a);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,a);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=n[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(i,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=Je){let s=Di[e.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rt(e.r),this.g=rt(e.g),this.b=rt(e.b),this}copyLinearToSRGB(e){return this.r=Ot(e.r),this.g=Ot(e.g),this.b=Ot(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return Xe.workingToColorSpace(Ae.copy(this),e),Math.round(le(Ae.r*255,0,255))*65536+Math.round(le(Ae.g*255,0,255))*256+Math.round(le(Ae.b*255,0,255))}getHexString(e=Je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=Xe.workingColorSpace){Xe.workingToColorSpace(Ae.copy(this),a);let s=Ae.r,n=Ae.g,i=Ae.b,r=Math.max(s,n,i),c=Math.min(s,n,i),h,b,p=(c+r)/2;if(c===r)h=0,b=0;else{let d=r-c;switch(b=p<=.5?d/(r+c):d/(2-r-c),r){case s:h=(n-i)/d+(n<i?6:0);break;case n:h=(i-s)/d+2;break;case i:h=(s-n)/d+4;break}h/=6}return e.h=h,e.s=b,e.l=p,e}getRGB(e,a=Xe.workingColorSpace){return Xe.workingToColorSpace(Ae.copy(this),a),e.r=Ae.r,e.g=Ae.g,e.b=Ae.b,e}getStyle(e=Je){Xe.workingToColorSpace(Ae.copy(this),e);let a=Ae.r,s=Ae.g,n=Ae.b;return e!==Je?`color(${e} ${a.toFixed(3)} ${s.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(n*255)})`}offsetHSL(e,a,s){return this.getHSL(ft),this.setHSL(ft.h+e,ft.s+a,ft.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,s){return this.r=e.r+(a.r-e.r)*s,this.g=e.g+(a.g-e.g)*s,this.b=e.b+(a.b-e.b)*s,this}lerpHSL(e,a){this.getHSL(ft),e.getHSL(Ia);let s=fn(ft.h,Ia.h,a),n=fn(ft.s,Ia.s,a),i=fn(ft.l,Ia.l,a);return this.setHSL(s,n,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,s=this.g,n=this.b,i=e.elements;return this.r=i[0]*a+i[3]*s+i[6]*n,this.g=i[1]*a+i[4]*s+i[7]*n,this.b=i[2]*a+i[5]*s+i[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new pe;pe.NAMES=Di;var xe=new U,Ca=new ye,Ss=0,Te=class{constructor(e,a,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ss++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=s,this.usage=In,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,s){e*=this.itemSize,s*=a.itemSize;for(let n=0,i=this.itemSize;n<i;n++)this.array[e+n]=a.array[s+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Ca.fromBufferAttribute(this,a),Ca.applyMatrix3(e),this.setXY(a,Ca.x,Ca.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)xe.fromBufferAttribute(this,a),xe.applyMatrix3(e),this.setXYZ(a,xe.x,xe.y,xe.z);return this}applyMatrix4(e){for(let a=0,s=this.count;a<s;a++)xe.fromBufferAttribute(this,a),xe.applyMatrix4(e),this.setXYZ(a,xe.x,xe.y,xe.z);return this}applyNormalMatrix(e){for(let a=0,s=this.count;a<s;a++)xe.fromBufferAttribute(this,a),xe.applyNormalMatrix(e),this.setXYZ(a,xe.x,xe.y,xe.z);return this}transformDirection(e){for(let a=0,s=this.count;a<s;a++)xe.fromBufferAttribute(this,a),xe.transformDirection(e),this.setXYZ(a,xe.x,xe.y,xe.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let s=this.array[e*this.itemSize+a];return this.normalized&&(s=ea(s,this.array)),s}setComponent(e,a,s){return this.normalized&&(s=De(s,this.array)),this.array[e*this.itemSize+a]=s,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=ea(a,this.array)),a}setX(e,a){return this.normalized&&(a=De(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=ea(a,this.array)),a}setY(e,a){return this.normalized&&(a=De(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=ea(a,this.array)),a}setZ(e,a){return this.normalized&&(a=De(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=ea(a,this.array)),a}setW(e,a){return this.normalized&&(a=De(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,s){return e*=this.itemSize,this.normalized&&(a=De(a,this.array),s=De(s,this.array)),this.array[e+0]=a,this.array[e+1]=s,this}setXYZ(e,a,s,n){return e*=this.itemSize,this.normalized&&(a=De(a,this.array),s=De(s,this.array),n=De(n,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=n,this}setXYZW(e,a,s,n,i){return e*=this.itemSize,this.normalized&&(a=De(a,this.array),s=De(s,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=n,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==In&&(e.usage=this.usage),e}};var Ba=class extends Te{constructor(e,a,s){super(new Uint16Array(e),a,s)}};var ja=class extends Te{constructor(e,a,s){super(new Uint32Array(e),a,s)}};var Re=class extends Te{constructor(e,a,s){super(new Float32Array(e),a,s)}},Es=0,qe=new Be,Mn=new _t,Lt=new U,Oe=new bt,ia=new bt,_e=new U,et=class t extends Bt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Es++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ni(e)?ja:Ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,s=0){this.groups.push({start:e,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let i=new Y().getNormalMatrix(e);s.applyNormalMatrix(i),s.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qe.makeRotationFromQuaternion(e),this.applyMatrix4(qe),this}rotateX(e){return qe.makeRotationX(e),this.applyMatrix4(qe),this}rotateY(e){return qe.makeRotationY(e),this.applyMatrix4(qe),this}rotateZ(e){return qe.makeRotationZ(e),this.applyMatrix4(qe),this}translate(e,a,s){return qe.makeTranslation(e,a,s),this.applyMatrix4(qe),this}scale(e,a,s){return qe.makeScale(e,a,s),this.applyMatrix4(qe),this}lookAt(e){return Mn.lookAt(e),Mn.updateMatrix(),this.applyMatrix4(Mn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lt).negate(),this.translate(Lt.x,Lt.y,Lt.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let s=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Re(s,3))}else{let s=Math.min(e.length,a.count);for(let n=0;n<s;n++){let i=e[n];a.setXYZ(n,i.x,i.y,i.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bt);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let s=0,n=a.length;s<n;s++){let i=a[s];Oe.setFromBufferAttribute(i),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let s=this.boundingSphere.center;if(Oe.setFromBufferAttribute(e),a)for(let i=0,r=a.length;i<r;i++){let c=a[i];ia.setFromBufferAttribute(c),this.morphTargetsRelative?(_e.addVectors(Oe.min,ia.min),Oe.expandByPoint(_e),_e.addVectors(Oe.max,ia.max),Oe.expandByPoint(_e)):(Oe.expandByPoint(ia.min),Oe.expandByPoint(ia.max))}Oe.getCenter(s);let n=0;for(let i=0,r=e.count;i<r;i++)_e.fromBufferAttribute(e,i),n=Math.max(n,s.distanceToSquared(_e));if(a)for(let i=0,r=a.length;i<r;i++){let c=a[i],h=this.morphTargetsRelative;for(let b=0,p=c.count;b<p;b++)_e.fromBufferAttribute(c,b),h&&(Lt.fromBufferAttribute(e,b),_e.add(Lt)),n=Math.max(n,s.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=a.position,n=a.normal,i=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*s.count),4));let r=this.getAttribute("tangent"),c=[],h=[];for(let E=0;E<s.count;E++)c[E]=new U,h[E]=new U;let b=new U,p=new U,d=new U,l=new ye,o=new ye,g=new ye,u=new U,f=new U;function m(E,A,I){b.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),d.fromBufferAttribute(s,I),l.fromBufferAttribute(i,E),o.fromBufferAttribute(i,A),g.fromBufferAttribute(i,I),p.sub(b),d.sub(b),o.sub(l),g.sub(l);let S=1/(o.x*g.y-g.x*o.y);isFinite(S)&&(u.copy(p).multiplyScalar(g.y).addScaledVector(d,-o.y).multiplyScalar(S),f.copy(d).multiplyScalar(o.x).addScaledVector(p,-g.x).multiplyScalar(S),c[E].add(u),c[A].add(u),c[I].add(u),h[E].add(f),h[A].add(f),h[I].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let E=0,A=x.length;E<A;++E){let I=x[E],S=I.start,D=I.count;for(let N=S,F=S+D;N<F;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new U,v=new U,M=new U,_=new U;function w(E){M.fromBufferAttribute(n,E),_.copy(M);let A=c[E];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),v.crossVectors(_,A);let S=v.dot(h[E])<0?-1:1;r.setXYZW(E,y.x,y.y,y.z,S)}for(let E=0,A=x.length;E<A;++E){let I=x[E],S=I.start,D=I.count;for(let N=S,F=S+D;N<F;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Te(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let l=0,o=s.count;l<o;l++)s.setXYZ(l,0,0,0);let n=new U,i=new U,r=new U,c=new U,h=new U,b=new U,p=new U,d=new U;if(e)for(let l=0,o=e.count;l<o;l+=3){let g=e.getX(l+0),u=e.getX(l+1),f=e.getX(l+2);n.fromBufferAttribute(a,g),i.fromBufferAttribute(a,u),r.fromBufferAttribute(a,f),p.subVectors(r,i),d.subVectors(n,i),p.cross(d),c.fromBufferAttribute(s,g),h.fromBufferAttribute(s,u),b.fromBufferAttribute(s,f),c.add(p),h.add(p),b.add(p),s.setXYZ(g,c.x,c.y,c.z),s.setXYZ(u,h.x,h.y,h.z),s.setXYZ(f,b.x,b.y,b.z)}else for(let l=0,o=a.count;l<o;l+=3)n.fromBufferAttribute(a,l+0),i.fromBufferAttribute(a,l+1),r.fromBufferAttribute(a,l+2),p.subVectors(r,i),d.subVectors(n,i),p.cross(d),s.setXYZ(l+0,p.x,p.y,p.z),s.setXYZ(l+1,p.x,p.y,p.z),s.setXYZ(l+2,p.x,p.y,p.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,s=e.count;a<s;a++)_e.fromBufferAttribute(e,a),_e.normalize(),e.setXYZ(a,_e.x,_e.y,_e.z)}toNonIndexed(){function e(c,h){let b=c.array,p=c.itemSize,d=c.normalized,l=new b.constructor(h.length*p),o=0,g=0;for(let u=0,f=h.length;u<f;u++){c.isInterleavedBufferAttribute?o=h[u]*c.data.stride+c.offset:o=h[u]*p;for(let m=0;m<p;m++)l[g++]=b[o++]}return new Te(l,p,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,s=this.index.array,n=this.attributes;for(let c in n){let h=n[c],b=e(h,s);a.setAttribute(c,b)}let i=this.morphAttributes;for(let c in i){let h=[],b=i[c];for(let p=0,d=b.length;p<d;p++){let l=b[p],o=e(l,s);h.push(o)}a.morphAttributes[c]=h}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let c=0,h=r.length;c<h;c++){let b=r[c];a.addGroup(b.start,b.count,b.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let b in h)h[b]!==void 0&&(e[b]=h[b]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let s=this.attributes;for(let h in s){let b=s[h];e.data.attributes[h]=b.toJSON(e.data)}let n={},i=!1;for(let h in this.morphAttributes){let b=this.morphAttributes[h],p=[];for(let d=0,l=b.length;d<l;d++){let o=b[d];p.push(o.toJSON(e.data))}p.length>0&&(n[h]=p,i=!0)}i&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let s=e.index;s!==null&&this.setIndex(s.clone());let n=e.attributes;for(let b in n){let p=n[b];this.setAttribute(b,p.clone(a))}let i=e.morphAttributes;for(let b in i){let p=[],d=i[b];for(let l=0,o=d.length;l<o;l++)p.push(d[l].clone(a));this.morphAttributes[b]=p}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let b=0,p=r.length;b<p;b++){let d=r[b];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ca=class t extends et{constructor(e=1,a=1,s=1,n=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:s,widthSegments:n,heightSegments:i,depthSegments:r};let c=this;n=Math.floor(n),i=Math.floor(i),r=Math.floor(r);let h=[],b=[],p=[],d=[],l=0,o=0;g("z","y","x",-1,-1,s,a,e,r,i,0),g("z","y","x",1,-1,s,a,-e,r,i,1),g("x","z","y",1,1,e,s,a,n,r,2),g("x","z","y",1,-1,e,s,-a,n,r,3),g("x","y","z",1,-1,e,a,s,n,i,4),g("x","y","z",-1,-1,e,a,-s,n,i,5),this.setIndex(h),this.setAttribute("position",new Re(b,3)),this.setAttribute("normal",new Re(p,3)),this.setAttribute("uv",new Re(d,2));function g(u,f,m,x,y,v,M,_,w,E,A){let I=v/w,S=M/E,D=v/2,N=M/2,F=_/2,L=w+1,P=E+1,z=0,k=0,O=new U;for(let C=0;C<P;C++){let B=C*S-N;for(let q=0;q<L;q++){let j=q*I-D;O[u]=j*x,O[f]=B*y,O[m]=F,b.push(O.x,O.y,O.z),O[u]=0,O[f]=0,O[m]=_>0?1:-1,p.push(O.x,O.y,O.z),d.push(q/w),d.push(1-C/E),z+=1}}for(let C=0;C<E;C++)for(let B=0;B<w;B++){let q=l+B+L*C,j=l+B+L*(C+1),G=l+(B+1)+L*(C+1),oe=l+(B+1)+L*C;h.push(q,j,oe),h.push(j,G,oe),k+=6}c.addGroup(o,k,A),o+=k,l+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fi(t){let e={};for(let a in t){e[a]={};for(let s in t[a]){let n=t[a][s];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][s]=null):e[a][s]=n.clone():Array.isArray(n)?e[a][s]=n.slice():e[a][s]=n}}return e}function Ce(t){let e={};for(let a=0;a<t.length;a++){let s=Fi(t[a]);for(let n in s)e[n]=s[n]}return e}var kt=class t extends et{constructor(e=1,a=1,s=1,n=32,i=1,r=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:s,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:c,thetaLength:h};let b=this;n=Math.floor(n),i=Math.floor(i);let p=[],d=[],l=[],o=[],g=0,u=[],f=s/2,m=0;x(),r===!1&&(e>0&&y(!0),a>0&&y(!1)),this.setIndex(p),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(o,2));function x(){let v=new U,M=new U,_=0,w=(a-e)/s;for(let E=0;E<=i;E++){let A=[],I=E/i,S=I*(a-e)+e;for(let D=0;D<=n;D++){let N=D/n,F=N*h+c,L=Math.sin(F),P=Math.cos(F);M.x=S*L,M.y=-I*s+f,M.z=S*P,d.push(M.x,M.y,M.z),v.set(L,w,P).normalize(),l.push(v.x,v.y,v.z),o.push(N,1-I),A.push(g++)}u.push(A)}for(let E=0;E<n;E++)for(let A=0;A<i;A++){let I=u[A][E],S=u[A+1][E],D=u[A+1][E+1],N=u[A][E+1];(e>0||A!==0)&&(p.push(I,S,N),_+=3),(a>0||A!==i-1)&&(p.push(S,D,N),_+=3)}b.addGroup(m,_,0),m+=_}function y(v){let M=g,_=new ye,w=new U,E=0,A=v===!0?e:a,I=v===!0?1:-1;for(let D=1;D<=n;D++)d.push(0,f*I,0),l.push(0,I,0),o.push(.5,.5),g++;let S=g;for(let D=0;D<=n;D++){let F=D/n*h+c,L=Math.cos(F),P=Math.sin(F);w.x=A*P,w.y=f*I,w.z=A*L,d.push(w.x,w.y,w.z),l.push(0,I,0),_.x=L*.5+.5,_.y=P*.5*I+.5,o.push(_.x,_.y),g++}for(let D=0;D<n;D++){let N=M+D,F=S+D;v===!0?p.push(F,F+1,N):p.push(F+1,F,N),E+=3}b.addGroup(m,E,v===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ka=class t extends et{constructor(e=[],a=[],s=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:a,radius:s,detail:n};let i=[],r=[];c(n),b(s),p(),this.setAttribute("position",new Re(i,3)),this.setAttribute("normal",new Re(i.slice(),3)),this.setAttribute("uv",new Re(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function c(x){let y=new U,v=new U,M=new U;for(let _=0;_<a.length;_+=3)o(a[_+0],y),o(a[_+1],v),o(a[_+2],M),h(y,v,M,x)}function h(x,y,v,M){let _=M+1,w=[];for(let E=0;E<=_;E++){w[E]=[];let A=x.clone().lerp(v,E/_),I=y.clone().lerp(v,E/_),S=_-E;for(let D=0;D<=S;D++)D===0&&E===_?w[E][D]=A:w[E][D]=A.clone().lerp(I,D/S)}for(let E=0;E<_;E++)for(let A=0;A<2*(_-E)-1;A++){let I=Math.floor(A/2);A%2===0?(l(w[E][I+1]),l(w[E+1][I]),l(w[E][I])):(l(w[E][I+1]),l(w[E+1][I+1]),l(w[E+1][I]))}}function b(x){let y=new U;for(let v=0;v<i.length;v+=3)y.x=i[v+0],y.y=i[v+1],y.z=i[v+2],y.normalize().multiplyScalar(x),i[v+0]=y.x,i[v+1]=y.y,i[v+2]=y.z}function p(){let x=new U;for(let y=0;y<i.length;y+=3){x.x=i[y+0],x.y=i[y+1],x.z=i[y+2];let v=f(x)/2/Math.PI+.5,M=m(x)/Math.PI+.5;r.push(v,1-M)}g(),d()}function d(){for(let x=0;x<r.length;x+=6){let y=r[x+0],v=r[x+2],M=r[x+4],_=Math.max(y,v,M),w=Math.min(y,v,M);_>.9&&w<.1&&(y<.2&&(r[x+0]+=1),v<.2&&(r[x+2]+=1),M<.2&&(r[x+4]+=1))}}function l(x){i.push(x.x,x.y,x.z)}function o(x,y){let v=x*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let x=new U,y=new U,v=new U,M=new U,_=new ye,w=new ye,E=new ye;for(let A=0,I=0;A<i.length;A+=9,I+=6){x.set(i[A+0],i[A+1],i[A+2]),y.set(i[A+3],i[A+4],i[A+5]),v.set(i[A+6],i[A+7],i[A+8]),_.set(r[I+0],r[I+1]),w.set(r[I+2],r[I+3]),E.set(r[I+4],r[I+5]),M.copy(x).add(y).add(v).divideScalar(3);let S=f(M);u(_,I+0,x,S),u(w,I+2,y,S),u(E,I+4,v,S)}}function u(x,y,v,M){M<0&&x.x===1&&(r[y]=x.x-1),v.x===0&&v.z===0&&(r[y]=M/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var wt=class t extends ka{constructor(e=1,a=0){let s=(1+Math.sqrt(5))/2,n=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,i,e,a),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:a}}static fromJSON(e){return new t(e.radius,e.detail)}};var la=class t extends et{constructor(e=1,a=.4,s=12,n=48,i=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:s,tubularSegments:n,arc:i},s=Math.floor(s),n=Math.floor(n);let r=[],c=[],h=[],b=[],p=new U,d=new U,l=new U;for(let o=0;o<=s;o++)for(let g=0;g<=n;g++){let u=g/n*i,f=o/s*Math.PI*2;d.x=(e+a*Math.cos(f))*Math.cos(u),d.y=(e+a*Math.cos(f))*Math.sin(u),d.z=a*Math.sin(f),c.push(d.x,d.y,d.z),p.x=e*Math.cos(u),p.y=e*Math.sin(u),l.subVectors(d,p).normalize(),h.push(l.x,l.y,l.z),b.push(g/n),b.push(o/s)}for(let o=1;o<=s;o++)for(let g=1;g<=n;g++){let u=(n+1)*o+g-1,f=(n+1)*(o-1)+g-1,m=(n+1)*(o-1)+g,x=(n+1)*o+g;r.push(u,f,x),r.push(f,m,x)}this.setIndex(r),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Pa(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function As(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var St=class{constructor(e,a,s,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new a.constructor(s),this.sampleValues=a,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,s=this._cachedIndex,n=a[s],i=a[s-1];a:{e:{let r;t:{n:if(!(e<n)){for(let c=s+2;;){if(n===void 0){if(e<i)break n;return s=a.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(i=n,n=a[++s],e<n)break e}r=a.length;break t}if(!(e>=i)){let c=a[1];e<c&&(s=2,i=c);for(let h=s-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(n=i,i=a[--s-1],e>=i)break e}r=s,s=0;break t}break a}for(;s<r;){let c=s+r>>>1;e<a[c]?r=c:s=c+1}if(n=a[s],i=a[s-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return s=a.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,i,n)}return this.interpolate_(s,i,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,i=e*n;for(let r=0;r!==n;++r)a[r]=s[i+r];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends St{constructor(e,a,s,n){super(e,a,s,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sn,endingEnd:Sn}}intervalChanged_(e,a,s){let n=this.parameterPositions,i=e-2,r=e+1,c=n[i],h=n[r];if(c===void 0)switch(this.getSettings_().endingStart){case En:i=e,c=2*a-s;break;case An:i=n.length-2,c=a+n[i]-n[i+1];break;default:i=e,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case En:r=e,h=2*s-a;break;case An:r=1,h=s+n[1]-n[0];break;default:r=e-1,h=a}let b=(s-a)*.5,p=this.valueSize;this._weightPrev=b/(a-c),this._weightNext=b/(h-s),this._offsetPrev=i*p,this._offsetNext=r*p}interpolate_(e,a,s,n){let i=this.resultBuffer,r=this.sampleValues,c=this.valueSize,h=e*c,b=h-c,p=this._offsetPrev,d=this._offsetNext,l=this._weightPrev,o=this._weightNext,g=(s-a)/(n-a),u=g*g,f=u*g,m=-l*f+2*l*u-l*g,x=(1+l)*f+(-1.5-2*l)*u+(-.5+l)*g+1,y=(-1-o)*f+(1.5+o)*u+.5*g,v=o*f-o*u;for(let M=0;M!==c;++M)i[M]=m*r[p+M]+x*r[b+M]+y*r[h+M]+v*r[d+M];return i}},Ga=class extends St{constructor(e,a,s,n){super(e,a,s,n)}interpolate_(e,a,s,n){let i=this.resultBuffer,r=this.sampleValues,c=this.valueSize,h=e*c,b=h-c,p=(s-a)/(n-a),d=1-p;for(let l=0;l!==c;++l)i[l]=r[b+l]*d+r[h+l]*p;return i}},Va=class extends St{constructor(e,a,s,n){super(e,a,s,n)}interpolate_(e){return this.copySampleValue_(e-1)}},je=class{constructor(e,a,s,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pa(a,this.TimeBufferType),this.values=Pa(s,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,s;if(a.toJSON!==this.toJSON)s=a.toJSON(e);else{s={name:e.name,times:Pa(e.times,Array),values:Pa(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(s.interpolation=n)}return s.type=e.ValueTypeName,s}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case oa:a=this.InterpolantFactoryMethodDiscrete;break;case Fa:a=this.InterpolantFactoryMethodLinear;break;case Na:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let s=0,n=a.length;s!==n;++s)a[s]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let s=0,n=a.length;s!==n;++s)a[s]*=e}return this}trim(e,a){let s=this.times,n=s.length,i=0,r=n-1;for(;i!==n&&s[i]<e;)++i;for(;r!==-1&&s[r]>a;)--r;if(++r,i!==0||r!==n){i>=r&&(r=Math.max(r,1),i=r-1);let c=this.getValueSize();this.times=s.slice(i,r),this.values=this.values.slice(i*c,r*c)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let s=this.times,n=this.values,i=s.length;i===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let c=0;c!==i;c++){let h=s[c];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(r!==null&&r>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,r),e=!1;break}r=h}if(n!==void 0&&As(n))for(let c=0,h=n.length;c!==h;++c){let b=n[c];if(isNaN(b)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,b),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),s=this.getValueSize(),n=this.getInterpolation()===Na,i=e.length-1,r=1;for(let c=1;c<i;++c){let h=!1,b=e[c],p=e[c+1];if(b!==p&&(c!==1||b!==e[0]))if(n)h=!0;else{let d=c*s,l=d-s,o=d+s;for(let g=0;g!==s;++g){let u=a[d+g];if(u!==a[l+g]||u!==a[o+g]){h=!0;break}}}if(h){if(c!==r){e[r]=e[c];let d=c*s,l=r*s;for(let o=0;o!==s;++o)a[l+o]=a[d+o]}++r}}if(i>0){e[r]=e[i];for(let c=i*s,h=r*s,b=0;b!==s;++b)a[h+b]=a[c+b];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*s)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),s=this.constructor,n=new s(this.name,e,a);return n.createInterpolant=this.createInterpolant,n}};je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=Fa;var pt=class extends je{constructor(e,a,s){super(e,a,s)}};pt.prototype.ValueTypeName="bool";pt.prototype.ValueBufferType=Array;pt.prototype.DefaultInterpolation=oa;pt.prototype.InterpolantFactoryMethodLinear=void 0;pt.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends je{constructor(e,a,s,n){super(e,a,s,n)}};Wa.prototype.ValueTypeName="color";var qa=class extends je{constructor(e,a,s,n){super(e,a,s,n)}};qa.prototype.ValueTypeName="number";var Xa=class extends St{constructor(e,a,s,n){super(e,a,s,n)}interpolate_(e,a,s,n){let i=this.resultBuffer,r=this.sampleValues,c=this.valueSize,h=(s-a)/(n-a),b=e*c;for(let p=b+c;b!==p;b+=4)Ke.slerpFlat(i,0,r,b-c,r,b,h);return i}},ha=class extends je{constructor(e,a,s,n){super(e,a,s,n)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var mt=class extends je{constructor(e,a,s){super(e,a,s)}};mt.prototype.ValueTypeName="string";mt.prototype.ValueBufferType=Array;mt.prototype.DefaultInterpolation=oa;mt.prototype.InterpolantFactoryMethodLinear=void 0;mt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends je{constructor(e,a,s,n){super(e,a,s,n)}};Ja.prototype.ValueTypeName="vector";var Ka=class{constructor(e,a,s){let n=this,i=!1,r=0,c=0,h,b=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=s,this.abortController=new AbortController,this.itemStart=function(p){c++,i===!1&&n.onStart!==void 0&&n.onStart(p,r,c),i=!0},this.itemEnd=function(p){r++,n.onProgress!==void 0&&n.onProgress(p,r,c),r===c&&(i=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(p){n.onError!==void 0&&n.onError(p)},this.resolveURL=function(p){return h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,d){return b.push(p,d),this},this.removeHandler=function(p){let d=b.indexOf(p);return d!==-1&&b.splice(d,2),this},this.getHandler=function(p){for(let d=0,l=b.length;d<l;d+=2){let o=b[d],g=b[d+1];if(o.global&&(o.lastIndex=0),o.test(p))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zi=new Ka,Ya=class{constructor(e){this.manager=e!==void 0?e:zi,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let s=this;return new Promise(function(n,i){s.load(e,n,a,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vn="\\[\\]\\.:\\/",Ts=new RegExp("["+Vn+"]","g"),Wn="[^"+Vn+"]",Rs="[^"+Vn.replace("\\.","")+"]",Is=/((?:WC+[\/:])*)/.source.replace("WC",Wn),Cs=/(WCOD+)?/.source.replace("WCOD",Rs),Ps=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wn),Ns=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wn),Ds=new RegExp("^"+Is+Cs+Ps+Ns+"$"),Fs=["material","materials","bones","map"],Dn=class{constructor(e,a,s){let n=s||fe.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,n)}getValue(e,a){this.bind();let s=this._targetGroup.nCachedObjects_,n=this._bindings[s];n!==void 0&&n.getValue(e,a)}setValue(e,a){let s=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=s.length;n!==i;++n)s[n].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=e.length;a!==s;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=e.length;a!==s;++a)e[a].unbind()}},fe=class t{constructor(e,a,s){this.path=a,this.parsedPath=s||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,s){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,s):new t(e,a,s)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ts,"")}static parseTrackName(e){let a=Ds.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let s={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},n=s.nodeName&&s.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let i=s.nodeName.substring(n+1);Fs.indexOf(i)!==-1&&(s.nodeName=s.nodeName.substring(0,n),s.objectName=i)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let s=e.skeleton.getBoneByName(a);if(s!==void 0)return s}if(e.children){let s=function(i){for(let r=0;r<i.length;r++){let c=i[r];if(c.name===a||c.uuid===a)return c;let h=s(c.children);if(h)return h}return null},n=s(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let s=this.resolvedProperty;for(let n=0,i=s.length;n!==i;++n)e[a++]=s[n]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let s=this.resolvedProperty;for(let n=0,i=s.length;n!==i;++n)s[n]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let s=this.resolvedProperty;for(let n=0,i=s.length;n!==i;++n)s[n]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let s=this.resolvedProperty;for(let n=0,i=s.length;n!==i;++n)s[n]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,s=a.objectName,n=a.propertyName,i=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let b=a.objectIndex;switch(s){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===b){b=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[s]}if(b!==void 0){if(e[b]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[b]}}let r=e[n];if(r===void 0){let b=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+b+"."+n+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(i!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[i]!==void 0&&(i=e.morphTargetDictionary[i])}h=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=i}else r.fromArray!==void 0&&r.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(h=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Dn;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var zs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Us=`#ifdef USE_ALPHAHASH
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
#endif`,Ls=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Os=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,js=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ks=`#ifdef USE_AOMAP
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
#endif`,Hs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gs=`#ifdef USE_BATCHING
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
#endif`,Vs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ws=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Js=`#ifdef USE_IRIDESCENCE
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
#endif`,Ks=`#ifdef USE_BUMPMAP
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
#endif`,Ys=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$s=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,er=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ar=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nr=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ir=`#define PI 3.141592653589793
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
} // validated`,sr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rr=`vec3 transformedNormal = objectNormal;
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
#endif`,or=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dr="gl_FragColor = linearToOutputTexel( gl_FragColor );",fr=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,br=`#ifdef USE_ENVMAP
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
#endif`,ur=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pr=`#ifdef USE_ENVMAP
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
#endif`,mr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gr=`#ifdef USE_ENVMAP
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
#endif`,xr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_r=`#ifdef USE_GRADIENTMAP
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
}`,wr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Er=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ar=`uniform bool receiveShadow;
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
#endif`,Tr=`#ifdef USE_ENVMAP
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
#endif`,Rr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ir=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nr=`PhysicalMaterial material;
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
#endif`,Dr=`struct PhysicalMaterial {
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
}`,Fr=`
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
#endif`,zr=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ur=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Or=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Br=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vr=`#if defined( USE_POINTS_UV )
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
#endif`,Wr=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xr=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jr=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kr=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yr=`#ifdef USE_MORPHTARGETS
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
#endif`,Zr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$r=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eo=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,to=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ao=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,no=`#ifdef USE_NORMALMAP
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
#endif`,io=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,so=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ro=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oo=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,co=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lo=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ho=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fo=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bo=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uo=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,po=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mo=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,go=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xo=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yo=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vo=`float getShadowMask() {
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
}`,Mo=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_o=`#ifdef USE_SKINNING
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
#endif`,wo=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,So=`#ifdef USE_SKINNING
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
#endif`,Eo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ao=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,To=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ro=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Io=`#ifdef USE_TRANSMISSION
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
#endif`,Co=`#ifdef USE_TRANSMISSION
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
#endif`,Po=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,No=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Do=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fo=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zo=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uo=`uniform sampler2D t2D;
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
}`,Lo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oo=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jo=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ko=`#include <common>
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
}`,Ho=`#if DEPTH_PACKING == 3200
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
}`,Go=`#define DISTANCE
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
}`,Vo=`#define DISTANCE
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
}`,Wo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qo=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xo=`uniform float scale;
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
}`,Jo=`uniform vec3 diffuse;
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
}`,Ko=`#include <common>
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
}`,Yo=`uniform vec3 diffuse;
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
}`,Zo=`#define LAMBERT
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
}`,Qo=`#define LAMBERT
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
}`,$o=`#define MATCAP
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
}`,ec=`#define MATCAP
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
}`,tc=`#define NORMAL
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
}`,ac=`#define NORMAL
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
}`,nc=`#define PHONG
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
}`,ic=`#define PHONG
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
}`,sc=`#define STANDARD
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
}`,rc=`#define STANDARD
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
}`,oc=`#define TOON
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
}`,cc=`#define TOON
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
}`,lc=`uniform float size;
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
}`,hc=`uniform vec3 diffuse;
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
}`,dc=`#include <common>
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
}`,fc=`uniform vec3 color;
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
}`,bc=`uniform float rotation;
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
}`,uc=`uniform vec3 diffuse;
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
}`,Q={alphahash_fragment:zs,alphahash_pars_fragment:Us,alphamap_fragment:Ls,alphamap_pars_fragment:Os,alphatest_fragment:Bs,alphatest_pars_fragment:js,aomap_fragment:ks,aomap_pars_fragment:Hs,batching_pars_vertex:Gs,batching_vertex:Vs,begin_vertex:Ws,beginnormal_vertex:qs,bsdfs:Xs,iridescence_fragment:Js,bumpmap_pars_fragment:Ks,clipping_planes_fragment:Ys,clipping_planes_pars_fragment:Zs,clipping_planes_pars_vertex:Qs,clipping_planes_vertex:$s,color_fragment:er,color_pars_fragment:tr,color_pars_vertex:ar,color_vertex:nr,common:ir,cube_uv_reflection_fragment:sr,defaultnormal_vertex:rr,displacementmap_pars_vertex:or,displacementmap_vertex:cr,emissivemap_fragment:lr,emissivemap_pars_fragment:hr,colorspace_fragment:dr,colorspace_pars_fragment:fr,envmap_fragment:br,envmap_common_pars_fragment:ur,envmap_pars_fragment:pr,envmap_pars_vertex:mr,envmap_physical_pars_fragment:Tr,envmap_vertex:gr,fog_vertex:xr,fog_pars_vertex:yr,fog_fragment:vr,fog_pars_fragment:Mr,gradientmap_pars_fragment:_r,lightmap_pars_fragment:wr,lights_lambert_fragment:Sr,lights_lambert_pars_fragment:Er,lights_pars_begin:Ar,lights_toon_fragment:Rr,lights_toon_pars_fragment:Ir,lights_phong_fragment:Cr,lights_phong_pars_fragment:Pr,lights_physical_fragment:Nr,lights_physical_pars_fragment:Dr,lights_fragment_begin:Fr,lights_fragment_maps:zr,lights_fragment_end:Ur,logdepthbuf_fragment:Lr,logdepthbuf_pars_fragment:Or,logdepthbuf_pars_vertex:Br,logdepthbuf_vertex:jr,map_fragment:kr,map_pars_fragment:Hr,map_particle_fragment:Gr,map_particle_pars_fragment:Vr,metalnessmap_fragment:Wr,metalnessmap_pars_fragment:qr,morphinstance_vertex:Xr,morphcolor_vertex:Jr,morphnormal_vertex:Kr,morphtarget_pars_vertex:Yr,morphtarget_vertex:Zr,normal_fragment_begin:Qr,normal_fragment_maps:$r,normal_pars_fragment:eo,normal_pars_vertex:to,normal_vertex:ao,normalmap_pars_fragment:no,clearcoat_normal_fragment_begin:io,clearcoat_normal_fragment_maps:so,clearcoat_pars_fragment:ro,iridescence_pars_fragment:oo,opaque_fragment:co,packing:lo,premultiplied_alpha_fragment:ho,project_vertex:fo,dithering_fragment:bo,dithering_pars_fragment:uo,roughnessmap_fragment:po,roughnessmap_pars_fragment:mo,shadowmap_pars_fragment:go,shadowmap_pars_vertex:xo,shadowmap_vertex:yo,shadowmask_pars_fragment:vo,skinbase_vertex:Mo,skinning_pars_vertex:_o,skinning_vertex:wo,skinnormal_vertex:So,specularmap_fragment:Eo,specularmap_pars_fragment:Ao,tonemapping_fragment:To,tonemapping_pars_fragment:Ro,transmission_fragment:Io,transmission_pars_fragment:Co,uv_pars_fragment:Po,uv_pars_vertex:No,uv_vertex:Do,worldpos_vertex:Fo,background_vert:zo,background_frag:Uo,backgroundCube_vert:Lo,backgroundCube_frag:Oo,cube_vert:Bo,cube_frag:jo,depth_vert:ko,depth_frag:Ho,distanceRGBA_vert:Go,distanceRGBA_frag:Vo,equirect_vert:Wo,equirect_frag:qo,linedashed_vert:Xo,linedashed_frag:Jo,meshbasic_vert:Ko,meshbasic_frag:Yo,meshlambert_vert:Zo,meshlambert_frag:Qo,meshmatcap_vert:$o,meshmatcap_frag:ec,meshnormal_vert:tc,meshnormal_frag:ac,meshphong_vert:nc,meshphong_frag:ic,meshphysical_vert:sc,meshphysical_frag:rc,meshtoon_vert:oc,meshtoon_frag:cc,points_vert:lc,points_frag:hc,shadow_vert:dc,shadow_frag:fc,sprite_vert:bc,sprite_frag:uc},H={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},Ui={basic:{uniforms:Ce([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:Ce([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new pe(0)}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:Ce([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:Ce([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:Ce([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new pe(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:Ce([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:Ce([H.points,H.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:Ce([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:Ce([H.common,H.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:Ce([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:Ce([H.sprite,H.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distanceRGBA:{uniforms:Ce([H.common,H.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distanceRGBA_vert,fragmentShader:Q.distanceRGBA_frag},shadow:{uniforms:Ce([H.lights,H.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Ui.physical={uniforms:Ce([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var Et=(1+Math.sqrt(5))/2,Ht=1/Et,np=[new U(-Et,Ht,0),new U(Et,Ht,0),new U(-Ht,0,Et),new U(Ht,0,Et),new U(0,Et,-Ht),new U(0,Et,Ht),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];var ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);var op={[Fn]:zn,[Un]:jn,[On]:kn,[Ln]:Bn,[zn]:Fn,[jn]:Un,[kn]:On,[Bn]:Ln};var Qa=new pe,Li=t=>(Qa.set(t),[Qa.r,Qa.g,Qa.b]),T=(t,e,a)=>"#"+new pe(t).lerp(new pe(e),a).getHexString();var pc=new Set(["#9aa0a4","#a8813c","#8a6a30","#c9a040","#d8b040","#4a4c50","#44464a","#55575c","#4a4c52","#55575e","#8a8e92","#8a9098","#b08a3c","#5a5c60","#8f6a34","#d2a53a","#b8bcc2","#a5623a","#7a7c80","#d8ac3e","#60646c","#8a8e92","#7a7e84"]),mc=new Set(["#6a4a2a","#5e4228","#4e3820","#7a5634","#6e4a2a","#4e3420","#4a3424","#3a2a20","#7a4b2a"]),Xn=new Map,Gt=(t,e)=>{if(!Xn.has(t)){let a=e();a.index&&(a=a.toNonIndexed()),Xn.set(t,a)}return Xn.get(t)},Jn=t=>(t=t.index?t.toNonIndexed():t,t.computeVertexNormals(),t),Zn=()=>new U,W=Zn(),Se=Zn(),$a=Zn(),da=new Ke,en=new ut,Kn=new Be,Yn=new Y,gc=new U(0,1,0),Vt=class{constructor(e=!1){this.lo=e,this.t=null,this.mono=null,this.p=[],this.n=[],this.c=[],this.a=[],this.leafP=[],this.leafN=[],this.leafC=[],this.leafA=[],this.m=new Be,this.stack=[]}push(e=0,a=0,s=0,n=0,i=1,r=0,c=0){return this.stack.push(this.m.clone()),this.m.multiply(Kn.compose(W.set(e,a,s),da.setFromEuler(en.set(r,n,c,"YXZ")),Se.set(i,i,i))),this}pop(){return this.m=this.stack.pop(),this}tint(e){let a=Li(e),s=this.t,n=typeof e=="string"?e.toLowerCase():"";if(this.mono){let i=Math.sqrt(a[0]*.3+a[1]*.6+a[2]*.1),r=Li(this.mono),c=.74+.4*Math.min(1,i);return[r[0]*c,r[1]*c,r[2]*c,this.monoT??0]}return pc.has(n)?s=2:mc.has(n)&&s!==0&&(s=1),[...a,s??0]}add(e,a,s,n,i,r,c,h,b=0,p=0,d=0){let l=this.m.clone().multiply(Kn.compose(W.set(s,n,i),da.setFromEuler(en.set(b,p,d,"YXZ")),Se.set(r,c,h))),o=Yn.getNormalMatrix(l),g=e.attributes.position,u=e.attributes.normal,[f,m,x,y]=this.tint(a);for(let v=0;v<g.count;v++)W.fromBufferAttribute(g,v).applyMatrix4(l),this.p.push(W.x,W.y,W.z),W.fromBufferAttribute(u,v).applyMatrix3(o).normalize(),this.n.push(W.x,W.y,W.z),this.c.push(f,m,x),this.a.push(0,0,y);return this}box(e,a,s,n,i=0,r=0,c=0,h=0,b=0,p=0){a=Math.abs(a),s=Math.abs(s),n=Math.abs(n);let d=Math.min(a,s,n);if(this.lo||d<.13)return this.add(Gt("b",()=>Jn(new ca(1,1,1))),e,i,r+s/2,c,a,s,n,h,b,p);let l=Math.min(.07,d*.16),[o,g,u,f]=this.tint(e),m=this.m.clone().multiply(Kn.compose(W.set(i,r+s/2,c),da.setFromEuler(en.set(h,b,p,"YXZ")),Se.set(1,1,1))),x=Yn.getNormalMatrix(m),y=[a/2,s/2,n/2],v=(_,w)=>{W.set(..._).applyMatrix4(m),this.p.push(W.x,W.y,W.z),W.set(...w).applyMatrix3(x).normalize(),this.n.push(W.x,W.y,W.z),this.c.push(o,g,u),this.a.push(0,0,f)},M=(_,w)=>{let E=Se.subVectors(new U(..._[1]),new U(..._[0])).cross($a.subVectors(new U(..._[2]),new U(..._[0]))),A=E.x*w[0][0]+E.y*w[0][1]+E.z*w[0][2]>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let I of A)_[I]&&v(_[I],w[I])};for(let _=0;_<3;_++)for(let w of[-1,1]){let E=(_+1)%3,A=(_+2)%3,I=[0,0,0];I[_]=w,M([[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,D])=>{let N=[0,0,0];return N[_]=w*y[_],N[E]=S*(y[E]-l),N[A]=D*(y[A]-l),N}),[I,I,I,I]);for(let S of[-1,1]){let D=[0,0,0],N=[0,0,0];D[_]=w,N[E]=S;let F=(L,P)=>{let z=[0,0,0];return z[A]=P*(y[A]-l),L?(z[_]=w*y[_],z[E]=S*(y[E]-l)):(z[_]=w*(y[_]-l),z[E]=S*y[E]),z};M([F(1,-1),F(1,1),F(0,1),F(0,-1)],[D,D,N,N])}}for(let _ of[-1,1])for(let w of[-1,1])for(let E of[-1,1]){let A=[[_*y[0],w*(y[1]-l),E*(y[2]-l)],[_*(y[0]-l),w*y[1],E*(y[2]-l)],[_*(y[0]-l),w*(y[1]-l),E*y[2]]],I=[_,w,E],S=_*w*E>0?[0,1,2]:[0,2,1];for(let D of S)v(A[D],I)}return this}cyl(e,a,s,n,i=0,r=0,c=0,h=8,b=0,p=0,d=0){let l=Math.max(a,s)||1,o=Math.round(s/l*20)/20,g=Math.round(a/l*20)/20,u=h<=4?h:this.lo?Math.min(h,8):l<.12?Math.max(6,h):Math.max(12,Math.round(h*1.6));return this.add(Gt(`c${u}|${g}|${o}`,()=>{let f=new kt(o,g,1,u);return u<=4?Jn(f):f}),e,i,r+n/2,c,l,n,l,b,p,d)}ball(e,a,s,n,i=0,r=0,c=0,h=1,b=0,p=0,d=0){let l=Math.max(a,s??0,n??0),o=h<0||h===0&&l>.3&&!this.round?0:this.lo?1:l>.9?3:l>.16?2:1;return this.add(Gt("s"+o+(h<0),()=>o===0?Jn(new wt(1,0)):xc(o)),e,i,r,c,a,s??a,n??a,b,p,d)}rock(e,a,s,n,i=0,r=0,c=0,h=1,b=.22){let p=this.lo?1:Math.max(a,s,n)>.7?3:2;return this.add(Gt(`r${p}|${h%7}|${b}`,()=>{let d=new wt(1,p),l=d.attributes.position,o=h%7*5.1;for(let g=0;g<l.count;g++){W.fromBufferAttribute(l,g).normalize();let f=1+(Math.sin(W.x*3.1+o)*Math.cos(W.y*2.7-o)+Math.sin(W.z*4.3+o*2)*.7+Math.sin(W.x*9+W.y*7+o)*.25)*b,m=W.x*Math.cos(o)+W.z*Math.sin(o)+W.y*.4;m>.55&&(f*=.55/m*.3+.7),l.setXYZ(g,W.x*f,W.y*f,W.z*f)}return yc(d,.5)}),e,i,r,c,a,s,n,0,h*1.3,0)}ring(e,a,s,n=0,i=0,r=0,c=Math.PI/2,h=0,b=14){let p=this.lo?Math.min(12,b):Math.max(18,Math.round(b*1.5)),d=this.lo?5:s/a<.06?6:9;return this.add(Gt(`t${p}|${d}|${(s/a).toFixed(2)}`,()=>new la(1,s/a,d,p)),e,n,i,r,a,a,a,c,h)}limb(e,a,s,n,i=n,r=6){if(Math.max(n,i)<.05||this.lo&&Math.max(n,i)<.2){W.set(...a),Se.set(...s);let u=$a.subVectors(Se,W),f=u.length()||.01,m=Math.max(n,i),x=Math.round(i/m*10)/10,y=Math.round(n/m*10)/10,v=this.lo?4:5,M=Gt(`l${v}|${y}|${x}`,()=>new kt(x,y,1,v)),_=new ut().setFromQuaternion(new Ke().setFromUnitVectors(gc,u.normalize()),"YXZ");return this.add(M,e,(a[0]+s[0])/2,(a[1]+s[1])/2,(a[2]+s[2])/2,m,f,m,_.x,_.y,_.z)}let h=[s[0]-a[0],s[1]-a[1],s[2]-a[2]],b=Math.hypot(...h)||.01,p=h.map(u=>u/b),d=[],l=Math.max(n,i)<.17,o=this.lo?[0]:l?[.7]:[.35,.8],g=(u,f)=>[a[0]+p[0]*u,a[1]+p[1]*u,a[2]+p[2]*u,f,f];d.push(g(-n*.98,n*.12));for(let u of o)d.push(g(-n*Math.sqrt(1-(u*.95+.05)**2)*.98,n*(u*.95+.05)));d.push(g(0,n),g(b,i));for(let u of[...o].reverse())d.push(g(b+i*Math.sqrt(1-(u*.95+.05)**2)*.98,i*(u*.95+.05)));return d.push(g(b+i*.98,i*.12)),this.tube(e,d,this.lo?6:l?7:Math.max(9,r+3),{},p)}loft(e,a,s=14,n={}){return this.tube(e,a,this.lo?Math.max(6,Math.round(s*.55)):s,n,n.axis==="z"?[0,0,1]:[0,1,0])}tube(e,a,s,n,i){let[r,c,h,b]=this.tint(e),p=Math.abs(i[1])>.9?[1,0,0]:[0,1,0],d=n.axis==="z",l,o;d?(l=[1,0,0],o=[0,1,0]):i[1]===1&&!i[0]?(l=[1,0,0],o=[0,0,1]):(W.set(...i).cross(Se.set(...p)).normalize(),l=[W.x,W.y,W.z],Se.set(...i).cross(W),o=[Se.x,Se.y,Se.z]);let g=a.length,u=[],f=n.sq||1,m=n.rough||0;for(let w=0;w<g;w++)for(let E=0;E<s;E++){let A=E/s*6.28319,I=Math.cos(A),S=Math.sin(A),[D,N,F,L,P=L,z]=a[w],k=1+(z??n.fold??0)*Math.cos(A*(n.n||6)+(n.ph||0)+(n.twist||0)*w)+(m?m*(Math.sin(A*3+w*1.7+(n.ph||0))+Math.sin(A*5-w*2.3))*.5:0),O=Math.sign(I)*Math.abs(I)**f*L*k,C=Math.sign(S)*Math.abs(S)**f*P*k;u.push([D+l[0]*O+o[0]*C,N+l[1]*O+o[1]*C,F+l[2]*O+o[2]*C])}let x=(w,E)=>u[Math.max(0,Math.min(g-1,w))*s+(E+s)%s],y=[],v=Math.sign((l[1]*o[2]-l[2]*o[1])*i[0]+(l[2]*o[0]-l[0]*o[2])*i[1]+(l[0]*o[1]-l[1]*o[0])*i[2])*Math.sign((a[g-1][0]-a[0][0])*i[0]+(a[g-1][1]-a[0][1])*i[1]+(a[g-1][2]-a[0][2])*i[2]||1);for(let w=0;w<g;w++)for(let E=0;E<s;E++)W.set(...x(w,E+1)).sub(Se.set(...x(w,E-1))),$a.set(...x(w+1,E)).sub(Se.set(...x(w-1,E))),W.cross($a).multiplyScalar(v),W.lengthSq()<1e-14&&W.set(...i).multiplyScalar(w?1:-1),y.push([W.x,W.y,W.z]);let M=Yn.getNormalMatrix(this.m).clone(),_=(w,E)=>{W.set(...w).applyMatrix4(this.m),this.p.push(W.x,W.y,W.z),W.set(...E).applyMatrix3(M).normalize(),this.n.push(W.x,W.y,W.z),this.c.push(r,c,h),this.a.push(0,0,b)};for(let w=0;w<g-1;w++)for(let E=0;E<s;E++){let A=w*s+E,I=w*s+(E+1)%s,S=A+s,D=I+s;for(let N of v>0?[A,I,D,A,D,S]:[A,D,I,A,S,D])_(u[N],y[N])}for(let[w,E]of[[0,-1],[g-1,1]]){if(n.open||Math.max(a[w][3],a[w][4]??a[w][3])<.004)continue;let A=a[w].slice(0,3),I=Math.sign((a[g-1][0]-a[0][0])*i[0]+(a[g-1][1]-a[0][1])*i[1]+(a[g-1][2]-a[0][2])*i[2]||1)*E,S=i.map(D=>D*I);for(let D=0;D<s;D++){let N=u[w*s+D],F=u[w*s+(D+1)%s];for(let L of v*E>0?[A,N,F]:[A,F,N])_(L,S)}}return this}leaf(e,a,s,n,i,r,c,h,b=0,p=0,d=s,l=n-3,o=i){let[g,u,f]=this.tint(e),m=a%2*.5,x=Math.floor(a/2)*.5;da.setFromEuler(en.set(b,h,p,"YXZ"));for(let[y,v]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){W.set(y*r/2,a===3?v*c:(v-.5)*c,0).applyQuaternion(da),W.x+=s,W.y+=n,W.z+=i,Se.set(W.x-d,(W.y-l)*.9+.6,W.z-o).normalize(),W.applyMatrix4(this.m),this.leafP.push(W.x,W.y,W.z),this.leafN.push(Se.x,Se.y,Se.z);let M=a===3?.55+v*.6:1;this.leafC.push(g*M,u*M,f*M),this.leafA.push(m+(y+1)/2*.5,x+v*.5,5)}return this}geo(){let e=new et,a=(i,r,c)=>{let h=new Float32Array(i.length+r.length);return h.set(i),r.length&&h.set(r,i.length),new Te(h,c)},s=this.p.length/3,n=this.leafP.length/3;return e.setAttribute("position",a(this.p,this.leafP,3)),e.setAttribute("normal",a(this.n,this.leafN,3)),e.setAttribute("color",a(this.c,this.leafC,3)),e.setAttribute("aux",a(this.a,this.leafA,3)),e.addGroup(0,s,0),n&&e.addGroup(s,n,1),e}};function xc(t){let e=new wt(1,t),a=e.attributes.position,s=e.attributes.normal;for(let n=0;n<a.count;n++)s.setXYZ(n,a.getX(n),a.getY(n),a.getZ(n));return e}function yc(t,e){t.computeVertexNormals();let a=t.attributes.position,s=t.attributes.normal,n=new Map,i=r=>`${a.getX(r).toFixed(3)},${a.getY(r).toFixed(3)},${a.getZ(r).toFixed(3)}`;for(let r=0;r<a.count;r++){let c=n.get(i(r))||n.set(i(r),[0,0,0]).get(i(r));c[0]+=s.getX(r),c[1]+=s.getY(r),c[2]+=s.getZ(r)}for(let r=0;r<a.count;r++){let c=n.get(i(r)),h=Math.hypot(...c)||1;W.set(s.getX(r)*e+c[0]/h*(1-e),s.getY(r)*e+c[1]/h*(1-e),s.getZ(r)*e+c[2]/h*(1-e)).normalize(),s.setXYZ(r,W.x,W.y,W.z)}return t}var Wt=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},tn=t=>{let e=2166136261;for(let a=0;a<t.length;a++)e=Math.imul(e^t.charCodeAt(a),16777619);return e>>>0};var me=Math.PI,Ye=me*2,K=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],nt=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],ce=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],fa=t=>Math.hypot(...t)||1e-6,Ze=t=>ce(t,1/fa(t)),Vi=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],be=(t,e,a)=>K(t,ce(nt(e,t),a)),R=(t,e,a)=>{let s=t.t;t.t=e,a(),t.t=s};function se(t,e,a,s,n,i=1){t.lo&&(n=[n[0],Math.max(...n),n[n.length-1]]);let r=nt(s,a),c=Ze(r),h=n.length-1,b=[],p=(d,l)=>[...K(a,ce(c,d)),l,l*i];b.push(p(-n[0]*.7,n[0]*.15)),b.push(p(-n[0]*.45,n[0]*.75)),n.forEach((d,l)=>b.push(p(fa(r)*l/h,d))),b.push(p(fa(r)+n[h]*.45,n[h]*.75)),b.push(p(fa(r)+n[h]*.7,n[h]*.15)),t.tube(e,b,t.lo?5:Math.max(...n)>.16?10:7,{},c)}function Z(t,e,a,s){t.lo&&(s=s.filter((g,u)=>u%2===0),a=a.filter((g,u)=>u%2===0));let n=t.lo?5:Math.max(...s)>.16?11:8,i=a.length,r=t.tint(e),c=[],h=[],b=t.m.elements,p=Math.hypot(b[0],b[1],b[2]),d=[nt(a[0],ce(Ze(nt(a[1],a[0])),s[0]*.6)),...a,K(a[i-1],ce(Ze(nt(a[i-1],a[i-2])),s[i-1]*.7))],l=[s[0]*.15,...s,s[i-1]*.15],o=null;for(let g=0;g<d.length;g++){let u=Ze(nt(d[Math.min(d.length-1,g+1)],d[Math.max(0,g-1)])),f=o||(Math.abs(u[0])<.9?[1,0,0]:[0,0,1]);o=Ze(nt(f,ce(u,Vi(f,u))));let m=[u[1]*o[2]-u[2]*o[1],u[2]*o[0]-u[0]*o[2],u[0]*o[1]-u[1]*o[0]];for(let x=0;x<n;x++){let y=x/n*Ye,v=K(ce(o,Math.cos(y)),ce(m,Math.sin(y))),M=K(d[g],ce(v,l[g]));c.push([b[0]*M[0]+b[4]*M[1]+b[8]*M[2]+b[12],b[1]*M[0]+b[5]*M[1]+b[9]*M[2]+b[13],b[2]*M[0]+b[6]*M[1]+b[10]*M[2]+b[14]]),h.push([(b[0]*v[0]+b[4]*v[1]+b[8]*v[2])/p,(b[1]*v[0]+b[5]*v[1]+b[9]*v[2])/p,(b[2]*v[0]+b[6]*v[1]+b[10]*v[2])/p])}}for(let g=0;g<d.length-1;g++)for(let u=0;u<n;u++){let f=g*n+u,m=g*n+(u+1)%n,x=f+n,y=m+n;for(let v of[f,m,y,f,y,x])t.p.push(...c[v]),t.n.push(...h[v]),t.c.push(r[0],r[1],r[2]),t.a.push(0,0,r[3])}}function an(t,e,a,s,n,i){Z(t,e,[a,be(a,s,.3),be(a,s,.72),s,be(s,n,.3),be(s,n,.72),n],[i[0],i[1],(i[1]+i[2])/2,i[2],i[3],(i[3]+i[4])/2,i[4]])}function nn(t,e,a,s,n){let i=nt(e,t),r=fa(i),c=Ze(i);r=Math.min(r,(a+s)*.999);let h=(a*a-s*s+r*r)/(2*r),b=Math.sqrt(Math.max(0,a*a-h*h)),p=Ze(nt(n,ce(c,Vi(n,c))));return[K(K(t,ce(c,h)),ce(p,b)),K(t,ce(c,r))]}function $n(t,e,a,s,n,i,r){if(t.lo)return t.ball(e,n*.13,n*.15,n*.13,...a);let c=Ze(s),h=Math.abs(c[1])>.97?[1,0,0]:Ze([-c[2],0,c[0]]),b=Ze([h[1]*c[2]-h[2]*c[1],h[2]*c[0]-h[0]*c[2],h[0]*c[1]-h[1]*c[0]]);b[1]>0&&(b=ce(b,-1)),t.ball(e,.09*n,.11*n,.09*n,...K(a,ce(c,.05*n)));for(let d=0;d<4;d++){let l=K(K(a,ce(c,.09*n)),ce(h,(d-1.5)*.055*n)),o=K(l,K(ce(c,.1*n),ce(b,(r?.07:.02)*n))),g=K(o,K(ce(c,(r?-.02:.08)*n),ce(b,(r?.09:.03)*n)));t.limb(e,l,o,.032*n,.028*n,5),t.limb(i||e,o,g,.028*n,(i?.006:.022)*n,5)}let p=K(a,ce(h,-.09*n));t.limb(e,p,K(p,K(ce(c,.13*n),ce(b,.1*n))),.04*n,.028*n,5)}function vc(t,e,a,s){let{feet:n="boot",B:i,F:r}=e,c=r.fs,h=a[2],b=a[0];if(n==="boot")R(t,1,()=>{t.loft(e.boot||"#3f2c1c",[[b,.15*c,h-.2*c,.13*c,.15*c],[b,.19*c,h+.02,.17*c,.19*c],[b,.12*c,h+.34*c,.18*c,.12*c],[b,.08*c,h+.56*c,.13*c,.08*c],[b,.06*c,h+.62*c,.03,.02]],10,{axis:"z"}),se(t,e.boot||"#3f2c1c",a,[b,a[1]+.42*c,h],[.15*i*c,.19*i*c])});else if(n==="hoof")R(t,0,()=>t.loft("#2a221c",[[b,0,h+.08,.19*c,.23*c],[b,.14*c,h+.06,.16*c,.19*c],[b,.3*c,h,.1*c,.11*c]],9));else{t.loft(e.skin,[[b,.11*c,h-.14*c,.1*c,.1*c],[b,.13*c,h+.06,.15*c,.13*c],[b,.08*c,h+.3*c,.17*c,.08*c]],10,{axis:"z"});let p=n==="web";for(let d=-1;d<=1;d++){let l=[b+(d*(p?.24:.12)+s*(p?.05:0))*c,.04,h+(.62-Math.abs(d)*.08)*c];t.limb(e.skin,[b+d*.08*c,.08*c,h+.24*c],l,.07*c,.035*c,5),!t.lo&&!p&&R(t,0,()=>t.limb("#2c261e",l,[l[0]+d*.03,.01,l[2]+.12*c],.03*c,.004,5)),p&&t.ball(e.skin,.06*c,.035,.08*c,...l)}if(p&&!t.lo)for(let d of[-1,1])Pe(t,T(e.skin,"#d8a070",.25),[b,.09,h+.2*c],[b+s*.05+d*.24*c,.05,h+.54*c],[b,.06,h+.62*c])}}function Pe(t,e,a,s,n){let i=t.tint(e),r=Ze([(s[1]-a[1])*(n[2]-a[2])-(s[2]-a[2])*(n[1]-a[1]),(s[2]-a[2])*(n[0]-a[0])-(s[0]-a[0])*(n[2]-a[2]),(s[0]-a[0])*(n[1]-a[1])-(s[1]-a[1])*(n[0]-a[0])]),c=t.m.elements,h=d=>[c[0]*d[0]+c[4]*d[1]+c[8]*d[2]+c[12],c[1]*d[0]+c[5]*d[1]+c[9]*d[2]+c[13],c[2]*d[0]+c[6]*d[1]+c[10]*d[2]+c[14]],b=Math.hypot(c[0],c[1],c[2]),p=d=>[(c[0]*d[0]+c[4]*d[1]+c[8]*d[2])/b,(c[1]*d[0]+c[5]*d[1]+c[9]*d[2])/b,(c[2]*d[0]+c[6]*d[1]+c[10]*d[2])/b];for(let[d,l]of[[[a,s,n],1],[[a,n,s],-1]])for(let o of d)t.p.push(...h(o)),t.n.push(...p(ce(r,l))),t.c.push(i[0],i[1],i[2]),t.a.push(0,0,i[3])}function ae(t,e){let a=e.H,s=a/6,n=e.B??1,i=e.lean||0,r=e.squat||0,c=e.legs||1,h=e.arms||1,b=e.skin,p=e.skinT??4,d=3.05*s*c*(1-r*.42),l=(e.torso||1)*1.85*s,o=d+l*Math.cos(Math.min(1.3,i)),g=l*Math.sin(Math.min(1.3,i))-i*.45*s,u=[0,d,-i*.45*s],f=[0,o,g],m=[0,o+.3*s*Math.cos(i*.7),g+.3*s*Math.sin(i*.7)+.02*s],x=(e.sh??.7)*s*(.55+n*.45),y=K(m,[0,.14*s,(e.jut||0)*s+.02*s]),v={fs:s*(e.footS||1)},M={H:a,u:s,B:n,hip:u,chest:f,neck:m,head:y,sh:x,hipY:d,lean:i,shoulder:[],elbow:[],hand:[],knee:[],ankle:[],F:v},_=(w,E,A,I=0)=>{let S=be(u,f,w);return[S[0],S[1],S[2]+I*s+Math.sin(me*Math.min(1,w))*(e.hump||0)*-.2*s,E*s*n,A*s*n]};M.rings=[_(-.12,.26,.22),_(0,.45,.33),_(.22,.4*(e.waist||1),.29*(e.waist||1)),_(.45,.47,.34,.02),_(.7,.6*(e.ribs||1),.4,.03),_(.9,.66,.39),_(1.02,.57,.31,-.02),[...be(f,m,.6),.22*s*(e.neckR||1),.22*s*(e.neckR||1)],[...be(m,y,.9),.18*s*(e.neckR||1),.18*s*(e.neckR||1)]],e.hidden||R(t,e.torsoT??(e.torsoC?3:p),()=>t.loft(e.torsoC||b,M.rings,18,{sq:.9})),!e.torsoC&&e.muscle&&!t.lo&&R(t,p,()=>{for(let E of[-1,1])t.ball(b,.26*s*n,.2*s*n,.2*s*n,E*x*.6,f[1]+.02,f[2]-.08*s);let w=be(u,f,.8);t.limb(T(b,"#000",.12),[0,w[1]+.25*s,w[2]+.39*s*n],[0,w[1]-.6*s,w[2]+.33*s*n],.014*s,.01*s)});for(let w of[-1,1]){let E=w>0?0:1,A=K(u,[w*.26*s*n,-.05*s,0]),I=e.stance||.36,S=e.feetAt?ce(e.feetAt[E],a):[w*I*s*(.6+n*.4),.3*s,.02*s],D=1.45*s*c,N=1.45*s*c,F,L;if(e.hidden){let P=(3.05*s*c-.3*s)*.505;[F,L]=nn(A,S,P,P,[w*(e.splay||.18),0,1]),M.knee[E]=F,M.ankle[E]=L}else if(e.hock){let P=K(S,[0,.6*s*c,-.32*s]);[F]=nn(A,P,D*.92,N*.78,[w*.25,0,1]),M.knee[E]=F,M.ankle[E]=S,R(t,e.legT??(e.legC?3:p),()=>an(t,e.legC||b,A,F,P,[.3*s*n,.3*s*n,.18*s*n,.17*s*n,.12*s*n])),R(t,p,()=>se(t,e.shinC||b,P,S,[.13*s*n,.1*s*n]))}else{let P=(3.05*s*c-.3*s)*.505;[F,L]=nn(A,S,P,P,[w*(e.splay||.18),0,1]),M.knee[E]=F,M.ankle[E]=L,R(t,e.legT??(e.legC?3:p),()=>an(t,e.legC||b,A,F,L,[.29*s*n,.29*s*n,.17*s*n,.2*s*n,.11*s*n])),e.shinC&&R(t,3,()=>se(t,e.shinC,be(F,L,.12),L,[.18*s*n,.2*s*n,.14*s*n,.11*s*n]))}e.hidden||vc(t,{...e,B:n,F:v},M.ankle[E],w)}for(let w of[-1,1]){let E=w>0?0:1,A=K(f,[w*x,-.04*s,-.02*s]),I=typeof e.hands?.[E]=="function"?e.hands[E](M):e.hands?.[E]?ce(e.hands[E],a):[A[0]+w*.22*s,A[1]-1.95*s*h,A[2]+.18*s],[S,D]=nn(A,I,1.08*s*h,1.05*s*h,e.elbow?e.elbow[E]:[w*.6,-.2,-1]),N=n*(e.armB||1);M.shoulder[E]=A,M.elbow[E]=S,M.hand[E]=D;let F=K(A,[-w*.2*s*N,-.06*s,0]),L=[.19*s*N,.23*s*N,.135*s*N,.16*s*N,.08*s*N];e.hidden||(e.sleeve&&!e.long?(R(t,e.sleeveT??3,()=>an(t,e.sleeve,F,be(F,S,.5),S,[L[0],L[1]*1.08,L[1]*1.02,L[1]*.9,L[2]*1.1])),R(t,p,()=>se(t,b,S,D,[L[2],L[3],L[4]*1.3,L[4]]))):R(t,e.sleeve?e.sleeveT??3:p,()=>an(t,e.sleeve||b,F,S,D,L)),e.noHands||R(t,p,()=>$n(t,e.handC||b,D,e.grips?.[E]?[0,-.3,1]:Ze(nt(D,S)),s*(e.handS||1)*(.7+n*.3),e.claw,e.grips?.[E])))}return M}function te(t,e,a,s,n=4,i=0){t.push(e.head[0],e.head[1]-.1*e.u,e.head[2],0,a*e.u,i),R(t,n,s),t.pop()}var tt=(t,e,a,s,n,i,r,c)=>{if(t.lo){i&&R(t,6,()=>t.ball(i,n*.8,n*.8,n*.5,e,a,s+n*.3));return}R(t,7,()=>t.ball(r||i,n,n,n*.8,e,a,s)),r&&R(t,7,()=>t.ball(i,n*(c?.25:.55),n*(c?.8:.55),n*.4,e*1.03,a,s+n*.6))},X=t=>{for(let e of[-1,1])t(e)},At=(t,e,a,s,n)=>t.limb(e,a,K(a,s),n,.004,5),Fe=(t,e,a,s,n,i,r,c="#e8e0c4")=>{t.lo||R(t,0,()=>{for(let h=0;h<i;h++){let b=h/(i-1)-.5;t.cyl(c,r?n*.28:0,r?0:n*.28,n,b*s,e,a-Math.abs(b)*s*.5,5)}})};function at(t,e,a={}){let s=a.w||1,n=a.jaw||1;t.loft(e,[[0,-.02,0,.15*s*n,.16],[0,.06,.07,.19*s*n,.2],[0,.16,.06,.25*s*n,.25],[0,.3,.03,.29*s,.3],[0,.46,.01,.31*s,.32],[0,.62,-.02,.32*s,.34],[0,.76,-.05,.28*s,.31],[0,.87,-.06,.17*s,.2],[0,.92,-.06,.03,.04]],16),!(t.lo||a.noNose)&&t.limb(e,[0,.5,.3],[0,.34,.38+(a.nose||0)],.03,.055)}var ct=(t,e,a,s,n,i=.09)=>X(r=>t.loft(e,[[r*.28,a-.04,0,.03,i],[r*(.28+s*.45),a+n*.4,-.04,.025,i*1.15],[r*(.28+s),a+n,-.1,.006,.012]],8)),Tt="#6a4a2a",rn="#9aa0a4";function He(t,e,a,s=rn){R(t,1,()=>t.cyl(Tt,.05,.045,a,e[0],Math.max(.05,e[1]-a*.55),e[2]+.04,7));let n=Math.max(.05,e[1]-a*.55)+a;R(t,2,()=>t.loft(s,[[e[0],n-.1,e[2]+.04,.06,.06],[e[0],n+.12,e[2]+.04,.14,.03],[e[0],n+.35,e[2]+.04,.1,.025],[e[0],n+.75,e[2]+.04,.004,.004]],7))}function Ne(t,e,a,s=0,n=.5,i=0){t.push(e[0],e[1],e[2]+.05,0,1,n,i),R(t,2,()=>t.loft("#b8bcc2",[[0,.18,0,.09,.02],[0,a*.4,s*.1,.08+s*.03,.018],[0,a*.75,s*.28,.07+s*.08,.015],[0,a,s*.55,.004,.004]],6,{sq:1.3})),R(t,2,()=>t.box("#8a6a30",.4,.07,.1,0,.12,0)),R(t,1,()=>t.cyl("#3a2a1c",.045,.045,.32,0,-.18,0,7)),t.pop()}function Wi(t,e){t.push(e[0],e[1],e[2]+.05,0,1,.7),R(t,1,()=>t.cyl(Tt,.045,.05,1.9,0,-.4,0,7)),R(t,2,()=>{t.ball("#5a5c60",.17,.2,.17,0,1.55,0);for(let a=0;a<6;a++)t.box("#5a5c60",.05,.32,.38,0,1.4,0,0,a*me/6)}),t.pop()}function ba(t,e,a=3,s="#5e4228"){R(t,1,()=>se(t,s,K(e,[0,-.35,0]),K(e,[.2,a*.72,a*.25]),[.08,.1,.17,.28,.24]))}function gt(t,e,a,s="#7a4b2a",n=rn,i=-.2){t.push(e[0]-.06,e[1]+.12,e[2]+.2,i,1),R(t,1,()=>t.loft(s,[[0,0,-.03,a*.98,a*.98],[0,0,.04,a,a],[0,0,.1,a*.72,a*.72],[0,0,.15,a*.3,a*.3]],18,{axis:"z"})),R(t,2,()=>{t.ring("#8a6a30",a*.96,.05,0,0,.04,0,0,18),t.ball(n,a*.22,a*.22,.14,0,0,.15)}),t.pop()}var ua=(t,e,a,s)=>{R(t,1,()=>t.cyl(Tt,.055,.045,a,e[0],.05,e[2]+.04,7)),s&&s(e[0],a+.1,e[2]+.04)},J=(t,e)=>{let a=t.rings,s=be(t.hip,t.chest,e),n=1;for(;n<a.length-2&&a[n][1]<s[1];)n++;return{p:s,rx:a[n][3],rz:a[n][4]}};function Ie(t,e,a,s="#4a3424",n=1.1,i=.17){let r=J(e,a);return R(t,1,()=>t.loft(s,[[r.p[0],r.p[1]-i/2,r.p[2],r.rx*n,r.rz*n],[r.p[0],r.p[1]+i/2,r.p[2],r.rx*n,r.rz*n]],16,{open:1})),r}function he(t,e,a,s,n=1.25,i=.18,r=3,c=.07){let h=J(e,i);R(t,r,()=>t.loft(a,[[0,s,h.p[2]*.5,h.rx*n*1.18,h.rz*n*1.2,c],[0,(s+h.p[1])/2,h.p[2]*.8,h.rx*(1+n)*.57,h.rz*(1+n)*.6,c*.7],[0,h.p[1],h.p[2],h.rx*1.08,h.rz*1.08,.01]],22,{n:9,open:1}))}function ei(t,e,a,s,n=3,i=1.09){R(t,n,()=>t.loft(a,e.rings.slice(1,7).map(r=>[r[0],r[1],r[2],r[3]*i,r[4]*i]),18,{sq:.9,open:1})),he(t,e,a,s,1.22,.15,n)}function ke(t,e,a,s=2,n=1.12){R(t,s,()=>t.loft(a,e.rings.slice(2,7).map(i=>[i[0],i[1],i[2],i[3]*n,i[4]*n]),18,{sq:.88,open:1}))}function pa(t,e,a,s=.12,n=.98,i=8,r=18){t.lo||R(t,2,()=>{for(let c=0;c<i;c++){let h=J(e,s+(n-s)*c/(i-1));for(let b=0;b<r;b++){let p=(b+c%2/2)/r*Ye,d=Math.sin(p),l=Math.cos(p),o=h.rx*Ye/r*.72;t.box(b%3?a:T(a,"#e0a060",.18),o,o,.05,h.p[0]+d*h.rx*1.15,h.p[1]-o/2,h.p[2]+l*h.rz*1.15,0,p,me/4)}}})}function Rt(t,e,a,s,n=14){let i=J(e,.06),r=i.p[1]-s;R(t,1,()=>{for(let c=0;c<n;c++){let h=c/n*Ye;t.box(a,i.rx*.34,r,.05,i.p[0]+Math.sin(h)*i.rx*1.2,s,i.p[2]+Math.cos(h)*i.rz*1.25,-.1,h)}})}function xt(t,e,a,s=.5){let n=e.chest,i=e.B,r=e.u;R(t,3,()=>t.loft(a,[[0,s,n[2]-.75*r*i,.8*r*i,.14,.13],[0,(s+n[1])*.52,n[2]-.66*r*i,.72*r*i,.11,.09],[0,n[1]-.3*r,n[2]-.5*r*i,.72*r*i,.1,.03],[0,n[1]+.2*r,n[2]-.24*r,.55*r*i,.14,0]],18,{n:8}))}function ot(t,e,a,s=1){let n=J(e,.85),i=J(e,.12);if(R(t,1,()=>{X(r=>{t.limb(a,[r*n.rx*.72,n.p[1]+.1,n.p[2]+n.rz*.9],[0,J(e,.5).p[1],J(e,.5).p[2]+J(e,.5).rz*1.04],.06,.06),t.limb(a,[0,J(e,.5).p[1],J(e,.5).p[2]+J(e,.5).rz*1.04],[-r*i.rx*.8,i.p[1],i.p[2]+i.rz*.8],.06,.06)})}),Ie(t,e,.12,a,1.12,.2),!t.lo)for(let r=0;r<3*s;r++){let c=-1.1+r*1.1;R(t,1,()=>t.box(T(a,"#c0a070",.3),.2,.26,.14,Math.sin(c)*i.rx*1.25,i.p[1]-.34,i.p[2]+Math.cos(c)*i.rz*1.25,0,c))}}function qt(t,e,a,s,n=.03){let i=e.chest,r=e.u,c=e.B;R(t,3,()=>{if(t.loft(a,[[0,n,0,.9*r*c,.76*r*c,.1],[0,e.hipY*.3,0,.72*r*c,.6*r*c,.08],[0,e.hipY*.72,e.hip[2],.57*r*c,.44*r*c,.045],...e.rings.slice(1,7).map((h,b)=>[h[0],h[1],h[2],h[3]*1.14,h[4]*1.18,b<2?.02:0])],26,{n:9}),s){let h=J(e,.2);t.loft(s,[[0,h.p[1]-.1,h.p[2],h.rx*1.2,h.rz*1.24],[0,h.p[1]+.1,h.p[2],h.rx*1.2,h.rz*1.24]],18,{open:1}),t.lo||t.limb(s,[0,h.p[1],h.p[2]+h.rz*1.24],[0,.1,.8*r*c],.08,.1)}})}function on(t,e,a,s,n,i=1,r=!1){t.lo&&(s=s/3|0);let c=i*9301,h=()=>(c=(c*9301+49297)%233280)/233280;R(t,4,()=>{for(let b=0;b<s;b++){let p=.05+h()*.9,d=J(e,p),l=r?(h()-.5)*1.6:h()*Ye,o=n*(.5+h());t.ball(a,o,o*1.2,o*.5,d.p[0]+Math.sin(l)*d.rx*.93,d.p[1],d.p[2]+Math.cos(l)*d.rz*.93,0,0,l)}})}function ti(t,e,a,s,n){t.lo||R(t,4,()=>{[[e.shoulder[0],e.elbow[0]],[e.shoulder[1],e.elbow[1]],[e.elbow[0],e.hand[0]],[e.elbow[1],e.hand[1]],[e.hip,e.knee[0]],[e.hip,e.knee[1]]].forEach(([r,c],h)=>{for(let b=0;b<s;b++){let p=be(r,c,.25+b*.6/s),d=h*2.1+b*2.4;t.ball(a,n,n*1.3,n,p[0]+Math.sin(d)*n*2.4,p[1],p[2]+Math.cos(d)*n*2.4)}})})}function ma(t,e,a,s,n){let i=a;s.forEach((r,c)=>{let h=K(a,r);se(t,e,i,h,[n[c],n[c+1]]),i=h})}var ga=["#b98a62","#a5754e","#8f6242","#c49a74"],cn=["#181210","#2a1c12","#3a2416"],Mc=["#6b4a2e","#4a5560","#7a3b2e","#50603a","#8a7a58","#3f3a4c"];function Oi(t,e){let a=e.col(e.pick(["#64341f","#572c1c","#6e3a20","#4e2a1c"])),s=e.role,n=e.pick(["#c8b48a","#8a3a2a","#3f4a5c","#6a5a3a","#d8ccb0"]),i=e.pick(["spear","sword","maul",null]),r=ae(t,{H:9,B:1.34,skin:a,muscle:!0,stance:.5,legC:s==="robe"?n:void 0,sleeve:s==="robe"?n:void 0,long:s==="robe",feet:"bare",hands:[i&&s!=="robe"?[.19,.43,.1]:s==="robe"?[.19,.5,.1]:null,null],grips:[!!i||s==="robe",!1]});s==="robe"?(qt(t,r,n,"#d0a850",.1),ua(t,r.hand[0],9.4,(c,h,b)=>R(t,2,()=>t.ring("#c9a040",.3,.06,c,h+.2,b,0)))):(s==="war"||e.R()<.3?(ke(t,r,"#6a6c72",2,1.1),pa(t,r,"#8a8e94",.2,.95,7,20),he(t,r,"#4a3424",r.hipY*.66,1.2,.1,1),e.R()<.5&&X(c=>R(t,2,()=>t.ball("#8a6a34",.42,.28,.46,c*(r.sh+.06),r.chest[1],r.chest[2])))):e.R()<.5?ei(t,r,n,r.hipY*.66):he(t,r,n,r.hipY*.62,1.25,.16),ot(t,r,"#4a3424",1),R(t,2,()=>t.box("#c9a040",.34,.3,.08,0,J(r,.12).p[1]-.15,J(r,.12).p[2]+J(r,.12).rz*1.16))),e.lead&&xt(t,r,"#6a1f1a",.8),s!=="robe"&&(i==="spear"&&He(t,r.hand[0],10.2),i==="sword"&&Ne(t,r.hand[0],3.6,.4),i==="maul"&&(R(t,1,()=>t.cyl(Tt,.09,.09,4,r.hand[0][0],r.hand[0][1]-1.6,r.hand[0][2]+.05,8)),R(t,2,()=>t.box("#5a5c60",.9,.6,.6,r.hand[0][0],r.hand[0][1]+2.2,r.hand[0][2]+.05)))),te(t,r,.97,()=>{at(t,a,{w:1.02,jaw:1.22,nose:.02}),t.box(T(a,"#000",.15),.52,.09,.14,0,.5,.24),X(c=>{tt(t,c*.12,.45,.29,.06,"#050404")}),ct(t,a,.44,.16,.08),t.lo||(t.box(T(a,"#000",.45),.24,.035,.05,0,.2,.3),e.lead&&R(t,2,()=>t.ring("#c9a040",.34,.03,0,.68,-.02)))})}function _c(t,e){let a=e.col(e.pick(["#6e4430","#5e3a2a","#7a5038"])),s=ae(t,{H:9,B:1.5,skin:a,muscle:!0,lean:.72,squat:.5,legs:.86,arms:1.45,stance:.58,splay:.45,hump:1.4,jut:.3,sh:.86,armB:1.2,handS:1.6,feet:"bare",claw:"#2a1c14",hands:[n=>[n.sh+.7,1.1,n.chest[2]+.5],n=>[-n.sh-.7,1.1,n.chest[2]+.5]],elbow:[[1,0,-.4],[-1,0,-.4]]});R(t,3,()=>he(t,s,"#3f3226",s.hipY*.55,1.1,.05,3,.14)),t.lo||R(t,8,()=>{for(let n=0;n<16;n++){let i=J(s,.5+n%4*.15),r=me+(n/16-.5)*2.4,c=[Math.sin(r)*i.rx,i.p[1]+n%3*.1,i.p[2]+Math.cos(r)*i.rz];t.limb(T(a,"#000",.5),c,K(c,[Math.sin(r)*.2,-.45,Math.cos(r)*.35]),.08,.008)}}),te(t,s,.9,()=>{at(t,a,{w:1.08,jaw:1.5,noNose:!0}),t.ball(a,.2,.13,.14,0,.28,.32),t.box(T(a,"#000",.2),.6,.13,.2,0,.47,.24),X(n=>{tt(t,n*.11,.42,.31,.045,"#0a0504"),t.lo||t.ball("#120804",.03,.025,.03,n*.06,.29,.45)}),ct(t,a,.42,.22,.1),t.box("#2a0e08",.34,.07,.06,0,.13,.3),Fe(t,.11,.33,.3,.11,4,1)},4,-.1)}function qi(t,e){let a=/giant/.test(e.n),s=e.col(a&&/frost/.test(e.n)?"#a8bcd0":e.pick(["#9a8460","#8a7452","#a88a68"])),n=a?12:9,i=ae(t,{H:n,B:1.55,skin:s,muscle:!0,waist:1.35,lean:.12,stance:.55,feet:"bare",hands:[[.2,.42,.12],null],grips:[!0,!1]});he(t,i,"#5a4228",i.hipY*.55,1.25,.2,3,.14),Ie(t,i,.2,"#2e2016",1.18,.3),ot(t,i,"#3f2c1c",0),/frost/.test(e.n)&&xt(t,i,"#d8d4c8",1),ba(t,i.hand[0],n*.4),te(t,i,.86,()=>{at(t,s,{w:1.1,jaw:1.4,nose:.03}),t.box(T(s,"#000",.15),.55,.1,.15,0,.5,.25),X(r=>tt(t,r*.12,.45,.3,.05,"#3a2008","#d8c890")),ct(t,s,.42,.22,.1),Fe(t,.14,.3,.26,.15,2,1),a&&R(t,8,()=>t.loft("#d8d8d0",[[0,-.3,.2,.08,.06],[0,-.02,.24,.24,.14],[0,.16,.18,.3,.2]],10,{fold:.08,n:9}))})}function Xi(t,e,a,s,n){R(t,7,()=>{t.loft(e,[[0,.2,-.28,.24,.2],[0,.25,-.02,.42,.24],[0,.24,.3,.43,.2],[0,.21,.62,.33,.15],[0,.2,.84,.19,.1],[0,.2,.9,.06,.04]],14,{axis:"z"}),t.loft(T(e,a,.12),[[0,.05,-.1,.32,.11],[0,.06,.3,.37,.09],[0,.09,.66,.26,.06],[0,.11,.84,.1,.03]],12,{axis:"z"})}),t.lo||t.loft("#5a1a12",[[-.4,.13,.28,.012,.02],[-.3,.13,.62,.014,.025],[0,.14,.88,.016,.03],[.3,.13,.62,.014,.025],[.4,.13,.28,.012,.02]],5),X(i=>{R(t,6,()=>t.ball(s,.07,.075,.07,i*.3,.4,.36)),t.lo||(t.ball("#08060a",.018,.07,.045,i*.355,.4,.385),t.box("#08060a",.03,.09,.02,i*.41,.25,-.02))}),Fe(t,.075,.82,.34,.07,6),t.lo||R(t,4,()=>{for(let i=0;i<9;i++){let r=i*2.4+n;t.ball(a,.045,.025,.065,Math.sin(r)*.25,.43-Math.abs(Math.sin(r))*.09,-.15+i*.1)}})}var Ji=t=>({skin:t.col(t.pick(["#16151a","#1c1a1e","#14161a"])),fleck:t.pick(["#e8701a","#f0b020","#d85a14"])});function Bi(t,e){let{skin:a,fleck:s}=Ji(e),n=/builder/.test(e.n),i=/chosen/.test(e.n),r=e.role==="robe"||/weaver|old|tongue/.test(e.n)?"robe":e.pick(["spear","spear",null]),c=ae(t,{H:n?6:6.3,B:n?1.05:.92,skin:a,skinT:7,torso:1.2,legs:n?.9:.72,arms:1.14,squat:n?.1:.4,lean:n?.1:.22,splay:n?.2:.6,stance:n?.4:.6,feet:"web",sh:.58,neckR:1.5,handS:1.25,hands:[r?[.2,.42,.14]:null,null],grips:[!!r,!1]});(i||!n)&&R(t,7,()=>t.loft(i?"#e8e2d0":T(a,"#c8a878",.35),c.rings.slice(1,8).map(h=>[0,h[1],h[2]+h[4]*.3,h[3]*.78,h[4]*.8]),14)),ma(t,a,c.hip,[[0,-.6,-.75],[.15,-1.1,-1.3]],[.26,.15,.03]),on(t,c,s,34,.075,e.seed+2),ti(t,c,s,3,.055),r==="robe"?(he(t,c,e.pick(["#5a1a14","#3a2a4a","#8a5a18"]),c.hipY*.3,1.3,.12),ot(t,c,"#7a6a48",0),ua(t,c.hand[0],6.4,(h,b,p)=>R(t,0,()=>t.ball("#8a9a78",.26,.26,.26,h,b+.1,p)))):(ot(t,c,"#5a4a30",e.R()<.5?1:0),r&&He(t,c.hand[0],7,"#8a8478")),te(t,c,1.05,()=>Xi(t,a,s,e.pick(["#e8c020","#ff8a18","#e8e040"]),e.seed))}function wc(t,e){let{skin:a,fleck:s}=Ji(e),n=e.pick(["spear",null,null]),i=ae(t,{H:6.2,B:1.14,skin:a,skinT:7,torso:1.18,legs:.86,arms:1.25,squat:.92,lean:.95,splay:1.1,stance:.82,feet:"web",sh:.66,neckR:1.9,handS:1.45,hands:[n?r=>[r.sh+.55,2.2,r.chest[2]+.7]:r=>[r.sh+.2,.35,r.chest[2]+.6],r=>[-r.sh-.2,.35,r.chest[2]+.6]],grips:[!!n,!1]});R(t,7,()=>t.loft(T(a,"#d0a870",.4),i.rings.slice(1,8).map(r=>[0,r[1]-r[4]*.25,r[2]+r[4]*.28,r[3]*.8,r[4]*.72]),14)),ma(t,a,i.hip,[[0,-.5,-.85],[.3,-.75,-1.6]],[.32,.18,.04]),on(t,i,s,46,.09,e.seed+5),ti(t,i,s,4,.07),ot(t,i,"#5a4a30",0),n&&He(t,i.hand[0],5.8,"#8a8478"),te(t,i,1.28,()=>Xi(t,a,s,"#f0a818",e.seed),4,.05)}function Sc(t,e){let a=e.col("#cfc4a4"),s=e.pick(["#3a8aff","#ff3a20","#38d868","#b048f0"]),n=ae(t,{H:5.8,B:.34,skin:a,skinT:0,torso:1.1,legs:.95,arms:1.2,squat:.78,lean:.7,splay:1,stance:.7,feet:"web",sh:1.1,noHands:!1,handS:2.2,torsoC:"#1a1612",torsoT:0,hands:[[.26,.34,.2],[-.26,.34,.2]],muscle:!1});R(t,0,()=>{for(let i=0;i<(t.lo?3:6);i++){let r=J(n,.25+i*(t.lo?.27:.13));t.ring(a,.4-i*.012,.045,0,r.p[1],r.p[2],me/2,0,14)}if(!t.lo)for(let i=0;i<9;i++){let r=J(n,i/8);t.ball(a,.09,.09,.09,0,r.p[1],r.p[2]-.2)}[n.knee,n.elbow].flat().forEach(i=>t.ball(a,.14,.14,.14,...i))}),te(t,n,1.15,()=>{t.loft(a,[[0,.2,-.25,.22,.18],[0,.27,.05,.4,.2],[0,.25,.4,.36,.13],[0,.22,.75,.2,.07],[0,.22,.86,.05,.03]],12,{axis:"z"}),t.loft(a,[[-.34,.02,.15,.03,.03],[-.22,-.04,.55,.035,.035],[0,-.05,.76,.04,.04],[.22,-.04,.55,.035,.035],[.34,.02,.15,.03,.03]],6),X(i=>{t.ball("#0a0806",.12,.09,.12,i*.2,.39,.22),R(t,6,()=>t.ball(s,.065,.065,.065,i*.22,.42,.29))}),Fe(t,.1,.7,.36,.12,7)},0)}function Ec(t,e){let a=e.col(e.pick(["#4f6a32","#6a6a30","#3f5a40"])),s=T(a,"#e8d8a0",.55);if(R(t,7,()=>{t.loft(a,[[0,.55,-1.5,.25,.2],[0,.85,-1.1,.75,.55],[0,1.2,-.3,.95,.72],[0,1.45,.45,.85,.6],[0,1.55,1,.72,.42],[0,1.5,1.5,.48,.24],[0,1.45,1.72,.1,.06]],18,{axis:"z"}),t.loft(s,[[0,.45,-.9,.5,.25],[0,.62,0,.78,.4],[0,1,.8,.68,.34],[0,1.22,1.4,.42,.15]],12,{axis:"z"}),X(n=>{se(t,a,[n*.6,1,-.9],[n*1.55,.95,-.1],[.3,.42,.2]),se(t,a,[n*1.55,.95,-.1],[n*1.25,.25,-1.25],[.2,.18,.11]),se(t,a,[n*.62,1.05,.75],[n*1.05,.7,.9],[.22,.17]),se(t,a,[n*1.05,.7,.9],[n*.98,.1,1.35],[.17,.09]);for(let[i,r,c]of[[.98,1.35,1],[1.25,-1.25,1.5]])for(let h=-1;h<2;h++){let b=[n*(i+h*.28*c),.05,r+.45*c];t.limb(a,[n*i,.12,r],b,.07,.035),t.ball(a,.07,.05,.07,...b)}t.ball(a,.26,.26,.26,n*.46,1.98,.95),t.ball("#e0c838",.2,.2,.15,n*.5,2.02,1.09),t.ball("#100c08",.15,.05,.06,n*.52,2.02,1.23)})}),!t.lo){t.loft("#3a140e",[[-.66,1.38,1.05,.02,.02],[-.4,1.36,1.55,.025,.025],[0,1.37,1.74,.025,.025],[.4,1.36,1.55,.025,.025],[.66,1.38,1.05,.02,.02]],6);for(let n=0;n<14;n++){let i=n*2.4;t.ball(T(a,"#101008",.5),.12,.06,.14,Math.sin(i)*.62,1.85-Math.abs(Math.sin(i))*.28,-.7+n*.12)}}}function Ac(t,e){let a=/bugbear|hobgoblin/.test(e.n),s=e.col(e.pick(["#b4983c","#a89038","#c0a44a","#9a8a34"])),n=e.pick(["#9a2a22","#2a5a8a","#6a2a6a","#2a6a42","#c8781c"]),i=e.pick(["#5a4a34","#3a3a44","#6a5a3a"]),r="#141010",c=/chef|cook/.test(e.n),h=/slave|prisoner/.test(e.n),b=e.role==="war",p=h?null:c?"cleaver":b?"spear":e.pick(["sword","club",null,null]),d=ae(t,{H:a?6:4.1,B:1.02,skin:s,legs:.8,torso:1.1,arms:1.24,squat:.24,lean:.16,splay:.9,stance:.48,sh:.66,neckR:1.1,handS:1.2,legC:i,shinC:void 0,feet:h?"bare":"boot",boot:"#4a2e1a",hands:[p?[.22,.46,.14]:null,null],grips:[!!p,!1]});if(X(h?l=>R(t,4,()=>se(t,s,d.knee[l>0?0:1],d.ankle[l>0?0:1],[.11,.1])):l=>R(t,3,()=>{let o=l>0?0:1;se(t,i,d.knee[o],K(d.hip,[l*.24,-.12,0]),[.14,.27,.26])})),b)ke(t,d,"#6e6a58",2,1.1),Rt(t,d,"#4a3424",d.hipY*.7,10);else if(h)he(t,d,"#6a5a44",d.hipY*.66,1.2,.1,3,.12);else{if(ke(t,d,n,3,1.1),!t.lo){let l=J(d,.65);t.limb(T(n,"#f0d060",.7),[0,J(d,.9).p[1],J(d,.9).p[2]+J(d,.9).rz*1.12],[0,J(d,.3).p[1],J(d,.3).p[2]+J(d,.3).rz*1.14],.025,.025)}c&&he(t,d,"#d8d2c0",d.hipY*.5,1.15,.2)}if(Ie(t,d,.14,"#2e2016",1.16,.14),!t.lo){let l=J(d,.1);R(t,1,()=>{t.ball("#6a4a2a",.17,.2,.11,-l.rx*1.05,l.p[1]-.22,l.p[2]+l.rz*.8,1),t.ball("#4a3020",.18,.06,.12,-l.rx*1.05,l.p[1]-.08,l.p[2]+l.rz*.8,1),t.limb("#2e2016",[l.rx*.9,J(d,.95).p[1],J(d,.95).p[2]+J(d,.95).rz],[-l.rx*.8,l.p[1],l.p[2]+l.rz*1.15],.04,.04)}),R(t,2,()=>t.box("#b08a3c",.14,.14,.05,0,l.p[1]-.02,l.p[2]+l.rz*1.2)),X(o=>{let g=o>0?0:1;R(t,1,()=>t.limb("#3a2414",be(d.elbow[g],d.hand[g],.6),be(d.elbow[g],d.hand[g],.86),.1,.09))})}p==="spear"&&(He(t,d.hand[0],5.2),gt(t,d.hand[1],.8)),p==="sword"&&Ne(t,d.hand[0],1.7,.5),p==="club"&&ba(t,d.hand[0],1.6),p==="cleaver"&&R(t,2,()=>t.box("#a8acb2",.05,.55,.8,d.hand[0][0],d.hand[0][1],d.hand[0][2]+.3)),te(t,d,a?1.1:1.28,()=>{if(at(t,s,{w:1.08,jaw:.92,nose:.08}),X(o=>{tt(t,o*.125,.46,.29,.075,"#181004","#ffd83a"),t.lo||t.box(T(s,"#000",.35),.2,.045,.07,o*.13,.55,.3,0,0,o*.3)}),ct(t,s,.46,a?.35:.55,.2),!t.lo){for(let o=0;o<6;o++){let g=o*2.4+e.seed;t.ball(T(s,"#5a3a10",.4),.022,.022,.022,Math.sin(g)*.2,.2+o%4*.13,.28+Math.cos(g)*.03)}R(t,8,()=>X(o=>t.limb(r,[o*.26,.42,.12],[o*.36,.1,.16],.055,.012)))}t.box("#3a1c10",.26,.035,.05,0,.2,.3),Fe(t,.2,.31,.18,.05,4);let l=!b&&!h&&!c&&e.R()<.45;R(t,8,()=>t.loft(r,[[0,.3,-.2,.28,.14],[0,.56,-.14,.36,.27],[0,.76,-.08,.33,.32],[0,.92,-.06,.2,.22],[0,.97,-.06,.03,.04]],14,{fold:.05,n:11})),l&&R(t,3,()=>{let o=e.pick(["#9a2a22","#2a5a8a","#2a6a42","#c8a03a"]);t.cyl(o,.34,.05,.8,0,.74,-.07,14,-.18),t.ring("#d8b040",.33,.035,0,.77,-.07,me/2-.18,0,14)}),c&&R(t,3,()=>t.loft("#e8e2d0",[[0,.74,-.05,.3,.3],[0,1.1,-.06,.38,.36],[0,1.26,-.06,.26,.25],[0,1.3,-.06,.03,.03]],14,{fold:.08,n:9})),b&&R(t,2,()=>t.loft("#6e6a58",[[0,.62,-.04,.37,.39],[0,.82,-.05,.35,.37],[0,1,-.06,.2,.22],[0,1.14,-.06,.02,.02]],14))})}function ai(t,e,a,s){let n=T(a,"#c89a88",.35);R(t,8,()=>{if(t.loft(a,[[0,.1,-.12,.2,.22],[0,.38,-.06,.3,.32],[0,.6,-.06,.3,.32],[0,.8,-.1,.2,.22],[0,.86,-.1,.03,.04]],14),e==="goat"||e==="bull"){let i=e==="bull";t.loft(a,[[0,.42,.1,.25,.25],[0,.3,.4,i?.2:.15,i?.2:.16],[0,.2,.62,i?.2:.12,i?.16:.12],[0,.18,.7,.07,.06]],12,{axis:"z"})}else e==="boar"?t.loft(a,[[0,.42,.1,.27,.27],[0,.32,.38,.19,.18],[0,.3,.62,.14,.13],[0,.3,.68,.14,.14]],12,{axis:"z"}):t.loft(a,[[0,.46,.1,.24,.22],[0,.36,.4,.14,.14],[0,.33,.68,.1,.1],[0,.33,.74,.05,.05]],12,{axis:"z"})}),X(i=>{tt(t,i*.17,.5,.24,.055,"#120a04",e==="goat"?"#d8b040":"#8a5a20"),e==="goat"?(R(t,0,()=>{let r=[[.13,.72,.04],[.27,1.02,-.1],[.45,1.12,-.3],[.55,.98,-.48],[.54,.76,-.48]];for(let c=0;c<4;c++)t.limb("#bcae88",[r[c][0]*i,r[c][1],r[c][2]],[r[c+1][0]*i,r[c+1][1],r[c+1][2]],.1-c*.022,.08-c*.022,7)}),R(t,8,()=>t.limb(a,[i*.27,.52,-.08],[i*.55,.42,-.1],.08,.025))):e==="bull"?(R(t,0,()=>{t.limb("#cabc96",[i*.24,.72,-.04],[i*.62,.78,-.04],.12,.08,8),t.limb("#cabc96",[i*.62,.78,-.04],[i*.7,1.16,.08],.08,.01,8)}),R(t,8,()=>t.limb(a,[i*.28,.56,-.1],[i*.52,.48,-.12],.09,.03))):R(t,8,()=>{t.push(i*.2,.66,-.08,0,1,-.1,-i*.35),t.loft(a,[[0,0,0,.12,.07],[0,.2,0,.1,.04],[0,e==="dog"?.42:.34,0,.01,.015]],8),t.pop()}),e==="boar"&&R(t,0,()=>{t.limb("#e8e0c4",[i*.13,.2,.5],[i*.24,.27,.62],.045,.03),t.limb("#e8e0c4",[i*.24,.27,.62],[i*.24,.44,.62],.03,.006)}),t.lo||t.ball("#140a08",.032,.028,.03,i*.06,e==="dog"?.35:.27,e==="dog"?.75:.69)}),e==="boar"&&R(t,4,()=>t.ball(n,.14,.12,.04,0,.3,.69)),e==="dog"&&R(t,7,()=>t.ball("#140e0c",.065,.05,.05,0,.38,.74)),e==="goat"&&R(t,8,()=>t.cyl(T(a,"#000",.3),.015,.09,.34,0,-.16,.5,6)),e==="bull"&&R(t,2,()=>t.ring("#c9a040",.09,.022,0,.2,.74,0,0,10)),e==="boar"&&R(t,8,()=>{for(let i=0;i<6;i++)t.limb(T(a,"#000",.4),[0,.82-i*.02,.06-i*.07],[0,1-i*.03,-.02-i*.09],.05,.008)})}function ji(t,e){let a=/goat|ram\b/.test(e.n)?"goat":/pig|boar|swine/.test(e.n)?"boar":/dog|hound/.test(e.n)?"dog":["goat","boar","dog"][e.seed%3],s=e.col(a==="goat"?e.pick(["#6a5038","#8a7456","#3f342c"]):a==="boar"?e.pick(["#5a4034","#6a4a3a"]):e.pick(["#7a5a38","#4a3a2c","#9a7a4a"])),n=T(s,"#c08a68",.18),i=/slave|prisoner|cook|smith/.test(e.n),r=/female/.test(e.n),c=/young/.test(e.n),h=e.lead||/sergeant|count|chief/.test(e.n),b=i||r||c||e.role==="robe",p=ae(t,{H:h?6.2:5.4,B:r||c?.95:1.15,skin:n,skinT:8,muscle:!r,hock:!0,feet:a==="goat"?"hoof":"bare",stance:.46,legC:e.role==="robe"?"#5a3a26":n,sleeve:b?void 0:"#5a5c62",sleeveT:2,hands:[b?null:[.21,.46,.12],b?null:[-.21,.52,.16]],grips:[!b,!b]});t.lo||R(t,8,()=>X(d=>{let l=d>0?0:1;for(let o=0;o<7;o++){let g=o<4?be(p.knee[l],p.ankle[l],.15+o*.2):be(p.elbow[l],p.hand[l],.1+(o-4)*.22);At(t,T(s,"#000",o%2?.3:0),K(g,[d*.08,0,-.08]),[d*.08,-.24,-.14],.075)}})),b?e.role==="robe"?(qt(t,p,"#5a3a26","#c8a860",.5),ua(t,p.hand[0],5.8,(d,l,o)=>R(t,0,()=>t.ball("#e8e0c4",.2,.22,.2,d,l+.05,o)))):(ei(t,p,e.pick(["#8a7a58","#6b5a3e","#5a4632"]),p.hipY*.62),Ie(t,p,.12)):(ke(t,p,"#55575e",2,1.1),t.lo||R(t,2,()=>{for(let d=0;d<9;d++){let l=J(p,.1+d*.11);t.loft("#8a8e94",[[l.p[0],l.p[1]-.025,l.p[2],l.rx*1.14,l.rz*1.15],[l.p[0],l.p[1]+.025,l.p[2],l.rx*1.14,l.rz*1.15]],14,{open:1})}}),he(t,p,"#55575e",p.hipY*.72,1.18,.1,2),Rt(t,p,"#5a3a24",p.hipY*.66,12),Ie(t,p,.14,"#3a2414",1.2,.18),He(t,p.hand[0],7.2),gt(t,p.hand[1],1.25,e.pick(["#6a2a20","#7a4b2a","#4a3a5a"]),"#b08a3c"),R(t,1,()=>t.box("#3a2414",.14,1.3,.1,-p.sh*.8,J(p,.1).p[1]-1.2,.15,-.25)),h&&(xt(t,p,"#7a2a1c",.9),X(d=>R(t,2,()=>t.ball("#b08a3c",.3,.2,.32,d*(p.sh+.05),p.chest[1]-.02,p.chest[2]))))),te(t,p,1.02,()=>ai(t,a,s,e),8)}function Tc(t,e){let a=e.col(e.pick(["#4a3224","#2e241e","#6a442a"])),s=T(a,"#c08a68",.35),n=ae(t,{H:8,B:1.42,skin:s,muscle:!0,hock:!0,feet:"hoof",lean:.14,stance:.56,hands:[[.22,.42,.14],null],grips:[!0,!1]});he(t,n,"#5a3a24",n.hipY*.66,1.2,.14),Rt(t,n,"#3a2414",n.hipY*.6,10),ot(t,n,"#3a2414",0);let i=n.hand[0];R(t,1,()=>t.cyl(Tt,.09,.08,5.6,i[0],i[1]-2.4,i[2]+.05,8)),R(t,2,()=>X(r=>{t.push(i[0],i[1]+2.6,i[2]+.05),t.loft(rn,[[r*.08,0,0,.06,.24],[r*.5,0,0,.04,.5],[r*.85,0,0,.006,.78]],8),t.pop()})),te(t,n,1.05,()=>ai(t,"bull",a,e),8,.1)}function ki(t,e,a){let s=e.col(e.pick(["#4a6a3a","#3f6050","#6a6a34","#556e44"])),n=T(s,"#e8d898",.5),i=/female/.test(e.n),r=/hatchling/.test(e.n),c=/elite|chief|sgraal|nisslok/.test(e.n),h=r?null:e.pick(["spear","spear","club","sword"]),b=ae(t,{H:a?7:6.3,B:1.12,skin:s,muscle:!0,lean:.24,squat:.24,hock:!0,feet:"bare",stance:.48,jut:.22,neckR:1.45,claw:"#2a2418",handS:1.15,hands:[h?[.21,.46,.14]:null,h&&c?[-.21,.52,.16]:null],grips:[!!h,c]});if(R(t,4,()=>t.loft(n,b.rings.slice(0,8).map(p=>[0,p[1],p[2]+p[4]*.32,p[3]*.72,p[4]*.78,.03]),14,{n:2})),!t.lo){let p=T(s,"#000",.3);R(t,7,()=>{for(let d=0;d<6;d++){let l=J(b,.08+d*.11);t.loft(T(n,"#000",.18),[[0,l.p[1]-.018,l.p[2]+l.rz*.36,l.rx*.7,l.rz*.76],[0,l.p[1]+.018,l.p[2]+l.rz*.36,l.rx*.7,l.rz*.76]],14,{open:1})}for(let d=0;d<30;d++){let l=J(b,.15+d%8*.11),o=me+(d*.618%1-.5)*2.6;t.ball(p,.085,.06,.035,l.p[0]+Math.sin(o)*l.rx*.98,l.p[1],l.p[2]+Math.cos(o)*l.rz*.98,0,0,o)}}),R(t,0,()=>X(d=>{let l=d>0?0:1;At(t,"#d8ceac",b.elbow[l],[d*.12,.1,-.34],.075),At(t,"#d8ceac",b.knee[l],[d*.06,.16,.28],.07)}))}ma(t,s,K(b.hip,[0,-.1,-.2]),[[0,-.9,-.9],[.15,-1.9,-1.75],[.55,-2.35,-2.7],[1.1,-2.4,-3.3]].map(p=>[p[0],Math.max(p[1],.1-b.hip[1]),p[2]]),[.36,.28,.18,.1,.02]),R(t,0,()=>{for(let p=0;p<(t.lo?4:11);p++){let d=1.02-p*(t.lo?.24:.09),l=J(b,d);t.cyl(T(s,"#000",.35),.11,.004,a?.55:.3,0,l.p[1],l.p[2]-l.rz*.95,5,-1.2)}}),r||(he(t,b,e.pick(["#7a5a34","#5a3a24","#8a7a4a"]),b.hipY*.64,1.15,.06,3,.12),ot(t,b,"#4a3420",0),t.lo||R(t,0,()=>{for(let p=0;p<9;p++){let d=J(b,.96),l=-1.1+p*.27;t.cyl("#e0d6b8",.03,.004,.2,Math.sin(l)*d.rx*1.02,d.p[1]-.12-Math.cos(l)*.1,d.p[2]+Math.cos(l)*d.rz*1.1,4,me)}})),h==="spear"&&He(t,b.hand[0],7.2,"#8a8478"),h==="club"&&ba(t,b.hand[0],2.8),h==="sword"&&Ne(t,b.hand[0],2.4,.7),h&&c&&(gt(t,b.hand[1],1.1,"#3a4a30","#e0d6b8"),X(p=>R(t,1,()=>t.ball("#5a4028",.32,.22,.34,p*(b.sh+.06),b.chest[1]-.02,b.chest[2])))),te(t,b,1.08,()=>{t.loft(s,[[0,.2,-.2,.24,.22],[0,.34,.06,.33,.27],[0,.3,.34,.27,.2],[0,.25,.66,.18,.13],[0,.24,.94,.14,.11],[0,.23,1.02,.07,.05]],14,{axis:"z"}),t.loft(n,[[0,.09,-.1,.22,.1],[0,.09,.3,.2,.08],[0,.11,.66,.13,.06],[0,.13,.94,.09,.035]],10,{axis:"z"}),X(p=>{tt(t,p*.22,.5,.22,.07,"#0c0804","#e0b028",1),t.box(T(s,"#000",.25),.13,.07,.24,p*.2,.55,.22,0,0,p*.25),t.lo||t.ball("#100a06",.022,.02,.03,p*.06,.31,1)}),Fe(t,.1,.9,.22,.09,5),Fe(t,.1,.66,.34,.08,4),R(t,0,()=>{for(let p=0;p<4;p++)t.cyl(T(s,i?"#d86a3a":"#000",i?.6:.35),.08,.004,a||c?.48-p*.05:.24-p*.02,0,.56-p*.03,.05-p*.12,5,-.6)})})}var sn="#9a4c22",ni="#6e1414";function Rc(t,e){let a=T(e,"#200400",.45);R(t,2,()=>{t.loft(e,[[0,.56,-.07,.37,.39],[0,.72,-.04,.39,.41],[0,.9,-.06,.3,.32],[0,1.03,-.07,.1,.12]],16),t.ring(a,.39,.045,0,.62,-.04,me/2,0,16),t.limb(e,[0,.84,.24],[0,.84,.62],.17,.12,8),t.limb(e,[0,.84,.62],[0,.66,.84],.12,.075,8),t.limb(a,[0,.66,.84],[0,.5,.86],.07,.05,8),X(s=>{t.push(s*.24,.88,-.06,0,1,-.08,-s*.22),t.box(e,.17,.6,.08,0,0,0),t.box(a,.19,.07,.1,0,.6,0),t.pop(),t.box(e,.07,.42,.2,s*.34,.14,.1,0,0,-s*.05),t.ball("#140604",.05,.035,.03,s*.2,.76,.34)}),t.box(e,.5,.42,.07,0,.18,-.36,.2)})}function Ic(t,e,a){ke(t,e,ni,2,1.1),pa(t,e,"#8e1c18",.14,.96,8,19),Rt(t,e,"#5a1410",e.hipY*.64,13),Ie(t,e,.14,"#3a1a12",1.2,.18),X(s=>{let n=s>0?0:1;R(t,2,()=>{se(t,sn,be(e.knee[n],e.ankle[n],.08),be(e.knee[n],e.ankle[n],.86),[.19,.22,.17,.13]),se(t,sn,be(e.elbow[n],e.hand[n],.2),be(e.elbow[n],e.hand[n],.82),[.18,.13]),t.ball(a>1?"#d8b040":sn,.28,.2,.3,s*(e.sh+.04),e.chest[1]-.02,e.chest[2])})})}function Cc(t,e){let a=e.col(e.pick(ga)),s=/elite|sergeant/.test(e.n),n=ae(t,{H:5.6+(s?.25:0),B:1.04,skin:a,legC:"#3a1a16",shinC:"#3a1a16",sleeve:ni,boot:"#3a2416",hands:[[.19,.48,.13],[-.19,.54,.17]],grips:[!0,!0]});ke(t,n,"#7a1a16",2,1.1),pa(t,n,"#97241c",.16,.95,7,18),he(t,n,"#6e1a16",n.hipY*.66,1.15,.1),Rt(t,n,"#3a1c12",n.hipY*.72,12),Ie(t,n,.14,"#2e1a10",1.2,.16),s&&ke(t,n,"#9a7438",2,1.16),X(i=>R(t,2,()=>{for(let r=0;r<3;r++)t.ball(r?"#8a2018":"#b0683a",.3-r*.025,.13,.32-r*.02,i*(n.sh+.03+r*.07),n.chest[1]+.04-r*.17,n.chest[2],2,0,0,-i*.35)})),He(t,n.hand[0],7),gt(t,n.hand[1],1.2,"#6a3020","#b0683a"),te(t,n,.93,()=>{e.head("man",a,e.pick(cn)),R(t,2,()=>{t.loft("#8a5a34",[[0,.55,-.08,.37,.36],[0,.75,-.05,.38,.39],[0,.94,-.06,.24,.25],[0,1.04,-.06,.03,.03]],14),t.ring("#6e1a16",.37,.045,0,.6,-.06,me/2,0,14),t.box("#8a5a34",.06,.34,.05,0,.3,.36),X(i=>t.box("#8a5a34",.06,.34,.22,i*.34,.14,.12,0,0,-i*.08))}),R(t,8,()=>{for(let i=0;i<(t.lo?4:11);i++){let r=i/(t.lo?3:10);At(t,"#a82018",[0,.98+Math.sin(me*r)*.08,.22-r*.58],[0,(s?.42:.26)*(.6+Math.sin(me*r)*.5),-.12],.06)}})})}function Pc(t,e){let a=e.col(e.pick(ga)),s=/pontif/.test(e.n)?3:/deacon/.test(e.n)?2:1,n=/junienos/.test(e.n),i=ae(t,{H:5.7,B:1.02,skin:a,legC:"#5a1410",shinC:n?void 0:"#5a1410",sleeve:n?"#8a1a14":ni,long:n,boot:"#3a2416",hands:[[.2,.5,.15],null],grips:[!0,!1]});n?(qt(t,i,"#8a1a14","#d8b040"),R(t,2,()=>se(t,"#8a1a14",i.elbow[0],i.hand[0],[.2,.16]))):(Ic(t,i,s),s>1&&xt(t,i,s>2?"#2a0c0a":"#8a1a14",.6)),s>2?Qn(t,i.hand[0],"#1a1210"):Qn(t,i.hand[0],s>1?"#7a4a2a":"#c8b488"),n||Wi(t,K(i.hand[1],[0,-.25,-.1])),te(t,i,.93,()=>{e.head("bald",a,e.pick(cn)),n?R(t,3,()=>{t.loft("#8a1a14",[[0,.5,-.14,.36,.34],[0,.8,-.06,.39,.4],[0,1.02,-.07,.2,.22],[0,1.08,-.07,.03,.03]],14),t.limb("#8a1a14",[0,.82,.24],[0,.66,.7],.14,.05),X(r=>t.box("#8a1a14",.14,.36,.06,r*.2,.96,-.1))}):Rc(t,s>2?"#c8843c":sn)})}function Qn(t,e,a){let s=e[0],n=e[2]+.05;R(t,1,()=>{t.cyl(a,.045,.045,3.3,s,.35,n,7),X(i=>t.limb(a,[s,.4,n],[s+i*.17,.04,n],.04,.025)),t.limb(a,[s,3.6,n],[s,3.94,n+.14],.055,.07),t.limb(a,[s,3.94,n+.14],[s,3.76,n+.55],.075,.035),X(i=>t.box(a,.055,.2,.055,s+i*.07,3.95,n+.07))})}function Nc(t,e){let a=e.col(e.pick(ga)),s=e.pick(["#6e1c18","#561414","#7a2a1c","#4a1a1c"]),n=e.R()<.5,i=e.pick(["dagger","dagger",null,"staff"]),r=ae(t,{H:e.pick([5.4,5.6,5.75]),B:e.pick([.9,1,1.05]),skin:a,torsoC:"#7a6a52",legC:s,sleeve:s,long:!0,hands:[i?[.19,.48,.14]:[.04,.52,.2],i?null:[-.04,.52,.2]],grips:[!!i,!1]});qt(t,r,s,e.pick(["#c8a050","#1a1210","#b0683a"])),i==="dagger"&&Ne(t,r.hand[0],1.1,.2,1.3),i==="staff"&&Qn(t,r.hand[0],"#4a3424"),te(t,r,.93,()=>{e.head(e.R()<.3?"woman":"man",a,e.pick(cn)),n&&R(t,3,()=>t.loft(s,[[0,-.02,-.2,.4,.24],[0,.4,-.2,.43,.34],[0,.76,-.14,.42,.38],[0,1.02,-.12,.26,.3],[0,1.1,-.14,.03,.05]],16,{fold:.03,n:9}))})}function Dc(t,e){let a=/greater/.test(e.n),s=e.col(a?"#5a4634":"#6a5a4a"),n="#e4dcc4",i=ae(t,{H:a?8:6.6,B:.72,skin:s,torso:1.05,legs:1.08,arms:1.15,sh:.75,feet:"bare",hands:[[.2,.47,.13],[-.2,.47,.13]],grips:[!0,!0]});he(t,i,n,i.hipY*.6,1.3,.08,3,.1),Ie(t,i,.1,"#c9a040",1.2,.22),R(t,2,()=>{let r=J(i,.97);t.loft("#c9a040",[[0,r.p[1]-.42,r.p[2]+.05,r.rx*1.05,r.rz*1.2],[0,r.p[1],r.p[2],r.rx*.8,r.rz*1.05],[0,r.p[1]+.16,r.p[2],r.rx*.36,r.rz*.7]],18,{open:1}),t.loft("#2a5a8a",[[0,r.p[1]-.24,r.p[2]+.05,r.rx*.99,r.rz*1.22],[0,r.p[1]-.14,r.p[2]+.05,r.rx*.94,r.rz*1.2]],18,{open:1})}),a&&X(r=>{let c=K(i.chest,[r*i.sh*.8,-.55,-.15]),h=K(c,[r*1.25,.25,-.1]),b=K(h,[r*.1,1.05,.9]);R(t,4,()=>{se(t,s,c,h,[.16,.14,.1]),se(t,s,h,b,[.1,.11,.06]),$n(t,s,b,[0,.3,1],1.2,"#1a1410",!0)}),Ne(t,b,2.5,.9,.2,-r*.3)}),X(r=>Ne(t,i.hand[r>0?0:1],2.5,.9,.7)),a?te(t,i,.95,()=>e.head("baboon",T(s,"#888",.3),"#8a7a5a"),8):te(t,i,1.02,()=>{R(t,3,()=>t.loft("#2a5a8a",[[0,-.35,-.12,.44,.2],[0,.1,-.18,.42,.22],[0,.5,-.14,.34,.25],[0,.72,-.05,.2,.22],[0,.78,-.04,.03,.05]],16,{fold:.04,n:14})),t.loft("#e8e4d8",[[0,-.05,-.04,.15,.15],[0,.2,0,.18,.2],[0,.46,.04,.24,.28],[0,.64,.02,.16,.2],[0,.7,.02,.03,.04]],14),R(t,0,()=>{t.limb("#2a2420",[0,.42,.24],[0,.34,.62],.095,.07),t.limb("#2a2420",[0,.34,.62],[0,.14,.92],.07,.045),t.limb("#2a2420",[0,.14,.92],[0,-.14,1.06],.045,.015)}),X(c=>tt(t,c*.2,.46,.2,.055,"#ffb828"))},8)}function Fc(t,e){let a=e.col(/spotted/.test(e.n)?"#9a6a3a":"#8a5a6a"),s="#cdc4a8",n=e.pick([4.6,5,5.4]),i=ae(t,{H:n,B:.62,skin:s,skinT:5,torso:1.1,arms:1.25,legs:.96,neckR:1.7,sh:.7,feet:"bare",elbow:[[1,-.6,-.2],[-1,-.6,-.2]],hands:[[.28,.42,.1],[-.3,.5,.12]],grips:[!1,!1]}),r=i.head,c=i.u;R(t,5,()=>{if(t.loft("#d8ccb0",[[r[0],r[1]-.1,r[2],.22*c,.22*c],[r[0],r[1]+.42*c,r[2],.26*c,.26*c]],12),t.loft("#c8b898",[[r[0],r[1]+.42*c,r[2],.24*c,.24*c],[r[0],r[1]+.34*c,r[2],.86*c,.86*c,.03]],26,{n:26,open:1}),t.loft(a,[[r[0],r[1]+.34*c,r[2],.88*c,.88*c],[r[0],r[1]+.56*c,r[2],.82*c,.82*c],[r[0],r[1]+.98*c,r[2],.5*c,.5*c],[r[0],r[1]+1.28*c,r[2],.18*c,.18*c],[r[0],r[1]+1.34*c,r[2],.02,.02]],20,{rough:.04}),!t.lo&&/spotted/.test(e.n))for(let h=0;h<12;h++){let b=h*2.4,p=(.2+h*.045)*c;t.ball("#ece4cc",.09*c,.05*c,.09*c,r[0]+Math.cos(b)*p,r[1]+(1.26-(p/c)**2*1.05)*c,r[2]+Math.sin(b)*p)}}),X(h=>R(t,7,()=>t.ball("#1a1410",.07*c,.09*c,.05*c,r[0]+h*.1*c,r[1]+.16*c,r[2]+.22*c))),e.R()<.6&&ot(t,i,"#6a5a40",1)}function zc(t,e){let a=e.col(e.pick(["#a5784e","#7a4a30","#8e603c"])),s=e.pick(["#c8641c","#3a78b8","#c8641c"]),n=/robot|tactical|security/.test(e.n),i=ae(t,{H:7.6,B:.74,skin:a,torso:1,legs:1.1,arms:1.2,sh:.74,torsoC:/malachite/.test(e.n)?"#2a7a58":s,legC:/malachite/.test(e.n)?"#2a7a58":s,sleeve:s,boot:"#4a4c52",handS:1.2,hands:[null,null]});ot(t,i,"#5a5c64",1),R(t,6,()=>t.ball("#6ae8ff",.07,.07,.05,0,J(i,.12).p[1],J(i,.12).p[2]+J(i,.12).rz*1.22)),te(t,i,1,()=>{t.loft(a,[[0,-.03,0,.12,.13],[0,.14,.07,.18,.2],[0,.34,.05,.28,.3],[0,.58,-.02,.42,.44],[0,.84,-.07,.44,.47],[0,1.04,-.1,.28,.32],[0,1.1,-.1,.04,.05]],18),X(r=>{tt(t,r*.14,.44,.28,.075,"#140c08",n?"#202428":"#e8c068"),R(t,0,()=>{t.limb("#d8c8a0",[r*.26,.9,.1],[r*.42,1.16,.06],.075,.045),t.limb("#d8c8a0",[r*.42,1.16,.06],[r*.4,1.38,-.1],.045,.006)})}),t.lo||(t.box("#3a1c10",.18,.025,.04,0,.19,.26),R(t,2,()=>t.ball("#3ac8e8",.05,.05,.05,-.4,.62,.04))),n&&Fe(t,.17,.28,.14,.07,4)})}function Uc(t,e){let a=e.col(e.pick(["#a8843c","#9a7a34","#b0924a"])),s=T(a,"#000",.35),n=[[0,.55,-3],[0,.75,-2.2],[0,1.3,-1.3],[0,2.2,-.55],[0,3.2,-.2],[0,4.3,-.05],[0,5.1,.05],[0,5.6,.2]],i=[.05,.2,.38,.46,.42,.45,.24,.2];R(t,7,()=>{if(t.tube(a,n.map((h,b)=>[...h,i[b]*1.05,i[b]]),t.lo?8:14,{},[0,1,0]),!t.lo)for(let h=1;h<6;h++)t.ball(s,.1,.16,.1,0,n[h][1],n[h][2]-i[h]*.95)});let r=[[[.35,2.1,-.7],[.95,1.5,-.1],[.72,.1,-.35],.2],[[.38,3.55,-.1],[1.05,3.1,.45],[.55,3.35,1.25],.11],[[.4,4.6,-.05],[1.15,4.1,.2],[1.05,4.2,1.15],.18]];X(h=>r.forEach(([b,p,d,l],o)=>R(t,7,()=>{let g=u=>[h*u[0],u[1],u[2]];se(t,a,g(b),g(p),[l,l*1.1,l*.7]),se(t,a,g(p),g(d),[l*.7,l*.75,l*.42]),$n(t,a,g(d),o?[0,-.2,1]:[0,-.3,1],o===1?1.2:1.7,s,o===2&&h>0)})));let c=e.pick(["sword","spear",null]);c==="sword"&&Ne(t,[1.05,4.2,1.2],2.6,1),c==="spear"&&He(t,[1.05,4.2,1.2],6.5),R(t,1,()=>{if(t.ring("#4a3020",.48,.07,0,3,-.2),t.ring("#4a3020",.5,.07,0,4.25,-.05),t.limb("#4a3020",[-.42,4.6,.3],[.4,3,.3],.06,.06),t.limb("#4a3020",[.42,4.6,.3],[-.4,3,.3],.06,.06),!t.lo)for(let h=0;h<7;h++){let b=-1.5+h*.5;t.box(e.pick(["#6a4a30","#8a6a3a"]),.16,.26,.13,Math.sin(b)*.5,2.68,-.2+Math.cos(b)*.5,0,b),h%2&&R(t,7,()=>t.ball(e.pick(["#38b8a0","#d8b040","#b04060"]),.07,.08,.07,Math.sin(b)*.52,3.04,-.2+Math.cos(b)*.52))}}),t.push(0,5.5,.22,0,1,.12),R(t,7,()=>{t.loft(a,[[0,.1,-.2,.2,.15],[0,.22,.05,.42,.2],[0,.24,.38,.56,.16],[0,.22,.66,.3,.1],[0,.2,.92,.09,.05]],14,{axis:"z"}),X(h=>{se(t,T(a,"#c84a3a",.4),[h*.15,.02,-.1],[h*.48,-.08,-.2],[.1,.06]);for(let[b,p,d]of[[.42,.42,.075],[.23,.62,.06]])R(t,6,()=>t.ball("#f0c830",d,d,d,h*b,.34,p))})}),t.lo||(t.box("#2a1008",.28,.03,.08,0,.12,.76),t.box(s,.03,.03,.2,0,.3,.78)),Fe(t,0,.8,.2,.16,2),Fe(t,.07,.72,.3,.07,6),t.pop()}function Lc(t,e){let a=/ghast|lord|zhoul/.test(e.n),s=/frost/.test(e.n),n=e.col(s?"#a8c0cc":a?"#5a6248":e.pick(["#8a8e72","#7a8068","#989682"])),i=ae(t,{H:/lord/.test(e.n)?6.8:5.8,B:.78,skin:n,lean:.62,squat:.42,arms:1.3,hump:1,jut:.24,stance:.5,splay:.6,feet:"bare",claw:"#1c1a12",handS:1.5,ribs:1.1,waist:.7,hands:[r=>[r.sh+.35,r.hipY*.7,r.chest[2]+.9],r=>[-r.sh-.2,r.chest[1]-.7,r.chest[2]+1.25]]});he(t,i,e.pick(["#3f3a30","#4a3c30","#33342c"]),i.hipY*.52,1.1,.02,3,.22),R(t,0,()=>{for(let r=0;r<(t.lo?4:10);r++){let c=J(i,.2+r*(t.lo?.25:.095));At(t,T(n,"#d8d0b0",.4),[0,c.p[1],c.p[2]-c.rz*.9],[0,.08,-.2],.075)}t.lo||X(r=>{let c=i.hand[r>0?0:1];for(let h=-1.5;h<=1.5;h++)At(t,"#2a2416",[c[0]+h*.08,c[1]-.12,c[2]+.2],[h*.03,-.2,.2],.025)})}),t.lo||R(t,4,()=>{for(let r=0;r<4;r++){let c=J(i,.5+r*.1);X(h=>t.limb(T(n,"#000",.22),[h*.08,c.p[1],c.p[2]+c.rz*.98],[h*c.rx*.92,c.p[1]+.1,c.p[2]+c.rz*.45],.03,.022))}}),te(t,i,.95,()=>{at(t,n,{w:.92,jaw:.9,noNose:!0}),X(r=>{t.ball("#100c08",.085,.075,.06,r*.13,.46,.26),R(t,6,()=>t.ball(s?"#8ae0ff":"#e8d850",.03,.03,.03,r*.13,.46,.31)),t.lo||t.ball("#100c08",.025,.04,.02,r*.04,.34,.33)}),t.ball("#1a0806",.16,.09,.08,0,.17,.24),Fe(t,.2,.31,.2,.08,5),t.lo||R(t,4,()=>t.limb("#7a3a3a",[0,.15,.3],[.05,-.22,.42],.06,.02)),ct(t,n,.44,.2,.14,.07),t.lo||R(t,8,()=>{for(let r=0;r<9;r++)t.limb("#1a1812",[(r-4)*.06,.86-Math.abs(r-4)*.03,-.1],[(r-4)*.12,.2+r%3*.15,-.45],.022,.006)})},4,-.25)}function Oc(t,e){let a=e.col(e.pick(["#b8a880","#a89870","#c4b690"])),s=T(a,"#2a2010",.3),n=/greater|fungal/.test(e.n),i=ae(t,{H:n?6.4:5.7,B:1.02,skin:a,skinT:3,lean:.1,stance:.34,feet:"bare",hands:[r=>[r.sh*.9,r.chest[1]-.35,r.chest[2]+1.9],r=>[-r.sh,r.hipY+.2,r.chest[2]+.5]]});R(t,3,()=>{for(let r=0;r<(t.lo?5:12);r++){let c=J(i,r/(t.lo?4.5:11)),h=(r%2?1:-1)*.06;t.loft(r%3?s:T(a,"#fff8e0",.3),[[c.p[0],c.p[1]-.045+h,c.p[2],c.rx*1.04,c.rz*1.06],[c.p[0],c.p[1]+.045-h,c.p[2],c.rx*1.04,c.rz*1.06]],14,{open:1})}if(!t.lo)for(let[r,c]of[[i.shoulder[0],i.elbow[0]],[i.elbow[0],i.hand[0]],[i.shoulder[1],i.elbow[1]],[i.elbow[1],i.hand[1]],[i.hip,i.knee[0]],[i.knee[0],i.ankle[0]],[i.hip,i.knee[1]],[i.knee[1],i.ankle[1]]])for(let h of[.3,.66])t.limb(s,be(r,c,h),be(r,c,h+.05),.17-h*.06,.17-h*.06);t.limb(s,i.hand[0],K(i.hand[0],[.1,-1.3,-.2]),.05,.02)}),n&&(he(t,i,"#4a3a5a",i.hipY*.35,1.15,.1,3,.2),R(t,2,()=>t.ball("#d8b040",.14,.14,.06,0,J(i,.8).p[1],J(i,.8).p[2]+J(i,.8).rz*1.18))),te(t,i,.95,()=>{at(t,a,{noNose:!0});for(let r=0;r<4;r++)t.ring(r%2?s:a,.31-Math.abs(r-1.5)*.02,.026,0,.15+r*.2,0,me/2+(r%2?.14:-.14),0,14);t.box("#140e08",.34,.09,.05,0,.42,.31),X(r=>R(t,6,()=>t.ball("#f0a020",.03,.025,.02,r*.1,.465,.33)))},3,.08)}function Bc(t,e){let a=e.col("#a8a48c"),s=ae(t,{H:6,B:.82,skin:a,torsoC:"#2a2c30",legC:"#2e2a26",shinC:"#3a3a3e",sleeve:"#2e2a28",boot:"#2a2420",lean:.1,hands:[[.2,.46,.15],null],grips:[!0,!1]});ke(t,s,"#4a4c52",2,1.1),he(t,s,"#2c2624",s.hipY*.5,1.15,.1,3,.2),Ie(t,s,.14,"#2a1c14",1.18,.14),xt(t,s,"#1c1a22",.25),X(n=>R(t,2,()=>t.ball("#5a5c60",.26,.2,.3,n*(s.sh+.04),s.chest[1]-.02,s.chest[2]))),Ne(t,s.hand[0],3,0,.9),te(t,s,.95,()=>{e.head("skull",a),X(n=>R(t,6,()=>t.ball("#7ae8ff",.055,.05,.04,n*.145,.45,.34))),R(t,2,()=>{t.loft("#4a4a42",[[0,.5,-.06,.4,.42],[0,.78,-.05,.38,.4],[0,.98,-.06,.2,.22],[0,1.04,-.06,.03,.03]],16);for(let n=0;n<7;n++){let i=n/7*Ye;t.cyl("#8a7a3a",.05,.004,.26,Math.sin(i)*.37,.72,Math.cos(i)*.39-.05,5)}})},0)}function Ki(t,e,a,s,n){R(t,s?3:7,()=>{t.loft(a,[[.3,.5,-.8,.05,.04,.3],[.16,1.2,-.45,.42,.26,.3],[.04,2.3,-.1,.6,.4,.18],[0,3.4,0,.48,.34,.07],[0,4.3,.05,.74,.4,.03],[0,4.7,.08,.48,.3,0],[0,4.95,.1,.2,.18,0]],22,{n:7,twist:.25}),X(i=>{se(t,a,[i*.66,4.45,.05],[i*1.05,3.8,.55],[.22,.14]),se(t,a,[i*1.05,3.8,.55],[i*.72,3.95,1.45],[.14,.05]);for(let r=-1;r<2;r++)t.limb(a,[i*.72,3.95,1.45],[i*(.72+r*.13),3.78-Math.abs(r)*.03,1.95],.045,.008)});for(let i=0;i<(t.lo?3:8);i++){let r=i*2.4;t.limb(a,[Math.sin(r)*.42,2.2+i%3*.5,Math.cos(r)*.3-.2],[Math.sin(r)*.95,.8+i%4*.35,-.9-i%3*.3],.1,.006)}})}function jc(t,e){let a=e.col("#0c0a12");Ki(t,e,a,!0),R(t,3,()=>t.loft(a,[[0,4.85,.1,.2,.2],[0,5.25,.14,.34,.34],[0,5.65,.14,.28,.3],[0,5.85,.12,.04,.05]],14)),X(s=>R(t,6,()=>t.ball("#b8a8ff",.045,.03,.02,s*.11,5.35,.47)))}function kc(t,e){let a=e.col("#22202a");Ki(t,e,a,!0),R(t,3,()=>t.loft(a,[[0,4.7,-.15,.55,.35],[0,5.3,-.15,.52,.46],[0,5.8,-.05,.34,.4],[0,6.05,-.14,.05,.08]],16,{fold:.05,n:9})),t.ball("#050406",.3,.38,.18,0,5.33,.2),X(s=>R(t,6,()=>t.ball("#ff3018",.055,.045,.03,s*.11,5.4,.38)))}function Hc(t,e){let a=e.col("#c8bc98");e.bones(a,9),R(t,0,()=>X(s=>{t.limb("#e0d4ac",[s*.34,8.6,.12],[s*.72,9.15,.04],.11,.07),t.limb("#e0d4ac",[s*.72,9.15,.04],[s*.68,9.6,-.18],.07,.01)}))}function Gc(t,e){let a=e.col("#7a6a58");R(t,0,()=>{t.loft(a,[[0,1,0,.8,.8],[0,1.6,0,1.25,1.25],[0,2.8,0,1.3,1.3],[0,3.6,0,.95,.95],[0,4,0,.45,.45]],20,{rough:.07});for(let s=0;s<3;s++){let n=s*Ye/3+me,i=Math.sin(n),r=Math.cos(n);se(t,a,[i*.7,1.3,r*.7],[i*1.35,.1,r*1.35],[.4,.3,.34]);let c=s*Ye/3+me/3;se(t,a,[Math.sin(c)*1.15,2.7,Math.cos(c)*1.15],[Math.sin(c)*2.05,2.1,Math.cos(c)*2.05],[.28,.22]),se(t,a,[Math.sin(c)*2.05,2.1,Math.cos(c)*2.05],[Math.sin(c)*2.4,3,Math.cos(c)*2.4],[.2,.14]);for(let b=-1;b<2;b++)t.limb("#3a3028",[Math.sin(c)*2.4,3,Math.cos(c)*2.4],[Math.sin(c+b*.1)*2.75,3.3,Math.cos(c+b*.1)*2.75],.09,.008);let h=s*Ye/3;t.ball("#1a1410",.3,.26,.16,Math.sin(h)*1.26,2.6,Math.cos(h)*1.26,1,0,h),R(t,6,()=>t.ball("#f0c030",.14,.12,.08,Math.sin(h)*1.37,2.6,Math.cos(h)*1.37,1,0,h))}t.ball("#200c08",.55,.12,.55,0,3.98,0)});for(let s=0;s<12;s++)R(t,0,()=>{let n=s/12*Ye;t.cyl("#e0d4b8",.09,.004,.42,Math.sin(n)*.5,3.95,Math.cos(n)*.5,5,-Math.cos(n)*.5,0,Math.sin(n)*.5)})}function Vc(t,e){let a=e.col("#8a2a20"),s="#3a3230";R(t,8,()=>{t.ball(a,1.7,1.9,1.7,0,7,0,2),t.ball(T(a,"#f0a040",.4),1.3,1.2,1.2,0,6.4,.7);for(let n=0;n<14;n++){let i=n/14*Ye;t.limb(T(a,"#000",.3),[Math.sin(i)*1.4,6.3,Math.cos(i)*1.4],[Math.sin(i)*1.9,5.2,Math.cos(i)*1.9],.2,.01)}for(let n=-2;n<3;n++)t.limb(T(a,"#f0a040",.3),[n*.3,8.6,-.2],[n*.7,10-Math.abs(n)*.3,-.8],.16,.01)}),R(t,0,()=>{t.limb(s,[0,7.5,1.55],[0,7.1,2.6],.55,.1,10),t.limb(s,[0,6.8,1.5],[0,6.75,2.25],.3,.06,8)}),X(n=>{R(t,7,()=>{t.ball("#f0e0a0",.26,.26,.2,n*.75,7.85,1.35),t.ball("#100804",.12,.14,.1,n*.78,7.85,1.53)});for(let i of[-1,1])R(t,4,()=>{let r=[n*.9,5.9,i*.7],c=[n*2,4.6,i*1.6],h=[n*1.7,.3,i*1.4];se(t,"#c8a050",r,c,[.32,.2]),se(t,"#c8a050",c,h,[.18,.12]);for(let b=-1;b<2;b++)t.limb("#c8a050",h,[h[0]+b*.5,.06,h[2]+.7*(b?.7:1)],.1,.03)})})}function Wc(t,e){let a=e.col("#c8d0d8"),s=ae(t,{H:3,B:.66,skin:a,lean:.3,squat:.3,legs:1.1,arms:1.1,torsoC:e.pick(["#2a5a7a","#5a2a6a"]),legC:"#2a2a3a",boot:"#1a1a24",hands:[[.25,.5,.18],null],grips:[!0,!1]});Ne(t,s.hand[0],.9,.3,1.1),te(t,s,1.25,()=>{at(t,a,{w:.9,jaw:.7,nose:.05}),X(n=>tt(t,n*.12,.46,.29,.065,"#1a2a5a","#e8f0ff")),ct(t,a,.48,.42,.35,.08),R(t,8,()=>{for(let n=0;n<8;n++)t.limb("#f0f0ff",[(n%3-1)*.12,.84,-.05-n%2*.1],[(n%3-1)*.3,1.1-n%4*.1,-.5-n%3*.12],.07,.006)})})}function qc(t,e){let a=e.col("#86868a"),s=ae(t,{H:2.2,B:1.1,skin:a,skinT:8,legs:.75,arms:1.2,squat:.4,feet:"bare",claw:"#2a2420",hands:[[.42,.5,.06],[-.42,.5,.06]]});X(n=>{let i=n>0?0:1;R(t,4,()=>{Pe(t,T(a,"#a86a6a",.4),s.shoulder[i],s.elbow[i],J(s,.1).p),Pe(t,T(a,"#a86a6a",.4),s.elbow[i],s.hand[i],J(s,.1).p)})}),ma(t,a,s.hip,[[0,-.2,-.4],[.15,-.3,-.75]],[.09,.06,.02]),te(t,s,1.6,()=>{at(t,a,{w:1.05,jaw:.9,noNose:!0}),X(n=>{t.ball("#3a6ac8",.14,.12,.08,n*.13,.46,.26),tt(t,n*.13,.46,.32,.065,"#10101a","#e8c040"),R(t,0,()=>t.limb("#d8ccaa",[n*.18,.8,0],[n*.3,1.12,-.08],.065,.008))}),ct(t,a,.5,.3,.2),t.ball("#1a1214",.07,.05,.05,0,.3,.33),Fe(t,.1,.31,.18,.13,2)},8)}function Hi(t,e,a){let s=e.col(a?e.pick(ga):"#d8cbb8"),n=ae(t,{H:a?5.9:5.6,B:a?1.14:.9,skin:s,muscle:!0,lean:a?0:.3,squat:a?0:.25,feet:a?"boot":"bare",claw:a?void 0:"#2a2018",hands:[i=>[i.sh*.8,i.chest[1]-.2,i.chest[2]+1.1],i=>[-i.sh,i.chest[1]-.8,i.chest[2]+.8]]});he(t,n,a?"#d8ccb0":"#4a4034",n.hipY*(a?.72:.5),1.1,.08,3,a?.08:.2),Ie(t,n,.08),a&&X(i=>{let r=i>0?0:1;R(t,1,()=>se(t,"#4a3020",be(n.elbow[r],n.hand[r],.3),be(n.elbow[r],n.hand[r],.85),[.17,.12]))}),te(t,n,.93,()=>{e.head("bald",s,"#181210"),a?R(t,2,()=>t.ball("#b0683a",.2,.22,.06,0,.6,-.36)):R(t,8,()=>{for(let i=0;i<14;i++){let r=me*.45+i/13*me*1.1;t.limb("#c8c0a8",[Math.sin(r)*.3,.7,Math.cos(r)*.3-.04],[Math.sin(r)*.42,-.05-i%3*.12,Math.cos(r)*.38-.1],.035,.008)}})})}function Xc(t,e){let a=e.col(e.pick(["#8a9098","#7a7e84","#60646c"])),s="#d8ac3e",n=e.pick(["#c8a030","#2a4a8a","#8a2a1a","#e0d8c0"]),i=e.pick(["sword","sword","mace","spear"]),r=ae(t,{H:6,B:1.12,skin:a,skinT:2,waist:.85,torsoC:a,torsoT:2,legC:a,legT:2,sleeve:a,sleeveT:2,boot:a,handC:"#60646c",hands:[[.19,.48,.15],[-.2,.53,.17]],grips:[!0,!0]});ke(t,r,a,2,1.1),R(t,2,()=>{for(let c=0;c<4;c++){let h=J(r,.1-c*.11);t.loft(c%2?a:T(a,"#000",.2),[[0,h.p[1]-.1-c*.06,h.p[2],h.rx*(1.2+c*.09),h.rz*(1.2+c*.1)],[0,h.p[1]+.1-c*.06,h.p[2],h.rx*(1.12+c*.08),h.rz*(1.12+c*.09)]],16,{open:1})}X(c=>{let h=c>0?0:1;t.ball(a,.42,.27,.44,c*(r.sh+.08),r.chest[1]-.02,r.chest[2]),t.ring(s,.36,.03,c*(r.sh+.1),r.chest[1]+.02,r.chest[2],me/2,0,14),t.ball(a,.17,.17,.17,...r.knee[h]),t.ball(a,.15,.15,.15,...r.elbow[h]),t.cyl(a,.14,.004,.34,r.elbow[h][0]+c*.14,r.elbow[h][1],r.elbow[h][2],6,0,0,-c*me/2)})}),R(t,3,()=>{let c=J(r,.55);t.box(n,.52,c.p[1]-r.hipY*.5,.05,0,r.hipY*.6,c.p[2]+c.rz*1.3)}),xt(t,r,n==="#e0d8c0"?"#8a2a1a":n,.5),i==="sword"&&Ne(t,r.hand[0],3.4,0,.5),i==="mace"&&Wi(t,r.hand[0]),i==="spear"&&He(t,r.hand[0],7.6),gt(t,r.hand[1],1.05,n,s),te(t,r,1,()=>R(t,2,()=>{t.loft(a,[[0,-.02,.02,.24,.26],[0,.2,.06,.34,.4],[0,.42,.04,.36,.42],[0,.66,-.02,.36,.4],[0,.9,-.08,.22,.26],[0,1,-.14,.03,.05]],16),t.box("#0a0a0c",.5,.065,.08,0,.47,.41),t.loft(a,[[0,.2,.4,.02,.05],[0,.36,.5,.03,.06],[0,.46,.42,.02,.03]],8),t.box(s,.045,.4,.045,0,.62,.36,-.5),t.loft(a,[[0,.2,-.34,.3,.1],[0,.12,-.56,.2,.04],[0,.1,-.68,.02,.02]],8)}),2)}function Jc(t,e){let a=/smoke/.test(e.n),s=e.col(a?"#5a5a62":"#c84a18"),n=ae(t,{H:3.4,B:.8,skin:s,lean:.3,squat:.35,arms:1.15,claw:"#1a1008",feet:"bare",hands:[[.3,.52,.16],[-.3,.52,.16]]});X(i=>{let r=[i*.15,n.chest[1],n.chest[2]-.2],c=[i*1.2,n.chest[1]+.8,-.6],h=[[i*2.1,n.chest[1]+.4,-.8],[i*1.7,n.chest[1]-.5,-.8],[i*.9,n.chest[1]-.7,-.6]];R(t,4,()=>{t.limb(s,r,c,.07,.05),h.forEach(b=>t.limb(s,c,b,.035,.01)),Pe(t,T(s,"#200808",.4),c,h[0],h[1]),Pe(t,T(s,"#200808",.4),c,h[1],h[2]),Pe(t,T(s,"#200808",.4),c,h[2],r)})}),ma(t,s,n.hip,[[0,-.6,-.6],[.2,-.8,-1.3]],[.1,.06,.01]),te(t,n,1.15,()=>{at(t,s,{w:.95,jaw:.85,nose:.09}),X(i=>{R(t,6,()=>t.ball("#ffe060",.055,.045,.04,i*.12,.47,.29)),t.limb("#241008",[i*.18,.82,.02],[i*.32,1.1,-.12],.07,.006)}),ct(t,s,.46,.34,.2),Fe(t,.2,.3,.2,.08,4)})}function Kc(t,e){let a=e.col("#a89a6a"),s=ae(t,{H:3,B:.72,skin:a,lean:.25,squat:.28,arms:1.25,handS:1.7,claw:"#2a2014",torsoC:e.pick(["#4a5a2a","#6a4a22","#5a2a1a"]),legC:"#3a3020",boot:"#4a2e1a",hands:[[.26,.5,.2],null]});he(t,s,"#4a3a22",s.hipY*.6,1.2,.1,3,.16),Ie(t,s,.12),te(t,s,1.35,()=>{at(t,a,{w:.9,jaw:.85,noNose:!0}),t.limb(a,[0,.46,.3],[0,.3,.72],.06,.012),X(n=>tt(t,n*.12,.48,.29,.06,"#100804","#d8e060")),ct(t,a,.46,.55,.4,.1),Fe(t,.2,.3,.22,.08,5),R(t,3,()=>{t.cyl("#7a2a1a",.36,.02,.8,0,.72,-.1,12,-.45)})})}function Yc(t,e){if(/giant|ogre/.test(e.n))return qi(t,e);let a=e.R,s=/thorcin|wiskin|halfbest|sir /.test(e.n),n=/woman|female|witch|priestess|queen|lady|girl|harpy/.test(e.n)||a()<.28,i=/child|boys?\b/.test(e.n),r=/king|lord|prince|emperor/.test(e.n),c=e.role==="poor"||/slave|cook/.test(e.n),h=/bandit|brigand|thief|assassin/.test(e.n),b=e.role==="war"||h,p=e.role==="robe"||r||n&&!b&&a()<.65,d=e.col(e.pick(s?["#d8ac88","#c99a72","#e0b896"]:ga)),l=e.pick(s?["#8a6a3a","#a0602a","#5a3a1e","#777777"]:cn),o=e.col(e.pick(Mc)),g=i?3.6:n?5.2+a()*.35:5.4+a()*(s?.7:.35),u=r?e.pick(["#5a1a4a","#7a1a1a","#1a3a6a"]):o,f=c?null:e.role==="robe"?e.pick(["staff","book",null]):b?e.pick(h?["dagger","dagger",null]:["spear","sword","shield"]):r?"staff":null,m=b&&!h&&a()<.7,x=e.pick(["#3a2a20","#2e2e36","#4a3a28"]),y=a()<.5?[.03,.5,.19]:null,v=[f==="book"?[.08,.6,.17]:f?[.19,.48,.13]:p?y:null,f==="book"?[-.08,.6,.17]:f==="shield"||f==="spear"?[-.19,.54,.17]:p&&y?[-y[0],y[1],y[2]]:null],M=ae(t,{H:g,B:n?.86:/smith|arena|wrangler|sergeant/.test(e.n)?1.18:.96+a()*.12,sh:n?.62:.7,waist:n?.84:1,skin:d,torsoC:c?"#8a7a60":u,legC:p?u:c?d:x,sleeve:c?void 0:u,long:p||a()<.5,feet:c?"bare":"boot",hands:v,grips:[!!f,f==="shield"||f==="spear"||f==="book"]}),_=e.pick(["#c8a050","#8a3a2a","#2a4a6a","#d8ccb0"]);if(p?qt(t,M,u,r?"#d8b040":_):c?(he(t,M,"#7a6a50",M.hipY*.62,1.2,.1,3,.14),Ie(t,M,.12,"#6a5a3a")):(ei(t,M,o,M.hipY*(n?.55:.66)),Ie(t,M,.14)),m&&(ke(t,M,"#7a7e84",2,1.12),pa(t,M,"#8a8e94",.2,.92,6,16),Rt(t,M,"#4a3424",M.hipY*.68,11)),/cook/.test(e.n)&&he(t,M,"#d8d2c0",M.hipY*.5,1.12,.2),(e.lead||r||!c&&!m&&a()<.28)&&xt(t,M,e.pick(["#6a1f1a","#2a3a5a","#3a4a2a","#4a2a4a"]),.55),f==="spear"&&(He(t,M.hand[0],g+1.4),gt(t,M.hand[1],1.1)),f==="sword"&&Ne(t,M.hand[0],2.3),f==="dagger"&&Ne(t,M.hand[0],1.1,.1,1.2),f==="shield"&&(Ne(t,M.hand[0],2.2),gt(t,M.hand[1],1.2)),f==="staff"&&ua(t,M.hand[0],g+.6,(w,E,A)=>R(t,2,()=>t.ball("#c9a040",.14,.18,.14,w,E,A))),f==="book"){let w=be(M.hand[0],M.hand[1],.5);R(t,1,()=>t.box("#7a3b2e",.9,.08,.6,w[0],w[1]-.08,w[2]+.1,.5)),R(t,3,()=>t.box("#e6dcc0",.8,.06,.52,w[0],w[1]+0,w[2]+.1,.5))}te(t,M,i?1.15:.93,()=>e.head(m?"soldier":r?"king":n?"woman":c&&a()<.4?"bald":"man",d,l))}function Zc(t,e){let a=e.col(e.pick(["#d8ac88","#c99a72","#b98a62"])),s=e.pick(["#5a3a20","#8a5a28","#2a1c12"]),n=e.pick(["#6a7a3a","#8a4a2a","#3a5a6a","#7a3a4a"]),i=/children automatons|automaton/.test(e.n),r=e.role==="war"||/thieves|fighter/.test(e.n);i&&(t.mono="#b08a4a");let c=ae(t,{H:3.25,B:1.12,legs:.86,skin:a,torsoC:"#d8ccb0",legC:e.pick(["#5a4028","#3a3a44"]),sleeve:"#d8ccb0",long:!1,feet:"bare",footS:1.6,hands:[r?[.22,.47,.14]:null,null],grips:[r,!1]});ke(t,c,n,3,1.1),Ie(t,c,.14),he(t,c,n,c.hipY*.78,1.15,.12),r&&Ne(t,c.hand[0],1.2),te(t,c,1.3,()=>{e.head("man",a,s),R(t,8,()=>{for(let h=0;h<(t.lo?5:16);h++){let b=h*2.4;t.ball(s,.12,.11,.12,Math.sin(b)*.27,.74+h%4*.07,Math.cos(b)*.25-.08)}})}),t.mono=null}function Qc(t,e){let a=e.col(e.pick(["#c99a72","#a87a5a","#8a7a74"])),s=e.pick(["#7a4a24","#3a2a1a","#9a9a9a","#a04a20"]),n=ae(t,{H:4.3,B:1.5,legs:.82,arms:1.08,skin:a,torsoC:"#5a4030",legC:"#3a2a20",sleeve:"#5a4030",long:!0,stance:.46,hands:[[.24,.46,.15],null],grips:[!0,!1]});ke(t,n,"#6a6e74",2,1.1),pa(t,n,"#7a7e84",.2,.92,5,16),he(t,n,"#4a3424",n.hipY*.6,1.2,.1,1),Ie(t,n,.14,"#2e2016",1.2,.2);let i=n.hand[0];R(t,1,()=>t.cyl(Tt,.06,.055,3.2,i[0],.5,i[2]+.05,8)),R(t,2,()=>{t.push(i[0],3.3,i[2]+.05),t.loft(rn,[[0,0,-.12,.09,.13],[0,0,.1,.08,.14],[0,-.02,.4,.05,.3],[0,-.05,.62,.012,.48]],10,{axis:"z"}),t.pop()}),te(t,n,1.22,()=>{e.head("man",a,s),R(t,8,()=>t.loft(s,[[0,-.7,.34,.05,.04],[0,-.4,.34,.2,.1],[0,-.08,.32,.3,.17],[0,.2,.2,.32,.2],[0,.32,.08,.3,.22]],14,{fold:.08,n:9}))})}function $c(t,e){let a=e.col(e.pick(["#7f8466","#8a8a72","#6e7460"])),s=e.pick(["#4c443a","#5a5348","#3f4440"]),n=ae(t,{H:5.6,B:.96,skin:a,lean:.28,squat:.14,stance:.4,torsoC:s,legC:s,shinC:void 0,feet:"bare",hands:[i=>[i.sh*.9,i.chest[1]-.3-e.R()*.5,i.chest[2]+1.8],i=>[-i.sh*1.1,i.chest[1]-.9-e.R()*.8,i.chest[2]+1.3]]});if(he(t,n,s,n.hipY*.6,1.2,.14,3,.25),on(t,n,"#4a2a22",9,.08,e.seed+3,!0),!t.lo){let i=e.seed%2?1:-1;R(t,4,()=>{let r=J(n,.62);t.ball("#3a120e",r.rx*.42,.34,.12,i*r.rx*.5,r.p[1],r.p[2]+r.rz*.86,2)}),R(t,0,()=>{for(let r=0;r<4;r++){let c=J(n,.5+r*.075);t.limb("#c8bc98",[i*c.rx*.12,c.p[1],c.p[2]+c.rz*1.1],[i*c.rx*.84,c.p[1]+.06,c.p[2]+c.rz*.74],.03,.022,5)}}),R(t,3,()=>{for(let r=0;r<12;r++){let c=r*2.4+e.seed,h=J(n,r<7?.06:.86),b=[Math.sin(c)*h.rx*1.16,h.p[1],h.p[2]+Math.cos(c)*h.rz*1.2],p=.5+r%4*.22;Pe(t,T(s,"#000",r%3*.14),K(b,[-.11,0,0]),K(b,[.11,0,0]),K(b,[r%2?.08:-.08,-p,.05]))}})}te(t,n,.95,()=>{at(t,a,{w:.95,jaw:.95,noNose:!0}),X(i=>{t.ball("#1a1410",.075,.06,.05,i*.12,.46,.28),R(t,7,()=>t.ball("#c8c8a0",.035,.035,.03,i*.12,.46,.31))}),t.box("#1a0a06",.2,.09,.05,0,.16,.29,0,0,.15),R(t,8,()=>{for(let i=0;i<9;i++)t.limb("#2a2620",[(i-4)*.06,.86-Math.abs(i-4)*.025,-.08],[(i-4)*.1,.3+i%3*.15,-.4+i%2*.1],.03,.006)})},4,.18)}function el(t,e){let a=e.col(e.pick(["#3f7a5a","#4a8468","#356a52"])),s=ae(t,{H:5.9,B:1.06,skin:a,skinT:7,muscle:!0,lean:.14,squat:.18,stance:.46,feet:"web",neckR:1.7,claw:"#1c2a20",handS:1.4,hands:[[.21,.45,.14],null],grips:[!0,!1]});R(t,7,()=>t.loft("#b8d0a0",s.rings.slice(1,7).map(n=>[0,n[1],n[2]+n[4]*.3,n[3]*.72,n[4]*.8]),14)),on(t,s,T(a,"#000",.3),40,.07,e.seed+1),ti(t,s,"#38d890",3,.03),he(t,s,"#3a4a30",s.hipY*.68,1.15,.06,5,.2),e.R()<.5?He(t,s.hand[0],6.8,"#d8ccb0"):ba(t,s.hand[0],2.4,"#c8bc9c"),te(t,s,1.05,()=>{e.head("fish",a),R(t,0,()=>X(n=>t.limb("#d8ccaa",[n*.24,.62,.12],[n*.46,1,-.02],.07,.006)))},7)}function ii(t,e,a){let s=e.col(a.col||"#8a857c");t.mono=s,t.monoT=/iron|bronze|gold|metal/.test(e.n)?2:/crystal|glass/.test(e.n)?7:0;let n=ae(t,{H:a.H,B:a.B,skin:s,muscle:!0,stance:.42,feet:"bare",hands:a.hands||[null,null],grips:a.grips});if(a.dress&&a.dress(n,s),te(t,n,a.hs||.93,()=>{a.head?a.head():e.head("bald",s)},0),t.mono=null,a.eyes){let i=a.hs||.93;t.push(n.head[0],n.head[1]-.1*n.u,n.head[2],0,i*n.u),R(t,6,()=>X(r=>t.ball(a.eyes,.05,.04,.03,r*(a.ex||.12),a.ey||.46,a.ez||.31))),t.pop()}return n}var si=(t,e,a)=>s=>{ke(t,s,e,0,1.12),he(t,s,e,s.hipY*.64,1.2,.1),Rt(t,s,e,s.hipY*.72,12),Ie(t,s,.14,e,1.2),a&&xt(t,s,e,.6)};function tl(t,e){let a=/iron|steel|bronze|metal/.test(e.n),s=/clay/.test(e.n),n=/flesh/.test(e.n),i=e.col(a?"#5a5e66":s?"#9a5e3c":n?"#a87868":"#8a8478"),r=T(i,"#000",.3),c=T(i,"#fff",.12),h=a?"#ff5a18":"#ffb840",b=a?2:s||n?4:0,p=8.4,d=(o,g,u,f)=>R(t,b,()=>{s||n?se(t,i,o,g,[u,u*1.18,f]):t.limb(i,o,g,u,f,a?10:6)}),l=(o,g,u,f,m,x,y=0,v=i)=>R(t,b,()=>{s||n?t.ball(v,o/2,g/2,u/2,f,m+g/2,x,2,0,y):t.box(v,o,g,u,f,m,x,0,y)});if(X(o=>{d([o*.72,4,0],[o*.9,2.35,.12],.5,.42),d([o*.9,2.25,.12],[o*.95,.55,0],.46,.5),l(1.15,.62,1.55,o*.98,0,.2,o*.06,r),l(.95,.7,.95,o*.9,1.92,.2,o*.1,c),d([o*1.7,6.05,0],[o*2.3,4.35,-.05],.46,.38),d([o*2.3,4.25,-.05],[o*2.38,2.6,.35],.42,.56),l(.85,.7,.85,o*2.3,3.95,-.05,o*.2,r),l(1.15,1.15,1.2,o*2.4,1.45,.45,o*.1,c);for(let g=0;g<4;g++)l(.22,.5,.26,o*(2+g*.26),1.05,.95-Math.abs(g-1.5)*.06,0,i);R(t,b,()=>s||n?t.ball(i,.95,.78,.9,o*1.62,6.15,-.05,2):a?t.loft(c,[[o*1.62,5.55,-.05,.92,.9],[o*1.62,6.3,-.05,.86,.84],[o*1.62,6.75,-.05,.5,.5],[o*1.62,6.85,-.05,.08,.08]],16):t.rock(c,.98,.82,.92,o*1.65,6.2,-.05,e.seed+o+2,.12))}),l(1.75,.9,1.25,0,3.55,0,0,r),R(t,b,()=>{t.loft(i,[[0,4.3,0,.72,.55],[0,4.9,.05,.95,.72],[0,5.7,.1,1.62,1.02],[0,6.45,0,1.55,.92],[0,6.85,-.05,.72,.6]],s||n?20:a?14:8,{rough:s?.07:n?.04:0,sq:s||n?1:.72})}),l(1.05,.95,.95,0,6.65,.3,0,c),l(1.2,.24,.3,0,7.3,.72,0,r),R(t,6,()=>X(o=>t.box(h,.24,.1,.06,o*.22,7.12,.78))),l(.62,.2,.16,0,6.78,.76,0,r),a)R(t,2,()=>{for(let[o,g,u]of[[4.55,.8,.62],[5.55,1.55,1],[6.35,1.58,.95]])if(t.loft("#8a6a34",[[0,o-.06,.06,g,u],[0,o+.06,.06,g,u]],14,{sq:.72,open:1}),!t.lo)for(let f=0;f<14;f++){let m=f/14*Ye,x=Math.sin(m),y=Math.cos(m);t.ball("#b8bcc2",.07,.07,.07,Math.sign(x)*Math.abs(x)**.72*g,o,.06+Math.sign(y)*Math.abs(y)**.72*u,0)}t.ring("#8a6a34",.34,.07,0,5.55,1.1,0),R(t,6,()=>t.ball(h,.22,.22,.08,0,5.55,1.08))});else if(!t.lo){let o=g=>{for(let u=0;u<g.length-1;u++)t.limb(s?T(i,"#200800",.5):"#2e2a24",g[u],g[u+1],.035,.025,5)};if(o([[-.5,6.3,.98],[-.2,5.85,1.1],[-.45,5.45,.98],[-.15,5,.76]]),o([[.9,6.4,.86],[.65,6.05,1.02],[.8,5.7,.9]]),o([[-.95,1.7,.5],[-.8,1.25,.52],[-1,.8,.46]]),R(t,6,()=>{for(let[g,u]of[[[0,6.2,1.06],[0,5.35,1.04]],[[-.34,5.95,1.07],[.34,5.95,1.07]],[[-.24,5.55,1.03],[.24,5.75,1.05]]])t.limb(h,g,u,.03,.03,5)}),n)for(let g=0;g<9;g++)t.limb("#2a1210",[-.55+g*.13,5.1+g*.11-.07,1.04],[-.45+g*.13,5.1+g*.11+.07,1.04],.02,.02,5)}}function al(t,e){let a=e.col("#d2c8ac"),s=T(a,"#3a2a10",.4),n="#7a5a44",i=e.pick(["sword","spear","axe","sword"]),r=i!=="spear"&&e.R()<.5,c=e.R()*.18,h=ae(t,{H:5.8,B:.5,skin:a,skinT:0,torsoC:"#14100c",torsoT:0,lean:.08+c*.5,squat:c*.5,stance:.38,noHands:!0,legT:9,feet:"none",hidden:!0,hands:[[.19,.47,.15],r?[-.17,.55,.17]:null]});if(R(t,0,()=>{let b=o=>{let g=J(h,o);return[0,g.p[1],g.p[2]-.14]};for(let o=0;o<(t.lo?4:13);o++){let g=b(o/(t.lo?3:12));t.ball(a,.11,.075,.11,...g,1),t.lo||At(t,s,[0,g[1],g[2]-.08],[0,-.05,-.13],.045)}for(let o=0;o<(t.lo?3:6);o++){let g=.48+o*(t.lo?.18:.085),u=b(g),f=.34+Math.sin((o+.8)*(t.lo?.9:.5))*.14,m=.25+Math.sin((o+1)*(t.lo?.8:.45))*.1;X(x=>Z(t,a,[[x*.06,u[1]+.08,u[2]],[x*f*.8,u[1]+.04,u[2]+.05],[x*f,u[1]-.06,u[2]+m],[x*f*.72,u[1]-.13,u[2]+m*1.75],[x*.08,u[1]-.15,u[2]+m*1.95]],[.045,.042,.038,.034,.03]))}let p=J(h,.95),d=J(h,.62);t.limb(a,[0,p.p[1],p.p[2]+.36],[0,d.p[1],d.p[2]+.4],.065,.045),X(o=>{let g=o>0?0:1;t.limb(a,[0,p.p[1]+.02,p.p[2]+.34],h.shoulder[g],.045,.05),t.ball(a,.2,.26,.06,o*.32,p.p[1]-.22,p.p[2]-.28,1,0,o*.3),t.loft(a,[[o*.1,h.hip[1]-.18,h.hip[2]+.02,.08,.08],[o*.28,h.hip[1]+.05,h.hip[2]-.04,.2,.09],[o*.34,h.hip[1]+.34,h.hip[2]-.1,.15,.05]],8);let u=h.shoulder[g],f=h.elbow[g],m=h.hand[g],x=[o*.2,h.hip[1],h.hip[2]],y=h.knee[g],v=h.ankle[g];for(let[M,_,w]of[[u,f,.065],[f,m,.042],[x,y,.085],[y,v,.062]])t.limb(a,M,_,w,w*.82,6),t.ball(a,w*1.55,w*1.3,w*1.55,...M,1),t.ball(a,w*1.3,w*1.2,w*1.3,..._,1);t.lo||(t.limb(s,K(f,[o*.07,0,0]),K(m,[o*.05,0,0]),.025,.022),t.limb(s,K(y,[o*.09,-.05,-.02]),K(v,[o*.06,0,-.03]),.028,.024));for(let M=-1.5;M<=1.5;M++){let _=[v[0]+M*.085+o*.02,.04,v[2]+.48-Math.abs(M)*.05];if(t.limb(a,[v[0],.16,v[2]+.02],_,.045,.028,5),!t.lo){let w=[m[0]+M*.05,m[1]-.17,m[2]+.08];t.limb(a,m,w,.028,.022,5),t.limb(a,w,[w[0],w[1]-.1,w[2]+.05],.022,.012,5)}}t.ball(a,.09,.08,.12,v[0],.14,v[2]-.06)});let l=J(h,1.08);t.limb(a,b(.98),h.head,.075,.065)}),t.lo||R(t,3,()=>he(t,h,e.pick(["#4a3a2a","#3a3028","#4a2a22"]),h.hipY*.66,1.35,.04,3,.26)),R(t,1,()=>t.loft("#3a2a1c",[[0,h.hip[1]+.1,h.hip[2],.42,.3],[0,h.hip[1]+.28,h.hip[2],.42,.3]],12,{open:1})),i==="sword"&&Ne(t,h.hand[0],2.5,.2,.75),i==="spear"&&He(t,h.hand[0],7,n),i==="axe"){let b=h.hand[0];R(t,1,()=>t.cyl(Tt,.055,.05,2.8,b[0],b[1]-.9,b[2]+.05,7)),R(t,2,()=>{t.push(b[0],b[1]+1.55,b[2]+.05),t.loft(n,[[0,0,-.1,.08,.12],[0,0,.1,.07,.12],[0,-.02,.36,.045,.26],[0,-.04,.56,.01,.44]],10,{axis:"z"}),t.pop()})}r&&gt(t,h.hand[1],.9,"#4a3a26",n),te(t,h,.92,()=>{e.head("skull",a),X(b=>R(t,6,()=>t.ball(e.pick(["#ff5020","#60c8ff","#80ff60"]),.025,.025,.02,b*.145,.45,.345)))},0,.05)}function nl(t,e){let a=/orator/.test(e.n),s=/chess/.test(e.n),i=ii(t,e,{H:s?4:a?8:6.4,B:a?1:1.12,eyes:"#40d0a0",hands:[s||!a?[.2,.48,.13]:[.1,.6,.17],null],grips:[!0,!1],dress:(r,c)=>a||s?qt(t,r,c,c):si(t,c)(r)});t.mono=e.col("#8a857c"),a?R(t,0,()=>t.cyl("#e8e2d4",.14,.14,1.2,i.hand[0][0]-.5,i.hand[0][1],i.hand[0][2]+.1,8,0,0,me/2)):s?ua(t,i.hand[0],4.4):He(t,i.hand[0],8),t.mono=null}function Gi(t,e,a){let s="#e8e2d4";ii(t,e,{H:11.2,B:1.3,eyes:"#30e0a0",hs:1.05,ex:a==="ibis"?.2:.17,ey:a==="ibis"?.46:.5,ez:a==="ibis"?.24:.27,dress:si(t,"#8a857c"),head:()=>{t.mono=s,a==="ibis"?e.head("ibis",s,s):ai(t,"boar",s,e)}})}function il(t,e){let a=/huldug/.test(e.n),s=ii(t,e,{H:a?6:9,B:1.4,col:"#8f887a",eyes:"#ff9030",hands:[[.2,.42,.12],null],grips:[!0,!1],dress:(n,i)=>si(t,i,!0)(n),head:()=>e.head("soldier","#8f887a")});t.mono=e.col("#8f887a"),ba(t,s.hand[0],a?2.6:3.8),t.mono=null}var ln={troll:Oi,goatman:ji,frogman:Bi,human:Yc,halfling:Zc,dwarf:Qc,zombie:$c,fishman:el,golem:tl,skeleton:al,c_guard:nl,c_boar:(t,e)=>Gi(t,e,"boar"),c_ibis:(t,e)=>Gi(t,e,"ibis"),stoneguard:il,mephit:Jc,spriggan:Kc,varumani:Oi,bestial:_c,ogre:qi,heqeti:Bi,hopper:wc,hopdead:Sc,frog:Ec,goblin:Ac,beastman:ji,minotaur:Tc,lizardman:ki,varuda:(t,e)=>ki(t,e,!0),setguard:Cc,setpriest:Pc,cultist:Nc,ibisguard:Dc,forester:Fc,rudishva:zc,kaliyani:Uc,ghoul:Lc,mummy:Oc,wight:Bc,shadow:jc,wraith:kc,giantbones:Hc,xorn:Gc,achaierai:Vc,quickling:Wc,baindara:qc,monk:Hi,disciplined:(t,e)=>Hi(t,e,!0),knight:Xc};var It=Math.PI,Yi=It*2,V=(t,e,a)=>{let s=t.t;t.t=e,a(),t.t=s},re=t=>{for(let e of[-1,1])t(e)},Zi=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],ze=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a],ve=(t,e,a,s,n)=>t.limb(e,a,Zi(a,s),n,.004,5);function va(t,e,a,s,n,i,r=!1){if(t.lo)return V(t,6,()=>t.ball(i,n,n,n,e,a,s));V(t,7,()=>{t.ball(i,n,n,n*.8,e,a,s),t.ball("#0a0604",n*(r?.22:.5),n*(r?.8:.5),n*.35,e*1.02,a,s+n*.65)})}function ya(t,e,a,s,n,i){t.lo||V(t,0,()=>{for(let r=0;r<s;r++){let c=ze(e,a,r/(s-1));ve(t,"#e8e0c4",c,[0,n*(r===0||r===s-1?1.5:1),0],i)}})}function sl(t,e,a,s,n,i="#241c16"){if(t.loft(e,[[a,n*.8,s-n*.8,n*.7,n*.6],[a,n*.75,s+n*.1,n*1.1,n*.75],[a,n*.5,s+n*.9,n*1.05,n*.5],[a,n*.35,s+n*1.25,n*.5,n*.25]],10,{axis:"z"}),!t.lo)for(let r=-1.5;r<=1.5;r++){let c=[a+r*n*.55,n*.34,s+n*1.15];t.ball(e,n*.32,n*.3,n*.42,...c),V(t,0,()=>ve(t,i,[c[0],n*.3,c[2]+n*.35],[0,-n*.22,n*.35],n*.11))}}function oi(t,e){let a=e.c,s=e.rings.map(([n,i,r,c])=>[0,i,n,r,c]);t.loft(a,s,18,{axis:"z"}),e.belly&&t.loft(e.belly,s.slice(1,-1).map(([n,i,r,c,h])=>[0,i-h*.42,r,c*.72,h*.62]),12,{axis:"z"}),re(n=>{for(let[i,r]of[e.fore,e.hind]){let c=i.map(b=>[n*b[0],b[1],b[2]]);Z(t,a,c,r);let h=c[c.length-1];sl(t,e.pawC||a,h[0],h[2],e.paw)}})}function ri(t,e,a,s,n,i,r,c=.1){if(!t.lo)for(let h=0;h<n;h++){let b=ze(a,s,h/(n-1||1)),p=Math.sin(h*7.3)*c;ve(t,e,[b[0]+p,b[1],b[2]],[i[0]+p,i[1]+Math.cos(h*5.1)*c*.5,i[2]],r)}}function Xt(t,e,a,s,n,i,r=13,c=1){t.loft(e,[[0,a,s+i*.5,n*.7,n*.7*c,.03],[0,a,s+i*.1,n,n*c,.1],[0,a-i*.08,s-i*.45,n*1.04,n*1.04*c,.14],[0,a-i*.1,s-i*.8,n*.72,n*.72*c,.2]],30,{axis:"z",n:r})}function Qi(t,e,a,s,n,i,r){t.push(s[0],s[1],s[2],0,1,-.15,r),t.loft(e,[[0,0,0,i,i*.55],[0,n*.55,0,i*.66,i*.3],[0,n,0,.012,.012]],8),t.lo||t.loft(a,[[0,n*.12,i*.32,i*.55,i*.2],[0,n*.5,i*.22,i*.36,i*.12],[0,n*.8,i*.08,.01,.01]],6),t.pop()}function ci(t,e,a){let{L:s=1,W:n=1,gape:i=.12,nose:r="#14100e",iris:c="#e0a018"}=a;V(t,8,()=>{t.loft(e,[[0,.02,-.42,.24*n,.26],[0,.08,-.16,.36*n,.34],[0,.08,.1,.33*n,.29],[0,.02,.26,.2*n,.19],[0,-.01,.28+.34*s,.15*n,.14],[0,-.03,.28+.62*s,.1*n,.095],[0,-.03,.3+.66*s,.04,.04]],14,{axis:"z"}),t.loft(T(e,"#000",.18),[[0,-.2,-.05,.2*n,.1],[0,-.19-i*.4,.3,.13*n,.065],[0,-.17-i,.26+.55*s,.075*n,.045],[0,-.16-i,.28+.6*s,.02,.02]],10,{axis:"z"})}),V(t,7,()=>t.ball(r,.085*n,.065,.065,0,.015,.3+.66*s)),t.lo||(t.loft("#4a1210",[[0,-.13,.05,.14*n,.06],[0,-.14-i*.5,.25+.3*s,.085*n,.04],[0,-.14-i*.8,.25+.52*s,.03,.015]],8,{axis:"z"}),t.limb("#a8463e",[0,-.17-i*.55,.2],[.03,-.17-i,.26+.52*s],.05,.03)),re(h=>{ya(t,[h*.13*n,-.09,.3],[h*.065*n,-.1,.26+.6*s],5,-.085,.024),ya(t,[h*.1*n,-.17-i*.4,.34],[h*.05*n,-.14-i,.24+.55*s],4,.07,.02),va(t,h*.2*n,.18,.24,.055,c),t.lo||V(t,8,()=>t.limb(T(e,"#000",.28),[h*.07,.27,.32],[h*.3*n,.28,.12],.055,.03))})}function rl(t,e){let a=e.col(e.pick(["#8a8074","#94826a","#6e6a66"])),s=T(a,"#d8ccb0",.5),n=T(a,"#000",.35);V(t,8,()=>{oi(t,{c:a,belly:s,paw:.17,rings:[[-1.55,2.05,.14,.16],[-1.3,2.05,.4,.44],[-.75,2.02,.42,.46],[-.15,2.1,.36,.4],[.45,1.96,.46,.62],[.95,2.02,.5,.66],[1.3,2.18,.36,.5],[1.5,2.3,.14,.2]],fore:[[[.26,2.3,.95],[.4,1.85,.86],[.42,1.35,.7],[.4,.8,.86],[.4,.2,.94]],[.25,.25,.17,.11,.1]],hind:[[[.24,2.2,-1.02],[.42,1.75,-.9],[.43,1.2,-.72],[.4,.72,-1.38],[.4,.2,-1.22]],[.27,.3,.17,.1,.09]]}),Z(t,a,[[0,2.15,1.05],[0,2.55,1.45],[0,2.9,1.75]],[.46,.36,.27]),Xt(t,T(a,n,.3),2.5,1.42,.5,.55),Z(t,a,[[0,2.2,-1.45],[.02,1.85,-1.95],[.08,1.35,-2.3],[.14,.98,-2.55],[.2,.8,-2.9]],[.16,.24,.27,.18,.02]),ri(t,s,[.05,1.6,-2.1],[.15,.85,-2.65],6,[0,-.14,-.16],.07)}),t.push(0,3.02,1.95,0,1,.12),ci(t,a,{L:1,iris:"#e8b020"}),re(i=>V(t,8,()=>Qi(t,a,"#5a3a34",[i*.22,.32,-.2],.46,.15,-i*.2))),t.pop()}function ol(t,e){let a=e.col(e.pick(["#3e2a1c","#4a3626","#2e2018"])),s=T(a,"#000",.3),n=T(a,"#c8a070",.45);V(t,8,()=>{oi(t,{c:a,paw:.34,pawC:s,rings:[[-1.95,2.5,.25,.3],[-1.65,2.5,.8,.86],[-.9,2.35,.92,.92],[0,2.3,.94,.96],[.75,2.7,1.04,1.16],[1.35,2.65,.84,.96],[1.75,2.65,.4,.5]],fore:[[[.6,3,1.05],[.78,2.1,1],[.8,1.45,.9],[.76,.85,1.1],[.76,.36,1.18]],[.5,.48,.34,.27,.24]],hind:[[[.55,2.6,-1.3],[.82,1.85,-1.15],[.82,1.25,-.95],[.78,.7,-1.5],[.78,.34,-1.3]],[.56,.58,.36,.25,.23]]}),Z(t,a,[[0,2.8,1.4],[0,3,2],[0,3.08,2.45]],[.8,.58,.44]),Xt(t,a,3,1.85,.76,.6,15),t.ball(a,.24,.24,.3,0,2.6,-1.95)}),t.push(0,3.15,2.62,0,1.35,.14),ci(t,a,{L:.62,W:1.22,gape:.15,iris:"#3a2008"}),V(t,8,()=>t.loft(n,[[0,0,.3,.2,.17],[0,-.03,.6,.155,.125],[0,-.03,.71,.09,.08]],10,{axis:"z"})),V(t,7,()=>t.ball("#14100e",.1,.075,.075,0,.03,.72)),re(i=>V(t,8,()=>{t.ball(a,.17,.18,.09,i*.3,.4,-.2),t.lo||t.ball(s,.1,.11,.05,i*.3,.4,-.13)})),t.pop()}function cl(t,e,a){let s=e.col(e.pick(["#b8894a","#a87a40","#c09458"])),n=T(s,"#f0e4c8",.65),i=T(s,"#1a0c04",.65);V(t,8,()=>{oi(t,{c:s,belly:n,paw:.24,rings:[[-1.75,1.95,.16,.18],[-1.45,1.95,.46,.5],[-.8,1.85,.46,.48],[-.1,1.8,.42,.44],[.6,1.85,.54,.66],[1.15,1.95,.54,.64],[1.55,2.1,.3,.4]],fore:[[[.3,2.2,1.05],[.46,1.6,.98],[.48,1.1,.86],[.46,.65,1.08],[.46,.26,1.2]],[.32,.32,.2,.15,.15]],hind:[[[.28,2.05,-1.2],[.48,1.6,-1.02],[.48,1.1,-.8],[.46,.68,-1.5],[.46,.26,-1.28]],[.34,.38,.2,.13,.13]]}),Z(t,s,[[0,2.05,1.25],[0,2.4,1.65],[0,2.6,1.95]],[.48,.36,.3]),Z(t,s,[[0,2.1,-1.65],[0,1.45,-2.25],[.05,.85,-2.75],[.2,.7,-3.3],[.42,1.05,-3.6]],[.17,.14,.12,.11,.1]),t.ball(i,.14,.16,.16,.45,1.1,-3.62)}),t.push(0,2.75,2.15,0,1.12,.06),ci(t,s,{L:.38,W:1.3,gape:.12,nose:"#5a2a22",iris:"#c8d030"}),V(t,8,()=>{re(r=>{if(t.ball(n,.13,.1,.12,r*.09,-.06,.46),t.ball(s,.13,.14,.07,r*.3,.4,-.18),!t.lo){t.ball("#4a2a22",.07,.08,.04,r*.3,.39,-.12);for(let c=0;c<3;c++)t.limb("#e8e0d0",[r*.14,-.03-c*.035,.52],[r*.6,.02-c*.11,.42],.007,.003)}})}),t.pop()}function ll(t,e){let a=e.col(e.pick(["#7a6a4a","#6a5a40"])),s=/albino|white/.test(e.n),n=s?"#d8a090":"#4a3632",i=s?"#d89488":"#3a2a28",r=T(a,"#fff",s?.25:.12),c=T(a,"#000",.22);V(t,8,()=>{t.loft(a,[[0,1.95,-1.3,.14,.16],[0,2,-1.05,.38,.42],[0,2.05,-.55,.34,.38],[0,2.2,-.05,.44,.5],[0,2.55,.45,.72,.78],[0,2.75,.9,.66,.72],[0,2.9,1.2,.32,.4]],18,{axis:"z"}),t.loft(r,[[0,2.45,-.05,.3,.32],[0,2.75,.4,.82,.8],[0,2.95,.85,.78,.76],[0,3.1,1.2,.48,.52]],20,{axis:"z",fold:.08,n:11}),Xt(t,r,2.98,1.12,.78,.75,17),Xt(t,T(r,a,.5),2.8,.6,.84,.8,15),re(h=>{Z(t,a,[[h*.42,2.75,.85],[h*.72,2.1,.78],[h*.74,1.55,.7],[h*.7,.9,1.05],[h*.68,.24,1.2]],[.34,.3,.19,.17,.11]),Z(t,a,[[h*.26,2.05,-.9],[h*.5,1.6,-.6],[h*.52,1.15,-.45],[h*.46,.65,-1.05],[h*.46,.22,-.85]],[.27,.29,.17,.11,.09]);for(let[b,p,d]of[[.68,1.22,1],[.46,-.83,.9]])V(t,4,()=>{t.ball(n,.15*d,.1*d,.2*d,h*b,.12,p+.04);for(let l=-1.5;l<=1.5;l++){let o=[h*b+l*.07*d,.13,p+.16],g=[h*b+l*.1*d,.07,p+.36*d],u=[g[0],.02,p+.45*d];t.limb(n,o,g,.045*d,.038*d,5),t.lo||t.limb("#3a2a24",g,u,.034*d,.008,5)}})}),Z(t,c,[[0,2.15,-1.2],[0,2.6,-1.6],[.05,2.45,-2.05],[.1,1.8,-2.25],[.14,1.15,-2.3]],[.16,.12,.1,.09,.12]),t.ball(r,.16,.24,.16,.14,1.05,-2.3),t.ball(n,.3,.26,.12,0,1.92,-1.3),Z(t,a,[[0,2.8,.95],[0,3.05,1.35],[0,3.2,1.6]],[.5,.42,.32])}),t.push(0,3.3,1.82,0,1.1,.1),V(t,8,()=>{t.loft(a,[[0,.02,-.4,.3,.32],[0,.1,-.12,.42,.4],[0,.12,.1,.36,.3],[0,.08,.18,.2,.18]],14,{axis:"z"}),Xt(t,r,.04,-.14,.48,.46,15)}),V(t,4,()=>{t.loft(i,[[0,.08,.04,.25,.23],[0,.03,.32,.17,.17],[0,-.05,.62,.145,.15],[0,-.09,.8,.14,.13],[0,-.1,.87,.08,.08]],14,{axis:"z"}),re(h=>{t.limb(T(i,s?"#8a4a8a":"#6a7a9a",.3),[h*.09,.17,.28],[h*.085,.06,.76],.07,.045),t.lo||t.ball("#1a0806",.035,.025,.025,h*.055,-.05,.9)}),t.loft(T(i,"#000",.15),[[0,-.22,.02,.19,.1],[0,-.3,.35,.11,.07],[0,-.34,.72,.09,.05],[0,-.34,.78,.03,.02]],10,{axis:"z"}),re(h=>t.limb(T(i,"#000",.2),[h*.03,.25,.24],[h*.24,.27,.15],.06,.045))}),t.lo||t.loft("#4a0e0c",[[0,-.19,.1,.15,.07],[0,-.23,.5,.09,.06],[0,-.23,.74,.05,.03]],8,{axis:"z"}),re(h=>{ya(t,[h*.1,-.14,.5],[h*.07,-.17,.82],3,-.07,.025),V(t,0,()=>{ve(t,"#efe6c8",[h*.1,-.14,.76],[h*.01,-.24,.03],.042),ve(t,"#efe6c8",[h*.07,-.31,.73],[0,.15,0],.03)}),va(t,h*.13,.18,.26,.055,s?"#e02418":"#d09020"),V(t,8,()=>Qi(t,a,n,[h*.38,.22,-.14],.24,.11,-h*.9))}),t.pop()}function hl(t,e){let a=e.col(e.pick(["#5a4e44","#4a3e36","#6a5848"])),s="#b8837a",n=T(a,"#000",.35),i=T(a,"#d8c0a8",.45);V(t,8,()=>{t.loft(a,[[0,.55,-1.05,.14,.16],[0,.72,-.85,.48,.5],[0,.82,-.45,.58,.62],[0,.72,.05,.46,.48],[0,.62,.42,.36,.38],[0,.68,.72,.28,.3],[0,.68,.9,.14,.16]],18,{axis:"z"}),t.loft(i,[[0,.5,-.8,.28,.24],[0,.45,-.4,.38,.28],[0,.45,.3,.25,.2]],10,{axis:"z"}),ri(t,n,[0,1.12,.5],[0,1.2,-.9],18,[0,.16,-.2],.045,.09),re(r=>ri(t,a,[r*.48,.9,.1],[r*.45,.8,-.9],7,[r*.14,.04,-.22],.045,.06)),re(r=>{Z(t,a,[[r*.28,.65,.42],[r*.44,.42,.36],[r*.42,.12,.64]],[.19,.11,.065]),Z(t,a,[[r*.36,.8,-.65],[r*.66,.48,-.35],[r*.5,.14,-.72]],[.28,.17,.075])})}),V(t,4,()=>{re(c=>{for(let[h,b,p]of[[.42,.1,.68],[.5,.1,-.68]])for(let d=-1.5;d<=1.5;d++){let l=[c*(h+d*.075),.03,p+.2-Math.abs(d)*.03];t.limb(s,[c*h,b,p],l,.034,.022,5),t.lo||V(t,0,()=>ve(t,"#d8ccb8",l,[0,-.02,.09],.018))}});let r=[[0,.55,-1],[.05,.28,-1.5],[.28,.12,-2],[.62,.09,-2.35],[.95,.08,-2.3],[1.12,.08,-1.95],[1.08,.09,-1.6]];if(Z(t,s,r,[.13,.1,.082,.067,.052,.036,.015]),!t.lo)for(let c=1;c<5;c++)for(let h of[0,.5]){let b=ze(r[c],r[c+1],h),p=.1-(c+h)*.012;t.ball(T(s,"#4a2a24",.4),p*1.08,p*1.08,p*1.08,...b,0)}}),t.push(0,.72,.95,0,1,.18),V(t,8,()=>{t.loft(a,[[0,0,-.2,.24,.26],[0,.06,.06,.28,.27],[0,-.01,.32,.17,.17],[0,-.06,.56,.09,.09],[0,-.07,.63,.045,.045]],14,{axis:"z"}),t.loft(n,[[0,-.19,0,.14,.07],[0,-.22,.25,.09,.05],[0,-.2,.45,.035,.025]],8,{axis:"z"})}),V(t,4,()=>{t.ball(s,.055,.05,.05,0,-.055,.65),re(r=>{t.ball(T(s,a,.25),.17,.19,.035,r*.28,.32,-.06,1,0,r*.5),t.lo||t.ball(T(s,"#7a3a3a",.3),.1,.12,.025,r*.285,.31,-.025,1,0,r*.5)})}),re(r=>{if(va(t,r*.17,.12,.22,.055,"#8a1408"),V(t,0,()=>ve(t,"#e0c878",[r*.032,-.13,.52],[0,-.14,-.02],.03)),!t.lo)for(let c=0;c<4;c++)t.limb("#d8d0c0",[r*.08,-.06-c*.015,.5],[r*(.55+c*.03),.08-c*.11,.42],.006,.003)}),t.pop()}function dl(t,e){let a=e.col(e.pick(["#5e6e3e","#6a6240","#4e6248"])),s=T(a,"#efe0b0",.55),n=T(a,"#140c04",.5),i=T(a,/fire/.test(e.n)?"#ffc030":"#c87830",.55),r=[[0,.2,-5.2,.02,.02],[.5,.24,-4.45,.09,.09],[.55,.38,-3.5,.2,.19],[.22,.65,-2.5,.36,.34],[0,.9,-1.6,.58,.5],[0,1.05,-.7,.86,.68],[0,1.05,.3,.9,.7],[0,1.1,1.15,.72,.62],[0,1.24,1.8,.42,.4],[0,1.34,2.2,.34,.32]];if(V(t,4,()=>{if(t.loft(a,r,20,{axis:"z"}),t.loft(s,r.slice(2,-1).map(([c,h,b,p,d])=>[c,h-d*.45,b,p*.74,d*.62]),14,{axis:"z"}),!t.lo)for(let c=1;c<r.length-3;c++){let h=ze(r[c],r[c+1],.5),b=(r[c][3]+r[c+1][3])/2,p=(r[c][4]+r[c+1][4])/2;t.loft(n,[[h[0],h[1]+p*.06,h[2]-.12,b*.99,p*.99],[h[0],h[1]+p*.06,h[2]+.12,b*.99,p*.99]],16,{axis:"z",open:1})}re(c=>{for(let h of[-.95,1.1]){let b=h>0?1:-1,p=[c*1.45,.95,h-b*.25],d=[c*1.55,.18,h+.2];Z(t,a,[[c*.5,1,h],[c*1.05,1.05,h-b*.15],p,[c*1.56,.55,h-b*.02],d],[.4,.3,.2,.16,.13]);for(let l=-2;l<=2;l++){let o=l*.38+c*.25,g=[d[0]+Math.sin(o)*.5,.07,d[2]+Math.cos(o)*.5];t.limb(a,d,g,.075,.045,5),V(t,0,()=>ve(t,"#2a2014",g,[Math.sin(o)*.2,-.06,Math.cos(o)*.2],.045))}}})}),V(t,0,()=>{for(let c=0;c<(t.lo?7:22);c++){let h=(t.lo?c*3.2:c)/22*7+.7,b=Math.floor(h),p=r[Math.min(b,r.length-2)],d=r[Math.min(b+1,r.length-1)],l=ze(p,d,h-b),o=p[4]+(d[4]-p[4])*(h-b);ve(t,i,[l[0],l[1]+o*.9,l[2]],[0,.12+o*.42,-.14],.04+o*.09)}}),t.lo||V(t,4,()=>{for(let c=0;c<40;c++){let h=(c*.618%1-.5)*2.6,b=-1.4+c%14*.2;t.ball(T(a,"#e8d890",.25),.08,.045,.1,Math.sin(h)*.86,1.05+Math.cos(h)*.68,b,0,0,0,-h)}}),t.push(0,1.42,2.55,0,1,.02),V(t,4,()=>{t.loft(a,[[0,0,-.45,.34,.32],[0,.08,-.1,.48,.34],[0,.09,.2,.4,.27],[0,.04,.6,.27,.18],[0,.02,1,.19,.13],[0,.02,1.15,.08,.07]],16,{axis:"z"}),t.loft(s,[[0,-.3,-.35,.3,.18],[0,-.33,.1,.33,.14],[0,-.36,.6,.2,.075],[0,-.37,1,.12,.045],[0,-.37,1.08,.04,.02]],14,{axis:"z"}),t.loft(s,[[0,-.55,-.7,.06,.1],[0,-.6,-.15,.1,.3],[0,-.46,.35,.05,.1]],10,{axis:"z"})}),!t.lo){t.loft("#5a120c",[[0,-.17,0,.33,.07],[0,-.19,.55,.2,.09],[0,-.18,1,.1,.05]],10,{axis:"z"});let c=[0,-.24,1.2];t.limb("#b02a4a",[0,-.22,.6],c,.04,.03),re(h=>ve(t,"#b02a4a",c,[h*.16,-.03,.34],.028))}re(c=>{ya(t,[c*.33,-.11,.15],[c*.1,-.09,1.05],8,-.12,.032),ya(t,[c*.26,-.27,.2],[c*.09,-.32,.98],7,.1,.028),V(t,4,()=>t.ball(a,.16,.13,.2,c*.3,.3,.02)),va(t,c*.38,.32,.12,.09,"#e8b820",!0),t.lo||(t.ball("#140c06",.035,.025,.045,c*.1,.11,1.07),V(t,0,()=>{for(let h=0;h<4;h++)ve(t,i,[c*(.42-h*.015),-.12-h*.06,-.2-h*.12],[c*.2,-.04,-.14],.05)}))}),t.pop()}function fl(t,e){let a=e.col(e.pick(["#352a26","#2a2428","#3e2e22"])),s=T(a,"#000",.4),n=e.pick(["#c04a24","#c89a30","#b8b0a0"]),i=T(a,"#c0a080",.3);V(t,8,()=>{if(t.loft(a,[[0,1.55,-2.65,.1,.1],[0,1.75,-2.4,.68,.62],[0,1.95,-1.7,1.08,.98],[0,1.85,-1,.86,.8],[0,1.55,-.55,.42,.38],[0,1.35,-.3,.16,.16]],22,{axis:"z",fold:.015,n:14}),t.loft(a,[[0,1.28,-.38,.2,.18],[0,1.34,-.1,.5,.36],[0,1.36,.35,.6,.45],[0,1.33,.72,.4,.34],[0,1.3,.9,.18,.18]],18,{axis:"z"}),!t.lo)for(let r=0;r<44;r++){let c=(r*.618%1-.5)*3.6,h=-2.3+r%11*.15,b=1.08-Math.abs(h+1.7)*.36,p=[Math.sin(c)*b*.94,1.9+Math.cos(c)*b*.88,h];ve(t,i,p,[Math.sin(c)*.22,Math.cos(c)*.22,-.14],.025)}}),V(t,4,()=>{for(let r=0;r<4;r++){let c=-2.2+r*.42,h=1.08-Math.abs(c+1.7)*.36;t.ball(n,.26-r*.035,.07,.13,0,1.93+h*.93,c,1,(-1.7-c)*.35),t.lo||re(b=>t.ball(n,.09,.05,.16,b*h*.55,1.93+h*.76,c-.1,1,0,b*.4,-b*.6))}}),re(r=>{for(let c=0;c<4;c++){let h=.62-c*.27,b=[2.75,1.2,-.7,-2.35][c],p=[2.3,2.85,2.85,2.35][c],d=[2.55,2.75,2.7,2.6][c],l=[r*.46,1.3,h],o=[r*(p*.55),d,h+(b-h)*.4],g=[r*(p*.84),d*.55,h+(b-h)*.72],u=[r*p,.06,b];V(t,8,()=>{Z(t,a,[l,ze(l,o,.5),o],[.19,.17,.12]),Z(t,T(a,n,.18),[o,ze(o,g,.5),g],[.14,.125,.09]),Z(t,a,[g,ze(g,u,.5),u],[.1,.07,.02])}),V(t,4,()=>{t.ball(s,.14,.14,.14,...o),t.ball(s,.105,.105,.105,...g)}),t.lo||V(t,8,()=>{for(let f=1;f<5;f++)ve(t,i,ze(l,o,f/5),[r*.03,.24,-.05],.022),ve(t,i,ze(o,g,f/5),[r*.14,.17,.04],.02),ve(t,i,ze(g,u,f/6),[r*.15,.06,-.05],.018)})}V(t,8,()=>{Z(t,a,[[r*.3,1.2,.75],[r*.55,1.3,1.3],[r*.5,.62,1.55]],[.13,.11,.075]),t.ball(s,.1,.12,.1,r*.5,.6,1.56),Z(t,a,[[r*.18,1.3,.8],[r*.22,1.08,1.15],[r*.2,.8,1.14]],[.19,.17,.12])}),V(t,0,()=>Z(t,"#160e0c",[[r*.2,.8,1.14],[r*.2,.52,1.14],[r*.07,.38,1]],[.1,.065,.008]))}),V(t,7,()=>{for(let[r,c,h,b]of[[.11,1.62,.78,.1],[.3,1.6,.68,.065],[.13,1.79,.66,.055],[.34,1.74,.52,.06]])re(p=>t.ball("#a81e14",b,b,b,p*r,c,h))})}function bl(t,e){let a=/bee|wasp|fly/.test(e.n),s=e.col(a?"#d89c14":"#5a4426"),n="#17110c",i=T(s,"#000",.35),r=1.5;V(t,7,()=>{let c=[[0,r-.12,-.42,.09,.09],[0,r-.08,-.66,.34,.32],[0,r-.1,-.98,.52,.48],[0,r-.18,-1.34,.56,.52],[0,r-.3,-1.7,.5,.46],[0,r-.46,-2.04,.38,.35],[0,r-.66,-2.34,.24,.22],[0,r-.86,-2.54,.07,.07]];for(let h=0;h<c.length-1;h++){let b=ze(c[h],c[h+1],.55),p=c[h][3]+(c[h+1][3]-c[h][3])*.55,d=c[h][4]+(c[h+1][4]-c[h][4])*.55;t.loft(s,[c[h],[...b,p*1.04,d*1.04]],16,{axis:"z",open:1}),t.loft(n,[[...b,p*1.04,d*1.04],c[h+1]],16,{axis:"z",open:h<c.length-2?1:0})}t.limb(n,[0,r,-.15],[0,r-.1,-.5],.1,.08),t.loft(n,[[0,r-.02,-.22,.16,.18],[0,r+.06,.08,.42,.42],[0,r+.05,.42,.4,.4],[0,r,.68,.18,.2]],16,{axis:"z"}),t.loft(n,[[0,r-.02,.66,.2,.2],[0,r-.03,.86,.4,.34],[0,r-.1,1.1,.3,.28],[0,r-.24,1.24,.13,.13]],16,{axis:"z"}),t.loft(s,[[0,r-.04,1.02,.17,.2],[0,r-.2,1.24,.12,.13],[0,r-.3,1.3,.05,.05]],10,{axis:"z"})}),V(t,0,()=>ve(t,"#2a0c04",[0,r-.86,-2.54],[0,-.3,-.22],.065)),V(t,8,()=>Xt(t,T(s,"#3a2000",.45),r+.05,.38,.46,.34,19,.96)),re(c=>{V(t,7,()=>t.ball(T("#8a1c08",s,.15),.17,.28,.2,c*.3,r+.02,.98,2,0,c*.5,-c*.22)),t.limb(n,[c*.12,r+.18,1.14],[c*.38,r+.66,1.45],.035,.028,5),t.limb(n,[c*.38,r+.66,1.45],[c*.56,r+.5,1.95],.028,.016,5),V(t,0,()=>Z(t,"#4a1c0a",[[c*.17,r-.24,1.18],[c*.25,r-.4,1.42],[c*.04,r-.46,1.52]],[.08,.055,.008]));for(let h=0;h<3;h++){let b=.48-h*.3,p=[c*.28,r-.25,b],d=[c*(.95+h*.08),r-.12-h*.06,b+(1-h)*.45],l=[c*(1.1+h*.1),.55,b+(1-h)*.72],o=[c*(1.35+h*.1),.03,b+(1-h)*.95];Z(t,i,[p,d,l],[.11,.085,.055]),t.limb(n,l,o,.045,.016,5),t.lo||ve(t,n,o,[c*.08,-.02,.12],.022)}if(a)for(let[h,b,p,d,l]of[[.3,3.1,1.25,-1.5,.5],[.02,2.2,.7,-1.7,.36]])V(t,7,()=>{let o=[c*.22,r+.36,h],g=[c*b*.72,r+.36+p,h+d],u=(m,x)=>Zi(ze(o,g,m),[0,-Math.sin(It*m)*.06,x]),f=[0,.22,.5,.78,1];for(let m=0;m<4;m++){let x=f[m],y=f[m+1],v=Math.sin(It*Math.min(.92,x))*l,M=Math.sin(It*Math.min(.92,y))*l;Pe(t,"#e0dcc8",u(x,v*.55),u(y,M*.55),u(y,-M*.55)),Pe(t,"#e0dcc8",u(x,v*.55),u(y,-M*.55),u(x,-v*.55)),t.limb("#3a2c1c",u(x,v*.55),u(y,M*.55),.02,.016,5)}if(!t.lo){t.limb("#4a3a28",o,g,.016,.008,5);for(let m of[.3,.55,.75])t.limb("#4a3a28",u(m-.12,0),u(m+.1,-l*.4),.01,.006,5)}})})}function ul(t,e){let a=e.col(e.pick(["#7a3a20","#6a2a1c","#7a4a22"])),s=T(a,"#000",.3),n="#c08a34",i=15,r=l=>Math.sin(l*.58)*.5,c=l=>.46+Math.max(0,3-l)**2*.085,h=l=>2.5-l*.4;for(let l=0;l<i;l++){let o=r(l),g=c(l),u=h(l),f=.4-Math.max(0,l-9)*.035;V(t,7,()=>{t.loft(l%2?a:s,[[r(l+.55),c(l+.55),h(l+.55),f*.7,.16],[r(l+.2),c(l+.2)+.03,h(l+.2),f,.23],[r(l-.3),c(l-.3)+.02,h(l-.3),f*.92,.21],[r(l-.5),c(l-.5),h(l-.5),f*.6,.13]],10,{axis:"z"}),t.lo||t.ball(T(a,"#e0b060",.3),f*.45,.05,.12,o,g+.24,u,0)}),V(t,7,()=>re(m=>{let x=(1-l/(i-1))*.2-.1,y=Math.sin(l*1.3+m)*.12,v=[o+m*f*.7,g-.08,u],M=[o+m*(f+.42),g+.2,u+x+y],_=[o+m*(f+.72),.02,u+x*2+y];t.limb(n,v,M,.07,.05,6),t.limb(n,M,_,.05,.012,5),t.lo||t.ball(s,.058,.058,.058,...M,0)}))}let b=c(-.6)+.02;V(t,7,()=>{t.loft(s,[[r(-.3),c(-.3),h(-.3),.24,.18],[r(-.8),b,h(-.8),.4,.25],[r(-1.35),b-.03,h(-1.35),.32,.19],[r(-1.55),b-.06,h(-1.55),.1,.07]],14,{axis:"z"})});let p=r(-1),d=h(-1.2);re(l=>{V(t,7,()=>{Z(t,a,[[p+l*.2,b-.1,d-.1],[p+l*.55,b-.2,d+.25],[p+l*.42,b-.32,d+.62]],[.13,.1,.065])}),V(t,0,()=>ve(t,"#140806",[p+l*.42,b-.32,d+.62],[-l*.32,-.04,.14],.06)),V(t,7,()=>{t.ball("#0c0806",.075,.065,.075,p+l*.24,b+.14,d+.08),Z(t,n,[[p+l*.14,b+.14,d+.2],[p+l*.55,b+.55,d+.8],[p+l*1.05,b+.5,d+1.2]],[.045,.03,.008])}),V(t,7,()=>Z(t,n,[[r(i-.5)+l*.1,c(i),h(i-.5)],[r(i)+l*.34,.5,h(i)-.45],[r(i)+l*.5,.08,h(i)-1.05]],[.075,.05,.008]))})}function pl(t,e){let a=e.col(e.pick(["#6e6a30","#7a5a2c","#4e5a34"])),s=T(a,"#100800",.58),n=T(a,"#f0dca0",.62),i=[],r=[],c=t.lo?20:54;for(let p=0;p<=c;p++){let d=p/c,l=d*12.6-1.4,o=1.85-d*.95;i.push([Math.cos(l)*o,.2+Math.max(0,d-.12)*.75,Math.sin(l)*o]),r.push(.04+Math.min(.34,d*1.5))}let h=i[c],b=[[h[0]*.55,1.3,h[2]*.6],[0,1.85,.1],[0,2.5,-.1],[0,3,.12],[0,3.14,.52]];if(V(t,4,()=>{Z(t,a,[...i,...b],[...r,.34,.3,.27,.23,.2]);for(let d=4;d<c-1;d+=t.lo?3:2){let l=i[d],o=r[d],g=d/c*12.6-1.4;t.ball(s,o*.72,o*.34,o*1.05,l[0],l[1]+o*.8,l[2],1,0,-g)}let p=[[0,1.7,.38],[0,2.1,.26],[0,2.5,.15],[0,2.82,.24],[0,2.95,.46]];if(Z(t,n,p,[.14,.17,.17,.13,.09]),!t.lo)for(let d=0;d<9;d++){let l=d/8*3.999,o=Math.floor(l),g=ze(p[o],p[o+1],l-o);t.ball(T(n,"#8a7040",.4),.14,.018,.06,g[0],g[1],g[2]+.14,0)}}),t.push(0,3.18,.62,0,1.15,.1),V(t,4,()=>{t.loft(a,[[0,0,-.3,.2,.18],[0,.05,-.02,.36,.2],[0,.05,.25,.3,.17],[0,.02,.55,.16,.11],[0,0,.7,.07,.06]],16,{axis:"z"}),t.loft(n,[[0,-.19,-.22,.2,.09],[0,-.28,.05,.25,.075],[0,-.37,.38,.15,.05],[0,-.4,.56,.06,.025]],12,{axis:"z"}),t.loft(s,[[0,.2,-.2,.06,.03],[0,.24,.1,.14,.04],[0,.15,.45,.04,.02]],8,{axis:"z"})}),!t.lo){t.loft("#6a140e",[[0,-.13,-.05,.25,.07],[0,-.19,.3,.17,.1],[0,-.2,.52,.08,.08]],10,{axis:"z"});let p=[.02,-.27,.88];t.limb("#a81e3a",[0,-.26,.3],p,.022,.016),re(d=>ve(t,"#a81e3a",p,[d*.08,-.02,.2],.016))}re(p=>{V(t,0,()=>Z(t,"#efe6cc",[[p*.11,-.09,.52],[p*.115,-.24,.57],[p*.11,-.34,.5]],[.035,.022,.004])),va(t,p*.27,.1,.2,.075,"#e8c820",!0),V(t,4,()=>{t.limb(s,[p*.12,.21,.38],[p*.34,.17,.02],.045,.035),t.limb(s,[p*.34,.06,.08],[p*.24,-.04,-.26],.04,.02)})}),t.pop()}function ml(t,e){let a=e.col("#6a9cc4"),s=/large/.test(e.n)?1.45:/small/.test(e.n)?.7:1,n=T(a,"#e8f4ff",.6),i=T(a,"#2a3a6a",.4),r=3.3;t.push(0,0,0,0,s),V(t,7,()=>{let c=[[0,r-.72,0,.36,.36],[0,r-.35,0,.66,.66],[0,r+.15,0,.54,.54],[0,r+.7,0,.68,.68],[0,r+1.35,0,.92,.92],[0,r+1.95,0,.74,.74],[0,r+2.35,0,.36,.36],[0,r+2.48,0,.04,.04]];t.loft(a,c,24,{fold:.075,n:8,twist:.12});for(let h=0;h<8;h++){let b=h*Yi/8+.2;Z(t,n,[[-.3,.7],[.15,.59],[.7,.73],[1.35,.97],[1.95,.78],[2.33,.39]].map(([d,l])=>[Math.sin(b+d*.12)*l,r+d,Math.cos(b+d*.12)*l]),[.02,.028,.035,.04,.032,.012])}if(!t.lo)for(let h=0;h<10;h++){let b=h*2.4+.5,p=.7+h%5*.3,d=[.77,.9,.99,.92,.76][h%5];V(t,6,()=>t.ball(h%2?"#8ae0e8":"#c8b0f0",.06,.1,.06,Math.sin(b)*d,r+p,Math.cos(b)*d,0))}for(let h=0;h<3;h++){let b=h*Yi/3,p=Math.sin(b),d=Math.cos(b),l=(o,g)=>[p*o,r+g,d*o];t.ball(i,.26,.25,.17,...l(.57,-.12),1,0,b),t.ball("#e8ecd8",.19,.18,.13,...l(.65,-.12),1,0,b),V(t,6,()=>t.ball("#c8f050",.105,.12,.07,...l(.75,-.12),1,0,b)),t.ball("#060608",.032,.1,.03,...l(.82,-.12),1,0,b),t.lo||Z(t,a,[l(.62,.06),[p*.74+d*.02,r+.13,d*.74-p*.02],l(.62,.2)],[.05,.08,.05])}re(h=>V(t,0,()=>Z(t,"#2a1c14",[[h*.17,r-.7,.08],[h*.2,r-1.02,.12],[h*.02,r-1.22,.1]],[.14,.09,.006])));for(let h=0;h<4;h++){let b=h*It/2+It/4,p=Math.sin(b),d=Math.cos(b),l=[],o=[],g=t.lo?6:10;for(let u=0;u<=g;u++){let f=u/g,m=Math.sin(f*5.5+h*1.8)*.55*f,x=.34+Math.sin(f*It*.8)*.95+f*f*.7;l.push([p*x+d*m,r-.55-f*2.9+Math.max(0,f-.72)**2*9,d*x-p*m]),o.push(.21*(1-f*.86)+.012)}if(Z(t,a,l,o),!t.lo)for(let u=1;u<g;u++){let f=l[u],m=o[u];t.ball(n,m*.55,m*.4,m*.55,f[0]-p*m*.82,f[1],f[2]-d*m*.82,0),u%3===1&&V(t,6,()=>t.ball("#b8e8f0",m*.28,m*.28,m*.28,f[0]+p*m,f[1],f[2]+d*m,0))}}}),t.pop()}var gl=[[/black|pudding/,"#141018"],[/ochre/,"#b08a2a"],[/ooze|grey|gray/,"#6e7274"],[/red/,"#9a2a1e"],[/blue/,"#2a6a9a"],[/lavender/,"#9a82c0"],[/purple/,"#5a2a72"],[/yellow/,"#c8b428"],[/orange/,"#c86a1a"],[/white/,"#d8dcd0"],[/stone/,"#86827a"],[/green/,"#4e8a34"],[/./,"#6a9060"]];function xa(t,e,a,s,n){t.push(a[0],a[1],a[2],s,1,n),e===0?V(t,0,()=>{t.ball("#d8ccaa",.24,.22,.27,0,.06,0,2),t.box("#d8ccaa",.24,.14,.2,0,-.18,.12),re(i=>t.ball("#14100a",.07,.075,.05,i*.095,.05,.25)),t.ball("#14100a",.03,.045,.02,0,-.06,.27)}):e===1?V(t,2,()=>{t.loft("#8a8e92",[[0,0,0,.07,.02],[0,1,0,.06,.018],[0,1.2,0,.005,.005]],6),t.box("#8a6a30",.42,.07,.1,0,-.05,0),t.cyl("#4a3020",.04,.04,.32,0,-.37,0,6)}):V(t,0,()=>{t.limb("#d8ccaa",[-.35,0,0],[.35,.05,0],.055,.05),re(i=>{t.ball("#d8ccaa",.085,.075,.075,i*.37,.05*(i>0?1:0),.04),t.ball("#d8ccaa",.085,.075,.075,i*.37,.05*(i>0?1:0),-.04)})}),t.pop()}function xl(t,e){let a=gl.find(([r])=>r.test(e.n))[1],s=T(a,"#ffffff",.1),n=T(a,"#000000",.28),i=e.seed%3;if(/cube/.test(e.n)){let r=T("#9ac0b0",a,.25);V(t,9,()=>{t.loft(r,[[0,0,0,2.55,2.55],[0,.35,0,2.32,2.32],[0,4.3,0,2.3,2.3],[0,4.62,0,2.05,2.05]],28,{sq:.22,rough:.008});for(let c=0;c<9;c++)t.ball(T(r,"#fff",.45),.13,.13,.06,Math.sin(c*4.1)*1.8,.7+c*.4,2.3,1)}),xa(t,0,[-1,1.7,2.3],.2,.4),xa(t,1,[.9,1.5,2.34],0,-.7),xa(t,2,[-.2,3.1,2.34],0,0),V(t,2,()=>{for(let c=0;c<6;c++)t.ball("#d8ac3e",.11,.11,.03,.4+Math.sin(c*2.4)*.7,.9+Math.cos(c*1.7)*.4,2.33)});return}V(t,9,()=>{t.loft(a,[[0,.02,0,2.15,1.95,.2],[0,.18,0,2,1.82,.16],[.05,.48,-.05,1.55,1.42,.09],[.15,.95,-.1,1.22,1.12,.07],[.22,1.38,-.12,.82,.76,.05],[.26,1.62,-.12,.34,.32,.02],[.27,1.68,-.12,.03,.03,0]],34,{n:5,ph:i*2,twist:.3});for(let c=0;c<4;c++){let h=c*1.7+i+.4,b=1.7+c%2*.5,p=[Math.sin(h)*b,.2,Math.cos(h)*b],d=[Math.sin(h+.25)*(b+.85),.09,Math.cos(h+.25)*(b+.85)];Z(t,a,[[Math.sin(h)*.8,.45,Math.cos(h)*.8],p,d],[.5,.24,.1]),t.ball(a,.3,.09,.3,...d)}let r=[[1,.8,.7],[1.45,1.55,1.05],[1.55,1.75,1.6]];Z(t,a,r,[.34,.17,.1]),t.ball(a,.18,.2,.18,...r[2]),t.limb(a,r[2],[1.56,1.25,1.66],.05,.02,5),t.ball(a,.07,.09,.07,1.56,1.2,1.66);for(let c=0;c<9;c++){let h=c*2.4+i,b=.35+c%4*.28,p=1.62-b*b*.72;t.ball(c%3?T(a,"#fff",.08):s,.32-c%3*.06,.2,.3-c%3*.05,Math.sin(h)*b,p,Math.cos(h)*b-.1)}if(!t.lo){for(let c=0;c<16;c++){let h=c*2.4,b=.25+c%7*.25;t.ball(T(a,"#ffffff",.25),.04+c%3*.015,.035,.04+c%3*.015,Math.sin(h)*b,1.78-b*b*.42-b*.12,Math.cos(h)*b-.1)}for(let c=0;c<6;c++){let h=c*1.15+.5;t.ball(n,.34,.08,.24,Math.sin(h)*1.45,.55,Math.cos(h)*1.35,1,0,h)}}}),/pudding/.test(e.n)||(xa(t,i,[-.75,i===1?.75:1.05,.95],.5,i===1?-.55:-.35),xa(t,(i+2)%3,[1.25,.68,-.55],2.2,.25))}var li={wolf:(t,e)=>/bear/.test(e.n)?ol(t,e):/cat|lion|leopard|panther|tiger/.test(e.n)?cl(t,e):rl(t,e),baboon:ll,rat:hl,lizard:dl,spider:fl,insect:bl,centipede:ul,snake:pl,cephalopod:ml,jelly:xl};var yl=["#c99a72","#a97850","#8a5c3c","#d8b08c","#6e4a32"],ts=["#6b4a2e","#4a5560","#7a3b2e","#50603a","#8a7a58","#3f3a4c","#94602e","#2f5560"],ue=(t,e)=>e.test(t),hi=Math.PI,Ge=(t,e,a,s,n,i="#3a2a1a",r="#e9e2d2",c)=>{if(t.lo)return;let h=t.t;for(let b of[-1,1])t.t=7,t.ball(r,n,n,n*.8,b*e,a,s),t.ball(i,n*(c?.3:.55),n*(c?.75:.55),n*.4,b*e*1.03,a,s+n*.55);t.t=h},Ue=(t,e,a,s,n,i=4,r=0)=>{if(t.lo)return;let c=t.t;t.t=0;for(let h=0;h<i;h++)t.cyl("#e4dcc0",r?n*.3:0,r?0:n*.3,n,(h/(i-1)-.5)*s,e,a-Math.abs(h/(i-1)-.5)*s*.25,5);t.t=c};function ee(t,e,a,s,n,i="#2a2320",r="#3a2a1c",c=4){let h=(...d)=>t.ball(...d),b=t.t,p=d=>{let l=t.t;t.t=8,d(),t.t=l};switch(t.push(0,a,0,0,s),t.t=c,e){case"ibis":t.loft(n,[[0,-.25,-.12,.2,.2],[0,.05,-.05,.16,.17],[0,.3,.02,.24,.3],[0,.5,.04,.25,.31],[0,.66,.02,.15,.2],[0,.71,0,.04,.05]]),t.limb(i,[0,.4,.24],[0,.3,.62],.1,.07),t.limb(i,[0,.3,.62],[0,.08,.9],.07,.05),t.limb(i,[0,.08,.9],[0,-.2,1.02],.05,.02),Ge(t,.21,.46,.16,.05,"#1a1410","#c8a060"),t.t=3,t.loft(r,[[0,-.5,-.12,.42,.2],[0,-.1,-.18,.42,.2],[0,.4,-.14,.33,.24],[0,.7,-.06,.2,.22],[0,.78,-.04,.04,.05]],16,{fold:.04,n:14});break;case"baboon":p(()=>{t.loft(r,[[0,-.3,-.15,.5,.36],[0,.05,-.2,.62,.42],[0,.4,-.22,.62,.4],[0,.7,-.18,.44,.32],[0,.85,-.12,.1,.1]],16,{fold:.07,n:11}),h(n,.4,.42,.36,0,.42,.05)}),t.loft(T(n,"#aa5544",.4),[[0,.3,.2,.24,.24],[0,.24,.5,.2,.19],[0,.2,.78,.17,.16],[0,.18,.86,.1,.09]],12,{axis:"z"}),t.box(r,.46,.09,.14,0,.5,.32);for(let d of[-.06,.06])h(i,.025,.03,.02,d,.26,.87);Ge(t,.13,.46,.4,.05,"#6a3a14","#d8b060"),Ue(t,.05,.82,.18,.1,2);break;case"sethound":t.t=8,t.loft(n,[[0,.05,-.25,.24,.26],[0,.36,-.14,.32,.34],[0,.4,.12,.29,.3],[0,.34,.42,.17,.19],[0,.27,.68,.1,.12],[0,.12,.92,.07,.08],[0,-.08,1.02,.045,.045]],14,{axis:"z"});for(let d of[-1,1])t.box(n,.17,.46,.07,d*.24,.6,-.12,-.1,0,-d*.16),t.box("#2a1410",.15,.04,.075,d*.315,1.04,-.165,-.1,0,-d*.16);Ge(t,.17,.46,.24,.055,"#2a0804","#ffb020"),Ue(t,.2,.66,.14,.1,2);break;case"jackal":case"set":case"bear":case"wolf":{let d=e==="bear",l=d||e==="wolf";t.t=l?8:c,t.loft(n,[[0,.05,-.3,.22,.26],[0,.36,-.18,.33,.34],[0,.42,.06,.33,.33],[0,.36,.28,.24,.25],[0,.24,.5,.16,.17],[0,.17,.82,.12,.12],[0,.15,.98,.08,.08]],14,{axis:"z"}),t.loft(T(n,"#000",.2),[[0,.08,.2,.15,.06],[0,.06,.5,.11,.06],[0,.05,.85,.07,.04]],8,{axis:"z"}),t.t=7,h(i,.07,.055,.05,0,.2,1),t.t=l?8:c;for(let o of[-1,1])d?t.ball(n,.13,.14,.07,o*.27,.68,-.1):(t.push(o*.19,.62,-.1,0,1,l?0:-.05,-o*.12),t.loft(n,[[0,0,0,.13,.08],[0,.28,.01,e==="set"?.13:.1,.05],[0,e==="set"?.62:.5,0,e==="set"?.12:.02,.02]],8),t.pop());Ge(t,.17,.46,.26,.05,"#1a1208","#d8a83a"),l&&Ue(t,.02,.92,.14,.1,2);break}case"lion":p(()=>{for(let d=0;d<(t.lo?7:15);d++){let l=d/(t.lo?7:15)*6.28;t.limb(r,[Math.cos(l)*.3,.36+Math.sin(l)*.3,-.05],[Math.cos(l)*.64,.32+Math.sin(l)*.64,-.3],.22,.07)}h(r,.55,.58,.4,0,.35,-.16),h(n,.38,.4,.36,0,.4,.14)}),t.t=8,t.loft(n,[[0,.28,.3,.22,.2],[0,.22,.52,.2,.17],[0,.2,.62,.13,.1]],12,{axis:"z"}),t.t=7,h(i,.1,.06,.05,0,.33,.62),t.t=8;for(let d of[-1,1])h(n,.12,.12,.06,d*.32,.74,.02);Ge(t,.16,.47,.44,.055,"#1a1208","#d8a83a"),Ue(t,.03,.58,.18,.11,2);break;case"frog":t.loft(n,[[0,.2,-.45,.3,.24],[0,.26,-.1,.54,.36],[0,.24,.25,.52,.3],[0,.18,.5,.36,.2],[0,.16,.62,.12,.08]],16,{axis:"z"}),t.loft(T(n,"#f0e8b0",.5),[[0,.02,-.3,.3,.16],[0,.03,.1,.47,.18],[0,.06,.48,.3,.1]],12,{axis:"z"}),t.t=7;for(let d of[-1,1])h(n,.17,.17,.17,d*.33,.52,.12),h("#d8c840",.13,.13,.1,d*.36,.56,.22),h("#14100c",.09,.035,.06,d*.37,.56,.29);t.t=c,t.lo||t.loft(i,[[-.46,.14,.3,.02,.015],[-.3,.13,.5,.02,.015],[0,.12,.61,.02,.015],[.3,.13,.5,.02,.015],[.46,.14,.3,.02,.015]],6);break;case"snake":if(t.loft(n,[[0,-.5,-.05,.24,.22],[0,-.2,-.1,.62,.12],[0,.1,-.08,.68,.12],[0,.32,-.02,.4,.16],[0,.45,.05,.28,.2],[0,.52,.1,.1,.1]],18),t.loft(n,[[0,.36,-.05,.27,.18],[0,.38,.2,.27,.18],[0,.34,.5,.19,.12],[0,.32,.66,.07,.05]],14,{axis:"z"}),t.loft(T(n,"#fff0b0",.4),[[0,-.5,.08,.17,.1],[0,-.1,.02,.28,.06],[0,.2,.05,.2,.08]],10),Ge(t,.2,.42,.4,.055,"#100c08","#e0c030",1),Ue(t,.14,.55,.16,.14,2),!t.lo)for(let d of[-.04,.04])t.limb("#a02a2a",[0,.27,.62],[d,.22,.95],.012,.008);break;case"falcon":case"eagle":t.loft(n,[[0,-.25,-.1,.28,.26],[0,.1,-.04,.27,.28],[0,.42,.02,.32,.36],[0,.62,0,.24,.28],[0,.72,-.02,.06,.07]],14),t.t=7,t.limb("#d0a040",[0,.42,.3],[0,.34,.5],.11,.08),t.limb("#3a3028",[0,.34,.5],[0,.18,.56],.07,.015),Ge(t,.24,.46,.2,.065,"#100c08","#e0b030");break;case"goat":case"horned":{let d=e==="goat";t.t=d?8:c,d?(t.loft(n,[[0,.08,-.28,.22,.26],[0,.4,-.1,.31,.34],[0,.36,.18,.25,.26],[0,.2,.45,.17,.17],[0,.1,.66,.15,.13],[0,.08,.74,.08,.07]],14,{axis:"z"}),Ge(t,.2,.43,.2,.05,"#100c08","#d8b040")):($i(t,n,i),Ge(t,.125,.5,.29,.05,"#200808","#f0c030"));for(let l of[-1,1]){t.t=0;let o=[[.15,.7,.02],[.32,.98,-.08],[.5,1.12,-.28],[.6,1.05,-.5],[.6,.86,-.6]];for(let g=0;g<4;g++)t.limb("#c5b78f",[o[g][0]*l,o[g][1],o[g][2]],[o[g+1][0]*l,o[g+1][1],o[g+1][2]],.115-g*.025,.095-g*.027);t.t=8,d&&t.limb(n,[l*.28,.52,-.05],[l*.52,.42,-.08],.08,.03)}d?(t.t=8,t.cyl(r,.02,.1,.36,0,-.32,.56,6)):Ue(t,.13,.33,.16,.09,2,1);break}case"horse":t.t=8,t.loft(n,[[0,.1,-.35,.2,.3],[0,.48,-.12,.26,.34],[0,.44,.15,.24,.28],[0,.24,.5,.16,.19],[0,.08,.82,.15,.15],[0,.04,.94,.08,.08]],14,{axis:"z"});for(let d of[-1,1])t.loft(n,[[d*.13,.74,-.12,.07,.06],[d*.15,.92,-.1,.06,.03],[d*.14,1.04,-.1,.01,.01]],8);for(let d=0;d<5;d++)t.limb(r,[0,.76-d*.16,-.26-d*.1],[.1,.6-d*.18,-.4-d*.1],.1,.04);Ge(t,.22,.5,.16,.055);break;case"croc":case"dragon":case"lizard":if(t.loft(n,[[0,.16,-.4,.32,.26],[0,.32,-.1,.38,.3],[0,.3,.15,.33,.23],[0,.25,.5,.22,.14],[0,.23,.95,.17,.11],[0,.23,1.2,.15,.1],[0,.22,1.27,.07,.04]],14,{axis:"z"}),t.loft(T(n,"#efe6c0",.4),[[0,.06,-.2,.28,.12],[0,.08,.3,.22,.08],[0,.1,.9,.15,.06],[0,.12,1.2,.1,.04]],10,{axis:"z"}),Ge(t,.24,.53,.12,.075,"#100c08","#d8b030",1),!t.lo)for(let d of[-1,1])for(let l=0;l<6;l++)t.t=0,t.cyl("#e8e0c4",.003,.026,.1,d*(.2-l*.008),.1,.4+l*.14,5);if(t.t=c,e==="dragon")for(let d of[-1,1])t.t=0,t.limb("#c5b78f",[d*.2,.55,-.15],[d*.36,.86,-.5],.1,.06),t.limb("#c5b78f",[d*.36,.86,-.5],[d*.34,1.02,-.85],.06,.015);else for(let d=0;d<4;d++)t.cyl(T(n,"#000",.3),.07,.01,.16,0,.53-d*.02,-.05-d*.14,5);break;case"rat":t.t=8,t.loft(n,[[0,.2,-.35,.26,.28],[0,.32,-.05,.3,.31],[0,.28,.25,.22,.22],[0,.18,.55,.12,.12],[0,.14,.76,.06,.06]],12,{axis:"z"}),t.t=4,h("#b07a74",.05,.045,.05,0,.15,.78);for(let d of[-1,1])h(T(n,"#d99",.5),.15,.17,.04,d*.25,.58,-.08,1,0,d*.4);if(Ge(t,.17,.38,.3,.045,"#100808","#1a1010"),Ue(t,.02,.7,.06,.1,2),!t.lo)for(let d of[-1,1])for(let l=0;l<3;l++)t.limb("#cfc6b8",[d*.06,.16,.66],[d*.4,.1+l*.07,.6],.006,.004);break;case"fish":t.loft(n,[[0,.2,-.45,.3,.38],[0,.34,-.1,.42,.46],[0,.32,.25,.36,.38],[0,.24,.5,.24,.24],[0,.2,.6,.1,.1]],16,{axis:"z"}),t.t=7;for(let d of[-1,1])h("#e8e4d0",.15,.16,.16,d*.3,.45,.2),h("#101418",.08,.09,.08,d*.38,.46,.29);t.t=4;for(let d=0;d<5;d++)t.limb(T(n,"#c05a4a",.35),[0,.62-Math.abs(d-2)*.02,.15-d*.16],[0,1.02-Math.abs(d-1.5)*.08,-.05-d*.2],.04,.015);for(let d of[-1,1])for(let l=0;l<3;l++)t.limb(T(n,"#c05a4a",.35),[d*.33,.25-l*.12,-.1],[d*.72,.3-l*.2,-.35],.05,.015);t.lo||t.loft(i,[[-.24,.12,.44,.025,.03],[0,.13,.585,.03,.035],[.24,.12,.44,.025,.03]],6);break;case"skull":if(t.t=0,t.loft(n,[[0,.2,.02,.24,.27],[0,.36,-.02,.33,.38],[0,.56,-.03,.36,.42],[0,.74,-.05,.3,.36],[0,.87,-.06,.14,.18],[0,.9,-.06,.03,.04]],18),t.loft(n,[[0,.02,.2,.2,.13],[0,.14,.22,.19,.13],[0,.26,.22,.21,.14]],12,{sq:.8}),t.loft(n,[[0,-.12,.2,.14,.11],[0,-.02,.18,.2,.15]],12),!t.lo)for(let d of[-1,1])h("#0c0a08",.095,.085,.07,d*.145,.45,.3),t.limb(n,[d*.24,.32,.22],[d*.31,.3,-.05],.035,.03);if(h("#0c0a08",.045,.07,.04,0,.3,.345),!t.lo)for(let d=0;d<6;d++)t.box("#efe6cc",.042,.075,.035,(d-2.5)*.052,-.01,.32-Math.abs(d-2.5)*.018);break;default:{if($i(t,n,i),Ge(t,.118,.5,.3,.042,e==="woman"?"#3a5a4a":"#3a2a1a"),!t.lo){for(let d of[-1,1])t.box(r,.13,.03,.04,d*.12,.575,.325,0,d*.2),h(n,.045,.09,.06,d*.325,.46,-.01);t.t=4,h(T(n,"#a03a34",.4),.09,.028,.03,0,.25,.315)}if(e!=="bald"&&p(()=>t.loft(r,[[0,.38,-.16,.33,.22],[0,.58,-.1,.355,.32],[0,.74,-.06,.34,.37],[0,.9,-.05,.25,.28],[0,.99,-.05,.05,.06]],16,{fold:.025,n:13})),e==="woman"&&p(()=>t.loft(r,[[0,-.5,-.2,.3,.1],[0,-.1,-.22,.36,.15],[0,.4,-.18,.37,.24],[0,.7,-.1,.34,.3]],14,{fold:.06,n:10})),e==="king"){t.t=2,t.cyl("#d8b040",.36,.39,.16,0,.7,-.03,16);for(let d=0;d<8;d++)t.cyl("#d8b040",.06,.005,.2,Math.cos(d*.785)*.37,.84,Math.sin(d*.785)*.37-.03,5);t.t=7,h("#a02a2a",.05,.05,.03,0,.78,.36)}if((e==="king"||e==="man"&&n.charCodeAt(2)%2)&&p(()=>t.loft(r,[[0,-.22,.24,.06,.05],[0,-.02,.2,.18,.12],[0,.16,.14,.27,.2],[0,.3,.06,.3,.24]],12,{fold:.06,n:9})),e==="soldier"){t.t=2,t.loft("#a8813c",[[0,.36,-.08,.37,.36],[0,.62,-.04,.4,.42],[0,.82,-.04,.35,.38],[0,1,-.05,.16,.18],[0,1.05,-.05,.03,.03]],18),t.box("#a8813c",.07,.34,.05,0,.34,.37);for(let d of[-1,1])t.box("#a8813c",.06,.34,.22,d*.33,.12,.12,0,0,-d*.08);t.t=8;for(let d=0;d<9;d++)t.limb("#8c2f26",[0,1-Math.abs(d-3)*.035,.28-d*.1],[0,1.3-Math.abs(d-3.5)*.05,.3-d*.12],.05,.035)}e==="priest"&&(t.t=3,t.loft("#e4dcc4",[[0,.64,-.02,.36,.38],[0,.8,-.04,.36,.38],[0,1.15,-.08,.3,.3],[0,1.42,-.1,.16,.16],[0,1.48,-.1,.03,.03]],16))}}t.t=b,t.pop()}function $i(t,e,a){if(t.loft(e,[[0,-.2,-.03,.17,.17],[0,.04,-.01,.17,.18],[0,.1,.08,.16,.2],[0,.18,.07,.235,.25],[0,.32,.03,.285,.3],[0,.46,.01,.31,.325],[0,.62,-.02,.32,.34],[0,.78,-.05,.285,.32],[0,.9,-.06,.16,.19],[0,.95,-.06,.03,.04]],20),!t.lo){t.limb(e,[0,.53,.3],[0,.37,.39],.028,.052);for(let s of[-1,1])t.ball(e,.032,.03,.035,s*.045,.355,.365);t.ball(e,.1,.07,.08,0,.12,.24);for(let s of[-1,1])t.ball(e,.1,.08,.08,s*.16,.37,.21)}}function Jt(t,e){let{skin:a=yl[0],cloth:s=ts[0],kind:n="man",bulk:i=1,robe:r=!1,hold:c=null,h=5.8,hair:b,pose:p=0,tail:d,legs:l=T(s,"#000",.35),armour:o,wings:g,bone:u,skinT:f=4,cloak:m}=e,x=h/5.8,y=i,v=t.lo;t.push(0,0,0,0,x);let M=.74*y,_="#5b3f22",w=/troll|goat|croc|frog|horned|fish/.test(n),E=P=>{let z=t.t;t.t=u?0:f,P(),t.t=z},A=(P,z=3)=>{let k=t.t;t.t=z,P(),t.t=k};if(r)A(()=>{if(t.loft(s,[[0,.02,0,.92*y,.8*y,.09],[0,.5,0,.8*y,.68*y,.08],[0,1.6,0,.62*y,.5*y,.055],[0,2.8,0,.5*y,.37*y,.02],[0,3.1,.01,.5*y,.36*y,.01],[0,3.9,.03,.6*y,.4*y,.012],[0,4.45,0,.7*y,.36*y,0],[0,4.72,-.02,.4*y,.27*y,0],[0,4.9,-.02,.2*y,.19*y,0]],28,{n:9}),t.loft(T(s,"#d8b060",.55),[[0,2.86,0,.525*y,.395*y],[0,3.06,0,.525*y,.395*y]],20,{open:1}),!v){t.box(T(s,"#d8b060",.55),.17,1.7,.04,.08,1.2,.5*y,-.1);for(let P of[-1,1])t.box(T(l,"#000",.3),.2,.13,.5,P*.24,0,.62*y)}});else for(let P of[-1,1]){let z=[P*.27*y,2.8,0],k=[P*.33*y,1.52,.08],O=[P*.35*y,.3,-.04];if(u){t.t=0,t.limb(a,z,k,.085,.075),t.limb(a,k,O,.08,.05),t.ball(a,.12,.12,.12,...k),t.limb(a,[O[0],.1,-.1],[O[0],.06,.45],.08,.09);continue}let C=!!(w&&!o);(C?E:A)(()=>{t.loft(C?a:l,[[z[0],2.95,0,.29*y,.31*y],[P*.29*y,2.45,.02,.29*y,.31*y],[P*.31*y,1.95,.06,.225*y,.24*y],[k[0],1.52,.08,.175*y,.19*y],[P*.34*y,1.36,.05,.165*y,.17*y]],14)}),(C?E:A)(()=>t.loft(C?a:T(l,"#3a2a1c",.5),[[P*.34*y,1.45,.06,.17*y,.18*y],[P*.35*y,1.05,-.03,.195*y,.21*y],[P*.35*y,.6,-.04,.135*y,.14*y],[O[0],.25,-.04,.125*y,.14*y]],14),1);let B=C?a:"#3f2c1c",q=()=>{if(t.loft(B,[[O[0],.13,-.2,.1*y,.12],[O[0],.16,.02,.15*y,.17],[O[0],.11,.3,.17*y,.11],[O[0],.07,.5,.13*y,.07],[O[0],.06,.57,.05,.03]],12,{axis:"z"}),C&&!v)for(let j=-1;j<2;j++)t.t=0,t.limb("#3a3024",[O[0]+j*.1*y,.07,.5],[O[0]+j*.13*y,.03,.72],.04,.01),t.t=f};C?E(q):A(q,1)}if(u){t.t=0;for(let P=0;P<(v?1:9);P++)v?t.limb(a,[0,2.7,-.08],[0,4.8,-.05],.09,.08):t.ball(a,.085,.1,.1,0,2.95+P*.225,-.1);for(let P=0;P<(v?3:6);P++){let z=v?P*2:P;t.push(0,3.42+z*.2,0,0,1,.22),t.ring(a,.34+.09*Math.sin((z+1)*.5),.032,0,0,.04,hi/2,0,16),t.pop()}t.box(a,.08,1,.05,0,3.45,.42),t.loft(a,[[0,2.62,0,.22,.16],[0,2.8,0,.4,.22],[0,2.98,-.03,.46,.2]],14,{fold:.08,n:2});for(let P of[-1,1])t.limb(a,[P*.08,4.62,.25],[P*.66,4.62,.02],.045,.05),t.loft(a,[[P*.4,3.9,-.3,.05,.02],[P*.42,4.5,-.3,.2,.035]],8);!r&&e.cloth&&A(()=>{t.loft(s,[[0,1.9,.03,.5,.36,.1],[0,2.5,0,.46,.32,.06],[0,2.95,0,.47,.3,.02]],18,{n:7,open:1})})}else if(!r){let P=o||(w&&n!=="fish"&&i>1.1?null:s),z=[[0,2.72,0,.46*y,.34*y],[0,3.1,.01,.44*y,.32*y],[0,3.5,.03,.5*y,.36*y],[0,3.95,.05,.6*y,.41*y],[0,4.3,.02,.68*y,.4*y],[0,4.55,-.02,.62*y,.33*y],[0,4.72,-.03,.38*y,.26*y],[0,4.92,-.03,.19*y,.19*y]];if(P?A(()=>t.loft(P,z,22,{sq:.9}),o?2:3):E(()=>t.loft(a,z,22,{sq:.9})),!P&&!v&&E(()=>{for(let k of[-1,1]){t.ball(a,.27*y,.2*y,.14*y,k*.26*y,4.12,.33*y);for(let O=0;O<3;O++)t.ball(a,.13*y,.1*y,.07*y,k*.13*y,3.76-O*.23,.34*y)}}),A(()=>{t.loft(P&&!o?s:T(s,"#000",.15),[[0,1.95,.02,.6*y,.5*y,.08],[0,2.4,0,.54*y,.43*y,.05],[0,2.95,0,.47*y,.35*y,.01]],24,{n:9,open:1})}),o&&!v){for(let k=0;k<10;k++){let O=k*.628;t.t=1,t.box(_,.2*y,.85,.05,Math.sin(O)*.5*y,2,Math.cos(O)*.4*y,.1,O)}for(let k of[-1,1])t.t=2,t.ball(o,.27*y,.2*y,.29*y,k*M,4.55,0),t.ball(o,.22*y,.17*y,.13*y,k*.24*y,4.12,.33*y);t.t=null}A(()=>{t.loft(_,[[0,2.88,0,.49*y,.37*y],[0,3.06,0,.49*y,.37*y]],20,{open:1})},1),v||(t.t=2,t.box("#b08a3c",.17,.17,.05,0,2.89,.38*y),t.t=1,t.box(_,.24,.28,.14,.34*y,2.62,.3*y,0,.6),t.t=null)}m&&!u&&A(()=>t.loft(m,[[0,.7,-.5*y,.72*y,.16,.14],[0,2.5,-.42*y,.64*y,.13,.1],[0,4.2,-.34*y,.66*y,.12,.04],[0,4.72,-.16*y,.5*y,.18,.01]],22,{n:9}));let I=(P,z)=>{let k=[P*M,4.46,-.01],O=[P*(M+.17),3.6,z?.1:-.08],C=z?[P*(M+.06),3.38,.92]:[P*(M+.16),2.72,.16],B=C.map((q,j)=>O[j]+(q-O[j])*.86);if(u)t.t=0,t.limb(a,k,O,.07,.06),t.limb(a,O,C,.055,.045),t.ball(a,.085,.085,.085,...O);else{let q=r||o||!w;(q?A:E)(()=>{t.limb(q?s:a,k,O,(r?.22:.2)*y,.155*y,9),r&&t.limb(s,O,B,.17*y,.26*y,9)}),r||E(()=>{t.limb(a,O,O.map((j,G)=>j+(C[G]-j)*.35),.15*y,.155*y,8),t.limb(a,O.map((j,G)=>j+(C[G]-j)*.35),C,.155*y,.09*y,8)}),o&&!v&&(t.t=1,t.limb("#4a3020",O.map((j,G)=>j+(C[G]-j)*.4),B,.165*y,.125*y,8),t.t=null)}return E(()=>{if(v)return t.ball(a,.13*y,.13*y,.13*y,...C);let q=z?[0,0,1]:[0,-1,.15],j=u?.035:.042*y;u||t.ball(a,.095*y,.11*y,.11*y,...C);for(let G=0;G<4;G++){let oe=(G-1.5)*.065*y,ie=z?[C[0]+.03*P,C[1]+oe,C[2]+.06]:[C[0],C[1]-.06,C[2]+oe],ne=[ie[0]+q[0]*.13,ie[1]+q[1]*.13,ie[2]+q[2]*.1],We=z?[ne[0]-P*.12,ne[1],ne[2]-.02]:[ne[0]-P*.05,ne[1]-.11,ne[2]+.02];t.limb(a,ie,ne,j,j),t.limb(w?T(a,"#000",.4):a,ne,We,j,j*(w?.3:.8))}t.limb(a,[C[0]-P*.05,C[1],C[2]],z?[C[0]-P*.13,C[1]+.08,C[2]+.12]:[C[0]-P*.08,C[1]-.12,C[2]+.14],j*1.1,j*.8)}),C},S=I(1,!!c||p),D=I(-1,c==="shield"||c==="book"||p>1),N="#6a4a2a",F="#9aa0a4";if(t.t=null,(c==="spear"||c==="staff")&&(t.t=1,t.cyl(N,.055,.05,7,S[0],.1,S[2]+.08,8),c==="spear"?(t.t=2,t.loft(F,[[S[0],6.9,S[2]+.08,.05,.05],[S[0],7.08,S[2]+.08,.055,.05],[S[0],7.2,S[2]+.08,.16,.035],[S[0],7.4,S[2]+.08,.13,.03],[S[0],7.95,S[2]+.08,.005,.005]],8),t.cyl("#8a6a30",.075,.075,.14,S[0],6.8,S[2]+.08,8)):(t.t=2,t.ring("#c9a040",.24,.045,S[0],7.32,S[2]+.08,0),t.t=7,t.ball("#7ab8d0",.15,.15,.15,S[0],7.32,S[2]+.08))),(c==="sword"||c==="shield")&&(t.push(S[0],S[1],S[2]+.1,0,1,.5),t.t=2,t.loft(F,[[0,.22,0,.085,.022],[0,1.9,0,.07,.02],[0,2.35,0,.035,.015],[0,2.55,0,.004,.004]],8,{sq:1.4}),t.box("#8a6a30",.5,.08,.12,0,.16,0),t.ball("#8a6a30",.075,.075,.075,0,-.26,0),t.t=1,t.cyl("#4a3020",.042,.042,.38,0,-.2,0,8),t.pop()),c==="shield"){if(t.push(D[0]-.1,D[1]+.1,D[2]+.16,-.25,1,0),t.t=1,t.loft("#7a4b2a",[[0,0,-.04,.98,.98],[0,0,.03,1,1],[0,0,.09,.8,.8],[0,0,.16,.4,.4],[0,0,.18,.1,.1]],26,{axis:"z"}),t.t=2,t.ring("#8a6a30",.97,.055,0,0,.03,0,0,24),t.ball(F,.24,.24,.15,0,0,.17),!v)for(let P=0;P<8;P++)t.ball(F,.045,.045,.04,Math.cos(P*.785)*.72,Math.sin(P*.785)*.72,.11);t.pop()}if(c==="club"&&(t.t=1,t.loft(N,[[S[0],S[1]-.35,S[2]+.02,.08,.08],[S[0],S[1]+.2,S[2]+.14,.09,.09],[S[0]+.1,S[1]+1.2,S[2]+.32,.2,.2],[S[0]+.14,S[1]+1.8,S[2]+.42,.29,.27],[S[0]+.16,S[1]+2.12,S[2]+.48,.2,.19],[S[0]+.16,S[1]+2.2,S[2]+.5,.05,.05]],12,{rough:.12}),!v))for(let P=0;P<7;P++){let z=P*2.2;t.cyl("#5a5c60",.05,.004,.22,S[0]+.13+Math.cos(z)*.28,S[1]+1.35+P*.1,S[2]+.38+Math.sin(z)*.28,5,Math.sin(z)*1.5,0,-Math.cos(z)*1.5)}if(c==="axe"&&(t.t=1,t.cyl(N,.06,.055,3.4,S[0],S[1]-1,S[2]+.1,8),t.t=2,t.push(S[0],S[1]+1.95,S[2]+.1),t.loft(F,[[0,0,-.12,.09,.13],[0,0,.1,.08,.14],[0,-.02,.4,.05,.3],[0,-.05,.62,.012,.5]],12,{axis:"z"}),t.pop()),c==="book"){t.t=1,t.push(0,3.38,1.02,0,1,.4),t.box("#7a3b2e",1,.05,.72),t.t=3;for(let P of[-1,1])t.box("#e6dcc0",.46,.07,.64,P*.24,.05,0,0,0,P*.06);t.pop()}if(t.t=f,d){let P=[[0,2.7,-.3,.26],[0,2,-.75,.22],[0,1.1,-1.2,.16],[.1,.45,-1.75,.1],[.25,.2,-2.4,.03]];for(let z=0;z<4;z++)t.limb(a,P[z],P[z+1],P[z][3]*y,P[z+1][3]*y,9)}if(g)for(let P of[-1,1]){let z=[P*.3,4.4,-.35],k=[P*1.5,5.9,-.8],O=[[P*3.3,5.3,-1.2],[P*3.1,3.6,-1.1],[P*2.2,2.5,-.95],[P*1.1,2.3,-.7]],C=T(a,"#000",.3);t.limb(C,z,k,.13,.09),O.forEach(j=>t.limb(C,k,j,.07,.02));let B=T(a,"#1a0808",.5),q=[...O,[P*.3,3,-.4]];for(let j=0;j<4;j++)Ve(t,B,k,q[j],q[j+1]);Ve(t,B,k,q[4],z)}ee(t,n,n==="man"||n==="woman"?4.82:4.85,(i>1.35?1.2:.98)*(h<4.5?1.12:1),a,void 0,b,f),t.t=null,t.pop()}function Ve(t,e,a,s,n){let i=t.tint(e),r=[(s[1]-a[1])*(n[2]-a[2])-(s[2]-a[2])*(n[1]-a[1]),(s[2]-a[2])*(n[0]-a[0])-(s[0]-a[0])*(n[2]-a[2]),(s[0]-a[0])*(n[1]-a[1])-(s[1]-a[1])*(n[0]-a[0])],c=Math.hypot(...r)||1,h=t.m.elements,b=l=>[h[0]*l[0]+h[4]*l[1]+h[8]*l[2]+h[12],h[1]*l[0]+h[5]*l[1]+h[9]*l[2]+h[13],h[2]*l[0]+h[6]*l[1]+h[10]*l[2]+h[14]],p=Math.hypot(h[0],h[1],h[2]),d=l=>[(h[0]*l[0]+h[4]*l[1]+h[8]*l[2])/p,(h[1]*l[0]+h[5]*l[1]+h[9]*l[2])/p,(h[2]*l[0]+h[6]*l[1]+h[10]*l[2])/p];for(let[l,o]of[[[a,s,n],1],[[a,n,s],-1]])for(let g of l)t.p.push(...b(g)),t.n.push(...d(r.map(u=>u/c*o))),t.c.push(i[0],i[1],i[2]),t.a.push(0,0,i[3])}function es(t,{c:e,L:a=3,H:s=2.4,r:n=.6,kind:i="wolf",tail:r=1.4,legw:c=.16,hair:h,belly:b,t:p=8}){let d=s-n*.55,l=a/2,o=c*.98,g=b||T(e,"#e8dcc0",.18);t.t=p,t.loft(e,[[0,d,-l*1.02,n*.3,n*.35],[0,d+.04,-l*.85,n*.78,n*.82],[0,d,-l*.5,n*.9,n*.92],[0,d-n*.02,0,n*.84,n*.84],[0,d-n*.08,l*.4,n*1.02,n*1.08],[0,d+n*.05,l*.75,n*.88,n*.98],[0,d+n*.3,l*1.05,n*.55,n*.62],[0,d+n*.5,l*1.2,n*.3,n*.35]],18,{axis:"z"}),t.loft(g,[[0,d-n*.35,-l*.5,n*.5,n*.52],[0,d-n*.4,l*.1,n*.55,n*.52],[0,d-n*.45,l*.5,n*.55,n*.6]],12,{axis:"z"});for(let u of[-1,1]){let f=l*.62,m=-l*.68,x=u*n*.62;t.limb(e,[x,d-n*.1,f],[x*1.08,s*.5,f-.06],o*1.5,o),t.limb(e,[x*1.08,s*.5,f-.06],[x*1.05,.2,f+.02],o,o*.62),t.limb(e,[x,d,m],[x*1.1,s*.52,m+.22],o*2,o*1.1),t.limb(e,[x*1.1,s*.52,m+.22],[x*1.1,s*.3,m-.22],o*1.1,o*.7),t.limb(e,[x*1.1,s*.3,m-.22],[x*1.08,.18,m-.1],o*.7,o*.62);for(let y of[f+.06,m-.04])if(t.ball(e,o*.95,.13,o*1.35,x*1.06,.12,y+.1),!t.lo)for(let v=-1;v<2;v++)t.t=0,t.limb("#2c2620",[x*1.06+v*o*.5,.1,y+o*1.2],[x*1.06+v*o*.55,.03,y+o*1.7],o*.18,.01),t.t=p}if(i==="wolf"&&!t.lo)for(let u=0;u<9;u++)t.limb(T(e,"#000",.25),[0,d+n*.85,l*(.8-u*.14)],[0,d+n*1.02,l*(.55-u*.14)],.09,.03);if(t.limb(e,[0,d+n*.25,l*.85],[0,d+n*1.05,l*1.25],n*.62,n*.46,10),t.push(0,0,l*1.25),ee(t,i,d+n*.72,n*1.35,e,void 0,h,p),t.pop(),t.t=p,r){let u=[0,d+n*.3,-l*.98],f=[0,d-.1,-l-r*.5],m=[.1,d-.55,-l-r];t.limb(e,u,f,n*.22,n*.24),t.limb(e,f,m,n*.24,.05)}}var vl=(t,e,a)=>{t.push(0,0,e),a(),t.pop()};function di(t,e,a,s=!1){let n=new Vt(s),i=Wt(a+tn(e||t)),r=o=>o[Math.floor(i()*o.length)],c=(e||"").toLowerCase(),h=o=>{for(let[g,u]of[["purple","#5a2a6a"],["orange","#b0561c"],["lavender","#9a86b8"],["black","#25242a"],["white","#e4e0d4"],["albino","#e9e2d8"],["red","#a03a2a"],["green","#4f7a3a"],["blue","#3f5f94"],["brown","#6a4a30"],["grey","#86868a"],["gray","#86868a"],["yellow","#c8a83a"],["gold","#c89a3a"],["violet","#6a4a8a"],["bronze","#8a6a34"],["iron","#5a5c60"],["stone","#8f8a80"],["crystal","#a8c8d8"],["fire","#c8521e"],["clay","#9a6a4a"],["obsidian","#1d1b22"]])if(c.includes(g))return u;return o};/petrif|statue/.test(c)&&(n.mono="#8f8a80",n.monoT=0);let b=ue(c,/priest|cleric|acolyte|cultist|monk|wizard|mage|magic|sorcer|scholar|sage|oracle|alchem|shaman|necro|warlock|druid/)?"robe":ue(c,/guard|soldier|warrior|fighter|legion|captain|leader|chief|knight|merc|thegn|marine|hoplite/)?"war":ue(c,/slave|prisoner|captive|child|servant|worker/)?"poor":"any",p=o=>Jt(n,o),d=ue(c,/captain|leader|chief|king|lord|queen|general/);n.t=4;let l={n:c,R:i,pick:r,seed:a,lead:d,role:b,col:h,head:(o,g,u)=>ee(n,o,0,1,g,void 0,u),bones:o=>Jt(n,{skin:o,cloth:"#3a3028",bone:!0,kind:"skull",h:9,bulk:1.35,hold:r(["club","sword","axe"])})};if(ln[t])return ln[t](n,l),n.geo();if(li[t]&&!(t==="baboon"&&/thoth|priest|scribe/.test(c)))return li[t](n,l),n.geo();switch(t){case"troll":p({skin:h("#5f7a58"),cloth:"#5a4632",kind:"troll",bulk:1.55,h:ue(c,/child|young|whelp/)?5:8.4,hair:"#2c3a2c",hold:b==="robe"?"staff":r(["club",null,"axe"]),robe:b==="robe"});break;case"goblin":p({skin:h("#8a8a4a"),cloth:r(ts),kind:"goblin",h:ue(c,/bugbear|hobgoblin|ogre/)?6.4:3.9,bulk:1.05,armour:b==="war"?"#6e6a58":void 0,hold:r(["spear","sword","club",null])});break;case"robot":{let o=h("#9a8a5c");n.t=2,n.loft(o,[[0,1.5,0,.55,.55],[0,1.8,0,.95,.9],[0,2.9,0,1.12,1.02],[0,3.8,0,1.05,.95],[0,4.1,0,.7,.65]],24),n.loft(o,[[0,4.05,0,.95,.92],[0,4.4,0,1,.98],[0,4.85,0,.72,.7],[0,5.05,0,.2,.2]],24);for(let g of[2.1,3.6])n.ring("#6e5f38",g>3?1.08:1.02,.05,0,g,0);if(n.ring("#4a4a48",.32,.07,0,4.45,.93,0),n.t=6,n.ball("#7fe0ff",.27,.27,.14,0,4.45,.95),n.t=2,!s)for(let g=0;g<16;g++)n.ball("#6e5f38",.05,.05,.05,Math.cos(g*.393)*1.13,2.9,Math.sin(g*.393)*1.03);for(let g of[-1,1]){n.limb("#5e5a50",[g*.5,1.8,0],[g*.85,1,.25],.2,.17),n.limb("#5e5a50",[g*.85,1,.25],[g*.8,.2,0],.17,.15),n.loft("#4a4a48",[[g*.8,0,.08,.36,.5],[g*.8,.2,.05,.28,.38]],16),n.ball("#6e5f38",.3,.3,.3,g*1.12,3.7,0),n.limb("#5e5a50",[g*1.15,3.7,0],[g*1.55,2.8,.1],.17,.15),n.limb("#5e5a50",[g*1.55,2.8,.1],[g*1.45,2.3,.8],.15,.13);for(let u of[-1,1])n.limb("#4a4a48",[g*1.45,2.3+u*.1,.8],[g*1.42,2.3+u*.06,1.2],.07,.03)}break}case"ghost":{let o="#b9d4dc";n.t=7,n.loft(o,[[.25,.7,-.5,.1,.06,.2],[.12,1.4,-.25,.38,.24,.2],[0,2.4,-.05,.55,.38,.12],[0,3.4,0,.5,.34,.05],[0,4.2,0,.72,.38,.02],[0,4.55,0,.5,.3,0],[0,4.8,0,.2,.18,0]],24,{n:7,twist:.2});for(let g of[-1,1]){n.limb(o,[g*.68,4.3,0],[g*.9,3.6,.4],.19,.15),n.limb(o,[g*.9,3.6,.4],[g*.7,3.6,1.2],.15,.06);for(let u=-1;u<2;u++)n.limb(o,[g*.7,3.6,1.2],[g*(.7+u*.09),3.52,1.55],.035,.012)}ee(n,"skull",4.6,1,o);break}case"baboon":p({skin:"#7a6a50",cloth:"#d8ccb0",kind:"baboon",h:5,robe:!0,hair:"#8a7a5a",skinT:8});break;case"demon":p({skin:h("#8a3428"),cloth:"#2a1e1c",kind:"horned",h:7.2,bulk:1.35,wings:i()>.35,tail:!0,hold:r(["sword",null])});break;case"bat":{let o=ue(c,/stirge|bloodsucker/),g=h(o?"#7a3a30":"#3a302c");n.t=8,n.loft(g,[[0,-.05,-.6,.08,.08],[0,0,-.35,.25,.27],[0,.05,.05,.32,.34],[0,.06,.35,.2,.22],[0,.06,.45,.08,.08]],14,{axis:"z"}),vl(n,.38,()=>ee(n,o?"ibis":"rat",-.12,.62,g,void 0,void 0,8)),n.t=4;let u=T(g,"#a66",.25),f=T(g,"#000",.2);for(let m of[-1,1]){let x=[m*.2,.12,.1],y=[m*1.1,.55,.25],v=[[m*2.6,.5,.1],[m*2.3,.25,-.8],[m*1.5,.1,-1],[m*.8,0,-.95]];n.limb(f,x,y,.06,.045),v.forEach(_=>n.limb(f,y,_,.035,.012));let M=[...v,[m*.15,0,-.45]];for(let _=0;_<4;_++)Ve(n,u,y,M[_],M[_+1]);Ve(n,u,y,M[4],x)}break}case"squid":{let o=h("#7a4a52"),g=T(o,"#e8c8b8",.45);n.loft(o,[[0,1.6,-3,.1,.08],[0,1.65,-2.5,.6,.5],[0,1.6,-1.5,1.08,.95],[0,1.5,-.5,1,.92],[0,1.35,.15,.75,.7],[0,1.2,.5,.5,.45]],20,{axis:"z"}),n.t=7;for(let u of[-1,1])n.ball("#e0d8b0",.27,.27,.27,u*.78,1.65,-.05),n.ball("#101010",.1,.16,.1,u*.98,1.67,.08);n.t=4;for(let u=0;u<8;u++){let f=(u-3.5)*.36,m=Math.sin(u*2.1),x=[[Math.sin(f)*.5,1.05,.3],[Math.sin(f)*1.5,.55+u%2*.7,1.1+Math.cos(f)*.6],[Math.sin(f)*2.6,.25+u%3*.6,1.2+Math.cos(f)*1.6],[Math.sin(f+m*.2)*3.4,.2+u%3*.95,1+Math.cos(f)*2.9],[Math.sin(f+m*.35)*3.6,.55+u%3*1.1,.9+Math.cos(f)*3.7]];for(let y=0;y<4;y++)n.limb(o,x[y],x[y+1],.26-y*.06,.2-y*.06,8);if(!s)for(let y=1;y<4;y++)for(let v of[0,.5])n.ball(g,.075,.05,.075,x[y][0]+(x[y+1][0]-x[y][0])*v,x[y][1]+(x[y+1][1]-x[y][1])*v-.17+y*.03,x[y][2]+(x[y+1][2]-x[y][2])*v)}break}case"fish":{let o=h("#7f98a0");n.t=7,n.loft(o,[[0,0,-1.2,.05,.12],[0,0,-.9,.1,.2],[0,.02,-.3,.27,.5],[0,0,.35,.29,.5],[0,-.03,.8,.2,.3],[0,-.05,1.02,.07,.1]],16,{axis:"z"});let g=T(o,"#000",.3);Ve(n,g,[0,0,-1.1],[0,.55,-1.75],[0,.02,-1.45]),Ve(n,g,[0,0,-1.1],[0,.02,-1.45],[0,-.5,-1.7]),Ve(n,g,[0,.45,.3],[0,.95,-.2],[0,.4,-.6]);for(let u of[-1,1])Ve(n,g,[u*.27,-.1,.4],[u*.65,-.35,-.05],[u*.27,-.25,.15]),n.ball("#e8e4d0",.075,.08,.08,u*.2,.12,.68),n.ball("#101010",.04,.045,.045,u*.255,.13,.71);break}case"setbeast":{let o=h("#8a3a20"),g=ue(c,/mother|greater/),u=ue(c,/mother/);es(n,{c:u?"#5a5048":o,L:3.4,H:2.7,r:.6,kind:"sethound",tail:0,legw:.16,t:8});let f=[[0,2.35,-1.7],[0,2.9,-2.35],[0,3.55,-2.6]];n.limb(o,f[0],f[1],.13,.1),n.limb(o,f[1],f[2],.1,.09);for(let m of[-1,1])n.limb(o,f[2],[m*.32,4.05,-2.65],.09,.06),n.limb("#2a1410",[m*.32,4.05,-2.65],[m*.44,4.35,-2.55],.06,.004);if(u)for(let m=0;m<5;m++)for(let x of[-1,1])n.limb("#d8ccaa",[x*.58,2.6,.5-m*.28],[x*.5,1.75,.45-m*.28],.04,.02);break}case"dragon":{let o=h(ue(c,/red/)?"#8a2418":ue(c,/green/)?"#2e5a2a":"#4a5a3a"),g=ue(c,/wyvern/),u=T(o,"#000",.35),f=T(o,"#e8c878",.5);n.t=4,n.loft(o,[[0,2.2,-2.6,.45,.5],[0,2.5,-1.4,1.15,1.2],[0,2.7,0,1.3,1.4],[0,3,1.2,1,1.1],[0,3.4,1.9,.55,.6]],18,{axis:"z"}),n.loft(f,[[0,1.6,-1.6,.6,.45],[0,1.6,0,.85,.55],[0,2.2,1.4,.6,.55]],12,{axis:"z"});let m=[[0,3.3,1.7],[0,4.6,2.5],[0,5.9,2.7],[0,6.6,3.3]];for(let y=0;y<3;y++)n.limb(o,m[y],m[y+1],.62-y*.13,.5-y*.1,12);n.push(0,0,3.2),ee(n,"dragon",6,2,o),n.pop(),n.t=4;let x=[[0,2.2,-2.4],[.2,1.4,-4],[1.1,.6,-5.4],[2.4,.35,-5.8],[3.4,.35,-5]];for(let y=0;y<4;y++)n.limb(o,x[y],x[y+1],.55-y*.12,.43-y*.12,10);g&&n.limb("#2a1c14",x[4],[3.7,1.1,-4.3],.14,.004);for(let y of[-1,1]){n.limb(o,[y*.8,2.3,-1.6],[y*1.6,1.6,-.9],.6,.35),n.limb(o,[y*1.6,1.6,-.9],[y*1.45,.25,-1.7],.3,.2),g||(n.limb(o,[y*.85,2.5,1],[y*1.45,1.4,1.1],.42,.25),n.limb(o,[y*1.45,1.4,1.1],[y*1.35,.2,1.8],.24,.17));for(let[E,A]of g?[[1.45,-1.7]]:[[1.45,-1.7],[1.35,1.8]])for(let I=-1;I<2;I++)n.limb("#d8ccaa",[y*E,.2,A+.1],[y*(E+I*.28),.03,A+.62],.12,.006);let v=[y*.7,3.6,.6],M=[y*2.6,6,-.3],_=[[y*6.2,5.6,-1.2],[y*5.6,3.4,-2.2],[y*4,2.4,-2.6],[y*2.2,2.3,-2.4]];n.limb(u,v,M,.24,.16),_.forEach(E=>n.limb(u,M,E,.12,.025));let w=[..._,[y*.8,2.9,-1.6]];for(let E=0;E<4;E++)Pe(n,T(o,"#c86a30",.3),M,w[E],w[E+1]);Pe(n,T(o,"#c86a30",.3),M,w[4],v)}for(let y=0;y<(s?4:9);y++)n.cyl(u,.16,.005,.65,0,3.75-Math.abs(y-2)*.14,1.1-y*.48,5,-.5);break}case"salamander":{let o=h(ue(c,/warning/)?"#1e2a5a":ue(c,/fire/)?"#b0441c":ue(c,/acid/)?"#4a6a22":ue(c,/phase/)?"#5a4a7a":"#3a3a44"),g=ue(c,/warning/)?"#b8d838":"#e8a020",u=ue(c,/riding/);n.t=7,n.loft(o,[[0,.3,-3.6,.03,.03],[.4,.4,-2.8,.15,.14],[.25,.6,-1.9,.3,.28],[0,.85,-1.1,.55,.42],[0,.92,-.1,.7,.5],[0,.9,.9,.58,.42],[0,.95,1.6,.38,.3],[0,1,2.05,.55,.28],[0,.98,2.55,.42,.2],[0,.96,2.85,.12,.08]],18,{axis:"z"});for(let f of[-1,1]){for(let m of[-.95,.95]){let x=m>0?1:-1;n.limb(o,[f*.45,.8,m],[f*1.15,.8,m-x*.15],.2,.14),n.limb(o,[f*1.15,.8,m-x*.15],[f*1.3,.12,m+.12],.14,.08);for(let y=-1;y<2;y++){let v=[f*(1.3+y*.2),.04,m+.5-Math.abs(y)*.1];n.limb(o,[f*1.3,.12,m+.12],v,.06,.03),n.ball(o,.07,.05,.07,...v)}}n.t=6,n.ball("#ffcf30",.11,.11,.11,f*.42,1.18,2.2),n.t=7,n.ball("#100804",.03,.09,.05,f*.5,1.19,2.26)}for(let f=0;f<(s?8:26);f++){let m=f*2.4;n.ball(g,.11,.05,.15,Math.sin(m)*.42,1.38-Math.abs(Math.sin(m))*.17,-1.2+f*.1)}u&&(n.t=1,n.box("#5a3420",1,.22,.9,0,1.36,0),n.box("#3a2414",.7,.35,.18,0,1.55,-.4),n.ring("#3a2414",.68,.05,0,.95,.1,0));break}case"dragonfly":{let o=h("#9a7a3a"),g=ue(c,/poison/);n.t=2,n.loft(o,[[0,0,-2.4,.05,.05],[0,0,-1.4,.13,.13],[0,.02,-.3,.2,.2],[0,.05,.2,.36,.34],[0,.06,.7,.28,.28],[0,.08,.85,.1,.1]],12,{axis:"z"});for(let u=0;u<5;u++)n.ring("#6e5f38",.17-u*.018,.035,0,0,-.5-u*.38,0,0,12);n.ball(o,.3,.28,.26,0,.1,1.05),n.t=6;for(let u of[-1,1])n.ball(g?"#60ff50":"#7fe0ff",.18,.2,.18,u*.22,.18,1.14);n.t=7;for(let u of[-1,1])for(let[f,m]of[[.45,.5],[-.05,-.5]]){let x=[u*.25,.3,f],y=[u*2.1,.75,f+m*.7],v=[u*2.2,.7,f+m*.7-.45];Pe(n,"#c8d8d8",x,y,v),Pe(n,"#c8d8d8",x,v,[u*.25,.3,f-.22]),n.t=2,n.limb("#6e5f38",x,y,.03,.012),n.t=7}n.t=2;for(let u of[-1,1])for(let f=0;f<3;f++)n.limb("#5e5a50",[u*.2,-.15,.6-f*.25],[u*.55,-.45,.75-f*.3],.035,.025),n.limb("#5e5a50",[u*.55,-.45,.75-f*.3],[u*.5,-.85,.7-f*.35],.025,.008);g&&n.limb("#3a3a38",[0,0,-2.35],[0,-.25,-2.85],.05,.004);break}case"spiderbot":{let o=h("#9a8a5c"),g=ue(c,/battle/),u=g?"#55575e":"#6e5f38";n.t=2,n.loft(o,[[0,1.3,0,.6,.6],[0,1.6,0,1.5,1.5],[0,2.3,0,1.6,1.6],[0,2.8,0,1,1],[0,2.95,0,.3,.3]],24),n.ring(u,1.6,.08,0,1.9,0),g&&(n.cyl("#55575e",.6,.55,.6,0,2.9,0,16),n.ring("#c9a040",.6,.05,0,3.35,0)),n.t=6,n.ball("#7fe0ff",.3,.3,.14,0,g?3.2:2.15,g?.58:1.55),n.t=2;for(let f=0;f<8;f++){let m=(f+.5)*hi/4,x=Math.sin(m),y=Math.cos(m),v=g&&y>.2,M=[x*1.3,1.8,y*1.3],_=v?[x*2.4,2.8,y*2.4]:[x*2.5,2.9,y*2.5],w=v?[x*2.6,2.1,y*3.2]:[x*3.3,.08,y*3.3];n.limb(u,M,_,.2,.15),n.limb(u,_,w,.14,v?.12:.05),n.ball(o,.22,.22,.22,..._),v&&n.limb("#b8bcc2",w,[w[0]+x*.2,w[1]-.4,w[2]+.9],.12,.004)}break}case"vorantes":{let o=h("#6a4a2e"),g=ue(c,/greater/)?1.4:1;n.push(0,0,0,0,g),n.t=4,n.loft(o,[[0,.55,0,.3,.3],[0,.75,0,.72,.66],[0,1.45,0,.85,.75],[0,2.15,0,.65,.6],[0,2.45,0,.15,.15]],18,{rough:.04}),n.ball("#1a0604",.62,.38,.2,0,1.15,.66),Ue(n,1.42,.86,.98,.24,8),Ue(n,.88,.86,.86,.22,7,1),Ue(n,1.3,.7,.6,.12,6),n.t=7,n.ball("#e8d8b0",.28,.24,.14,0,1.92,.63),n.t=6,n.ball("#ff4018",.12,.14,.06,0,1.92,.77),n.t=4;for(let u of[-1,1]){n.limb(o,[u*.75,1.4,0],[u*1.35,1,.25],.14,.09),n.limb(o,[u*1.35,1,.25],[u*1.3,.65,.7],.09,.06);for(let f=-1;f<2;f++)n.limb("#2a1a10",[u*1.3,.65,.7],[u*(1.3+f*.12),.45,.9],.045,.004);n.limb(o,[u*.35,.65,0],[u*.55,.3,.3],.18,.12),n.limb(o,[u*.55,.3,.3],[u*.5,.08,.1],.12,.09),n.ball(o,.16,.08,.24,u*.5,.07,.25)}n.pop();break}case"keqemander":{let o=h("#5a6a44"),g=T(o,"#d8c890",.45);Jt(n,{skin:o,cloth:o,kind:"bald",bulk:1.5,h:7,legs:o}),n.t=4,n.push(0,0,0,0,1.2),n.ball(o,.62,.42,.55,0,4.35,.12,2),n.ball(g,.55,.2,.42,0,4.12,.3);for(let u of[-1,1])n.t=6,n.ball("#c060ff",.14,.12,.08,u*.28,4.55,.55),n.t=4;n.limb("#3a100c",[-.45,4.22,.5],[.45,4.22,.5],.05,.05),Ue(n,4.2,.58,.7,.16,8);for(let u=0;u<22;u++){let f=u*2.4;n.ball(T(o,"#000",.2),.1,.09,.08,Math.sin(f)*.6,2.4+u%8*.19,.28+Math.cos(f)*.25)}n.pop();break}case"c_lion":{let o=h("#8a857c");n.mono=o,n.monoT=0,es(n,{c:o,L:5,H:4,r:1,kind:"lion",tail:2.2,legw:.3,hair:T(o,"#000",.2),t:0}),n.mono=null,n.t=6;for(let g of[-1,1])n.ball("#ffb020",.1,.09,.08,g*.22,5,4.15);break}case"selenite":{let o=h("#dce8e4"),g=ue(c,/large/)?1.4:1;n.push(0,0,0,0,g),n.t=7,n.cyl(o,1.05,1.05,4.4,0,1.5,0,8),n.cyl(T(o,"#fff",.4),1.05,.25,1.2,0,5.9,0,8),n.cyl(T(o,"#789",.2),.5,1.05,.7,0,.8,0,8);for(let u=0;u<6;u++){let f=u*hi/3+.3,m=u%2,x=m?4.2:2,y=[Math.sin(f)*1.9,m?4.6:1.8,Math.cos(f)*1.9],v=m?[Math.sin(f)*2.5,3.2,Math.cos(f)*2.5+.4]:[Math.sin(f)*2.1,.08,Math.cos(f)*2.1];n.limb(o,[Math.sin(f)*.9,x,Math.cos(f)*.9],y,.46,.34,6),n.limb(T(o,"#aab",.2),y,v,.34,.18,6)}n.pop();break}case"elemental":{let o=ue(c,/fire/),g=ue(c,/water/),u=o?"#ff7018":g?"#3a8ac0":"#8a7a68",f=o?"#ffd040":g?"#a8e0f0":"#a89a88";n.t=o?6:g?7:0,n.loft(u,[[0,.05,0,1.6,1.6,.2],[0,1.2,.1,.8,.8,.16],[.15,2.8,0,.6,.55,.12],[0,4.6,.1,1.3,.8,.1],[0,5.8,0,.7,.55,.1],[0,6.2,0,.3,.3]],22,{n:7,twist:.5}),n.ball(u,.6,.7,.6,0,6.8,.1,2);for(let m of[-1,1])n.limb(u,[m*1.1,5,0],[m*2.2,4,.4],.42,.3),n.limb(u,[m*2.2,4,.4],[m*2.1,2.9,1.3],.3,.5),n.t=6,n.ball(f,.12,.09,.08,m*.22,6.9,.66),n.t=o?6:g?7:0;for(let m=0;m<(s?5:14);m++){let x=m*2.4,y=1+m%7*.85;n.limb(f,[Math.sin(x)*.7,y,Math.cos(x)*.7],[Math.sin(x+.6)*1.3,y+1.1,Math.cos(x+.6)*1.3],.2,.004)}break}case"plant":{let o=h("#5a7a3a");if(ue(c,/fung|mushroom|shriek|mold|myc/)){n.loft("#c8bca0",[[0,0,0,.7,.7,.06],[0,.4,0,.48,.48,.03],[.05,1.6,0,.38,.38],[0,2.7,0,.34,.34]],16);let g=h("#8a4a6a");if(n.loft("#d8ccb0",[[0,2.5,0,.4,.4,0],[0,2.42,0,1.45,1.4,.015]],30,{n:30,open:1}),n.loft(g,[[0,2.42,0,1.5,1.45],[0,2.62,0,1.6,1.55],[0,3.05,0,1.25,1.2],[0,3.38,0,.6,.58],[0,3.46,0,.06,.06]],24,{rough:.05}),!s)for(let u=0;u<9;u++)n.ball(T(g,"#fff",.55),.15,.07,.15,Math.cos(u*2.4)*(.3+u*.11),3.36-u*u*.012,Math.sin(u*2.4)*(.3+u*.11))}else{n.t=5;for(let g=0;g<11;g++){let u=g*.7,f=1+g%3*.5,m=1.5+g%4*.7,x=[Math.cos(u)*f*.55,m*.7,Math.sin(u)*f*.55],y=[Math.cos(u)*f,m,Math.sin(u)*f];n.limb(o,[0,.1,0],x,.16,.11),n.limb(o,x,y,.11,.05);for(let v=0;v<2;v++)n.leaf(T(o,"#fff",.12),1,y[0],y[1]+.1,y[2],1.5,1.5,u+v*1.57,.5,g,0,1,0)}n.t=4,n.ball("#8a2a3a",.5,.42,.5,0,1.2,0),Ue(n,1.4,.4,.5,.22,5,1)}break}case"eye":{let o=h("#8a5a4a");if(n.ball(o,1.7,1.62,1.62,0,0,0,2),!s)for(let g=0;g<16;g++){let u=g*2.4,f=1-g/8,m=Math.sqrt(1-f*f);Math.sin(u)*m>.5||n.ball(T(o,"#000",.2),.22,.22,.22,Math.cos(u)*m*1.6,f*1.5,Math.sin(u)*m*1.5)}n.t=7,n.ball("#e8e0cc",.78,.78,.5,0,.25,1.28,2),n.ball("#2a5a3a",.4,.4,.2,0,.25,1.66),n.ball("#080808",.18,.24,.12,0,.25,1.82),n.t=4;for(let g of[1,-1])n.loft(o,[[-.8,.25+g*.15,1.3,.07,.1],[-.4,.25+g*.68,1.5,.1,.13],[0,.25+g*.84,1.55,.11,.14],[.4,.25+g*.68,1.5,.1,.13],[.8,.25+g*.15,1.3,.07,.1]],8);n.ball("#2a1410",.8,.24,.3,0,-.88,1.22),Ue(n,-.82,1.5,1.2,.26,9),Ue(n,-1.12,1.46,1,.22,7,1);for(let g=0;g<9;g++){let u=g*.698,f=Math.cos(u),m=Math.sin(u)*.8-.1;n.limb(o,[f*.7,1.35,m*.7],[f*1.1,2,m*1.1],.13,.09),n.limb(o,[f*1.1,2,m*1.1],[f*1.35,2.45,m*1.35+.1],.09,.08),n.t=7,n.ball("#e8e0cc",.19,.19,.19,f*1.38,2.58,m*1.38+.12),n.ball("#101010",.09,.09,.06,f*1.38,2.6,m*1.38+.28),n.t=4}break}default:ln.human(n,l)}return n.geo()}var Ml={red:"#a03426",white:"#ece4d2",blue:"#31609a",gold:"#d3a43a",golden:"#d3a43a",purple:"#6a3f86",orange:"#c56d28",yellow:"#d6b23c",black:"#2a252c",green:"#4d7a3e",brown:"#6a4a2e"};function Kt(t){let e=1,a=1,s=null;t=t.replace(/@([\d.]+)/,(h,b)=>(s=+b,"")).replace(/\^([\d.]*\d)/,(h,b)=>(a=+b,"")).replace(/\*(\d+)/,(h,b)=>(e=+b,""));let n=t[0]==="#",[i,...r]=(n?t.slice(1):t).split("."),c=new Set(r);return{creature:n,head:i,tags:c,has:(...h)=>h.some(b=>c.has(b)),n:e,scale:a,at:s,colour:r.map(h=>Ml[h]).find(Boolean)}}var as=t=>["kilt","robe","gown","toga","armor","uniform","nude","rags","cloak","wrap","straps","apron","bust"].find(e=>t.tags.has(e))||"kilt";function ns(t){let e=p=>t.tags.has(p),a={hip:2.8,lean:0,seat:null,lie:!1};a.a={knee:[0,1.5,.34],foot:[-.12,.18,.36]},a.b={knee:[.22,1.52,.34],foot:[.42,.18,.36]},(e("walk")||e("dance")||e("stab")||e("trample"))&&(a.a={knee:[-.3,1.5,.34],foot:[-.8,.22,.36]},a.b={knee:[.6,1.55,.34],foot:[.85,.18,.36]}),e("dance")&&(a.b={knee:[.8,2.5,.5],foot:[.6,1.35,.45]}),e("trample")&&(a.b={knee:[1,2.2,.36],foot:[1.15,.85,.36]}),e("crouch")&&(a.hip=1.75,a.lean=.25,a.a={knee:[.9,1.5,.55],foot:[.15,.18,.55]},a.b={knee:[1,1.5,.55],foot:[.35,.18,.55]}),(e("kneel")||e("bow"))&&(a.hip=1.7,a.a={knee:[.05,.25,.36],foot:[-1.3,.2,.36]},a.b={knee:[1.15,1.6,.36],foot:[1.1,.18,.36]},e("bow")&&(a.lean=.9)),(e("throne")||e("sit"))&&(a.hip=1.95,a.seat="chair",a.a={knee:[1.35,1.95,.36],foot:[1.4,.18,.38]},a.b={knee:[1.35,1.95,.36],foot:[1.4,.18,.38]}),e("sit")&&e("book")&&(a.hip=.55,a.seat="cross",a.a={knee:[.75,.4,1.25],foot:[1.05,.22,-.25]},a.b={knee:[.75,.4,1.25],foot:[.85,.22,-.35]}),e("brood")&&(a.lean=.55);let s=a.hip+1.72,n=(p,d)=>({elbow:[p[0]+a.lean,s+p[1]-(a.lean>.7?.25:0),p[2]],hand:[d[0]+a.lean,s+d[1]-(a.lean>.7?.4:0),d[2]]}),i=n([0,-.95,.9],[.06,-1.85,.92]),r=n([.2,-.95,.86],[1.1,-1.5,.45]),c=n([.85,-.2,.74],[1.75,-.15,.66]),h=n([.15,.5,1.15],[.25,1.55,1]),b=n([.5,-.85,.76],[1.4,-.65,.34]);return a.A=a.seat?r:i,a.B=a.seat?r:i,(e("offer")||e("carry"))&&(a.A=a.B=b),(e("point")||e("wand"))&&(a.A=c),e("arms")&&(a.A=a.B=i),(e("raise")||e("applaud")&&!1)&&(a.A=a.B=h),e("sing")&&(a.A=a.B=n([.45,-.55,1.1],[1.1,.15,1.2])),e("book")&&!e("write")&&(a.seat?a.A=a.B=n([.4,-1.15,.82],[1.05,-1.35,.34]):a.B=n([.35,-.85,.84],[1.05,-.55,.3])),e("write")&&(a.B=n([.35,-1,.84],[1.05,-1.05,.28]),a.A=n([.55,-.8,.84],[1.15,-.55,.12])),t.has("spear","staff","was","glaive","trident")&&!e("stab")&&(a.A=n([.35,-.8,.98],[.75,-.55,1])),e("hammer")&&t.tags.size&&!e("raise")&&!e("point")&&!e("dance")&&!e("throne")&&(a.A=n([.25,-.9,.95],[.85,-.8,.75])),t.has("sword","axe","club","hammer","pick","whip","torch","dagger","mace","lantern")&&e("raise")&&(a.A=n([.3,.55,.95],[.55,1.45,.7]),a.B=i),e("stab")&&(a.A=n([.1,.45,.95],[.75,.95,.55]),a.B=n([.7,-.5,.7],[1.4,-.5,.4])),e("ankh")&&!e("raise")&&!e("offer")&&!a.seat&&(a.B=n([.1,-.95,.95],[.35,-1.7,1])),e("shield")&&(a.B=n([.45,-.85,.9],[.9,-.7,.55])),e("cross")&&(a.A=a.B=n([.25,-.9,.82],[.55,-.45,-.3])),e("applaud")&&(a.A=a.B=n([.45,-.7,.85],[.95,-.35,.07])),e("flail")&&e("wrap")&&(a.A=n([.25,-.95,.8],[.55,-.4,-.25]),a.B=a.A),e("stop")&&(a.A=n([.65,-.55,.8],[1.05,.25,.75])),e("blow")&&(a.A=n([.5,-.7,.8],[1.1,-.35,.4])),e("brood")&&(a.A=a.B=n([.45,-1.35,.42],[.35,-.05,.12])),e("knees")&&(a.A=a.B=n([.3,-.95,.7],[1.15,-1.55,.42])),a.lie=e("fall")||e("dead")||e("fallen"),a.S=s,a}var ge=Math.PI,we="#d2a53a",yt="#e8dfc4",is={limestone:"#c4b595",granite:"#85817e",basalt:"#47464c",onyx:"#2b2730",marble:"#dad6cc",sandstone:"#bc9a66",bronze:"#8d6a36",brass:"#b08a3c",copper:"#a5623a",gold:"#d2a53a",silver:"#bfc3c8",ivory:"#e4dabc",soapstone:"#77807a",obsidian:"#25222c",ironwood:"#3c2c24",iron:"#5a5c62",painted:"#c9b890",setgold:"#857871",setpaint:"#c9b890",paintedark:"#c9b890",goldmarble:"#dcd4be",marbleebony:"#d6d2c8",marblegold:"#dcd6c4",varuda:"#8a5c38",blackyellow:"#26242a",porphyry:"#7d3b3f",redgranite:"#96635a"},_l=new Set(["bronze","brass","copper","gold","silver","iron"]);function fi(t,e,a,s="limestone"){let n=Kt(e),i=Wt(tn(e)%9999),r=is[s]||is.limestone,c=T(r,"#000",.2),h=_l.has(s)?2:s==="obsidian"?7:s==="ironwood"?1:0,b=as(n),p=b==="bust",d=p?0:1,l=p?Math.min(3.6,Math.max(2.4,5-a)):Math.min(2.2,Math.max(.6,a*.11)),o=Math.max(2,Math.min(a*.44,11));t.t=h;let g=["#labourpillar","#feet","#torso","#gisant","#stump","#face"].includes("#"+n.head)&&n.creature;if(!g){let m=p?Math.max(1.6,a*.55):n.creature&&/kauket|maw|slug|salamander|croc|serpent|dragon|wormidol/.test(n.head)?o*1.3:o;if(t.box(c,m*1.12,l*.22,m*1.12),t.box(r,m*.96,l*.56,m*.96,0,l*.2),t.box(c,m*1.06,l*.24,m*1.06,0,l*.76),a>12)for(let x of[1,-1])for(let y=-2;y<=2;y++)t.box(y%2?we:T(r,"#000",.35),m*.09,l*.3,.06,y*m*.16,l*.34,x*m*.485)}let u=s==="painted"||s==="setpaint"||s==="paintedark";u||(t.mono=r,t.monoT=h),t.push(0,g?0:l,0);let f=a-(g?0:l);return n.creature?El(t,n,f,{c:r,dk:c,finish:h,mt:s,R:i,painted:u}):Yt(t,n,f,{c:r,dk:c,finish:h,mt:s,R:i,painted:u,g:b}),t.pop(),t.mono=null,d}var $=(t,e,a=2)=>{let s=t.mono,n=t.t;t.mono=null,t.t=a,e(),t.mono=s,t.t=n},wl={pschent:1.75,nemes:1.15,disc:1.8,feather:2.1,hat:1.55,crown:1.2,ishat:1.45,horns:1.7,helm:1.2,crest:1.45,anktop:1.7};function Yt(t,e,a,s){let n=ns(e),{c:i,painted:r,g:c}=s,h=C=>e.tags.has(C),b=h("fat")?1.35:["troll"].includes(e.head)?1.4:e.head==="dwarf"?1.25:["woman"].includes(e.head)?.88:1,p=r?s.mt==="setpaint"?"#8a5530":s.mt==="paintedark"?"#2a2428":e.head==="woman"?"#d29a70":e.head==="heqeti"||e.head==="troll"?"#6a7c50":"#a9693f":i,d=r?s.mt==="setpaint"?"#d8b030":e.colour||{robe:"#e8dfc8",gown:"#d9d2c0",toga:"#ece6d8",armor:"#a8813c",kilt:"#e6dcc0",cloak:"#3f5a44"}[c]||"#8a7a58":T(i,"#fff",.07),l=r?"#9c3b26":T(i,"#000",.14),o=r?h("redhair")?"#9a3a1a":"#241a14":T(i,"#000",.22),g=/^(man|woman|king|knight|dwarf|hood|boarhead)$/.test(e.head)||!e.head,u=Math.max(0,...[...e.tags].map(C=>wl[C]||0)),f=e.has("spear","staff","glaive","trident","was","canopy"),m=n.S+.28+(c==="bust"?0:.97),x=c==="bust"?2.2:n.lie?6:Math.max(m+u*.75,h("raise")?n.S+1.8:0,f?7.2:0,n.seat?4.6:6),y=a/x;if(c==="bust"){t.push(0,0,0,0,y*1.15),t.loft(d,[[0,0,0,.6,.4],[0,.25,0,.74,.42],[0,.6,-.02,.7,.36],[0,.82,-.02,.34,.26],[0,1.1,0,.17,.17]],20),t.push(0,1.05,0,0,1.15),hn(t,e,1,p,o,s),t.pop(),t.pop();return}n.lie?t.push(0,.45*y,-2.8*y,0,y,ge/2*.98):t.push(0,0,-(n.seat==="chair"?.35:0)*y,0,y),h("kneel")&&h("offer");let v=n.hip,M=n.S,_=n.lean,w=C=>_*Math.max(0,Math.min(1,(C-v)/1.72));if(n.seat==="chair"){$(t,()=>{},0);let C=h("throne");if(t.box(s.dk,2.6,v-.3,1.9,0,0,-.25),t.box(i,2.8,.25,2.1,0,v-.45,-.2),t.box(i,2.6,C?3.8:1.3,.4,0,v-.2,-1.1),C){for(let B of[-1.25,1.25])t.box(i,.34,1,1.9,B,v-.2,-.15),t.ball(i,.25,.25,.25,B,v+.9,.75),t.cyl(i,.2,.06,1,B,v+3.55,-1.1,8);$(t,()=>{t.ring(we,.55,.07,0,v+4.1,-1.1,0,0,24)})}}n.seat==="cross"&&t.box(s.dk,3.4,.22,2.6,0,-.05,.2);let E=(C,B)=>[C*B[2]*(b>1.2?1.15:1),B[1],B[0]],A=c==="robe"||c==="gown"||c==="toga"||c==="cloak",I=/^(troll|heqeti|croc|lizard|demon|horned|varuda|kaliyani)$/.test(e.head);if(c!=="wrap")for(let[C,B]of[[-1,n.a],[1,n.b]]){let q=[C*.27*b,v,0],j=E(C,B.knee),G=E(C,B.foot),ie=c==="uniform"||c==="armor"&&!1?d:p;if(t.limb(ie,q,j,.28*b,.175*b,12),t.ball(ie,.18*b,.18*b,.19*b,...j),t.limb(ie,j,G,.19*b,.11*b,12),t.ball(ie,.17*b,.26,.18*b,(j[0]*2+G[0])/3,(j[1]*2+G[1])/3,(j[2]*2+G[2])/3-.06),t.loft(p,[[G[0],G[1]-.08,G[2]-.2,.11*b,.1],[G[0],G[1]-.06,G[2]+.08,.15*b,.12],[G[0],G[1]-.1,G[2]+.38,.17*b,.08],[G[0],G[1]-.12,G[2]+.56,.05,.03]],10,{axis:"z"}),I)for(let ne=-1;ne<2;ne++)t.limb(s.dk,[G[0]+ne*.1,.08,G[2]+.45],[G[0]+ne*.15,.02,G[2]+.72],.045,.01);c==="armor"&&t.limb(l,[j[0],j[1]-.15,j[2]+.03],[G[0],G[1]+.15,G[2]+.03],.2*b,.13*b,10)}let S=b,D=[[v-.1,.44*S,.32*S],[v+.35,.42*S,.3*S],[v+.75,.48*S,.34*S],[v+1.2,.6*S,.4*S],[v+1.55,.68*S,.38*S],[M+.03,.6*S,.3*S],[M+.18,.3*S,.24*S],[M+.34,.19,.19]].map(([C,B,q])=>[0,C,w(C),B,q]),N=c==="kilt"||c==="straps"||c==="nude"||c==="rags"||c==="apron",F=N?p:d;t.loft(F,D,26,{sq:.9});let L=(C,B)=>w(C)+B;if(N)if(e.head==="woman"||e.head==="kaliyani")for(let C of[-1,1])t.ball(p,.19,.18,.16,C*.24,M-.58,L(M-.58,.3));else for(let C of[-1,1])t.ball(p,.27*S,.15*S,.05*S,C*.25*S,M-.4,L(M-.4,.3*S));let P=(C,B)=>{let q=E(C,B.knee),j=[C*.27*b,v,0];return[j,q.map((G,oe)=>j[oe]+(G-j[oe])*.82)]},z=!n.seat&&!h("kneel")&&!h("bow")&&!h("crouch"),k=(C,B,q)=>t.loft(d,[[0,C,.06,B*S,B*.72*S,q],[0,(C+v)/2,.02,(B*.5+.3)*S,(B*.3+.25)*S,q*.7],[0,v+.2,0,.47*S,.35*S,.01]],28,{n:9,open:1});if(c==="kilt"||c==="rags"||c==="straps"||c==="armor"||c==="apron"){if(z)k(c==="rags"?v-.8:v-1.05,.68,c==="rags"?.14:.07);else for(let[C,B]of[[-1,n.a],[1,n.b]]){let[q,j]=P(C,B);t.limb(d,q,j,.36*S,.25*S,12)}if(t.loft(l,[[0,v-.05,0,.49*S,.37*S],[0,v+.2,w(v+.2),.48*S,.36*S]],24,{open:1}),c==="kilt"&&(t.box(l,.34*S,1,.08,0,v-1,.5*S,z?-.08:-1.2),$(t,()=>t.box(we,.2,.2,.06,0,v-.03,.39*S))),c==="armor"){for(let C=0;C<13;C++){let B=C*ge*2/13;t.box(C%2?d:l,.2*S,.8,.05,Math.sin(B)*.6*S,v-.75,Math.cos(B)*.48*S,-.14,B)}for(let C of[-1,1])t.ball(l,.3*S,.2*S,.31*S,C*.7*S,M+.03,_),t.ball(d,.25*S,.18*S,.12*S,C*.25*S,M-.45,L(M-.45,.34*S));$(t,()=>t.ring(we,.15,.04,0,M-.5,L(M-.5,.46*S),0,0,16))}if(c==="straps")for(let C of[-1,1])t.limb(s.dk,[C*.55*S,M,L(M,.2)],[-C*.4*S,v+.15,.36*S],.07,.07);c==="apron"&&t.box(l,.85*S,2.3,.09,0,v-1.4,.5*S)}if(A){let C=c==="gown",B=C?.52:c==="toga"?.78:.86;if(z)t.loft(d,[[0,.12,.08,B*S,B*.8*S,C?.03:.09],[0,1,.04,(C?.42:.66)*S,(C?.34:.52)*S,C?.025:.07],[0,v-.6,.02,(C?.5:.55)*S,(C?.38:.42)*S,.03],[0,v+.25,0,.48*S,.36*S,.005]],32,{n:10,open:1});else for(let[q,j]of[[-1,n.a],[1,n.b]]){let[G,oe]=P(q,j),ie=E(q,j.knee),ne=E(q,j.foot);t.limb(d,G,oe,.4*S,.3*S,14),n.seat!=="cross"?(t.limb(d,oe,[ie[0],ie[1],ie[2]],.3*S,.28*S,12),ie[1]>.8&&t.limb(d,ie,[ne[0],ne[1]+.1,ne[2]],.3*S,.27*S,12)):t.limb(d,ie,[q*.2,.3,ne[2]],.28*S,.2*S,10)}!z&&n.seat==="chair"&&t.box(d,1.25*S,v-.2,.22,0,.15,1.45),$(t,()=>t.loft(r?we:T(i,"#fff",.12),[[0,v+.08,w(v+.08),.51*S,.39*S],[0,v+.26,w(v+.26),.5*S,.38*S]],22,{open:1}),r?2:s.finish),c==="toga"&&(t.limb(l,[.55*S,M+.02,L(M,.22)],[-.4*S,v+.3,.4*S],.14,.2,10),t.limb(l,[.55*S,M+.02,_-.2],[.6*S,v-1.2,-.3],.16,.24,10)),c==="robe"&&(t.box(l,.26,v+.9*z,.05,0,z?.2:v,L(v,.52*S),z?-.08:0),$(t,()=>t.ring(r?we:i,.34,.05,0,M-.25,L(M-.25,.2),1.1,0,24),r?2:s.finish))}if(c==="uniform"&&(t.loft(l,[[0,v,0,.49*S,.37*S],[0,v+.22,0,.48*S,.36*S]],20,{open:1}),t.ring(l,.24,.06,0,M+.3,_,ge/2,0,20)),c==="wrap"){let C=n.seat?null:1;if(C)t.loft(d,[[0,.2,.1,.3,.36],[0,.5,0,.34,.3],[0,1.5,0,.42,.33],[0,v,0,.5,.37]],24);else for(let[B,q]of[[-1,n.a],[1,n.b]]){let[j,G]=P(B,q);t.limb(d,j,G,.38,.3,14),t.limb(d,E(B,q.knee),E(B,q.foot),.3,.2,12)}for(let B=.7;B<M;B+=.42)(C||B>v)&&t.ring(l,B>v?.5:.24+B*.09,.03,0,B,0,ge/2+.12*Math.sin(B*3),0,22)}if(c==="nude"&&h("writhe")&&t.ring(s.dk,.7,.14,0,v,0,1.3,.4,20),(N||c==="gown")&&$(t,()=>{for(let C=0;C<2;C++)t.ring(r?[we,"#2a6a86"][C]:T(i,"#000",.15*C),.42+C*.13,.06,0,M+.12-C*.12,L(M,.02),ge/2-.5,0,26)},r?2:s.finish),(c==="cloak"||h("cloak"))&&t.loft(r?e.colour||"#3f6a44":l,[[0,.25,-.55,.9,.16,.16],[0,v-.4,-.45,.72,.13,.1],[0,M-.2,-.34,.74,.13,.04],[0,M+.15,-.12,.5,.2,.01]],22,{n:9}),h("patch")||h("cloak")&&c!=="cloak")for(let C=0;C<3;C++)t.box(s.dk,.22,.22,.05,-.3+C*.3,v-.4+C*.5,.5);let O=[];for(let[C,B]of[[-1,n.A],[1,n.B]]){let q=[C*.72*S,M-.03,_],j=E(C,B.elbow),G=E(C,B.hand),ie=c==="robe"||c==="uniform"||c==="cloak"||c==="wrap"?d:p;t.ball(ie,.2*S,.19*S,.2*S,...q),t.limb(ie,q,j,.2*S,.145*S,12),t.ball(ie,.15*S,.15*S,.15*S,...j),t.limb(ie,j,G,.15*S,.085*S,12),c==="robe"&&t.limb(d,j,j.map((ne,We)=>ne+(G[We]-ne)*.8),.17*S,.27*S,14),c==="toga"&&C>0&&t.limb(d,q,j,.24,.2,10),t.ball(p,.11*S,.14*S,.12*S,...G);for(let ne=0;ne<3;ne++)t.limb(p,[G[0]-.07+ne*.07,G[1]-.02,G[2]+.05],[G[0]-.07+ne*.07,G[1]-.2,G[2]+.1],.033,.026);(N||c==="gown")&&$(t,()=>{let ne=j.map((We,dn)=>We+(G[dn]-We)*.82);t.limb(r?we:T(i,"#000",.14),ne,j.map((We,dn)=>We+(G[dn]-We)*.94),.12*S,.115*S,10)},r?2:s.finish),O.push(G)}if(e.head==="kaliyani"||h("fourarm"))for(let C of[-1,1]){let B=[C*.6,M-.6,_],q=[C*1.25,M-1.2,.2],j=[C*1.3,M-.7,.9];t.limb(p,B,q,.17,.12,10),t.limb(p,q,j,.12,.08,10),t.ball(p,.12,.13,.12,...j)}(h("wings")||e.head==="demon")&&rs(t,s.dk,M),Sl(t,e,O,{...s,P:n,S:M,skin:p,cl:d,cl2:l,painted:r}),h("headless")?t.rock(i,.2,.09,.2,0,M+.36,_,3):(t.push(0,M+.25,_+(_>.5?.15:0),0,e.head==="man"||!e.head?1.02:1.14,h("brood")||h("bow")||h("kneel")&&!h("offer")?.25:h("sing")?-.2:0),hn(t,e,1,s.mt==="setpaint"?"#1b191e":p,o,{...s,cl:d,cl2:l}),s.mt==="setpaint"&&$(t,()=>{for(let C of[-1,1])t.ball("#2aa0e8",.085,.06,.05,C*.17,.48,.3)},7),h("jade")&&$(t,()=>{for(let C of[-1,1])t.ball("#35c080",.095,.095,.075,C*.2,.47,.18)},7),t.pop()),t.pop()}function hn(t,e,a,s,n,i){let r=u=>e.tags.has(u),{c,painted:h}=i,b=e.head,p=t.mono,d=i.mt==="setgold"||r("ivoryhead");if(d){t.mono=i.mt==="setgold"?we:yt;let u=t.monoT;t.monoT=i.mt==="setgold"?2:0,i.monoWas=u}t.push(0,0,0,0,a);let l=d?i.mt==="setgold"?we:yt:s,o=e.has("nemes","helm","crown","pschent","hat","cap","turban","veil");if(b==="hood"||b==="knight")if(b==="knight"){t.t=2,t.loft(c,[[0,-.05,0,.3,.32],[0,.2,.02,.37,.39],[0,.6,0,.38,.4],[0,.9,-.02,.3,.32],[0,1.05,-.02,.08,.1]],16),t.box(i.dk,.5,.07,.06,0,.52,.38),t.box(i.dk,.06,.42,.06,0,.12,.39);for(let u of[-1,1])t.limb(c,[u*.3,.75,0],[u*.62,1.15,-.1],.09,.015)}else t.loft(i.cl,[[0,-.25,-.02,.62,.42],[0,.1,-.08,.45,.4],[0,.55,-.1,.43,.45],[0,.95,-.12,.34,.4],[0,1.2,-.2,.08,.1]],18),$(t,()=>t.ball("#0e0c0c",.25,.33,.1,0,.45,.27),0);else if(b==="boarhead"){t.loft(l,[[0,.2,-.3,.28,.3],[0,.42,0,.38,.38],[0,.34,.32,.27,.27],[0,.26,.62,.17,.16],[0,.26,.74,.17,.16]],16,{axis:"z"});for(let u of[-1,1])t.loft(l,[[u*.24,.65,-.1,.13,.07],[u*.36,1.02,-.1,.02,.02]],8),$(t,()=>t.limb(yt,[u*.15,.16,.6],[u*.3,.4,.74],.06,.01),0),t.ball(i.dk,.05,.05,.04,u*.07,.28,.75),t.ball(i.dk,.05,.05,.04,u*.2,.5,.3);for(let u=0;u<6;u++)t.limb(i.dk,[0,.8-u*.03,.1-u*.1],[0,1.02-u*.05,-.02-u*.12],.05,.01)}else if(b==="cat"||b==="catfull"){t.loft(l,[[0,-.1,-.05,.19,.19],[0,.15,0,.24,.24],[0,.45,.02,.36,.3],[0,.7,-.02,.27,.25],[0,.82,-.04,.05,.05]],16),t.ball(l,.17,.12,.16,0,.28,.27);for(let u of[-1,1])t.loft(l,[[u*.2,.68,-.02,.15,.07],[u*.3,1.12,-.02,.01,.01]],8),$(t,()=>t.ball("#d8a83a",.075,.055,.03,u*.13,.47,.28),7),t.ball(i.dk,.022,.05,.02,u*.13,.47,.31);$(t,()=>t.ring(we,.06,.014,.36,.36,-.02,0,ge/2),2)}else if(b==="cobra")ee(t,"snake",0,1,l,"#1a1410",n);else if(b==="heqeti")ee(t,"frog",0,1.05,l,i.dk,n);else if(b==="varuda"){ee(t,"falcon",0,1.05,l,i.dk,n);for(let u=0;u<5;u++)t.limb(i.dk,[0,.66,-.05-u*.06],[0,1.05-u*.07,-.25-u*.13],.06,.01)}else if(b==="demon")ee(t,"horned",0,1,l,i.dk,n);else if(b==="kaliyani")t.loft(l,[[0,-.2,0,.18,.18],[0,.15,.03,.2,.2],[0,.45,.08,.46,.26],[0,.7,.06,.52,.24],[0,.92,0,.3,.18],[0,1,-.02,.04,.04]],18),$(t,()=>{for(let u of[-.34,-.15,.15,.34])t.ball("#e0a030",.075,.055,.04,u,.66-Math.abs(u)*.1,.28-Math.abs(u)*.12)},7),t.box(i.dk,.04,.2,.04,0,.3,.27);else if(b==="snakehead")ee(t,"snake",0,1,l);else if(b==="lizard")ee(t,"lizard",0,1,l);else{let u=b==="man"||b==="dwarf"||!b?r("helm")?"soldier":r("hat")&&!h?"priest":r("crown")?"king":r("bald")||o?"bald":"man":b==="woman"?o?"bald":"woman":b==="king"?"king":b;if(ee(t,u,0,1,l,h?"#2a2320":T(c,"#000",.25),n),r("beard")||b==="dwarf"){let f=b==="dwarf";t.loft(n,[[0,f?-.85:-.34,.28,.05,.04],[0,-.1,.24,.2,.12],[0,.16,.15,.28,.2],[0,.3,.06,.3,.24]],14,{fold:.07,n:9})}if(r("moustache"))for(let f of[-1,1])t.limb(n,[f*.02,.28,.38],[f*.3,.12,.28],.07,.015);r("patch")&&t.ball(i.dk,.09,.07,.04,.12,.5,.33),(r("hair")||r("redhair")&&b!=="woman")&&t.loft(n,[[0,-.3,-.22,.3,.1],[0,.2,-.22,.4,.2],[0,.6,-.14,.38,.3]],14,{fold:.08,n:10})}let g=u=>h||d?$(t,()=>u(we),2):u(T(c,"#fff",.05));if(r("hat")&&(b!=="man"&&b!==""||h)&&(t.cyl(h?"#e8e0cc":T(c,"#fff",.05),.34,.31,.72,0,.72,-.05,20),g(u=>t.ring(u,.34,.04,0,.76,-.05,ge/2,0,22))),r("pschent")&&(g(()=>{}),t.cyl(h?"#a03426":c,.34,.39,.42,0,.72,-.04,18),t.box(h?"#a03426":c,.34,.8,.12,0,.9,-.36,-.18),t.loft(h?"#ece4d2":T(c,"#fff",.1),[[0,1.05,-.06,.27,.27],[0,1.35,-.08,.26,.26],[0,1.75,-.14,.13,.13],[0,1.95,-.17,.12,.12],[0,2.02,-.18,.02,.02]],16),g(u=>t.limb(u,[0,.8,.34],[0,1.12,.44],.05,.035))),r("nemes")){let u=h?i.mt==="setpaint"?"#5c2a8a":"#d6b23c":T(c,"#fff",.05);t.loft(u,[[0,.55,-.02,.37,.4],[0,.82,-.05,.34,.36],[0,.98,-.06,.14,.16]],18);for(let f of[-1,1])t.loft(u,[[f*.33,.68,-.05,.08,.26],[f*.47,.2,-.08,.1,.24],[f*.42,-.28,.08,.13,.08]],12,{fold:.08,n:6});t.loft(u,[[0,.5,-.34,.3,.1],[0,-.2,-.36,.18,.08]],10),g(f=>t.limb(f,[0,.72,.36],[0,1,.46],.05,.03))}if(r("disc")){let u=b==="ibis"?1.3:1.4;g(f=>{if(t.push(0,u,-.05),t.ball(f,.42,.42,.07),b==="ibis"){let m=[];for(let x=0;x<=10;x++){let y=ge*(1.15+.7*x/10);m.push([Math.cos(y)*.6,Math.sin(y)*.42-.02])}for(let x=0;x<10;x++)t.limb(f,[...m[x],0],[...m[x+1],0],.075-Math.abs(x-5)*.011,.075-Math.abs(x-4)*.011)}t.pop()})}if(r("feather")&&g(u=>{t.loft(u,[[0,.9,-.08,.06,.03],[0,1.4,-.1,.2,.04],[0,2.1,-.14,.26,.045],[0,2.45,-.24,.14,.03],[0,2.52,-.32,.02,.02]],12),t.limb(u,[0,.9,-.04],[0,2.3,-.12],.03,.015)}),r("horns")&&g(u=>{for(let f of[-1,1])t.limb(u,[f*.2,.85,-.04],[f*.55,1.35,-.06],.09,.06),t.limb(u,[f*.55,1.35,-.06],[f*.42,1.95,-.08],.06,.015);t.ball(u,.32,.32,.07,0,1.4,-.07)}),r("crown")&&g(u=>{t.cyl(u,.37,.41,.2,0,.74,-.03,18);for(let f=0;f<8;f++)t.cyl(u,.065,.005,.34,Math.cos(f*.785)*.38,.92,Math.sin(f*.785)*.38-.03,6)}),r("crest")){let u=h?"#9c3026":T(c,"#000",.1);for(let f=0;f<9;f++)t.limb(u,[0,1-Math.abs(f-3)*.035,.28-f*.1],[0,1.4-Math.abs(f-3.5)*.05,.3-f*.12],.06,.04)}if(r("laurel")&&g(u=>{for(let f=0;f<18;f++){let m=f/18*ge*2;Math.sin(m)>.85||t.limb(u,[Math.cos(m)*.36,.76,Math.sin(m)*.37-.03],[Math.cos(m+.3)*.4,.9+.05*(f%2),Math.sin(m+.3)*.4-.03],.045,.01)}}),r("cap")&&t.loft(h?"#3f6a3a":i.cl2||c,[[0,.66,-.02,.38,.4],[0,.9,-.04,.32,.34],[0,1.18,-.14,.08,.1]],16),r("turban")&&(t.loft(i.cl,[[0,.68,-.02,.38,.4],[0,.82,-.04,.48,.48],[0,1.02,-.05,.38,.4],[0,1.12,-.05,.08,.08]],20,{fold:.06,n:7}),g(u=>t.ball(u,.08,.1,.05,0,.86,.42))),r("veil")&&t.loft(T(c,"#fff",.1),[[0,-.4,-.2,.55,.2],[0,.3,-.18,.45,.3],[0,.8,-.06,.4,.42],[0,1.02,-.05,.06,.06]],18,{fold:.04,n:11}),r("anktop")&&g(u=>ss(t,u,0,1.25,-.05,.75)),r("ibishat")&&(t.cyl(i.cl2||c,.3,.34,.26,0,.76,-.05,16),ee(t,"ibis",1,.48,c)),r("scorpion")){let u=h?"#5a3018":i.dk;$(t,()=>{t.ball(u,.2,.09,.26,0,1,-.02);for(let f of[-1,1]){t.limb(u,[f*.1,1,.18],[f*.32,1.02,.4],.05,.05),t.ball(u,.09,.05,.11,f*.32,1.02,.42);for(let m=0;m<3;m++)t.limb(u,[f*.15,1,.06-m*.1],[f*.42,.86,.1-m*.14],.025,.012)}t.limb(u,[0,1.02,-.24],[0,1.3,-.42],.07,.05),t.limb(u,[0,1.3,-.42],[0,1.45,-.2],.05,.012)},0)}t.pop(),t.mono=p,d&&(t.monoT=i.monoWas,i.mt==="setgold"&&$(t,()=>{for(let u of[-1,1])t.ball("#c01828",.075,.06,.05,u*.17*a,.46*a,.27*a)},7))}function ss(t,e,a,s,n,i){t.limb(e,[a,s-.7*i,n],[a,s+.06*i,n],.07*i,.07*i),t.limb(e,[a-.3*i,s,n],[a+.3*i,s,n],.07*i,.07*i),t.push(a,s+.34*i,n,0,1,0,0),t.ring(e,.21*i,.065*i,0,0,0,0,0,18),t.pop()}function rs(t,e,a,s=1){for(let n of[-1,1]){let i=[n*.3,a-.2,-.35],r=[n*1.6*s,a+1.3,-.7];t.limb(e,i,r,.15,.1);for(let c=0;c<7;c++){let h=c/6,b=[i[0]+(r[0]-i[0])*(1-h*.75),i[1]+(r[1]-i[1])*(1-h*.75),-.55],p=[n*(3.4-h*2.6)*s,a+.9-h*2.9,-.95];t.limb(e,b,p,.16,.03),t.limb(e,[b[0],b[1]-.2,b[2]-.03],[p[0]*.82,p[1]-.35,p[2]],.15,.03)}}}function Sl(t,e,a,s){let n=f=>e.tags.has(f),[i,r]=a,{painted:c,c:h}=s,b=c?"#6a4a2a":T(h,"#000",.08),p=c?"#c9a040":T(h,"#fff",.1),d=f=>c?$(t,f,2):f(),l=(f,m,x=.065)=>d(()=>t.cyl(p,x,x*.85,m-.05,f[0],.05,f[2]+.05,10)),o=f=>[...e.tags].filter(m=>m===f).length;if(n("spear")||n("glaive")||n("trident")){let f=n("throne")||n("sit")?5:6.6;l(i,f),d(()=>{if(n("trident"))for(let m of[-.2,0,.2])t.limb(p,[i[0],f-.1,i[2]+.05],[i[0]+m,f+.1,i[2]+.05],.045,.045),t.limb(p,[i[0]+m,f+.1,i[2]+.05],[i[0]+m,f+.6,i[2]+.05],.045,.01);else t.loft(p,[[i[0],f,i[2]+.05,.07,.06],[i[0],f+.25,i[2]+.05,n("glaive")?.28:.17,.035],[i[0],f+.85,i[2]+.05,.004,.004]],8)})}if(n("staff")&&(l(i,6.4),d(()=>t.ring(p,.2,.05,i[0],6.65,i[2]+.05,0,0,18))),n("was")&&(l(i,6),d(()=>{t.limb(p,[i[0],6,i[2]+.05],[i[0]+.28,6.3,i[2]+.25],.07,.07),t.limb(p,[i[0]+.28,6.3,i[2]+.25],[i[0]+.46,6.12,i[2]+.34],.08,.03);for(let f of[-.07,.07])t.limb(p,[i[0]+f*.5,.5,i[2]+.05],[i[0]+f*2.4,.02,i[2]+.05],.035,.025)})),n("ankh")){let f=e.has("spear","staff","was")||n("raise")?r:e.has("book","scroll")?i:r;d(()=>ss(t,p,f[0],f[1]-.05,f[2]+.12,.95))}if(n("book")){let f=n("write")||s.P.seat,m=f?[0,(r[1]+i[1])/2-.12,(r[2]+i[2])/2+.15]:[r[0]-.2,r[1],r[2]+.2],x=s.mt==="onyx"?yt:c?"#7a3b2e":p,y=c||s.mt==="onyx"?yt:T(h,"#fff",.18);$(t,()=>{},0);let v=()=>{if(t.push(...m,0,1,f?.25:1.35),f){t.box(x,1.25,.08,.85);for(let M of[-1,1])t.box(y,.57,.09,.76,M*.3,.08,0,0,0,M*.07)}else t.box(x,.7,.2,.9),t.box(y,.66,.13,.86,.04,.035,0);t.pop()};s.mt==="onyx"?$(t,v,0):v()}if(n("write")){let f=()=>{t.limb(yt,[i[0],i[1]-.15,i[2]+.2],[i[0]-.25,i[1]+.55,i[2]-.05],.035,.025),t.loft(yt,[[i[0]-.2,i[1]+.4,i[2]-.02,.02,.02],[i[0]-.32,i[1]+.75,i[2]-.08,.12,.02],[i[0]-.38,i[1]+1.05,i[2]-.14,.01,.01]],8)};s.mt==="onyx"?$(t,f,0):f()}if(n("scroll")){let f=e.has("staff","spear")?r:i;t.limb(c?yt:T(h,"#fff",.18),[f[0]-.4,f[1]+.05,f[2]+.15],[f[0]+.4,f[1]+.1,f[2]+.15],.13,.13,12);for(let m of[-.46,.46])t.ball(b,.09,.11,.11,f[0]+m,f[1]+.07,f[2]+.15)}if(n("flail")){let f=n("wrap")?r:i;d(()=>{t.limb(p,f,[f[0],f[1]+.8,f[2]+.1],.045,.045);for(let m of[-.12,0,.12])t.limb(p,[f[0],f[1]+.8,f[2]+.1],[f[0]+.35+m,f[1]+.25+m,f[2]+.1],.045,.02);n("wrap")&&(t.limb(p,i,[i[0],i[1]+.7,i[2]+.1],.05,.05),t.limb(p,[i[0],i[1]+.7,i[2]+.1],[i[0]-.3,i[1]+.85,i[2]+.1],.05,.05))})}if(n("whip")){let f=[i[0],i[1],i[2]+.1];d(()=>{t.limb(p,[f[0],f[1]-.2,f[2]],f,.06,.06);for(let m=1;m<=10;m++){let x=[i[0]+Math.sin(m*.7)*.5,i[1]+.1-m*.2+Math.sin(m)*.15,i[2]+.2+m*.08];t.limb(p,f,x,.05-m*.003,.047-m*.003),f=x}})}let g=f=>d(()=>{t.push(f[0],f[1],f[2]+.08,0,1,.25),t.loft(p,[[0,.18,0,.1,.025],[0,1.7,0,.085,.022],[0,2.1,0,.004,.004]],8,{sq:1.4}),t.box(p,.55,.09,.13,0,.12,0),t.ball(p,.08,.08,.08,0,-.22,0),t.pop()});if(n("sword")&&g(i),n("dagger")&&d(()=>{t.loft(p,[[i[0],i[1]+.1,i[2]+.1,.09,.025],[i[0],i[1]+.75,i[2]+.2,.004,.004]],8),t.box(p,.32,.07,.1,i[0],i[1]+.06,i[2]+.1)}),n("hammer")){let f=o("hammer")>0&&n("mace"),m=x=>d(()=>{t.limb(b,[x[0],x[1]-.5,x[2]],[x[0],x[1]+1.1,x[2]+.2],.07,.07),t.box(p,.42,.45,.85,x[0],x[1]+.95,x[2]+.2)});m(i),(e.tags.has("twin")||f)&&m(r)}if(n("axe")&&d(()=>{t.limb(b,[i[0],i[1]-1.2,i[2]],[i[0],i[1]+1.5,i[2]+.2],.065,.065),t.push(i[0],i[1]+1.3,i[2]+.18),t.loft(p,[[0,0,-.1,.09,.14],[0,0,.3,.06,.28],[0,0,.6,.012,.5]],12,{axis:"z"}),t.pop()}),n("pick")&&d(()=>{t.limb(b,[i[0],i[1]-.8,i[2]],[i[0],i[1]+1.1,i[2]+.2],.06,.06),t.limb(p,[i[0],i[1]+1.1,i[2]+.2],[i[0],i[1]+.85,i[2]+.9],.09,.02),t.limb(p,[i[0],i[1]+1.1,i[2]+.2],[i[0],i[1]+.9,i[2]-.5],.09,.02)}),n("club")&&t.loft(b,[[i[0],i[1]-.3,i[2],.08,.08],[i[0],i[1]+1.1,i[2]+.2,.18,.18],[i[0],i[1]+1.8,i[2]+.35,.27,.26],[i[0],i[1]+2.05,i[2]+.4,.04,.04]],12,{rough:.1}),n("wand")&&d(()=>{t.limb(p,[i[0],i[1],i[2]-.2],[i[0],i[1]+.1,i[2]+1.1],.05,.035),t.ball(p,.09,.09,.09,i[0],i[1]+.11,i[2]+1.16)}),n("shield")){t.push(r[0]+.25,r[1]-.25,r[2]+.2,.35,.85);let f=c?"#7a4b2a":h;t.loft(f,[[0,0,-.05,1,1.25],[0,0,.04,1.02,1.28],[0,0,.12,.8,1],[0,0,.2,.35,.45],[0,0,.22,.05,.05]],28,{axis:"z"}),d(()=>{t.ball(p,.24,.24,.16,0,0,.2);for(let m=0;m<10;m++)t.ball(p,.05,.05,.04,Math.cos(m*.628)*.78,Math.sin(m*.628)*.98,.11)}),t.pop()}let u=[(r[0]+i[0])/2,(r[1]+i[1])/2,(r[2]+i[2])/2];if(n("bowl")&&t.loft(p,[[u[0],u[1]+.02,u[2]+.1,.14,.14],[u[0],u[1]+.24,u[2]+.1,.44,.44],[u[0],u[1]+.3,u[2]+.1,.46,.46]],18),n("jewels")&&$(t,()=>{for(let f=0;f<7;f++)t.ball(["#c01828","#2a60c0","#1e9050",we][f%4],.09,.09,.09,u[0]-.25+f%4*.17,u[1]+.2+(f>3)*.12,u[2]+.1)},7),n("orb")&&$(t,()=>t.ball(c?"#e88030":"#b8d8e8",.26,.26,.26,u[0],u[1]+.28,u[2]+.12),7),n("scales")&&d(()=>{t.limb(p,[r[0],r[1]+.1,r[2]],[i[0],i[1]+.1,i[2]],.045,.045);for(let f of[r,i]){for(let m of[-.2,.2])t.limb(p,[f[0],f[1],f[2]],[f[0]+m,f[1]-.8,f[2]],.016,.016);t.cyl(p,.28,.34,.08,f[0],f[1]-.88,f[2],14)}}),n("compass")&&d(()=>{for(let f of[-.3,.3])t.limb(p,[i[0],i[1]+.5,i[2]+.1],[i[0]+f,i[1]-.45,i[2]+.35],.05,.015);t.ball(p,.09,.09,.09,i[0],i[1]+.52,i[2]+.1)}),n("lyre")&&d(()=>{let[f,m,x]=[r[0]-.2,r[1]+.2,r[2]+.15];for(let y of[-1,1])t.limb(p,[f+y*.2,m-.4,x],[f+y*.5,m+.2,x],.07,.06),t.limb(p,[f+y*.5,m+.2,x],[f+y*.35,m+.8,x],.06,.04);t.box(p,1.05,.1,.1,f,m+.66,x),t.box(p,.6,.3,.2,f,m-.55,x);for(let y=-2;y<=2;y++)t.limb(p,[f+y*.12,m-.3,x],[f+y*.12,m+.68,x],.012,.012)}),n("lantern")&&(d(()=>{t.ring(p,.1,.025,i[0],i[1]-.1,i[2]+.2,0),t.cyl(p,.2,.26,.14,i[0],i[1]-.35,i[2]+.2,8),t.cyl(p,.24,.24,.08,i[0],i[1]-.95,i[2]+.2,8)}),$(t,()=>t.cyl("#ffd070",.18,.18,.52,i[0],i[1]-.87,i[2]+.2,8),6)),n("torch")&&(t.limb(b,i,[i[0],i[1]+.8,i[2]+.2],.07,.09),$(t,()=>t.loft("#ffa030",[[i[0],i[1]+.8,i[2]+.2,.14,.14],[i[0],i[1]+1.05,i[2]+.2,.2,.2],[i[0],i[1]+1.5,i[2]+.24,.01,.01]],10),6)),n("rose")&&$(t,()=>{t.limb("#4a7a30",i,[i[0],i[1]+.7,i[2]+.2],.025,.02);for(let f=0;f<6;f++)t.ball("#a0182c",.11,.09,.11,i[0]+Math.cos(f)*.09,i[1]+.76+f%2*.05,i[2]+.2+Math.sin(f)*.09)},3),n("sack")&&t.rock(c?"#8a6a40":s.cl2,.5,.62,.42,.55,s.S-.1,-.55,4,.08),n("mace")&&d(()=>{t.limb(b,[r[0],r[1]-.4,r[2]],[r[0],r[1]+.9,r[2]+.1],.06,.06),t.ball(p,.24,.26,.24,r[0],r[1]+1.05,r[2]+.1)}),n("disc")&&n("held")&&d(()=>t.ball(p,.5,.5,.06,u[0],u[1]+.3,u[2]+.2)),n("canopy")){for(let f of[-2.4,2.4])for(let m of[-1.7,1.7])t.cyl(p,.14,.12,7.2,f,-.05,m,12);t.box(s.cl2,5.4,.22,3.9,0,7.15,0),t.loft(s.cl,[[0,7.35,0,2.6,1.9],[0,8.1,0,.2,.15]],4,{sq:.4})}}function El(t,e,a,s){let n=f=>e.tags.has(f),{c:i,dk:r,R:c,painted:h}=s,b=e.head,p=(f,m,x,y,v,M)=>t.ball(i,f,m,x,y,v,M),d=(f,m,x,y,v=10)=>t.limb(i,f,m,x,y,v),l=(f,m,x,y,v)=>$(t,()=>t.ball(f,m,m,m*.7,x,y,v),7),o=(f,m)=>{t.push(0,0,0,0,a/f),m(),t.pop()},g=(f,m,x,y,v,M)=>$(t,()=>{for(let _=0;_<v;_++)t.cyl(u,M?y*.22:0,M?0:y*.22,y,(_/(v-1)-.5)*x,f,m-Math.abs(_/(v-1)-.5)*x*.3,6)},0),u=s.mt==="bronze"||s.mt==="gold"?"#c8ccd4":T(i,"#fff",.35);if(b==="baboon")o(n("smash")||n("raise")?7.2:4.9,()=>{if(n("smash")||n("raise")||n("angry")&&!1){for(let f of[-1,1])d([f*.55,2.3,-.3],[f*1,1.4,.5],.55,.34),d([f*1,1.4,.5],[f*.8,.2,-.2],.3,.18),p(.3,.17,.5,f*.82,.15,.1),d([f*.9,4,.1],[f*1.55,5.1,.35],.42,.27),d([f*1.55,5.1,.35],[f*.85,6.35,.6],.26,.18),p(.34,.34,.34,f*.82,6.5,.65);t.loft(i,[[0,1.8,-.45,.6,.55],[0,2.7,-.15,.66,.6],[0,3.6,.05,1.05,.78],[0,4.3,.05,.95,.66],[0,4.6,.1,.4,.4]],22),ee(t,"baboon",4.35,1.75,i,r,i),d([0,2,-.8],[.2,1,-1.5],.2,.12),d([.2,1,-1.5],[.9,.5,-1.6],.12,.08)}else{t.loft(i,[[0,.1,-.25,.9,1.05],[0,.9,-.3,1.02,1.05],[0,1.8,-.1,.86,.86],[0,2.7,.1,.82,.76],[0,3.1,.15,.45,.45]],24);for(let f of[-1,1])t.loft(i,[[f*.85,.6,-.7,.3,.5],[f*.95,.72,0,.42,.64],[f*.85,.78,.75,.34,.4],[f*.82,.6,1.05,.15,.18]],16,{axis:"z"}),d([f*.82,.65,.85],[f*.82,.2,.95],.27,.2),p(.24,.15,.42,f*.82,.15,1.2),d([f*.66,2.65,.3],[f*.85,1.7,.7],.3,.22),d([f*.85,1.7,.7],[f*.75,1.05,1.15],.22,.17),p(.2,.16,.28,f*.75,1.02,1.2);ee(t,"baboon",2.95,1.7,i,r,i),n("angry")&&g(3.35,1.45,.4,.3,4),d([.3,.3,-1.1],[1.3,.15,.2],.18,.1)}});else if(b==="pukel"||b==="worn"&&!1)o(5,()=>{t.loft(i,[[0,0,0,1.3,1.05],[0,.9,.1,1.55,1.3],[0,1.8,.15,1.45,1.25],[0,2.7,0,1.15,.9],[0,3.1,0,.7,.6]],14,{rough:.05});for(let f of[-1,1])d([f*1.15,2.7,.1],[f*1.55,1.5,.5],.42,.34),d([f*1.55,1.5,.5],[f*.55,1,1.35],.34,.26),p(.34,.26,.34,f*.48,1,1.4),d([f*1,.7,.3],[f*1.25,.5,1.3],.5,.34),p(.4,.22,.55,f*1.2,.2,1.4);t.loft(i,[[0,2.9,.15,.72,.7],[0,3.5,.3,.95,.8],[0,4.2,.2,.85,.75],[0,4.8,.1,.5,.5],[0,5,.05,.1,.1]],14,{rough:.05}),t.box(i,1.7,.32,.5,0,4.05,.85),t.box(r,1.15,.14,.14,0,3.35,1.02),p(.3,.4,.3,0,3.75,1.05);for(let f of[-.4,.4])l(r,.14,f,3.95,.98)});else if(b==="ibis")o(n("wings")?4.6:4.4,()=>{let f=n("sit")||n("fall"),m=f?.9:2.2;t.loft(i,[[0,m,-1.3,.08,.08],[0,m+.05,-.9,.42,.36],[0,m,0,.66,.62],[0,m+.2,.6,.5,.5],[0,m+.4,.85,.2,.2]],18,{axis:"z"});for(let x of[-1,1]){if(f)p(.2,.25,.7,x*.45,.3,.1);else{d([x*.25,m-.3,.05],[x*.28,1,-.2],.13,.09),d([x*.28,1,-.2],[x*.28,.08,.1],.09,.08);for(let y=-1;y<2;y++)d([x*.28,.08,.1],[x*.28+y*.2,.04,.6],.055,.03)}n("wings")||t.loft(i,[[x*.58,m,-1.5,.03,.05],[x*.66,m+.1,-.4,.12,.45],[x*.55,m+.2,.5,.08,.3]],12,{axis:"z"})}d([0,m+.3,.7],[0,m+1.2,1.05],.26,.15),d([0,m+1.2,1.05],[0,m+1.85,.85],.15,.17),p(.26,.25,.3,0,m+1.95,.9),d([0,m+1.95,1.1],[0,m+1.75,1.75],.11,.07),d([0,m+1.75,1.75],[0,m+1.2,2.05],.07,.02);for(let x of[-.2,.2])l(we,.06,x,m+2.02,1.05);n("wings")&&rs(t,i,m+.3,.9)});else if(b==="croc"||b==="crochead")o(3,()=>{t.t=s.finish;let f=n("bite");t.loft(i,[[0,.7,-3.2,.06,.08],[.5,.55,-2.4,.25,.22],[0,.75,-1.3,.66,.5],[0,.85,0,.85,.62],[0,.95,.9,.66,.52],[0,1.2,1.5,.5,.42]],18,{axis:"z"});for(let m of[-1,1])for(let x of[-1,.8])d([m*.6,.7,x],[m*1.25,.45,x+.2],.26,.18),d([m*1.25,.45,x+.2],[m*1.2,.08,x+.6],.18,.13);t.loft(i,[[0,1.3,1.4,.55,.3],[0,f?1.8:1.3,2.4,.36,.18],[0,f?2.35:1.2,3.3,.24,.13],[0,f?2.45:1.18,3.5,.1,.08]],14,{axis:"z"}),t.loft(i,[[0,.85,1.4,.5,.22],[0,f?.65:.95,2.4,.32,.13],[0,f?.55:.95,3.35,.18,.08]],12,{axis:"z"}),f&&$(t,()=>{for(let m of[-1,1])for(let x=0;x<7;x++){let y=x/6;t.cyl(u,.005,.06,.24,m*(.4-y*.22),1.5+y*.66,1.8+y*1.55,5),t.cyl(u,.06,.005,.24,m*(.34-y*.18),.82-y*.2,1.8+y*1.5,5)}},0);for(let m of[-.32,.32])p(.2,.2,.22,m,1.66,1.6),l("#d8b030",.11,m,1.72,1.78);for(let m=0;m<12;m++)t.cyl(i,.12,.01,.28,0,1.36-Math.max(0,m-7)*.08,1-m*.28,6)});else if(b==="serpent"||b==="snake"||b==="ouroboros")o(5,()=>{let f=[];if(b==="ouroboros"){for(let m=0;m<=40;m++){let x=-ge/2+m/40*ge*1.93;f.push([Math.cos(x)*2.1,2.5+Math.sin(x)*2.1,0,.14+Math.min(.34,m/40)])}for(let m=0;m<40;m++)d(f[m].slice(0,3),f[m+1].slice(0,3),f[m][3],f[m+1][3]);t.push(.35,.15,0,ge/2),ee(t,"snake",0,1.2,i),t.pop();return}for(let m=0;m<=56;m++){let x=m/56,y=x*18,v=1.6-x*.8;f.push([Math.cos(y)*v,.35+x*1.9,Math.sin(y)*v,.1+Math.min(.34,x*2)])}f.push([.1,2.9,.25,.42],[0,3.7,.15,.4],[0,4.3,0,.36]);for(let m=0;m<f.length-1;m++)d(f[m].slice(0,3),f[m+1].slice(0,3),f[m][3],f[m+1][3],9);ee(t,"snake",4.5,1.2,i)});else if(b==="cobra")o(5,()=>{for(let f=0;f<26;f++){let m=f*.5,x=1.3;d([Math.cos(m)*x,.3+f*.03,Math.sin(m)*x],[Math.cos(m+.5)*x,.33+f*.03,Math.sin(m+.5)*x],.34,.34,8)}t.loft(i,[[0,1,.2,.42,.36],[0,2,.4,.46,.3],[0,2.9,.3,1.15,.24],[0,3.6,.2,.85,.22],[0,4.2,.3,.36,.3]],20),ee(t,"snake",4.05,1.3,i);for(let f=0;f<9;f++)t.box(r,.9-f*.04,.08,.06,0,1.5+f*.22,.7-Math.abs(f-4)*.02)});else if(b==="slug")o(4,()=>{let f=s.mt==="blackyellow";t.loft(i,[[0,.5,-4.6,.15,.15],[0,.9,-3.2,.8,.75],[0,1.4,-1.2,1.45,1.25],[0,1.5,.8,1.55,1.3],[0,1.9,2.3,1.15,1.2],[0,2.4,3.2,.8,.85]],24,{axis:"z",rough:.04});for(let m of[-1,1])d([m*1.3,1.5,-.9],[m*2.1,1.1,-.3],.6,.4),d([m*2.1,1.1,-.3],[m*1.9,.2,.5],.4,.38),p(.5,.2,.6,m*1.9,.15,.7),d([m*.5,3,3],[m*1,3.8,3.4],.2,.09),l("#d8c030",.2,m*1.02,3.85,3.45),d([m*.9,1.6,2.4],[m*1.3,.9,3.3],.3,.2);t.box(r,1.3,.16,.2,0,2.1,3.9),f&&$(t,()=>{for(let m=0;m<34;m++){let x=-3+c()*5.5,y=c()*2.6-1.3,v=x<-1.5?.9:1.45;t.ball("#d8b820",.14+c()*.22,.06,.14+c()*.22,Math.sin(y)*v,1.35+Math.cos(y)*v*.9,x,1,0,0,-y)}},0)});else if(b==="salamander"||b==="lizard"||b==="heqeti"&&!n("spear")&&!n("raise")&&!n("headless")&&s.H)o(3.4,()=>{t.loft(i,[[0,.25,-2.6,.05,.05],[.4,.4,-1.8,.2,.2],[0,.8,-.8,.55,.48],[0,1.1,.3,.7,.6],[0,1.7,1,.5,.48]],18,{axis:"z"});for(let f of[-1,1])d([f*.5,1,-.6],[f*1.3,1.2,-.1],.34,.24),d([f*1.3,1.2,-.1],[f*1.25,.15,.1],.22,.16),d([f*.5,1.2,.7],[f*.95,.7,1.2],.2,.15),d([f*.95,.7,1.2],[f*.8,.08,1.5],.15,.1);ee(t,"frog",2,1.35,i,r)});else if(b==="heqeti")Yt(t,{...e,creature:!1,head:"heqeti",tags:new Set([...e.tags,"nude"])},a,{...s,g:"nude"});else if(b==="kaliyani")o(8.4,()=>{let f=[[0,.2,-2.2],[0,.5,-1.1],[0,1.4,-.2],[0,2.8,.1],[0,4.2,-.1],[0,5.4,.1],[0,6.6,.25]],m=[.12,.35,.55,.6,.55,.5,.3];for(let x=0;x<6;x++)d(f[x],f[x+1],m[x],m[x+1],14);for(let[x,y,v]of[[1.4,-.2,1.4],[4.4,-.05,1],[5.5,.1,1.1]])for(let M of[-1,1]){let _=x<2,w=[M*v,_?1.5:x-.4,y+.3];d([M*.4,x,y],w,.24,.16),d(w,_?[M*1.1,.1,y+.5]:[M*(v+.2),x+.25,y+1.2],.16,.1),p(.16,.12,.24,_?M*1.1:M*(v+.2),_?.1:x+.25,y+(_?.7:1.3))}hn(t.push(0,6.5,.3,0,1.5),{head:"kaliyani",tags:new Set,has:()=>!1},1,i,r,s),t.pop(),$(t,()=>{for(let x of[-.5,-.22,.22,.5])t.ball("#e8a020",.1,.08,.05,x,7.45-Math.abs(x)*.15,.75-Math.abs(x)*.2)},7)});else if(b==="varuda")o(7.6,()=>{let f=(v,M)=>h?v:i;h&&(t.mono=null);let m=h?"#7a4a28":i,x=h?"#2f5f9a":i,y=h?"#d8b030":r;for(let v of[-1,1]){t.limb(m,[v*.6,2.6,-.2],[v*1.5,2.3,1],.55,.34,12),t.limb(m,[v*1.5,2.3,1],[v*1.05,.9,.1],.32,.2,10),t.limb(m,[v*1.05,.9,.1],[v*1.1,.15,.5],.2,.16,8);for(let M=-1;M<2;M++)t.limb(h?"#c8ccd4":r,[v*1.1,.15,.5],[v*1.1+M*.35,.05,1.25],.11,.02);t.limb(m,[v*.9,4.5,0],[v*1.5,3.3,.6],.3,.2,10),t.limb(m,[v*1.5,3.3,.6],[v*1.2,2.5,1.45],.2,.12,10);for(let M=-1;M<2;M++)t.limb(h?"#c8ccd4":r,[v*1.2,2.5,1.45],[v*1.2+M*.22,2.2,1.9],.07,.01);for(let M=0;M<13;M++){let _=M/12,w=[v*.35,4.3-_*.8,-.55],E=[v*(.5+Math.sin(_*2.7)*4),8-_*6.2,-1.2];t.limb(y,w,E,.26,.04,8)}}t.loft(m,[[0,2.3,-.2,.6,.5],[0,3.3,0,.7,.62],[0,4.3,.05,1.05,.72],[0,4.85,.05,.7,.5],[0,5.2,.15,.25,.25]],20),ee(t,"falcon",5,1.6,x,r,x);for(let v=0;v<5;v++)t.limb(x,[0,6,-.05-v*.1],[0,6.75-v*.13,-.4-v*.25],.1,.015)});else if(b==="nataraja")o(9,()=>{t.push(0,0,0),Yt(t,Kt("horned.nude.dance.raise.wings_no"),7.2*1,{...s,g:"nude"}),t.pop();for(let f of[-1,1])d([f*.7,5.2,0],[f*1.9,4.6,.3],.2,.14),d([f*1.9,4.6,.3],[f*2.6,5.5,.6],.14,.09),p(.16,.2,.16,f*2.65,5.65,.65);$(t,()=>{t.ring(s.mt==="bronze"?"#b07a30":T(i,"#fff",.1),4.2,.16,0,4.4,-.6,0,0,60);for(let f=0;f<34;f++){let m=f/34*ge*2;t.limb("#d8a040",[Math.cos(m)*4.2,4.4+Math.sin(m)*4.2,-.6],[Math.cos(m+.12)*4.85,4.4+Math.sin(m+.12)*4.85,-.6],.17,.01)}},2)});else if(b==="fourarm"||b==="sixarm")o(7.6,()=>{let f=b==="sixarm";Yt(t,Kt(f?"demon.nude.dance.raise":"troll.kilt"),7.4,{...s,g:f?"nude":"kilt"});for(let m of[-1,1])for(let x=0;x<(f?2:1);x++){let y=4.9-x*.9,v=[m*(1.9-x*.2),y-.2-x*.5,.3],M=[m*(2.5-x*.5),y+1.1-x*1.4,.9];d([m*.8,y,0],v,.26,.18),d(v,M,.18,.11),p(.2,.2,.2,...M);for(let _=-1;_<2;_++)d(M,[M[0]+_*.18,M[1]+.25,M[2]+.35],.06,.01)}f||(g(6,.75,.5,.3,5),g(5.65,.72,.4,.26,4,1))});else if(b==="kauket")o(7.4,()=>{let f=n("fallen");f&&t.push(0,.6,-2.6,0,.9,ge/2*.96),t.loft(i,[[0,0,.1,.8,.66,.05],[0,1,0,.5,.44,.02],[0,2.8,0,.6,.46],[0,3.4,0,.42,.34],[0,4.6,0,.72,.46],[0,5.1,0,.4,.3],[0,5.4,0,.22,.22]],24,{n:9});for(let m of[-1,1])p(.24,.22,.2,m*.3,4.45,.36),d([m*.75,4.8,0],[m*1.15,3.8,.3],.22,.16),d([m*1.15,3.8,.3],[m*.5,3.7,1.15],.16,.1),p(.16,.18,.16,m*.48,3.72,1.2);ee(t,"frog",5.25,1.75,i,r),$(t,()=>{for(let m=0;m<3;m++)t.ring(we,.5+m*.18,.08,0,5.15-m*.16,.05,ge/2-.45,0,28);t.ring(we,.62,.09,0,3.4,0,ge/2,0,28),t.ball(we,.5,.5,.1,0,7,-.1);for(let m of[-1,1])t.limb(we,[m*.35,6.6,-.1],[m*.9,7.5,-.1],.1,.02);for(let m of[-.48,.48])t.ball("#1e9050",.16,.16,.12,m,6.2,.62)},2),f&&t.pop()});else if(b==="head"||b==="ladyhead"||b==="ardenbust"||b==="olmec")o(4.4,()=>{let f=b==="ladyhead",m=b==="ardenbust";if(t.push(0,0,0,0,1),m&&t.loft(i,[[0,0,0,2.1,1.1],[0,.7,0,2.3,1.2],[0,1.2,0,1.3,.9],[0,1.4,0,.6,.6]],24),t.push(0,m?1.2:.2,0,0,m?3:b==="olmec"?3.9:3.7),ee(t,f||m?"woman":b==="olmec"?"bald":"man",0,1,i,r,i),m){t.loft(i,[[0,.7,-.04,.36,.38],[0,1,-.08,.26,.28],[0,1.45,-.14,.03,.03]],16);for(let x of[-1,1])for(let y=0;y<7;y++)d([x*(.36+.03*Math.sin(y*2)),.6-y*.15,-.04],[x*(.36+.03*Math.sin(y*2+2)),.46-y*.15,-.04],.07,.07)}if(b==="olmec"){t.loft(i,[[0,.5,-.05,.39,.41],[0,.85,-.06,.36,.38],[0,1.02,-.07,.12,.14]],18),t.box(i,.72,.09,.1,0,.7,.32);for(let x of[-1,1])t.cyl(i,.1,.1,.09,x*.37,.34,0,12,0,0,ge/2)}t.pop(),t.pop()});else if(b==="maw")o(4,()=>{t.rock(i,2.4,2.1,1.4,0,1.9,-.5,5,.08),$(t,()=>t.ball("#100606",1.55,1.15,.5,0,1.6,.72),0);for(let f of[-1,1])p(.55,.4,.45,f*.95,3.15,.7),l("#e0b020",.24,f*.95,3.1,1.1),d([f*1.7,3.4,.7],[f*.3,3.7,1],.2,.26);g(2.25,1.2,2.5,.75,9),g(.5,1.2,2.3,.65,8,1)});else if(b==="wormidol")o(7,()=>{let f=[];for(let m=0;m<=20;m++){let x=m/20;f.push([Math.sin(x*9)*(1-x)*1.6,.4+Math.max(0,x-.35)*8,Math.cos(x*9)*(1-x)*1.4])}$(t,()=>{for(let m=0;m<20;m++)t.limb("#e8dfc4",f[m],f[m+1],.35+m*.022,.37+m*.022,14);for(let m=3;m<20;m+=2)t.ring("#c8bc98",.42+m*.022,.05,...f[m],ge/2,0,22);t.push(f[20][0],f[20][1]-.3,f[20][2],0,1.9),ee(t,"man",0,1,"#d2a53a","#8a6a20","#d2a53a"),t.pop();for(let m of[-.22,.22])t.ball("#ffd040",.12,.09,.08,f[20][0]+m,f[20][1]+.6,f[20][2]+.6);for(let m=0;m<7;m++)t.cyl("#b8c0c8",.004,.06,.22,f[20][0]-.24+m*.08,f[20][1]+.1,f[20][2]+.62,5)},0)});else if(b==="heron")o(5,()=>{for(let f of[-1,1]){d([f*.2,2,0],[f*.25,1.1,-.25],.08,.06),d([f*.25,1.1,-.25],[f*.25,.05,.1],.06,.06);for(let m=-1;m<2;m++)d([f*.25,.05,.1],[f*.25+m*.18,.03,.55],.04,.02);t.loft(i,[[f*.42,2.2,-1.2,.02,.04],[f*.46,2.4,-.3,.08,.3],[f*.36,2.6,.4,.05,.2]],12,{axis:"z"})}t.loft(i,[[0,2.2,-1.3,.05,.05],[0,2.3,-.6,.34,.3],[0,2.45,.1,.44,.42],[0,2.7,.55,.2,.22]],16,{axis:"z"}),d([0,2.6,.45],[0,3.6,.15],.17,.11),d([0,3.6,.15],[0,4.6,.55],.11,.1),p(.15,.16,.22,0,4.65,.65),d([0,4.65,.8],[0,4.45,1.75],.08,.01),d([0,4.75,.55],[0,4.6,-.1],.04,.01)});else if(b==="dog"||b==="panther"||b==="antelope"||b==="cat")o(b==="antelope"?5:4,()=>{if((b==="cat"||b==="dog")&&!n("stand")){t.loft(i,[[0,.15,-.45,.62,.7],[0,.8,-.35,.66,.66],[0,1.6,-.05,.42,.42],[0,2.3,.15,.46,.38],[0,2.75,.2,.24,.24]],22);for(let m of[-1,1])d([m*.28,2.1,.35],[m*.26,.15,.7],.18,.12),p(.16,.11,.24,m*.26,.1,.84),p(.28,.45,.62,m*.52,.45,-.2);d([.55,.14,-.7],[.7,.12,.75],.15,.08),b==="cat"?(hn(t.push(0,2.65,.25,0,1.25),{head:"cat",tags:new Set,has:()=>!1},1,i,r,s),t.pop()):(t.push(0,2.6,.25,0,1.25),ee(t,"jackal",0,1,i),t.pop()),n("black")}else{let m=b==="antelope"?1.6:1;for(let x of[-1,1])for(let y of[-1,1])d([x*.45,1.6*m,y*.95],[x*.48,.8*m,y*.95+(y<0?-.3:.05)],b==="antelope"?.15:.26,.11),d([x*.48,.8*m,y*.95+(y<0?-.3:.05)],[x*.48,.1,y*.95+.08],.11,.09),p(.13,.1,.2,x*.48,.08,y*.95+.18);t.loft(i,[[0,1.7*m,-1.35,.2,.22],[0,1.72*m,-.9,.52,.54],[0,1.65*m,0,.46,.48],[0,1.8*m,.9,.55,.62],[0,2.1*m,1.35,.28,.3]],18,{axis:"z"}),d([0,2*m,1.1],[0,2.6*m,1.65],.3,.24),t.push(0,2.5*m,1.65,0,1.05),ee(t,b==="antelope"?"goat":"lion",0,1,i,r,b==="antelope"?i:T(i,"#000",.1)),t.pop(),d([0,1.8*m,-1.3],[.3,1.1,-2],.11,.08),d([.3,1.1,-2],[.2,1.5,-2.6],.08,.04)}});else if(b==="dragon")o(7,()=>{let f=s.mt==="gold";t.loft(i,[[0,.6,-2.8,.1,.1],[.8,.5,-2,.3,.3],[0,1.1,-1.2,.75,.7],[0,1.9,-.1,.95,.95],[0,2.7,.6,.7,.75],[0,3.3,.9,.4,.4]],20,{axis:"z"});for(let m of[-1,1]){d([m*.7,1.5,-.8],[m*1.55,1.3,-.2],.55,.32),d([m*1.55,1.3,-.2],[m*1.3,.15,-.3],.3,.2),d([m*.6,2.3,.7],[m*.95,1.3,1.25],.32,.2),d([m*.95,1.3,1.25],[m*.85,.15,1.5],.2,.15);for(let v of[[m*1.3,-.3],[m*.85,1.5]])for(let M=-1;M<2;M++)d([v[0],.15,v[1]],[v[0]+M*.3,.04,v[1]+.65],.12,.02);let x=[m*2.3,5.6,-.6];d([m*.5,2.9,.2],x,.28,.16);let y=[[m*4.6,5.4,-1],[m*4.3,3.6,-1],[m*3,2.4,-.9],[m*1.3,1.9,-.7]];for(let v of y)d(x,v,.14,.03);for(let v=0;v<3;v++)for(let M=1;M<4;M++)d(x.map((_,w)=>_+(y[v][w]-_)*M/4),x.map((_,w)=>_+(y[v+1][w]-_)*M/4),.06,.06)}d([0,3,.85],[0,4.5,.75],.42,.32),d([0,4.5,.75],[0,5.4,1.35],.32,.3),ee(t,"dragon",5.05,1.6,i,r);for(let m=0;m<9;m++)t.cyl(i,.14,.01,.42,0,3.1-Math.abs(m-2)*.25+(m<3?.5:0),.3-m*.28,6)});else if(b==="face"){let f=a/1.45,m=n("troll")?"troll":n("horned")?"horned":n("arden")?"woman":"bald";if(t.push(0,.3*f,0,0,f),ee(t,m,0,1,i,r,i),(n("beard")||n("dwarf"))&&t.loft(i,[[0,n("dwarf")?-.55:-.32,.2,.06,.05],[0,-.08,.2,.24,.14],[0,.16,.14,.3,.2],[0,.3,.05,.32,.22]],18,{fold:.09,n:11}),n("moustache")||n("dwarf"))for(let x of[-1,1])t.limb(i,[x*.02,.29,.38],[x*.38,.08,.26],.09,.02);if(n("ringlets"))for(let x of[-1,1])for(let y=0;y<7;y++)t.ball(i,.11,.11,.11,x*(.36+.04*(y%2)),.7-y*.14,.05);if(n("warts"))for(let x=0;x<14;x++)t.ball(i,.04,.04,.04,(c()-.5)*.5,.1+c()*.7,.3);!n("troll")&&!n("arden")&&t.loft(r,[[0,.7,-.05,.37,.38],[0,.86,-.06,.33,.34],[0,1,-.07,.1,.12]],18),t.pop()}else if(b==="feet"){let f=Math.min(a,12);for(let m of[-1,1]){let x=f/5;t.loft(i,[[m*1.6*x,.1*x,-1.4*x,.7*x,.55*x],[m*1.6*x,.2*x,0,.95*x,.7*x],[m*1.6*x,.05*x,1.8*x,1.1*x,.42*x],[m*1.6*x,-.05*x,2.6*x,.9*x,.2*x]],18,{axis:"z"});for(let y=0;y<5;y++)t.ball(i,.24*x,.24*x,.42*x,(m*1.6+(y-2)*.42)*x,.2*x,2.75*x);t.loft(i,[[m*1.6*x,.2*x,-.4*x,.85*x,.8*x],[m*1.6*x,1.5*x,-.5*x,.6*x,.65*x],[m*1.6*x,3.2*x,-.5*x,.75*x,.8*x],[m*1.6*x+.2*x*m,(m>0?3.9:5)*x,-.5*x,.8*x,.85*x]],16,{rough:.09})}t.box(r,f*1.3,f*.12,f*1.3,0,-f*.12,.1*f)}else if(b==="torso"){let f=a/7;t.push(0,1.2*f,0,.5,f,0,1.35),t.loft(i,[[0,-2.8,0,1.3,1],[0,-1,0,1.15,.85],[0,1.2,0,1.9,1.2],[0,2.6,0,1.8,.9],[0,3.1,0,.6,.55]],24,{rough:.05});for(let m of[-1,1])t.ball(i,.85,.65,.5,m*.75,1.5,.85);for(let m=0;m<9;m++)t.box(r,.55,1.6,.16,Math.sin(m*.7)*1.35,-3,Math.cos(m*.7)*1,-.1,m*.7);t.pop()}else if(b==="stump"){for(let f=0;f<2;f++){let m=f?.5:-.5,x=a/3;t.loft(i,[[m*x,0,0,.34*x,.42*x],[m*x,.6*x,0,.22*x,.26*x],[m*x,(f?1.8:2.6)*x,.02*x,.3*x,.32*x],[m*1.2*x,(f?2.1:2.9)*x,.05*x,.12*x,.1*x]],12,{rough:.16})}for(let f=0;f<9;f++)t.rock(i,.2+c()*.5,.2+c()*.3,.2+c()*.5,(c()-.5)*3.4,c()*.2,(c()-.2)*3,f+2)}else if(b==="gisant"){t.box(r,4.2,.4,7.6),t.box(i,3.6,1.8,7,0,.4),t.box(r,4,.3,7.4,0,2.2),t.push(0,2.9,-2.9,0,1,ge/2),t.loft(i,[[0,0,0,.5,.38],[0,1,0,.75,.42],[0,2.4,0,.55,.38],[0,4.4,0,.4,.3],[0,5,-.05,.42,.34]],20,{fold:.05,n:10}),ee(t,"man",4.85,1,i,r,i),t.pop();for(let f of[-.12,.12])t.limb(i,[f*4,3.2,-1.4],[f,3.5,-.8],.14,.1);t.box(i,1.4,.3,.9,0,2.45,-3.1)}else if(b==="labourpillar"){let f=a/10;t.cyl(i,2.1*f,2.1*f,.7*f,0,0,0,20),t.cyl(i,1.55*f,1.45*f,8.6*f,0,.7*f,0,28),t.cyl(i,1.6*f,2.2*f,.7*f,0,9.3*f,0,20);for(let m=0;m<4;m++){t.ring(r,1.56*f,.09*f,0,(1.2+m*2)*f,0,ge/2,0,30);for(let x=0;x<6;x++){let y=x*ge/3+m*.5;t.push(Math.sin(y)*1.5*f,(1.35+m*2)*f,Math.cos(y)*1.5*f,y,f*.27,0);let v=t.lo;t.lo=!0,Yt(t,Kt(["woman.armor.helm.spear.stab","troll.kilt.club.raise","woman.armor.raise","man.rags.fall","man.robe.point","woman.armor.helm.hammer.raise"][(x+m)%6]),6,{...s,g:(x+m)%2?"kilt":"armor"}),t.lo=v,t.pop()}}}else Yt(t,Kt("man.kilt"),a,{...s,g:"kilt"})}var Zt=Math.PI,Ma="#d2a53a",Qt="#7a4b26",_a=(t,e,a,s,n,i,r=.08)=>t.loft(e,[[0,n,i-r/2,a*.98,s*.98],[0,n,i+r/2,a,s]],36,{axis:"z"});function Al(t,e,a,s,n,i,r,c,h){if(t.push(a,s,n,i,r),h===1){t.ball(e,.42,.4,.34,0,0,0),t.ball(e,.2,.16,.42,0,-.12,.26);for(let b of[-1,1])t.box(e,.14,.62,.1,b*.24,.28,0,0,0,-b*.18),t.ball("#181210",.06,.05,.04,b*.17,.08,.3)}else if(h===2){t.ball(e,.36,.3,.3,0,0,0),t.loft(e,[[0,-.05,.2,.22,.16],[0,-.12,.85,.08,.06]],10,{axis:"z"});for(let b of[-1,1])t.ball("#e0b040",.07,.07,.05,b*.2,.18,.22)}else{t.ball(e,.34,.46,.24,0,0,0),t.ball(c,.38,.24,.27,0,.28,-.03),t.box(T(e,"#000",.15),.09,.24,.12,0,-.14,.22);for(let b of[-1,1])t.ball("#efe6d2",.09,.055,.04,b*.14,.07,.21),t.ball("#181210",.035,.035,.03,b*.14,.07,.245),t.box(c,.2,.05,.06,b*.14,.14,.21);t.box("#6a2a20",.2,.05,.05,0,-.24,.2)}t.pop()}function os(t,e,a){let{R:s,h:n,L:i,W:r,fire:c,lo:h}=a,b=(d,l)=>d+s()*(l-d),p=e.v||"";switch(e.t){case"block":t.box("#000000",.02,.02,.02,0,-3,0);break;case"heap":{t.t=1;for(let d=0;d<26;d++){let l=b(0,6.28),o=b(0,2.6),g=Math.max(.05,(2.6-o)*b(.1,.5));d%4===0?t.box("#6a4a2a",b(1.4,3),.16,b(.2,.6),Math.cos(l)*o,g,Math.sin(l)*o,b(-.5,.5),b(0,3),b(-.5,.5)):d%4===1?(t.t=2,t.ball(["#6a6c70","#8f6a34"][d%2],b(.25,.55),b(.12,.3),b(.25,.5),Math.cos(l)*o,g,Math.sin(l)*o),t.t=1):d%4===2?t.limb("#cfc5aa",[Math.cos(l)*o,g,Math.sin(l)*o],[Math.cos(l)*o+b(-.8,.8),g+b(-.1,.4),Math.sin(l)*o+b(-.8,.8)],.06,.05):(t.t=3,t.box("#5a3a24",b(.6,1.4),.12,b(.4,1),Math.cos(l)*o,g*.6,Math.sin(l)*o,b(-.4,.4),b(0,3)),t.t=1)}t.ring("#4a3424",.9,.1,b(-1,1),.5,b(-1,1),1.2,b(0,3),18);break}case"slumped":{let d=p==="woman"?"#b79a82":"#8a8472",l=p==="woman"?"#c8b8a0":"#5a4030";t.t=3,t.loft(l,[[0,.2,.5,.7,.4],[0,1,.2,.55,.34],[0,1.9,-.1,.66,.32],[0,2.3,-.2,.3,.24]],18),t.push(.1,2.3,-.15,.3,.95,.45,.3),ee(t,p==="woman"?"woman":"man",0,.9,d,"#20160e","#3a2618"),t.pop();for(let o of[-1,1])t.limb(l,[o*.35,.35,.5],[o*.7,.55,2.2],.28,.2,10),t.limb(p==="woman"?d:l,[o*.7,.55,2.2],[o*.6,.2,3.8],.2,.12,10),t.limb(l,[o*.6,1.9,-.1],[o*1,.9,.3],.18,.14,10),t.limb(d,[o*1,.9,.3],[o*.8,.2,1.3],.12,.08,8);t.t=0,t.loft("#4a0e0c",[[.3,.02,.8,1.2,.9],[.3,.06,.8,1,.7],[.3,.07,.8,.05,.05]],16);break}case"sconce":{t.t=2,t.box("#8f6a34",.5,.9,.12,0,-.3,0);for(let d of[-.45,.45])t.limb("#8f6a34",[0,0,0],[d,.35,.55],.08,.06),t.cyl("#8f6a34",.26,.14,.22,d,.45,.55,10),c(t,d,.58,.55,.42,.9);break}case"lilypool":{let d=i||30,l=r||6,o="#c8bfae";t.t=0;for(let g of[-1,1])t.box(o,d+1.6,.55,.8,0,0,g*(l/2+.4)),t.box(o,.8,.55,l,g*(d/2+.4),0,0);t.t=7,t.box("#173a36",d,.18,l),t.t=5;for(let g=0;g<(h?14:46);g++){let u=b(-d/2+.8,d/2-.8),f=b(-l/2+.8,l/2-.8),m=b(.35,.75);if(t.cyl(["#3f6a30","#52803a","#2f5a2c"][g%3],m,m,.05,u,.2,f,12),g%7===0){for(let x=0;x<6;x++)t.limb("#e8d8dc",[u,.22,f],[u+Math.cos(x)*.3,.55,f+Math.sin(x)*.3],.08,.01,5);t.ball("#e8c040",.1,.1,.1,u,.34,f)}}break}case"dais3":{let d=i||24,l=r||16,o=n||8,g="#8a2a22";t.t=0;for(let u=0;u<3;u++){let f=l-u*3.4;t.box(u%2?T(g,"#000",.15):g,d-u*3.4,o/3,f,0,u*o/3,-u*1.7),t.box(Ma,d-u*3.4,.16,.12,0,(u+1)*o/3-.2,f/2-u*1.7)}break}case"bigaltar":{let d="#a8231c";t.t=7,t.box(T(d,"#000",.35),6.6,.5,3.6),t.box(d,5.4,3,2.6,0,.5,0),t.box(T(d,"#fff",.05),6,.5,3,0,3.5,0),t.t=6,t.box("#ff3a24",4.2,.04,.1,0,4.02,.9),t.box("#ff3a24",4.2,.04,.1,0,4.02,-.9),t.ball("#7a120e",.42,.06,.42,-2.1,4.02,0),t.ball("#7a120e",1.1,.06,.5,-.6,4.02,0);for(let l of[-1,1])t.ball("#7a120e",1,.05,.18,1.1,4.02,l*.3);t.t=2;for(let l of[-2.4,2.4])for(let o of[-.95,.95])t.ring("#c87040",.24,.07,l,4.1,o);t.limb("#8a8e92",[-.6,4.1,1.1],[.3,4.12,1.15],.1,.02),t.limb("#3a5a30",[-1.1,4.1,1.1],[-.6,4.1,1.1],.1,.1),t.cyl("#4a9a6a",.2,.34,.55,1.7,4,-1.05,12);for(let l of[-2.6,2.6])t.t=0,t.cyl("#141014",.14,.14,.8,l,4,-1.1,8),c(t,l,4.85,-1.1,.16,.5);break}case"eyeoval":{let d=i||10,l=e.H||40,o=n||28;t.t=2;for(let g of[-d*.2,d*.2])t.cyl("#b08a3c",.08,.08,Math.max(.3,l-o-d*.34),g,o+d*.34,0,6);_a(t,Ma,d/2,d*.36,o,0,.5),t.t=6;for(let g of[-1,1]){t.push(0,0,g*.3),_a(t,"#f4f1e4",d*.44,d*.24,o,0,.08),_a(t,"#2f7a94",d*.15,d*.15,o,g*.08),_a(t,"#10141a",d*.07,d*.07,o,g*.14),t.t=2;for(let u=0;u<14;u++){let f=u/13,m=(f-.5)*d*.92,x=Math.sin(f*Zt);t.limb("#17202c",[m,o+x*d*.28,g*.08],[m+d*.07,o+Math.sin(Math.min(1,f+.077)*Zt)*d*.28,g*.08],.16,.16,6),u<13&&t.limb("#17202c",[m,o-x*d*.22,g*.08],[m+d*.07,o-Math.sin(Math.min(1,f+.077)*Zt)*d*.22,g*.08],.1,.1,6)}t.limb("#17202c",[-d*.08,o-d*.2,g*.1],[-d*.12,o-d*.32,g*.1],.2,.06),t.limb("#17202c",[d*.1,o-d*.2,g*.1],[d*.34,o-d*.3,g*.1],.18,.05),t.t=6,t.pop()}break}case"plinth":{let d=i||20,l=r||20,o=n||2;t.t=0,t.box("#2a272c",d,o*.5,l),t.box("#3a363c",d-1.6,o*.5,l-1.6,0,o*.5,0),t.box(Ma,d-1.6,.14,.08,0,o-.25,l/2-.8);break}case"captive":{let d="#b07a50";t.t=4;for(let o of[-1,1])t.limb(d,[o*.3,1.4,0],[o*.42,.2,.9],.28,.18,10),t.limb(d,[o*.42,.2,.9],[o*.35,.2,-.7],.18,.1,10);t.loft(d,[[0,1.3,0,.42,.3],[0,2.3,.15,.5,.3],[0,2.95,.35,.62,.3],[0,3.15,.4,.22,.2]],18),t.t=3,t.loft("#d8ccae",[[0,.9,.05,.52,.42],[0,1.55,0,.46,.34]],16),t.t=4;for(let o of[-1,1])t.limb(d,[o*.6,2.9,.38],[o*.75,1.9,.55],.15,.11,10),t.limb(d,[o*.75,1.9,.55],[o*.25,1.2,.9],.11,.07,8),t.t=2,t.ring("#5a5c60",.14,.05,o*.3,1.25,.85,0,0,12),t.limb("#5a5c60",[o*.3,1.2,.85],[o*.9,.15,-.6],.05,.05,5),t.t=4;t.push(0,3.2,.5,0,1,.35),t.ball(d,.3,.36,.3,0,.35,0),t.t=2;let l="#8f6a34";if(t.ball(l,.37,.28,.37,0,.55,0),p==="hawk"){t.ball(l,.26,.2,.24,0,.5,.28),t.limb(Ma,[0,.52,.42],[0,.3,.62],.1,.01);for(let o of[-1,1])t.ball("#181210",.06,.06,.04,o*.16,.57,.42)}else p==="ibis"?(t.ball("#d8d0bc",.34,.26,.34,0,.58,.04),t.limb("#d8d0bc",[0,.5,.3],[0,.3,.75],.09,.05),t.limb("#d8d0bc",[0,.3,.75],[0,-.05,.92],.05,.015)):(t.ring("#a02c20",.17,.06,0,1.05,0,0,0,14),t.box("#a02c20",.12,.34,.08,0,.66,.02),t.box("#a02c20",.46,.09,.08,0,.76,.04));t.pop();break}case"stall":{let d=["#8a3428","#38586a","#8a6a28"][+p.slice(-1)%3],l=p.startsWith("food");t.t=1,t.box("#6a4a2a",6,.25,2.4,0,2.6,.4);for(let o of[-2.8,2.8])for(let g of[-1,1.4])t.box("#5e4228",.22,g<0?7.4:6.4,.22,o,0,g);t.box("#5a3e24",5.6,2.6,.15,0,0,1.45),t.t=3;for(let o=0;o<6;o++)t.box(o%2?d:"#d8ccae",1.05,.12,3.2,-2.62+o*1.05,6.75,.15,.3);for(let o=0;o<11;o++){let g=-2.6+o*.52,u=b(-.1,.9);l?(t.t=4,o%3===0?t.cyl("#8a5a34",.34,.24,.3,g,2.85,u,10):t.ball(["#c88a3a","#a83a24","#6a8a30","#d8b060"][o%4],.24,.2,.24,g,3.02,u)):(t.t=o%2?2:3,o%3===0?t.cyl("#a5673f",.14,.26,b(.5,.9),g,2.85,u,10):o%3===1?t.box(["#5c3a78","#365a90","#a82a22"][o%3],.45,.3,.8,g,2.85,u,0,b(-.3,.3)):t.ball("#b08a3c",.2,.22,.2,g,3.05,u))}l&&(t.t=2,t.cyl("#34363a",.7,.55,.7,-3.9,1.2,.5,14),t.t=6,c(t,-3.9,.1,.5,.7,1.1)),t.t=1,t.cyl("#6a4a2a",.7,.7,1.8,3.9,0,.4,12);break}case"stonebench":{let d=i||8;t.t=0;for(let l of[-d/2+.7,0,d/2-.7])t.box("#8a8070",.9,1.35,1.3,l,0,0);t.box("#a89c86",d,.42,1.7,0,1.35,0);break}case"wallizard":{let d=["#5f8a3a","#8a9a40","#3f7a68"][+p%3];t.t=4,t.push(0,0,.12,0,1,0,(+p-1)*1.1),t.loft(d,[[0,-.55,0,.06,.05],[0,0,.03,.2,.11],[0,.45,.02,.15,.09],[0,.62,.02,.06,.05]],10),t.ball(d,.14,.2,.09,0,.74,.04),t.limb(d,[0,-.5,0],[.28,-1.15,0],.06,.01,5),t.limb(d,[.28,-1.15,0],[.12,-1.5,0],.025,.006,5);for(let l of[-1,1])for(let o of[-.28,.36])t.limb(d,[l*.14,o,.02],[l*.42,o+.06,0],.045,.03,5),t.limb(d,[l*.42,o+.06,0],[l*.5,o+.26,0],.03,.012,5);t.pop();break}case"padchair":{t.t=1;for(let d of[-1.4,1.4])for(let l of[-1.2,1.2])t.box("#5e4228",.3,2,.3,d,0,l);t.box("#6a4a2a",3.2,.4,2.8,0,1.6,0),t.box("#6a4a2a",3.2,3.6,.3,0,2,-1.3);for(let d of[-1.45,1.45])t.box("#6a4a2a",.3,.3,2.6,d,3.1,0);t.t=3,t.box("#7a2a34",2.7,.55,2.3,0,2,.1),t.box("#7a2a34",2.6,2.4,.4,0,2.7,-1.05);break}case"podium":{t.t=0,t.box("#8a7a64",5,.8,4),t.box("#a89878",3.6,.6,2.8,0,.8,0),t.box("#a89878",2.4,2.4,.5,0,1.4,1),t.t=2,t.box(Ma,2.6,.18,.7,0,3.8,1);for(let d of[-2.4,2.4])t.limb("#b08a3c",[d,0,.6],[d,4.4,.6],.18,.18,10),t.limb("#b08a3c",[d,4.4,.6],[d*.85,4.9,1.2],.18,.18,10),t.loft("#c89c44",[[d*.85,4.9,1.2,.18,.18],[d*.7,5,2,.34,.34],[d*.66,5.05,2.5,.75,.75]],16,{axis:"z"});break}case"facepillar":{let d=i||10,l=n||60,o=d/2,g="#8a7a66";t.t=0,t.loft(g,[[0,-1,0,o*1.18,o*1.18],[0,1.2,0,o*.98,o*.98],[0,l*.5,0,o*.9,o*.9],[0,l-1.5,0,o*.98,o*.98],[0,l+.5,0,o*1.25,o*1.25]],30,{rough:.03});let u=["#c49470","#d0a680","#a9764e","#b89068","#7a8a52","#9a8a76","#b8a890"],f=["#a8381c","#b84420","#8a2a14"],m=h?8:16,x=0;for(let y=0;y<m;y++){let v=2.2+y*((Math.min(l,34)-2.2)/m)*(y>m*.7?1.25:1),M=h?7:11;if(v>l-2)break;for(let _=0;_<M;_++){x++;let w=(_+y%2*.5+b(-.2,.2))/M*Zt*2,E=x%9===0,A=E?3:b(.75,1.9),I=o*.93+A*.08,S=x%7===3?1:x%11===5?2:0;Al(t,u[x*5%7],Math.sin(w)*I,v+b(-.3,.3),Math.cos(w)*I,w,A,f[x%3],S)}}break}case"crag":{let d=n||8,l="#756c62";t.t=0,t.loft(l,[[0,-.6,0,d*.3,d*.27],[b(-.3,.3),d*.28,b(-.3,.3),d*.2,d*.22],[b(-.6,.6),d*.58,b(-.6,.6),d*.15,d*.13],[b(-.7,.7),d*.84,b(-.5,.5),d*.11,d*.1],[b(-.7,.7),d,b(-.5,.5),.15,.15]],11,{rough:.3});for(let o=0;o<7;o++){let g=b(0,6.28),u=d*b(.22,.36),f=b(.5,1.3);t.rock(T(l,"#000",b(0,.2)),f,f*.8,f,Math.cos(g)*u,f*.4,Math.sin(g)*u,o)}break}case"wainscot":{let d=i||6,l=n||10;t.t=1,t.box(Qt,d,l,.25,0,0,0),t.box(T(Qt,"#000",.35),d,.7,.42,0,0,.05);for(let o of[3.2,l-.45])t.box(T(Qt,"#fff",.12),d,.45,.46,0,o,.05);for(let o of[-d/2+.16,0,d/2-.16])t.box(T(Qt,"#000",.2),.32,l-.5,.38,o,0,.04);if(!h)for(let o of[-d/4,d/4])t.box(T(Qt,"#fff",.07),d*.32,2,.34,o,.9,.02),t.box(T(Qt,"#fff",.07),d*.32,l-5.2,.34,o,4.3,.02);break}case"rib":{let d=i||30,l=e.H||25,o=n||15,g=h?10:24,u="#b4ab9a";t.t=0;let f=m=>[(m-.5)*(d-.6),o+(l-o-.35)*Math.pow(Math.sin(Zt*m),.75),0];for(let m=0;m<g;m++)t.limb(u,f(m/g),f((m+1)/g),.42,.42,8);for(let m of[-1,1]){t.box(u,.9,o-9.8,.8,m*(d/2-.45),9.8,0),t.box(T(u,"#fff",.1),1.5,.6,1.3,m*(d/2-.6),o-.5,0);for(let x=0;x<g/2;x++){let y=x/(g/2),v=M=>{let _=f(m<0?M/2:1-M/2);return[_[0],_[1],m*7*M]};t.limb(u,v(y),v((x+1)/(g/2)),.24,.24,6),t.limb(u,[v(y)[0],v(y)[1],-v(y)[2]],[v((x+1)/(g/2))[0],v((x+1)/(g/2))[1],-v((x+1)/(g/2))[2]],.24,.24,6)}}t.ball(T(u,"#fff",.15),.8,.55,.8,0,l-.55,0);break}case"wallhole":{let d=i||3;t.t=6,t.push(0,0,.12),_a(t,"#050404",d/2,d/2,0,0,.1),t.pop(),t.t=0,t.ring("#6a6258",d/2,.28,0,0,.15,0,0,22);break}case"smashed":{let d="#d8d2c4";t.t=0,t.box(d,3.2,.7,3.2),t.box("#77767a",.9,1.3,.8,-.4,.7,0);for(let o=0;o<22;o++){let g=b(.2,.8);t.rock(o%3?"#77767a":d,g,g*.7,g*.8,b(-2.6,2.6),g*.3,b(-.6,3.4),o)}t.ball(d,.55,.5,.55,1.2,.5,2.2),t.t=2;let l=[.2,.9,2.6];t.ball("#b08a3c",.2,.2,.2,...l);for(let o of[-.7,.7])t.limb("#b08a3c",l,[l[0]+o,.15,l[2]+1.2],.09,.03);break}case"carvedcol":{let d=n||20,l="#d6ccb8";t.t=0,t.box("#9a8a78",2.4,.5,2.4),t.loft(l,[[0,.5,0,.85,.85],[0,d*.5,0,.72,.72],[0,d-1,0,.68,.68]],20);for(let o=0;o<7;o++){let g=2+o*(d-4.6)/6;if(t.ring("#a8453a",.82,.1,0,g,0),!h&&o<6)for(let u=0;u<8;u++){let f=u*Zt/4+o*.4;t.ball(T(l,"#000",.12),.17,.55,.13,Math.sin(f)*.74,g+1.2,Math.cos(f)*.74,1,0,f)}}t.box(l,2.2,.5,2.2,0,d-.6,0);break}case"sunken":{let d=i||26,l=r||24;t.t=0;for(let o of[-1,1])t.box("#5a1a1c",d,.28,1.4,0,0,o*l/2),t.box("#5a1a1c",1.4,.28,l,o*d/2,0,0);t.t=7,t.box("#2a1014",d-1.4,.05,l-1.4),t.t=3,t.box("#9a1c22",d+12,.03,5,0,.02,l/2+3.2),t.box("#9a1c22",d+12,.03,5,0,.02,-l/2-3.2),t.box("#9a1c22",5,.03,l+1.4,d/2+3.2,.02,0),t.box("#9a1c22",5,.03,l+1.4,-d/2-3.2,.02,0);break}case"silkbed":{let d=i||12,l=r||7;t.t=1,t.box("#3a1c18",d,1.1,l),t.t=3,t.box("#b01e28",d-.5,.55,l-.5,0,1.1,0),t.box("#b01e28",d-.3,1,.2,0,.5,l/2);for(let o=0;o<8;o++){let g=b(-d/2+1.2,d/2-1.2),u=o<5?-l/2+1.1:b(-l/4,l/3);t.ball(o%3?"#c22a30":"#8a121c",b(.7,1.1),.42,b(.5,.8),g,1.95,u,2,0,b(0,3))}break}case"colossus":{let d=n||30,l=d/30,o="#b9ab8c",g=T(o,"#000",.18);t.t=0,t.push(0,0,0,0,l),t.box(g,20,2.5,20),t.box(o,15,9,11,0,2.5,-3.5),t.box(o,15,17,3.4,0,11.5,-7.6);for(let u of[-1,1])t.box(g,2.4,3.2,12,u*8.6,11.5,-2.6),t.box(o,2.4,9,2.8,u*8.6,2.5,2);for(let u of[-1,1])t.loft(o,[[u*3.2,13.6,-4,2.9,2.2],[u*3.3,13.4,1,2.6,2],[u*3.4,13,4.6,2.3,2]],20,{axis:"z"}),t.loft(o,[[u*3.4,2.5,5,2.4,1.7],[u*3.4,7,4.9,2.1,1.7],[u*3.4,13.6,4.4,2.6,2.2]],20),t.box(o,3.4,1.4,4.6,u*3.4,2.5,7);t.loft(o,[[0,3,4.2,6.2,1.9],[0,9,3.6,5.6,1.8],[0,13,3.2,5.2,1.6]],28,{fold:.07,n:14}),t.loft(o,[[0,11.5,-3.6,6.4,3.6],[0,16,-4,5.4,3.2],[0,21,-4.2,6.6,3.4],[0,25,-4.4,6.8,3],[0,26.6,-4.4,3,2.4],[0,27.4,-4.4,2,1.9]],32,{fold:.025,n:12});for(let u of[-1,1])t.ball(o,2.4,2,2.3,u*6.4,24.6,-4.2),t.limb(o,[u*6.8,24.4,-4],[u*7.2,17,-2.6],2,1.5,16),t.limb(o,[u*7.2,17,-2.6],[u*4.4,15.8,2.2],1.5,1.05,16),t.rock(g,1.05,.9,.5,u*4.3,15.8,2.7,u+3);t.rock(g,2.1,.7,1.8,0,27.6,-4.4,9);for(let u=0;u<9;u++){let f=b(.6,1.6);t.rock(o,f,f*.7,f,b(-11,11),2.6+f*.3*(u%2),b(9,13),u+2)}t.pop();break}default:return!1}return!0}var cs={wood:"#7a5634",oak:"#6e4a2a",ebony:"#2c2422",stone:"#8f8a7f",marble:"#d9d4c8",granite:"#77767a",basalt:"#3c3c42",obsidian:"#1f1d26",limestone:"#c2b596",sandstone:"#b99a68",alabaster:"#e8dfce",porphyry:"#6a3440",slate:"#545a62",onyx:"#26232a",jade:"#5a9a78",bronze:"#8f6a34",brass:"#b08a3c",copper:"#a5623a",iron:"#55575c",steel:"#8a9098",gold:"#d2a53a",silver:"#b8bcc2",lead:"#60646c",bone:"#d9d0b8",ivory:"#e6dcc0",crystal:"#a9cfe0",glass:"#a9c8c8",clay:"#a5673f",leather:"#6a4426",cloth:"#7a3b36",metal:"#7a7c80",ceramic:"#b07a52",wicker:"#a5834e"},hs={red:"#9a3226",crimson:"#8a1e26",scarlet:"#a82a22",green:"#48703a",blue:"#365a90",azure:"#4a86b8",purple:"#5c3a78",violet:"#5c3a78",yellow:"#c8a63e",golden:"#c89a34",gold:"#c89a34",gilded:"#c89a34",black:"#24222a",white:"#e4ded0",grey:"#85858a",gray:"#85858a",brown:"#6a4a2e",orange:"#b8682a",pink:"#c08a8a",silver:"#b8bcc2",bronze:"#8f6a34",ochre:"#b8863a"},de=(t,e)=>cs[t.mt]||hs[t.co]||cs[e]||e,Me=(t,e)=>hs[t.co]||e;var ls={wood:1,oak:1,ebony:1,wicker:1,bronze:2,brass:2,copper:2,iron:2,steel:2,gold:2,silver:2,lead:2,metal:2,crystal:7,glass:7,jade:7,obsidian:7,leather:4,cloth:3},Tl={table:1,desk:1,chair:1,bench:1,workbench:1,bookcase:1,shelf:1,cabinet:1,chest:1,bed:1,bunk:1,barrel:1,crate:1,rack:1,ladder:1,boat:1,cart:1,gong:1,tree:1,bedroll:3,sack:3,rug:3,tapestry:3,banner:3,drape:3,tent:3,straw:5,nest:5,reeds:5,shrub:5,plant:5,lichen:5,web:3,cauldron:2,brazier:2,torch:1,candle:2,lantern:2,anvil:2,manacles:2,lever:2,crank:2,portcullis:2,cage:2,coins:2,spike:2,machine:2,tank:2,mirror:2,orb:7,crystal:7,mushroom:4,egg:4};function bi(t,e=!1){let a=new Vt(e),s=Wt(Math.abs(Math.round(t.x*7+t.z*13))%3+11),n=Math.round((t.h||0)*2)/2,i=Math.round((t.L||0)*2)/2,r=Math.round((t.W||0)*2)/2,c="#8f8a7f",h=de(t,"wood"),b=T(h,"#000",.3),p=(l,o)=>l+s()*(o-l);a.t=ls[t.mt]??Tl[t.t]??0;let d=a.t;if(os(a,t,{R:s,h:n,L:i,W:r,fire:$t,lo:e}))return a.geo();switch(t.t){case"pilaster":{let l=t.c?"#"+new pe(`rgb(${t.c.join(",")})`).getHexString():"#8f8a7f",o=n||10;if(a.t=0,a.box(l,2.3,.5,.95,0,0,.3),a.box(T(l,"#fff",.06),2.05,.35,.8,0,.5,.25),a.box(l,1.7,o-2,.6,0,.85,.2),!e)for(let g of[-.45,0,.45])a.box(T(l,"#000",.16),.16,o-3.4,.66,g,1.5,.2);a.box(T(l,"#fff",.06),2,.4,.8,0,o-1.2,.25),a.box(l,2.4,.8,1.05,0,o-.8,.3);break}case"globe":{let l=t.co||"#fff0c8",o=t.H||10;a.t=2,a.cyl("#8f6a34",.03,.03,Math.max(.2,o-n-.5),0,n+.5,0,6),a.cyl("#8f6a34",.22,.1,.2,0,n+.42,0,10),a.t=6,a.ball(l,.48,.48,.48,0,n,0),a.t=2,a.ring("#8f6a34",.5,.035,0,n,0,Math.PI/2,0,20);break}case"column":{let l=de(t,{fused:"#c9ccd2",dark:"#6c6a72",pebbled:"#5f6858",carved:"#a58a66",cave:"#756c62"}[t.st]||"limestone"),o=n||10,g=T(l,"#000",.1),u=T(l,"#fff",.08);if(t.br){a.box(g,2.3,.5,2.3),a.loft(l,[[0,.4,0,1,1],[0,.8,0,.92,.92],[0,o*.7,0,.88,.88],[.05,o*.78,.05,.8,.84],[.2,o*.84,.12,.5,.6],[.3,o*.87,.2,.15,.2]],32,{fold:.025,n:16});for(let x=0;x<4;x++)a.rock(l,.45,.35,.4,Math.cos(x*1.7)*1.5,.25,Math.sin(x*1.7)*1.5,x+1);break}if(t.st==="cave"){let x=[];for(let y=0;y<=10;y++){let v=y/10,M=.62+1.05*Math.pow(Math.abs(v-.52)*2,2.2);x.push([Math.sin(v*5)*.12,o*v,Math.cos(v*4)*.12,M,M*.94])}a.loft(l,x,18,{rough:.16});break}a.box(g,2.15,.38,2.15),a.loft(g,[[0,.38,0,1.02,1.02],[0,.5,0,1.08,1.08],[0,.62,0,1.02,1.02],[0,.7,0,.9,.9],[0,.8,0,.94,.94],[0,.9,0,.86,.86]],28);let f=o-1.7,m={fold:.03,n:16,open:1};a.loft(l,[[0,.85,0,.82,.82],[0,o*.35,0,.84,.84],[0,f,0,.72,.72]],e?16:48,m),a.loft(u,[[0,f-.1,0,.78,.78],[0,f+.05,0,.8,.8],[0,f+.15,0,.74,.74]],24),a.loft(u,[[0,f+.12,0,.72,.72,0],[0,f+.5,0,.76,.76,.03],[0,f+.95,0,.92,.92,.06],[0,f+1.22,0,1.14,1.14,.08],[0,f+1.3,0,1.08,1.08,.06]],e?16:40,{n:8}),a.box(g,2.2,.45,2.2,0,o-.45,0);break}case"tree":{let l=t.v||"oak",o={birch:"#c9c4b4",dead:"#6e6558",pine:"#5b4433"}[l]||"#5d4a36",g=l==="pine"?32:l==="birch"?24:25,u={oak:0,maple:0,birch:1,pine:2}[l];if(a.t=1,l==="pine"){a.loft(o,[[0,-.8,0,1.3,1.3,.12],[0,.6,0,.85,.85,.08],[.1,g*.4,0,.6,.6],[0,g*.93,.1,.08,.08]],10,{n:5}),a.t=5;let E=["#3c5a34","#466640","#33502e"];for(let A=0;A<(e?7:13);A++){let I=A/(e?7:13),S=5+I*(g-5),D=7.4*(1-I)+.7,N=e?4:Math.round(8-I*3);for(let F=0;F<N;F++){let L=F/N*6.283+A*1.1+p(-.2,.2),P=D*p(.85,1.1);!e&&I<.8&&(a.t=1,a.limb(o,[0,S+.3,0],[Math.sin(L)*P*.7,S-.5,Math.cos(L)*P*.7],.1,.04),a.t=5),a.leaf(E[(A+F)%3],2,Math.sin(L)*P*.55,S-P*.1,Math.cos(L)*P*.55,P*(e?1.6:1.05),P*1.15,L,-1.15-p(0,.25),0,0,S-5,0)}}for(let A=0;A<2;A++)a.leaf(E[0],2,0,g-.4,0,2.4,3.6,A*1.57,0,0,0,g-6,0);break}let f=l==="birch"?.62:1.15,m=[p(-.9,.9),p(-.9,.9)],x=g*(l==="birch"?.5:.36),y=[m[0],x,m[1]];if(a.loft(o,[[0,-1,0,f*1.9,f*1.9,.22],[0,.1,0,f*1.45,f*1.4,.16],[m[0]*.1,1.4,m[1]*.1,f,f,.07],[m[0]*.45,x*.55,m[1]*.5,f*.82,f*.8,.04],[...y,f*.7,f*.68,.02]],14,{n:5,twist:.15}),l==="birch"&&!e)for(let E=0;E<12;E++){let A=E*2.4,I=1.5+E*.85,S=I/x;a.box("#2e2a26",.45,.09,.05,m[0]*S*.9+Math.sin(A)*f*.84,I,m[1]*S*.9+Math.cos(A)*f*.84,0,A)}let v=l==="dead"?6:l==="birch"?7:6,M={oak:["#5f7d3a","#6d8b42","#527034"],maple:["#7f9040","#8f9a48","#6c823a"],birch:["#8ba65a","#9ab265","#7a964c"]}[l],_=[],w=[m[0],g*.72,m[1]];for(let E=0;E<=v;E++){let A=E===v,I=E*6.283/v+p(-.35,.35),S=A?p(0,1.5):p(4.6,7)*(l==="birch"?.72:1),D=A?g*.84:g*p(.52,.8),N=[y[0]+Math.cos(I)*S*.45,x+(D-x)*.55+.6,y[2]+Math.sin(I)*S*.45],F=[y[0]+Math.cos(I)*S,D,y[2]+Math.sin(I)*S],L=f*.42;if(a.limb(o,[y[0],x-.4-E%3*.5,y[2]],N,L,L*.66,7),a.limb(o,N,F,L*.66,L*.3,6),_.push(F),!e)for(let P=0;P<(l==="dead"?4:2);P++){let z=I+(P%2?.9:-.8)+p(-.2,.2),k=P<2?N:F,O=[k[0]+Math.cos(z)*S*.42,k[1]+p(1.2,3.4),k[2]+Math.sin(z)*S*.42];if(a.limb(o,k,O,L*.36,L*.1,5),l!=="dead")_.push(O);else for(let C of[-.5,.5])a.limb(o,O,[O[0]+Math.cos(z+C)*1.4,O[1]+p(.5,1.6),O[2]+Math.sin(z+C)*1.4],.05,.015)}}if(M){a.t=5;let E=e?5:9;_.forEach((A,I)=>{let S=(e?3.4:2.7)*(l==="birch"?.8:1);for(let D=0;D<E;D++){let N=1-2*(D+.5)/E,F=Math.sqrt(1-N*N)*S,L=D*2.4+I,P=A[0]+Math.cos(L)*F,z=A[1]+.8+N*S*.72,k=A[2]+Math.sin(L)*F,O=p(3,4.2)*(e?1.5:1)*(l==="birch"?.85:1);a.leaf(M[(I+D)%3],u,P,z,k,O,O,L+p(-.6,.6),p(-.9,.5),p(0,6),w[0],w[1]-3,w[2])}})}break}case"shrub":{let l=["#6d8644","#7f944e","#5d7638","#8c9654"];if(a.t=1,!e)for(let o=0;o<6;o++)a.limb("#5d4a36",[0,-.2,0],[p(-1,1),p(.7,1.6),p(-1,1)],.07,.025);a.t=5;for(let o=0;o<(e?9:26);o++){let g=o*2.4,u=Math.sqrt(o/(e?9:26))*1.7,f=p(1.2,1.9)*(e?1.5:1);a.leaf(l[(o+Math.floor(s()*2))%4],o%3?1:0,Math.cos(g)*u,1.5-u*.45+p(-.3,.3),Math.sin(g)*u,f,f,g+p(-.5,.5),p(-.8,.4),p(0,6),0,-.4,0)}break}case"reeds":{let l=["#8c9a54","#a3a266","#75864a"];for(let o=0;o<(e?4:11);o++)a.leaf(l[o%3],3,p(-1.4,1.4),-.8,p(-1.4,1.4),p(2,3),p(3.4,5.8),p(0,3),p(-.1,.1),0,0,-6,0);for(let o=0;o<(e?2:5);o++){let g=p(-1.4,1.4),u=p(-1.4,1.4),f=p(3.4,5.4);a.limb(l[2],[g,-.8,u],[g,f,u],.035,.025),a.loft("#5e4228",[[g,f,u,.04,.04],[g,f+.1,u,.12,.12],[g,f+.75,u,.12,.12],[g,f+.85,u,.03,.03]],9)}break}case"statue":{let l=n||7;if(t.v&&/[.#]/.test(t.v)){fi(a,t.v,l,t.mt);break}if(t.br){let u=de(t,"stone"),f=Math.min(1.6,l*.16),m=Math.min(3.4,l*.42);a.box(T(u,"#000",.2),m,f,m);for(let x of[-1,1])a.cyl(u,.16*l/5,.12*l/5,l*(x>0?.28:.4),x*.3*l/6,f,0,10);for(let x=0;x<6;x++)a.rock(u,p(.25,.6),p(.2,.45),p(.25,.55),p(-1.9,1.9),.2,p(1,2.1),x);break}let o=t.v||"man";fi(a,{man:"man.kilt",soldier:"man.armor.helm.spear",king:"man.robe.crown.staff",priest:"man.robe.hat.staff",woman:"woman.gown",frog:"#salamander",baboon:"#baboon.sit",snake:"#snake",lion:"lion.kilt",dragon:"#dragon",horned:"demon.kilt",croc:"croc.kilt",horse:"#antelope",goat:"goat.kilt"}[o]||`${o}.kilt${o==="ibis"?".ankh":""}`,l,t.mt||"limestone");break}case"altar":{let l=de(t,"stone"),o=i||6,g=r||3,u=T(l,"#000",.15);if(a.box(u,o,.32,g),a.box(u,o*.92,.24,g*.9,0,.3,0),a.box(l,o*.8,1.9,g*.76,0,.52,0),!e)for(let f of[-1,1])for(let m=0;m<4;m++)a.box(T(l,"#000",.28),o*.15,1.3,.06,(m-1.5)*o*.19,.8,f*(g*.38+.01));a.box(T(l,"#fff",.03),o*.9,.2,g*.88,0,2.42,0),a.box(T(l,"#fff",.06),o,.5,g,0,2.62,0);for(let f of[-1,1])for(let m of[-1,1])a.loft(T(l,"#fff",.06),[[f*o*.46,3.1,m*g*.44,.16,.16],[f*o*.47,3.3,m*g*.45,.12,.12],[f*o*.49,3.45,m*g*.47,.02,.02]],8);t.br&&(a.rock(l,o*.16,.4,g*.25,o*.5,.3,g*.7,3),a.rock(l,.5,.3,.4,o*.3,.25,g*.85,5));break}case"sarcophagus":{let l=de(t,"stone"),o=i||7,g=r||3.2,u=T(l,"#fff",.08),f=T(l,"#000",.2);if(a.box(f,o*1.02,.36,g*1.03),a.box(l,o*.92,1.75,g*.86,0,.36,0),a.box(f,o*.95,.2,g*.9,0,2.05,0),!e)for(let x of[-1,1])for(let y=0;y<5;y++)a.box(T(l,"#000",.25),o*.12,1.15,.06,(y-2)*o*.17,.62,x*(g*.43+.01));a.push(t.br?o*.12:0,2.24,t.br?g*.3:0,t.br?.3:0),a.box(u,o*.95,.3,g*.9),a.push(0,.28,0,Math.PI/2);let m=g*.3;if(a.loft(u,[[0,.1,o*.4,m*.5,.3],[0,.1,o*.34,m*.55,.34],[0,.12,o*.1,m*.8,.42],[0,.14,-o*.1,m*1.02,.48],[0,.1,-o*.2,m*1.1,.42],[0,.1,-o*.24,m*.5,.3]],18,{axis:"z"}),a.ball(u,m*.5,.5,m*.56,0,.22,-o*.32),a.loft(T(u,"#000",.1),[[0,.05,-o*.24,m*.78,.3],[0,.15,-o*.32,m*.72,.48],[0,.1,-o*.4,m*.55,.35]],14,{axis:"z",fold:.05,n:16}),!e){for(let x of[-1,1])a.limb(u,[x*m*.85,.4,-o*.16],[-x*m*.25,.6,-o*.02],.13,.11);a.limb(T(u,"#000",.2),[m*.2,.6,0],[m*.55,.62,-o*.16],.05,.05)}a.pop(),a.pop();break}case"throne":{let l=de(t,"stone"),o=T(l,"#000",.15);a.box(T(l,"#000",.2),5.2,.32,4.4),a.box(T(l,"#000",.2),4.4,.3,3.7,0,.3,0),a.box(l,3,1.5,2.4,0,.58,-.2),a.box(l,3,5.2,.5,0,.6,-1.5),a.loft(l,[[-1.4,5.8,-1.5,.1,.24],[-.9,6.35,-1.5,.1,.24],[0,6.75,-1.5,.16,.25],[.9,6.35,-1.5,.1,.24],[1.4,5.8,-1.5,.1,.24]],8),a.box(T(l,"#fff",.05),2.2,3,.1,0,2.5,-1.2),a.t=2,a.ring("#b08a3c",.55,.07,0,4.4,-1.12,0),a.ball("#d2a53a",.26,.26,.08,0,4.4,-1.12),a.t=d;for(let g of[-1,1])a.box(o,.5,1.2,2.3,g*1.42,2.05,-.25),a.loft(o,[[g*1.42,3.28,-1.2,.27,.14],[g*1.42,3.3,.6,.27,.15],[g*1.42,3.3,.95,.33,.24],[g*1.42,3.3,1.1,.2,.14]],12,{axis:"z"}),a.box(o,.55,.25,.6,g*1.42,.56,.95),a.loft(l,[[g*1.4,5.75,-1.5,.3,.3],[g*1.4,6.05,-1.5,.16,.16],[g*1.4,6.35,-1.5,.27,.27],[g*1.4,6.6,-1.5,.22,.22],[g*1.4,6.68,-1.5,.04,.04]],14);a.t=3,a.loft("#8a2e2a",[[0,2.06,-.15,1,.92],[0,2.18,-.15,1.08,1],[0,2.32,-.15,.95,.87],[0,2.36,-.15,.3,.3]],20,{sq:.5});break}case"dais":{let l=de(t,c),o=i||10,g=r||i||6;i&&!r?(a.cyl(T(l,"#000",.1),o/2,o/2,.5,0,0,0,20),a.cyl(l,o*.4,o*.4,.4,0,.5,0,20)):(a.box(T(l,"#000",.1),o,.5,g),a.box(l,o*.82,.4,g*.8,0,.5,0));break}case"pedestal":{let l=de(t,"stone");a.box(T(l,"#000",.15),2,.4,2),a.box(l,1.4,2.4,1.4,0,.4,0),a.box(l,1.9,.35,1.9,0,2.8,0);break}case"obelisk":{let l=de(t,"granite"),o=T(l,"#000",.15);if(a.box(o,3,.35,3),a.box(o,2.5,.4,2.5,0,.34,0),a.cyl(l,1.25,.84,7,0,.72,0,4,0,Math.PI/4),a.cyl(T(l,"#d2a53a",.4),.86,.02,1.05,0,7.7,0,4,0,Math.PI/4),!e)for(let g=0;g<4;g++){let u=g*1.5708;a.push(0,0,0,u);for(let f=0;f<7;f++)a.box(T(l,"#000",.35),.16+f*7%3*.12,.1+f%3*.1,.05,(f*5%3-1)*.16,1.6+f*.78,.845-f*.034,-.042);a.pop()}break}case"fountain":case"basin":case"well":case"pool":{let l=de(t,"stone"),o=i?i/2:{fountain:4,basin:1.8,well:2.4,pool:4}[t.t],g={fountain:1.8,basin:2.6,well:2.6,pool:.7}[t.t];if(a.loft(l,[[0,0,0,o*(t.t==="basin"?.5:1.08),o*(t.t==="basin"?.5:1.08)],[0,.25,0,o*(t.t==="basin"?.42:1.06),o*(t.t==="basin"?.42:1.06)],[0,.3,0,o*(t.t==="basin"?.34:1),o*(t.t==="basin"?.34:1)],[0,g*.55,0,o*(t.t==="basin"?.36:.98),o*(t.t==="basin"?.36:.98)],[0,g-.22,0,o*1,o*1],[0,g-.08,0,o*1.09,o*1.09],[0,g+.12,0,o*1.09,o*1.09],[0,g+.18,0,o*1.03,o*1.03],[0,g+.12,0,o*.94,o*.94],[0,g-.1,0,o*.93,o*.93]],32,{open:1}),a.t=7,a.cyl(t.t==="well"?"#0a0c10":Me(t,"#33606a"),o*.93,o*.93,.05,0,g-.06,0,18),a.t=d,t.t==="fountain"&&(a.loft(l,[[0,g-.1,0,.75,.75],[0,g+.3,0,.5,.5],[0,g+1.1,0,.34,.34],[0,g+1.5,0,.5,.5],[0,g+1.9,0,.32,.32],[0,g+2.4,0,.5,.5],[0,g+2.65,0,1.45,1.45,.04],[0,g+2.85,0,1.6,1.6,.04],[0,g+2.8,0,1.45,1.45,.03],[0,g+2.62,0,.5,.5]],28,{n:12}),a.loft(l,[[0,g+2.6,0,.28,.28],[0,g+3.2,0,.18,.18],[0,g+3.5,0,.32,.32],[0,g+3.8,0,.05,.05]],14)),t.t==="well"){for(let u of[-1,1])a.box("#5e4228",.3,6.4,.3,u*o,0,0);a.cyl("#5e4228",.18,.18,o*2,0,6.2-o,0,6,0,0,Math.PI/2)}break}case"table":{let l=i||6,o=r||3;a.box(h,l,.25,o,0,2.4,0,t.br?.12:0,0,t.br?.14:0);for(let g of[-1,1])for(let u of[-1,1])(!t.br||g+u<2)&&a.box(b,.3,2.4,.3,g*(l/2-.35),0,u*(o/2-.3));s()>.4&&(a.cyl("#8a8e92",.22,.25,.5,l*.2,2.65,.2,6),a.cyl("#a5673f",.5,.6,.1,-l*.2,2.65,-.3,8));break}case"desk":a.box(h,i||5,.25,r||2.4,0,2.5,0),a.box(b,1.3,2.5,2,-1.6,0,0),a.box(b,.3,2.5,2,2.1,0,0),a.box("#d8ccae",.9,.05,1.2,.4,2.76,.2,0,.2),a.cyl("#222",.12,.1,.25,1.4,2.75,-.4,6);break;case"chair":if(t.br){a.box(h,1.5,.18,1.5,0,.3,0,1.3,.3),a.box(h,1.5,1.8,.18,.6,.1,-.6,-1.4);break}a.box(h,1.5,.18,1.5,0,1.5,0),a.box(h,1.5,2,.16,0,1.6,-.68);for(let l of[-1,1])for(let o of[-1,1])a.box(b,.16,1.5,.16,l*.6,0,o*.6);break;case"bench":a.box(de(t,"wood"),i||5.6,.3,1.3,0,1.4,0);for(let l of[-2.1,2.1])a.box(b,.35,1.4,1.1,l,0,0);break;case"workbench":a.box(h,i||6.6,.35,r||2.4,0,2.7,0);for(let l of[-2.8,2.8])for(let o of[-.8,.8])a.box(b,.35,2.7,.35,l,0,o);a.box("#8a8e92",.9,.2,.3,1,3.05,.3,0,.6),a.box("#5e4228",.2,.2,1.1,1.4,3.05,0,0,.6),a.cyl("#a9c8c8",.3,.12,.8,-1.5,3.05,-.3,7),a.box("#55575c",.8,.7,.7,-2.4,3.05,.2);break;case"bookcase":case"shelf":{let l=t.t==="shelf"?4:4.8;a.box(b,l,7,.2,0,0,-.5);for(let o of[-1,1])a.box(h,.22,7,1.1,o*l/2,0,0);for(let o=0;o<5;o++){let g=o*1.68+.1;if(a.box(h,l,.15,1.1,0,g,0),o<4)for(let u=-l/2+.3;u<l/2-.4;){let f=p(.16,.34);s()>(t.br?.6:.2)&&(t.t==="shelf"?a.cyl(["#a5673f","#a9c8c8","#8a8e92"][Math.floor(s()*3)],.2,.16,p(.5,1),u+.15,g+.15,0,6):a.box(["#6a2a22","#2a4a3a","#7a5a2a","#2f3f5a","#4a3040","#8a7a58"][Math.floor(s()*6)],f*.9,p(.9,1.3),.75,u+f/2,g+.15,0)),u+=t.t==="shelf"?.6:f}}break}case"cabinet":a.box(h,3.6,6,1.5),a.box(b,.08,5.4,.05,0,.3,.78);for(let l of[-.3,.3])a.ball("#b08a3c",.09,.09,.09,l,3,.82);a.box(b,3.9,.3,1.7,0,6,0);break;case"chest":{let l=i||3,o=r||1.7;a.box(h,l,1.25,o),a.box(b,l+.06,.14,o+.06),a.push(0,1.27,t.br?-.8:0,0,1,t.br?-1.1:0);let g=[];for(let u=0;u<=8;u++){let f=u/8*Math.PI;g.push([Math.cos(f)*o/2,Math.sin(f)*o*.36])}for(let[u,f,m,x]of[[l,0,h,1],...[-1,0,1].map(y=>[.2,y*l*.4,"#55575c",2])]){a.t=x;let y=x===2?1.05:1;for(let v=0;v<8;v++){let[M,_]=[g[v],g[v+1]].map(w=>[w[0]*y,w[1]*y]);Ve(a,m,[f-u/2,M[1],M[0]],[f+u/2,M[1],M[0]],[f+u/2,_[1],_[0]]),Ve(a,m,[f-u/2,M[1],M[0]],[f+u/2,_[1],_[0]],[f-u/2,_[1],_[0]]);for(let w of[-1,1])Ve(a,m,[f+w*u/2,0,0],[f+w*u/2,M[1],M[0]],[f+w*u/2,_[1],_[0]])}}a.pop(),a.t=2;for(let u of[-1,0,1])a.box("#55575c",.2,1.28,o+.07,u*l*.4,0,0);a.box("#b08a3c",.42,.5,.12,0,.86,o/2+.04),a.ring("#8a6a30",.12,.03,0,.85,o/2+.12,0,0,12);break}case"bed":case"bunk":{let l=t.t==="bunk"?2:1,o=i||6.6,g=Math.min(r||3.3,5),u=!i;a.push(0,0,0,u?Math.PI/2:0);for(let f=0;f<l;f++){let m=.9+f*3;a.box(h,o,.35,g,0,m,0),a.t=3,a.box(t.br?"#6a6048":"#b8ab8c",o*.96,.42,g*.9,0,m+.33,0),a.box(t.br?"#5a4a3a":Me(t,"#6a4040"),o*.6,.16,g*.97,o*.17,m+.7,0),a.box(T(t.br?"#5a4a3a":Me(t,"#6a4040"),"#fff",.18),o*.08,.19,g*.98,-o*.12,m+.7,0),a.loft("#d8ccae",[[-o*.4,m+.85,-g*.34,.1,.06],[-o*.4,m+.87,-g*.28,o*.07,.16],[-o*.4,m+.87,g*.28,o*.07,.16],[-o*.4,m+.85,g*.34,.1,.06]],12,{axis:"z"}),a.t=1}for(let f of[-1,1])for(let m of[-1,1])a.box(b,.3,l>1?5.6:f<0?3:1.6,.3,f*o*.49,0,m*g*.47);a.pop();break}case"bedroll":a.box(Me(t,["#6a4040","#4a5a40","#6a5a3a"][Math.floor(s()*3)]),2.4,.22,5.6),a.cyl("#a08a60",.3,.3,2.2,0,-.8,-2.4,7,0,0,Math.PI/2);break;case"straw":case"nest":for(let l=0;l<(e?4:9);l++)a.leaf(["#c9ab58","#ad9040","#d8bc6c"][l%3],3,p(-.9,.9),.12+l*.02,p(-.9,.9),2.2,2.6,l*2.4,-1.45,0,0,-5,0);if(a.loft("#93793a",[[0,0,0,2.1,1.9,.08],[0,.16,0,1.6,1.5,.1],[0,.24,0,.5,.5,.1]],18,{n:7}),t.t==="nest"&&(a.ring("#7a6230",1.8,.35,0,.35,0,Math.PI/2,0,16),!e))for(let l=0;l<24;l++){let o=l*.262;a.limb(["#8a7038","#6a5428"][l%2],[Math.cos(o)*1.8,.2+l%3*.2,Math.sin(o)*1.8],[Math.cos(o+.5)*1.95,.6-l%3*.15,Math.sin(o+.5)*1.95],.05,.03)}break;case"barrel":a.loft(h,[[0,0,0,.72,.72],[0,.06,0,.74,.74],[0,.7,0,.87,.87],[0,1.4,0,.92,.92],[0,2.1,0,.87,.87],[0,2.74,0,.74,.74],[0,2.8,0,.7,.7],[0,2.7,0,.66,.66]],30,{fold:.012,n:15,open:1}),a.cyl(T(h,"#000",.15),.67,.67,.06,0,2.66,0,16),a.t=2;for(let[l,o]of[[.3,.815],[.95,.905],[1.85,.905],[2.5,.815]])a.loft("#4a4c50",[[0,l-.07,0,o,o],[0,l+.07,0,o+(l<1.4?.012:-.012),o+(l<1.4?.012:-.012)]],26,{open:1});a.t=1,t.br&&a.box(h,.3,2,.12,1.1,0,.6,1.4,.5);break;case"crate":{let l=Math.min(i||2.6,5);a.box(h,l,2.3,r||2.3);for(let o of[0,1.05,2])a.box(b,l+.08,.24,(r||2.3)+.08,0,o,0);break}case"sack":{let l=Me(t,"#a08a60");a.loft(l,[[0,0,0,.62,.55,.03],[0,.18,0,.8,.72,.04],[0,.6,0,.78,.7,.05],[0,1,0,.5,.46,.09],[0,1.16,0,.2,.2,.14],[.02,1.28,0,.26,.26,.2],[.05,1.46,0,.36,.34,.24]],22,{n:7}),a.ring("#6a5334",.21,.035,0,1.17,0),a.push(.95,0,.45,.7,.8),a.loft("#94804e",[[0,0,0,.7,.62,.04],[0,.22,0,.85,.74,.04],[0,.55,0,.74,.66,.06],[0,.82,.1,.36,.34,.1],[0,.92,.15,.16,.16,.1],[0,1.02,.2,.22,.2,.2]],20,{n:6}),a.pop();break}case"urn":{let l=de(t,"clay"),o=T(l,"#000",.35);a.t=ls[t.mt]??0,a.loft(l,[[0,0,0,.42,.42],[0,.12,0,.4,.4],[0,.2,0,.34,.34],[0,.7,0,.68,.68],[0,1.15,0,.82,.82],[0,1.5,0,.68,.68],[0,1.75,0,.38,.38],[0,1.95,0,.33,.33],[0,2.1,0,.46,.46],[0,2.15,0,.48,.48],[0,2.1,0,.38,.38],[0,1.8,0,.28,.28]],26,{open:1});for(let g of[1,1.3])a.ring(o,(g<1.2,.79),.025,0,g,0);for(let g of[-1,1])a.limb(l,[g*.36,1.92,0],[g*.72,1.85,0],.06,.06),a.limb(l,[g*.72,1.85,0],[g*.74,1.42,0],.06,.05);t.br&&(a.rock(l,.35,.1,.3,1,.08,.5,2,.3),a.rock(l,.25,.08,.3,.8,.08,.9,4,.3));break}case"cauldron":a.loft(de(t,"iron"),[[0,.35,0,.3,.3],[0,.42,0,.7,.7],[0,.8,0,1.15,1.15],[0,1.4,0,1.32,1.32],[0,1.95,0,1.15,1.15],[0,2.15,0,1.08,1.08],[0,2.25,0,1.24,1.24],[0,2.33,0,1.24,1.24],[0,2.3,0,1.08,1.08],[0,2,0,1.05,1.05]],28,{open:1});for(let l of[-1,1])a.ring(de(t,"iron"),.25,.05,l*1.3,1.95,0,0,0);a.t=7,a.cyl(Me(t,"#3a4a2a"),1.1,1.1,.05,0,2.15,0,12);for(let l=0;l<3;l++)a.limb("#44464a",[Math.cos(l*2.1)*.9,.8,Math.sin(l*2.1)*.9],[Math.cos(l*2.1)*1.3,0,Math.sin(l*2.1)*1.3],.12,.1);break;case"brazier":{let l=de(t,"bronze");a.loft(l,[[0,2.25,0,.3,.3],[0,2.4,0,.7,.7],[0,2.75,0,1,1],[0,3.05,0,1.08,1.08],[0,3.14,0,1.18,1.18],[0,3.14,0,1.02,1.02],[0,2.9,0,.92,.92]],24,{open:1}),a.ring(l,.72,.05,0,1.1,0);for(let o=0;o<3;o++)a.limb(l,[Math.cos(o*2.1)*.4,2.4,Math.sin(o*2.1)*.4],[Math.cos(o*2.1)*.95,0,Math.sin(o*2.1)*.95],.1,.09);a.t=0,a.cyl("#2a2420",.92,.92,.1,0,2.9,0,12);for(let o=0;o<9;o++)a.t=t.on&&o%2?6:0,a.rock(t.on?o%2?"#ff6a1e":"#4a2418":"#2a2420",.24,.18,.22,Math.cos(o*2.4)*.22*Math.sqrt(o),3.06,Math.sin(o*2.4)*.22*Math.sqrt(o),o);t.on&&$t(a,0,3,0,.6,1.5);break}case"torch":a.box("#4a4c50",.3,.5,.15,0,5.4,-.35),a.limb("#6a4a2a",[0,5.1,-.25],[0,6.5,.15],.09,.14),a.ball("#2a221c",.17,.2,.17,0,6.5,.15),t.on&&$t(a,0,6.5,.17,.2,.75);break;case"candle":a.cyl(de(t,"iron"),.6,.5,.15,0,0,0,8),a.cyl(de(t,"iron"),.07,.07,3,0,0,0,5),a.cyl(de(t,"iron"),.3,.55,.12,0,3,0,8);for(let l of[-.3,0,.3])a.t=4,a.cyl("#e8dcb8",.085,.075,l?.4:.6,l,3.1,0,8),a.t=6,a.ball("#ffd890",.035,.09,.035,l,l?3.6:3.8,0);break;case"lantern":{let l=Math.max(2,(n||10)-2.8);a.cyl("#4a4c50",.03,.03,2.2,0,l+1,0,4),a.cyl("#4a4c50",.3,.3,.12,0,l,0,6),a.t=t.on?6:7,a.cyl(t.on?"#ffd27a":"#8a9a94",.22,.22,.6,0,l+.12,0,8),a.t=2;for(let o=0;o<4;o++)a.limb("#4a4c50",[Math.cos(o*1.57+.8)*.27,l+.1,Math.sin(o*1.57+.8)*.27],[Math.cos(o*1.57+.8)*.27,l+.74,Math.sin(o*1.57+.8)*.27],.02,.02);a.cyl("#4a4c50",.36,.05,.35,0,l+.72,0,6);break}case"fireplace":{let l=de(t,"stone");for(let o of[-1,1])a.box(l,1.1,4.4,1.7,o*2.7,0,0);a.box(T(l,"#fff",.06),7,.9,2,0,4.4,0),a.box("#17130f",4.3,4.4,.2,0,0,-.7);for(let o=0;o<3;o++)a.limb("#4a3424",[-1.2,.3+o*.22,o*.2-.2],[1.2,.35+o*.2,.2-o*.2],.2,.2);if(t.on)for(let o of[-.7,0,.7])$t(a,o,.5,0,.35,1.3);break}case"campfire":for(let l=0;l<8;l++)a.rock(c,.36,.28,.34,Math.cos(l*.785)*1.4,.15,Math.sin(l*.785)*1.4,l);for(let l=0;l<4;l++)a.limb("#3a2a20",[Math.cos(l*1.57)*1,.1,Math.sin(l*1.57)],[0,.8,0],.14,.12);a.t=0,a.ball("#2a2624",.8,.16,.8,0,.06,0),t.on&&$t(a,0,.2,0,.55,1.7);break;case"forge":a.box("#7a6a60",4.6,2.8,2.6),a.box("#5e504a",3,5,1.4,0,2.8,-.6),a.t=t.on?6:0,a.box(t.on?"#ff6a20":"#241e1c",2.2,.1,1,0,2.8,.6),t.on&&$t(a,0,2.85,.6,.45,1),a.t=0,a.box("#55575c",1.2,.9,.6,3,1.6,.4),a.cyl("#5e4228",.5,.6,1.6,3,0,.4,8);break;case"anvil":a.cyl("#5e4228",.8,.9,1.6,0,0,0,9),a.box("#4a4c52",.8,.5,.6,0,1.6,0),a.box("#55575e",2,.5,.75,0,2.1,0),a.cyl("#55575e",.3,.03,.9,1.4,1.9,0,6,0,0,-1.57);break;case"rug":a.box(Me(t,"#7a2e2a"),i||7,.06,(i||7)*.66),a.box(T(Me(t,"#7a2e2a"),"#d8b060",.5),(i||7)*.9,.07,(i||7)*.56),a.box(Me(t,"#7a2e2a"),(i||7)*.84,.08,(i||7)*.5);break;case"tapestry":case"banner":case"drape":{let l=Me(t,{tapestry:"#6a3038",banner:"#7a2a24",drape:"#5a3048"}[t.t]),o=i||(t.t==="banner"?2.6:6),g=Math.min(n||10,13)-1.4,u=t.t==="drape"?.2:g*.32;a.cyl("#5e4228",.1,.1,o+.6,0,g-o/2-.3,0,5,0,0,Math.PI/2);let f=Math.max(3,Math.round(o/(t.t==="drape"?.8:1.5)));for(let m=0;m<f;m++)a.box(m%2?l:T(l,"#000",t.t==="drape"?.25:.06),o/f+.02,g-u-(t.br?s()*3:0),.08,(m+.5)*o/f-o/2,u+(t.br?s()*2:0),t.t==="drape"&&m%2?.12:0);if(t.t!=="drape"){let m=T(l,"#d8b060",.7),x=(g+u)/2;for(let y of[u+.3,g-.5])a.box(m,o,.22,.12,0,y,0),a.box(m,o,.07,.12,0,y+(y<x?.34:-.16),0);a.ring(m,o*.24,.07,0,x,.06,0),a.ring(m,o*.16,.05,0,x,.06,0);for(let y=0;y<8;y++)a.ball(m,.1,.1,.04,Math.cos(y*.785)*o*.2,x+Math.sin(y*.785)*o*.2,.07);if(!e)for(let y=0;y<o*3;y++)a.limb(m,[(y+.5)/3-o/2,u,.02],[(y+.5)/3-o/2,u-.32,.02],.03,.04)}break}case"rack":a.box(b,.3,5,.3,-2.2,0,0),a.box(b,.3,5,.3,2.2,0,0),a.box(h,4.8,.3,.4,0,1.4,0),a.box(h,4.8,.3,.4,0,4,0);for(let l=0;l<5;l++)if(s()>.25){let o=-1.7+l*.85;a.limb("#6a4a2a",[o,.1,.4],[o,5.8,0],.06,.06,4),a.cyl("#8a9098",.14,.01,.8,o,5.7,0,4)}break;case"manacles":for(let l of[-.8,.8]){a.box("#44464a",.3,.3,.2,l,5.4,-.1);for(let o=0;o<4;o++)a.ring("#55575c",.15,.04,l,5.2-o*.28,.02,o%2?0:1.57,o%2?0:1.57,6);a.ring("#55575c",.26,.06,l,3.95,.05,0,0,8)}break;case"niche":a.box("#3b352d",2.4,3.6,.14,0,2.4,-.12),a.box("#1c1814",2.4,.5,.16,0,5.5,-.11),a.box("#26211b",.35,3.6,.16,-1.05,2.4,-.11),a.box(c,3,.3,.5,0,2.1,.05),a.box(c,.3,3.6,.3,-1.35,2.4,-.05),a.box(c,.3,3.6,.3,1.35,2.4,-.05),a.box(c,3,.35,.4,0,6,0);break;case"mirror":a.box("#b08a3c",2.8,5,.15,0,2,-.1),a.box("#a9bcc4",2.4,4.6,.18,0,2.2,-.09);break;case"lever":a.box("#55575c",.5,1,.2,0,3.6,-.1),a.limb("#8a8e92",[0,4.1,0],[0,5,.7],.07,.06),a.ball("#8a2a22",.14,.14,.14,0,5,.7);break;case"crank":a.box(de(t,"iron"),1.4,3,1),a.ring(de(t,"iron"),1.1,.1,0,2.6,.7,0);for(let l of[0,1.05,2.1])a.box(de(t,"iron"),2.2,.12,.12,0,2.55,.7,0,0,l);break;case"portcullis":{let l=n||10;for(let o=-2;o<=2;o++)a.cyl("#4a4c50",.1,.1,l-1.2,o*.95,1,0,5),a.cyl("#4a4c50",.02,.1,.6,o*.95,.4,0,5);for(let o=2;o<l;o+=1.8)a.box("#4a4c50",4.6,.16,.16,0,o,0);break}case"cage":for(let l=0;l<16;l++){let o=l%4,g=(Math.floor(l/4)-1.5)*1.1,u=[[g,2.2],[g,-2.2],[2.2,g],[-2.2,g]][o];a.cyl("#4a4c50",.07,.07,5,u[0],0,u[1],5)}a.box("#44464a",4.8,.2,4.8),a.box("#44464a",4.8,.2,4.8,0,5,0);break;case"ladder":{let l=Math.max(8,n||10);for(let o of[-.7,.7])a.box(h,.16,l,.16,o,0,0);for(let o=.8;o<l;o+=1)a.box(h,1.4,.12,.12,0,o,0);break}case"gong":for(let l of[-1.4,1.4])a.box("#5e4228",.25,5.6,.25,l,0,0);a.box("#5e4228",3.4,.25,.25,0,5.5,0),a.cyl(de(t,"bronze"),1.1,1.1,.16,0,3.6,0,16,Math.PI/2);break;case"tent":a.loft(Me(t,"#a08a60"),[[0,0,0,3.7,3.7,.05],[0,.4,0,3.4,3.4,.05],[0,2.4,0,1.9,1.9,.06],[0,4.6,0,.75,.75,.08],[0,6,0,.1,.1]],36,{n:8}),a.t=1;for(let l=0;l<3;l++)a.limb("#6a4a2a",[Math.cos(l*2.1)*.1,5.6,Math.sin(l*2.1)*.1],[Math.cos(l*2.1)*-.5,7,Math.sin(l*2.1)*-.5],.06,.04);a.t=3,Ve(a,"#1c1610",[-.8,.02,3.45],[.8,.02,3.45],[0,4,1.18]);break;case"boat":a.box(h,7,.25,1.8,0,.2,0);for(let l of[-1,1])a.box(h,7.4,1.2,.15,0,.35,l*1.05,l*.25);for(let l of[-1,1])a.box(h,.15,1.4,1.8,l*3.7,.35,0,0,0,-l*.4);for(let l of[-1.6,1.4])a.box(b,.8,.12,2.2,l,1.1,0);break;case"cart":a.box(h,5,.25,2.8,0,1.6,0);for(let l of[-1,1]){a.box(h,5,.9,.15,0,1.8,l*1.35);for(let o of[-1.5,1.5])a.ring("#4e3820",1.1,.14,o,1.1,l*1.6,0,0,12)}a.limb(h,[2.5,1.6,0],[5,.4,0],.1,.1);break;case"machine":case"tank":{let l=de(t,"brass");if(t.t==="tank")a.cyl("#55575c",1.6,1.6,.6,0,0,0,12),a.cyl(Me(t,"#7ab0a8"),1.35,1.35,5,0,.6,0,12),a.cyl("#55575c",1.6,1.6,.5,0,5.6,0,12);else{a.box(T(l,"#000",.35),i?Math.min(i,6):4.4,4,2,0,0,0),a.cyl(l,.7,.7,6,-1.4,0,0,10),a.ring(l,.8,.14,.9,2.7,1.05,0,0,12),a.cyl("#bfe6e6",.4,.4,.12,1,1.3,1,10,1.57);for(let o=0;o<3;o++)a.ball(["#c84a3a","#4ab87a","#d8c04a"][o],.13,.13,.1,-.4+o*.4,3.6,1.02);a.limb(l,[-1.4,5.4,0],[1.6,5,0],.16,.16),a.limb(l,[1.6,5,0],[1.6,4,0],.16,.16)}break}case"orb":a.cyl(de(t,"brass"),.8,.3,.9,0,0,0,8),a.cyl(de(t,"brass"),.3,.6,1.6,0,.9,0,8),a.ball(Me(t,"#9ad0e8"),.85,.85,.85,0,3.2,0,2);break;case"crystal":for(let l=0;l<9;l++){let o=l*.7,g=p(.8,3.4)*(l%3?.7:1),u=p(.3,1.2),f=p(.16,.34),m=Me(t,["#a9cfe0","#b8a0d8","#a0d8c0"][Math.floor(s()*2.99)]);a.push(Math.cos(o)*.3,0,Math.sin(o)*.3,0,1,Math.sin(o)*u*.35,-Math.cos(o)*u*.35),a.cyl(m,f,f*.9,g*.8,0,0,0,6),a.cyl(m,f*.9,.01,g*.2,0,g*.8,0,6),a.pop()}break;case"egg":for(let l=0;l<4;l++)a.loft(Me(t,"#c8bca0"),[[Math.cos(l*1.7)*.6,0,Math.sin(l*1.7)*.6,.12,.12],[Math.cos(l*1.7)*.6,.12,Math.sin(l*1.7)*.6,.34,.34],[Math.cos(l*1.7)*.6,.42,Math.sin(l*1.7)*.6,.46,.46],[Math.cos(l*1.7)*.6,.8,Math.sin(l*1.7)*.6,.33,.33],[Math.cos(l*1.7)*.6,1.08,Math.sin(l*1.7)*.6,.1,.1],[Math.cos(l*1.7)*.6,1.1,Math.sin(l*1.7)*.6,.01,.01]],16);break;case"mushroom":for(let l=0;l<7;l++){let o=p(-1.2,1.2),g=p(-1.2,1.2),u=p(.35,2.2),f=Me(t,["#8a5a3a","#a08a70","#7a4a5a"][Math.floor(s()*3)]),m=p(-.1,.1)*u;a.loft("#cfc4a8",[[o,0,g,u*.15,u*.15],[o+m*.3,u*.4,g,u*.09,u*.09],[o+m,u*.95,g,u*.08,u*.08]],10),a.loft(f,[[o+m,u*.9,g,u*.1,u*.1],[o+m,u*.84,g,u*.42,u*.42],[o+m,u*.92,g,u*.45,u*.45],[o+m,u*1.1,g,u*.33,u*.33],[o+m,u*1.2,g,u*.12,u*.12],[o+m,u*1.22,g,.02,.02]],16)}break;case"lichen":case"coral":for(let l=0;l<7;l++)t.t==="lichen"?a.ball(Me(t,["#7a9a5a","#9a9a5a","#5a8a7a"][l%3]),p(.4,1),.07,p(.4,1),p(-2,2),.06,p(-1.4,1.4)):a.limb(Me(t,["#b86a5a","#c89a6a"][l%2]),[p(-.6,.6),0,p(-.4,.4)],[p(-1.6,1.6),p(1,2.8),p(-1,1)],.16,.07,5);break;case"stalagmite":for(let l=0;l<3;l++){let o=p(.4,.9),g=p(1.4,4.4),u=p(-1,1),f=p(-1,1);a.loft("#81776b",[[u,-.2,f,o*1.5,o*1.4],[u,g*.12,f,o,o],[u+.05,g*.4,f,o*.62,o*.6],[u,g*.75,f+.04,o*.3,o*.3],[u,g,f,.05,.05]],14,{rough:.16,ph:l})}break;case"stalactite":{let l=n||10;for(let o=0;o<3;o++){let g=Math.min(p(1,3.6),l-6.5>1?l-6.5:1),u=p(.3,.7),f=p(-1,1),m=p(-1,1);a.loft("#81776b",[[f,l-g-.4,m,.03,.03],[f,l-g*.7,m+.03,u*.3,u*.3],[f,l-g*.3,m,u*.62,u*.6],[f,l+.6,m,u*1.4,u*1.3]],12,{rough:.15,ph:o})}break}case"plant":{let l=["#5c863f","#6c964b","#4d7642"];s()>.5&&(a.t=0,a.loft("#a5673f",[[0,-.1,0,.45,.45],[0,.5,0,.62,.62],[0,.75,0,.72,.72],[0,.85,0,.72,.72],[0,.8,0,.6,.6]],18,{open:1})),a.t=5;for(let o=0;o<(e?5:13);o++){let g=o*2.4,u=p(.4,1.3),f=p(.8,2.6),m=Me(t,l[o%3]);e||a.limb(m,[0,.2,0],[Math.cos(g)*u,f,Math.sin(g)*u],.05,.02),a.leaf(m,1,Math.cos(g)*u,f,Math.sin(g)*u,1.3,1.3,g,-.6,o,0,0,0)}break}case"web":{let l=Math.min(n||10,12);for(let o=0;o<9;o++)a.limb("#c8c8c4",[p(-2.4,2.4),l-p(.2,1),p(-.5,.5)],[p(-2.4,2.4),l-p(3,7),p(-.6,1.4)],.025,.025,3);break}case"rubble":for(let l=0;l<13;l++){let o=p(.14,.8)*(l>8?.45:1);a.rock(T("#8a8376","#6a6056",s()),o,o*.72,o*.9,p(-1.8,1.8),o*.35,p(-1.8,1.8),Math.floor(s()*7))}break;case"bones":a.t=0;for(let l=0;l<(e?5:12);l++){let o=p(0,3.1),g=p(-1.1,1.1),u=p(-1.1,1.1),f=p(.25,.65),m=[g-Math.cos(o)*f,.08,u-Math.sin(o)*f],x=[g+Math.cos(o)*f,.1,u+Math.sin(o)*f];if(a.limb("#cfc5aa",m,x,.045,.04),!e)for(let y of[m,x])a.ball("#cfc5aa",.08,.07,.08,...y)}if(!e)for(let l=0;l<5;l++)a.push(-.5+l*.17,.12,-.6,0,1,0,1.4),a.ring("#cfc5aa",.3,.025,0,0,0,0,0,10),a.pop();ee(a,"skull",.1,.8,"#cfc5aa");break;case"corpse":a.push(0,.45,-2.7,0,1,Math.PI/2*.98),Jt(a,{skin:"#8a8472",cloth:["#4a4038","#5a3a30","#3a4048"][Math.floor(s()*3)],kind:"man",h:5.5}),a.pop();break;case"skeleton":a.push(0,.3,-2.7,0,1,Math.PI/2),Jt(a,{skin:"#d9d0b8",cloth:"#5a4a3a",bone:!0,kind:"skull",h:5.5}),a.pop();break;case"trash":for(let l=0;l<9;l++)a.box(["#6a5a44","#8a7a5a","#4a4038","#7a4a38","#8f8a7f"][l%5],p(.2,.9),p(.04,.2),p(.2,.8),p(-1.4,1.4),0,p(-1.4,1.4),0,p(0,3));break;case"coins":a.t=2,a.loft("#c89c34",[[0,0,0,1.1,1,.12],[0,.14,0,.75,.7,.1],[.05,.26,0,.3,.3,.1],[.05,.28,0,.04,.04]],18,{n:7});for(let l=0;l<(e?10:60);l++){let o=l*2.4,g=Math.sqrt(s())*1.4;a.cyl(s()>.25?"#d8ac3e":"#b8bcc2",.11,.11,.035,Math.cos(o)*g,Math.max(.01,.3-g*.26)+s()*.03,Math.sin(o)*g,9,p(-.5,.5),0,p(-.4,.4))}break;case"spike":for(let l=0;l<3;l++)a.limb("#5a5c60",[p(-.6,.6),0,p(-.6,.6)],[p(-.6,.6),p(1,1.8),p(-.6,.6)],.1,.01,4);break;default:a.box(h,1.5,1.5,1.5)}return a.geo()}function $t(t,e,a,s,n,i){let r=t.t;t.t=6;for(let c=0;c<5;c++){let h=c*2.4,b=c?n*.5:0,p=i*(c?.62:1),d=e+Math.cos(h)*b,l=s+Math.sin(h)*b,o=Math.sin(h*2)*n*.3;t.loft(["#ffe2a0","#ff9a34","#ff7a1e","#ffb04a","#ff6a18"][c],[[d,a,l,n*.3,n*.3],[d,a+p*.2,l,n*.42,n*.42],[d+o*.5,a+p*.55,l,n*.24,n*.24],[d+o,a+p,l,.01,.01]],9)}t.t=r}var Dp=(function(){var t="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:Nf8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Ecj;abae9Uc;WFbGcjdaeca0Egicl4cifcd4aifae2adfabaifcufai9U2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;uvdDue998Jjjjjbcjd9Rgo8Kjjjjbdndndnadcd4grTmbc:CucbavEhwaohdarhDinadawBdbadclfhdaDcufgDmbkavcd9hmbaeTmbarcdthqcbhkalhxinaohdaxhDarhwinadadydbgmaDydbcL4cFeGc:cufgPamaP9kEBdbaDclfhDadclfhdawcufgwmbkaxaqfhxakcefgkae9hmbxdkkaeTmekarcdthxavce9hhqcbhkindndndnaqmbarTmdc:CuhwalhdarhDinawadydbcL4cFeGc:cufgmawam9kEhwadclfhdaDcufgDmbxdkkdndndndnavPleddbdkarTmlaohdalhDarhwinadcbaDydbcL4cFeGgmc:cufgPaPam0EBdbadclfhdaDclfhDawcufgwmbxikkarTmicbhdarhDindnaladfIdbgsJbbbb9Bmbaoadfas:8cL4cFeGgwc8Aawc8A0Ec:cufBdbkadclfhdaDcufgDmbxdkkarTmdkc:CuhwkcbhdarhminawhDdnavceSmbaoadfydbhDkdndnaladfIdbgscjjj;8iaDai9RcefgPcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:OhDxekcjjjj94hDkabadfaDcFFFiaDcFFFi9iEcFFFrGaPcKtVBdbadclfhdamcufgmmbkkabaxfhbalaxfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a,s=WebAssembly.instantiate(n(t),{}).then(function(o){a=o.instance,a.exports.__wasm_call_ctors(),a.exports.meshopt_encodeVertexVersion(1),a.exports.meshopt_encodeIndexVersion(1)});function n(o){for(var g=new Uint8Array(o.length),u=0;u<o.length;++u){var f=o.charCodeAt(u);g[u]=f>96?f-97:f>64?f-39:f+4}for(var m=0,u=0;u<o.length;++u)g[m++]=g[u]<60?e[g[u]]:(g[u]-60)*64+g[++u];return g.buffer.slice(0,m)}function i(o){if(!o)throw new Error("Assertion failed")}function r(o){return new Uint8Array(o.buffer,o.byteOffset,o.byteLength)}function c(o,g,u,f){var m=a.exports.sbrk,x=m(g.length*4),y=m(u*4),v=new Uint8Array(a.exports.memory.buffer),M=r(g);v.set(M,x),f&&f(x,x,g.length,u);var _=o(y,x,g.length,u);v=new Uint8Array(a.exports.memory.buffer);var w=new Uint32Array(u);new Uint8Array(w.buffer).set(v.subarray(y,y+u*4)),M.set(v.subarray(x,x+g.length*4)),m(x-m(0));for(var E=0;E<g.length;++E)g[E]=w[g[E]];return[w,_]}function h(o,g,u,f){var m=a.exports.sbrk,x=m(u*4),y=m(u*f),v=new Uint8Array(a.exports.memory.buffer);v.set(r(g),y),o(x,y,u,f),v=new Uint8Array(a.exports.memory.buffer);var M=new Uint32Array(u);return new Uint8Array(M.buffer).set(v.subarray(x,x+u*4)),m(x-m(0)),M}function b(o,g,u,f,m,x,y){var v=a.exports.sbrk,M=v(g),_=v(f*m),w=new Uint8Array(a.exports.memory.buffer);w.set(r(u),_);var E=o(M,g,_,f,m,x,y),A=new Uint8Array(E);return A.set(w.subarray(M,M+E)),v(M-v(0)),A}function p(o){for(var g=0,u=0;u<o.length;++u){var f=o[u];g=g<f?f:g}return g}function d(o,g){if(i(g==2||g==4),g==4)return new Uint32Array(o.buffer,o.byteOffset,o.byteLength/4);var u=new Uint16Array(o.buffer,o.byteOffset,o.byteLength/2);return new Uint32Array(u)}function l(o,g,u,f,m,x,y){var v=a.exports.sbrk,M=v(u*f),_=v(u*x),w=new Uint8Array(a.exports.memory.buffer);w.set(r(g),_),o(M,u,f,m,_,y);var E=new Uint8Array(u*f);return E.set(w.subarray(M,M+u*f)),v(M-v(0)),E}return{ready:s,supported:!0,reorderMesh:function(o,g,u){i(o instanceof Uint32Array||o instanceof Int32Array),i(!g||o.length%3==0);var f=g?u?a.exports.meshopt_optimizeVertexCacheStrip:a.exports.meshopt_optimizeVertexCache:void 0;return c(a.exports.meshopt_optimizeVertexFetchRemap,o,p(o)+1,f)},reorderPoints:function(o,g){return i(o instanceof Float32Array),i(o.length%g==0),i(g>=3),h(a.exports.meshopt_spatialSortRemap,o,o.length/g,g*4)},encodeVertexBuffer:function(o,g,u){i(u>0&&u<=256),i(u%4==0);var f=a.exports.meshopt_encodeVertexBufferBound(g,u);return b(a.exports.meshopt_encodeVertexBuffer,f,o,g,u)},encodeVertexBufferLevel:function(o,g,u,f,m){i(u>0&&u<=256),i(u%4==0),i(f>=0&&f<=3),i(m===void 0||m==0||m==1);var x=a.exports.meshopt_encodeVertexBufferBound(g,u);return b(a.exports.meshopt_encodeVertexBufferLevel,x,o,g,u,f,m===void 0?-1:m)},encodeIndexBuffer:function(o,g,u){i(u==2||u==4),i(g%3==0);var f=d(o,u),m=a.exports.meshopt_encodeIndexBufferBound(g,p(f)+1);return b(a.exports.meshopt_encodeIndexBuffer,m,f,g,4)},encodeIndexSequence:function(o,g,u){i(u==2||u==4);var f=d(o,u),m=a.exports.meshopt_encodeIndexSequenceBound(g,p(f)+1);return b(a.exports.meshopt_encodeIndexSequence,m,f,g,4)},encodeGltfBuffer:function(o,g,u,f,m){var x={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return i(x[f]),x[f](o,g,u,2,m===void 0?0:m)},encodeFilterOct:function(o,g,u,f){return i(u==4||u==8),i(f>=2&&f<=16),l(a.exports.meshopt_encodeFilterOct,o,g,u,f,16)},encodeFilterQuat:function(o,g,u,f){return i(u==8),i(f>=4&&f<=16),l(a.exports.meshopt_encodeFilterQuat,o,g,u,f,16)},encodeFilterExp:function(o,g,u,f,m){i(u>0&&u%4==0),i(f>=1&&f<=24);var x={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return i(!m||m in x),l(a.exports.meshopt_encodeFilterExp,o,g,u,f,u,m?x[m]:1)},encodeFilterColor:function(o,g,u,f){return i(u==4||u==8),i(f>=2&&f<=16),l(a.exports.meshopt_encodeFilterColor,o,g,u,f,16)}}})();var zp=(function(){var t="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",a=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(a)?c(e):c(t),i,r=WebAssembly.instantiate(n,{}).then(function(m){i=m.instance,i.exports.__wasm_call_ctors()});function c(m){for(var x=new Uint8Array(m.length),y=0;y<m.length;++y){var v=m.charCodeAt(y);x[y]=v>96?v-97:v>64?v-39:v+4}for(var M=0,y=0;y<m.length;++y)x[M++]=x[y]<60?s[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,M)}function h(m,x,y,v,M,_,w){var E=m.exports.sbrk,A=v+3&-4,I=E(A*M),S=E(_.length),D=new Uint8Array(m.exports.memory.buffer);D.set(_,S);var N=x(I,v,M,S,_.length);if(N==0&&w&&w(I,A,M),y.set(D.subarray(I,I+v*M)),E(I-E(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var b={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},p={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],l=0;function o(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(y){var v=y.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function g(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+f.name+";"+h.toString()+f.toString(),y=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(y),M=d.length;M<m;++M)d[M]=o(v);for(var M=m;M<d.length;++M)d[M].object.postMessage({});d.length=m,URL.revokeObjectURL(v)}function u(m,x,y,v,M){for(var _=d[0],w=1;w<d.length;++w)d[w].pending<_.pending&&(_=d[w]);return new Promise(function(E,A){var I=new Uint8Array(y),S=++l;_.pending+=m,_.requests[S]={resolve:E,reject:A},_.object.postMessage({id:S,count:m,size:x,source:I,mode:v,filter:M},[I.buffer])})}function f(m){var x=m.data;self.ready.then(function(y){if(!x.id)return self.close();try{var v=new Uint8Array(x.count*x.size);h(y,y.exports[x.mode],v,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:r,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,x,y,v,M){h(i,i.exports.meshopt_decodeVertexBuffer,m,x,y,v,i.exports[b[M]])},decodeIndexBuffer:function(m,x,y,v){h(i,i.exports.meshopt_decodeIndexBuffer,m,x,y,v)},decodeIndexSequence:function(m,x,y,v){h(i,i.exports.meshopt_decodeIndexSequence,m,x,y,v)},decodeGltfBuffer:function(m,x,y,v,M,_){h(i,i.exports[p[M]],m,x,y,v,i.exports[b[_]])},decodeGltfBufferAsync:function(m,x,y,v,M){return d.length>0?u(m,x,y,p[v],b[M]):r.then(function(){var _=new Uint8Array(m*x);return h(i,i.exports[p[v]],_,m,x,y,i.exports[b[M]]),_})}}})();var wa=(function(){var t="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a,s=WebAssembly.instantiate(n(t),{}).then(function(v){a=v.instance,a.exports.__wasm_call_ctors()});function n(v){for(var M=new Uint8Array(v.length),_=0;_<v.length;++_){var w=v.charCodeAt(_);M[_]=w>96?w-97:w>64?w-39:w+4}for(var E=0,_=0;_<v.length;++_)M[E++]=M[_]<60?e[M[_]]:(M[_]-60)*64+M[++_];return M.buffer.slice(0,E)}function i(v){if(!v)throw new Error("Assertion failed")}function r(v){return new Uint8Array(v.buffer,v.byteOffset,v.byteLength)}function c(v,M,_,w){var E=a.exports.sbrk,A=E(_*4),I=E(_*w*4),S=new Uint8Array(a.exports.memory.buffer);S.set(r(M),I),v(A,I,_,w*4),S=new Uint8Array(a.exports.memory.buffer);var D=new Uint32Array(_);return new Uint8Array(D.buffer).set(S.subarray(A,A+_*4)),E(A-E(0)),D}function h(v,M,_){var w=a.exports.sbrk,E=w(M.length*4),A=w(_*4),I=new Uint8Array(a.exports.memory.buffer),S=r(M);I.set(S,E);var D=v(A,E,M.length,_);I=new Uint8Array(a.exports.memory.buffer);var N=new Uint32Array(_);new Uint8Array(N.buffer).set(I.subarray(A,A+_*4)),w(E-w(0));for(var F=0;F<M.length;++F)M[F]=N[M[F]];return[N,D]}function b(v){for(var M=0,_=0;_<v.length;++_){var w=v[_];M=M<w?w:M}return M}function p(v,M,_,w,E,A,I,S,D){var N=a.exports.sbrk,F=N(4),L=N(_*4),P=N(E*A),z=N(_*4),k=new Uint8Array(a.exports.memory.buffer);k.set(r(w),P),k.set(r(M),z);var O=v(L,z,_,P,E,A,I,S,D,F);k=new Uint8Array(a.exports.memory.buffer);var C=new Uint32Array(O);r(C).set(k.subarray(L,L+O*4));var B=new Float32Array(1);return r(B).set(k.subarray(F,F+4)),N(F-N(0)),[C,B[0]]}function d(v,M,_,w,E,A,I,S,D,N,F,L,P){var z=a.exports.sbrk,k=z(4),O=z(_*4),C=z(E*A),B=z(E*S),q=z(D.length*4),j=z(_*4),G=N?z(E):0,oe=new Uint8Array(a.exports.memory.buffer);oe.set(r(w),C),oe.set(r(I),B),oe.set(r(D),q),oe.set(r(M),j),N&&oe.set(r(N),G);var ie=v(O,j,_,C,E,A,B,S,q,D.length,G,F,L,P,k);oe=new Uint8Array(a.exports.memory.buffer);var ne=new Uint32Array(ie);r(ne).set(oe.subarray(O,O+ie*4));var We=new Float32Array(1);return r(We).set(oe.subarray(k,k+4)),z(k-z(0)),[ne,We[0]]}function l(v,M,_,w,E,A,I,S,D,N,F,L,P){var z=a.exports.sbrk,k=z(4),O=z(E*A),C=z(E*S),B=z(D.length*4),q=z(_*4),j=N?z(E):0,G=new Uint8Array(a.exports.memory.buffer);G.set(r(w),O),G.set(r(I),C),G.set(r(D),B),G.set(r(M),q),N&&G.set(r(N),j);var oe=v(q,_,O,E,A,C,S,B,D.length,j,F,L,P,k);G=new Uint8Array(a.exports.memory.buffer),r(M).set(G.subarray(q,q+oe*4)),r(w).set(G.subarray(O,O+E*A)),r(I).set(G.subarray(C,C+E*S));var ie=new Float32Array(1);return r(ie).set(G.subarray(k,k+4)),z(k-z(0)),[oe,ie[0]]}function o(v,M,_,w){var E=a.exports.sbrk,A=E(_*w),I=new Uint8Array(a.exports.memory.buffer);I.set(r(M),A);var S=v(A,_,w);return E(A-E(0)),S}function g(v,M,_,w,E,A,I,S){var D=a.exports.sbrk,N=D(S*4),F=D(_*w),L=E?D(_*A):0,P=new Uint8Array(a.exports.memory.buffer);P.set(r(M),F),E&&P.set(r(E),L);var z=v(N,F,_,w,L,A,I,S);P=new Uint8Array(a.exports.memory.buffer);var k=new Uint32Array(z);return r(k).set(P.subarray(N,N+z*4)),D(N-D(0)),k}function u(v,M,_,w,E,A,I,S,D){var N=a.exports.sbrk,F=N(4),L=N(_*4),P=N(E*A),z=N(_*4),k=I?N(E):0,O=new Uint8Array(a.exports.memory.buffer);O.set(r(w),P),O.set(r(M),z),I&&O.set(r(I),k);var C=v(L,z,_,P,E,A,k,S,D,F);O=new Uint8Array(a.exports.memory.buffer);var B=new Uint32Array(C);r(B).set(O.subarray(L,L+C*4));var q=new Float32Array(1);return r(q).set(O.subarray(F,F+4)),N(F-N(0)),[B,q[0]]}function f(v,M,_,w,E,A,I){var S=a.exports.sbrk,D=S(_*4),N=S(E*A),F=S(_*4),L=new Uint8Array(a.exports.memory.buffer);L.set(r(w),N),L.set(r(M),F);var P=v(D,F,_,N,E,A,I);L=new Uint8Array(a.exports.memory.buffer);var z=new Uint32Array(P);return r(z).set(L.subarray(D,D+P*4)),S(D-S(0)),z}function m(v,M,_,w,E,A){var I=a.exports.sbrk,S=I(_.byteLength),D=I(M.byteLength),N=new Uint8Array(a.exports.memory.buffer);N.set(r(_),S),N.set(r(M),D);var F=_.byteLength/w,L=v(0,0,D,M.length,S,F,w,E,A),P=I(L*9*4),z=v(P,L,D,M.length,S,F,w,E,A);i(z<=L),N=new Uint8Array(a.exports.memory.buffer);var k=new Float32Array(z*9);return r(k).set(N.subarray(P,P+k.byteLength)),I(S-I(0)),k}var x={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},y={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:s,supported:!0,compactMesh:function(v){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0);var M=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),_=h(a.exports.meshopt_optimizeVertexFetchRemap,M,b(v)+1);if(v!==M)for(var w=0;w<M.length;++w)v[w]=M[w];return _},generatePositionRemap:function(v,M){return i(v instanceof Float32Array),i(v.length%M==0),i(M>=3),c(a.exports.meshopt_generatePositionRemap,v,v.length/M,M)},simplify:function(v,M,_,w,E,A){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w>=0&&w<=v.length),i(w%3==0),i(E>=0);for(var I=0,S=0;S<(A?A.length:0);++S)i(A[S]in x),I|=x[A[S]];var D=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),N=p(a.exports.meshopt_simplify,D,v.length,M,M.length/_,_*4,w,E,I);return N[0]=v instanceof Uint32Array?N[0]:new v.constructor(N[0]),N},simplifyWithAttributes:function(v,M,_,w,E,A,I,S,D,N){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w instanceof Float32Array),i(w.length==E*(M.length/_)),i(E>=0),i(I==null||I instanceof Uint8Array),i(I==null||I.length==M.length/_),i(S>=0&&S<=v.length),i(S%3==0),i(D>=0),i(Array.isArray(A)),i(E>=A.length),i(A.length<=32);for(var F=0;F<A.length;++F)i(A[F]>=0);for(var L=0,F=0;F<(N?N.length:0);++F)i(N[F]in x),L|=x[N[F]];var P=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),z=d(a.exports.meshopt_simplifyWithAttributes,P,v.length,M,M.length/_,_*4,w,E*4,new Float32Array(A),I,S,D,L);return z[0]=v instanceof Uint32Array?z[0]:new v.constructor(z[0]),z},simplifyWithUpdate:function(v,M,_,w,E,A,I,S,D,N){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w instanceof Float32Array),i(w.length==E*(M.length/_)),i(E>=0),i(I==null||I instanceof Uint8Array),i(I==null||I.length==M.length/_),i(S>=0&&S<=v.length),i(S%3==0),i(D>=0),i(Array.isArray(A)),i(E>=A.length),i(A.length<=32);for(var F=0;F<A.length;++F)i(A[F]>=0);for(var L=0,F=0;F<(N?N.length:0);++F)i(N[F]in x),L|=x[N[F]];var P=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),z=l(a.exports.meshopt_simplifyWithUpdate,P,v.length,M,M.length/_,_*4,w,E*4,new Float32Array(A),I,S,D,L);if(v!==P)for(var F=0;F<z[0];++F)v[F]=P[F];return z},getScale:function(v,M){return i(v instanceof Float32Array),i(v.length%M==0),i(M>=3),o(a.exports.meshopt_simplifyScale,v,v.length/M,M*4)},simplifyPoints:function(v,M,_,w,E,A){return i(v instanceof Float32Array),i(v.length%M==0),i(M>=3),i(_>=0&&_<=v.length/M),w?(i(w instanceof Float32Array),i(w.length%E==0),i(E>=3),i(v.length/M==w.length/E),g(a.exports.meshopt_simplifyPoints,v,v.length/M,M*4,w,E*4,A||0,_)):g(a.exports.meshopt_simplifyPoints,v,v.length/M,M*4,void 0,0,0,_)},simplifySloppy:function(v,M,_,w,E,A){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w==null||w instanceof Uint8Array),i(w==null||w.length==M.length/_),i(E>=0&&E<=v.length),i(E%3==0),i(A>=0);var I=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),S=u(a.exports.meshopt_simplifySloppy,I,v.length,M,M.length/_,_*4,w,E,A);return S[0]=v instanceof Uint32Array?S[0]:new v.constructor(S[0]),S},simplifyPrune:function(v,M,_,w){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w>=0);var E=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v),A=f(a.exports.meshopt_simplifyPrune,E,v.length,M,M.length/_,_*4,w);return A=v instanceof Uint32Array?A:new v.constructor(A),A},remesh:function(v,M,_,w,E){i(v instanceof Uint32Array||v instanceof Int32Array||v instanceof Uint16Array||v instanceof Int16Array),i(v.length%3==0),i(M instanceof Float32Array),i(M.length%_==0),i(_>=3),i(w>=4&&w<=256);for(var A=0,I=0;I<(E?E.length:0);++I)i(E[I]in y),A|=y[E[I]];var S=v.BYTES_PER_ELEMENT==4?v:new Uint32Array(v);return m(a.exports.meshopt_remesh,S,M,_*4,w,A)}}})();var Op=(function(){var t="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgza80a8Z:tg8XaUa83:tg8YNa8YaBa81:tg8ZNa8Za8XNMMUdbazaYfaPIdyaPIdK:tg8XaPIdaaPIdz:tg8YNa8YaPId8KaPIdC:tg8ZNa8Za8XNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a,s=WebAssembly.instantiate(n(t),{}).then(function(u){a=u.instance,a.exports.__wasm_call_ctors()});function n(u){for(var f=new Uint8Array(u.length),m=0;m<u.length;++m){var x=u.charCodeAt(m);f[m]=x>96?x-97:x>64?x-39:x+4}for(var y=0,m=0;m<u.length;++m)f[y++]=f[m]<60?e[f[m]]:(f[m]-60)*64+f[++m];return f.buffer.slice(0,y)}function i(u){if(!u)throw new Error("Assertion failed")}function r(u){return new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}var c=48,h=16;function b(u,f){var m=u.meshlets[f*4+0],x=u.meshlets[f*4+1],y=u.meshlets[f*4+2],v=u.meshlets[f*4+3];return{vertices:u.vertices.subarray(m,m+y),triangles:u.triangles.subarray(x,x+v*3)}}function p(u,f,m,x,y,v,M,_,w,E){var A=a.exports.sbrk,I=a.exports.meshopt_buildMeshletsBound(f.length,v,M),S=A(I*h),D=A(f.length*4),N=A(f.length),F=A(f.byteLength),L=A(m.byteLength),P=new Uint8Array(a.exports.memory.buffer);P.set(r(f),F),P.set(r(m),L);var z=u(S,D,N,F,f.length,L,x,y,v,M,_,w,E);P=new Uint8Array(a.exports.memory.buffer);for(var k=P.subarray(S,S+z*h),O=new Uint32Array(k.buffer,k.byteOffset,k.byteLength/4).slice(),C=0;C<z;++C){var B=O[C*4+0],q=O[C*4+1],x=O[C*4+2],j=O[C*4+3];a.exports.meshopt_optimizeMeshlet(D+B*4,N+q,j,x)}var G=z?O[(z-1)*4+0]+O[(z-1)*4+2]:0,oe=z?O[(z-1)*4+1]+O[(z-1)*4+3]*3:0,ie={meshlets:O,vertices:new Uint32Array(P.buffer,D,G).slice(),triangles:new Uint8Array(P.buffer,N,oe).slice(),meshletCount:z};return A(S-A(0)),ie}function d(u){var f=new Float32Array(a.exports.memory.buffer,u,c/4);return{centerX:f[0],centerY:f[1],centerZ:f[2],radius:f[3],coneApexX:f[4],coneApexY:f[5],coneApexZ:f[6],coneAxisX:f[7],coneAxisY:f[8],coneAxisZ:f[9],coneCutoff:f[10]}}function l(u,f,m,x){var y=a.exports.sbrk,v=[],M=y(f.byteLength),_=y(u.vertices.byteLength),w=y(u.triangles.byteLength),E=y(c),A=new Uint8Array(a.exports.memory.buffer);A.set(r(f),M),A.set(r(u.vertices),_),A.set(r(u.triangles),w);for(var I=0;I<u.meshletCount;++I){var S=u.meshlets[I*4+0],D=u.meshlets[I*4+1],N=u.meshlets[I*4+3];a.exports.meshopt_computeMeshletBounds(E,_+S*4,w+D,N,M,m,x),v.push(d(E))}return y(M-y(0)),v}function o(u,f,m,x){var y=a.exports.sbrk,v=y(c),M=y(u.byteLength),_=y(f.byteLength),w=new Uint8Array(a.exports.memory.buffer);w.set(r(u),M),w.set(r(f),_),a.exports.meshopt_computeClusterBounds(v,M,u.length,_,m,x);var E=d(v);return y(v-y(0)),E}function g(u,f,m,x,y){var v=a.exports.sbrk,M=v(c),_=v(u.byteLength),w=x?v(x.byteLength):0,E=new Uint8Array(a.exports.memory.buffer);E.set(r(u),_),x&&E.set(r(x),w),a.exports.meshopt_computeSphereBounds(M,_,f,m,w,x?y:0);var A=d(M);return v(M-v(0)),A}return{ready:s,supported:!0,buildMeshlets:function(u,f,m,x,y,v){i(u.length%3==0),i(f instanceof Float32Array),i(f.length%m==0),i(m>=3),i(x>=3&&x<=256),i(y>=1&&y<=512),v=v||0;var M=u.BYTES_PER_ELEMENT==4?u:new Uint32Array(u);return p(a.exports.meshopt_buildMeshletsFlex,M,f,f.length/m,m*4,x,y,y,v,0)},buildMeshletsFlex:function(u,f,m,x,y,v,M,_){i(u.length%3==0),i(f instanceof Float32Array),i(f.length%m==0),i(m>=3),i(x>=3&&x<=256),i(y>=1&&v<=512),i(y<=v),M=M||0,_=_||0;var w=u.BYTES_PER_ELEMENT==4?u:new Uint32Array(u);return p(a.exports.meshopt_buildMeshletsFlex,w,f,f.length/m,m*4,x,y,v,M,_)},buildMeshletsSpatial:function(u,f,m,x,y,v,M){i(u.length%3==0),i(f instanceof Float32Array),i(f.length%m==0),i(m>=3),i(x>=3&&x<=256),i(y>=1&&v<=512),i(y<=v),M=M||0;var _=u.BYTES_PER_ELEMENT==4?u:new Uint32Array(u);return p(a.exports.meshopt_buildMeshletsSpatial,_,f,f.length/m,m*4,x,y,v,M)},extractMeshlet:function(u,f){return i(f>=0&&f<u.meshletCount),b(u,f)},computeClusterBounds:function(u,f,m){i(u.length%3==0),i(u.length/3<=512),i(f instanceof Float32Array),i(f.length%m==0),i(m>=3);var x=u.BYTES_PER_ELEMENT==4?u:new Uint32Array(u);return o(x,f,f.length/m,m*4)},computeMeshletBounds:function(u,f,m){return i(f instanceof Float32Array),i(f.length%m==0),i(m>=3),l(u,f,f.length/m,m*4)},computeSphereBounds:function(u,f,m,x){return i(u instanceof Float32Array),i(u.length%f==0),i(f>=3),i(!m||m instanceof Float32Array),i(!m||m.length%x==0),i(!m||x>=1),i(!m||u.length/f==m.length/x),x=x||0,g(u,u.length/f,f*4,m,x*4)}}})();var jp=(function(){var t="b9H79Tebbbe9vx9Geueu9Geub9Gbb9Gkuuuuuuuuuuub9Gouuuuuub9Gwuuuuuu9999b9Giuuueu9Ge98e999Gvuuuuueu9Gd99ueu9Ge99e999Gd98ue98isPdilvboberrwDqklve9Weiiviebeoweuecj:Gdkr9Avo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbK9TW79O9V9Wt9F9NW9UWV9HtW9u9H9U9NW9Ut7beL9TW79O9V9Wt9F9NW9UWV9HtW9o9VV9T9H27bil79IV9RblDwebcekdorq;X9PPdbk;e8EvHuw99euv99wu8Jjjjjbc;Wb9Rgk8Kjjjjbakcxfcbc;Kbz:fjjjb8AakcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgxBdxakceBd2adci9Uhmalcd4alfhPcehsinasgzcethsazaP6mbkakcuazcdtgsazcFFFFi0Ecbyd:W:2:cjbHjjjjbbgPBdzakcdBd2aPcFeasz:fjjjbhHaDcd4hOarcd4hAavcd4hCdnalTmbazcufhrcbhvindndnaHcbaiavaC2cdtfgzydlgDaDcjjjj94SEgPcH4cbaoavaA2cdtfgsydlgXcs4aXcjjjj94SE7aP7c:F:b:DD2cbazydbgQaQcjjjj94SEgPcH4cbasydbgLcs4aLcjjjj94SE7aP7c;D;O:B8J27cbazydwgKaKcjjjj94SEgzcH4cbasydwgYcs4aYcjjjj94SE7az7c:3F;N8N27awavaO2cdtfgzydlg8AazydbgE7cFFFFrGgzcm4az7c:fjjK27arGgPcdtfgzydbgscuSmba8A::h3aE::h5aY::h8EaX::h8FaL::haaK::hhaD::hgaQ::h8JcehDinaDhzdnaiasaC2cdtfgDIdba8J9CmbaDIdlag9CmbaDIdwah9CmbaoasaA2cdtfgDIdbaa9CmbaDIdla8F9CmbaDIdwa8E9CmbawasaO2cdtfgDIdba59CmbaDIdla39BmikazcefhDaHaPazfarGgPcdtfgzydbgscu9hmbkkazavBdbavhskaxavcdtfasBdbavcefgval9hmbkkcbhPaHcbyd:0:2:cjbH:bjjjbbakceBd2ak9cb83ibakaeadaxalakcxfz:cjjjbcuamcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbh8Kakcxfakyd2gKcdtfa8KBdbakaKcefgYBd2dnadci6mbaehsa8KhzamhvindndnaeTmbascwfydbhDasclfydbhHasydbhrxekaPcdfhDaPcefhHaPhrkJbbbbh8JJbbbbJbbbbJbbbbJbbbbJbbjZJbbj:;awaHaO2cdtfgXIdbawaraO2cdtfgQIdbga:tawaDaO2cdtfgLIdlaQIdlgh:tggNaXIdlah:tghaLIdbaa:tN:tgaJbbbb9EEaaJbbbb9BEg5aiaraC2cdtfgrIdwgaaiaHaC2cdtfgHIdwg39BEa5arIdlg8FaHIdlg8L9BEa5arIdbg8EaHIdbg8M9BEg5aaaiaDaC2cdtfgDIdwg8N9BEa5a8FaDIdlgy9BEa5a8EaDIdbg8P9BEg5a3a8N9BEa5a8Lay9BEa5a8Ma8P9BEh5dnaga3aa:tNaha8Naa:tN:tgaaaNaga8Ma8E:tNaha8Pa8E:tN:tg8Ea8ENaga8La8F:tNahaya8F:tN:tggagNMMghJbbbb9Bmba5ah:r:vh8Jkazcxfa5Udbazcwfaaa8JNUdbazclfaga8JNUdbaza8Ea8JNUdbascxfhsazczfhzaPcifhPavcufgvmbkkcbhzakcxfaYcdtfcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdbakaKcdfgPBd2dnadTmbaDhsinasazBdbasclfhsadazcefgz9hmbkkakcxfaPcdtfcuamcdtadcFFFF970Ecbyd:W:2:cjbHjjjjbbgvBdbakaKcifgzBd2akcxfazcdtfamcbyd:W:2:cjbHjjjjbbgYBdbakaKclfBd2dnadci6mba8KcxfhsavhPcbhzinaPazBdbaYazfcdcbasIdbg8JJbbbb9DEa8JJbbbb9EV86bbaPclfhPasczfhsamazcefgz9hmbkkdnalTmbcbhIakydlh8Rakydbh8SinaIcdthzdna8SaIcefgIcdtfydbgsa8SazfydbgzSmbasaz9RhQa8RazcdtfhLcbhRinaLaRcdtfg8Uydbgzcd4g8Vci2g8WazciGcdtgsyd:e:G:cjbfhza8Wasydj:G:cjbfhsdnaeTmbaeazcdtfydbhzaeascdtfydbhskdnaRcefgRaQ9pmbaxazcdtfydbhKaxascdtfydbhEaYa8Vfh8Aava8Vcdtfh8XaRhwinaLawcdtfgXydbgzcd4gsci2gOazciGcdtgzyd:e:G:cjbfhPaOazydj:G:cjbfhzdnaeTmbaeaPcdtfydbhPaeazcdtfydbhzkdndnaxazcdtfydbaKSmbaxaPcdtfydbaE9hmekaYasfRbbgza8ARbbgPVciSmbdnazaPGmba8VhPdna8Va8XydbgzSmba8XhHinaHavazgPcdtfgrydbgzBdbarhHaPaz9hmbkkdnasavascdtfgHydbgzSmbinaHavazgscdtfgrydbgzBdbarhHasaz9hmbkkaPasSmbaYasfgHRbbaYaPfgzRbbVciSmeavascdtfaPBdbazazRbbaHRbbV86bbkdna8UydbciGa8WfgsaDascdtfgPydbgzSmbinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkdnaXydbciGaOfgPaDaPcdtfgHydbgzSmbinaHaDazgPcdtfgrydbgzBdbarhHaPaz9hmbkkasaPSmbaDaPcdtfasBdbkawcefgwaQ9hmbkkaRaQ9hmbkkaIal9hmbkkdnadTmbcbhrinarhsdnaraDarcdtfgwydbgzSmbawhPinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkawasBdbarcefgrad9hmbkcbh8Vabcbadcltz:fjjjbhQdnadci6mbaqceGhKaDhLaeh8Acbh8Windna8Ka8WcltfgPIdxJbbbb9Bmbaea8Wci2gEcdtfhXcbhsa8VhwinaQaLasfydbcltfhzdndnaeTmba8AasfydbhHaXasc:e:G:cjbfydbcdtfydbhOaXascj:G:cjbfydbcdtfydbhxxekasc:e:G:cjbfydbaEfhOascj:G:cjbfydbaEfhxawhHkazaPIdbghaoaHaA2cdtfgrIdbg8JaPIdwg8EarIdwggNaha8JNaPIdlg5arIdlghNMMgaN:tg8FJbbbbJbbjZa8EagaaN:tg8Ea8ENa8Fa8FNa5ahaaN:tgaaaNMMg8F:r:va8FJbbbb9BEJ;As6nJbbjZaiaxaC2cdtfgrIdwaiaHaC2cdtfgHIdwg3:tg8Faga8FagNarIdbaHIdbg8L:tg8Ma8JNaharIdlaHIdlg8N:tgyNMMg8FN:tg5aiaOaC2cdtfgHIdwa3:tg3aga3agNaHIdba8L:tg8Pa8JNahaHIdla8N:tg8NNMMg3N:tggNa8Ma8Ja8FN:tg8La8Pa8Ja3N:tg8JNayaha8FN:tg8Fa8Naha3N:tghNMMJbbbbJbbjZa5a5Na8La8LNa8Fa8FNMMagagNa8Ja8JNahahNMMNg8J:rgg:va8JJbbbb9BENgh:lg8Ja8JJbbjZ9EEg8Ja8JJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZa8J:t:rNg8J:ta8JahJbbbb9DENg8Jaga8JNaKEg8JNazIdbMUdbazaaa8JNazIdlMUdlaza8Ea8JNazIdwMUdwawcefhwasclfgscx9hmbkkaLcxfhLa8Acxfh8Aa8Vcifh8Va8Wcefg8Wam9hmbkcbhrinarhsdnaravarcdtfgPydbgzSmbinaPavazgscdtfgHydbgzBdbaHhPasaz9hmbkkaQarc8W2fgzc3fJbbjZJbbj:;aYasfRbbceGEg8JUdbazc8Sfa8JUdbaza8JUdxarcefgram9hmbkkaqcdGhvcbhsaDhPaQhzindnasaPydb9hmbdndnazcwfgHIdbg8Ja8JNazIdbggagNazclfgrIdbghahNMMgaJbbbb9BmbaHa8JJbbjZaa:r:vgaNUdbarahaaNUdbazagaaNg8JUdbxekaHa8JJbbbbNUdbarahJbbbbNUdbazagJbbbbNg8JUdba8JJbbjZavEh8Jkaza8JUdbkaPclfhPazczfhzadascefgs9hmbkcbhzaQhsindnazaDydbgPSmbasaQaPcltfgPydwBdwasaP8Pdb83dbkaDclfhDasczfhsadazcefgz9hmbkkdnakyd2gsTmbascdtakcxffc98fhzinazydbcbyd:0:2:cjbH:bjjjbbazc98fhzascufgsmbkkakc;Wbf8Kjjjjbk;:levucualcefgocdtaocFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdbcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdlabydbclfcbalcdtz:fjjjbhoadci9UhwdnadTmbdnaeTmbaehvadhrinaoaiavydbcdtfydbcdtfgDaDydbcefBdbavclfhvarcufgrmbxdkkadhraihvinaoavydbcdtfgDaDydbcefBdbavclfhvarcufgrmbkkdnalTmbcbhraohvinavydbhDavarBdbavclfhvaDarfhralcufglmbkkdnadci6mbabydlhrcbhlcdhvindndnaeTmbaiaealfgqydbcdtfhDaiaqcwfydbcdtfhdaiaqclfydbcdtfhqxekaialfgDcwfhdaDclfhqkadydbhdaqydbhqaoaDydbcdtfgDaDydbgDcefBdbaraDcdtfavc9:fBdbaoaqcdtfgDaDydbgDcefBdbaraDcdtfavcufBdbaoadcdtfgDaDydbgDcefBdbaraDcdtfavBdbalcxfhlavclfhvawcufgwmbkkabydbcbBdbk:SEvxui99duv99xu8Jjjjjbc;Wb9Rgw8Kjjjjbawcxfcbc;Kbz:fjjjb8AawcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdxawceBd2adci9Uhqalcd4alfhkaoz:mjjjbhocehxinaxgmcethxamak6mbkawcuamcdtgxamcFFFFi0Ecbyd:W:2:cjbHjjjjbbgkBdzawcdBd2akcFeaxz:fjjjbhPavcd4hsdnalTmbamcufhzcbhHindndnaPcbaiaHas2cdtfgmydlgvavcjjjj94SEgxcH4ax7c:F:b:DD2cbamydbgOaOcjjjj94SEgxcH4ax7c;D;O:B8J27cbamydwgAaAcjjjj94SEgmcH4am7c:3F;N8N27azGgkcdtfgmydbgxcuSmbaA::hCav::hXaO::hQcehvinavhmdnaiaxas2cdtfgvIdbaQ9CmbavIdlaX9CmbavIdwaC9BmikamcefhvaPakamfazGgkcdtfgmydbgxcu9hmbkkamaHBdbaHhxkaDaHcdtfaxBdbaHcefgHal9hmbkkcbhkaPcbyd:0:2:cjbH:bjjjbbawceBd2aw9cb83ibawaeadaDalawcxfz:cjjjbcuaqcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbhLawcxfawyd2gKcdtfaLBdbawaKcefgOBd2dnadci6mbaehxaLhmaqhHindndnaeTmbaxcwfydbhzaxclfydbhvaxydbhPxekakcdfhzakcefhvakhPkJbbbbhQdnaiavas2cdtfgvIdbaiaPas2cdtfgPIdbgX:tgYaiazas2cdtfgzIdlaPIdlgC:tg8ANavIdlaC:tgCazIdbaX:tgEN:tgXaXNaCazIdwaPIdwg3:tg5NavIdwa3:tg3a8AN:tgCaCNa3aENaYa5N:tgYaYNMMg8AJbbbb9BmbJbbjZa8A:r:vhQkamcxfa8AJbbbb9CBdbamcwfaXaQNUdbamclfaYaQNUdbamaCaQNUdbaxcxfhxamczfhmakcifhkaHcufgHmbkkcbhmawcxfaOcdtfcuadcdtg8EadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgvBdbawaKcdfg8FBd2dnadTmbavhxinaxamBdbaxclfhxadamcefgm9hmbkkdnalTmbcbhaawydlhhawydbhginaacdthmdnagaacefgacdtfydbgxagamfydbgmSmbaxam9RhAahamcdtfh8Jcbh8Kina8Ja8Kcdtfg8Lydbgmcd4gkci2g8MamciGcdtgxyd:e:G:cjbfhma8Maxydj:G:cjbfhxdnaeTmbaeamcdtfydbhmaeaxcdtfydbhxkdna8Kcefg8KaA9pmbaLakcltfhOaDamcdtfydbh8NaDaxcdtfydbhya8KhHina8JaHcdtfg8Pydbgmcd4gkci2gzamciGgPcdtgmyd:e:G:cjbfhxazamydj:G:cjbfhmdnaeTmbaeaxcdtfydbhxaeamcdtfydbhmkdndnaDamcdtfydba8NSmbaDaxcdtfydbay9hmekaOIdwaLakcltfgmIdwNaOIdbamIdbNaOIdlamIdlNMMao9ETmbaOydxamydx9hmbdna8LydbciGa8MfgxavaxcdtfgkydbgmSmbinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbka8PydbciGhPkdnaPazfgkavakcdtfgPydbgmSmbinaPavamgkcdtfgzydbgmBdbazhPakam9hmbkkaxakSmbavakcdtfaxBdbkaHcefgHaA9hmbkka8KaA9hmbkkaaal9hmbkkdndndnadTmbcbhzinazhxdnazavazcdtfgHydbgmSmbaHhkinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbkkaHaxBdbazcefgzad9hmbkcbh8Mabcbadcx2z:fjjjbh8Padcd9nmeavhAaeh8NcbhyinaLaycltfhkaeayci2g8JcdtfhDcbhxa8MhHina8PaAaxfydbcx2fhmdndnaeTmba8NaxfydbhzaDaxc:e:G:cjbfydbcdtfydbhOaDaxcj:G:cjbfydbcdtfydbhPxekaxc:e:G:cjbfydba8JfhOaxcj:G:cjbfydba8JfhPaHhzkamakIdbaiaPas2cdtfgPIdwaiazas2cdtfgzIdwgC:tgoaoNaPIdbazIdbgY:tgQaQNaPIdlazIdlg8A:tgXaXNMMaiaOas2cdtfgPIdwaC:tgCaCNaPIdbaY:tgYaYNaPIdla8A:tg8Aa8ANMMNgE:rg3J;As6nJbbjZaoaCNaQaYNaXa8ANMMJbbbbJbbjZa3:vaEJbbbb9BENgQ:lgoaoJbbjZ9EEgoaoJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZao:t:rNgo:taoaQJbbbb9DENgoNamIdbMUdbamakIdlaoNamIdlMUdlamakIdwaoNamIdwMUdwaHcefhHaxclfgxcx9hmbkaAcxfhAa8Ncxfh8Na8Mcifh8MaycefgyaqSmdxbkkabcbadcx2z:fjjjb8Axekcbhxavhka8Phmindnaxakydb9hmbJbbbbhodnamcwfgPIdbgQaQNamIdbgXaXNamclfgzIdbgCaCNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaQaoNUdbazaCaoNUdbamaXaoNUdbkakclfhkamcxfhmadaxcefgx9hmbkkdnarJbbbb9ETmbawcxfa8Fcdtfcuadcltg8Pa8EcFFFFi0Ecbyd:W:2:cjbHjjjjbbg8JBdbdndnar:ngo:lJbbb9p9DTmbao:Ohmxekcjjjj94hmkaKcifh8Famce9imbamcqamcq9iEh8Nadci6hLcbhAina8Jcba8Pz:fjjjbhPdnaLmbcbhDavhOinavaDcx2fhecbhxinabaOaxfydbgzcx2fgmIdwhoabaeaxcj:G:cjbfydbcdtfydbgHcx2fgkIdwhQamIdbhXakIdbhCamIdlhYakIdlh8AaPazcltfgmamIdxJbbjZMUdxamamIdbaCaX:taoaQNaXaCNaYa8ANMMgXaXNJbbbbaXJbbbb9EEgXNgCMUdbamamIdla8AaY:taXNgYMUdlamaQao:taXNgoamIdwMUdwaPaHcltfgmamIdxJbbjZMUdxamamIdbaC:tUdbamamIdlaY:tUdlamamIdwao:tUdwaxclfgxcx9hmbkaOcxfhOaDcefgDaq9hmbkkdnadTmbaraA:Z:tgoJbbjZaoJbbjZ9DEJbbbZNh8AcbhxavhkabhzaPhmindnaxakydb9hmbamcxfIdbgQJbbbb9ETmbJbbbbhodnamcwfIdba8AaQ:vgQNazcwfgPIdbMgXaXNamIdbaQNazIdbMgCaCNamclfIdbaQNazclfgHIdbMgQaQNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaXaoNUdbaHaQaoNUdbazaCaoNUdbkakclfhkazcxfhzamczfhmadaxcefgx9hmbkkaAcefgAa8N9hmbkkdnadTmbcbhmabhxindnamavydbgkSmbaxabakcx2fgkydwBdwaxak8Pdb83dbkavclfhvaxcxfhxadamcefgm9hmbkkdna8FTmba8Fcdtawcxffc98fhminamydbcbyd:0:2:cjbH:bjjjbbamc98fhma8Fcufg8Fmbkkawc;Wbf8Kjjjjbk9teiucbcbyd:4:2:cjbgeabcifc98GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:4:2:cjbgeabcrfc94GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:4:2:cjbge9Rcifc98GaefgbBd:4:2:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk9pee98abab:Igbabab:Ige:Iab9e9P9q;U;G9c:t;58::I9e8N8Es;O:h;a9w:;:G:Iae9e9c86v;H9t9v:LZ:Iab9e:b9ExpFF;F:;:I9ebbbbbb;WZ:G:G:G:2k0ed98ababab:Ige:Igdaeae:I:Iae9e:NS87:m:h;n;g8::I9et;N;k;I;5bI:;:G:Iadae9e:Y;79U:jzH:bZ:I9e93:S;l9u9v9v;f:;:G:Iab:G:G:2k:K8Flqud98zul988Jjjjjbc:Wl9Rgv8Kjjjjbcbhoadc99fcK9Tgrcbarcb9kEgwc9O2adfhDdnalcdtc:q:G:cjbfydbgqaicufgkfgdcb9imbawak9RhxdnadTmbaqaifgdceGhmawcdtaicdt9Rc:O:G:cjbfhradc9:GhPavc;adfhdcbhoin9ebbbbbbbbhs9ebbbbbbbbhzdnaxaofgHcb9imbarc98fydb:3hzkadaz85ibdnaHcu9imbarydb:3hskadcwfas85ibadczfhdarcwfhraPaocdfgo9hmbkamTmeaxaofhxkdndnaxcb9omb9ebbbbbbbbhzxekaxcdtyd:G:G:cjb:3hzkavc;adfaocitfaz85ibkaDc9OfhOcbhdaqcbaqcb9kEhmaic;:FFFrGhHaiceGhAaicitavc;adffc9WfhPinadhxdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbaPhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaATmekabarcitf8Ribavc;adfaxakfar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibaPcwfhPaxcefhdaxam9hmbkaic;:FFFrGhHaiceGhCc8VaD9RhXc8WaD9RhQavc;Gifc98fgLaqcdtfhKawcdtc:G:G:cjbfhwavc;adfc94fhYavc;Gifc9Wfh8Aavc9WfhEaDc9Nfh3aqhxdninavaxcitgdf8Ribhzdnaxce9imbcbhrdndnaxce9hmbaxhdxekaxceGhmaxc;:FFFrGhPaEadfhdcbhravc;Gifhoinaoaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbaoclfadcwf8Ribas:Ggz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbad8Ribas:Ghzaocwfhoadc9WfhdaParcdfgr9hmbkamTmeaxar9Rhdkavc;Gifarcdtfaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbavadcitfc94f8Ribas:GhzkazaOz:njjjbgz9ebbbbbb;aZ:I:C9ebbbbbba;a:Iaz:Ggzaz;8dg5:3:HhzdndndndndnaOce9ig8Embavc;Gifaxcdtfc98fgdadydbgdadaQ91gdaQt9RgoBdbaoaX91h8Fada5fh5xekaOmeavc;Gifaxcdtfc98fydbcL91h8Fka8Fce9imdxekcdh8Faz9ebbbbbb;GZ9Mmbcbh8Fxekcehodnaxce9imbcbhrcbhPdnaxceSmbaxceGhaaxc;:FFFrGhAcbhravc;GifhdcbhPinadydbhodndndndnaPTmbcFFFrhPxekaoTmecjjjwhPkadaPao9RBdbcbhPxekcehPkadclfgmydbhodndndndnaPmbcFFFrhPxekaoTmecjjjwhPkamaPao9RBdbcehPcbhoxekcbhPcehokadcwfhdaAarcdfgr9hmbkaaTmekavc;GifarcdtfgrydbhddndnaPTmbcFFFrhoxekcehoadTmecjjjwhokaraoad9RBdbcbhokdna8EmbcFFFihddndna3PdebdkcFFFehdkavc;Gifaxcdtfc98fgrarydbadGBdbka5cefh5a8Fcd9hmb9ebbbbbb;WZaz:Hhzcdh8Faombaz9ebbbbbb;WZaOz:njjjb:Hhzkdnaz9ebbbbbbbb9Imbdnaxaq9mmbaxaq9RgdciGhrcbhoaxhPdndnaqax9Rc980mbadc98Ghma8AaxcdtfhdcbhoaxhPinadydbadclfydbadcwfydbadcxfydbaoVVVVhoadc9WfhdaPc98fhPamc98fgmmbkarTmekaLaPcdtfhdinadydbaoVhoadc98fhdarcufgrmbkkaoTmbavc;Gifaxcdtfc98fhdinaxcufhxaOc9OfhOadydbhoadc98fhdaoTmbxlkkaKhdaxhPinaPcefhPadydbhoadc98fhdaoTmbkaYaiaxfcitfhminavc;adfaxaifgAcitfawaxcefgxcdtfydb:385ibdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbamhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaCTmekabarcitf8Ribavc;adfaAar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibamcwfhmaxaP9imbkaPhxxekkdndnazcKaD9Rz:njjjbgz9ebbbbbb9Wc9MTmbavc;Gifaxcdtfaz9ebbbbbb9W8::I;8dgd:39ebbbbbb9W;b:Iaz:G;8dBdbaxcefhxaDhOxekaz;8dhdkavc;GifaxcdtfadBdbkdnaxcb9imb9ebbbbbb;WZaOz:njjjbhzdndnaxceGTmbaxhoxekavaxcitfazavc;Gifaxcdtfydb:3:I85ibaxcufhoaz9ebbbbbb9W8::IhzkdnaxTmbaocefhraocdtavc;Giffc98fhdaocitavfc94fhoinaoaz9ebbbbbb9W8::Igsadydb:3:I85ibaocwfazadclfydb:3:I85ibadc94fhdaoc9Wfhoas9ebbbbbb9W8::Ihzarc9:fgrmbkkavaxcitfhHaxhdindndnaqaxadgi9RgAaqaA9iEgdcb9omb9ebbbbbbbbhzxekadcefgociGhrdndnadci9pmbcbhd9ebbbbbbbbhzxekcbhPcbaoc98G9Rhm9ebbbbbbbbhzcbhdinadc1:2:cjbf8RibaHadfgocKf8Rib:Iadcj:2:cjbf8Ribaoczf8Rib:Iadc;4:1:cjbf8Ribaocwf8Rib:Iadc;W:1:cjbf8Ribao8Rib:Iaz:G:G:G:GhzadcafhdamaPc98fgP9hmbkarTmecbaP9Rhdkadcithdinadc;W:1:cjbf8RibaHadf8Rib:Iaz:Ghzadcwfhdarcufgrmbkkavc:GefaAcitfaz85ibaHc94fhHaicufhdaicb9kmbkkdndndndndnalPleddblk9ebbbbbbbbhhdnaxce9imbaxhddnaxceGTmbavc:Gefaxcitfgdc94fgoao8Ribgzad8Ribgs:Ggg85ibadasazag:H:G85ibaxcufhdkaxceSmbadcdfhoadcitavc:Geffc9Wfhdinadad8Ribgsadcwfgr8RibggadczfgH8Ribg8J:Ggz:Gg8K85ibaHa8Jagaz:H:G85ibarazasa8K:H:G85ibadc9Wfhdaoc9:fgocd9kmbkaxceSmbaxcefhoaxcitavc:Geffc94fhdinadad8Ribgzadcwfgr8Ribgs:Ggg85ibarasazag:H:G85ibadc94fhdaocufgocd0mbkaxcefhoavc:Gefaxcitfhd9ebbbbbbbbhhinahad8Rib:Ghhadc94fhdaocufgocd0mbkkav8Ri:Gehza8Fmdaeaz85ibaeah85izaeav8Ri:Oe85iwxikdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibxdkdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibav8Ri:Geaz:Hhzcehddnaxce9imbaxciGhodnaxcufci6mbaxc;8FFFrGhHavc:Gefcafhdcbhrinazadc9Of8Rib:Gadc9Wf8Rib:Gadc94f8Rib:Gad8Rib:GhzadcafhdaHarclfgr9hmbkaoTmearcefhdkavc:Gefadcitfhdinazad8Rib:Ghzadcwfhdaocufgombkkaeaz:Aaza8FE85iwxekaeaz:A85ibaeah:A85izaeav8Ri:Oe:A85iwkavc:Wlf8Kjjjjba5crGk:ediiue98eu8Jjjjjbcz9Rgd8Kjjjjbdndnab:8gicFFFFrGglc;A:F:K;Ul0mbaeab:7gvav9e:d;i;j9T8W9F;KZ:I9ebbbbbbUJ:G9ebbbbbbU;d:Ggv9ebbb9q;7h;5:;:I:Gav9e9J9I8A9H:0z9r:::I:G85ibav;8dhlxekdnalcjjj;8r6mbaeabab:t:785ibcbhlxekadalalcL4c;Q9:fgocLt9R:::785iwadcwfadaocecbz:kjjjbhlad8Ribhvdnaicu9kmbaeav:A85ibcbal9Rhlxekaeav85ibkadczf8Kjjjjbalk;piiiue99e988Jjjjjbcz9Rge8Kjjjjbdndnab:8gdcFFFFrGgic;A:F:K;6i0mbJbbjZhlaicjjj;mi6meab:7z1jjjbhlxekdnaic;r:N;T:dl0mbdnaic;K:x;Bjl6mb9eKR9e9u;7hDn9eKR9e9u;7hD;aadcb9iEab:7:Gz1jjjb:mhlxdkab:7hvdnadcu9kmbav9eKR9e9u;7h;5Z:Gz:jjjjbhlxdk9eKR9e9u;7h;5Zav:Hz:jjjjbhlxekdnaic;v;J1:hl0mbdnaic;G;B:;:fl6mb9eKR9e9u;7hYn9eKR9e9u;7hY;aadcb9iEab:7:Gz1jjjbhlxdkdnadcu9kmb9e;sh8Zu98;zO;aab:7:Hz:jjjjbhlxdkab:79e;sh8Zu98;zO;a:Gz:jjjjbhlxekdnaicjjj;8r6mbabab:thlxekabaecwfz:ljjjbhiae8RiwhvdndndndnaiciGPlbedibkavz1jjjbhlxikav:Az:jjjjbhlxdkavz1jjjb:mhlxekavz:jjjjbhlkaeczf8Kjjjjbalk:Uebdndnaecjw9imbab9ebbbbbb;Gu:IhbdnaecFs9pmbaec:b94fhexdkab9ebbbbbb;Gu:IhbaecpLaecpL6Ec:c9Wfhexekaec:b949kmbab9ebbbbbb9Gi:Ihbdnaec:49W9nmbaec;jrfhexekab9ebbbbbb9Gi:Ihbaec;W9Oaec;W9O0EcMsfhekabaecFrf:T9c80:g:;:Ikk;mQdbcj:Gdk:WQebbbdbbbbbbbebbbibbblbbblbbbobbb:d;5:Ib9e9o9Ub;88PXb;r9x8Nb;D80;1b9I;B;ab88:z:vbc:qJb9J9r;:b:7;E:Rb:39H;fb869U8Kb;s9n9cb6o;GbD;Q8Ub3M;rb;R5;:b8P:X3b;O8::Nb;181:cb9e:78Ub:C;P:eb:08M9Wbc9:9Fb;w:r85b9t:d85b:C;085b:l9F:eby;5:9b;48F87b;EF:xbs:yvbH8V;Vbq9A:lb9T8F9Tb;p9:BbD;l8NbS9p:3b:E9MZbR;Q9Fb:68N91b;L;R;hb8997;Xb;385rbM9s:kb;79R;Qb8F:X9Fbw9D:nb8Wi9wb97;8Sb;W:R9Rba:8;pbB;0:Ab;J:P5b9E9H:rbwE;Mb:f:zWb:GC9Fb:nn9Obj;yFb8N79nboo8Xb;k9wXb;j:O7b97;I9Gb9R:m;abY;e9hb;n9N;dbD;O;Cb9z:dIb:l4;eb:M3:wb9e:V;DbY9x;rb:L8:vbvrFb8Z9:Zb;c8Y;Ob:y9p;Eb:7998Yb8M89;db8E9R;Vb:F;49Eb818F86bu;Y;kb;X:h5b98:qhbf8K98b;v9U;6b8WR93bX87Jb:1C;gb;dY:Db:T;e;cb8S9ncbxb9Db:g99Sb;JGRb:B;g:Ab8Z9Ibb:0;s98b:0:N:xb839v;vb;x8:;2b:JzKb9n4;8b9K:DIb9W;x:Rb9J98;4b96:W9xbLX;Nb;a69wb87;w;zb:N:eUb8K8J;lb;w:k93b9A9u8Jbb8F:5b;XqEbY;o;Fb:F8XFb9M8Efb:z9x9Hb:S;79hb9:u;ybgW:3b8Y;O:jb;M:;9Gb;V;e;nb2BDb9DZ;ubQ;E;xb9y87;Eb;E:BMb;sgyby:g;Ob;I9y9nb;g;k8Ybw;JQb;G99;lbL;a9qb;Z5:NbK;G9Bb8UA80b:dO9Ib:d9ieb;1:o9Bb:T:Wub8E;P;Yb9i9kJbz9N;tb:Q;D;yb:U9F9cbf9H;obqy:Kb;t:z:0bo:M;Yb9C93ub:J;c:db9H881b:k794b:V:m9Ab9V;x:9bR:M9Jb;0:;;lb:n:b;Vb8M;b9Nb9v;kTb;k;zBby:O;sb;c9H:nbO;j93bl8MCbOS:Bb;e9z;eb;i;f9eb9n:Y:rbbL;Zb;uJ:Tb8P6;Lbp;vzbb::;8b8EN;mb9W;o;UbA8:;1b;S;Xjb:Z;N;db;h;4yb:tvNb;bG8:b8UD:ZbkT;Zb1O:Cb:Ra97b8U:1:Fb9hM;cb978Y8Vbx9v9TbV:N:qb9R;N8Fb8X;l:wb95Q9kbc95;Ib;0;F:jb;ON:xb;I;M:eb:z8X:xb1;T9Rb9F9FBb:7pPb9i:A:0b9N:K2bGV9cb:n9D8Yb:FX:4b:8;LDb:n8X8Lb;3t85b8Wv3bmxeb0w9Ob8S;U9yb9h:Q:qbt;Ndb:9;w8Kb;399:Mb9U9iVb:FQ;Vb:oN:Mb:0:r;2b;r9t9rb;pq;Yba:y8Zb;109:b:Y9J9Ob;D8:9Fbn9Dib:f:jub9v9s8Pb839K;ab9T;yzb8Y9i8Yb9B9m91b9oG;ubT9u9UbkD;bbI;19PbC9M;vb8Nr:Db9Dl9qb:087;Bb;Q4;fb:h;5Lb69R99b58N:6b:w9P8Pb;g;m:Sb:TC9ub:q;Ifb1;z:jb8SV9qbl:K::b93rNb;Z8W9Wbb;88Nb;QG:Ob9M;c6b9K;G89b:x;D:db:JZ:xbJNpbm:g:mb8Xc;EbM85:Db;D9W:mbL:3;Nbw;F87bX838Rb9Cj:Gb9Aj:tbzHMbs;O;yb2j:Vb;BF0bU:qsb9zK4b9I:LXb9H;l:7b;h:j:5bzn:9b;s;Ylb6918Nb;R:2;2b;Bg:7bqC:Qb:j8M8Vb9K:d4bD878ZbPN8Ab9r86:Qb5:J;cb:V;T:Ub9C8MOb9T;c9nbR96:Cb;a9w:xbiZ:dbD;W;2b8Rn:mb9T8X:zb85:0rbxaXb;y;d9Bb;1M;eb;g:T0b9o;k:Lb:N83;nb;M:PBb:RMNb;D9c9ObY9J;Eb4:m;Vb9O:l9sb;8;B83b:U:H:Rb;FX8Xbb:U:Hbx;7;Ab9K9n9Mb;Tv:3b8PW8Wb9x9w:;b9hF86bf;5:5b91::;Zby:t;Fb:Rj8Wb9M:m;2bl;lXb;6gob;z;K5b89:Z:Kb9xE:pbB;nDb9o9c;PbA:::Kb8Z8J:1b;W:Q8Ab9pW:Ob;s;b:LbkZsb9B94;nb8J;54b97:llb:jLVb;g:M9tb9V9U;Ib;V;Rbb:B9k9yb;e;A:3b:Q9M:6b4;p;pb;rd5b:X;XRb:m:z;bb;d:T93b:g9i;Ab;39D:Gb;gj;0b:S;W8Vb;D;S:AbZ9C:8b;q;E9Tb:q;h8FbI;B:2b:J8L86bb:V:Ab:T9t:tb:29xlb8PR:0b0j9:b;Ar:Nb4:QPb979z:HbQOIb;C:3Rb;6;Lpb:j;B;:b:j::pb;K42bo:P;8b8:j9Wb:f9UXbp:hFby8:rb9H9N8ZbIK:gb9n:9;Qb:Z;N:Vb:p9T9Ub:v9N85b8X:;9Bb:e;x9ib8W;FQb;hRJb8L9H81b;j9W;ob8W;l:4b:;2pb:Kb:Ibv2;Kb9A;D:Gbh9V9hb9IO;sb:59C:eb9W9H6b9R9w;Gb:z9seb9q9v83b8E;v:3b8Z;X;ebA9U9Fb9D8W;Kb:f8U:Pb5:Y;db:H8YBbw:3:Kb;Q:X;ubQ;3hb:p9P;Kb8NF93bxijb:nnRb9p;n:Gba:L:zb:Z:I;tb8V9Dqb:0;59cbH;A;lb99::;qb:B;B;bb:RL:9b;k:I:bbwf9Cb8U9vLb8Nb9vbuC;Wb;Hr:gbCk9Kb:wc:nb:h::;Eb;ApIb9R8L:2b97:j80bv;Z;:b:5:;:Eb9Of9pb9kI:Ob9p;e9AbR;4:8b;x9A:yb;0;h:vbm9n:nba86:Mb:K9x9FbCZ:XbjU:vb;maebG;D:gb;j;E:2b:;9G;1b9nWHber9Rb:m:W:Sb:Y;a;qb9r9v9ib8E;7Pb:vV;db:Jo87b;an81bo;C97b;GT;mb9o8P;6b;w;k;ib;O;Zcb989K;Eb:B9K;yb;z::8Xb:K:x;db939y;ub9P;J;fb;W;AAb:68688bSKSb9v919Fb;s:9;1b9UM;gb:S8U9DbP9e;Tb38:9cb9H;e:hb8Pp;Pb;N;w;Zbg98;kb9V:r81bw;G;fbF;x:nb9Uf;Ib:Wp;gb:tw;bb989Dtb9R:T:Yb;n9U:Db8:V97b;gHfb;3;p:Pb8P7;Fb:1;j:6b:3b9rb;I:Ymbt:68Kb;L999Gbt;y:kbmX8Sb:bKxb9:9MNbe8PQb:F964bpp::b9wT;Vb;z9:Bb;S;zAb:l:6:5b;e:x;8b8X:O8Nb;X9U;dbN;fBb;y:O9wb:0:O:1b;p;mPbO:jRb9V9x80b8S9w:jb:z;o;Jb;wa:5b9R9E:Qb8:I:CbH9F;mbpk9kb;H;0;7b:o879Tb;I:g8Sb;P;u:eb;8:0:Pb;V;U;rb8U81;jb8V859HbUh9ebE;z;ib:b;8qb;79kfb8V3;yb9t:0:eb9o:z:mb9ug;mbI9v;Cb;a;g;wbkY:wb8A9W:4b9P:v9Kb8M9A9GbZ9s;UbuHsb;0:1Hb;8;l;1b80:8Rb80:8;Ub;O9D;mb;D9E9Gb9N:o:BbM8Z;Vb;jL:4b9H9y:Bb;H9x:8b9r:d;gb;y8:zb;DG9ibR3;Db:VK:Hbh8SSb9z;Z;xb;z96:yb:E9u;ab9p:g;6b9wo;8b;L95:Ub:jgBbU:Tgb9N:t;Cb9v;O:Qb:c8MUb;k;N:Bb9rm:Kb:z8Z:Xb:P;xPb9Pv9ibW:Y;Wbu1:Nb19m:xb;5;rBbhM:Zb97:c9kb:y;phbn:F;Cb;C9h9vb;Ht86b9N;R9cb;::D;Fb9E;u9Fb979N:Kb:6:S96b9v;2:Ib8R18Jbc:69vb9z9UwbhI:gb859h:db:j;J;Mb;L:E;ub6;7nbF9w;Pb3s;kb;f9z:kbN;68Rb;t;b;fbs;f;pb;B9A:Ub9h;f:gb:fJ9Ibh:g87b8S95Nbz9H:hbI9m97bj8S8AbJ:;Ob18M:qb9488:jb:O;e;Kb;L;B97b;e86;cb8M;0;Qb;39N:kbmM:;bW:J8Rb89:t:Xb:998kb:K9r;Cb8N;D9Jb9P;H;Db:ANYb:O8P:vb9O;oybD;T:0b9e:Fab9o:y;kb9W:c9Jb9:988Jbs:58Yb:N;1:obC9w;Nbh;Xwb:1:DIb9V9:9nb:LY9rb:1;5:Rb:c;F;wb:w;D9HbQBdb;e86:Fb:d:I:HbV;T9Tb85:n96b:c:4:Pb9R8Y9CbS8N9Bbb80;Tb;sb93b;8;09vbe9z9nb;GGjbbbbbbbbbbbbn;7h;5ZbbbbR9et8:bbbj:yS;488bbb9G9r;m9487bbbj:dE;W85bbbna8L96Ubbbjg:c;JBbbbb5;Z9P81bc:W:2dkxebbbdbbbn:Bbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a,s=WebAssembly.instantiate(n(t),{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function n(p){for(var d=new Uint8Array(p.length),l=0;l<p.length;++l){var o=p.charCodeAt(l);d[l]=o>96?o-97:o>64?o-39:o+4}for(var g=0,l=0;l<p.length;++l)d[g++]=d[l]<60?e[d[l]]:(d[l]-60)*64+d[++l];return d.buffer.slice(0,g)}function i(p){if(!p)throw new Error("Assertion failed")}function r(p){return new Uint8Array(p.buffer,p.byteOffset,p.byteLength)}function c(p,d,l,o,g,u,f,m,x,y){var v=a.exports.sbrk,M=v(d*16),_=p?v(p.byteLength):0,w=v(l.byteLength),E=v(u.byteLength),A=v(m.byteLength),I=new Uint8Array(a.exports.memory.buffer);p&&I.set(r(p),_),I.set(r(l),w),I.set(r(u),E),I.set(r(m),A),a.exports.meshopt_generateTangents(M,_,d,w,o,g*4,E,f*4,A,x*4,y),I=new Uint8Array(a.exports.memory.buffer);var S=new Float32Array(I.buffer,M,d*4).slice();return v(M-v(0)),S}function h(p,d,l,o,g,u,f){var m=a.exports.sbrk,x=m(d*12),y=p?m(p.byteLength):0,v=m(l.byteLength),M=new Uint8Array(a.exports.memory.buffer);p&&M.set(r(p),y),M.set(r(l),v),a.exports.meshopt_generateNormals(x,y,d,v,o,g*4,u,f),M=new Uint8Array(a.exports.memory.buffer);var _=new Float32Array(M.buffer,x,d*3).slice();return m(x-m(0)),_}var b={Compatible:1,ZeroFallback:2};return{ready:s,supported:!0,generateTangents:function(p,d,l,o,g,u,f,m){i(p===null||p instanceof Uint32Array||p instanceof Int32Array||p instanceof Uint16Array||p instanceof Int16Array),i(p===null||p.length%3==0),i(d instanceof Float32Array),i(d.length%l==0),i(l>=3),i(o instanceof Float32Array),i(o.length%g==0),i(g>=3),i(u instanceof Float32Array),i(u.length%f==0),i(f>=2),i(d.length/l==o.length/g),i(d.length/l==u.length/f),i(p!==null||d.length/l%3==0);for(var x=0,y=0;y<(m?m.length:0);++y)i(m[y]in b),x|=b[m[y]];var v=d.length/l,M=p?p.length:v,_=p===null||p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return c(_,M,d,v,l,o,g,u,f,x)},generateNormals:function(p,d,l,o,g){i(p===null||p instanceof Uint32Array||p instanceof Int32Array||p instanceof Uint16Array||p instanceof Int16Array),i(p===null||p.length%3==0),i(d instanceof Float32Array),i(d.length%l==0),i(l>=3),i(p!==null||d.length/l%3==0),i(o>=0&&o<=Math.PI),g=g||0;var u=d.length/l,f=p?p.length:u,m=p===null||p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return h(m,f,d,u,l,o,g)}}})();var ui=wa.ready;function pi(t,e){let a=t.attributes.position,s=t.attributes.normal,n=t.attributes.color,i=t.attributes.aux,r=a.count;if(!wa.supported||r/3<=e*1.15||t.groups.some(_=>_.materialIndex&&_.count))return t;let c=new Map,h=[],b=new Uint32Array(r);for(let _=0;_<r;_++){let w=`${Math.round(a.getX(_)*500)},${Math.round(a.getY(_)*500)},${Math.round(a.getZ(_)*500)},${Math.round(n.getX(_)*60)},${Math.round(n.getY(_)*60)},${Math.round(n.getZ(_)*60)},${i.getZ(_)}`,E=c.get(w);E||c.set(w,E=[]);let A=E.find(I=>{let S=h[I];return s.getX(_)*s.getX(S)+s.getY(_)*s.getY(S)+s.getZ(_)*s.getZ(S)>-.3});A===void 0&&(E.push(A=h.length),h.push(_)),b[_]=A}let p=h.length,d=new Float32Array(p*3),l=new Float32Array(p*3),o=new Float32Array(p*3);h.forEach((_,w)=>{d.set([a.getX(_),a.getY(_),a.getZ(_)],w*3),l.set([n.getX(_),n.getY(_),n.getZ(_)],w*3)});for(let _=0;_<r;_++){let w=b[_]*3;o[w]+=s.getX(_),o[w+1]+=s.getY(_),o[w+2]+=s.getZ(_)}let g=new Float32Array(p*6);for(let _=0;_<p;_++){let w=Math.hypot(o[_*3],o[_*3+1],o[_*3+2])||1;o[_*3]/=w,o[_*3+1]/=w,o[_*3+2]/=w,g.set([o[_*3],o[_*3+1],o[_*3+2],l[_*3],l[_*3+1],l[_*3+2]],_*6)}let[u]=wa.simplifyWithAttributes(b,d,3,g,6,[.02,.02,.02,.08,.08,.08],null,e*3,.012,["Prune","Permissive"]);u.length>e*4.5&&([u]=wa.simplifySloppy(u,d,3,null,e*3,.03));let f=new et,m=u.length,x=new Float32Array(m*3),y=new Float32Array(m*3),v=new Float32Array(m*3),M=new Float32Array(m*3);for(let _=0;_<m;_++){let w=u[_],E=h[w];for(let A=0;A<3;A++)x[_*3+A]=d[w*3+A],y[_*3+A]=o[w*3+A],v[_*3+A]=l[w*3+A];M[_*3+2]=i.getZ(E)}return f.setAttribute("position",new Te(x,3)),f.setAttribute("normal",new Te(y,3)),f.setAttribute("color",new Te(v,3)),f.setAttribute("aux",new Te(M,3)),f.addGroup(0,m,0),t.dispose(),f}var Rl=600,Il=700;function ds(t){return t.p?t.lo?pi(bi(t.p,!0),Il):bi(t.p,!1):t.lo?pi(di(t.a,t.name,t.seed,!0),Rl):di(t.a,t.name,t.seed,!1)}onmessage=async({data:t})=>{await ui;try{let e=ds(t.job),a={};for(let[s,n]of Object.entries(e.attributes))a[s]=[n.array,n.itemSize];postMessage({id:t.id,a,g:e.groups},Object.values(a).map(s=>s[0].buffer))}catch(e){postMessage({id:t.id,err:String(e&&e.stack||e)})}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
