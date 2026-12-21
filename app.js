var xh=0,Nl=1,yh=2;var Fl=1,vh=2,Pn=3,Wn=0,Jt=1,ln=2,qn=0,Mi=1,Mr=2,Ol=3,Bl=4,Mh=5,ri=100,bh=101,Sh=102,Eh=103,wh=104,Th=200,Ah=201,Rh=202,Ch=203,ua=204,fa=205,Ih=206,Ph=207,Lh=208,Dh=209,Uh=210,Nh=211,Fh=212,Oh=213,Bh=214,Oa=0,Ba=1,za=2,bi=3,ka=4,Ha=5,Va=6,Ga=7,Wa=0,zh=1,kh=2,Yn=0,Hh=1,Vh=2,Gh=3,Xa=4,Wh=5,Xh=6,qh=7;var zl=300,Ai=301,Ri=302,qa=303,Ya=304,br=306,ss=1e3,ii=1001,da=1002,Qt=1003,Yh=1004;var Sr=1005;var yn=1006,$a=1007;var li=1008;var Sn=1009,kl=1010,Hl=1011,vs=1012,Za=1013,ci=1014,En=1015,Ms=1016,Ja=1017,Ka=1018,bs=1020,Vl=35902,Gl=35899,Wl=1021,Xl=1022,dn=1023,rs=1026,Ss=1027,ja=1028,Qa=1029,ql=1030,eo=1031;var to=1033,Er=33776,wr=33777,Tr=33778,Ar=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,_o=37815,xo=37816,yo=37817,vo=37818,Mo=37819,bo=37820,So=37821,Eo=36492,wo=36494,To=36495,Ao=36283,Ro=36284,Co=36285,Io=36286;var $s=2300,pa=2301,ca=2302,Tl=2400,Al=2401,Rl=2402;var $h=3200,Zh=3201;var Yl=0,Jh=1,$n="",Ut="srgb",Si="srgb-linear",Zs="linear",st="srgb";var vi=7680;var Cl=519,Kh=512,jh=513,Qh=514,$l=515,eu=516,tu=517,nu=518,iu=519,ma=35044;var Zl="300 es",xn=2e3,Js=2001;var Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,ga=180/Math.PI;function si(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Pf(n,e){return(n%e+e)%e}function tl(n,e,t){return(1-t)*n+t*e}function An(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function at(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],h=i[s+1],l=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==f||h!==d||l!==m){let g=1-o,p=c*f+h*d+l*m+u*_,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let T=Math.sqrt(S),w=Math.atan2(T,p*E);g=Math.sin(g*w)/T,o=Math.sin(o*w)/T}let x=o*E;if(c=c*g+f*x,h=h*g+d*x,l=l*g+m*x,u=u*g+_*x,g===1-o){let T=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=T,h*=T,l*=T,u*=T}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],h=i[s+2],l=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+l*u+c*d-h*f,e[t+1]=c*m+l*f+h*u-o*d,e[t+2]=h*m+l*d+o*f-c*u,e[t+3]=l*m-o*u-c*f-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),l=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*l*u+h*d*m,this._y=h*d*u-f*l*m,this._z=h*l*m+f*d*u,this._w=h*l*u-f*d*m;break;case"YXZ":this._x=f*l*u+h*d*m,this._y=h*d*u-f*l*m,this._z=h*l*m-f*d*u,this._w=h*l*u+f*d*m;break;case"ZXY":this._x=f*l*u-h*d*m,this._y=h*d*u+f*l*m,this._z=h*l*m+f*d*u,this._w=h*l*u-f*d*m;break;case"ZYX":this._x=f*l*u-h*d*m,this._y=h*d*u+f*l*m,this._z=h*l*m-f*d*u,this._w=h*l*u+f*d*m;break;case"YZX":this._x=f*l*u+h*d*m,this._y=h*d*u+f*l*m,this._z=h*l*m-f*d*u,this._w=h*l*u-f*d*m;break;case"XZY":this._x=f*l*u-h*d*m,this._y=h*d*u-f*l*m,this._z=h*l*m+f*d*u,this._w=h*l*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],l=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(l-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,l=t._w;return this._x=i*l+a*o+s*h-r*c,this._y=s*l+a*c+r*o-i*h,this._z=r*l+a*h+i*c-s*o,this._w=a*l-i*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,o),u=Math.sin((1-t)*l)/h,f=Math.sin(t*l)/h;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*i),l=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*h+a*u-o*l,this.y=i+c*l+o*h-r*u,this.z=s+c*u+r*l-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new L,Wc=new Zt,Be=class n{constructor(e,t,i,s,r,a,o,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h)}set(e,t,i,s,r,a,o,c,h){let l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=i,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],l=i[4],u=i[7],f=i[2],d=i[5],m=i[8],_=s[0],g=s[3],p=s[6],E=s[1],S=s[4],x=s[7],T=s[2],w=s[5],R=s[8];return r[0]=a*_+o*E+c*T,r[3]=a*g+o*S+c*w,r[6]=a*p+o*x+c*R,r[1]=h*_+l*E+u*T,r[4]=h*g+l*S+u*w,r[7]=h*p+l*x+u*R,r[2]=f*_+d*E+m*T,r[5]=f*g+d*S+m*w,r[8]=f*p+d*x+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8];return t*a*l-t*o*h-i*r*l+i*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],u=l*a-o*h,f=o*c-l*r,d=h*r-a*c,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*h-l*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(l*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*c-h*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(il.makeScale(e,t)),this}rotate(e){return this.premultiply(il.makeRotation(-e)),this}translate(e,t){return this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},il=new Be;function Jl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function as(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function su(){let n=as("canvas");return n.style.display="block",n}var Xc={};function os(n){n in Xc||(Xc[n]=!0,console.warn(n))}function ru(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var qc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lf(){let n={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Si]:{primaries:e,whitePoint:i,transfer:Zs,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:st,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var je=Lf();function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zi,_a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zi===void 0&&(zi=as("canvas")),zi.width=e.width,zi.height=e.height;let s=zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=zi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=as("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gn(t[i]/255)*255):t[i]=Gn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Df=0,ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sl(s[a].image)):r.push(sl(s[a]))}else r=sl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_a.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Uf=0,rl=new L,Gt=class n extends Xn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ii,s=ii,r=yn,a=li,o=dn,c=Sn,h=n.DEFAULT_ANISOTROPY,l=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=si(),this.name="",this.source=new ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=zl;Gt.DEFAULT_ANISOTROPY=1;var it=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],l=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,x=(d+1)/2,T=(p+1)/2,w=(l+f)/4,R=(u+_)/4,C=(m+g)/4;return S>x&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=R/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=C/r),this.set(i,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-l)*(f-l));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-_)/E,this.z=(f-l)/E,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends Xn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Gt(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ls(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends xa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ks=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zr.copy(i.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),kr.subVectors(this.max,Bs),ki.subVectors(e.a,Bs),Hi.subVectors(e.b,Bs),Vi.subVectors(e.c,Bs),Kn.subVectors(Hi,ki),jn.subVectors(Vi,Hi),gi.subVectors(ki,Vi);let t=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-gi.z,gi.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,gi.z,0,-gi.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-gi.y,gi.x,0];return!al(t,ki,Hi,Vi,kr)||(t=[1,0,0,0,1,0,0,0,1],!al(t,ki,Hi,Vi,kr))?!1:(Hr.crossVectors(Kn,jn),t=[Hr.x,Hr.y,Hr.z],al(t,ki,Hi,Vi,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},On=[new L,new L,new L,new L,new L,new L,new L,new L],mn=new L,zr=new en,ki=new L,Hi=new L,Vi=new L,Kn=new L,jn=new L,gi=new L,Bs=new L,kr=new L,Hr=new L,_i=new L;function al(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){_i.fromArray(n,r);let o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=e.dot(_i),h=t.dot(_i),l=i.dot(_i);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var Nf=new en,zs=new L,ol=new L,vn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Nf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(ol)),this.expandByPoint(zs.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bn=new L,ll=new L,Vr=new L,Qn=new L,cl=new L,Gr=new L,hl=new L,cs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ll.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Qn.dot(this.direction),c=-Qn.dot(Vr),h=Qn.lengthSq(),l=Math.abs(1-a*a),u,f,d,m;if(l>0)if(u=a*c-o,f=a*o-c,m=r*l,u>=0)if(f>=-m)if(f<=m){let _=1/l;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+h;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ll).addScaledVector(Vr,f),d}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),l>=0?(r=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,i,s,r){cl.subVectors(t,e),Gr.subVectors(i,e),hl.crossVectors(cl,Gr);let a=this.direction.dot(hl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,e);let c=o*this.direction.dot(Gr.crossVectors(Qn,Gr));if(c<0)return null;let h=o*this.direction.dot(cl.cross(Qn));if(h<0||c+h>a)return null;let l=-o*Qn.dot(hl);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,a,o,c,h,l,u,f,d,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h,l,u,f,d,m,_,g)}set(e,t,i,s,r,a,o,c,h,l,u,f,d,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=l,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Gi.setFromMatrixColumn(e,0).length(),r=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*l,d=a*u,m=o*l,_=o*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=d+m*h,t[5]=f-_*h,t[9]=-o*c,t[2]=_-f*h,t[6]=m+d*h,t[10]=a*c}else if(e.order==="YXZ"){let f=c*l,d=c*u,m=h*l,_=h*u;t[0]=f+_*o,t[4]=m*o-d,t[8]=a*h,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=d*o-m,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*l,d=c*u,m=h*l,_=h*u;t[0]=f-_*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*l,t[9]=_-f*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*l,d=a*u,m=o*l,_=o*u;t[0]=c*l,t[4]=m*h-d,t[8]=f*h+_,t[1]=c*u,t[5]=_*h+f,t[9]=d*h-m,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*h,m=o*c,_=o*h;t[0]=c*l,t[4]=_-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-h*l,t[6]=d*u+m,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*c,d=a*h,m=o*c,_=o*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=f*u+_,t[5]=a*l,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*l,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ff,e,Of)}lookAt(e,t,i){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ei.crossVectors(i,rn),ei.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ei.crossVectors(i,rn)),ei.normalize(),Wr.crossVectors(rn,ei),s[0]=ei.x,s[4]=Wr.x,s[8]=rn.x,s[1]=ei.y,s[5]=Wr.y,s[9]=rn.y,s[2]=ei.z,s[6]=Wr.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],l=i[1],u=i[5],f=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],E=i[3],S=i[7],x=i[11],T=i[15],w=s[0],R=s[4],C=s[8],M=s[12],v=s[1],I=s[5],N=s[9],z=s[13],W=s[2],Y=s[6],X=s[10],ie=s[14],V=s[3],le=s[7],fe=s[11],Te=s[15];return r[0]=a*w+o*v+c*W+h*V,r[4]=a*R+o*I+c*Y+h*le,r[8]=a*C+o*N+c*X+h*fe,r[12]=a*M+o*z+c*ie+h*Te,r[1]=l*w+u*v+f*W+d*V,r[5]=l*R+u*I+f*Y+d*le,r[9]=l*C+u*N+f*X+d*fe,r[13]=l*M+u*z+f*ie+d*Te,r[2]=m*w+_*v+g*W+p*V,r[6]=m*R+_*I+g*Y+p*le,r[10]=m*C+_*N+g*X+p*fe,r[14]=m*M+_*z+g*ie+p*Te,r[3]=E*w+S*v+x*W+T*V,r[7]=E*R+S*I+x*Y+T*le,r[11]=E*C+S*N+x*X+T*fe,r[15]=E*M+S*z+x*ie+T*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],l=e[2],u=e[6],f=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*h*u-r*o*f+i*h*f+s*o*d-i*c*d)+_*(+t*c*d-t*h*f+r*a*f-s*a*d+s*h*l-r*c*l)+g*(+t*h*u-t*o*d-r*a*u+i*a*d+r*o*l-i*h*l)+p*(-s*o*l-t*c*u+t*o*f+s*a*u-i*a*f+i*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],u=e[9],f=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],E=u*g*h-_*f*h+_*c*d-o*g*d-u*c*p+o*f*p,S=m*f*h-l*g*h-m*c*d+a*g*d+l*c*p-a*f*p,x=l*_*h-m*u*h+m*o*d-a*_*d-l*o*p+a*u*p,T=m*u*c-l*_*c-m*o*f+a*_*f+l*o*g-a*u*g,w=t*E+i*S+s*x+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=E*R,e[1]=(_*f*r-u*g*r-_*s*d+i*g*d+u*s*p-i*f*p)*R,e[2]=(o*g*r-_*c*r+_*s*h-i*g*h-o*s*p+i*c*p)*R,e[3]=(u*c*r-o*f*r-u*s*h+i*f*h+o*s*d-i*c*d)*R,e[4]=S*R,e[5]=(l*g*r-m*f*r+m*s*d-t*g*d-l*s*p+t*f*p)*R,e[6]=(m*c*r-a*g*r-m*s*h+t*g*h+a*s*p-t*c*p)*R,e[7]=(a*f*r-l*c*r+l*s*h-t*f*h-a*s*d+t*c*d)*R,e[8]=x*R,e[9]=(m*u*r-l*_*r-m*i*d+t*_*d+l*i*p-t*u*p)*R,e[10]=(a*_*r-m*o*r+m*i*h-t*_*h-a*i*p+t*o*p)*R,e[11]=(l*o*r-a*u*r-l*i*h+t*u*h+a*i*d-t*o*d)*R,e[12]=T*R,e[13]=(l*_*s-m*u*s+m*i*f-t*_*f-l*i*g+t*u*g)*R,e[14]=(m*o*s-a*_*s-m*i*c+t*_*c+a*i*g-t*o*g)*R,e[15]=(a*u*s-l*o*s+l*i*c-t*u*c-a*i*f+t*o*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,h=r*a,l=r*o;return this.set(h*a+i,h*o-s*c,h*c+s*o,0,h*o+s*c,l*o+i,l*c-s*a,0,h*c-s*o,l*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,l=a+a,u=o+o,f=r*h,d=r*l,m=r*u,_=a*l,g=a*u,p=o*u,E=c*h,S=c*l,x=c*u,T=i.x,w=i.y,R=i.z;return s[0]=(1-(_+p))*T,s[1]=(d+x)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+p))*w,s[6]=(g+E)*w,s[7]=0,s[8]=(m+S)*R,s[9]=(g-E)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Gi.set(s[0],s[1],s[2]).length(),a=Gi.set(s[4],s[5],s[6]).length(),o=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);let h=1/r,l=1/a,u=1/o;return gn.elements[0]*=h,gn.elements[1]*=h,gn.elements[2]*=h,gn.elements[4]*=l,gn.elements[5]*=l,gn.elements[6]*=l,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=xn,c=!1){let h=this.elements,l=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,_;if(c)m=r/(a-r),_=a*r/(a-r);else if(o===xn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Js)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=xn,c=!1){let h=this.elements,l=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,_;if(c)m=1/(a-r),_=a/(a-r);else if(o===xn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Js)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gi=new L,gn=new Ke,Ff=new L(0,0,0),Of=new L(1,1,1),ei=new L,Wr=new L,rn=new L,$c=new Ke,Zc=new Zt,Bt=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bt.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bf=0,Jc=new L,Wi=new Zt,zn=new Ke,Xr=new L,ks=new L,zf=new L,kf=new Zt,Kc=new L(1,0,0),jc=new L(0,1,0),Qc=new L(0,0,1),eh={type:"added"},Hf={type:"removed"},Xi={type:"childadded",child:null},ul={type:"childremoved",child:null},Nt=class n extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Bt,i=new Zt,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Be}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis(jc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis(jc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xr.copy(e):Xr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(ks,Xr,this.up):zn.lookAt(Xr,ks,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(zn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eh),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hf),ul.child=e,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eh),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,zf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),l=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new L(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new L,kn=new L,fl=new L,Hn=new L,qi=new L,Yi=new L,th=new L,dl=new L,pl=new L,ml=new L,gl=new it,_l=new it,xl=new it,Vn=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_n.subVectors(s,t),kn.subVectors(i,t),fl.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(kn),c=_n.dot(fl),h=kn.dot(kn),l=kn.dot(fl),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*c-o*l)*f,m=(a*l-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(a,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return gl.setScalar(0),_l.setScalar(0),xl.setScalar(0),gl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,i),xl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(_l,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(e,t,i,s){return _n.subVectors(i,t),kn.subVectors(e,t),_n.cross(kn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),_n.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;qi.subVectors(s,i),Yi.subVectors(r,i),dl.subVectors(e,i);let c=qi.dot(dl),h=Yi.dot(dl);if(c<=0&&h<=0)return t.copy(i);pl.subVectors(e,s);let l=qi.dot(pl),u=Yi.dot(pl);if(l>=0&&u<=l)return t.copy(s);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(i).addScaledVector(qi,a);ml.subVectors(e,r);let d=qi.dot(ml),m=Yi.dot(ml);if(m>=0&&d<=m)return t.copy(r);let _=d*h-c*m;if(_<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(i).addScaledVector(Yi,o);let g=l*m-d*u;if(g<=0&&u-l>=0&&d-m>=0)return th.subVectors(r,s),o=(u-l)/(u-l+(d-m)),t.copy(s).addScaledVector(th,o);let p=1/(g+_+f);return a=_*p,o=f*p,t.copy(i).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},qr={h:0,s:0,l:0};function yl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=je.workingColorSpace){if(e=Pf(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=yl(a,r,e+1/3),this.g=yl(a,r,e),this.b=yl(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=au[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return je.workingToColorSpace(Ht.copy(this),e),Math.round(Ze(Ht.r*255,0,255))*65536+Math.round(Ze(Ht.g*255,0,255))*256+Math.round(Ze(Ht.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ht.copy(this),t);let i=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let u=a-o;switch(h=l<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Ut){je.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,i=Ht.g,s=Ht.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(qr);let i=tl(ti.h,qr.h,t),s=tl(ti.s,qr.s,t),r=tl(ti.l,qr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new De;De.NAMES=au;var Vf=0,Cn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Mi,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=fa,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(i.blending=this.blending),this.side!==Wn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ua&&(i.blendSrc=this.blendSrc),this.blendDst!==fa&&(i.blendDst=this.blendDst),this.blendEquation!==ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},js=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new L,Yr=new Fe,Gf=0,bt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ma,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=An(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),s=at(s,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ma&&(e.usage=this.usage),e}};var Qs=class extends bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var er=class extends bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wf=0,fn=new Ke,vl=new Nt,$i=new L,an=new en,Hs=new en,Dt=new L,Rt=class n extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jl(e)?er:Qs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,i){return fn.makeTranslation(e,t,i),this.applyMatrix4(fn),this}scale(e,t,i){return fn.makeScale(e,t,i),this.applyMatrix4(fn),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(an.min,Hs.min),an.expandByPoint(Dt),Dt.addVectors(an.max,Hs.max),an.expandByPoint(Dt)):(an.expandByPoint(Hs.min),an.expandByPoint(Hs.max))}an.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)Dt.fromBufferAttribute(o,h),c&&($i.fromBufferAttribute(e,h),Dt.add($i)),s=Math.max(s,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new L,c[C]=new L;let h=new L,l=new L,u=new L,f=new Fe,d=new Fe,m=new Fe,_=new L,g=new L;function p(C,M,v){h.fromBufferAttribute(i,C),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),l.sub(h),u.sub(h),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(_.copy(l).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(l,-m.x).multiplyScalar(I),o[C].add(_),o[M].add(_),o[v].add(_),c[C].add(g),c[M].add(g),c[v].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,M=E.length;C<M;++C){let v=E[C],I=v.start,N=v.count;for(let z=I,W=I+N;z<W;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new L,x=new L,T=new L,w=new L;function R(C){T.fromBufferAttribute(s,C),w.copy(T);let M=o[C];S.copy(M),S.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(w,M);let I=x.dot(c[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,I)}for(let C=0,M=E.length;C<M;++C){let v=E[C],I=v.start,N=v.count;for(let z=I,W=I+N;z<W;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,h=new L,l=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),o.add(l),c.add(l),h.add(l),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){let h=o.array,l=o.itemSize,u=o.normalized,f=new h.constructor(c.length*l),d=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*l;for(let p=0;p<l;p++)f[m++]=h[d++]}return new bt(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let l=0,u=h.length;l<u;l++){let f=h[l],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];l.push(d.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(t))}let r=e.morphAttributes;for(let h in r){let l=[],u=r[h];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,l=a.length;h<l;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new Ke,xi=new cs,$r=new vn,ih=new L,Zr=new L,Jr=new L,Kr=new L,Ml=new L,jr=new L,sh=new L,Qr=new L,Et=class extends Nt{constructor(e=new Rt,t=new js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){jr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=o[c],u=r[c];l!==0&&(Ml.fromBufferAttribute(u,e),a?jr.addScaledVector(Ml,l):jr.addScaledVector(Ml.sub(t),l))}t.add(jr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!($r.containsPoint(xi.origin)===!1&&(xi.intersectSphere($r,ih)===null||xi.origin.distanceToSquared(ih)>(e.far-e.near)**2))&&(nh.copy(r).invert(),xi.copy(e.ray).applyMatrix4(nh),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=a[g.materialIndex],E=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=E,T=S;x<T;x+=3){let w=o.getX(x),R=o.getX(x+1),C=o.getX(x+2);s=ea(this,p,e,i,h,l,u,w,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let E=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);s=ea(this,a,e,i,h,l,u,E,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=a[g.materialIndex],E=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=E,T=S;x<T;x+=3){let w=x,R=x+1,C=x+2;s=ea(this,p,e,i,h,l,u,w,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let E=g,S=g+1,x=g+2;s=ea(this,a,e,i,h,l,u,E,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Xf(n,e,t,i,s,r,a,o){let c;if(e.side===Jt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Wn,o),c===null)return null;Qr.copy(o),Qr.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Qr);return h<t.near||h>t.far?null:{distance:h,point:Qr.clone(),object:n}}function ea(n,e,t,i,s,r,a,o,c,h){n.getVertexPosition(o,Zr),n.getVertexPosition(c,Jr),n.getVertexPosition(h,Kr);let l=Xf(n,e,t,i,Zr,Jr,Kr,sh);if(l){let u=new L;Vn.getBarycoord(sh,Zr,Jr,Kr,u),s&&(l.uv=Vn.getInterpolatedAttribute(s,o,c,h,u,new Fe)),r&&(l.uv1=Vn.getInterpolatedAttribute(r,o,c,h,u,new Fe)),a&&(l.normal=Vn.getInterpolatedAttribute(a,o,c,h,u,new L),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:c,c:h,normal:new L,materialIndex:0};Vn.getNormal(Zr,Jr,Kr,f.normal),l.face=f,l.barycoord=u}return l}var In=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],l=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(u,2));function m(_,g,p,E,S,x,T,w,R,C,M){let v=x/R,I=T/C,N=x/2,z=T/2,W=w/2,Y=R+1,X=C+1,ie=0,V=0,le=new L;for(let fe=0;fe<X;fe++){let Te=fe*I-z;for(let qe=0;qe<Y;qe++){let ct=qe*v-N;le[_]=ct*E,le[g]=Te*S,le[p]=W,h.push(le.x,le.y,le.z),le[_]=0,le[g]=0,le[p]=w>0?1:-1,l.push(le.x,le.y,le.z),u.push(qe/R),u.push(1-fe/C),ie+=1}}for(let fe=0;fe<C;fe++)for(let Te=0;Te<R;Te++){let qe=f+Te+Y*fe,ct=f+Te+Y*(fe+1),gt=f+(Te+1)+Y*(fe+1),tt=f+(Te+1)+Y*fe;c.push(qe,ct,tt),c.push(ct,gt,tt),V+=6}o.addGroup(d,V,M),d+=V,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ci(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=Ci(n[t]);for(let s in i)e[s]=i[s]}return e}function qf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var ou={clone:Ci,merge:Wt},Yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},tr=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new L,rh=new Fe,ah=new Fe,Ot=class extends tr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,rh,ah),t.subVectors(ah,rh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(el*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/h,s*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zi=-90,Ji=1,va=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(Zi,Ji,e,t);s.layers=this.layers,this.add(s);let r=new Ot(Zi,Ji,e,t);r.layers=this.layers,this.add(r);let a=new Ot(Zi,Ji,e,t);a.layers=this.layers,this.add(a);let o=new Ot(Zi,Ji,e,t);o.layers=this.layers,this.add(o);let c=new Ot(Zi,Ji,e,t);c.layers=this.layers,this.add(c);let h=new Ot(Zi,Ji,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Js)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,l),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},nr=class extends Gt{constructor(e=[],t=Ai,i,s,r,a,o,c,h,l){super(e,t,i,s,r,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ma=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Ci(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:qn});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===li&&(t.minFilter=yn),new va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Vt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zf={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(h,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,m=.005;h.inputState.pinching&&f>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ir=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sr=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bt,this.environmentIntensity=1,this.environmentRotation=new Bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ma,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new L,rr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=An(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),s=at(s,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fs=class extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ki,Vs=new L,ji=new L,Qi=new L,es=new Fe,Gs=new Fe,lu=new Ke,ta=new L,Ws=new L,na=new L,oh=new Fe,bl=new Fe,lh=new Fe,ar=class extends Nt{constructor(e=new fs){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ba(t,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new rr(i,3,0,!1)),Ki.setAttribute("uv",new rr(i,2,3,!1))}this.geometry=Ki,this.material=e,this.center=new Fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),lu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-Qi.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ia(ta.set(-.5,-.5,0),Qi,a,ji,s,r),ia(Ws.set(.5,-.5,0),Qi,a,ji,s,r),ia(na.set(.5,.5,0),Qi,a,ji,s,r),oh.set(0,0),bl.set(1,0),lh.set(1,1);let o=e.ray.intersectTriangle(ta,Ws,na,!1,Vs);if(o===null&&(ia(Ws.set(-.5,.5,0),Qi,a,ji,s,r),bl.set(0,1),o=e.ray.intersectTriangle(ta,na,Ws,!1,Vs),o===null))return;let c=e.ray.origin.distanceTo(Vs);c<e.near||c>e.far||t.push({distance:c,point:Vs.clone(),uv:Vn.getInterpolation(Vs,ta,Ws,na,oh,bl,lh,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ia(n,e,t,i,s,r){es.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Gs.x=r*es.x-s*es.y,Gs.y=s*es.x+r*es.y):Gs.copy(es),n.copy(e),n.x+=Gs.x,n.y+=Gs.y,n.applyMatrix4(lu)}var Sa=class extends Gt{constructor(e=null,t=1,i=1,s,r,a,o,c,h=Qt,l=Qt,u,f){super(null,a,o,c,h,l,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class extends bt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ts=new Ke,ch=new Ke,sa=[],hh=new en,Jf=new Ke,Xs=new Et,qs=new vn,lr=class extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ts),hh.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ts),qs.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(i),e.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),ch.multiplyMatrices(i,ts),Xs.matrixWorld=ch,Xs.raycast(e,sa);for(let a=0,o=sa.length;a<o;a++){let c=sa[a];c.instanceId=r,c.object=this,t.push(c)}sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,ja,En));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new L,Kf=new L,jf=new Be,Tn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Sl.subVectors(i,t).cross(Kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Sl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jf.getNormalMatrix(e),s=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new vn,Qf=new Fe(.5,.5),ra=new L,ds=class{constructor(e=new Tn,t=new Tn,i=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],h=r[3],l=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],E=r[12],S=r[13],x=r[14],T=r[15];if(s[0].setComponents(h-a,d-l,p-m,T-E).normalize(),s[1].setComponents(h+a,d+l,p+m,T+E).normalize(),s[2].setComponents(h+o,d+u,p+_,T+S).normalize(),s[3].setComponents(h-o,d-u,p-_,T-S).normalize(),i)s[4].setComponents(c,f,g,x).normalize(),s[5].setComponents(h-c,d-f,p-g,T-x).normalize();else if(s[4].setComponents(h-c,d-f,p-g,T-x).normalize(),t===xn)s[5].setComponents(h+c,d+f,p+g,T+x).normalize();else if(t===Js)s[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=Qf.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ps=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uh=new Ke,Il=new cs,aa=new vn,oa=new L,cr=class extends Nt{constructor(e=new Rt,t=new ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;uh.copy(s).invert(),Il.copy(e.ray).applyMatrix4(uh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,_=d;m<_;m++){let g=h.getX(m);oa.fromBufferAttribute(u,g),fh(oa,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,_=d;m<_;m++)oa.fromBufferAttribute(u,m),fh(oa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fh(n,e,t,i,s,r,a){let o=Il.distanceSqToPoint(n);if(o<t){let c=new L;Il.closestPointToPoint(n,c),c.applyMatrix4(i);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ei=class extends Gt{constructor(e,t,i,s,r,a,o,c,h){super(e,t,i,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},hr=class extends Gt{constructor(e,t,i=ci,s,r,a,o=Qt,c=Qt,h,l=rs,u=1){if(l!==rs&&l!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,l,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ur=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ms=class n extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],d=[],m=0,_=[],g=i/2,p=0;E(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(l),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function E(){let x=new L,T=new L,w=0,R=(t-e)/i;for(let C=0;C<=r;C++){let M=[],v=C/r,I=v*(t-e)+e;for(let N=0;N<=s;N++){let z=N/s,W=z*c+o,Y=Math.sin(W),X=Math.cos(W);T.x=I*Y,T.y=-v*i+g,T.z=I*X,u.push(T.x,T.y,T.z),x.set(Y,R,X).normalize(),f.push(x.x,x.y,x.z),d.push(z,1-v),M.push(m++)}_.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let v=_[M][C],I=_[M+1][C],N=_[M+1][C+1],z=_[M][C+1];(e>0||M!==0)&&(l.push(v,I,z),w+=3),(t>0||M!==r-1)&&(l.push(I,N,z),w+=3)}h.addGroup(p,w,0),p+=w}function S(x){let T=m,w=new Fe,R=new L,C=0,M=x===!0?e:t,v=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),m++;let I=m;for(let N=0;N<=s;N++){let W=N/s*c+o,Y=Math.cos(W),X=Math.sin(W);R.x=M*X,R.y=g*v,R.z=M*Y,u.push(R.x,R.y,R.z),f.push(0,v,0),w.x=Y*.5+.5,w.y=X*.5*v+.5,d.push(w.x,w.y),m++}for(let N=0;N<s;N++){let z=T+N,W=I+N;x===!0?l.push(W,W+1,z):l.push(W+1,W,z),C+=3}h.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fr=class n extends Rt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),l(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let S=new L,x=new L,T=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],S),d(t[w+1],x),d(t[w+2],T),c(S,x,T,E)}function c(E,S,x,T){let w=T+1,R=[];for(let C=0;C<=w;C++){R[C]=[];let M=E.clone().lerp(x,C/w),v=S.clone().lerp(x,C/w),I=w-C;for(let N=0;N<=I;N++)N===0&&C===w?R[C][N]=M:R[C][N]=M.clone().lerp(v,N/I)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){let v=Math.floor(M/2);M%2===0?(f(R[C][v+1]),f(R[C+1][v]),f(R[C][v])):(f(R[C][v+1]),f(R[C+1][v+1]),f(R[C+1][v]))}}function h(E){let S=new L;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(E),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function l(){let E=new L;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let x=g(E)/2/Math.PI+.5,T=p(E)/Math.PI+.5;a.push(x,1-T)}m(),u()}function u(){for(let E=0;E<a.length;E+=6){let S=a[E+0],x=a[E+2],T=a[E+4],w=Math.max(S,x,T),R=Math.min(S,x,T);w>.9&&R<.1&&(S<.2&&(a[E+0]+=1),x<.2&&(a[E+2]+=1),T<.2&&(a[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,S){let x=E*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function m(){let E=new L,S=new L,x=new L,T=new L,w=new Fe,R=new Fe,C=new Fe;for(let M=0,v=0;M<r.length;M+=9,v+=6){E.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),w.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),C.set(a[v+4],a[v+5]),T.copy(E).add(S).add(x).divideScalar(3);let I=g(T);_(w,v+0,E,I),_(R,v+2,S,I),_(C,v+4,x,I)}}function _(E,S,x,T){T<0&&E.x===1&&(a[S]=E.x-1),x.x===0&&x.z===0&&(a[S]=T/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var gs=class n extends fr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var dr=class n extends fr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},wi=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),h=o+1,l=c+1,u=e/o,f=t/c,d=[],m=[],_=[],g=[];for(let p=0;p<l;p++){let E=p*f-a;for(let S=0;S<h;S++){let x=S*u-r;m.push(x,-E,0),_.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<o;E++){let S=E+h*p,x=E+h*(p+1),T=E+1+h*(p+1),w=E+1+h*p;d.push(S,x,w),d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var pr=class n extends Rt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],h=[],l=new L,u=new L,f=new L;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let _=m/s*r,g=d/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),l.x=e*Math.cos(_),l.y=e*Math.sin(_),f.subVectors(u,l).normalize(),c.push(f.x,f.y,f.z),h.push(m/s),h.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,E=(s+1)*d+m;a.push(_,g,E),a.push(g,p,E)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var bn=class extends Cn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ea=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ed(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ti=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ta=class extends Ti{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=e,o=2*t-i;break;case Rl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Al:a=e,c=2*i-t;break;case Rl:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let h=(i-t)*.5,l=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,E=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*_+.5*m,x=d*g-d*_;for(let T=0;T!==o;++T)r[T]=p*a[l+T]+E*a[h+T]+S*a[c+T]+x*a[u+T];return r}},Aa=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=(i-t)/(s-t),u=1-l;for(let f=0;f!==o;++f)r[f]=a[h+f]*u+a[c+f]*l;return r}},Ra=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ed(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ca,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],l=e[o+1];if(h!==l&&(o!==1||h!==e[0]))if(s)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[f+m]||_!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=pa;var ai=class extends on{constructor(e,t,i){super(e,t,i)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=$s;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends on{constructor(e,t,i,s){super(e,t,i,s)}};Ca.prototype.ValueTypeName="color";var Ia=class extends on{constructor(e,t,i,s){super(e,t,i,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),h=e*o;for(let l=h+o;h!==l;h+=4)Zt.slerpFlat(r,0,a,h-o,a,h,c);return r}},mr=class extends on{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends on{constructor(e,t,i){super(e,t,i)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=$s;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends on{constructor(e,t,i,s){super(e,t,i,s)}};La.prototype.ValueTypeName="vector";var ha={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Da=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],m=h[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cu=new Da,_s=class{constructor(e){this.manager=e!==void 0?e:cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_s.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=new WeakMap,Ua=class extends _s{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ha.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ns.get(a);u===void 0&&(u=[],ns.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=as("img");function c(){l(),t&&t(this);let u=ns.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ns.delete(this),r.manager.itemEnd(e)}function h(u){l(),s&&s(u),ha.remove(`image:${e}`);let f=ns.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}ns.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ha.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var gr=class extends _s{constructor(e){super(e)}load(e,t,i,s){let r=new Gt,a=new Ua(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},xs=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_r=class extends xs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},El=new Ke,dh=new L,ph=new L,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),El.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mh=new Ke,Ys=new L,wl=new L,Pl=class extends Na{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ys.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ys),wl.copy(i.position),wl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wl),i.updateMatrixWorld(),s.makeTranslation(-Ys.x,-Ys.y,-Ys.z),mh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh,i.coordinateSystem,i.reversedDepth)}},ys=class extends xs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xr=class extends tr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ll=class extends Na{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Ll}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fa=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var jl="\\[\\]\\.:\\/",td=new RegExp("["+jl+"]","g"),Ql="[^"+jl+"]",nd="[^"+jl.replace("\\.","")+"]",id=/((?:WC+[\/:])*)/.source.replace("WC",Ql),sd=/(WCOD+)?/.source.replace("WCOD",nd),rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),od=new RegExp("^"+id+sd+rd+ad+"$"),ld=["material","materials","bones","map"],Dl=class{constructor(e,t,i){let s=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(td,"")}static parseTrackName(e){let t=od.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ld.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Dl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var gh=new Ke,vr=class{constructor(e,t,i=0,s=1/0){this.ray=new cs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gh),this}intersectObject(e,t=!0,i=[]){return Ul(e,this,i,t),i.sort(_h),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ul(e[s],this,i,t);return i.sort(_h),i}};function _h(n,e){return n.distance-e.distance}function Ul(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ul(r[a],e,t,!0)}}function ec(n,e,t,i){let s=cd(i);switch(t){case Wl:return n*e;case ja:return n*e/s.components*s.byteLength;case Qa:return n*e/s.components*s.byteLength;case ql:return n*e*2/s.components*s.byteLength;case eo:return n*e*2/s.components*s.byteLength;case Xl:return n*e*3/s.components*s.byteLength;case dn:return n*e*4/s.components*s.byteLength;case to:return n*e*4/s.components*s.byteLength;case Er:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tr:case Ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case io:case ro:return Math.max(n,16)*Math.max(e,8)/4;case no:case so:return Math.max(n,8)*Math.max(e,8)/2;case ao:case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Eo:case wo:case To:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ao:case Ro:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Co:case Io:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cd(n){switch(n){case Sn:case kl:return{byteLength:1,components:1};case vs:case Hl:case Ms:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case ci:case Za:case En:return{byteLength:4,components:1};case Vl:case Gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Du(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ud(n){let e=new WeakMap;function t(o,c){let h=o.array,l=o.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,l),o.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let l=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,l);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];n.bufferSubData(h,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,hp=`struct PhysicalMaterial {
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
}`,up=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,vm=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Bm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:fd,alphahash_pars_fragment:dd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:_d,aomap_fragment:xd,aomap_pars_fragment:yd,batching_pars_vertex:vd,batching_vertex:Md,begin_vertex:bd,beginnormal_vertex:Sd,bsdfs:Ed,iridescence_fragment:wd,bumpmap_pars_fragment:Td,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Id,color_fragment:Pd,color_pars_fragment:Ld,color_pars_vertex:Dd,color_vertex:Ud,common:Nd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Bd,displacementmap_vertex:zd,emissivemap_fragment:kd,emissivemap_pars_fragment:Hd,colorspace_fragment:Vd,colorspace_pars_fragment:Gd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:sp,envmap_vertex:$d,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:Kd,fog_pars_fragment:jd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:ep,lights_lambert_fragment:tp,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:fp,lights_fragment_end:dp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:_p,map_fragment:xp,map_pars_fragment:yp,map_particle_fragment:vp,map_particle_pars_fragment:Mp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:Ep,morphcolor_vertex:wp,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Ip,normal_pars_fragment:Pp,normal_pars_vertex:Lp,normal_vertex:Dp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Bp,opaque_fragment:zp,packing:kp,premultiplied_alpha_fragment:Hp,project_vertex:Vp,dithering_fragment:Gp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:$p,shadowmap_vertex:Zp,shadowmask_pars_fragment:Jp,skinbase_vertex:Kp,skinning_pars_vertex:jp,skinning_vertex:Qp,skinnormal_vertex:em,specularmap_fragment:tm,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:hm,background_vert:um,background_frag:fm,backgroundCube_vert:dm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:_m,depth_frag:xm,distanceRGBA_vert:ym,distanceRGBA_frag:vm,equirect_vert:Mm,equirect_frag:bm,linedashed_vert:Sm,linedashed_frag:Em,meshbasic_vert:wm,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Im,meshnormal_vert:Pm,meshnormal_frag:Lm,meshphong_vert:Dm,meshphong_frag:Um,meshphysical_vert:Nm,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:zm,points_frag:km,shadow_vert:Hm,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Wm},oe={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Ln={basic:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new De(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Wt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Wt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new De(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Wt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Wt([oe.points,oe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Wt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Wt([oe.common,oe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Wt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Wt([oe.sprite,oe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Wt([oe.common,oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Wt([oe.lights,oe.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Ln.physical={uniforms:Wt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Po={r:0,b:0,g:0},Ii=new Bt,Xm=new Ke;function qm(n,e,t,i,s,r,a){let o=new De(0),c=r===!0?0:1,h,l,u=null,f=0,d=null;function m(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function _(S){let x=!1,T=m(S);T===null?p(o,c):T&&T.isColor&&(p(T,1),x=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,x){let T=m(x);T&&(T.isCubeTexture||T.mapping===br)?(l===void 0&&(l=new Et(new In(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Ci(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Ii.copy(x.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),l.material.uniforms.envMap.value=T,l.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(Ii)),l.material.toneMapped=je.getTransfer(T.colorSpace)!==st,(u!==T||f!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new Et(new wi(2,2),new Mn({name:"BackgroundMaterial",uniforms:Ci(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=je.getTransfer(T.colorSpace)!==st,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function p(S,x){S.getRGB(Po,Kl(n)),i.buffers.color.setClear(Po.r,Po.g,Po.b,x,a)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:_,addToRenderList:g,dispose:E}}function Ym(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(v,I,N,z,W){let Y=!1,X=u(z,N,I);r!==X&&(r=X,h(r.object)),Y=d(v,z,N,W),Y&&m(v,z,N,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(v,I,N,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function h(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function u(v,I,N){let z=N.wireframe===!0,W=i[v.id];W===void 0&&(W={},i[v.id]=W);let Y=W[I.id];Y===void 0&&(Y={},W[I.id]=Y);let X=Y[z];return X===void 0&&(X=f(c()),Y[z]=X),X}function f(v){let I=[],N=[],z=[];for(let W=0;W<t;W++)I[W]=0,N[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:v,attributes:{},index:null}}function d(v,I,N,z){let W=r.attributes,Y=I.attributes,X=0,ie=N.getAttributes();for(let V in ie)if(ie[V].location>=0){let fe=W[V],Te=Y[V];if(Te===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(Te=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(Te=v.instanceColor)),fe===void 0||fe.attribute!==Te||Te&&fe.data!==Te.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function m(v,I,N,z){let W={},Y=I.attributes,X=0,ie=N.getAttributes();for(let V in ie)if(ie[V].location>=0){let fe=Y[V];fe===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(fe=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(fe=v.instanceColor));let Te={};Te.attribute=fe,fe&&fe.data&&(Te.data=fe.data),W[V]=Te,X++}r.attributes=W,r.attributesNum=X,r.index=z}function _(){let v=r.newAttributes;for(let I=0,N=v.length;I<N;I++)v[I]=0}function g(v){p(v,0)}function p(v,I){let N=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;N[v]=1,z[v]===0&&(n.enableVertexAttribArray(v),z[v]=1),W[v]!==I&&(n.vertexAttribDivisor(v,I),W[v]=I)}function E(){let v=r.newAttributes,I=r.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==v[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function S(v,I,N,z,W,Y,X){X===!0?n.vertexAttribIPointer(v,I,N,W,Y):n.vertexAttribPointer(v,I,N,z,W,Y)}function x(v,I,N,z){_();let W=z.attributes,Y=N.getAttributes(),X=I.defaultAttributeValues;for(let ie in Y){let V=Y[ie];if(V.location>=0){let le=W[ie];if(le===void 0&&(ie==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),ie==="instanceColor"&&v.instanceColor&&(le=v.instanceColor)),le!==void 0){let fe=le.normalized,Te=le.itemSize,qe=e.get(le);if(qe===void 0)continue;let ct=qe.buffer,gt=qe.type,tt=qe.bytesPerElement,$=gt===n.INT||gt===n.UNSIGNED_INT||le.gpuType===Za;if(le.isInterleavedBufferAttribute){let j=le.data,me=j.stride,Oe=le.offset;if(j.isInstancedInterleavedBuffer){for(let we=0;we<V.locationSize;we++)p(V.location+we,j.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let we=0;we<V.locationSize;we++)g(V.location+we);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let we=0;we<V.locationSize;we++)S(V.location+we,Te/V.locationSize,gt,fe,me*tt,(Oe+Te/V.locationSize*we)*tt,$)}else{if(le.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)p(V.location+j,le.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let j=0;j<V.locationSize;j++)g(V.location+j);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let j=0;j<V.locationSize;j++)S(V.location+j,Te/V.locationSize,gt,fe,Te*tt,Te/V.locationSize*j*tt,$)}}else if(X!==void 0){let fe=X[ie];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(V.location,fe);break;case 3:n.vertexAttrib3fv(V.location,fe);break;case 4:n.vertexAttrib4fv(V.location,fe);break;default:n.vertexAttrib1fv(V.location,fe)}}}}E()}function T(){C();for(let v in i){let I=i[v];for(let N in I){let z=I[N];for(let W in z)l(z[W].object),delete z[W];delete I[N]}delete i[v]}}function w(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let N in I){let z=I[N];for(let W in z)l(z[W].object),delete z[W];delete I[N]}delete i[v.id]}function R(v){for(let I in i){let N=i[I];if(N[v.id]===void 0)continue;let z=N[v.id];for(let W in z)l(z[W].object),delete z[W];delete N[v.id]}}function C(){M(),a=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function $m(n,e,t){let i;function s(h){i=h}function r(h,l){n.drawArrays(i,h,l),t.update(l,i,1)}function a(h,l,u){u!==0&&(n.drawArraysInstanced(i,h,l,u),t.update(l,i,u))}function o(h,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,u);let d=0;for(let m=0;m<u;m++)d+=l[m];t.update(d,i,1)}function c(h,l,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h.length;m++)a(h[m],l[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,l,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=l[_]*f[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Zm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==dn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let C=R===Ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Sn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==En&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function Jm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Tn,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?l(null):h();else{let E=r?0:i,S=E*4,x=p.clippingState||null;c.value=x,x=l(m,f,S,d);for(let T=0;T!==S;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(u,f,d,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=d+_*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,x=d;S!==_;++S,x+=4)a.copy(u[S]).applyMatrix4(E,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Km(n){let e=new WeakMap;function t(a,o){return o===qa?a.mapping=Ai:o===Ya&&(a.mapping=Ri),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===qa||o===Ya)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Ma(c.height);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ws=4,hu=[.125,.215,.35,.446,.526,.582],Di=20,tc=new xr,uu=new De,nc=null,ic=0,sc=0,rc=!1,Li=(1+Math.sqrt(5))/2,Es=1/Li,fu=[new L(-Li,Es,0),new L(Li,Es,0),new L(-Es,0,Li),new L(Es,0,Li),new L(0,Li,-Es),new L(0,Li,Es),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],jm=new L,Uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=jm}=r;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,e.scissorTest=!1,Lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ai||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Ms,format:dn,colorSpace:Si,depthBuffer:!1},s=du(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=du(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=e0(r,e,t)}return s}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,tc)}_sceneToCubeUV(e,t,i,s,r){let c=new Ot(90,1,t,i),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(uu),u.toneMapping=Yn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new js({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new Et(new In,_),p=!1,E=e.background;E?E.isColor&&(_.color.copy(E),e.background=null,p=!0):(_.color.copy(uu),p=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(c.up.set(0,h[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[S],r.y,r.z)):x===1?(c.up.set(0,0,h[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[S],r.z)):(c.up.set(0,h[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[S]));let T=this._cubeSize;Lo(s,x*T,S>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=E}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ai||e.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Lo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,tc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fu[(s-r-1)%fu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Et(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Di-1),_=r/m,g=isFinite(r)?1+Math.floor(l*_):Di;g>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Di}`);let p=[],E=0;for(let R=0;R<Di;++R){let C=R/_,M=Math.exp(-C*C/2);p.push(M),R===0?E+=M:R<g&&(E+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-i;let x=this._sizeLods[s],T=3*x*(s>S-ws?s-S+ws:0),w=4*(this._cubeSize-x);Lo(t,T,w,3*x,2*x),c.setRenderTarget(t),c.render(u,tc)}};function Qm(n){let e=[],t=[],i=[],s=n,r=n-ws+1+hu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-ws?c=hu[a-n+ws-1]:a===0&&(c=0),i.push(c);let h=1/(o-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,m=6,_=3,g=2,p=1,E=new Float32Array(_*m*d),S=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let w=0;w<d;w++){let R=w%3*2/3-1,C=w>2?0:-1,M=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];E.set(M,_*m*w),S.set(f,g*m*w);let v=[w,w,w,w,w,w];x.set(v,p*m*w)}let T=new Rt;T.setAttribute("position",new bt(E,_)),T.setAttribute("uv",new bt(S,g)),T.setAttribute("faceIndex",new bt(x,p)),e.push(T),s>ws&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function du(n,e,t){let i=new Rn(n,e,t);return i.texture.mapping=br,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function e0(n,e,t){let i=new Float32Array(Di),s=new L(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function pu(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function mu(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function t0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,h=c===qa||c===Ya,l=c===Ai||c===Ri;if(h||l){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Uo(n)),u=h?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return h&&d&&d.height>0||l&&d&&s(d)?(t===null&&(t=new Uo(n)),u=h?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,h=6;for(let l=0;l<h;l++)o[l]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function n0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&os("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i0(n,e,t,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function h(u){let f=[],d=u.index,m=u.attributes.position,_=0;if(d!==null){let E=d.array;_=d.version;for(let S=0,x=E.length;S<x;S+=3){let T=E[S+0],w=E[S+1],R=E[S+2];f.push(T,w,w,R,R,T)}}else if(m!==void 0){let E=m.array;_=m.version;for(let S=0,x=E.length/3-1;S<x;S+=3){let T=S+0,w=S+1,R=S+2;f.push(T,w,w,R,R,T)}}else return;let g=new(Jl(f)?er:Qs)(f,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function l(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:l}}function s0(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function h(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*a,m),t.update(d,i,m))}function l(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)h(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,m);let p=0;for(let E=0;E<m;E++)p+=d[E]*_[E];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function r0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function a0(n,e,t){let i=new WeakMap,s=new it;function r(a,o,c){let h=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,f=i.get(o);if(f===void 0||f.count!==u){let M=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let x=o.attributes.position.count*S,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*T*4*u),R=new Ks(w,x,T,u);R.type=En,R.needsUpdate=!0;let C=S*4;for(let v=0;v<u;v++){let I=g[v],N=p[v],z=E[v],W=x*T*4*v;for(let Y=0;Y<I.count;Y++){let X=Y*C;d===!0&&(s.fromBufferAttribute(I,Y),w[W+X+0]=s.x,w[W+X+1]=s.y,w[W+X+2]=s.z,w[W+X+3]=0),m===!0&&(s.fromBufferAttribute(N,Y),w[W+X+4]=s.x,w[W+X+5]=s.y,w[W+X+6]=s.z,w[W+X+7]=0),_===!0&&(s.fromBufferAttribute(z,Y),w[W+X+8]=s.x,w[W+X+9]=s.y,w[W+X+10]=s.z,w[W+X+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Fe(x,T)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function o0(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,l=c.geometry,u=e.get(c,l);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var Uu=new Gt,gu=new hr(1,1),Nu=new Ks,Fu=new ya,Ou=new nr,_u=[],xu=[],yu=new Float32Array(16),vu=new Float32Array(9),Mu=new Float32Array(4);function As(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fo(n,e){let t=xu[e];t===void 0&&(t=new Int32Array(e),xu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function l0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function c0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function h0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function u0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function f0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;Mu.set(i),n.uniformMatrix2fv(this.addr,!1,Mu),Pt(t,i)}}function d0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;vu.set(i),n.uniformMatrix3fv(this.addr,!1,vu),Pt(t,i)}}function p0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;yu.set(i),n.uniformMatrix4fv(this.addr,!1,yu),Pt(t,i)}}function m0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function g0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function x0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function y0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function v0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function M0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function b0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function S0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gu.compareFunction=$l,r=gu):r=Uu,t.setTexture2D(e||r,s)}function E0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fu,s)}function w0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ou,s)}function T0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Nu,s)}function A0(n){switch(n){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return f0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return _0;case 35669:case 35673:return x0;case 5125:return y0;case 36294:return v0;case 36295:return M0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}function R0(n,e){n.uniform1fv(this.addr,e)}function C0(n,e){let t=As(e,this.size,2);n.uniform2fv(this.addr,t)}function I0(n,e){let t=As(e,this.size,3);n.uniform3fv(this.addr,t)}function P0(n,e){let t=As(e,this.size,4);n.uniform4fv(this.addr,t)}function L0(n,e){let t=As(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function D0(n,e){let t=As(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function U0(n,e){let t=As(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function N0(n,e){n.uniform1iv(this.addr,e)}function F0(n,e){n.uniform2iv(this.addr,e)}function O0(n,e){n.uniform3iv(this.addr,e)}function B0(n,e){n.uniform4iv(this.addr,e)}function z0(n,e){n.uniform1uiv(this.addr,e)}function k0(n,e){n.uniform2uiv(this.addr,e)}function H0(n,e){n.uniform3uiv(this.addr,e)}function V0(n,e){n.uniform4uiv(this.addr,e)}function G0(n,e,t){let i=this.cache,s=e.length,r=Fo(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Uu,r[a])}function W0(n,e,t){let i=this.cache,s=e.length,r=Fo(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Fu,r[a])}function X0(n,e,t){let i=this.cache,s=e.length,r=Fo(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ou,r[a])}function q0(n,e,t){let i=this.cache,s=e.length,r=Fo(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nu,r[a])}function Y0(n){switch(n){case 5126:return R0;case 35664:return C0;case 35665:return I0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return N0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return z0;case 36294:return k0;case 36295:return H0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}var oc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=A0(t.type)}},lc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y0(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ac=/(\w+)(\])?(\[|\.)?/g;function bu(n,e){n.seq.push(e),n.map[e.id]=e}function $0(n,e,t){let i=n.name,s=i.length;for(ac.lastIndex=0;;){let r=ac.exec(i),a=ac.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){bu(t,h===void 0?new oc(o,n,e):new lc(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new cc(o),bu(t,u)),t=u}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);$0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Su(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Z0=37297,J0=0;function K0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Eu=new Be;function j0(n){je._getMatrix(Eu,je.workingColorSpace,n);let e=`mat3( ${Eu.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case Zs:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+K0(n.getShaderSource(e),o)}else return r}function Q0(n,e){let t=j0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function eg(n,e){let t;switch(e){case Hh:t="Linear";break;case Vh:t="Reinhard";break;case Gh:t="Cineon";break;case Xa:t="ACESFilmic";break;case Xh:t="AgX";break;case qh:t="Neutral";break;case Wh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new L;function tg(){je.getLuminanceCoefficients(Do);let n=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function ig(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Rr(n){return n!==""}function Tu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Au(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(n){return n.replace(rg,og)}var ag=new Map;function og(n,e){let t=Xe[e];if(t===void 0){let i=ag.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hc(t)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(n){return n.replace(lg,cg)}function cg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function hg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function ug(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ai:case Ri:e="ENVMAP_TYPE_CUBE";break;case br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ri&&(e="ENVMAP_MODE_REFRACTION"),e}function dg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wa:e="ENVMAP_BLENDING_MULTIPLY";break;case zh:e="ENVMAP_BLENDING_MIX";break;case kh:e="ENVMAP_BLENDING_ADD";break}return e}function pg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function mg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=hg(t),h=ug(t),l=fg(t),u=dg(t),f=pg(t),d=ng(t),m=ig(r),_=s.createProgram(),g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(g=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Yn?eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Q0("linearToOutputTexel",t.outputColorSpace),tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=hc(a),a=Tu(a,t),a=Au(a,t),o=hc(o),o=Tu(o,t),o=Au(o,t),a=Ru(a),o=Ru(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=E+g+a,x=E+p+o,T=Su(s,s.VERTEX_SHADER,S),w=Su(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(T)||"",W=s.getShaderInfoLog(w)||"",Y=N.trim(),X=z.trim(),ie=W.trim(),V=!0,le=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,w);else{let fe=wu(s,T,"vertex"),Te=wu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+fe+`
`+Te)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||ie==="")&&(le=!1);le&&(I.diagnostics={runnable:V,programLog:Y,vertexShader:{log:X,prefix:g},fragmentShader:{log:ie,prefix:p}})}s.deleteShader(T),s.deleteShader(w),C=new Ts(s,_),M=sg(s,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Z0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}var gg=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fc(e),t.set(e,i)),i}},fc=class{constructor(e){this.id=gg++,this.code=e,this.usedTimes=0}};function _g(n,e,t,i,s,r,a){let o=new hs,c=new uc,h=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return h.add(M),M===0?"uv":`uv${M}`}function g(M,v,I,N,z){let W=N.fog,Y=z.geometry,X=M.isMeshStandardMaterial?N.environment:null,ie=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),V=ie&&ie.mapping===br?ie.image.height:null,le=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=fe!==void 0?fe.length:0,qe=0;Y.morphAttributes.position!==void 0&&(qe=1),Y.morphAttributes.normal!==void 0&&(qe=2),Y.morphAttributes.color!==void 0&&(qe=3);let ct,gt,tt,$;if(le){let nt=Ln[le];ct=nt.vertexShader,gt=nt.fragmentShader}else ct=M.vertexShader,gt=M.fragmentShader,c.update(M),tt=c.getVertexShaderID(M),$=c.getFragmentShaderID(M);let j=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Oe=z.isInstancedMesh===!0,we=z.isBatchedMesh===!0,Je=!!M.map,zt=!!M.matcap,P=!!ie,_t=!!M.aoMap,He=!!M.lightMap,Ue=!!M.bumpMap,xe=!!M.normalMap,xt=!!M.displacementMap,ye=!!M.emissiveMap,We=!!M.metalnessMap,Lt=!!M.roughnessMap,wt=M.anisotropy>0,A=M.clearcoat>0,y=M.dispersion>0,O=M.iridescence>0,q=M.sheen>0,K=M.transmission>0,G=wt&&!!M.anisotropyMap,Ee=A&&!!M.clearcoatMap,re=A&&!!M.clearcoatNormalMap,ve=A&&!!M.clearcoatRoughnessMap,Me=O&&!!M.iridescenceMap,te=O&&!!M.iridescenceThicknessMap,ue=q&&!!M.sheenColorMap,Le=q&&!!M.sheenRoughnessMap,be=!!M.specularMap,ce=!!M.specularColorMap,Ve=!!M.specularIntensityMap,D=K&&!!M.transmissionMap,ne=K&&!!M.thicknessMap,ae=!!M.gradientMap,pe=!!M.alphaMap,Q=M.alphaTest>0,Z=!!M.alphaHash,_e=!!M.extensions,ke=Yn;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=n.toneMapping);let ht={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:ct,fragmentShader:gt,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:we,batchingColor:we&&z._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&z.instanceColor!==null,instancingMorph:Oe&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Si,alphaToCoverage:!!M.alphaToCoverage,map:Je,matcap:zt,envMap:P,envMapMode:P&&ie.mapping,envMapCubeUVHeight:V,aoMap:_t,lightMap:He,bumpMap:Ue,normalMap:xe,displacementMap:f&&xt,emissiveMap:ye,normalMapObjectSpace:xe&&M.normalMapType===Jh,normalMapTangentSpace:xe&&M.normalMapType===Yl,metalnessMap:We,roughnessMap:Lt,anisotropy:wt,anisotropyMap:G,clearcoat:A,clearcoatMap:Ee,clearcoatNormalMap:re,clearcoatRoughnessMap:ve,dispersion:y,iridescence:O,iridescenceMap:Me,iridescenceThicknessMap:te,sheen:q,sheenColorMap:ue,sheenRoughnessMap:Le,specularMap:be,specularColorMap:ce,specularIntensityMap:Ve,transmission:K,transmissionMap:D,thicknessMap:ne,gradientMap:ae,opaque:M.transparent===!1&&M.blending===Mi&&M.alphaToCoverage===!1,alphaMap:pe,alphaTest:Q,alphaHash:Z,combine:M.combine,mapUv:Je&&_(M.map.channel),aoMapUv:_t&&_(M.aoMap.channel),lightMapUv:He&&_(M.lightMap.channel),bumpMapUv:Ue&&_(M.bumpMap.channel),normalMapUv:xe&&_(M.normalMap.channel),displacementMapUv:xt&&_(M.displacementMap.channel),emissiveMapUv:ye&&_(M.emissiveMap.channel),metalnessMapUv:We&&_(M.metalnessMap.channel),roughnessMapUv:Lt&&_(M.roughnessMap.channel),anisotropyMapUv:G&&_(M.anisotropyMap.channel),clearcoatMapUv:Ee&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Le&&_(M.sheenRoughnessMap.channel),specularMapUv:be&&_(M.specularMap.channel),specularColorMapUv:ce&&_(M.specularColorMap.channel),specularIntensityMapUv:Ve&&_(M.specularIntensityMap.channel),transmissionMapUv:D&&_(M.transmissionMap.channel),thicknessMapUv:ne&&_(M.thicknessMap.channel),alphaMapUv:pe&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(xe||wt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(Je||pe),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:qe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:Je&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:ye&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ln,flipSided:M.side===Jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:_e&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&M.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=h.has(1),ht.vertexUv2s=h.has(2),ht.vertexUv3s=h.has(3),h.clear(),ht}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)v.push(I),v.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(E(v,M),S(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function E(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function S(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let v=m[M.type],I;if(v){let N=Ln[v];I=ou.clone(N.uniforms)}else I=M.uniforms;return I}function T(M,v){let I;for(let N=0,z=l.length;N<z;N++){let W=l[N];if(W.cacheKey===v){I=W,++I.usedTimes;break}}return I===void 0&&(I=new mg(n,v,M,r),l.push(I)),I}function w(M){if(--M.usedTimes===0){let v=l.indexOf(M);l[v]=l[l.length-1],l.pop(),M.destroy()}}function R(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:l,dispose:C}}function xg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Iu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,d,m,_,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function o(u,f,d,m,_,g){let p=a(u,f,d,m,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,_,g){let p=a(u,f,d,m,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function h(u,f){t.length>1&&t.sort(u||yg),i.length>1&&i.sort(f||Iu),s.length>1&&s.sort(f||Iu)}function l(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:l,sort:h}}function vg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Pu,n.set(i,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new De};break;case"SpotLight":t={position:new L,direction:new L,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function bg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Sg=0;function Eg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wg(n){let e=new Mg,t=bg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let s=new L,r=new Ke,a=new Ke;function o(h){let l=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,E=0,S=0,x=0,T=0,w=0,R=0;h.sort(Eg);for(let M=0,v=h.length;M<v;M++){let I=h[M],N=I.color,z=I.intensity,W=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=N.r*z,u+=N.g*z,f+=N.b*z;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],z);R++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,V=t.get(I);V.shadowIntensity=ie.intensity,V.shadowBias=ie.bias,V.shadowNormalBias=ie.normalBias,V.shadowRadius=ie.radius,V.shadowMapSize=ie.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=I.shadow.matrix,E++}i.directional[d]=X,d++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(N).multiplyScalar(z),X.distance=W,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[_]=X;let ie=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,ie.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[_]=ie.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=ie.intensity,V.shadowBias=ie.bias,V.shadowNormalBias=ie.normalBias,V.shadowRadius=ie.radius,V.shadowMapSize=ie.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=Y,x++}_++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(N).multiplyScalar(z),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=X,g++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let ie=I.shadow,V=t.get(I);V.shadowIntensity=ie.intensity,V.shadowBias=ie.bias,V.shadowNormalBias=ie.normalBias,V.shadowRadius=ie.radius,V.shadowMapSize=ie.mapSize,V.shadowCameraNear=ie.camera.near,V.shadowCameraFar=ie.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=I.shadow.matrix,S++}i.point[m]=X,m++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(z),X.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[p]=X,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,C.directionalLength=d,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=R,i.version=Sg++)}function c(h,l){let u=0,f=0,d=0,m=0,_=0,g=l.matrixWorldInverse;for(let p=0,E=h.length;p<E;p++){let S=h[p];if(S.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(S.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:i}}function Lu(n){let e=new wg(n),t=[],i=[];function s(l){h.camera=l,t.length=0,i.length=0}function r(l){t.push(l)}function a(l){i.push(l)}function o(){e.setup(t)}function c(l){e.setupView(t,l)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Tg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lu(n),e.set(s,[o])):r>=a.length?(o=new Lu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Cg(n,e,t){let i=new ds,s=new Fe,r=new Fe,a=new it,o=new Ea({depthPacking:Zh}),c=new wa,h={},l=t.maxTextureSize,u={[Wn]:Jt,[Jt]:Wn,[ln]:ln},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Et(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fl;let p=this.type;this.render=function(w,R,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(qn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==Pn&&this.type===Pn,W=p===Pn&&this.type!==Pn;for(let Y=0,X=w.length;Y<X;Y++){let ie=w[Y],V=ie.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let le=V.getFrameExtents();if(s.multiply(le),r.copy(V.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/le.x),s.x=r.x*le.x,V.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/le.y),s.y=r.y*le.y,V.mapSize.y=r.y)),V.map===null||z===!0||W===!0){let Te=this.type!==Pn?{minFilter:Qt,magFilter:Qt}:{};V.map!==null&&V.map.dispose(),V.map=new Rn(s.x,s.y,Te),V.map.texture.name=ie.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let fe=V.getViewportCount();for(let Te=0;Te<fe;Te++){let qe=V.getViewport(Te);a.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),N.viewport(a),V.updateMatrices(ie,Te),i=V.getFrustum(),x(R,C,V.camera,ie,this.type)}V.isPointLightShadow!==!0&&this.type===Pn&&E(V,C),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,v,I)};function E(w,R){let C=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,C,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,C,d,_,null)}function S(w,R,C,M){let v=null,I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)v=I;else if(v=C.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=v.uuid,z=R.uuid,W=h[N];W===void 0&&(W={},h[N]=W);let Y=W[z];Y===void 0&&(Y=v.clone(),W[z]=Y,R.addEventListener("dispose",T)),v=Y}if(v.visible=R.visible,v.wireframe=R.wireframe,M===Pn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=n.properties.get(v);N.light=C}return v}function x(w,R,C,M,v){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Pn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let z=e.update(w),W=w.material;if(Array.isArray(W)){let Y=z.groups;for(let X=0,ie=Y.length;X<ie;X++){let V=Y[X],le=W[V.materialIndex];if(le&&le.visible){let fe=S(w,le,M,v);w.onBeforeShadow(n,w,R,C,z,fe,V),n.renderBufferDirect(C,null,z,fe,w,V),w.onAfterShadow(n,w,R,C,z,fe,V)}}}else if(W.visible){let Y=S(w,W,M,v);w.onBeforeShadow(n,w,R,C,z,Y,null),n.renderBufferDirect(C,null,z,Y,w,null),w.onAfterShadow(n,w,R,C,z,Y,null)}}let N=w.children;for(let z=0,W=N.length;z<W;z++)x(N[z],R,C,M,v)}function T(w){w.target.removeEventListener("dispose",T);for(let C in h){let M=h[C],v=w.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var Ig={[Oa]:Ba,[za]:Va,[ka]:Ga,[bi]:Ha,[Ba]:Oa,[Va]:za,[Ga]:ka,[Ha]:bi};function Pg(n,e){function t(){let D=!1,ne=new it,ae=null,pe=new it(0,0,0,0);return{setMask:function(Q){ae!==Q&&!D&&(n.colorMask(Q,Q,Q,Q),ae=Q)},setLocked:function(Q){D=Q},setClear:function(Q,Z,_e,ke,ht){ht===!0&&(Q*=ke,Z*=ke,_e*=ke),ne.set(Q,Z,_e,ke),pe.equals(ne)===!1&&(n.clearColor(Q,Z,_e,ke),pe.copy(ne))},reset:function(){D=!1,ae=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,ne=!1,ae=null,pe=null,Q=null;return{setReversed:function(Z){if(ne!==Z){let _e=e.get("EXT_clip_control");Z?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),ne=Z;let ke=Q;Q=null,this.setClear(ke)}},getReversed:function(){return ne},setTest:function(Z){Z?j(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(Z){ae!==Z&&!D&&(n.depthMask(Z),ae=Z)},setFunc:function(Z){if(ne&&(Z=Ig[Z]),pe!==Z){switch(Z){case Oa:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case za:n.depthFunc(n.LESS);break;case bi:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case Ha:n.depthFunc(n.GEQUAL);break;case Va:n.depthFunc(n.GREATER);break;case Ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Z}},setLocked:function(Z){D=Z},setClear:function(Z){Q!==Z&&(ne&&(Z=1-Z),n.clearDepth(Z),Q=Z)},reset:function(){D=!1,ae=null,pe=null,Q=null,ne=!1}}}function s(){let D=!1,ne=null,ae=null,pe=null,Q=null,Z=null,_e=null,ke=null,ht=null;return{setTest:function(nt){D||(nt?j(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(nt){ne!==nt&&!D&&(n.stencilMask(nt),ne=nt)},setFunc:function(nt,Fn,wn){(ae!==nt||pe!==Fn||Q!==wn)&&(n.stencilFunc(nt,Fn,wn),ae=nt,pe=Fn,Q=wn)},setOp:function(nt,Fn,wn){(Z!==nt||_e!==Fn||ke!==wn)&&(n.stencilOp(nt,Fn,wn),Z=nt,_e=Fn,ke=wn)},setLocked:function(nt){D=nt},setClear:function(nt){ht!==nt&&(n.clearStencil(nt),ht=nt)},reset:function(){D=!1,ne=null,ae=null,pe=null,Q=null,Z=null,_e=null,ke=null,ht=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,h=new WeakMap,l={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,E=null,S=null,x=null,T=null,w=null,R=new De(0,0,0),C=0,M=!1,v=null,I=null,N=null,z=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=ie>=1):V.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=ie>=2);let le=null,fe={},Te=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),ct=new it().fromArray(Te),gt=new it().fromArray(qe);function tt(D,ne,ae,pe){let Q=new Uint8Array(4),Z=n.createTexture();n.bindTexture(D,Z),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<ae;_e++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(ne+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return Z}let $={};$[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(bi),Ue(!1),xe(Nl),j(n.CULL_FACE),_t(qn);function j(D){l[D]!==!0&&(n.enable(D),l[D]=!0)}function me(D){l[D]!==!1&&(n.disable(D),l[D]=!1)}function Oe(D,ne){return u[D]!==ne?(n.bindFramebuffer(D,ne),u[D]=ne,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function we(D,ne){let ae=d,pe=!1;if(D){ae=f.get(ne),ae===void 0&&(ae=[],f.set(ne,ae));let Q=D.textures;if(ae.length!==Q.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,_e=Q.length;Z<_e;Z++)ae[Z]=n.COLOR_ATTACHMENT0+Z;ae.length=Q.length,pe=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ae)}function Je(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let zt={[ri]:n.FUNC_ADD,[bh]:n.FUNC_SUBTRACT,[Sh]:n.FUNC_REVERSE_SUBTRACT};zt[Eh]=n.MIN,zt[wh]=n.MAX;let P={[Th]:n.ZERO,[Ah]:n.ONE,[Rh]:n.SRC_COLOR,[ua]:n.SRC_ALPHA,[Uh]:n.SRC_ALPHA_SATURATE,[Lh]:n.DST_COLOR,[Ih]:n.DST_ALPHA,[Ch]:n.ONE_MINUS_SRC_COLOR,[fa]:n.ONE_MINUS_SRC_ALPHA,[Dh]:n.ONE_MINUS_DST_COLOR,[Ph]:n.ONE_MINUS_DST_ALPHA,[Nh]:n.CONSTANT_COLOR,[Fh]:n.ONE_MINUS_CONSTANT_COLOR,[Oh]:n.CONSTANT_ALPHA,[Bh]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(D,ne,ae,pe,Q,Z,_e,ke,ht,nt){if(D===qn){_===!0&&(me(n.BLEND),_=!1);return}if(_===!1&&(j(n.BLEND),_=!0),D!==Mh){if(D!==g||nt!==M){if((p!==ri||x!==ri)&&(n.blendEquation(n.FUNC_ADD),p=ri,x=ri),nt)switch(D){case Mi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mr:n.blendFunc(n.ONE,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Mi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,S=null,T=null,w=null,R.set(0,0,0),C=0,g=D,M=nt}return}Q=Q||ne,Z=Z||ae,_e=_e||pe,(ne!==p||Q!==x)&&(n.blendEquationSeparate(zt[ne],zt[Q]),p=ne,x=Q),(ae!==E||pe!==S||Z!==T||_e!==w)&&(n.blendFuncSeparate(P[ae],P[pe],P[Z],P[_e]),E=ae,S=pe,T=Z,w=_e),(ke.equals(R)===!1||ht!==C)&&(n.blendColor(ke.r,ke.g,ke.b,ht),R.copy(ke),C=ht),g=D,M=!1}function He(D,ne){D.side===ln?me(n.CULL_FACE):j(n.CULL_FACE);let ae=D.side===Jt;ne&&(ae=!ae),Ue(ae),D.blending===Mi&&D.transparent===!1?_t(qn):_t(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;o.setTest(pe),pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ye(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function xe(D){D!==xh?(j(n.CULL_FACE),D!==I&&(D===Nl?n.cullFace(n.BACK):D===yh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),I=D}function xt(D){D!==N&&(X&&n.lineWidth(D),N=D)}function ye(D,ne,ae){D?(j(n.POLYGON_OFFSET_FILL),(z!==ne||W!==ae)&&(n.polygonOffset(ne,ae),z=ne,W=ae)):me(n.POLYGON_OFFSET_FILL)}function We(D){D?j(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Lt(D){D===void 0&&(D=n.TEXTURE0+Y-1),le!==D&&(n.activeTexture(D),le=D)}function wt(D,ne,ae){ae===void 0&&(le===null?ae=n.TEXTURE0+Y-1:ae=le);let pe=fe[ae];pe===void 0&&(pe={type:void 0,texture:void 0},fe[ae]=pe),(pe.type!==D||pe.texture!==ne)&&(le!==ae&&(n.activeTexture(ae),le=ae),n.bindTexture(D,ne||$[D]),pe.type=D,pe.texture=ne)}function A(){let D=fe[le];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(D){ct.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ct.copy(D))}function Le(D){gt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),gt.copy(D))}function be(D,ne){let ae=h.get(ne);ae===void 0&&(ae=new WeakMap,h.set(ne,ae));let pe=ae.get(D);pe===void 0&&(pe=n.getUniformBlockIndex(ne,D.name),ae.set(D,pe))}function ce(D,ne){let pe=h.get(ne).get(D);c.get(ne)!==pe&&(n.uniformBlockBinding(ne,pe,D.__bindingPointIndex),c.set(ne,pe))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},le=null,fe={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,E=null,S=null,x=null,T=null,w=null,R=new De(0,0,0),C=0,M=!1,v=null,I=null,N=null,z=null,W=null,ct.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:me,bindFramebuffer:Oe,drawBuffers:we,useProgram:Je,setBlending:_t,setMaterial:He,setFlipSided:Ue,setCullFace:xe,setLineWidth:xt,setPolygonOffset:ye,setScissorTest:We,activeTexture:Lt,bindTexture:wt,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Me,texImage3D:te,updateUBOMapping:be,uniformBlockBinding:ce,texStorage2D:re,texStorage3D:ve,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:G,compressedTexSubImage3D:Ee,scissor:ue,viewport:Le,reset:Ve}}function Lg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Fe,l=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return d?new OffscreenCanvas(A,y):as("canvas")}function _(A,y,O){let q=1,K=wt(A);if((K.width>O||K.height>O)&&(q=O/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let G=Math.floor(q*K.width),Ee=Math.floor(q*K.height);u===void 0&&(u=m(G,Ee));let re=y?m(G,Ee):u;return re.width=G,re.height=Ee,re.getContext("2d").drawImage(A,0,0,G,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+G+"x"+Ee+")."),re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,y,O,q,K=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let G=y;if(y===n.RED&&(O===n.FLOAT&&(G=n.R32F),O===n.HALF_FLOAT&&(G=n.R16F),O===n.UNSIGNED_BYTE&&(G=n.R8)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(G=n.R8UI),O===n.UNSIGNED_SHORT&&(G=n.R16UI),O===n.UNSIGNED_INT&&(G=n.R32UI),O===n.BYTE&&(G=n.R8I),O===n.SHORT&&(G=n.R16I),O===n.INT&&(G=n.R32I)),y===n.RG&&(O===n.FLOAT&&(G=n.RG32F),O===n.HALF_FLOAT&&(G=n.RG16F),O===n.UNSIGNED_BYTE&&(G=n.RG8)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(G=n.RG8UI),O===n.UNSIGNED_SHORT&&(G=n.RG16UI),O===n.UNSIGNED_INT&&(G=n.RG32UI),O===n.BYTE&&(G=n.RG8I),O===n.SHORT&&(G=n.RG16I),O===n.INT&&(G=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(G=n.RGB8UI),O===n.UNSIGNED_SHORT&&(G=n.RGB16UI),O===n.UNSIGNED_INT&&(G=n.RGB32UI),O===n.BYTE&&(G=n.RGB8I),O===n.SHORT&&(G=n.RGB16I),O===n.INT&&(G=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),O===n.UNSIGNED_INT&&(G=n.RGBA32UI),O===n.BYTE&&(G=n.RGBA8I),O===n.SHORT&&(G=n.RGBA16I),O===n.INT&&(G=n.RGBA32I)),y===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),y===n.RGBA){let Ee=K?Zs:je.getTransfer(q);O===n.FLOAT&&(G=n.RGBA32F),O===n.HALF_FLOAT&&(G=n.RGBA16F),O===n.UNSIGNED_BYTE&&(G=Ee===st?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function x(A,y){let O;return A?y===null||y===ci||y===bs?O=n.DEPTH24_STENCIL8:y===En?O=n.DEPTH32F_STENCIL8:y===vs&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ci||y===bs?O=n.DEPTH_COMPONENT24:y===En?O=n.DEPTH_COMPONENT32F:y===vs&&(O=n.DEPTH_COMPONENT16),O}function T(A,y){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qt&&A.minFilter!==yn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function w(A){let y=A.target;y.removeEventListener("dispose",w),C(y),y.isVideoTexture&&l.delete(y)}function R(A){let y=A.target;y.removeEventListener("dispose",R),v(y)}function C(A){let y=i.get(A);if(y.__webglInit===void 0)return;let O=A.source,q=f.get(O);if(q){let K=q[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(A),Object.keys(q).length===0&&f.delete(O)}i.remove(A)}function M(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let O=A.source,q=f.get(O);delete q[y.__cacheKey],a.memory.textures--}function v(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let K=0;K<y.__webglFramebuffer[q].length;K++)n.deleteFramebuffer(y.__webglFramebuffer[q][K]);else n.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)n.deleteFramebuffer(y.__webglFramebuffer[q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=A.textures;for(let q=0,K=O.length;q<K;q++){let G=i.get(O[q]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),a.memory.textures--),i.remove(O[q])}i.remove(A)}let I=0;function N(){I=0}function z(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function W(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Y(A,y){let O=i.get(A);if(A.isVideoTexture&&We(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,A,y);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function X(A,y){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){$(O,A,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function ie(A,y){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){$(O,A,y);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function V(A,y){let O=i.get(A);if(A.version>0&&O.__version!==A.version){j(O,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}let le={[ss]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[da]:n.MIRRORED_REPEAT},fe={[Qt]:n.NEAREST,[Yh]:n.NEAREST_MIPMAP_NEAREST,[Sr]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[$a]:n.LINEAR_MIPMAP_NEAREST,[li]:n.LINEAR_MIPMAP_LINEAR},Te={[Kh]:n.NEVER,[iu]:n.ALWAYS,[jh]:n.LESS,[$l]:n.LEQUAL,[Qh]:n.EQUAL,[nu]:n.GEQUAL,[eu]:n.GREATER,[tu]:n.NOTEQUAL};function qe(A,y){if(y.type===En&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===yn||y.magFilter===$a||y.magFilter===Sr||y.magFilter===li||y.minFilter===yn||y.minFilter===$a||y.minFilter===Sr||y.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,le[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,le[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,le[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,fe[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,fe[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Te[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qt||y.minFilter!==Sr&&y.minFilter!==li||y.type===En&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ct(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",w));let q=y.source,K=f.get(q);K===void 0&&(K={},f.set(q,K));let G=W(y);if(G!==A.__cacheKey){K[G]===void 0&&(K[G]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[G].usedTimes++;let Ee=K[A.__cacheKey];Ee!==void 0&&(K[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(y)),A.__cacheKey=G,A.__webglTexture=K[G].texture}return O}function gt(A,y,O){return Math.floor(Math.floor(A/O)/y)}function tt(A,y,O,q){let G=A.updateRanges;if(G.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,O,q,y.data);else{G.sort((te,ue)=>te.start-ue.start);let Ee=0;for(let te=1;te<G.length;te++){let ue=G[Ee],Le=G[te],be=ue.start+ue.count,ce=gt(Le.start,y.width,4),Ve=gt(ue.start,y.width,4);Le.start<=be+1&&ce===Ve&&gt(Le.start+Le.count-1,y.width,4)===ce?ue.count=Math.max(ue.count,Le.start+Le.count-ue.start):(++Ee,G[Ee]=Le)}G.length=Ee+1;let re=n.getParameter(n.UNPACK_ROW_LENGTH),ve=n.getParameter(n.UNPACK_SKIP_PIXELS),Me=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let te=0,ue=G.length;te<ue;te++){let Le=G[te],be=Math.floor(Le.start/4),ce=Math.ceil(Le.count/4),Ve=be%y.width,D=Math.floor(be/y.width),ne=ce,ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Ve,D,ne,ae,O,q,y.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,re),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function $(A,y,O){let q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=n.TEXTURE_3D);let K=ct(A,y),G=y.source;t.bindTexture(q,A.__webglTexture,n.TEXTURE0+O);let Ee=i.get(G);if(G.version!==Ee.__version||K===!0){t.activeTexture(n.TEXTURE0+O);let re=je.getPrimaries(je.workingColorSpace),ve=y.colorSpace===$n?null:je.getPrimaries(y.colorSpace),Me=y.colorSpace===$n||re===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let te=_(y.image,!1,s.maxTextureSize);te=Lt(y,te);let ue=r.convert(y.format,y.colorSpace),Le=r.convert(y.type),be=S(y.internalFormat,ue,Le,y.colorSpace,y.isVideoTexture);qe(q,y);let ce,Ve=y.mipmaps,D=y.isVideoTexture!==!0,ne=Ee.__version===void 0||K===!0,ae=G.dataReady,pe=T(y,te);if(y.isDepthTexture)be=x(y.format===Ss,y.type),ne&&(D?t.texStorage2D(n.TEXTURE_2D,1,be,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,be,te.width,te.height,0,ue,Le,null));else if(y.isDataTexture)if(Ve.length>0){D&&ne&&t.texStorage2D(n.TEXTURE_2D,pe,be,Ve[0].width,Ve[0].height);for(let Q=0,Z=Ve.length;Q<Z;Q++)ce=Ve[Q],D?ae&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ce.width,ce.height,ue,Le,ce.data):t.texImage2D(n.TEXTURE_2D,Q,be,ce.width,ce.height,0,ue,Le,ce.data);y.generateMipmaps=!1}else D?(ne&&t.texStorage2D(n.TEXTURE_2D,pe,be,te.width,te.height),ae&&tt(y,te,ue,Le)):t.texImage2D(n.TEXTURE_2D,0,be,te.width,te.height,0,ue,Le,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,be,Ve[0].width,Ve[0].height,te.depth);for(let Q=0,Z=Ve.length;Q<Z;Q++)if(ce=Ve[Q],y.format!==dn)if(ue!==null)if(D){if(ae)if(y.layerUpdates.size>0){let _e=ec(ce.width,ce.height,y.format,y.type);for(let ke of y.layerUpdates){let ht=ce.data.subarray(ke*_e/ce.data.BYTES_PER_ELEMENT,(ke+1)*_e/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,ke,ce.width,ce.height,1,ue,ht)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ce.width,ce.height,te.depth,ue,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,be,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ce.width,ce.height,te.depth,ue,Le,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,be,ce.width,ce.height,te.depth,0,ue,Le,ce.data)}else{D&&ne&&t.texStorage2D(n.TEXTURE_2D,pe,be,Ve[0].width,Ve[0].height);for(let Q=0,Z=Ve.length;Q<Z;Q++)ce=Ve[Q],y.format!==dn?ue!==null?D?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,be,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ae&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ce.width,ce.height,ue,Le,ce.data):t.texImage2D(n.TEXTURE_2D,Q,be,ce.width,ce.height,0,ue,Le,ce.data)}else if(y.isDataArrayTexture)if(D){if(ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,be,te.width,te.height,te.depth),ae)if(y.layerUpdates.size>0){let Q=ec(te.width,te.height,y.format,y.type);for(let Z of y.layerUpdates){let _e=te.data.subarray(Z*Q/te.data.BYTES_PER_ELEMENT,(Z+1)*Q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,ue,Le,_e)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ue,Le,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,te.width,te.height,te.depth,0,ue,Le,te.data);else if(y.isData3DTexture)D?(ne&&t.texStorage3D(n.TEXTURE_3D,pe,be,te.width,te.height,te.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ue,Le,te.data)):t.texImage3D(n.TEXTURE_3D,0,be,te.width,te.height,te.depth,0,ue,Le,te.data);else if(y.isFramebufferTexture){if(ne)if(D)t.texStorage2D(n.TEXTURE_2D,pe,be,te.width,te.height);else{let Q=te.width,Z=te.height;for(let _e=0;_e<pe;_e++)t.texImage2D(n.TEXTURE_2D,_e,be,Q,Z,0,ue,Le,null),Q>>=1,Z>>=1}}else if(Ve.length>0){if(D&&ne){let Q=wt(Ve[0]);t.texStorage2D(n.TEXTURE_2D,pe,be,Q.width,Q.height)}for(let Q=0,Z=Ve.length;Q<Z;Q++)ce=Ve[Q],D?ae&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ue,Le,ce):t.texImage2D(n.TEXTURE_2D,Q,be,ue,Le,ce);y.generateMipmaps=!1}else if(D){if(ne){let Q=wt(te);t.texStorage2D(n.TEXTURE_2D,pe,be,Q.width,Q.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Le,te)}else t.texImage2D(n.TEXTURE_2D,0,be,ue,Le,te);g(y)&&p(q),Ee.__version=G.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function j(A,y,O){if(y.image.length!==6)return;let q=ct(A,y),K=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);let G=i.get(K);if(K.version!==G.__version||q===!0){t.activeTexture(n.TEXTURE0+O);let Ee=je.getPrimaries(je.workingColorSpace),re=y.colorSpace===$n?null:je.getPrimaries(y.colorSpace),ve=y.colorSpace===$n||Ee===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Me=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let Z=0;Z<6;Z++)!Me&&!te?ue[Z]=_(y.image[Z],!0,s.maxCubemapSize):ue[Z]=te?y.image[Z].image:y.image[Z],ue[Z]=Lt(y,ue[Z]);let Le=ue[0],be=r.convert(y.format,y.colorSpace),ce=r.convert(y.type),Ve=S(y.internalFormat,be,ce,y.colorSpace),D=y.isVideoTexture!==!0,ne=G.__version===void 0||q===!0,ae=K.dataReady,pe=T(y,Le);qe(n.TEXTURE_CUBE_MAP,y);let Q;if(Me){D&&ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Ve,Le.width,Le.height);for(let Z=0;Z<6;Z++){Q=ue[Z].mipmaps;for(let _e=0;_e<Q.length;_e++){let ke=Q[_e];y.format!==dn?be!==null?D?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,0,0,ke.width,ke.height,be,ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,Ve,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,0,0,ke.width,ke.height,be,ce,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,Ve,ke.width,ke.height,0,be,ce,ke.data)}}}else{if(Q=y.mipmaps,D&&ne){Q.length>0&&pe++;let Z=wt(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Ve,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ue[Z].width,ue[Z].height,be,ce,ue[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ve,ue[Z].width,ue[Z].height,0,be,ce,ue[Z].data);for(let _e=0;_e<Q.length;_e++){let ht=Q[_e].image[Z].image;D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,0,0,ht.width,ht.height,be,ce,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,Ve,ht.width,ht.height,0,be,ce,ht.data)}}else{D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,be,ce,ue[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ve,be,ce,ue[Z]);for(let _e=0;_e<Q.length;_e++){let ke=Q[_e];D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,0,0,be,ce,ke.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,Ve,be,ce,ke.image[Z])}}}g(y)&&p(n.TEXTURE_CUBE_MAP),G.__version=K.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function me(A,y,O,q,K,G){let Ee=r.convert(O.format,O.colorSpace),re=r.convert(O.type),ve=S(O.internalFormat,Ee,re,O.colorSpace),Me=i.get(y),te=i.get(O);if(te.__renderTarget=y,!Me.__hasExternalTextures){let ue=Math.max(1,y.width>>G),Le=Math.max(1,y.height>>G);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,G,ve,ue,Le,y.depth,0,Ee,re,null):t.texImage2D(K,G,ve,ue,Le,0,Ee,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ye(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,K,te.__webglTexture,0,xt(y)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,K,te.__webglTexture,G),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(A,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let q=y.depthTexture,K=q&&q.isDepthTexture?q.type:null,G=x(y.stencilBuffer,K),Ee=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=xt(y);ye(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,G,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,G,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,G,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,A)}else{let q=y.textures;for(let K=0;K<q.length;K++){let G=q[K],Ee=r.convert(G.format,G.colorSpace),re=r.convert(G.type),ve=S(G.internalFormat,Ee,re,G.colorSpace),Me=xt(y);O&&ye(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ve,y.width,y.height):ye(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ve,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ve,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);let K=q.__webglTexture,G=xt(y);if(y.depthTexture.format===rs)ye(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(y.depthTexture.format===Ss)ye(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Je(A){let y=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let q=A.texture.mipmaps;q&&q.length>0?we(y.__webglFramebuffer[0],A):we(y.__webglFramebuffer,A)}else if(O){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=n.createRenderbuffer(),Oe(y.__webglDepthbuffer[q],A,!1);else{let K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=y.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,G)}}else{let q=A.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Oe(y.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,G)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(A,y,O){let q=i.get(A);y!==void 0&&me(q.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Je(A)}function P(A){let y=A.texture,O=i.get(A),q=i.get(y);A.addEventListener("dispose",R);let K=A.textures,G=A.isWebGLCubeRenderTarget===!0,Ee=K.length>1;if(Ee||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=y.version,a.memory.textures++),G){O.__webglFramebuffer=[];for(let re=0;re<6;re++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[re]=[];for(let ve=0;ve<y.mipmaps.length;ve++)O.__webglFramebuffer[re][ve]=n.createFramebuffer()}else O.__webglFramebuffer[re]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let re=0;re<y.mipmaps.length;re++)O.__webglFramebuffer[re]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let re=0,ve=K.length;re<ve;re++){let Me=i.get(K[re]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ye(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let re=0;re<K.length;re++){let ve=K[re];O.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[re]);let Me=r.convert(ve.format,ve.colorSpace),te=r.convert(ve.type),ue=S(ve.internalFormat,Me,te,ve.colorSpace,A.isXRRenderTarget===!0),Le=xt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,ue,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,O.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),qe(n.TEXTURE_CUBE_MAP,y);for(let re=0;re<6;re++)if(y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)me(O.__webglFramebuffer[re][ve],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve);else me(O.__webglFramebuffer[re],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let re=0,ve=K.length;re<ve;re++){let Me=K[re],te=i.get(Me),ue=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,te.__webglTexture),qe(ue,Me),me(O.__webglFramebuffer,A,Me,n.COLOR_ATTACHMENT0+re,ue,0),g(Me)&&p(ue)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,q.__webglTexture),qe(re,y),y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)me(O.__webglFramebuffer[ve],A,y,n.COLOR_ATTACHMENT0,re,ve);else me(O.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,re,0);g(y)&&p(re),t.unbindTexture()}A.depthBuffer&&Je(A)}function _t(A){let y=A.textures;for(let O=0,q=y.length;O<q;O++){let K=y[O];if(g(K)){let G=E(A),Ee=i.get(K).__webglTexture;t.bindTexture(G,Ee),p(G),t.unbindTexture()}}}let He=[],Ue=[];function xe(A){if(A.samples>0){if(ye(A)===!1){let y=A.textures,O=A.width,q=A.height,K=n.COLOR_BUFFER_BIT,G=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(A),re=y.length>1;if(re)for(let Me=0;Me<y.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let ve=A.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Me=0;Me<y.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let te=i.get(y[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,O,q,0,0,O,q,K,n.NEAREST),c===!0&&(He.length=0,Ue.length=0,He.push(n.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(He.push(G),Ue.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Me=0;Me<y.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let te=i.get(y[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function ye(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function We(A){let y=a.render.frame;l.get(A)!==y&&(l.set(A,y),A.update())}function Lt(A,y){let O=A.colorSpace,q=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Si&&O!==$n&&(je.getTransfer(O)===st?(q!==dn||K!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=ie,this.setTextureCube=V,this.rebindTextures=zt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ye}function Dg(n,e){function t(i,s=$n){let r,a=je.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===Ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kl)return n.BYTE;if(i===Hl)return n.SHORT;if(i===vs)return n.UNSIGNED_SHORT;if(i===Za)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===Ms)return n.HALF_FLOAT;if(i===Wl)return n.ALPHA;if(i===Xl)return n.RGB;if(i===dn)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===ja)return n.RED;if(i===Qa)return n.RED_INTEGER;if(i===ql)return n.RG;if(i===eo)return n.RG_INTEGER;if(i===to)return n.RGBA_INTEGER;if(i===Er||i===wr||i===Tr||i===Ar)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===no||i===io||i===so||i===ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ao||i===oo||i===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ao||i===oo)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===_o||i===xo||i===yo||i===vo||i===Mo||i===bo||i===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===co)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===po)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===go)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_o)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===So)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eo||i===wo||i===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Eo)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ao||i===Ro||i===Co||i===Io)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ng=`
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

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ur(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mn({vertexShader:Ug,fragmentShader:Ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends Xn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,l=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new dc,p={},E=t.getContextAttributes(),S=null,x=null,T=[],w=[],R=new Fe,C=null,M=new Ot;M.viewport=new it;let v=new Ot;v.viewport=new it;let I=[M,v],N=new Fa,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=T[$];return j===void 0&&(j=new us,T[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=T[$];return j===void 0&&(j=new us,T[$]=j),j.getGripSpace()},this.getHand=function($){let j=T[$];return j===void 0&&(j=new us,T[$]=j),j.getHandSpace()};function Y($){let j=w.indexOf($.inputSource);if(j===-1)return;let me=T[j];me!==void 0&&(me.update($.inputSource,$.frame,h||a),me.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let $=0;$<T.length;$++){let j=w[$];j!==null&&(w[$]=null,T[$].disconnect(j))}z=null,W=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(S),d=null,f=null,u=null,s=null,x=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),E.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Oe=null,we=null;E.depth&&(we=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=E.stencil?Ss:rs,Oe=E.stencil?bs:ci);let Je={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Rn(f.textureWidth,f.textureHeight,{format:dn,type:Sn,depthTexture:new hr(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Rn(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie($){for(let j=0;j<$.removed.length;j++){let me=$.removed[j],Oe=w.indexOf(me);Oe>=0&&(w[Oe]=null,T[Oe].disconnect(me))}for(let j=0;j<$.added.length;j++){let me=$.added[j],Oe=w.indexOf(me);if(Oe===-1){for(let Je=0;Je<T.length;Je++)if(Je>=w.length){w.push(me),Oe=Je;break}else if(w[Je]===null){w[Je]=me,Oe=Je;break}if(Oe===-1)break}let we=T[Oe];we&&we.connect(me)}}let V=new L,le=new L;function fe($,j,me){V.setFromMatrixPosition(j.matrixWorld),le.setFromMatrixPosition(me.matrixWorld);let Oe=V.distanceTo(le),we=j.projectionMatrix.elements,Je=me.projectionMatrix.elements,zt=we[14]/(we[10]-1),P=we[14]/(we[10]+1),_t=(we[9]+1)/we[5],He=(we[9]-1)/we[5],Ue=(we[8]-1)/we[0],xe=(Je[8]+1)/Je[0],xt=zt*Ue,ye=zt*xe,We=Oe/(-Ue+xe),Lt=We*-Ue;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Lt),$.translateZ(We),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),we[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let wt=zt+We,A=P+We,y=xt-Lt,O=ye+(Oe-Lt),q=_t*P/A*wt,K=He*P/A*wt;$.projectionMatrix.makePerspective(y,O,q,K,wt,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Te($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let j=$.near,me=$.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(me=g.depthFar)),N.near=v.near=M.near=j,N.far=v.far=M.far=me,(z!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,W=N.far),N.layers.mask=$.layers.mask|6,M.layers.mask=N.layers.mask&3,v.layers.mask=N.layers.mask&5;let Oe=$.parent,we=N.cameras;Te(N,Oe);for(let Je=0;Je<we.length;Je++)Te(we[Je],Oe);we.length===2?fe(N,M,v):N.projectionMatrix.copy(M.projectionMatrix),qe($,N,Oe)};function qe($,j,me){me===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(me.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ga*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return p[$]};let ct=null;function gt($,j){if(l=j.getViewerPose(h||a),m=j,l!==null){let me=l.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Oe=!1;me.length!==N.cameras.length&&(N.cameras.length=0,Oe=!0);for(let P=0;P<me.length;P++){let _t=me[P],He=null;if(d!==null)He=d.getViewport(_t);else{let xe=u.getViewSubImage(f,_t);He=xe.viewport,P===0&&(e.setRenderTargetTextures(x,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(x))}let Ue=I[P];Ue===void 0&&(Ue=new Ot,Ue.layers.enable(P),Ue.viewport=new it,I[P]=Ue),Ue.matrix.fromArray(_t.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(_t.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(He.x,He.y,He.width,He.height),P===0&&(N.matrix.copy(Ue.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Oe===!0&&N.cameras.push(Ue)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let P=u.getDepthInformation(me[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<me.length;P++){let _t=me[P].camera;if(_t){let He=p[_t];He||(He=new ur,p[_t]=He);let Ue=u.getCameraImage(_t);He.sourceTexture=Ue}}}}for(let me=0;me<T.length;me++){let Oe=w[me],we=T[me];Oe!==null&&we!==void 0&&we.update(Oe,j,h||a)}ct&&ct($,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let tt=new Du;tt.setAnimationLoop(gt),this.setAnimationLoop=function($){ct=$},this.dispose=function(){}}},Pi=new Bt,Fg=new Ke;function Og(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Kl(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),l(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,E,S):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Jt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Jt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=e.get(p),S=E.envMap,x=E.envMapRotation;S&&(g.envMap.value=S,Pi.copy(x),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(Pi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bg(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){let x=S.program;i.uniformBlockBinding(E,x)}function h(E,S){let x=s[E.id];x===void 0&&(m(E),x=l(E),s[E.id]=x,E.addEventListener("dispose",g));let T=S.program;i.updateUBOMapping(E,T);let w=e.render.frame;r[E.id]!==w&&(f(E),r[E.id]=w)}function l(E){let S=u();E.__bindingPointIndex=S;let x=n.createBuffer(),T=E.__size,w=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let S=s[E.id],x=E.uniforms,T=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,R=x.length;w<R;w++){let C=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,v=C.length;M<v;M++){let I=C[M];if(d(I,w,M,T)===!0){let N=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],W=0;for(let Y=0;Y<z.length;Y++){let X=z[Y],ie=_(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,N+W,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,W),W+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,S,x,T){let w=E.value,R=S+"_"+x;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{let C=T[R];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[R]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function m(E){let S=E.uniforms,x=0,T=16;for(let R=0,C=S.length;R<C;R++){let M=Array.isArray(S[R])?S[R]:[S[R]];for(let v=0,I=M.length;v<I;v++){let N=M[v],z=Array.isArray(N.value)?N.value:[N.value];for(let W=0,Y=z.length;W<Y;W++){let X=z[W],ie=_(X),V=x%T,le=V%ie.boundary,fe=V+le;x+=le,fe!==0&&T-fe<ie.storage&&(x+=T-fe),N.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=ie.storage}}}let w=x%T;return w>0&&(x+=T-w),E.__size=x,E.__cache={},this}function _(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function g(E){let S=E.target;S.removeEventListener("dispose",g);let x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:h,dispose:p}}var No=class{constructor(e={}){let{canvas:t=su(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Ut;let w=0,R=0,C=null,M=-1,v=null,I=new it,N=new it,z=null,W=new De(0),Y=0,X=t.width,ie=t.height,V=1,le=null,fe=null,Te=new it(0,0,X,ie),qe=new it(0,0,X,ie),ct=!1,gt=new ds,tt=!1,$=!1,j=new Ke,me=new L,Oe=new it,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function zt(){return C===null?V:1}let P=i;function _t(b,U){return t.getContext(b,U)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",Q,!1),P===null){let U="webgl2";if(P=_t(U,b),P===null)throw _t(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let He,Ue,xe,xt,ye,We,Lt,wt,A,y,O,q,K,G,Ee,re,ve,Me,te,ue,Le,be,ce,Ve;function D(){He=new n0(P),He.init(),be=new Dg(P,He),Ue=new Zm(P,He,e,be),xe=new Pg(P,He),Ue.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),xt=new r0(P),ye=new xg,We=new Lg(P,He,xe,ye,Ue,be,xt),Lt=new Km(x),wt=new t0(x),A=new ud(P),ce=new Ym(P,A),y=new i0(P,A,xt,ce),O=new o0(P,y,A,xt),te=new a0(P,Ue,We),re=new Jm(ye),q=new _g(x,Lt,wt,He,Ue,ce,re),K=new Og(x,ye),G=new vg,Ee=new Tg(He),Me=new qm(x,Lt,wt,xe,O,d,c),ve=new Cg(x,O,Ue),Ve=new Bg(P,xt,Ue,xe),ue=new $m(P,He,xt),Le=new s0(P,He,xt),xt.programs=q.programs,x.capabilities=Ue,x.extensions=He,x.properties=ye,x.renderLists=G,x.shadowMap=ve,x.state=xe,x.info=xt}D();let ne=new pc(x,P);this.xr=ne,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=He.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=He.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(X,ie,!1))},this.getSize=function(b){return b.set(X,ie)},this.setSize=function(b,U,k=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,ie=U,t.width=Math.floor(b*V),t.height=Math.floor(U*V),k===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(X*V,ie*V).floor()},this.setDrawingBufferSize=function(b,U,k){X=b,ie=U,V=k,t.width=Math.floor(b*k),t.height=Math.floor(U*k),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(Te)},this.setViewport=function(b,U,k,H){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,U,k,H),xe.viewport(I.copy(Te).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(qe)},this.setScissor=function(b,U,k,H){b.isVector4?qe.set(b.x,b.y,b.z,b.w):qe.set(b,U,k,H),xe.scissor(N.copy(qe).multiplyScalar(V).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(b){xe.setScissorTest(ct=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){fe=b},this.getClearColor=function(b){return b.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,k=!0){let H=0;if(b){let F=!1;if(C!==null){let ee=C.texture.format;F=ee===to||ee===eo||ee===Qa}if(F){let ee=C.texture.type,he=ee===Sn||ee===ci||ee===vs||ee===bs||ee===Ja||ee===Ka,ge=Me.getClearColor(),de=Me.getClearAlpha(),Pe=ge.r,Ne=ge.g,Re=ge.b;he?(m[0]=Pe,m[1]=Ne,m[2]=Re,m[3]=de,P.clearBufferuiv(P.COLOR,0,m)):(_[0]=Pe,_[1]=Ne,_[2]=Re,_[3]=de,P.clearBufferiv(P.COLOR,0,_))}else H|=P.COLOR_BUFFER_BIT}U&&(H|=P.DEPTH_BUFFER_BIT),k&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),Me.dispose(),G.dispose(),Ee.dispose(),ye.dispose(),Lt.dispose(),wt.dispose(),O.dispose(),ce.dispose(),Ve.dispose(),q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",wn),ne.removeEventListener("sessionend",Bc),pi.stop()};function ae(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=xt.autoReset,U=ve.enabled,k=ve.autoUpdate,H=ve.needsUpdate,F=ve.type;D(),xt.autoReset=b,ve.enabled=U,ve.autoUpdate=k,ve.needsUpdate=H,ve.type=F}function Q(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Z(b){let U=b.target;U.removeEventListener("dispose",Z),_e(U)}function _e(b){ke(b),ye.remove(b)}function ke(b){let U=ye.get(b).programs;U!==void 0&&(U.forEach(function(k){q.releaseProgram(k)}),b.isShaderMaterial&&q.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,k,H,F,ee){U===null&&(U=we);let he=F.isMesh&&F.matrixWorld.determinant()<0,ge=wf(b,U,k,H,F);xe.setMaterial(H,he);let de=k.index,Pe=1;if(H.wireframe===!0){if(de=y.getWireframeAttribute(k),de===void 0)return;Pe=2}let Ne=k.drawRange,Re=k.attributes.position,Ye=Ne.start*Pe,rt=(Ne.start+Ne.count)*Pe;ee!==null&&(Ye=Math.max(Ye,ee.start*Pe),rt=Math.min(rt,(ee.start+ee.count)*Pe)),de!==null?(Ye=Math.max(Ye,0),rt=Math.min(rt,de.count)):Re!=null&&(Ye=Math.max(Ye,0),rt=Math.min(rt,Re.count));let St=rt-Ye;if(St<0||St===1/0)return;ce.setup(F,H,ge,k,de);let dt,lt=ue;if(de!==null&&(dt=A.get(de),lt=Le,lt.setIndex(dt)),F.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*zt()),lt.setMode(P.LINES)):lt.setMode(P.TRIANGLES);else if(F.isLine){let Ce=H.linewidth;Ce===void 0&&(Ce=1),xe.setLineWidth(Ce*zt()),F.isLineSegments?lt.setMode(P.LINES):F.isLineLoop?lt.setMode(P.LINE_LOOP):lt.setMode(P.LINE_STRIP)}else F.isPoints?lt.setMode(P.POINTS):F.isSprite&&lt.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))lt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ce=F._multiDrawStarts,vt=F._multiDrawCounts,Qe=F._multiDrawCount,nn=de?A.get(de).bytesPerElement:1,Bi=ye.get(H).currentProgram.getUniforms();for(let sn=0;sn<Qe;sn++)Bi.setValue(P,"_gl_DrawID",sn),lt.render(Ce[sn]/nn,vt[sn])}else if(F.isInstancedMesh)lt.renderInstances(Ye,St,F.count);else if(k.isInstancedBufferGeometry){let Ce=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,vt=Math.min(k.instanceCount,Ce);lt.renderInstances(Ye,St,vt)}else lt.render(Ye,St)};function ht(b,U,k){b.transparent===!0&&b.side===ln&&b.forceSinglePass===!1?(b.side=Jt,b.needsUpdate=!0,Br(b,U,k),b.side=Wn,b.needsUpdate=!0,Br(b,U,k),b.side=ln):Br(b,U,k)}this.compile=function(b,U,k=null){k===null&&(k=b),p=Ee.get(k),p.init(U),S.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==k&&b.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let H=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ee=F.material;if(ee)if(Array.isArray(ee))for(let he=0;he<ee.length;he++){let ge=ee[he];ht(ge,k,F),H.add(ge)}else ht(ee,k,F),H.add(ee)}),p=S.pop(),H},this.compileAsync=function(b,U,k=null){let H=this.compile(b,U,k);return new Promise(F=>{function ee(){if(H.forEach(function(he){ye.get(he).currentProgram.isReady()&&H.delete(he)}),H.size===0){F(b);return}setTimeout(ee,10)}He.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let nt=null;function Fn(b){nt&&nt(b)}function wn(){pi.stop()}function Bc(){pi.start()}let pi=new Du;pi.setAnimationLoop(Fn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(b){nt=b,ne.setAnimationLoop(b),b===null?pi.stop():pi.start()},ne.addEventListener("sessionstart",wn),ne.addEventListener("sessionend",Bc),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,U,C),p=Ee.get(b,S.length),p.init(U),S.push(p),j.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),gt.setFromProjectionMatrix(j,xn,U.reversedDepth),$=this.localClippingEnabled,tt=re.init(this.clippingPlanes,$),g=G.get(b,E.length),g.init(),E.push(g),ne.enabled===!0&&ne.isPresenting===!0){let ee=x.xr.getDepthSensingMesh();ee!==null&&jo(ee,U,-1/0,x.sortObjects)}jo(b,U,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(le,fe),Je=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Je&&Me.addToRenderList(g,b),this.info.render.frame++,tt===!0&&re.beginShadows();let k=p.state.shadowsArray;ve.render(k,b,U),tt===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,F=g.transmissive;if(p.setupLights(),U.isArrayCamera){let ee=U.cameras;if(F.length>0)for(let he=0,ge=ee.length;he<ge;he++){let de=ee[he];kc(H,F,b,de)}Je&&Me.render(b);for(let he=0,ge=ee.length;he<ge;he++){let de=ee[he];zc(g,b,de,de.viewport)}}else F.length>0&&kc(H,F,b,U),Je&&Me.render(b),zc(g,b,U);C!==null&&R===0&&(We.updateMultisampleRenderTarget(C),We.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(x,b,U),ce.resetDefaultState(),M=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],tt===!0&&re.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function jo(b,U,k,H){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||gt.intersectsSprite(b)){H&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(j);let he=O.update(b),ge=b.material;ge.visible&&g.push(b,he,ge,k,Oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||gt.intersectsObject(b))){let he=O.update(b),ge=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Oe.copy(he.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(j)),Array.isArray(ge)){let de=he.groups;for(let Pe=0,Ne=de.length;Pe<Ne;Pe++){let Re=de[Pe],Ye=ge[Re.materialIndex];Ye&&Ye.visible&&g.push(b,he,Ye,k,Oe.z,Re)}}else ge.visible&&g.push(b,he,ge,k,Oe.z,null)}}let ee=b.children;for(let he=0,ge=ee.length;he<ge;he++)jo(ee[he],U,k,H)}function zc(b,U,k,H){let F=b.opaque,ee=b.transmissive,he=b.transparent;p.setupLightsView(k),tt===!0&&re.setGlobalState(x.clippingPlanes,k),H&&xe.viewport(I.copy(H)),F.length>0&&Or(F,U,k),ee.length>0&&Or(ee,U,k),he.length>0&&Or(he,U,k),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function kc(b,U,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Rn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Ms:Sn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ee=p.state.transmissionRenderTarget[H.id],he=H.viewport||I;ee.setSize(he.z*x.transmissionResolutionScale,he.w*x.transmissionResolutionScale);let ge=x.getRenderTarget(),de=x.getActiveCubeFace(),Pe=x.getActiveMipmapLevel();x.setRenderTarget(ee),x.getClearColor(W),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Je&&Me.render(k);let Ne=x.toneMapping;x.toneMapping=Yn;let Re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),tt===!0&&re.setGlobalState(x.clippingPlanes,H),Or(b,k,H),We.updateMultisampleRenderTarget(ee),We.updateRenderTargetMipmap(ee),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let rt=0,St=U.length;rt<St;rt++){let dt=U[rt],lt=dt.object,Ce=dt.geometry,vt=dt.material,Qe=dt.group;if(vt.side===ln&&lt.layers.test(H.layers)){let nn=vt.side;vt.side=Jt,vt.needsUpdate=!0,Hc(lt,k,H,Ce,vt,Qe),vt.side=nn,vt.needsUpdate=!0,Ye=!0}}Ye===!0&&(We.updateMultisampleRenderTarget(ee),We.updateRenderTargetMipmap(ee))}x.setRenderTarget(ge,de,Pe),x.setClearColor(W,Y),Re!==void 0&&(H.viewport=Re),x.toneMapping=Ne}function Or(b,U,k){let H=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ee=b.length;F<ee;F++){let he=b[F],ge=he.object,de=he.geometry,Pe=he.group,Ne=he.material;Ne.allowOverride===!0&&H!==null&&(Ne=H),ge.layers.test(k.layers)&&Hc(ge,U,k,de,Ne,Pe)}}function Hc(b,U,k,H,F,ee){b.onBeforeRender(x,U,k,H,F,ee),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(x,U,k,H,b,ee),F.transparent===!0&&F.side===ln&&F.forceSinglePass===!1?(F.side=Jt,F.needsUpdate=!0,x.renderBufferDirect(k,U,H,F,b,ee),F.side=Wn,F.needsUpdate=!0,x.renderBufferDirect(k,U,H,F,b,ee),F.side=ln):x.renderBufferDirect(k,U,H,F,b,ee),b.onAfterRender(x,U,k,H,F,ee)}function Br(b,U,k){U.isScene!==!0&&(U=we);let H=ye.get(b),F=p.state.lights,ee=p.state.shadowsArray,he=F.state.version,ge=q.getParameters(b,F.state,ee,U,k),de=q.getProgramCacheKey(ge),Pe=H.programs;H.environment=b.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(b.isMeshStandardMaterial?wt:Lt).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",Z),Pe=new Map,H.programs=Pe);let Ne=Pe.get(de);if(Ne!==void 0){if(H.currentProgram===Ne&&H.lightsStateVersion===he)return Gc(b,ge),Ne}else ge.uniforms=q.getUniforms(b),b.onBeforeCompile(ge,x),Ne=q.acquireProgram(ge,de),Pe.set(de,Ne),H.uniforms=ge.uniforms;let Re=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Re.clippingPlanes=re.uniform),Gc(b,ge),H.needsLights=Af(b),H.lightsStateVersion=he,H.needsLights&&(Re.ambientLightColor.value=F.state.ambient,Re.lightProbe.value=F.state.probe,Re.directionalLights.value=F.state.directional,Re.directionalLightShadows.value=F.state.directionalShadow,Re.spotLights.value=F.state.spot,Re.spotLightShadows.value=F.state.spotShadow,Re.rectAreaLights.value=F.state.rectArea,Re.ltc_1.value=F.state.rectAreaLTC1,Re.ltc_2.value=F.state.rectAreaLTC2,Re.pointLights.value=F.state.point,Re.pointLightShadows.value=F.state.pointShadow,Re.hemisphereLights.value=F.state.hemi,Re.directionalShadowMap.value=F.state.directionalShadowMap,Re.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Re.spotShadowMap.value=F.state.spotShadowMap,Re.spotLightMatrix.value=F.state.spotLightMatrix,Re.spotLightMap.value=F.state.spotLightMap,Re.pointShadowMap.value=F.state.pointShadowMap,Re.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ne,H.uniformsList=null,Ne}function Vc(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Ts.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Gc(b,U){let k=ye.get(b);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function wf(b,U,k,H,F){U.isScene!==!0&&(U=we),We.resetTextureUnits();let ee=U.fog,he=H.isMeshStandardMaterial?U.environment:null,ge=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Si,de=(H.isMeshStandardMaterial?wt:Lt).get(H.envMap||he),Pe=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ne=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!k.morphAttributes.position,Ye=!!k.morphAttributes.normal,rt=!!k.morphAttributes.color,St=Yn;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(St=x.toneMapping);let dt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=dt!==void 0?dt.length:0,Ce=ye.get(H),vt=p.state.lights;if(tt===!0&&($===!0||b!==v)){let Yt=b===v&&H.id===M;re.setState(H,b,Yt)}let Qe=!1;H.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==vt.state.version||Ce.outputColorSpace!==ge||F.isBatchedMesh&&Ce.batching===!1||!F.isBatchedMesh&&Ce.batching===!0||F.isBatchedMesh&&Ce.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ce.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ce.instancing===!1||!F.isInstancedMesh&&Ce.instancing===!0||F.isSkinnedMesh&&Ce.skinning===!1||!F.isSkinnedMesh&&Ce.skinning===!0||F.isInstancedMesh&&Ce.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ce.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ce.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ce.instancingMorph===!1&&F.morphTexture!==null||Ce.envMap!==de||H.fog===!0&&Ce.fog!==ee||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==re.numPlanes||Ce.numIntersection!==re.numIntersection)||Ce.vertexAlphas!==Pe||Ce.vertexTangents!==Ne||Ce.morphTargets!==Re||Ce.morphNormals!==Ye||Ce.morphColors!==rt||Ce.toneMapping!==St||Ce.morphTargetsCount!==lt)&&(Qe=!0):(Qe=!0,Ce.__version=H.version);let nn=Ce.currentProgram;Qe===!0&&(nn=Br(H,U,F));let Bi=!1,sn=!1,Os=!1,Mt=nn.getUniforms(),hn=Ce.uniforms;if(xe.useProgram(nn.program)&&(Bi=!0,sn=!0,Os=!0),H.id!==M&&(M=H.id,sn=!0),Bi||v!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Mt.setValue(P,"projectionMatrix",b.projectionMatrix),Mt.setValue(P,"viewMatrix",b.matrixWorldInverse);let jt=Mt.map.cameraPosition;jt!==void 0&&jt.setValue(P,me.setFromMatrixPosition(b.matrixWorld)),Ue.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,sn=!0,Os=!0)}if(F.isSkinnedMesh){Mt.setOptional(P,F,"bindMatrix"),Mt.setOptional(P,F,"bindMatrixInverse");let Yt=F.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Mt.setValue(P,"boneTexture",Yt.boneTexture,We))}F.isBatchedMesh&&(Mt.setOptional(P,F,"batchingTexture"),Mt.setValue(P,"batchingTexture",F._matricesTexture,We),Mt.setOptional(P,F,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",F._indirectTexture,We),Mt.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",F._colorsTexture,We));let un=k.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&te.update(F,k,nn),(sn||Ce.receiveShadow!==F.receiveShadow)&&(Ce.receiveShadow=F.receiveShadow,Mt.setValue(P,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(hn.envMap.value=de,hn.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(hn.envMapIntensity.value=U.environmentIntensity),sn&&(Mt.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ce.needsLights&&Tf(hn,Os),ee&&H.fog===!0&&K.refreshFogUniforms(hn,ee),K.refreshMaterialUniforms(hn,H,V,ie,p.state.transmissionRenderTarget[b.id]),Ts.upload(P,Vc(Ce),hn,We)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ts.upload(P,Vc(Ce),hn,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(P,"center",F.center),Mt.setValue(P,"modelViewMatrix",F.modelViewMatrix),Mt.setValue(P,"normalMatrix",F.normalMatrix),Mt.setValue(P,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Yt=H.uniformsGroups;for(let jt=0,Qo=Yt.length;jt<Qo;jt++){let mi=Yt[jt];Ve.update(mi,nn),Ve.bind(mi,nn)}}return nn}function Tf(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Af(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,U,k){let H=ye.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ye.get(b.texture).__webglTexture=U,ye.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let k=ye.get(b);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};let Rf=P.createFramebuffer();this.setRenderTarget=function(b,U=0,k=0){C=b,w=U,R=k;let H=!0,F=null,ee=!1,he=!1;if(b){let de=ye.get(b);if(de.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(de.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(de.__hasExternalTextures)We.rebindTextures(b,ye.get(b.texture).__webglTexture,ye.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Re=b.depthTexture;if(de.__boundDepthTexture!==Re){if(Re!==null&&ye.has(Re)&&(b.width!==Re.image.width||b.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}let Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(he=!0);let Ne=ye.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?F=Ne[U][k]:F=Ne[U],ee=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?F=ye.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?F=Ne[k]:F=Ne,I.copy(b.viewport),N.copy(b.scissor),z=b.scissorTest}else I.copy(Te).multiplyScalar(V).floor(),N.copy(qe).multiplyScalar(V).floor(),z=ct;if(k!==0&&(F=Rf),xe.bindFramebuffer(P.FRAMEBUFFER,F)&&H&&xe.drawBuffers(b,F),xe.viewport(I),xe.scissor(N),xe.setScissorTest(z),ee){let de=ye.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,k)}else if(he){let de=U;for(let Pe=0;Pe<b.textures.length;Pe++){let Ne=ye.get(b.textures[Pe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pe,Ne.__webglTexture,k,de)}}else if(b!==null&&k!==0){let de=ye.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,de.__webglTexture,k)}M=-1},this.readRenderTargetPixels=function(b,U,k,H,F,ee,he,ge=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(de=de[he]),de){xe.bindFramebuffer(P.FRAMEBUFFER,de);try{let Pe=b.textures[ge],Ne=Pe.format,Re=Pe.type;if(!Ue.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-H&&k>=0&&k<=b.height-F&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(U,k,H,F,be.convert(Ne),be.convert(Re),ee))}finally{let Pe=C!==null?ye.get(C).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,U,k,H,F,ee,he,ge=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(de=de[he]),de)if(U>=0&&U<=b.width-H&&k>=0&&k<=b.height-F){xe.bindFramebuffer(P.FRAMEBUFFER,de);let Pe=b.textures[ge],Ne=Pe.format,Re=Pe.type;if(!Ue.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.bufferData(P.PIXEL_PACK_BUFFER,ee.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(U,k,H,F,be.convert(Ne),be.convert(Re),0);let rt=C!==null?ye.get(C).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,rt);let St=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ru(P,St,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ee),P.deleteBuffer(Ye),P.deleteSync(St),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,k=0){let H=Math.pow(2,-k),F=Math.floor(b.image.width*H),ee=Math.floor(b.image.height*H),he=U!==null?U.x:0,ge=U!==null?U.y:0;We.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,he,ge,F,ee),xe.unbindTexture()};let Cf=P.createFramebuffer(),If=P.createFramebuffer();this.copyTextureToTexture=function(b,U,k=null,H=null,F=0,ee=null){ee===null&&(F!==0?(os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=F,F=0):ee=0);let he,ge,de,Pe,Ne,Re,Ye,rt,St,dt=b.isCompressedTexture?b.mipmaps[ee]:b.image;if(k!==null)he=k.max.x-k.min.x,ge=k.max.y-k.min.y,de=k.isBox3?k.max.z-k.min.z:1,Pe=k.min.x,Ne=k.min.y,Re=k.isBox3?k.min.z:0;else{let un=Math.pow(2,-F);he=Math.floor(dt.width*un),ge=Math.floor(dt.height*un),b.isDataArrayTexture?de=dt.depth:b.isData3DTexture?de=Math.floor(dt.depth*un):de=1,Pe=0,Ne=0,Re=0}H!==null?(Ye=H.x,rt=H.y,St=H.z):(Ye=0,rt=0,St=0);let lt=be.convert(U.format),Ce=be.convert(U.type),vt;U.isData3DTexture?(We.setTexture3D(U,0),vt=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),vt=P.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),vt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Qe=P.getParameter(P.UNPACK_ROW_LENGTH),nn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Bi=P.getParameter(P.UNPACK_SKIP_PIXELS),sn=P.getParameter(P.UNPACK_SKIP_ROWS),Os=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Re);let Mt=b.isDataArrayTexture||b.isData3DTexture,hn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let un=ye.get(b),Yt=ye.get(U),jt=ye.get(un.__renderTarget),Qo=ye.get(Yt.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,jt.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qo.__webglFramebuffer);for(let mi=0;mi<de;mi++)Mt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(b).__webglTexture,F,Re+mi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(U).__webglTexture,ee,St+mi)),P.blitFramebuffer(Pe,Ne,he,ge,Ye,rt,he,ge,P.DEPTH_BUFFER_BIT,P.NEAREST);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||ye.has(b)){let un=ye.get(b),Yt=ye.get(U);xe.bindFramebuffer(P.READ_FRAMEBUFFER,Cf),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,If);for(let jt=0;jt<de;jt++)Mt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,un.__webglTexture,F,Re+jt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,un.__webglTexture,F),hn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yt.__webglTexture,ee,St+jt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,ee),F!==0?P.blitFramebuffer(Pe,Ne,he,ge,Ye,rt,he,ge,P.COLOR_BUFFER_BIT,P.NEAREST):hn?P.copyTexSubImage3D(vt,ee,Ye,rt,St+jt,Pe,Ne,he,ge):P.copyTexSubImage2D(vt,ee,Ye,rt,Pe,Ne,he,ge);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else hn?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(vt,ee,Ye,rt,St,he,ge,de,lt,Ce,dt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(vt,ee,Ye,rt,St,he,ge,de,lt,dt.data):P.texSubImage3D(vt,ee,Ye,rt,St,he,ge,de,lt,Ce,dt):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ee,Ye,rt,he,ge,lt,Ce,dt.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ee,Ye,rt,dt.width,dt.height,lt,dt.data):P.texSubImage2D(P.TEXTURE_2D,ee,Ye,rt,he,ge,lt,Ce,dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,nn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bi),P.pixelStorei(P.UNPACK_SKIP_ROWS,sn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Os),ee===0&&U.generateMipmaps&&P.generateMipmap(vt),xe.unbindTexture()},this.initRenderTarget=function(b){ye.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){w=0,R=0,C=null,xe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var zg={ashlar:8,plaster:12,granite:8,pebble:7,octa:12,rock:14,flag:12,tile:10,dirt:14,relief:8,wood:8,water:22,slime:10,grass:18,cobble:13},kg=80,gc={},Hg=new gr;function xc(n){if(!gc[n]){let e=gc[n]=Hg.load(window.FILES?`data:image/jpeg;base64,${window.FILES[`tex/${n}.jpg`]}`:`tex/${n}.jpg`);e.wrapS=e.wrapT=ss,e.colorSpace=Ut,e.anisotropy=4,e.repeat.setScalar(1/8/zg[n])}return gc[n]}async function Bu(n){let e=await fetch(`data/${n}.bin`);if(!e.ok)throw new Error(`Level ${n} did not load (${e.status})`);let t=await e.arrayBuffer(),i=new Uint8Array(t);return i[0]===31&&i[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),new _c(t)}var Vg=new Uint16Array(256).map((n,e)=>{let t=e/255;return Math.round((t<=.04045?t/12.92:((t+.055)/1.055)**2.4)*65535)}),_c=class{constructor(e){let t=new DataView(e).getUint32(0,!0),i=this.J=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;this.key=i.key,this.rooms=i.rooms,this.regs=i.regs;let r=(a,o)=>{let[c,h]=i.blobs[o];return new a(e,s+c,h/a.BYTES_PER_ELEMENT)};this.pieces=i.pieces.map(a=>({...a,reg:r(Uint16Array,a.grid),fl:r(Uint8Array,a.grid+1),z16:a.zg?r(Int16Array,a.zg[0]):null})),this.group=new Vt,this.ceil=new Vt,this.group.add(this.ceil);for(let[a,o]of Object.entries(i.mesh))this.addMesh(a,o,r)}addMesh(e,t,i){let s=i(Int16Array,t.v),r=i(Int16Array,t.v+1),a=i(Uint8Array,t.v+2),o=i(Uint32Array,t.i),c=new Uint16Array(a.length);for(let S=0;S<a.length;S++)c[S]=Vg[a[S]];let h=new bt(s,3),l=new bt(r,2),u=new bt(c,3,!0),f=new Uint32Array(o.length),d=new bt(f,1),m=kg*16,_=0,g=[];for(let[S,x,T]of t.g){let w=new Map;for(let R=x;R<x+T;R+=3){let C=o[R]*3,M=Math.floor(s[C]/m)*4096+Math.floor(s[C+2]/m),v=w.get(M);v||w.set(M,v=[]),v.push(o[R],o[R+1],o[R+2])}for(let R of w.values())f.set(R,_),g.push([S,_,R.length]),_+=R.length}let p=this.J.org,E=e==="water";for(let[S,x,T]of g){let w=new Rt;w.setAttribute("position",h),w.setAttribute("uv",l),w.setAttribute("color",u),w.setIndex(d),w.setDrawRange(x,T);let R=new en,C=new L;for(let v=x;v<x+T;v++){let I=f[v]*3;R.expandByPoint(C.set(s[I],s[I+1],s[I+2]))}w.boundingBox=R,w.boundingSphere=R.getBoundingSphere(new vn);let M=new Et(w,Wg(this.J.mats[S],E));M.scale.setScalar(1/16),M.position.set(p[0],p[1],p[2]),M.updateMatrixWorld(),M.matrixAutoUpdate=!1,(e==="ceil"?this.ceil:this.group).add(M),E&&(M.renderOrder=2)}}at(e,t,i,s=this._o||={}){let r=Math.floor((t-e.x)/e.cell),a=Math.floor((i-e.z)/e.cell);if(r<0||a<0||r>=e.w||a>=e.h)return null;let o=a*e.w+r,c=e.reg[o];if(!c)return null;let h=this.regs[c-1];if(s.reg=h,s.f=e.fl[o],s.room=h[2],s.h=h[0],h[4]&&e.z16){let[,l,u,f]=e.zg,d=Math.min(Math.max((t-e.x)/f,0),l-1.001),m=Math.min(Math.max((i-e.z)/f,0),u-1.001),_=Math.floor(d),g=Math.floor(m),p=d-_,E=m-g,S=e.z16,x=g*l+_;s.h=((S[x]*(1-p)+S[x+1]*p)*(1-E)+(S[x+l]*(1-p)+S[x+l+1]*p)*E)/16}return s}settle(e,t,i,s=30){let r=null,a=1e9;for(let o of this.pieces)if(!(e<o.x-s||i<o.z-s||e>o.x+o.w*o.cell+s||i>o.z+o.h*o.cell+s))for(let c=0;c<=s;c+=c<6?1:2){let h=c?Math.ceil(c*3):1;for(let l=0;l<h;l++){let u=l/h*6.283,f=e+Math.cos(u)*c,d=i+Math.sin(u)*c,m=this.at(o,f,d);if(!m)continue;let _=c+Math.abs(m.h-t)*.6;_<a&&this.clear(o,f,d,1.2)&&(a=_,r={p:o,x:f,y:this.at(o,f,d).h,z:d})}if(a<c)break}return r}clear(e,t,i,s){for(let r=0;r<8;r++)if(!this.at(e,t+Math.cos(r*.785)*s,i+Math.sin(r*.785)*s))return!1;return!0}dispose(){this.group.traverse(e=>e.geometry?.dispose())}},Gg={};function Wg(n,e){return Gg[n]||=new bn({map:xc(n),vertexColors:!0,flatShading:!0,...e?{transparent:!0,opacity:.8,depthWrite:!1}:{},...n==="slime"?{polygonOffset:!0,polygonOffsetFactor:-1}:{}})}var Cr=class{constructor(e,t){this.scene=e,this.mat=t,this.map=new Map}begin(){for(let e of this.map.values())e.n=0}add(e,t,i){let s=this.map.get(e);if(s||this.map.set(e,s={geo:t(),n:0,cap:0,mesh:null}),s.n===s.cap){let r=Math.max(4,s.cap*2),a=new lr(s.geo,this.mat,r);a.frustumCulled=!1,s.mesh&&(a.instanceMatrix.array.set(s.mesh.instanceMatrix.array),this.scene.remove(s.mesh),s.mesh.dispose()),this.scene.add(a),s.mesh=a,s.cap=r}s.mesh.setMatrixAt(s.n++,i)}end(){for(let e of this.map.values())e.mesh&&(e.mesh.count=e.n,e.mesh.visible=e.n>0,e.mesh.instanceMatrix.needsUpdate=!0)}clear(){for(let e of this.map.values())e.mesh&&(this.scene.remove(e.mesh),e.mesh.dispose()),e.geo.dispose();this.map.clear()}};var Bo=new De,Xg=n=>(Bo.set(n),[Bo.r,Bo.g,Bo.b]),Se=(n,e,t)=>"#"+new De(n).lerp(new De(e),t).getHexString(),yc=new Map,Ir=(n,e)=>{if(!yc.has(n)){let t=e();t.index&&(t=t.toNonIndexed()),t.computeVertexNormals(),yc.set(n,t)}return yc.get(n)},Zn=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=new Ke,this.stack=[]}push(e=0,t=0,i=0,s=0,r=1,a=0,o=0){return this.stack.push(this.m.clone()),this.m.multiply(new Ke().compose(new L(e,t,i),new Zt().setFromEuler(new Bt(a,s,o,"YXZ")),new L(r,r,r))),this}pop(){return this.m=this.stack.pop(),this}add(e,t,i,s,r,a,o,c,h=0,l=0,u=0){let f=this.m.clone().multiply(new Ke().compose(new L(i,s,r),new Zt().setFromEuler(new Bt(h,l,u,"YXZ")),new L(a,o,c))),d=new Be().getNormalMatrix(f),m=new L,_=e.attributes.position,g=e.attributes.normal,[p,E,S]=Xg(t);for(let x=0;x<_.count;x++)m.fromBufferAttribute(_,x).applyMatrix4(f),this.p.push(m.x,m.y,m.z),m.fromBufferAttribute(g,x).applyMatrix3(d).normalize(),this.n.push(m.x,m.y,m.z),this.c.push(p,E,S);return this}box(e,t,i,s,r=0,a=0,o=0,c=0,h=0,l=0){return this.add(Ir("b",()=>new In(1,1,1)),e,r,a+i/2,o,t,i,s,c,h,l)}cyl(e,t,i,s,r=0,a=0,o=0,c=8,h=0,l=0,u=0){let f=Math.max(t,i)||1,d=Math.round(i/f*20)/20,m=Math.round(t/f*20)/20;return this.add(Ir(`c${c}|${m}|${d}`,()=>new ms(d,m,1,c)),e,r,a+s/2,o,f,s,f,h,l,u)}ball(e,t,i,s,r=0,a=0,o=0,c=1,h=0,l=0,u=0){return this.add(Ir("s"+c,()=>c===-1?new gs(1,0):c===0?new dr(1,0):new gs(1,c)),e,r,a,o,t,i??t,s??t,h,l,u)}ring(e,t,i,s=0,r=0,a=0,o=Math.PI/2,c=0,h=14){return this.add(Ir(`t${h}|${(i/t).toFixed(2)}`,()=>new pr(1,i/t,5,h)),e,s,r,a,t,t,t,o,c)}limb(e,t,i,s,r=s,a=6){let o=new L(...t),c=new L(...i),h=c.clone().sub(o),l=h.length()||.01,u=Math.max(s,r),f=Math.round(r/u*10)/10,d=Math.round(s/u*10)/10,m=Ir(`c${a}|${d}|${f}`,()=>new ms(f,d,1,a)),_=new Zt().setFromUnitVectors(new L(0,1,0),h.normalize()),g=new Bt().setFromQuaternion(_,"YXZ"),p=o.add(c).multiplyScalar(.5);return this.add(m,e,p.x,p.y,p.z,u,l,u,g.x,g.y,g.z)}geo(){let e=new Rt;return e.setAttribute("position",new ut(this.p,3)),e.setAttribute("normal",new ut(this.n,3)),e.setAttribute("color",new ut(this.c,3)),e}},hi=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},zu=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0};var ko=["#c99a72","#a97850","#8a5c3c","#d8b08c","#6e4a32"],Pr=["#6b4a2e","#4a5560","#7a3b2e","#50603a","#8a7a58","#3f3a4c","#94602e","#2f5560"],ot=(n,e)=>e.test(n);function pn(n,e,t,i,s,r="#2a2320",a="#3a2a1c"){let o=(...c)=>n.ball(...c);switch(n.push(0,t,0,0,i),e){case"ibis":o(s,.3,.36,.36,0,.35,.05),n.limb(r,[0,.35,.3],[0,.2,.8],.1,.07),n.limb(r,[0,.2,.8],[0,-.12,1.05],.07,.03),n.box(a,.75,.75,.3,0,-.15,-.2);break;case"baboon":o(s,.48,.5,.45,0,.35,0),n.box(Se(s,"#aa5544",.35),.36,.34,.55,0,.06,.45),o(a,.62,.55,.4,0,.35,-.2);break;case"jackal":case"set":case"wolf":o(s,.36,.4,.42,0,.35,0),n.limb(s,[0,.3,.3],[0,.16,.95],.2,.1);for(let c of[-.2,.2])n.cyl(s,.13,e==="set"?.1:.01,.55,c,.6,-.05,4);break;case"lion":o(a,.62,.65,.42,0,.35,-.1),o(s,.42,.45,.42,0,.35,.15),n.box(s,.34,.28,.3,0,.08,.5);break;case"frog":o(s,.55,.36,.55,0,.3,.08);for(let c of[-.3,.3])o(s,.18,.18,.18,c,.62,.15),o("#d8c840",.1,.1,.1,c,.65,.28);n.box(r,.8,.05,.2,0,.15,.5);break;case"snake":o(s,.42,.26,.55,0,.35,.2),o(s,.75,.6,.16,0,.1,-.1);for(let c of[-.2,.2])o("#d8c840",.06,.06,.06,c,.45,.58);break;case"falcon":case"eagle":o(s,.4,.42,.4,0,.35,0),n.limb("#d0a040",[0,.32,.32],[0,.1,.68],.15,.03);break;case"goat":case"horned":o(s,.36,.42,.4,0,.35,0),n.limb(s,[0,.3,.2],[0,.05,.65],.24,.15);for(let c of[-1,1])n.limb("#d5c9a8",[c*.2,.65,0],[c*.5,1.05,-.2],.11,.07),n.limb("#d5c9a8",[c*.5,1.05,-.2],[c*.55,1.35,.05],.07,.02);e==="goat"&&n.cyl(a,.02,.12,.35,0,-.4,.5,4);break;case"horse":o(s,.3,.4,.4,0,.4,0),n.limb(s,[0,.45,.1],[0,.05,.85],.25,.17),n.box(a,.1,.7,.3,0,.1,-.3);break;case"croc":case"dragon":case"lizard":if(o(s,.4,.34,.45,0,.35,0),n.box(s,.4,.2,1,0,.2,.7),n.box(Se(s,"#fff",.3),.34,.12,.85,0,.08,.62),e==="dragon")for(let c of[-.22,.22])n.limb("#d5c9a8",[c,.6,-.1],[c*1.6,1.05,-.45],.1,.02);break;case"rat":o(s,.32,.34,.4,0,.3,0),n.limb(s,[0,.25,.25],[0,.12,.75],.2,.06);for(let c of[-.25,.25])o(Se(s,"#d99",.4),.16,.2,.05,c,.6,-.05);break;case"fish":o(s,.4,.5,.55,0,.35,0),n.box(s,.06,.6,.5,0,.5,-.2);for(let c of[-.36,.36])o("#e8e4d0",.12,.14,.14,c,.45,.2);n.box(r,.4,.06,.2,0,.12,.45);break;case"skull":o(s,.36,.42,.42,0,.38,0),n.box(s,.34,.24,.3,0,-.02,.16);for(let c of[-.15,.15])o(r,.1,.11,.08,c,.38,.37);break;case"troll":o(s,.42,.5,.45,0,.35,0),n.limb(s,[0,.35,.35],[0,.1,.85],.13,.07),n.box(a,.6,.3,.5,0,.65,-.1);for(let c of[-.4,.4])n.cyl(s,.13,.02,.5,c,.25,-.05,4,0,0,-c*2.2);break;case"goblin":o(s,.42,.42,.42,0,.32,0),n.limb(s,[0,.3,.35],[0,.2,.65],.1,.04);for(let c of[-1,1])n.limb(s,[c*.35,.35,0],[c*.85,.6,-.1],.15,.02,4);for(let c of[-.17,.17])o("#ffcf4a",.07,.07,.06,c,.4,.37);break;default:o(s,.36,.45,.4,0,.38,0),n.box(Se(s,"#000",.12),.1,.16,.14,0,.28,.36),e!=="bald"&&o(a,.4,.34,.4,0,.58,-.08),e==="woman"&&n.box(a,.7,.85,.25,0,-.25,-.24),e==="king"&&(n.cyl("#d8b040",.4,.48,.35,0,.7,0,8),n.box(a,.3,.4,.15,0,-.18,.32)),e==="soldier"&&(o("#a8813c",.46,.42,.46,0,.55,-.02),n.box("#8c2f26",.1,.35,.8,0,.85,-.05)),e==="priest"&&n.cyl("#e4dcc4",.34,.2,.7,0,.65,-.05,6)}n.pop()}function Rs(n,e){let{skin:t=ko[0],cloth:i=Pr[0],kind:s="man",bulk:r=1,robe:a=!1,hold:o=null,h:c=5.8,hair:h,pose:l=0,tail:u,legs:f=Se(i,"#000",.35),armour:d,wings:m,bone:_}=e,g=c/5.8;n.push(0,0,0,0,g);let p=r,E=.78*p;if(a)n.cyl(i,.85*p,.48*p,3.1,0,0,0,8);else for(let C of[-1,1])n.limb(f,[C*.3*p,2.75,0],[C*.36*p,1.4,.06],.27*p,.2*p),n.limb(_?t:Se(t,f,.3),[C*.36*p,1.4,.06],[C*.38*p,.15,-.03],.19*p,.13*p),n.box(Se(f,"#000",.2),.32*p,.22,.72,C*.38*p,0,.14);if(_){n.limb(t,[0,2.7,0],[0,4.7,0],.1,.1);for(let C=0;C<4;C++)n.ring(t,.42-C*.03,.06,0,3.6+C*.28,.05);n.box(t,.8,.22,.4,0,2.6,0)}else n.cyl(d||i,.5*p,.66*p,1.95,0,2.7,0,7),n.ball(d||i,.72*p,.32,.42*p,0,4.55,0),a||n.cyl(Se(i,"#000",.25),.62*p,.5*p,.9,0,2.1,0,7),n.ring("#5b3f22",.53*p,.09,0,2.95,0);let S=(C,M)=>{let v=[C*(E+.12),3.55,M?.25:-.02],I=M?[C*(E+.05),3.35,.95]:[C*(E+.1),2.55,.22];return n.limb(a||d?i:t,[C*E,4.5,0],v,.19*p,.16*p),n.limb(t,v,I,.15*p,.11*p),n.ball(t,.15*p,.15*p,.15*p,...I),I},x=S(1,!!o||l),T=S(-1,o==="shield"||o==="book"||l>1),w="#6a4a2a",R="#9aa0a4";if((o==="spear"||o==="staff")&&(n.cyl(w,.06,.06,7,x[0],.1,x[2],5),o==="spear"?n.cyl(R,.14,.01,.8,x[0],7,x[2],4):n.ball("#c9a040",.22,.3,.22,x[0],7.1,x[2],0)),(o==="sword"||o==="shield")&&(n.box(R,.12,2.5,.05,x[0],x[1]+.1,x[2]),n.box("#8a6a30",.5,.1,.14,x[0],x[1]+.05,x[2])),o==="shield"&&n.cyl("#7a4b2a",1,1,.14,T[0],T[1]-.05,T[2]+.15,10,Math.PI/2),o==="club"&&n.limb(w,x,[x[0]+.25,x[1]+1.9,x[2]+.2],.1,.3),o==="axe"&&(n.cyl(w,.07,.07,3.4,x[0],x[1]-1,x[2],5),n.box(R,.1,.8,.9,x[0],x[1]+1.5,x[2]+.3)),o==="book"&&n.box("#7a3b2e",.9,.1,.7,0,3.35,1,.3),u&&n.limb(t,[0,2.6,-.4],[0,.5,-1.8],.28*p,.05),m)for(let C of[-1,1])n.limb(Se(t,"#000",.3),[C*.3,4.4,-.4],[C*2.6,5.9,-1],.12,.05),n.box(Se(t,"#000",.45),2.2,2.4,.06,C*1.5,3.1,-.7,0,C*-.35,C*.3);pn(n,s,4.85,r>1.35?1.15:.95,t,void 0,h),n.pop()}function ku(n,{c:e,L:t=3,H:i=2.4,r:s=.6,kind:r="wolf",tail:a=1.4,legw:o=.16,hair:c,belly:h}){let l=i-s*.4;n.ball(e,s,s*.95,t/2,0,l,0),n.ball(h||e,s*1.08,s*1.05,t*.26,0,l+.05,t*.24);for(let u of[-1,1])for(let f of[-1,1])n.limb(e,[u*s*.6,l-.1,f*t*.33],[u*s*.68,i*.42,f*t*.33-.1],o*1.4,o),n.limb(e,[u*s*.68,i*.42,f*t*.33-.1],[u*s*.68,.05,f*t*.33+.08],o,o*.8);n.limb(e,[0,l+.1,t*.42],[0,l+s*.9,t*.62],s*.55,s*.4),n.push(0,0,t*.62),pn(n,r,l+s*.7,s*1.35,e,void 0,c),n.pop(),a&&n.limb(e,[0,l+.1,-t*.45],[0,l-.5,-t*.45-a],.16*s*2,.04)}var zo=(n,e,t)=>{n.push(0,0,e),t(),n.pop()};function Hu(n,e,t){let i=new Zn,s=hi(t+zu(e||n)),r=f=>f[Math.floor(s()*f.length)],a=(e||"").toLowerCase(),o="#8f8a80",c=f=>{for(let[d,m]of[["black","#25242a"],["white","#e4e0d4"],["albino","#e9e2d8"],["red","#a03a2a"],["green","#4f7a3a"],["blue","#3f5f94"],["brown","#6a4a30"],["grey","#86868a"],["gray","#86868a"],["yellow","#c8a83a"],["gold","#c89a3a"],["violet","#6a4a8a"],["bronze","#8a6a34"],["iron","#5a5c60"],["stone","#8f8a80"],["crystal","#a8c8d8"],["fire","#c8521e"],["clay","#9a6a4a"],["obsidian","#1d1b22"]])if(a.includes(d))return m;return f},h=/petrif|statue/.test(a),l=ot(a,/priest|cleric|acolyte|cultist|monk|wizard|mage|magic|sorcer|scholar|sage|oracle|alchem|shaman|necro|warlock|druid/)?"robe":ot(a,/guard|soldier|warrior|fighter|legion|captain|leader|chief|knight|merc|thegn|marine|hoplite/)?"war":ot(a,/slave|prisoner|captive|child|servant|worker/)?"poor":"any",u=f=>Rs(i,{skin:h?o:f.skin,...f,...h?{skin:o,cloth:o,armour:o,hair:o,legs:o}:{}});switch(n){case"troll":u({skin:c("#5f7a58"),cloth:"#5a4632",kind:"troll",bulk:1.55,h:ot(a,/child|young|whelp/)?5:8.4,hair:"#2c3a2c",hold:l==="robe"?"staff":r(["club",null,"axe"]),robe:l==="robe"});break;case"goblin":u({skin:c("#8a8a4a"),cloth:r(Pr),kind:"goblin",h:ot(a,/bugbear|hobgoblin|ogre/)?6.4:3.9,bulk:1.05,hold:r(["spear","sword","club",null])});break;case"frogman":u({skin:c("#5f7c48"),cloth:r(["#4a4030","#64503a","#3a5048"]),kind:"frog",h:5,bulk:1.2,hold:l==="robe"?"staff":r(["spear","club",null]),robe:l==="robe"});break;case"zombie":u({skin:c("#7f8466"),cloth:r(["#4c443a","#5a5348","#3f4440"]),kind:"man",hair:"#2a2620",pose:2});break;case"skeleton":u({skin:c("#d9d0b8"),cloth:"#5a4a3a",bone:!0,kind:"skull",hold:r(["sword","spear",null,"shield"])});break;case"golem":{let f=c("#8a8478");Rs(i,{skin:f,cloth:f,legs:f,armour:Se(f,"#000",.12),kind:"bald",bulk:1.5,h:8});break}case"robot":{let f=c("#9a8a5c");i.cyl(f,.9,1.1,2.6,0,1.6,0,8),i.ball(f,1.05,.8,1.05,0,4.4,0),i.ball("#7fe0ff",.28,.28,.2,0,4.5,.95);for(let d of[-1,1])i.limb("#5e5a50",[d*.5,1.8,0],[d*.8,0,.2],.22,.3),i.limb("#5e5a50",[d*1.1,3.7,0],[d*1.6,2.2,.7],.2,.16);break}case"ghost":{let f="#b9d4dc";i.cyl(f,.15,.6,3,0,1,0,8),i.ball(f,.75,.4,.45,0,4.2,0);for(let d of[-1,1])i.limb(f,[d*.7,4.2,0],[d*.8,3.2,1],.17,.08);pn(i,"skull",4.6,.95,f);break}case"goatman":u({skin:c("#8a6a4a"),cloth:"#5a4632",kind:"goat",h:6.4,bulk:1.25,hold:r(["spear","axe","club"])});break;case"lizardman":u({skin:c("#4f7a5a"),cloth:"#6a5a3a",kind:"croc",h:6.4,bulk:1.15,tail:!0,hold:r(["spear","club"])});break;case"fishman":u({skin:c("#5a8088"),cloth:"#4a5a4a",kind:"fish",bulk:1.1,hold:r(["spear",null])});break;case"baboon":if(ot(a,/thoth|priest|scribe/))u({skin:"#7a6a50",cloth:"#d8ccb0",kind:"baboon",h:5,robe:!0,hair:"#8a7a5a"});else{let f=c("#7a6a4a");ku(i,{c:f,L:2.6,H:2.2,r:.62,kind:"baboon",tail:1,hair:Se(f,"#fff",.15)})}break;case"halfling":u({skin:r(ko),cloth:r(Pr),h:3.5,hair:"#5a3a20",hold:l==="war"?"sword":null});break;case"dwarf":u({skin:r(ko),cloth:r(Pr),h:4.3,bulk:1.35,hair:"#7a4a24",armour:l==="war"?"#7a7e84":void 0,hold:"axe"});break;case"demon":u({skin:c("#8a3428"),cloth:"#2a1e1c",kind:"horned",h:7.2,bulk:1.35,wings:s()>.35,tail:!0,hold:r(["sword",null])});break;case"wolf":ku(i,{c:c(ot(a,/bear/)?"#4a3626":ot(a,/cat|lion|leopard|panther|tiger/)?"#b08a4a":ot(a,/boar|pig/)?"#5a463a":"#6a6258"),L:ot(a,/bear/)?4.6:3.4,H:ot(a,/bear/)?3.6:2.7,r:ot(a,/bear/)?1.05:.62,kind:ot(a,/lion/)?"lion":"wolf",legw:ot(a,/bear/)?.3:.17});break;case"lizard":{let f=c("#6a7a4a");i.ball(f,.75,.55,1.9,0,.85,0),i.limb(f,[0,.8,-1.5],[0,.25,-4],.5,.05);for(let d of[-1,1])for(let m of[-1,1])i.limb(f,[d*.55,.8,m],[d*1.25,.7,m+.1],.2,.16),i.limb(f,[d*1.25,.7,m+.1],[d*1.35,.02,m+.3],.16,.1);zo(i,1.9,()=>pn(i,"croc",.65,1.2,f));for(let d=-3;d<4;d++)i.cyl(Se(f,"#000",.3),.12,.01,.4,0,1.3-Math.abs(d)*.05,d*.42,4);break}case"rat":{let f=c("#5a4e44");i.ball(f,.42,.4,.85,0,.5,0),zo(i,.75,()=>pn(i,"rat",.35,.75,f)),i.limb("#b08a80",[0,.4,-.75],[.3,.1,-2.1],.07,.02);for(let d of[-.28,.28])for(let m of[-.45,.4])i.limb(f,[d,.35,m],[d*1.2,0,m+.08],.1,.06);break}case"bat":{let f=c(ot(a,/stirge|bloodsucker/)?"#7a3a30":"#3a302c");i.ball(f,.32,.4,.55,0,0,0),zo(i,.4,()=>pn(i,ot(a,/stirge|bloodsucker/)?"ibis":"rat",-.1,.6,f));for(let d of[-1,1])i.box(Se(f,"#a66",.25),1.3,.05,.9,d*.9,.1,0,0,0,d*.35),i.box(Se(f,"#a66",.15),1,.05,.6,d*1.9,.35,-.1,0,d*.3,-d*.1);break}case"spider":{let f=c("#352c2a");i.ball(f,.85,.75,1.05,0,1.25,-.9),i.ball(f,.5,.42,.6,0,1.1,.35);for(let d of[-1,1])for(let m=0;m<4;m++){let _=.55-m*.32,g=1.7-m*1.15;i.limb(f,[d*.4,1.1,_],[d*1.5,2.1,_+(g-_)*.5],.1,.08,5),i.limb(f,[d*1.5,2.1,_+(g-_)*.5],[d*2.4,0,g],.08,.03,5)}for(let d of[-.18,.18,-.07,.07])i.ball("#d03a2a",.07,.07,.06,d,1.25+Math.abs(d)*.3,.88);break}case"insect":{let f=c("#4a3a24");i.ball(f,.65,.5,.95,0,.85,-.9),i.ball(f,.42,.4,.5,0,.85,.15),i.ball(Se(f,"#000",.25),.4,.34,.4,0,.85,.85);for(let d of[-1,1]){for(let m=0;m<3;m++){let _=.5-m*.4;i.limb(f,[d*.3,.85,_],[d*1,1.2,_*1.5],.07,.06,4),i.limb(f,[d,1.2,_*1.5],[d*1.4,0,_*2],.06,.03,4)}i.limb(f,[d*.15,1,1.1],[d*.35,1.3,1.9],.05,.02,4),i.limb("#c8b890",[d*.2,.75,1.15],[d*.08,.65,1.55],.08,.02,4)}if(ot(a,/bee|wasp|fly/))for(let d of[-.7,.7])i.box("#c8d0d0",1,.03,.5,d,1.4,-.3,0,d*.5);break}case"centipede":{let f=c("#7a4a28");for(let d=0;d<9;d++){let m=2-d*.55,_=Math.sin(d*.8)*.4;i.ball(d%2?f:Se(f,"#000",.25),.34,.28,.36,_,.42,m);for(let g of[-1,1])i.limb(f,[_+g*.25,.4,m],[_+g*.85,0,m+.1],.06,.03,4)}for(let d of[-1,1])i.limb("#c8b890",[d*.15,.45,2.3],[d*.3,.7,3],.05,.02,4);break}case"snake":{let f=c("#6a6a34"),d=[0,.3,0];for(let m=0;m<15;m++){let _=m*.62,g=1.5-m*.055,p=[Math.cos(_)*g,.3+m*.03,Math.sin(_)*g];m&&i.limb(m%2?f:Se(f,"#000",.2),d,p,.28,.28),d=p}i.limb(f,d,[0,1.6,.3],.27,.25),i.limb(f,[0,1.6,.3],[0,2.6,.1],.25,.2),zo(i,.1,()=>pn(i,"snake",2.4,.85,f));break}case"squid":{let f=c("#7a4a52");i.ball(f,1.1,1,1.6,0,1.5,-1),i.ball("#e0d8b0",.25,.25,.25,.8,1.6,.1),i.ball("#e0d8b0",.25,.25,.25,-.8,1.6,.1);for(let d=0;d<8;d++){let m=(d-3.5)*.32,_=[Math.sin(m)*2.2,.5+d%2*1.1,.7+Math.cos(m)*1.6],g=[Math.sin(m)*3.6,d%3*1.1,.8+Math.cos(m)*3.2];i.limb(f,[Math.sin(m)*.7,1.2,.1],_,.28,.18),i.limb(f,_,g,.18,.04)}break}case"fish":{let f=c("#7f98a0");i.ball(f,.3,.55,1.1,0,0,0),i.box(f,.05,.9,.55,0,-.45,-1.25),i.box(f,.05,.5,.6,0,.35,-.1);for(let d of[-.27,.27])i.ball("#e8e4d0",.08,.09,.09,d,.12,.65);break}case"jelly":{let f=c(ot(a,/ochre/)?"#b08a2a":ot(a,/black|pudding/)?"#1e1c20":ot(a,/ooze/)?"#6a6e70":"#7aa070");ot(a,/cube/)?i.box("#9ac0b0",4.6,4.6,4.6,0,0,0):(i.ball(f,1.9,.75,1.7,0,.35,0),i.ball(Se(f,"#fff",.12),1.1,.6,1,.4,.75,.2),i.ball(f,.7,.35,.7,-1.5,.15,1),i.ball(f,.5,.3,.6,1.6,.12,-1.1));break}case"plant":{let f=c("#5a7a3a");if(ot(a,/fung|mushroom|shriek|mold|myc/))i.cyl("#c8bca0",.5,.35,2.6,0,0,0,8),i.ball(c("#8a4a6a"),1.5,.7,1.5,0,2.8,0);else for(let d=0;d<9;d++){let m=d*.7,_=1+d%3*.5;i.limb(f,[0,.1,0],[Math.cos(m)*_,1.5+d%4*.7,Math.sin(m)*_],.16,.05,5),i.ball(Se(f,"#fff",.1),.5,.1,.28,Math.cos(m)*_,1.5+d%4*.7,Math.sin(m)*_,0,0,-m)}break}case"eye":{let f=c("#8a5a4a");i.ball(f,1.7,1.6,1.6,0,0,0,2),i.ball("#e8e0cc",.75,.75,.4,0,.25,1.35,2),i.ball("#2a5a3a",.35,.35,.2,0,.25,1.68),i.box("#2a1410",1.5,.3,.3,0,-1,1.2);for(let d=0;d<8;d++){let m=d*.78,_=Math.cos(m)*1.1,g=Math.sin(m)*.8;i.limb(f,[_*.7,1.2,g*.7],[_*1.3,2.4,g*1.3],.12,.08),i.ball("#e8e0cc",.2,.2,.2,_*1.3,2.5,g*1.3)}break}default:{let f=ot(a,/woman|witch|priestess|queen|lady|girl|harpy/)?"woman":ot(a,/king|lord|prince|emperor/)?"king":s()<.4?"woman":"man",d=l==="war"||ot(a,/bandit|brigand|thief|assassin/);u({skin:r(ko),cloth:l==="poor"?"#8a7a60":c(r(Pr)),kind:f,robe:l==="robe",hair:r(["#2a1c12","#5a3a1e","#8a6a3a","#777","#1a1614"]),armour:d&&s()<.6?"#8a8e92":void 0,h:ot(a,/giant|ogre/)?9.5:ot(a,/child/)?3.6:5.3+s()*.8,bulk:ot(a,/giant|ogre/)?1.4:1,hold:l==="robe"?r(["staff","book",null]):d?r(["spear","sword","shield"]):null})}}return i.geo()}var Vu={wood:"#7a5634",oak:"#6e4a2a",ebony:"#2c2422",stone:"#8f8a7f",marble:"#d9d4c8",granite:"#77767a",basalt:"#3c3c42",obsidian:"#1f1d26",limestone:"#c2b596",sandstone:"#b99a68",alabaster:"#e8dfce",porphyry:"#6a3440",slate:"#545a62",onyx:"#26232a",jade:"#5a9a78",bronze:"#8f6a34",brass:"#b08a3c",copper:"#a5623a",iron:"#55575c",steel:"#8a9098",gold:"#d2a53a",silver:"#b8bcc2",lead:"#60646c",bone:"#d9d0b8",ivory:"#e6dcc0",crystal:"#a9cfe0",glass:"#a9c8c8",clay:"#a5673f",leather:"#6a4426",cloth:"#7a3b36",metal:"#7a7c80",ceramic:"#b07a52",wicker:"#a5834e"},Gu={red:"#9a3226",crimson:"#8a1e26",scarlet:"#a82a22",green:"#48703a",blue:"#365a90",azure:"#4a86b8",purple:"#5c3a78",violet:"#5c3a78",yellow:"#c8a63e",golden:"#c89a34",gold:"#c89a34",gilded:"#c89a34",black:"#24222a",white:"#e4ded0",grey:"#85858a",gray:"#85858a",brown:"#6a4a2e",orange:"#b8682a",pink:"#c08a8a",silver:"#b8bcc2",bronze:"#8f6a34",ochre:"#b8863a"},ft=(n,e)=>Vu[n.mt]||Gu[n.co]||Vu[e]||e,Ft=(n,e)=>Gu[n.co]||e,Wu=n=>[n.t,n.mt||"",n.co||"",n.v||"",n.br?1:0,n.on?1:0,Math.round((n.h||0)*2)/2,Math.round((n.L||0)*2)/2,Math.round((n.W||0)*2)/2,n.st||"",Math.abs(Math.round(n.x*7+n.z*13))%3].join("|");function Xu(n){let e=new Zn,t=hi(Math.abs(Math.round(n.x*7+n.z*13))%3+11),i=Math.round((n.h||0)*2)/2,s=Math.round((n.L||0)*2)/2,r=Math.round((n.W||0)*2)/2,a="#8f8a7f",o=ft(n,"wood"),c=Se(o,"#000",.3),h=(l,u)=>l+t()*(u-l);switch(n.t){case"column":{let l=ft(n,{fused:"#c9ccd2",dark:"#6c6a72",pebbled:"#5f6858",carved:"#a58a66",cave:"#756c62"}[n.st]||"limestone"),u=i||10;if(n.br){e.box(Se(l,"#000",.1),2.3,.5,2.3),e.cyl(l,.95,.9,u*.8,0,.5,0,12),e.cyl(Se(l,"#fff",.08),.86,.5,u*.2+.2,.12,u*.78,0,7,.14);break}if(n.st==="cave"){e.cyl(l,1.25,.7,u*.5,0,0,0,7),e.cyl(l,.7,1.3,u*.5,0,u*.5,0,7);break}e.cyl(l,.82,.74,u-1.6,0,.8,0,14),e.box(Se(l,"#000",.1),2,.45,2,0,0,0),e.cyl(l,1,.86,.4,0,.45,0,14),e.cyl(Se(l,"#fff",.08),.74,1.05,.8,0,u-1.25,0,14),e.box(Se(l,"#000",.1),2.2,.45,2.2,0,u-.45,0);break}case"tree":{let l=n.v||"oak",u={birch:"#c9c4b4",dead:"#6e6558",pine:"#5b4433"}[l]||"#5d4a36",f=l==="pine"?30:l==="birch"?22:24;if(l==="pine"){e.cyl(u,.9,.3,f*.8,0,-.6,0,6);for(let _=0;_<4;_++)e.cyl(Se("#34502f","#4a6a3a",t()),6.6-_*1.4,.3,9,h(-.3,.3),5+_*5.6,h(-.3,.3),7,0,h(0,3));break}e.limb(u,[0,-.8,0],[h(-.6,.6),f*.46,h(-.6,.6)],l==="birch"?.6:1.25,l==="birch"?.4:.7,7);let d=l==="dead"?6:5,m={oak:["#4f6b32","#5e7a3a","#44602c"],maple:["#6e7f36","#7f8a3c","#5e7332"],birch:["#7d9450","#8aa058","#6e8646"]}[l];for(let _=0;_<d;_++){let g=_*6.283/d+h(-.4,.4),p=h(3.5,6.5),E=f*h(.5,.8);e.limb(u,[0,f*h(.3,.44),0],[Math.cos(g)*p,E,Math.sin(g)*p],.38,l==="dead"?.06:.16,4),m?e.ball(m[_%3],h(4,5.6),h(3,4.2),h(4,5.6),Math.cos(g)*p,E+1.4,Math.sin(g)*p,-1,h(0,1),h(0,3)):e.limb(u,[Math.cos(g)*p*.7,E*.84,Math.sin(g)*p*.7],[Math.cos(g+.7)*p,E+3,Math.sin(g+.7)*p],.12,.04,3)}m&&e.ball(m[1],5.4,4.6,5.4,0,f*.86,0,-1,.3,1);break}case"shrub":for(let l=0;l<4;l++)e.ball(["#5a7036","#6c7f40","#4c6230","#7a8448"][(l+Math.floor(t()*4))%4],h(.8,1.7),h(.7,1.5),h(.8,1.7),h(-1.3,1.3),h(.4,1),h(-1.3,1.3),-1,h(0,1),h(0,3));break;case"reeds":for(let l=0;l<12;l++){let u=h(-1.5,1.5),f=h(-1.5,1.5),d=h(2.4,5);e.limb(["#7c8a48","#94955a","#66763c"][l%3],[u,-.8,f],[u+h(-.5,.5),d,f+h(-.5,.5)],.07,.03,3),l%4===0&&e.cyl("#5e4228",.13,.13,.8,u,d-.3,f,5)}break;case"statue":{let l=ft(n,"stone"),u=i||7,f=Math.min(1.6,u*.16),d=n.v||"man";if(e.box(Se(l,"#000",.22),Math.min(3.4,u*.42),f,Math.min(3.4,u*.42)),e.push(0,f,0),n.br)e.push(0,0,0),e.cyl(l,.5,.42,(u-f)*.42,0,0,0,7),e.pop(),e.ball(l,.7,.5,.6,1.4,.2,1.1),e.ball(l,.4,.4,.4,-1.2,.2,1.4);else if(d==="frog"){let m=(u-f)/4;e.ball(l,1.3*m,1.3*m,1.3*m,0,1.3*m,0);for(let _ of[-1,1])e.ball(l,.6*m,.7*m,.9*m,_*1.1*m,.7*m,.4*m),e.limb(l,[_*.8*m,1.4*m,.9*m],[_*.7*m,.1,1.5*m],.22*m,.2*m);pn(e,"frog",2.3*m,1.9*m,l,Se(l,"#000",.5))}else if(d==="baboon"||d==="lion"){let m=(u-f)/4.6;e.ball(l,1*m,1.5*m,.95*m,0,1.45*m,-.1*m);for(let _ of[-1,1])e.ball(l,.5*m,.55*m,1*m,_*.85*m,.55*m,.5*m),e.limb(l,[_*.65*m,2.3*m,.5*m],[_*.75*m,.9*m,1.1*m],.28*m,.22*m);pn(e,d,2.75*m,1.75*m,l,Se(l,"#000",.5),Se(l,"#000",.15))}else if(d==="snake"){let m=(u-f)/5;for(let _=0;_<3;_++)e.ring(l,(1.1-_*.25)*m,.4*m,0,(.4+_*.6)*m,0);e.limb(l,[0,1.6*m,0],[0,3.6*m,.1*m],.42*m,.34*m),pn(e,"snake",3.4*m,1.6*m,l,Se(l,"#000",.5))}else Rs(e,{skin:l,cloth:Se(l,"#000",.08),legs:Se(l,"#000",.08),armour:Se(l,"#000",.08),hair:Se(l,"#000",.18),kind:d,h:u-f,robe:d==="priest"||d==="woman"||d==="king",hold:d==="soldier"?"spear":d==="king"?"staff":null});e.pop();break}case"altar":{let l=ft(n,"stone"),u=s||6,f=r||3;e.box(Se(l,"#000",.15),u,.5,f),e.box(l,u*.82,2.2,f*.78,0,.5,0),e.box(Se(l,"#fff",.06),u,.45,f,0,2.7,0),n.br&&e.box(l,u*.3,.5,f*.5,u*.5,0,f*.7,.2,.4);break}case"sarcophagus":{let l=ft(n,"stone"),u=s||7,f=r||3.2;e.box(Se(l,"#000",.2),u,.4,f),e.box(l,u*.92,2,f*.86,0,.4,0),e.push(n.br?u*.12:0,2.4,n.br?f*.3:0,n.br?.3:0),e.box(Se(l,"#fff",.08),u*.94,.4,f*.88),e.ball(Se(l,"#fff",.08),u*.33,.35,f*.26,0,.4,0),e.ball(Se(l,"#fff",.08),.5,.4,.45,-u*.37,.45,0),e.pop();break}case"throne":{let l=ft(n,"stone");e.box(Se(l,"#000",.2),5,.6,4),e.box(l,3,1.5,2.4,0,.6,-.2),e.box(l,3,5.4,.6,0,.6,-1.5);for(let u of[-1.4,1.4])e.box(Se(l,"#000",.1),.55,1.1,2.4,u,2.1,-.2),e.cyl(l,.4,.05,.9,u,6,-1.5,4);e.box("#8a2e2a",1.9,.2,1.8,0,2.1,0);break}case"dais":{let l=ft(n,a),u=s||10,f=r||s||6;s&&!r?(e.cyl(Se(l,"#000",.1),u/2,u/2,.5,0,0,0,20),e.cyl(l,u*.4,u*.4,.4,0,.5,0,20)):(e.box(Se(l,"#000",.1),u,.5,f),e.box(l,u*.82,.4,f*.8,0,.5,0));break}case"pedestal":{let l=ft(n,"stone");e.box(Se(l,"#000",.15),2,.4,2),e.box(l,1.4,2.4,1.4,0,.4,0),e.box(l,1.9,.35,1.9,0,2.8,0);break}case"obelisk":{let l=ft(n,"granite");e.box(Se(l,"#000",.15),2.8,.6,2.8),e.cyl(l,1.2,.8,7,0,.6,0,4,0,Math.PI/4),e.cyl(Se(l,"#d2a53a",.4),.8,.02,1,0,7.6,0,4,0,Math.PI/4);break}case"fountain":case"basin":case"well":case"pool":{let l=ft(n,"stone"),u=s?s/2:{fountain:4,basin:1.8,well:2.4,pool:4}[n.t],f={fountain:1.8,basin:2.6,well:2.6,pool:.7}[n.t];if(e.ring(l,u,.35,0,f,0,Math.PI/2,0,18),n.t==="basin"?e.cyl(l,u*.4,u,f,0,0,0,12):e.cyl(l,u*1.02,u,f,0,0,0,18),e.cyl(n.t==="well"?"#0a0c10":Ft(n,"#33606a"),u*.93,u*.93,.05,0,f+.03,0,18),n.t==="fountain"&&(e.cyl(l,.7,.45,2.4,0,f,0,8),e.cyl(l,.5,1.5,.5,0,f+2.4,0,12)),n.t==="well"){for(let d of[-1,1])e.box("#5e4228",.3,6.4,.3,d*u,0,0);e.cyl("#5e4228",.18,.18,u*2,0,6.2-u,0,6,0,0,Math.PI/2)}break}case"table":{let l=s||6,u=r||3;e.box(o,l,.25,u,0,2.4,0,n.br?.12:0,0,n.br?.14:0);for(let f of[-1,1])for(let d of[-1,1])(!n.br||f+d<2)&&e.box(c,.3,2.4,.3,f*(l/2-.35),0,d*(u/2-.3));t()>.4&&(e.cyl("#8a8e92",.22,.25,.5,l*.2,2.65,.2,6),e.cyl("#a5673f",.5,.6,.1,-l*.2,2.65,-.3,8));break}case"desk":e.box(o,s||5,.25,r||2.4,0,2.5,0),e.box(c,1.3,2.5,2,-1.6,0,0),e.box(c,.3,2.5,2,2.1,0,0),e.box("#d8ccae",.9,.05,1.2,.4,2.76,.2,0,.2),e.cyl("#222",.12,.1,.25,1.4,2.75,-.4,6);break;case"chair":if(n.br){e.box(o,1.5,.18,1.5,0,.3,0,1.3,.3),e.box(o,1.5,1.8,.18,.6,.1,-.6,-1.4);break}e.box(o,1.5,.18,1.5,0,1.5,0),e.box(o,1.5,2,.16,0,1.6,-.68);for(let l of[-1,1])for(let u of[-1,1])e.box(c,.16,1.5,.16,l*.6,0,u*.6);break;case"bench":e.box(ft(n,"wood"),s||5.6,.3,1.3,0,1.4,0);for(let l of[-2.1,2.1])e.box(c,.35,1.4,1.1,l,0,0);break;case"workbench":e.box(o,s||6.6,.35,r||2.4,0,2.7,0);for(let l of[-2.8,2.8])for(let u of[-.8,.8])e.box(c,.35,2.7,.35,l,0,u);e.box("#8a8e92",.9,.2,.3,1,3.05,.3,0,.6),e.box("#5e4228",.2,.2,1.1,1.4,3.05,0,0,.6),e.cyl("#a9c8c8",.3,.12,.8,-1.5,3.05,-.3,7),e.box("#55575c",.8,.7,.7,-2.4,3.05,.2);break;case"bookcase":case"shelf":{let l=n.t==="shelf"?4:4.8;e.box(c,l,7,.2,0,0,-.5);for(let u of[-1,1])e.box(o,.22,7,1.1,u*l/2,0,0);for(let u=0;u<5;u++){let f=u*1.68+.1;if(e.box(o,l,.15,1.1,0,f,0),u<4)for(let d=-l/2+.3;d<l/2-.4;){let m=h(.16,.34);t()>(n.br?.6:.2)&&(n.t==="shelf"?e.cyl(["#a5673f","#a9c8c8","#8a8e92"][Math.floor(t()*3)],.2,.16,h(.5,1),d+.15,f+.15,0,6):e.box(["#6a2a22","#2a4a3a","#7a5a2a","#2f3f5a","#4a3040","#8a7a58"][Math.floor(t()*6)],m*.9,h(.9,1.3),.75,d+m/2,f+.15,0)),d+=n.t==="shelf"?.6:m}}break}case"cabinet":e.box(o,3.6,6,1.5),e.box(c,.08,5.4,.05,0,.3,.78);for(let l of[-.3,.3])e.ball("#b08a3c",.09,.09,.09,l,3,.82);e.box(c,3.9,.3,1.7,0,6,0);break;case"chest":e.box(o,s||3,1.3,r||1.7),e.push(0,1.3,n.br?-.8:0,0,1,n.br?-1.1:0),e.cyl(o,(r||1.7)/2,(r||1.7)/2,s||3,0,-(s||3)/2,0,10,0,0,Math.PI/2),e.pop();for(let l of[-1,0,1])e.box("#55575c",.16,1.34,(r||1.7)+.06,l*(s||3)*.36,0,0);e.box("#b08a3c",.4,.45,.12,0,.95,(r||1.7)/2+.03);break;case"bed":case"bunk":{let l=n.t==="bunk"?2:1,u=s||6.6,f=Math.min(r||3.3,5),d=!s;e.push(0,0,0,d?Math.PI/2:0);for(let m=0;m<l;m++){let _=.9+m*3;e.box(o,u,.35,f,0,_,0),e.box(n.br?"#6a6048":"#b8ab8c",u*.96,.4,f*.9,0,_+.35,0),e.box(n.br?"#5a4a3a":Ft(n,"#6a4040"),u*.6,.12,f*.96,u*.17,_+.72,0),e.box("#d8ccae",u*.14,.3,f*.65,-u*.4,_+.7,0)}for(let m of[-1,1])for(let _ of[-1,1])e.box(c,.3,l>1?5.6:m<0?3:1.6,.3,m*u*.49,0,_*f*.47);e.pop();break}case"bedroll":e.box(Ft(n,["#6a4040","#4a5a40","#6a5a3a"][Math.floor(t()*3)]),2.4,.22,5.6),e.cyl("#a08a60",.3,.3,2.2,0,-.8,-2.4,7,0,0,Math.PI/2);break;case"straw":case"nest":for(let l=0;l<16;l++)e.box(["#a5883e","#8a7030","#b89a50"][l%3],.14,.1,h(1.6,3),h(-1.4,1.4),.05+t()*.25,h(-1,1),h(-.15,.15),h(0,3));e.cyl("#93793a",2,1.7,.22,0,0,0,9),n.t==="nest"&&e.ring("#7a6230",1.8,.35,0,.35,0,Math.PI/2,0,10);break;case"barrel":e.cyl(o,.72,.9,1.4,0,0,0,10),e.cyl(o,.9,.72,1.4,0,1.4,0,10);for(let l of[.35,1.3,2.3])e.ring("#4a4c50",l===1.3?.9:.8,.06,0,l,0,Math.PI/2,0,10);n.br&&e.box(o,.3,2,.12,1.1,0,.6,1.4,.5);break;case"crate":{let l=Math.min(s||2.6,5);e.box(o,l,2.3,r||2.3);for(let u of[0,1.05,2])e.box(c,l+.08,.24,(r||2.3)+.08,0,u,0);break}case"sack":e.ball(Ft(n,"#a08a60"),.75,.7,.65,0,.6,0),e.cyl("#a08a60",.16,.32,.35,0,1.15,0,6),e.ball("#94804e",.6,.45,.6,.9,.4,.4);break;case"urn":{let l=ft(n,"clay");e.cyl(l,.4,.8,.9,0,0,0,10),e.cyl(l,.8,.35,1,0,.9,0,10),e.cyl(l,.35,.5,.25,0,1.9,0,10),n.br&&e.box(l,.7,.1,.6,1,0,.5,.2,.5);break}case"cauldron":e.ball(ft(n,"iron"),1.3,1.1,1.3,0,1.4,0),e.ring(ft(n,"iron"),1.15,.15,0,2.15,0),e.cyl(Ft(n,"#3a4a2a"),1.1,1.1,.05,0,2.15,0,12);for(let l=0;l<3;l++)e.limb("#44464a",[Math.cos(l*2.1)*.9,.8,Math.sin(l*2.1)*.9],[Math.cos(l*2.1)*1.3,0,Math.sin(l*2.1)*1.3],.12,.1);break;case"brazier":{let l=ft(n,"bronze");e.cyl(l,.5,1.05,.8,0,2.3,0,10);for(let u=0;u<3;u++)e.limb(l,[Math.cos(u*2.1)*.4,2.4,Math.sin(u*2.1)*.4],[Math.cos(u*2.1)*.95,0,Math.sin(u*2.1)*.95],.1,.09);e.cyl(n.on?"#ff7a26":"#2a2420",.85,.85,.1,0,3.02,0,9);break}case"torch":e.box("#4a4c50",.3,.5,.15,0,5.4,-.35),e.limb("#6a4a2a",[0,5.1,-.25],[0,6.5,.15],.09,.14),e.ball(n.on?"#ff9a3a":"#2a221c",.2,.28,.2,0,6.6,.18);break;case"candle":e.cyl(ft(n,"iron"),.6,.5,.15,0,0,0,8),e.cyl(ft(n,"iron"),.07,.07,3,0,0,0,5),e.cyl(ft(n,"iron"),.3,.55,.12,0,3,0,8);for(let l of[-.3,0,.3])e.cyl("#e8dcb8",.09,.09,l?.4:.6,l,3.1,0,6);break;case"lantern":{let l=Math.max(2,(i||10)-2.8);e.cyl("#4a4c50",.03,.03,2.2,0,l+1,0,4),e.cyl("#4a4c50",.3,.3,.12,0,l,0,6),e.cyl(n.on?"#ffd27a":"#8a9a94",.22,.22,.6,0,l+.12,0,6),e.cyl("#4a4c50",.36,.05,.35,0,l+.72,0,6);break}case"fireplace":{let l=ft(n,"stone");for(let u of[-1,1])e.box(l,1.1,4.4,1.7,u*2.7,0,0);e.box(Se(l,"#fff",.06),7,.9,2,0,4.4,0),e.box("#17130f",4.3,4.4,.2,0,0,-.7);for(let u=0;u<3;u++)e.limb("#4a3424",[-1.2,.3+u*.22,u*.2-.2],[1.2,.35+u*.2,.2-u*.2],.2,.2);n.on&&e.ball("#ff7a26",1,.35,.4,0,.5,0);break}case"campfire":for(let l=0;l<8;l++)e.ball(a,.35,.28,.35,Math.cos(l*.785)*1.4,.15,Math.sin(l*.785)*1.4,0);for(let l=0;l<4;l++)e.limb("#3a2a20",[Math.cos(l*1.57)*1,.1,Math.sin(l*1.57)],[0,.8,0],.14,.12);e.ball(n.on?"#ff6a20":"#2a2624",.7,.2,.7,0,.1,0);break;case"forge":e.box("#7a6a60",4.6,2.8,2.6),e.box("#5e504a",3,5,1.4,0,2.8,-.6),e.box(n.on?"#ff6a20":"#241e1c",2.2,.1,1,0,2.8,.6),e.box("#55575c",1.2,.9,.6,3,1.6,.4),e.cyl("#5e4228",.5,.6,1.6,3,0,.4,8);break;case"anvil":e.cyl("#5e4228",.8,.9,1.6,0,0,0,9),e.box("#4a4c52",.8,.5,.6,0,1.6,0),e.box("#55575e",2,.5,.75,0,2.1,0),e.cyl("#55575e",.3,.03,.9,1.4,1.9,0,6,0,0,-1.57);break;case"rug":e.box(Ft(n,"#7a2e2a"),s||7,.06,(s||7)*.66),e.box(Se(Ft(n,"#7a2e2a"),"#d8b060",.5),(s||7)*.9,.07,(s||7)*.56),e.box(Ft(n,"#7a2e2a"),(s||7)*.84,.08,(s||7)*.5);break;case"tapestry":case"banner":case"drape":{let l=Ft(n,{tapestry:"#6a3038",banner:"#7a2a24",drape:"#5a3048"}[n.t]),u=s||(n.t==="banner"?2.6:6),f=Math.min(i||10,13)-1.4,d=n.t==="drape"?.2:f*.32;e.cyl("#5e4228",.1,.1,u+.6,0,f-u/2-.3,0,5,0,0,Math.PI/2);let m=Math.max(3,Math.round(u/(n.t==="drape"?.8:1.5)));for(let _=0;_<m;_++)e.box(_%2?l:Se(l,"#000",n.t==="drape"?.25:.06),u/m+.02,f-d-(n.br?t()*3:0),.08,(_+.5)*u/m-u/2,d+(n.br?t()*2:0),n.t==="drape"&&_%2?.12:0);if(n.t!=="drape"){let _=Se(l,"#d8b060",.7);e.box(_,u,.25,.12,0,d+.3,0),e.box(_,u,.25,.12,0,f-.5,0),e.cyl(_,u*.22,u*.22,.13,0,(f+d)/2,0,6,Math.PI/2)}break}case"rack":e.box(c,.3,5,.3,-2.2,0,0),e.box(c,.3,5,.3,2.2,0,0),e.box(o,4.8,.3,.4,0,1.4,0),e.box(o,4.8,.3,.4,0,4,0);for(let l=0;l<5;l++)if(t()>.25){let u=-1.7+l*.85;e.limb("#6a4a2a",[u,.1,.4],[u,5.8,0],.06,.06,4),e.cyl("#8a9098",.14,.01,.8,u,5.7,0,4)}break;case"manacles":for(let l of[-.8,.8]){e.box("#44464a",.3,.3,.2,l,5.4,-.1);for(let u=0;u<4;u++)e.ring("#55575c",.15,.04,l,5.2-u*.28,.02,u%2?0:1.57,u%2?0:1.57,6);e.ring("#55575c",.26,.06,l,3.95,.05,0,0,8)}break;case"niche":e.box("#0f0d0c",2.4,3.6,.14,0,2.4,-.12),e.box(a,3,.3,.5,0,2.1,.05),e.box(a,.3,3.6,.3,-1.35,2.4,-.05),e.box(a,.3,3.6,.3,1.35,2.4,-.05),e.box(a,3,.35,.4,0,6,0);break;case"mirror":e.box("#b08a3c",2.8,5,.15,0,2,-.1),e.box("#a9bcc4",2.4,4.6,.18,0,2.2,-.09);break;case"lever":e.box("#55575c",.5,1,.2,0,3.6,-.1),e.limb("#8a8e92",[0,4.1,0],[0,5,.7],.07,.06),e.ball("#8a2a22",.14,.14,.14,0,5,.7);break;case"crank":e.box(ft(n,"iron"),1.4,3,1),e.ring(ft(n,"iron"),1.1,.1,0,2.6,.7,0);for(let l of[0,1.05,2.1])e.box(ft(n,"iron"),2.2,.12,.12,0,2.55,.7,0,0,l);break;case"portcullis":{let l=i||10;for(let u=-2;u<=2;u++)e.cyl("#4a4c50",.1,.1,l-1.2,u*.95,1,0,5),e.cyl("#4a4c50",.02,.1,.6,u*.95,.4,0,5);for(let u=2;u<l;u+=1.8)e.box("#4a4c50",4.6,.16,.16,0,u,0);break}case"cage":for(let l=0;l<16;l++){let u=l%4,f=(Math.floor(l/4)-1.5)*1.1,d=[[f,2.2],[f,-2.2],[2.2,f],[-2.2,f]][u];e.cyl("#4a4c50",.07,.07,5,d[0],0,d[1],5)}e.box("#44464a",4.8,.2,4.8),e.box("#44464a",4.8,.2,4.8,0,5,0);break;case"ladder":{let l=Math.max(8,i||10);for(let u of[-.7,.7])e.box(o,.16,l,.16,u,0,0);for(let u=.8;u<l;u+=1)e.box(o,1.4,.12,.12,0,u,0);break}case"gong":for(let l of[-1.4,1.4])e.box("#5e4228",.25,5.6,.25,l,0,0);e.box("#5e4228",3.4,.25,.25,0,5.5,0),e.cyl(ft(n,"bronze"),1.1,1.1,.16,0,3.6,0,16,Math.PI/2);break;case"tent":e.cyl(Ft(n,"#a08a60"),3.6,.1,6,0,0,0,6);break;case"boat":e.box(o,7,.25,1.8,0,.2,0);for(let l of[-1,1])e.box(o,7.4,1.2,.15,0,.35,l*1.05,l*.25);for(let l of[-1,1])e.box(o,.15,1.4,1.8,l*3.7,.35,0,0,0,-l*.4);for(let l of[-1.6,1.4])e.box(c,.8,.12,2.2,l,1.1,0);break;case"cart":e.box(o,5,.25,2.8,0,1.6,0);for(let l of[-1,1]){e.box(o,5,.9,.15,0,1.8,l*1.35);for(let u of[-1.5,1.5])e.ring("#4e3820",1.1,.14,u,1.1,l*1.6,0,0,12)}e.limb(o,[2.5,1.6,0],[5,.4,0],.1,.1);break;case"machine":case"tank":{let l=ft(n,"brass");if(n.t==="tank")e.cyl("#55575c",1.6,1.6,.6,0,0,0,12),e.cyl(Ft(n,"#7ab0a8"),1.35,1.35,5,0,.6,0,12),e.cyl("#55575c",1.6,1.6,.5,0,5.6,0,12);else{e.box(Se(l,"#000",.35),s?Math.min(s,6):4.4,4,2,0,0,0),e.cyl(l,.7,.7,6,-1.4,0,0,10),e.ring(l,.8,.14,.9,2.7,1.05,0,0,12),e.cyl("#bfe6e6",.4,.4,.12,1,1.3,1,10,1.57);for(let u=0;u<3;u++)e.ball(["#c84a3a","#4ab87a","#d8c04a"][u],.13,.13,.1,-.4+u*.4,3.6,1.02);e.limb(l,[-1.4,5.4,0],[1.6,5,0],.16,.16),e.limb(l,[1.6,5,0],[1.6,4,0],.16,.16)}break}case"orb":e.cyl(ft(n,"brass"),.8,.3,.9,0,0,0,8),e.cyl(ft(n,"brass"),.3,.6,1.6,0,.9,0,8),e.ball(Ft(n,"#9ad0e8"),.85,.85,.85,0,3.2,0,2);break;case"crystal":for(let l=0;l<6;l++){let u=l*1.05,f=h(1,3.2);e.limb(Ft(n,["#a9cfe0","#b8a0d8","#a0d8c0"][Math.floor(t()*2.99)]),[Math.cos(u)*.3,0,Math.sin(u)*.3],[Math.cos(u)*h(.4,1.2),f,Math.sin(u)*h(.4,1.2)],.32,.05,5)}break;case"egg":for(let l=0;l<4;l++)e.ball(Ft(n,"#c8bca0"),.45,.6,.45,Math.cos(l*1.7)*.6,.5,Math.sin(l*1.7)*.6);break;case"mushroom":for(let l=0;l<5;l++){let u=h(-1.2,1.2),f=h(-1.2,1.2),d=h(.4,2.2);e.cyl("#cfc4a8",d*.13,d*.09,d,u,0,f,6),e.cyl(Ft(n,["#8a5a3a","#a08a70","#7a4a5a"][Math.floor(t()*3)]),d*.42,.02,d*.32,u,d*.92,f,8)}break;case"lichen":case"coral":for(let l=0;l<7;l++)n.t==="lichen"?e.ball(Ft(n,["#7a9a5a","#9a9a5a","#5a8a7a"][l%3]),h(.4,1),.07,h(.4,1),h(-2,2),.06,h(-1.4,1.4)):e.limb(Ft(n,["#b86a5a","#c89a6a"][l%2]),[h(-.6,.6),0,h(-.4,.4)],[h(-1.6,1.6),h(1,2.8),h(-1,1)],.16,.07,5);break;case"stalagmite":for(let l=0;l<3;l++)e.cyl("#81776b",h(.4,.9),.05,h(1.2,4.2),h(-1,1),0,h(-1,1),6);break;case"stalactite":{let l=i||10;for(let u=0;u<3;u++){let f=Math.min(h(1,3.6),l-6.5>1?l-6.5:1);e.cyl("#81776b",.05,h(.3,.7),f+1,h(-1,1),l-f-.4,h(-1,1),6)}break}case"plant":for(let l=0;l<8;l++)e.limb(Ft(n,["#4a7034","#5a8040","#3f6038"][l%3]),[0,0,0],[Math.cos(l*.8)*h(.6,1.5),h(.8,2.8),Math.sin(l*.8)*h(.6,1.5)],.1,.03,4);t()>.5&&e.cyl("#a5673f",.5,.7,.9,0,-.1,0,8);break;case"web":{let l=Math.min(i||10,12);for(let u=0;u<9;u++)e.limb("#c8c8c4",[h(-2.4,2.4),l-h(.2,1),h(-.5,.5)],[h(-2.4,2.4),l-h(3,7),h(-.6,1.4)],.025,.025,3);break}case"rubble":for(let l=0;l<8;l++){let u=h(.2,.8);e.ball(Se("#8a8376","#5e564c",t()),u,u*.75,u,h(-1.7,1.7),u*.4,h(-1.7,1.7),-1,0,h(0,3))}break;case"bones":for(let l=0;l<9;l++){let u=h(0,3.1),f=h(-1.1,1.1),d=h(-1.1,1.1),m=h(.3,.7);e.limb("#cfc5aa",[f-Math.cos(u)*m,.08,d-Math.sin(u)*m],[f+Math.cos(u)*m,.1,d+Math.sin(u)*m],.06,.06,4)}pn(e,"skull",.05,.8,"#cfc5aa");break;case"corpse":e.push(0,.45,-2.7,0,1,Math.PI/2*.98),Rs(e,{skin:"#8a8472",cloth:["#4a4038","#5a3a30","#3a4048"][Math.floor(t()*3)],kind:"man",h:5.5}),e.pop();break;case"skeleton":e.push(0,.3,-2.7,0,1,Math.PI/2),Rs(e,{skin:"#d9d0b8",cloth:"#5a4a3a",bone:!0,kind:"skull",h:5.5}),e.pop();break;case"trash":for(let l=0;l<9;l++)e.box(["#6a5a44","#8a7a5a","#4a4038","#7a4a38","#8f8a7f"][l%5],h(.2,.9),h(.04,.2),h(.2,.8),h(-1.4,1.4),0,h(-1.4,1.4),0,h(0,3));break;case"coins":for(let l=0;l<26;l++)e.cyl(t()>.3?"#d8ac3e":"#b8bcc2",.13,.13,.05,h(-1,1)*h(.3,1),.02+t()*.16,h(-1,1)*h(.3,1),6,h(-.4,.4));break;case"spike":for(let l=0;l<3;l++)e.limb("#5a5c60",[h(-.6,.6),0,h(-.6,.6)],[h(-.6,.6),h(1,1.8),h(-.6,.6)],.1,.01,4);break;default:e.box(o,1.5,1.5,1.5)}return e.geo()}var qu={paint:["#9c3b26","#c08a2e","#2f5d72","#4d6b3a","#e8d9b4","#3a2820","#7a4a6a"],mosaic:["#a5402a","#d8a83a","#2a6a86","#3f7a58","#f0e6cc","#33272a","#7a5a8a"]},Yu={red:"#a03426",crimson:"#8a1e26",blue:"#2f5d8a",azure:"#3f86b4",green:"#4d7a3e",gold:"#cf9f34",golden:"#cf9f34",gilded:"#cf9f34",yellow:"#cfae42",black:"#26222a",white:"#efe6d2",purple:"#6a3f86",violet:"#6a3f86",orange:"#bf6a2a",ochre:"#b8863a",brown:"#6a4a2e",silver:"#b4b8c0",bronze:"#8f6a34"},yt={man(n,e,t,i={}){let s=i.skin||e[0],r=i.cloth||e[4];n.f(s,[[-.13,0],[-.04,0],[-.02,.42],[-.12,.42]]),n.f(s,[[.06,0],[.17,0],[.1,.42],[0,.42]]),n.f(r,[[-.15,.28],[.16,.28],[.09,.56],[-.09,.56]]),n.f(s,[[-.09,.52],[.09,.52],[.16,.78],[-.16,.78]]),n.l(s,.05,[[.14,.75],[.26,.6],i.arm||[.36,.72]]),n.l(s,.05,[[-.14,.75],[-.2,.58],[-.16,.44]]),n.f(e[1],[[-.12,.72],[.12,.72],[.09,.78],[-.09,.78]]),n.c(s,0,.87,.065),n.head?.(0,.87),i.nohair||n.f(e[5],[[-.08,.84],[-.075,.95],[.05,.955],[.02,.89],[-.02,.8]])},beastman(n,e,t,i){yt.man(n,e,t,{nohair:!0,skin:e[0],arm:[.36,.7]});let s=i==="jackal"?e[5]:i==="baboon"?e[1]:i==="croc"||i==="frog"?e[3]:e[4];i==="ibis"?(n.c(e[4],0,.88,.07),n.l(e[5],.025,[[.05,.9],[.15,.87],[.2,.78]]),n.f(e[2],[[-.09,.72],[-.02,.72],[0,.94],[-.08,.92]]),n.moon(e[1],0,.99,.05)):i==="jackal"?n.f(s,[[-.06,.82],[.05,.82],[.17,.87],[.05,.93],[.02,1.03],[-.02,.94],[-.05,1.03],[-.08,.9]]):i==="falcon"?(n.c(e[1],0,.88,.075),n.f(e[5],[[.05,.9],[.12,.86],[.06,.85]]),n.c(e[0],0,.99,.05)):i==="croc"?n.f(s,[[-.08,.82],[.22,.85],[.22,.89],[.02,.94],[-.08,.93]]):i==="frog"?(n.e(s,.02,.87,.11,.07),n.c(e[1],.04,.94,.03)):i==="baboon"?(n.c(s,-.01,.88,.09),n.f(e[0],[[.03,.84],[.14,.84],[.13,.9],[.04,.91]])):i==="lion"?(n.c(e[1],0,.88,.1),n.c(e[0],.02,.88,.06)):i==="goat"?(n.f(s,[[-.06,.82],[.12,.84],[.06,.93],[-.05,.93]]),n.l(e[4],.025,[[-.02,.92],[-.1,1],[-.05,1.05]])):i==="snake"&&(n.e(s,0,.88,.1,.08),n.c(e[1],.03,.9,.015))},quad(n,e,t,i,s={}){n.e(i,0,.42,.32,.14);for(let r of[-.26,-.14,.14,.25])n.f(i,[[r-.03,0],[r+.03,0],[r+.05,.4],[r-.05,.4]]);n.f(i,[[.2,.4],[.32,.4],[.42,.66],[.28,.68]]),n.f(i,[[.27,.58],[.38,.72],[.5,.62],[.48,.54]]),n.l(i,.03,[[-.3,.46],[-.42,.5],[-.46,s.tail||.3]])},ibis(n,e){n.e(e[4],-.02,.5,.24,.13),n.f(e[5],[[-.3,.45],[-.2,.56],[-.08,.46],[-.32,.36]]),n.l(e[4],.04,[[.18,.55],[.28,.72],[.22,.84]]),n.c(e[5],.23,.86,.05),n.l(e[5],.025,[[.26,.87],[.38,.82],[.42,.7]]),n.l(e[0],.02,[[-.02,.38],[-.02,.02],[.08,0]]),n.l(e[0],.02,[[.06,.38],[.08,.02],[.18,0]])},thoth(n,e,t){yt.beastman(n,e,t,"ibis")},priest(n,e){yt.man(n,e),n.f(e[4],[[-.17,.02],[.18,.02],[.11,.6],[-.11,.6]]),n.f(e[4],[[-.06,.92],[.06,.92],[.08,1.04],[-.08,1.04]]),n.l(e[1],.02,[[.36,.02],[.36,.98]])},woman(n,e){yt.man(n,e),n.f(e[2],[[-.14,.02],[.15,.02],[.09,.74],[-.09,.74]]),n.f(e[5],[[-.09,.66],[-.03,.66],[.02,.95],[-.09,.95]])},king(n,e){yt.man(n,e),n.f(e[6],[[-.18,.02],[.19,.02],[.13,.76],[-.13,.76]]),n.f(e[1],[[-.08,.92],[.08,.92],[.1,1.03],[.04,.97],[0,1.05],[-.04,.97],[-.1,1.03]]),n.l(e[1],.025,[[.36,.3],[.36,.9]]),n.c(e[1],.36,.92,.035)},soldier(n,e){yt.man(n,e,null,{nohair:!0}),n.f(e[1],[[-.12,.5],[.12,.5],[.15,.76],[-.15,.76]]),n.f(e[1],[[-.08,.86],[.08,.86],[.05,.96],[-.05,.96]]),n.l(e[0],.035,[[-.07,.98],[.02,1.02],[.08,.95]]),n.l(e[5],.018,[[.36,0],[.36,1.05]]),n.f(e[4],[[.33,1.02],[.39,1.02],[.36,1.12]]),n.e(e[0],-.18,.52,.13,.2),n.c(e[1],-.18,.52,.04)},baboon(n,e){n.e(e[1],-.04,.32,.2,.26),n.c(e[1],.04,.66,.15),n.f(e[0],[[.1,.58],[.28,.56],[.28,.66],[.12,.7]]),n.l(e[1],.06,[[.08,.45],[.18,.22],[.16,.02]]),n.l(e[1],.07,[[-.05,.14],[.12,.12],[.1,.02]]),n.c(e[5],.12,.7,.018),n.l(e[1],.025,[[-.2,.15],[-.36,.2],[-.38,.38]])},boar(n,e){yt.quad(n,e,null,e[5]),n.f(e[4],[[.47,.56],[.53,.68],[.49,.6]]),n.l(e[0],.03,[[-.2,.57],[.2,.57]])},lion(n,e){n.c(e[0],.32,.6,.16),yt.quad(n,e,null,e[1],{tail:.62})},jackal(n,e){yt.quad(n,e,null,e[5]),n.f(e[5],[[.3,.68],[.32,.82],[.37,.69]])},horse(n,e){yt.quad(n,e,null,e[4],{tail:.1}),n.f(e[5],[[.2,.5],[.27,.74],[.33,.7]])},goat(n,e){yt.quad(n,e,null,e[4]),n.l(e[5],.025,[[.36,.7],[.26,.84],[.34,.9]])},goatman(n,e,t){yt.beastman(n,e,t,"goat")},falcon(n,e){n.e(e[1],0,.4,.12,.28),n.c(e[4],.03,.72,.09),n.f(e[5],[[.1,.74],[.19,.69],[.1,.67]]),n.f(e[2],[[-.12,.5],[-.03,.5],[-.12,.04],[-.2,.06]]),n.l(e[0],.02,[[.03,.14],[.03,0]])},eagle(n,e){yt.falcon(n,e),n.f(e[1],[[-.05,.5],[-.5,.85],[-.4,.5]]),n.f(e[1],[[.05,.5],[.5,.85],[.4,.5]])},snake(n,e){let t=[];for(let i=0;i<22;i++)t.push([-.44+i*.037,.2+Math.sin(i*.85)*.12+(i>16?(i-16)*.07:0)]);n.l(e[3],.07,t),n.l(e[1],.02,t),n.e(e[3],.38,.66,.09,.055),n.c(e[0],.42,.68,.015)},croc(n,e){n.e(e[3],-.02,.22,.3,.09),n.f(e[3],[[.2,.3],[.5,.24],[.5,.18],[.2,.14]]),n.f(e[3],[[-.25,.28],[-.5,.12],[-.25,.15]]);for(let t of[-.18,.12])n.f(e[3],[[t,.2],[t+.1,.2],[t+.12,0],[t+.02,0]]);for(let t=0;t<9;t++)n.f(e[1],[[-.26+t*.05,.29],[-.235+t*.05,.35],[-.21+t*.05,.29]])},frog(n,e){n.e(e[3],0,.3,.24,.22),n.e(e[3],.02,.54,.2,.12),n.c(e[1],-.1,.65,.05),n.c(e[1],.14,.65,.05),n.l(e[3],.07,[[-.18,.3],[-.36,.22],[-.26,.03]]),n.l(e[3],.07,[[.18,.3],[.36,.22],[.26,.03]]),n.l(e[5],.012,[[-.12,.5],[.02,.47],[.16,.5]])},heqet(n,e,t){yt.beastman(n,e,t,"frog")},set(n,e,t){yt.beastman(n,e,t,"jackal")},demon(n,e){yt.man(n,e,null,{nohair:!0,skin:e[0],cloth:e[5]}),n.f(e[5],[[-.12,.74],[-.5,.98],[-.42,.55],[-.3,.62]]),n.f(e[5],[[.12,.74],[.5,.98],[.42,.55],[.3,.62]]),n.l(e[4],.025,[[-.04,.93],[-.12,1.04]]),n.l(e[4],.025,[[.04,.93],[.12,1.04]])},troll(n,e){yt.man(n,e,null,{skin:e[3],cloth:e[5]}),n.l(e[3],.035,[[.05,.87],[.17,.82]])},dragon(n,e){yt.snake(n,e),n.f(e[0],[[-.1,.3],[-.25,.9],[.05,.6],[.1,.3]]),n.f(e[0],[[.1,.3],[.05,.95],[.3,.6]])},spider(n,e){n.c(e[5],0,.5,.15),n.c(e[5],0,.72,.09);for(let t of[-1,1])for(let i=0;i<4;i++)n.l(e[5],.022,[[0,.55],[t*.28,.82-i*.16],[t*.44,.62-i*.2]])},skull(n,e){n.c(e[4],0,.56,.22),n.f(e[4],[[-.12,.28],[.12,.28],[.14,.42],[-.14,.42]]),n.c(e[5],-.09,.56,.06),n.c(e[5],.09,.56,.06),n.f(e[5],[[-.03,.42],[.03,.42],[0,.5]]);for(let t of[-.07,0,.07])n.l(e[5],.01,[[t,.28],[t,.37]])},sun(n,e){for(let t=0;t<16;t++){let i=t*Math.PI/8;n.f(e[1],[[Math.cos(i)*.42,.5+Math.sin(i)*.42],[Math.cos(i+.16)*.22,.5+Math.sin(i+.16)*.22],[Math.cos(i-.16)*.22,.5+Math.sin(i-.16)*.22]])}n.c(e[1],0,.5,.23),n.c(e[0],0,.5,.16)},moon(n,e){n.moon(e[4],0,.5,.3)},star(n,e,t){for(let i=0;i<7;i++){let s=i?t()*.9-.45:0,r=i?t()*.9+.05:.5,a=i?.07:.2,o=[];for(let c=0;c<10;c++)o.push([s+Math.cos(c*.628+1.57)*a*(c%2?.42:1),r+Math.sin(c*.628+1.57)*a*(c%2?.42:1)]);n.f(e[1],o)}},ship(n,e){n.f(e[5],[[-.45,.26],[-.32,.1],[.3,.1],[.46,.32],[.3,.24],[-.3,.24]]),n.l(e[5],.025,[[0,.2],[0,.95]]),n.f(e[4],[[-.26,.4],[.26,.4],[.2,.88],[-.2,.88]]),n.f(e[0],[[-.07,.4],[.07,.4],[.05,.88],[-.05,.88]]);for(let t=0;t<6;t++)n.l(e[5],.012,[[-.25+t*.1,.18],[-.31+t*.1,.02]]);yt.sea(n,e,null,.12)},sea(n,e,t,i=.5){for(let s=0;s<i*8;s++){let r=[];for(let a=0;a<=20;a++)r.push([-.5+a*.05,.04+s*.12+Math.sin(a*1.3+s)*.025]);n.l(e[2],.02,r)}if(i>.3)for(let[s,r]of[[-.2,.3],[.22,.42]])n.e(e[1],s,r,.1,.04),n.f(e[1],[[s-.08,r],[s-.16,r+.05],[s-.16,r-.05]])},tree(n,e){n.f(e[5],[[-.05,0],[.05,0],[.03,.5],[-.03,.5]]);for(let[t,i,s]of[[0,.72,.2],[-.18,.58,.15],[.18,.58,.15]])n.c(e[3],t,i,s);for(let[t,i]of[[-.1,.7],[.1,.62],[0,.82]])n.c(e[0],t,i,.025)},building(n,e){n.f(e[4],[[-.4,0],[.4,0],[.4,.06],[-.4,.06]]);for(let t=0;t<5;t++)n.f(e[4],[[-.36+t*.165,.06],[-.3+t*.165,.06],[-.3+t*.165,.56],[-.36+t*.165,.56]]);n.f(e[1],[[-.42,.56],[.42,.56],[.42,.64],[-.42,.64]]),n.f(e[0],[[-.42,.64],[.42,.64],[0,.86]])},book(n,e){n.f(e[4],[[-.3,.2],[.3,.2],[.3,.8],[-.3,.8]]),n.e(e[1],0,.82,.34,.05),n.e(e[1],0,.18,.34,.05);for(let t=0;t<6;t++)n.l(e[5],.012,[[-.22,.72-t*.09],[.16+t%3*.03,.72-t*.09]])},magic(n,e){n.o(e[1],0,.5,.38,.02),n.o(e[1],0,.5,.3,.012);let t=[];for(let i=0;i<=5;i++)t.push([Math.cos(i*2.513+1.57)*.3,.5+Math.sin(i*2.513+1.57)*.3]);n.l(e[2],.015,t),n.c(e[0],0,.5,.05)},feast(n,e){n.f(e[5],[[-.45,.34],[.45,.34],[.45,.4],[-.45,.4]]);for(let t of[-.38,.36])n.f(e[5],[[t-.02,0],[t+.03,0],[t+.03,.34],[t-.02,.34]]);n.f(e[1],[[-.3,.4],[-.18,.4],[-.15,.54],[-.33,.54]]),n.e(e[0],.02,.44,.12,.05),n.e(e[3],.28,.44,.08,.06);for(let t of[-.3,0,.3])n.c(e[0],t,.78,.07),n.f(e[2],[[t-.1,.5],[t+.1,.5],[t+.07,.7],[t-.07,.7]])},hand(n,e){n.f(e[0],[[-.13,.1],[.13,.1],[.15,.5],[-.15,.5]]);for(let t=0;t<4;t++)n.l(e[0],.055,[[-.11+t*.073,.5],[-.13+t*.086,.84-Math.abs(t-1.5)*.05]]);n.l(e[0],.06,[[.13,.3],[.28,.5]]),n.c(e[4],0,.33,.05)},geom(n,e){for(let t=0;t<4;t++)n.o(e[[0,1,2,3][t]],0,.5,.42-t*.1,.05);for(let t=0;t<8;t++){let i=t*.785;n.c(e[1],Math.cos(i)*.37,.5+Math.sin(i)*.37,.025)}}},qg=new Set(["ship","sea","building","feast","snake","croc","boar","lion","jackal","horse","goat","dragon","geom","magic","sun","star"]);function $u(n,e,t){let i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d"),r=hi(n.s*7+3),a=(qu[n.k]||qu.paint).slice();(n.c||[]).slice(0,3).forEach((d,m)=>{Yu[d]&&(a[[0,2,1][m]]=Yu[d])});let o=n.k==="relief",c=n.k==="graffiti",h=(d,m,_,g)=>{let p=T=>[d+T[0]*_*g,m-T[1]*_],E=(T,w)=>{s.beginPath(),T.forEach((R,C)=>{let M=p(R);C?s.lineTo(M[0],M[1]):s.moveTo(M[0],M[1])}),w&&s.closePath()},S=(T,w)=>{o?(s.save(),s.translate(_*.012+1,_*.012+1),w("rgba(25,18,12,.75)"),s.restore(),s.save(),s.translate(-_*.006-1,-_*.006-1),w("rgba(255,246,222,.6)"),s.restore(),w("#a89a82")):w(T)},x={f:(T,w)=>S(T,R=>{s.fillStyle=R,E(w,!0),s.fill(),o||(s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=Math.max(1,_*.007),s.stroke())}),l:(T,w,R)=>S(T,C=>{if(s.strokeStyle=C,s.lineWidth=Math.max(1,w*_),s.lineJoin=s.lineCap="round",E(R),!o&&w>.028){let M=s.lineWidth;s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=M+Math.max(2,_*.012),s.stroke(),s.strokeStyle=C,s.lineWidth=M}s.stroke()}),e:(T,w,R,C,M)=>S(T,v=>{let I=p([w,R]);s.fillStyle=v,s.beginPath(),s.ellipse(I[0],I[1],C*_,M*_,0,0,7),s.fill(),o||(s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=Math.max(1,_*.007),s.stroke())}),o:(T,w,R,C,M)=>S(T,v=>{let I=p([w,R]);s.strokeStyle=v,s.lineWidth=M*_,s.beginPath(),s.arc(I[0],I[1],C*_,0,7),s.stroke()})};return x.c=(T,w,R,C)=>x.e(T,w,R,C,C),x.moon=(T,w,R,C)=>{let M=[];for(let v=0;v<=12;v++){let I=-1.9+v*.317;M.push([w+Math.cos(I)*C,R+Math.sin(I)*C])}for(let v=12;v>=0;v--){let I=-1.9+v*.317;M.push([w+Math.cos(I)*C*.55-C*.12,R+Math.sin(I)*C*.85])}x.f(T,M)},x},l=(n.m||[]).filter(d=>yt[d]);if(c){s.lineCap="round";let d=5+Math.floor(e/60);for(let m=0;m<d;m++){let _=r()*e*.75+8,g=r()*t*.8+t*.12,p=t*(.05+r()*.05);s.strokeStyle=["rgba(236,226,200,.75)","rgba(30,22,16,.8)","rgba(150,48,32,.8)"][Math.floor(r()*3)],s.lineWidth=Math.max(1.4,p*.14);let E=3+Math.floor(r()*8);for(let S=0;S<E;S++){s.beginPath();let x=2+Math.floor(r()*3);s.moveTo(_+r()*p*.3,g);for(let T=0;T<x;T++)s.lineTo(_+r()*p*.75,g-r()*p*1.5);s.stroke(),_+=p}}return l.slice(0,2).forEach((m,_)=>{s.globalAlpha=.75;let g=Array(7).fill("rgba(0,0,0,0)");s.save(),yt[m](h(e*(.3+_*.4),t*.8,t*.5,1),g,r),s.restore(),s.globalAlpha=1}),i}if(o)s.fillStyle="#978a74",s.fillRect(0,0,e,t);else{let m=(n.k==="mosaic"?["#e9dfc6","#d6c18a","#2c5668"]:["#dccba0","#e2d6b8","#c9a86a"])[Math.floor(r()*3)];s.fillStyle=m,s.fillRect(0,0,e,t)}let u=Math.max(6,t*.06);if(n.f){let d=Math.min(e,t)/2;s.save(),s.translate(e/2,t/2);for(let g=0;g<4;g++)s.beginPath(),s.arc(0,0,d*(1-g*.09),0,7),s.fillStyle=[a[0],a[4],a[2],a[4]][g],s.fill();for(let g=0;g<28;g++)s.rotate(Math.PI/14),s.fillStyle=a[g%2?1:3],s.beginPath(),s.moveTo(d*.75,-d*.05),s.lineTo(d*.88,0),s.lineTo(d*.75,d*.05),s.fill();s.restore();let m=l.length?l[Math.floor(r()*l.length)]:"geom",_=d*1.15;yt[m](h(e/2,t/2+_*.5,_,1),a,r)}else{let d=(p,E)=>{if(o)s.fillStyle="rgba(30,22,14,.35)",s.fillRect(0,p,e,E),s.fillStyle="#b3a58c",s.fillRect(0,p+2,e,E-4);else{s.fillStyle=a[2],s.fillRect(0,p,e,E),s.fillStyle=a[1];for(let S=0;S<e;S+=E)s.beginPath(),s.moveTo(S,p+E-2),s.lineTo(S+E/2,p+2),s.lineTo(S+E,p+E-2),s.fill();s.fillStyle=a[0],s.fillRect(0,p,e,2),s.fillRect(0,p+E-2,e,2)}};d(0,u),d(t-u,u);let m=l.length?l:["priest","woman","man","soldier"].slice(0,2+Math.floor(r()*3)),_=t>300&&e>t*1.5&&m.length>3?2:1,g=(t-2*u)/_;for(let p=0;p<_;p++){let E=u+(p+1)*g-g*.05;s.fillStyle=o?"rgba(40,30,20,.4)":a[5],s.fillRect(0,E,e,Math.max(2,g*.015));let S=g*.34,x=Math.floor(r()*m.length)*(_>1?1:0);for(;S<e-g*.2;){let T=m[x++%m.length],w=qg.has(T),R=g*(w?.72:.84),C=w?R*1.02:R*.62;if(S+C*.4>e)break;if(yt[T](h(S+(w?g*.06:0),E,R,r()<.3?-1:1),a,r),!o&&r()<.6){let M=3+Math.floor(r()*4),v=S+C*.5;s.fillStyle=a[5];for(let I=0;I<M;I++){let N=E-g*.85+I*g*.055,z=g*.03;[()=>s.fillRect(v,N,z,z*.5),()=>{s.beginPath(),s.arc(v+z/2,N,z/2,0,7),s.fill()},()=>{s.beginPath(),s.moveTo(v,N+z),s.lineTo(v+z/2,N),s.lineTo(v+z,N+z),s.fill()}][Math.floor(r()*3)]()}}S+=C*(.95+r()*.25)}}}if(n.k==="mosaic"){let d=Math.max(4,Math.round(t/70)),m=s.getImageData(0,0,e,t),_=m.data;for(let g=0;g<t;g+=d)for(let p=0;p<e;p+=d){let E=(Math.min(t-1,g+(d>>1))*e+Math.min(e-1,p+(d>>1)))*4,S=.86+r()*.28,x=_[E]*S,T=_[E+1]*S,w=_[E+2]*S;for(let R=g;R<Math.min(t,g+d);R++)for(let C=p;C<Math.min(e,p+d);C++){let M=(R*e+C)*4,v=R===g||C===p?.62:1;_[M]=x*v,_[M+1]=T*v,_[M+2]=w*v}}s.putImageData(m,0,0)}for(let d=0;d<26;d++)s.fillStyle=`rgba(${o?"40,32,24":"70,54,36"},${.04+r()*.07})`,s.beginPath(),s.ellipse(r()*e,r()*t,r()*t*.3,r()*t*.2,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";let f=n.o?34:o?0:7;for(let d=0;d<f;d++){let m=r()*e,_=n.o||r()<.5?r()*t:t-r()*t*.2,g=t*(n.o?.03+r()*.16:.01+r()*.05);s.beginPath();for(let p=0;p<6.28;p+=.5)s.lineTo(m+Math.cos(p)*g*(.6+r()*.6),_+Math.sin(p)*g*(.6+r()*.6));s.fill()}return n.f&&(s.globalCompositeOperation="destination-in",s.beginPath(),s.arc(e/2,t/2,Math.min(e,t)/2-1,0,7),s.fill()),s.globalCompositeOperation="source-over",i}var Jv=Object.keys(yt);var Cs=2,Ho=class{constructor(e,t,i){this.L=e,this.groups=[],this.R=hi(Date.now()%1e9);let s=this.R,r=c=>{let h=c.match(/^(.*)-(\d+)/);return h?[h[1],+h[2]]:["",0]},a=e.rooms.map(c=>r(c.id)),o=[];for(let c of t){let h=e.rooms.filter((l,u)=>c.e.some(([f,d,m])=>a[u][0]===String(f)&&a[u][1]>=d&&a[u][1]<=m));h.length&&c.g.length&&o.push([c,h])}for(let[c,h]of o){let l=Math.min(4,1+Math.round(h.length/14));for(let u=0;u<l&&this.groups.length<16;u++)this.spawn(c.g[Math.floor(s()*c.g.length)],h)}}spawn(e,t){let i=this.R,s=this.L,r=[];for(let a of e)for(let o=0;o<Math.min(a.c,6)&&r.length<8;o++)r.push({u:a,s:{S:.72,M:1,L:1.5}[a.s]*(.95+i()*.1),seed:Math.floor(i()*4)});if(r.length)for(let a=0;a<12;a++){let o=t[Math.floor(i()*t.length)],c=s.settle(o.cx??o.x,o.y,o.cz??o.z,12);if(!(!c||r.some(h=>h.u.w)!==!!(s.at(c.p,c.x,c.z).f&1)&&a<11)){this.groups.push({p:c.p,x:c.x,z:c.z,y:c.y,yaw:i()*6,trail:[[c.x,c.y,c.z]],path:null,wait:i()*4,mem:r,name:e.map(h=>h.n.replace(/\\/g,"").trim()).join(", "),sp:r.some(h=>/zomb|jelly|golem|plant/.test(h.u.a))?2.6:4.6,fly:r[0].u.f});return}}}route(e){let{L:t}=this,i=e.p,s=Math.ceil(i.w*i.cell/Cs),r=Math.ceil(i.h*i.cell/Cs),a=(T,w)=>w*s+T,o=T=>i.x+(T+.5)*Cs,c=T=>i.z+(T+.5)*Cs,h=new Map,l=new Map,u=e.mem[0].u.w,f=(T,w)=>{let R=a(T,w);if(l.has(R))return l.get(R);let C=t.at(i,o(T),c(w)),M=C?C.h+(C.f&4?1e5:0):null;return M!==null&&(u&&!(C.f&1)||!t.clear(i,o(T),c(w),1.1))&&(M=null),l.set(R,M),M},d=Math.floor((e.x-i.x)/Cs),m=Math.floor((e.z-i.z)/Cs),_=[[d,m]];h.set(a(d,m),-1);let g=0,p=2500+this.R()*5e3;for(;g<_.length&&_.length<p;g++){let[T,w]=_[g],R=f(T,w);for(let[C,M]of[[1,0],[-1,0],[0,1],[0,-1]]){let v=T+C,I=w+M;if(v<0||I<0||v>=s||I>=r||h.has(a(v,I)))continue;let N=f(v,I);if(N===null)continue;let z=R>5e4||N>5e4;R!==null&&Math.abs((R>5e4?R-1e5:R)-(N>5e4?N-1e5:N))>(z||e.fly?14:2.6)||(h.set(a(v,I),a(T,w)),_.push([v,I]))}}if(_.length<6)return null;let E=_[Math.floor(_.length*(.55+this.R()*.44))],S=a(...E),x=[];for(;S!==-1;)x.push([o(S%s),c(Math.floor(S/s))]),S=h.get(S);return x.reverse().slice(1)}step(e,t,i){let s=1;for(let r of this.groups){if(r.wait>0){r.wait-=e;continue}if(!r.path){if(s--<=0)continue;if(r.path=this.route(r),!r.path){r.wait=8;continue}}let a=r.sp*e;for(r.move=!0;a>0&&r.path.length;){let[h,l]=r.path[0],u=h-r.x,f=l-r.z,d=Math.hypot(u,f);if(d>.01){let _=Math.atan2(u,f)-r.yaw;_=Math.atan2(Math.sin(_),Math.cos(_)),r.yaw+=_*Math.min(1,e*6)}d<=a?(r.x=h,r.z=l,a-=d,r.path.shift()):(r.x+=u/d*a,r.z+=f/d*a,a=0)}let o=this.L.at(r.p,r.x,r.z);o&&(r.y+=(o.h-r.y)*Math.min(1,e*7));let c=r.trail[0];Math.hypot(c[0]-r.x,c[2]-r.z)>1&&(r.trail.unshift([r.x,r.y,r.z]),r.trail.length>40&&r.trail.pop()),r.path.length||(r.path=null,r.wait=2+this.R()*7,r.move=!1)}}*each(){for(let e of this.groups)for(let t=0;t<e.mem.length;t++){let i=e.mem[t],s=Math.floor(t/2),r=t%2?1:-1,a=e.x,o=e.y,c=e.z,h=e.yaw;if(t){let l=e.trail[Math.min(e.trail.length-1,Math.max(0,Math.round((s+.6)*4.2*i.s)-1))],u=e.trail[Math.min(e.trail.length-1,Math.max(0,Math.round((s+.6)*4.2*i.s)-3))];a=l[0],o=l[1],c=l[2],u!==l&&(h=Math.atan2(u[0]-a,u[2]-c));let f=Math.cos(h)*r*1.3,d=-Math.sin(h)*r*1.3;this.L.at(e.p,a+f*1.5,c+d*1.5)&&(a+=f,c+=d)}yield[a,o,c,h,i,e,t]}}};var se=n=>document.getElementById(n),Tt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i},ze,Zu,Mc=n=>{let e=se("toast");e.textContent=n,e.hidden=!1,clearTimeout(Zu),Zu=setTimeout(()=>{e.hidden=!0},3500)};function vc(n,e){return e.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|_[^_\n]+_)/).forEach(t=>{/^\*\*.+\*\*$/.test(t)?n.append(Tt("b","",t.slice(2,-2))):/^([*_]).+\1$/.test(t)?n.append(Tt("i","",t.slice(1,-1))):t&&n.append(t)}),n}function Ju(n,e){n.replaceChildren();let t=null;for(let i of(e||"").split(/\n+/)){let s=i.trim();if(!s||/^(-{3,}|\|[\s|:-]+\|)$/.test(s))continue;let r;(r=s.match(/^#+\s*(.*)/))?(t=null,n.append(vc(Tt("h4"),r[1]))):(r=s.match(/^[-*]\s+(.*)/))?(t||n.append(t=Tt("ul")),t.append(vc(Tt("li"),r[1]))):(t=null,n.append(vc(Tt("p",s[0]==="|"?"row":""),s.replace(/^>\s*(\[!\w+\][-+]?\s*)?/,"").replace(/^\||\|$/g,"").replace(/\s*\|\s*/g,"  \xB7  "))))}}var Ku=["mapPanel","journal","settings","find"],Vo=n=>{let e=!se(n).hidden;return Ku.forEach(t=>{se(t).hidden=!0}),se(n).hidden=e,document.body.classList.toggle("panel",!e),!e},$e={init(n){ze=n;let e=ze.store;se("bMap").onclick=se("mini").onclick=()=>$e.map(),se("bGod").onclick=()=>ze.setMode(ze.mode==="walk"?"god":"walk"),se("bAll").onclick=()=>ze.setMode(ze.mode==="all"?"god":"all"),se("bJournal").onclick=()=>{Vo("journal")&&$e.journal()},se("bSet").onclick=()=>Vo("settings"),se("bFind").onclick=()=>{Vo("find")&&($e.search(""),matchMedia("(pointer: fine)").matches&&se("q").focus())},document.querySelectorAll("[data-close]").forEach(l=>{l.onclick=()=>$e.closeMenus()}),se("prompt").onclick=()=>ze.act(),se("walkHere").onclick=()=>{se("card").hidden=!0,ze.walkHere()},se("cardMore").onclick=()=>{let l=se("card").classList.toggle("open");se("cardMore").setAttribute("aria-expanded",l),se("cardMore").textContent=l?"Less":"More"},se("cardX").onclick=()=>{se("card").hidden=!0},se("q").oninput=l=>$e.search(l.target.value);let t=se("bright");t.value=e.bright,t.oninput=()=>{e.bright=+t.value,ze.save()};let i=se("gm");i.checked=e.gm,i.onchange=()=>ze.setGM(i.checked);let s=se("full");s.checked=!!e.fullmap,s.onchange=()=>{e.fullmap=s.checked,ze.save()};let r=se("mobs");r.onchange=()=>{ze.showMobs=r.checked},se("reset").onclick=()=>{se("reset").dataset.sure?(e.seen={},ze.save(),location.reload()):(se("reset").dataset.sure=1,se("reset").textContent="Tap again to forget everything you have found")};let a=se("big"),o=null,c=new Map;a.addEventListener("pointerdown",l=>{a.setPointerCapture(l.pointerId),c.set(l.pointerId,[l.clientX,l.clientY]),o=null}),a.addEventListener("pointermove",l=>{let u=c.get(l.pointerId);if(!u)return;let f=a.width/a.clientWidth,d=ze.mapZoom||3;if(c.size===1){let m=ze.mapAt||[ze.me.x,ze.me.z];ze.mapAt=[m[0]-(l.clientX-u[0])*f/d,m[1]-(l.clientY-u[1])*f/d]}if(c.set(l.pointerId,[l.clientX,l.clientY]),c.size===2){let[m,_]=[...c.values()],g=Math.hypot(m[0]-_[0],m[1]-_[1]);o&&(ze.mapZoom=Math.min(14,Math.max(.6,d*g/o))),o=g}ze.drawMap(a,!0)});for(let l of["pointerup","pointercancel"])a.addEventListener(l,u=>{c.delete(u.pointerId),o=null});a.addEventListener("wheel",l=>{l.preventDefault(),ze.mapZoom=Math.min(14,Math.max(.6,(ze.mapZoom||3)*Math.exp(-l.deltaY*.0014))),ze.drawMap(a,!0)},{passive:!1}),e.helped&&(se("help").hidden=!0);let h=l=>()=>{se("help").hidden=!0,e.helped=1,i.checked=l,ze.setGM(l)};se("helpOk").onclick=h(!1),se("helpGM").onclick=h(!0),se("banner").onclick=()=>{se("banner").hidden=!0,se("card").hidden=!1},se("bHelp").onclick=()=>{$e.closeMenus(),se("help").hidden=!1}},loading(n){se("load").hidden=!n,n&&(se("loadT").textContent=n)},fail(n){se("load").hidden=!1,se("loadT").textContent=n,se("load").classList.add("bad")},level(n,e){se("levelName").textContent=n.n,$e.count(e,n.r.length)},count(n,e){se("found").textContent=`${n} of ${e} rooms found`},mode(n){se("bGod").textContent=n==="walk"?"God view":"Walk",se("bAll").setAttribute("aria-pressed",n==="all"),n!=="walk"&&(se("card").hidden=!0,$e.prompt(null))},prompt(n){let e=se("prompt");e.hidden=!n,n&&e._t!==n&&(se("promptT").textContent=e._t=n)},banner(n,e,t){let i=se("banner");se("bnA").textContent=n,se("bnB").textContent=e,i.hidden=!1,i.classList.remove("go_"),i.offsetWidth,i.classList.add("go_"),clearTimeout($e._b),$e._b=setTimeout(()=>{i.hidden=!0},t?6e3:3500)},card(n,e,t,i,s,r){let a=se("card");if(!n){a.hidden=!0;return}a.hidden=!!r&&a.hidden,a.classList.toggle("new",!!i),a.classList.remove("open"),se("cardMore").textContent="More",se("cardMore").setAttribute("aria-expanded",!1),se("cardId").textContent=n.id,se("cardT").textContent=n.t||"Unnamed room",Ju(se("cardP"),e||"");let o=se("cardG");o.hidden=!t,t&&Ju(o,t),se("walkHere").hidden=!s,requestAnimationFrame(()=>{se("cardMore").hidden=!(t||se("cardP").scrollHeight>se("cardP").clientHeight+4)}),se("cardP").scrollTop=0},leave(){se("card").classList.contains("open")||(se("card").hidden=!0)},closeMenus(){Ku.forEach(n=>{se(n).hidden=!0}),document.body.classList.remove("panel")},map(){if(Vo("mapPanel")){ze.mapAt=null;let n=se("big"),e=Math.min(2,devicePixelRatio);n.width=n.clientWidth*e,n.height=n.clientHeight*e,ze.mapZoom=3*e*.8,ze.drawMap(n,!0)}},journal(){let n=se("jList");n.replaceChildren();let e=0,t=0;for(let i of ze.index){let s=ze.store.seen[i.k]?.rooms||[],r=i.k===ze.L.key;e+=s.length,t+=i.r.length;let a=Tt("details"),o=Tt("summary");a.open=r,o.append(Tt("span","",i.n),Tt("em","",`${s.length} / ${i.r.length}`)),a.append(o);let c=new Map(i.r.map(h=>[h[0],h[1]]));if(!s.length){let h=Tt("button","go","Go to this level");h.onclick=()=>{$e.closeMenus(),ze.openLevel(i.k)},a.append(Tt("p","dim","Nothing found yet.")),ze.store.gm&&a.append(h)}for(let h of ze.store.seen[i.k]?.stairs||[]){let l=Tt("button","room");l.append(Tt("b","","Way"),` ${h.n}`),l.onclick=()=>{$e.closeMenus(),ze.travel(i.k,h.p)},a.append(l)}for(let h of s){let l=Tt("button","room");l.append(Tt("b","",h),` ${ze.title({t:c.get(h)})}`),l.onclick=()=>{$e.closeMenus(),ze.goRoom(i.k,h)},a.append(l)}n.append(a)}se("jSum").textContent=`${e} of ${t} rooms found`},search(n){let e=se("fList");e.replaceChildren(),n=n.trim().toLowerCase();let t=0,i=ze.store.gm,s=r=>ze.store.seen[r.k]?.rooms||[];if(se("findNote").textContent=i?"Any room, on any level.":"Places you have already found.",!n){for(let r of ze.index){if(!i&&!s(r).length)continue;let a=Tt("button","room",r.n);a.onclick=()=>{$e.closeMenus(),i?ze.openLevel(r.k):ze.goRoom(r.k,s(r)[0])},e.append(a)}return}for(let r of ze.index)for(let a of r.r){if(t>=60)break;if(!i&&!s(r).includes(a[0]))continue;let o=ze.title({t:a[1]});if(a[0].toLowerCase().startsWith(n)||o.toLowerCase().includes(n)){t++;let c=Tt("button","room");c.append(Tt("b","",a[0]),` ${o}`),c.onclick=()=>{$e.closeMenus(),ze.goRoom(r.k,a[0])},e.append(c)}}t||e.append(Tt("p","dim",i?"No room matches. Try a number such as 3-12, or a word from its title.":"You have not found a room by that name."))},pickLevel(n,e){$e.card({id:"",t:n.n},`${n.r.length} rooms, about ${Math.abs(n.e)} feet below the city.`,null,!1,!0),se("walkHere").hidden=!0;let t=se("cardP"),i=Tt("button","go","Open this level");i.onclick=()=>{se("card").hidden=!0,e()},t.append(i)}};var ju=new De("#b4c8d4"),Cc=5.4,Qu=.95,Yg=170,$g=3.1,fi=matchMedia("(pointer: coarse)").matches,Ge=(()=>{try{return JSON.parse(localStorage.getItem("av-walk")||"{}")}catch{return{}}})(),Ns=()=>{try{localStorage.setItem("av-walk",JSON.stringify(Ge))}catch{}};Ge.seen||={};Ge.bright??=1;Ge.gm??=!1;var tn=se("view"),Ur=new No({canvas:tn,antialias:!fi,powerPreference:"high-performance"});Ur.setPixelRatio(Math.min(devicePixelRatio,fi?1.6:2));Ur.toneMapping=Xa;var mt=new sr,Xt=new Ot(72,1,.25,420),qo=new De("#0a0807");mt.background=qo.clone();mt.fog=new ir(qo,.011);Xt.rotation.order="YXZ";var Nr=new _r("#b9c4d6","#5a4632",.5),Yo=new yr("#fff1d8",0),Dr=new ys("#ffc98a",60,95,1.25);Yo.position.set(.5,1,.35);mt.add(Nr,Yo,Dr);var Is=Array.from({length:fi?4:6},()=>{let n=new ys("#ffa24d",0,60,1.3);return n.userData={src:null,k:0},mt.add(n),n}),cf=new bn({vertexColors:!0}),Ps=new Cr(mt,cf),Ls=new Cr(mt,cf),Zg=new Ke,Jg=new Zt,Dn=new L,Kg=new L,jg=new Bt(0,0,0,"YXZ"),B={x:0,y:0,z:0,p:null,yaw:0,pitch:0,eye:0},Ae={x:0,y:0,z:0,d:260,az:.5,po:.85},J=null,qt=[],et="walk",Fs=null,cn=-2,Nn=[],Jn=null,$o=[],Ds=null,Wo=[],Xo=!1,Ic={},Us={},Un=[1e9,0,0,""],Sc=null,Ie=window.app={me:B,god:Ae,store:Ge,get L(){return J},get mode(){return et},get wander(){return Fs}};async function Oi(n,e){if(!Xo){Xo=!0,$e.loading(qt.find(t=>t.k===n)?.n||n);try{let[t,i]=await Promise.all([Bu(n),qt[0].text?fetch(`data/text/${n}.json`).then(a=>a.ok?a.json():{}).catch(()=>({})):{}]);if(J){mt.remove(J.group),J.dispose(),Ps.clear(),Ls.clear();for(let a of $o)Lc(a);for(let a of Nn)a.obj&&mt.remove(a.obj);Jn&&(mt.remove(Jn),Jn.geometry.dispose()),Kt&&(mt.remove(Kt),Kt=null)}J=t,Ic=i,Us={},Ge.level=n,mt.add(J.group),cn=-2,Un[0]=1e9;let s=J.J;Nn=s.doors.map(([a,o,c,h,l,u,f,d,m])=>({x:a,y:o,z:c,r:h,w:l,t:u,H:f,mat:d,tint:m,id:`${Math.round(a)},${Math.round(c)}`,k:0,open:u===3&&!!Ge.seen[n]?.open?.includes(`${Math.round(a)},${Math.round(c)}`)})),$o=s.murals.map(a=>({m:a,mesh:null})),Fs=new Ho(J,qt.find(a=>a.k===n)?.w||[],n),i_(s.lights),__(),pf(),Wo=[],Ge.gm&&await Pc();let r=e&&J.settle(e[0],e[1],e[2],40)||J.settle(...Qg(),60);r&&Fr(r),Ae.x=B.x,Ae.z=B.z,Ae.y=B.y,$e.level(qt.find(a=>a.k===n),Ge.seen[n]?.rooms?.length||0),Ns(),di(et==="all"?"god":et)}catch(t){console.error(t),Mc("That level did not load. Check your connection and try again.")}finally{if($e.loading(null),Xo=!1,J?.key===n&&et==="walk"){let t=qt.find(i=>i.k===n);$e.banner(t.n,hf(),!0)}}}}var ef=()=>J.J.sky?fi?330:460:Yg,hf=()=>{let n=Math.round(-B.y/5)*5;return n>4?`${n} ft below the city`:n<-4?`${-n} ft above the city`:"At city level"},Qg=()=>{if(J.J.sky){let t=J.rooms.find(i=>i.id==="AV-1");return[t.x,t.y,t.z]}let n=J.J.links.filter(t=>t.q[1]>t.p[1]);if(n.length)return n[0].p;let e=J.rooms[0];return[e.cx??e.x,e.y,e.cz??e.z]};function Fr(n){B.x=n.x,B.z=n.z,B.y=n.y,B.eye=n.y+Cc,B.p=n.p,e_(),Un[0]=1e9,t_()}function e_(){let n=[...J.J.props.filter(t=>Zo[t.t]).map(t=>[t.x,t.z,t.t==="column"?(t.s||1)+1:Zo[t.t]+.8]),...J.J.npcs.map(t=>[t[0],t[2],(/wolf|lizard$|squid|jelly|centipede|spider/.test(t[4])?4.6:2.2)*t[5]])].filter(t=>Math.abs(t[0]-B.x)<24&&Math.abs(t[1]-B.z)<24),e=(t,i)=>n.every(s=>Math.hypot(s[0]-t,s[1]-i)>s[2]+1);for(let t=0;t<16;t+=1.5)for(let i=0;i<(t?12:1);i++){let s=B.x+Math.cos(i*.524)*t,r=B.z+Math.sin(i*.524)*t,a=J.at(B.p,s,r);if(a&&Math.abs(a.h-B.y)<3&&J.clear(B.p,s,r,1.4)&&e(s,r)){B.x=s,B.z=r,B.y=a.h,B.eye=a.h+Cc;return}}}function t_(){let n=0,e=B.yaw;for(let t=0;t<16;t++){let i=t*Math.PI/8,s=0;for(;s<60&&J.at(B.p,B.x-Math.sin(i)*s,B.z-Math.cos(i)*s);)s+=2;s>n&&(n=s,e=i)}B.yaw=e,B.pitch=0}var Pc=async()=>{let n=J.key;if(!(!qt[0].text||Us._k===n))try{let e=await(await fetch(`data/text/${n}.gm.json`)).json();J.key===n&&(Us=e,Us._k=n)}catch{Mc("GM notes are not included in this copy.")}},n_=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,225,170,.75)"),t.addColorStop(.5,"rgba(255,170,90,.2)"),t.addColorStop(1,"rgba(255,140,60,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ei(n)})();function i_(n){let e=[],t=[];for(let s of n)if(s[5]!=="glow"&&s[5]!=="magic"){e.push(s[0],s[1]+.25,s[2]);let r=new De(s[3]);t.push(r.r,r.g,r.b)}let i=new Rt;i.setAttribute("position",new ut(e,3)),i.setAttribute("color",new ut(t,3)),Jn=new cr(i,new ps({map:n_,size:3.2,transparent:!0,depthWrite:!1,blending:Mr,vertexColors:!0,fog:!0})),Jn.frustumCulled=!1,mt.add(Jn)}function s_(n,e){let t=J.J.lights.map(i=>[(i[0]-B.x)**2+(i[1]-B.y)**2*4+(i[2]-B.z)**2,i]).filter(i=>i[0]<16900).sort((i,s)=>i[0]-s[0]).slice(0,Is.length).map(i=>i[1]);for(let i of Is){let s=i.userData;s.src&&!t.includes(s.src)?(s.k-=n*2.5,s.k<=0&&(s.src=null)):s.src&&(s.k=Math.min(1,s.k+n*2.5))}for(let i of t)if(!Is.some(s=>s.userData.src===i)){let s=Is.find(r=>!r.userData.src);s&&(s.userData.src=i,s.userData.k=.02,s.position.set(i[0],i[1]+.4,i[2]),s.color.set(i[3]))}Is.forEach((i,s)=>{let r=i.userData;i.intensity=r.src?r.k*r.src[4]*(r.src[5]==="glow"?60:r.src[5]==="magic"?130:120*(.9+.1*Math.sin(e*9+s*2)*Math.sin(e*5.3+s)))*Ge.bright:0})}var Ec=(n,e,t,i,s,r=s,a=s,o=0,c=0)=>Zg.compose(Dn.set(n,e,t),Jg.setFromEuler(jg.set(o,i,c)),Kg.set(s,r,a));function tf(n,e,t){Ps.begin();for(let i of J.J.props){if(Math.abs(i.x-n)>t||Math.abs(i.z-e)>t||et!=="walk"&&(i.t==="web"||i.t==="stalactite"))continue;let s=i.s||1;Ps.add(i._k||=Wu(i),()=>Xu(i),i.t==="column"?Ec(i.x,i.y,i.z,i.r,s,1,s):Ec(i.x,i.y,i.z,i.r,s))}Ps.end()}var r_=n=>n.m.k==="relief"?1:n.m.k==="mosaic"?.97:.94;function Lc(n){n.mesh&&(mt.remove(n.mesh),n.mesh.material.map.dispose(),n.mesh.material.dispose(),n.mesh.geometry.dispose(),n.mesh=null)}function a_(n,e,t){let i=et==="walk"?85:0,s=0;for(let r of $o){let a=Math.hypot(r.m.x-n,r.m.z-e);if(r.mesh)a>i+40&&Lc(r);else if(a<i&&s<t){s++;let o=r.m,c=Math.min(40,512/Math.max(o.w,o.h)*(o.w>14?1.7:1)),h=$u(o,Math.round(o.w*c),Math.round(o.h*c)),l=new Ei(h);l.colorSpace=Ut,l.anisotropy=4;let u=new wi(o.w,o.h);o.f&&u.rotateX(-Math.PI/2),r.mesh=new Et(u,new bn({map:l,transparent:!0,opacity:r_(r),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,depthWrite:!1})),r.mesh.position.set(o.x,o.y,o.z),r.mesh.rotation.y=o.r,r.mesh.renderOrder=1,mt.add(r.mesh)}}return s}var wc=new bn({vertexColors:!0}),uf=7.6,o_={};function l_(n){let e=new Vt,t=n.w+1,i=n.H+.3,s=new In(t,i,1.6),r=s.attributes.position,a=s.attributes.normal,o=s.attributes.uv,c=J.J.mats[n.mat]||"ashlar";for(let d=0;d<r.count;d++)o.setXY(d,(Math.abs(a.getX(d))>.5?r.getZ(d):r.getX(d))*8,(r.getY(d)+i/2+n.y-J.J.elev)*8);let h=new De(`rgb(${(n.tint||[150,140,120]).join(",")})`),l=o_[c+h.getHexString()]||=new bn({map:xc(c),color:h}),u=new Vt,f=new Et(s,l);if(f.position.y=i/2,u.add(f),n.leaf=[u],e.add(u),Ge.gm){let d=ff("S","Secret door","#ffb35c");d.position.y=5,d.scale.multiplyScalar(.6),d.material.depthTest=!1,e.add(d)}return e.position.set(n.x,n.y,n.z),e.rotation.y=n.r,e}var Ui=[];function ff(n,e,t="#f4e2b8"){let i=document.createElement("canvas"),s=i.getContext("2d");i.width=512,i.height=144,s.fillStyle="rgba(21,16,12,.86)",s.strokeStyle=t,s.lineWidth=5,s.beginPath(),s.roundRect(4,4,504,136,22),s.fill(),s.stroke(),s.textAlign="center",s.fillStyle=t,s.font="600 56px Georgia,serif",s.fillText(n,256,64,480),s.font="34px Georgia,serif",s.fillStyle="#e2d5b8",s.fillText(e,256,114,480);let r=new Ei(i);r.colorSpace=Ut;let a=new ar(new fs({map:r,transparent:!0,depthWrite:!1,fog:!0}));return a.scale.set(5.4,1.52,1),a.renderOrder=3,a}var df=n=>{n.removeFromParent(),n.material.map.dispose(),n.material.dispose()};function pf(){for(let n of Ui)n&&df(n);Ui=[]}function mf(n){let e=n.q[1]>n.p[1]+5,t=n.q[1]<n.p[1]-5,i=n.to===J.key?null:qt.find(s=>s.k===n.to);return[`${e?"\u25B2 ":t?"\u25BC ":""}${i?Dc(i):"This level"}`,i?i.n.split(" \xB7 ")[1]||i.n:n.n]}function c_(){J.J.links.forEach((n,e)=>{let t=Math.hypot(n.p[0]-B.x,n.p[2]-B.z),i=et==="walk"&&t<80&&Math.abs(n.p[1]-B.y)<25;if(i&&!Ui[e]){let s=J.settle(n.p[0],n.p[1],n.p[2],12),r=Ui[e]=ff(...mf(n));r.position.set(n.p[0],(s?s.y:n.p[1])+6.6,n.p[2]),mt.add(r)}else!i&&Ui[e]&&(df(Ui[e]),Ui[e]=null)})}function h_(n){if(n.t===3)return l_(n);let e=new Vt,t=n.w,i=Math.min(n.t===1?10:uf,n.H-.3),s=1.5,r=["#8d8474","#b9bcc4","#666d58","#8a8172"][n.t],a=new Zn;n.H>i+.2&&a.box(r,t+.8,n.H-i+.3,s,0,i,0);for(let c of[-1,1])a.box(r,.5,i,s+.25,c*(t/2+.1),0,0);n.t!==3&&a.box(r,t+1.2,.5,s+.3,0,i-.1,0),e.add(new Et(a.geo(),wc));let o=n.t===1?2:1;n.leaf=[];for(let c=0;c<o;c++){let h=new Zn,l=t/o;if(n.t===0){h.box("#6e4a2a",l-.1,i-.1,.3,l/2,.05,0);for(let d=1;d<5;d++)h.box("#4e3420",.06,i-.1,.34,l*d/5,.05,0);for(let d of[1.2,i-1.8])h.box("#4a4c50",l-.3,.35,.4,l/2,d,0);h.ring("#4a4c50",.3,.07,l-.6,3.4,.26,0,0,8),h.ring("#4a4c50",.3,.07,l-.6,3.4,-.26,0,0,8)}else n.t===1?(h.box("#9aa0ac",l,i-.1,.5,l/2,.05,0),h.box("#7f8694",l*.7,i*.28,.6,l/2,i*.1,0),h.box("#7f8694",l*.7,i*.28,.6,l/2,i*.58,0)):h.box(n.t===3?"#8f8674":"#5c6650",l-.06,i-.06,.7,l/2,.03,0);let u=new Et(h.geo(),wc),f=new Vt;f.add(u),c&&(f.scale.x=-1,u.material=gf),f.position.x=c?t/2:-t/2,e.add(f),n.leaf.push(f)}return e.position.set(n.x,n.y,n.z),e.rotation.y=n.r,e}var gf=wc.clone();gf.side=ln;function nf(n,e,t,i){for(let s of Nn){let r=Math.hypot(s.x-e,s.z-t);if(r>i+25){s.obj&&(mt.remove(s.obj),s.obj.traverse(c=>{c.isSprite?(c.material.map.dispose(),c.material.dispose()):c.geometry?.dispose()}),s.obj=null);continue}if(r<i&&!s.obj&&mt.add(s.obj=h_(s)),!s.obj)continue;let a=s.t===3?s.open:et==="walk"&&r<8&&Math.abs(s.y-B.y)<8;if(!a&&s.t!==3){for(let c of Fs.groups)if(Math.hypot(c.x-s.x,c.z-s.z)<8){a=!0;break}}s.k+=(a?1:-1)*n*(s.t?1.1:1.8),s.k=Math.min(1,Math.max(0,s.k));let o=s.k*s.k*(3-2*s.k);s.leaf.forEach((c,h)=>{s.t===0?c.rotation.y=-o*1.65:s.t===1?c.position.x=(h?1:-1)*(s.w/2+o*s.w*.46):c.position.y=-o*(s.t===3?s.H+.4:uf)*.985})}}function sf(n,e,t,i){Ls.begin();let s=0,r=(a,o,c,h,l,u,f,d,m,_,g)=>{let p=/petrif/i.test(o),E=`${a}|${(o||"").slice(0,40)}|${c%3}`,S=l,x=0,T=0;p||(m||a==="fish"?S+=(a==="fish"?.2:5.2)+Math.sin(n*1.7+_)*.5:a==="ghost"?S+=Math.sin(n+_)*.3:g?(S+=Math.abs(Math.sin(n*6+_))*.14,x=Math.sin(n*6+_)*.035):(x=Math.sin(n*1.1+_)*.012,T=Math.sin(n*.8+_*2)*.012,f+=Math.sin(n*.35+_)*.1)),Ls.add(E,()=>Hu(a,o,c%3),Ec(h,S,u,f,d,d*(p||g?1:1+Math.sin(n*1.6+_)*.008),d,T,x)),s++};for(let a of J.J.npcs)Math.abs(a[0]-e)<i&&Math.abs(a[2]-t)<i&&r(a[4],a._n??=a[6]||u_(a),a[9],a[0],a[1],a[2],a[3],a[5],a[8],a[9],!1);for(let[a,o,c,h,l,u]of Fs.each())Math.abs(a-e)<i&&Math.abs(c-t)<i&&r(l.u.a,l.u.n,l.seed,a,o,c,h,l.s,l.u.f,l.seed*2+l.s*9,u.move);return Ls.end(),s}var u_=n=>{let e=J.J.npcs.indexOf(n);for(let t=e;t>=0;t--)if(J.J.npcs[t][7]===n[7]&&J.J.npcs[t][4]===n[4]&&J.J.npcs[t][6])return J.J.npcs[t][6];return""},Ct={f:0,s:0,run:!1,keys:new Set},Zo={column:1,statue:1.6,altar:2.4,sarcophagus:2.4,throne:1.8,fountain:3.6,well:2.4,obelisk:1.4,table:1.7,bookcase:1.4,cabinet:1.2,machine:1.8,tank:1.7,forge:2,cauldron:1.2,brazier:.8,pedestal:1,basin:1.4,barrel:.9,crate:1.2,cage:2.2,tent:0,orb:.8,tree:1.2};function Tc(n,e){let t=J.at(B.p,n,e);if(!t)return"wall";let i=t.h,s=t.f,r=J.at(B.p,B.x,B.z,f_),a=r?r.f:0,o=i-B.y;if(Math.abs(o)>((s|a)&4?13:$g))return o;for(let c=0;c<8;c++)if(!J.at(B.p,n+Math.cos(c*.785)*Qu,e+Math.sin(c*.785)*Qu,_f))return"wall";for(let c of Nn)if(c.t===3&&!c.open&&Math.abs(c.y-B.y)<6){let h=n-c.x,l=e-c.z,u=Math.cos(c.r),f=Math.sin(c.r),d=h*u-l*f,m=h*f+l*u;if(Math.abs(d)<c.w/2+.5&&Math.abs(m)<1.5){let _=(B.x-c.x)*f+(B.z-c.z)*u;if(Math.abs(m)<Math.abs(_))return"secret"}}return{h:i}}var f_={},_f={};function d_(n,e){return n.filter(t=>Math.abs(t.x-B.x)<e&&Math.abs(t.z-B.z)<e)}var xf=[];function p_(n){let e=Ct.f+(Ct.keys.has("w")?1:0)-(Ct.keys.has("s")?1:0),t=Ct.s+(Ct.keys.has("d")?1:0)-(Ct.keys.has("a")?1:0);Ct.keys.has("q")&&(B.yaw+=n*1.9),Ct.keys.has("e")&&(B.yaw-=n*1.9);let i=Math.hypot(e,t);Ie.moving=i>.05;let s=null;if(i>.05){let r=J.at(B.p,B.x,B.z),a=(Ct.run||i>.97&&Ct.touch?17:10.5)*Math.min(1,i)*(r&&r.f&1?.6:1),o=(-Math.sin(B.yaw)*e+Math.cos(B.yaw)*t)/i*a*n,c=(-Math.cos(B.yaw)*e-Math.sin(B.yaw)*t)/i*a*n,h=Math.max(1,Math.ceil(Math.hypot(o,c)/.4));for(let l=0;l<h;l++){let u=B.x+o/h,f=B.z+c/h;for(let _ of xf){let g=(_.t==="column"?_.s||1:Zo[_.t])+.75,p=u-_.x,E=f-_.z,S=Math.hypot(p,E);S<g&&S>.01&&Math.abs(_.y-B.y)<5&&Math.hypot(B.x-_.x,B.z-_.z)>S-.001&&(u=_.x+p/S*g,f=_.z+E/S*g)}let d=Tc(u,f);if(typeof d=="object"){B.x=u,B.z=f,B.y=d.h;continue}typeof d=="number"&&(s=[d,u,f]);let m=!1;for(let[_,g]of Math.abs(o)>Math.abs(c)?[[u,B.z],[B.x,f]]:[[B.x,f],[u,B.z]])if(d=Tc(_,g),typeof d=="object"){B.x=_,B.z=g,B.y=d.h,m=!0;break}if(!m)break}}B.eye+=(B.y+Cc-B.eye)*Math.min(1,n*9),s?Ie.ledge={dy:s[0],x:s[1],z:s[2],t:3}:Ie.ledge&&(Ie.ledge.t-=n)<=0&&(Ie.ledge=null)}function m_(){let n=null,e=9;for(let t of J.J.links){let i=Math.hypot(t.p[0]-B.x,t.p[2]-B.z);if(i<e&&Math.abs(t.p[1]-B.y)<25){e=i;let s=t.q[1]>t.p[1]+5,r=t.q[1]<t.p[1]-5,a=qt.find(o=>o.k===t.to);n={id:"L"+t.n+t.p,text:`${s?"Go up":r?"Go down":"Go on"} to ${t.to===J.key?t.n:Dc(a)}`,go:()=>t.to===J.key?Jo(t.q):Oi(t.to,t.q)}}}if(!n&&Ge.gm)for(let t of Nn)t.t===3&&!t.open&&Math.hypot(t.x-B.x,t.z-B.z)<5.5&&Math.abs(t.y-B.y)<6&&(n={id:"S"+t.x,text:"Open the secret door",go:()=>{t.open=!0,(Ge.seen[J.key].open||=[]).push(t.id),Ns()}});if(!n&&Ie.ledge){let t=Ie.ledge;n={id:"C"+Math.round(t.x)+Math.round(t.z),text:`Climb ${t.dy>0?"up":"down"} ${Math.round(Math.abs(t.dy))} ft`,go:()=>{let i=J.settle(t.x+(t.x-B.x)*3,B.y+t.dy,t.z+(t.z-B.z)*3,8);if(i){let s=B.yaw;Fr(i),B.yaw=s}Ie.ledge=null}}}if(!n&&J){let t=g_().find(i=>Math.hypot(i.x-B.x,i.z-B.z)<7&&i.p===B.p);t&&(n={id:"H"+t.x,text:Ge.gm?t.text:t.text.replace(/ to .*/,""),go:()=>Jo(t.to)})}Sc=n,$e.prompt(n?.text||null)}var Dc=n=>(n?.n||"").split(" \xB7 ")[0],Jo=n=>{let e=J.settle(n[0],n[1],n[2],40);e&&Fr(e)},g_=()=>J._h||=(qt.find(n=>n.k===J.key)?.h||[]).map(n=>({...n,p:J.pieces[n.p]}));Ie.act=()=>Sc&&Sc.go();function __(){let n=Ge.seen[J.key]||={rooms:[],c:""};Ds=new Set(n.c?n.c.split(","):[]),Array.isArray(n.rooms)||(n.rooms=[])}var Ac=()=>J.J.sky?16:8;function x_(){let n=J.at(B.p,B.x,B.z);if(!n)return;let e=J.pieces.indexOf(B.p),t=!1,i=(u,f)=>{let d=`${e}.${Math.floor((u-B.p.x)/Ac())}.${Math.floor((f-B.p.z)/Ac())}`;Ds.has(d)||(Ds.add(d),t=!0)},s=Nn.filter(u=>u.t===3&&!u.open&&Math.hypot(u.x-B.x,u.z-B.z)<52),r=(u,f)=>s.some(d=>{let m=Math.cos(d.r),_=Math.sin(d.r),g=(u-d.x)*m-(f-d.z)*_,p=(u-d.x)*_+(f-d.z)*m,E=(B.x-d.x)*_+(B.z-d.z)*m;return Math.abs(g)<d.w/2+2&&(Math.abs(p)<2||p*E<0&&Math.abs(p)<6)});i(B.x,B.z);let a=J.J.sky,o=a?40:24,c=a?140:44,h=a?8:4;for(let u=0;u<o;u++){let f=u/o*6.283;for(let d=4;d<c;d+=h){let m=B.x+Math.cos(f)*d,_=B.z+Math.sin(f)*d;if(!J.at(B.p,m,_,_f)||r(m,_))break;i(m,_)}}for(let u of J.J.links)if(Math.hypot(u.p[0]-B.x,u.p[2]-B.z)<14&&Math.abs(u.p[1]-B.y)<25){let f=Ge.seen[J.key].stairs||=[],d=mf(u).join(" ");f.some(m=>m.n===d&&m.p[0]===u.p[0])||(f.push({n:d,p:u.p}),Ie.dirty=!0)}t&&(Ge.seen[J.key].c=[...Ds].join(","),Ie.dirty=!0);let l=n.reg[3]?-1:n.room;l!==cn&&!(l<0&&cn>=0&&Math.hypot(J.rooms[cn].cx-B.x,J.rooms[cn].cz-B.z)<14)&&(cn=l,l>=0?Nc(l):$e.leave())}var Uc=n=>{let e=n.t||"Unnamed room";return Ge.gm?e:/secret|hidden|conceal|trap|false|fake|illus|ambush|disguis|decoy|lair|nest|den\b|treasur|wight|wraith|ghoul|ghost|zombie|undead|demon|dragon|wyrm|troll|goblin|ogre|giant|golem|spider|beast|monster|guard/i.test(e)?/cave|tunnel|cavern/i.test(e)?"Unmarked cave":"Unmarked chamber":e.replace(/\s*\(.*$|[,;:]? (with|leading|leads|containing|guarded)\b.*$|:.*$/i,"").trim()||"Unmarked chamber"};Ie.title=Uc;var y_=n=>({...n,t:Uc(n)});function Nc(n){let e=J.rooms[n],t=Ge.seen[J.key],i=!t.rooms.includes(e.id);i&&(t.rooms.push(e.id),Ie.dirty=!0),$e.banner(Uc(e),`${qt.find(s=>s.k===J.key).n}, ${hf().toLowerCase()}`,i),$e.card(y_(e),Ic[e.id]||yf(n),Ge.gm?Us[e.id]:null,i,!1,!0),$e.count(t.rooms.length,J.rooms.length)}var rf={bench:"benches",torch:"torches",bookcase:"bookcases",niche:"niches",shelf:"shelves",trash:"litter",reeds:"reeds",rubble:"rubble",bones:"bones",corpse:"corpses",coins:"coins",straw:"straw",lichen:"lichen",coral:"coral",manacles:"manacles",dais:"daises",sarcophagus:"sarcophagi",web:"webs"},v_=new Set(["trash","rubble","bones","coins","straw","lichen","coral","manacles","reeds"]),M_=n=>`${n.a>9e3?"A wide stretch":n.a>2500?"A stretch":"A small patch"} of open ground in the ruined city.`,b_={set:"Set",thoth:"Thoth",heqet:"Heqet",geom:"patterns",magic:"magical signs",woman:"women",sea:"the sea",sun:"the sun",moon:"the moon",feast:"a feast",hand:"hands",ibis:"ibises",croc:"crocodiles",building:"buildings"},af={paint:"Wall paintings",mosaic:"Mosaics",relief:"Carved reliefs",graffiti:"Graffiti"},of=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;function yf(n){if(!J._in){J._in=J.rooms.map(()=>new Map);for(let c of J.J.props)for(let h of J.pieces){let l=J.at(h,c.x,c.z);if(l&&Math.abs(l.h-c.y)<2){if(l.room>=0){let u=J._in[l.room];u.set(c.t,(u.get(c.t)||0)+1)}break}}}let e=J.rooms[n],t=[],i=e.a>3500?"huge ":e.a>1400?"large ":e.a<220?"small ":"";if(e.o&&t.push(M_(e)),!e.st&&!e.o)return"";let s=e.st==="cave"?`${i}cave`:`${i}${{pebbled:"pebble-walled",fused:"smooth white",dark:"dark stone",carved:"carved"}[e.st]||"stone"} chamber`;e.o||t.push(`${/^[aeiou]/i.test(s)?"An":"A"} ${s}, about ${Math.round(e.h)} feet high.`);let r=[...J._in[n]].map(([c,h])=>v_.has(c)?rf[c]:h===1?`${/^[aeiou]/.test(c)?"an":"a"} ${c}`:`${h>6?"many":["","","two","three","four","five","six"][h]} ${rf[c]||c+"s"}`);r.length&&t.push(`It holds ${of(r.slice(0,8))}.`);let a=new Map;for(let c of J.J.murals)if(c.room===n){let h=a.get(c.k)||a.set(c.k,new Set).get(c.k);c.m.forEach(l=>h.add(b_[l]||`${l}s`))}for(let[c,h]of a)t.push(h.size?`${af[c]} show ${of([...h].slice(0,5))}.`:`${af[c]} ${c==="graffiti"?"covers":"cover"} the walls.`);let o=[...new Set(J.J.npcs.filter(c=>c[7]===n&&c[6]).map(c=>c[6]))];return o.length&&Ge.gm&&t.push(`Here: ${o.slice(0,5).join("; ")}.`),t.join(" ")}function S_(n){if(Wo[n])return Wo[n];let e=J.pieces[n],t=Math.round(1/e.cell),i=Math.floor(e.w/t),s=Math.floor(e.h/t),r=[92,134,150],a=document.createElement("canvas");a.width=i,a.height=s;let o=a.getContext("2d"),c=o.createImageData(i,s),h=c.data;for(let l=0;l<s;l++)for(let u=0;u<i;u++){let f=(l*e.w+u)*t,d=e.reg[f];if(!d){if(e.fl[f]&1){let S=(l*i+u)*4;h[S]=r[0],h[S+1]=r[1],h[S+2]=r[2],h[S+3]=255}continue}let m=J.regs[d-1],_=e.fl[f],g=(l*i+u)*4,p=!(e.reg[f-1]&&e.reg[f+t]&&e.reg[f-e.w]&&e.reg[f+t*e.w]),E=p?[52,38,26]:_&1?[84,122,134]:_&4?[160,128,84]:J.J.sky&&m[4]?[170,178,128]:m[5]===1?[176,156,128]:m[3]?[196,180,148]:[222,207,172];h[g]=E[0],h[g+1]=E[1],h[g+2]=E[2],h[g+3]=255}return o.putImageData(c,0,0),Wo[n]=a}function vf(n,e){let t=J.pieces.indexOf(B.p),i=B.p,s=n.getContext("2d"),r=n.width,a=n.height,o=(e?Ie.mapZoom||3:2.2*(r/240))*(J.J.sky?.4:1),c=Ac();s.setTransform(1,0,0,1,0,0),s.globalCompositeOperation="source-over",s.clearRect(0,0,r,a);let h=(e&&Ie.mapAt?Ie.mapAt[0]:B.x)-i.x,l=(e&&Ie.mapAt?Ie.mapAt[1]:B.z)-i.z;if(s.setTransform(o,0,0,o,r/2-h*o,a/2-l*o),!(Ge.gm&&Ge.fullmap)){s.beginPath();let m=h-r/o/2-c,_=h+r/o/2+c,g=l-a/o/2-c,p=l+a/o/2+c;for(let E=Math.floor(g/c);E*c<p;E++)for(let S=Math.floor(m/c);S*c<_;S++)Ds.has(`${t}.${S}.${E}`)&&s.rect(S*c-.1,E*c-.1,c+.2,c+.2);s.fillStyle="#000",s.fill(),s.globalCompositeOperation="source-in"}s.imageSmoothingEnabled=o<2,s.drawImage(S_(t),0,0),s.globalCompositeOperation="source-over";let f=new Set(Ge.seen[J.key].rooms);if(e){s.setTransform(1,0,0,1,0,0),s.textAlign="center",s.font=`600 ${Math.max(11,Math.min(20,o*4.4))}px Georgia,serif`;for(let m of J.rooms){if(J.pieces[m.p]!==i||!(Ge.gm&&Ge.fullmap||f.has(m.id)))continue;let _=r/2+((m.cx??m.x)-i.x-h)*o,g=a/2+((m.cz??m.z)-i.z-l)*o;if(_<0||g<0||_>r||g>a)continue;s.lineWidth=3,s.strokeStyle="rgba(240,228,196,.9)";let p=m.id.replace(/^.*-/,"");s.strokeText(p,_,g),s.fillStyle="#5a1f16",s.fillText(p,_,g)}for(let m of J.J.links){let _=r/2+(m.p[0]-i.x-h)*o,g=a/2+(m.p[2]-i.z-l)*o;!(Ge.gm&&Ge.fullmap)&&!Ds.has(`${t}.${Math.floor((m.p[0]-i.x)/c)}.${Math.floor((m.p[2]-i.z)/c)}`)||(s.fillStyle="#b8641e",s.beginPath(),s.arc(_,g,5,0,7),s.fill())}}if(e&&Ge.gm){s.setTransform(1,0,0,1,0,0),s.font="700 14px Georgia,serif",s.textAlign="center";for(let m of Nn)if(m.t===3){let _=r/2+(m.x-i.x-h)*o,g=a/2+(m.z-i.z-l)*o;s.fillStyle="#7a1fa0",s.beginPath(),s.arc(_,g,8,0,7),s.fill(),s.fillStyle="#fff",s.fillText("S",_,g+5)}}s.setTransform(1,0,0,1,r/2+(B.x-i.x-h)*o,a/2+(B.z-i.z-l)*o),s.rotate(-B.yaw);let d=e?1.5:r/240;s.scale(d,d),s.fillStyle="#c8321e",s.strokeStyle="#fff4d8",s.lineWidth=1.5,s.beginPath(),s.moveTo(0,-8),s.lineTo(6,7),s.lineTo(0,3.5),s.lineTo(-6,7),s.closePath(),s.fill(),s.stroke()}var Kt=null,E_=[];async function di(n){Ge.gm||(n="walk"),n!=="walk"&&pf(),et=n;let e=n!=="walk";document.body.dataset.mode=n,document.pointerLockElement&&document.exitPointerLock(),J&&(J.group.visible=n!=="all",J.ceil.visible=n==="walk"),Jn&&(Jn.visible=n==="walk");let t=!e&&J?.J.sky;if(mt.fog.density=e?0:t?.0017:.011,mt.fog.color.copy(t?ju:qo),mt.background.copy(t?ju:qo),Dr.visible=!e,Is.forEach(i=>{i.visible=!e}),Yo.intensity=e?3:t?2.7:0,Nr.intensity=e?4.6:1.05*Ge.bright,Xt.far=e?9e3:t?2600:420,Xt.near=e?2:t?.5:.25,Xt.fov=e?45:72,Xt.updateProjectionMatrix(),Un[0]=1e9,n==="god"){Ae.x=B.x,Ae.y=B.y,Ae.z=B.z,Ae.d=Math.min(Ae.d,420);for(let i of $o)Lc(i)}if(n==="all"){Ps.begin(),Ps.end(),Ls.begin(),Ls.end();for(let r of Nn)r.obj&&(mt.remove(r.obj),r.obj=null);Kt||await w_();let i=new en().setFromObject(Kt),s=i.getCenter(new L);Ae.x=s.x,Ae.y=s.y,Ae.z=s.z,Ae.d=i.getSize(Dn).length()*(innerWidth<innerHeight?1.15:.75),Ae.po=1.05}else Kt&&(Kt.visible=!1);n==="all"&&Kt&&(Kt.visible=!0),n==="all"&&(Yo.intensity=1.6,Nr.intensity=1.5),$e.mode(n),Fc(0)}async function w_(){let n=await(await fetch("data/overview.bin")).arrayBuffer(),e=new Uint8Array(n);e[0]===31&&e[1]===139&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let t=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,t)));Kt=new Vt,E_=[],i.forEach((s,r)=>{let a=new Rt;a.setAttribute("position",new bt(new Int16Array(n,4+t+s.v[0],s.v[1]),3)),a.setIndex(new bt(new Uint32Array(n,4+t+s.i[0],s.i[1]),1)),a.computeBoundingSphere();let o=new Et(a,new bn({color:new De().setHSL(r*.137%1,.38,.58),flatShading:!0,side:ln}));o.userData.key=s.k,o.userData.c=s.c,Kt.add(o)}),mt.add(Kt)}var Lr=new vr;function Mf(n,e){Lr.setFromCamera(new Fe(n/innerWidth*2-1,1-e/innerHeight*2),Xt);let t=Lr.ray.origin,i=Lr.ray.direction;if(et==="all"){let r=Lr.intersectObjects(Kt.children)[0];if(r){let a=r.object.userData.key;$e.pickLevel(qt.find(o=>o.k===a),()=>{et="god",a===J.key?di("god"):Oi(a)})}return}let s=null;for(let r of J.pieces)for(let a=0,o=1;a<3e3;a+=2){let c=t.x+i.x*a,h=t.y+i.y*a,l=t.z+i.z*a,u=J.at(r,c,l);if(u){if(h<=u.h+.2&&o>0){(!s||a<s.t)&&(s={t:a,x:c,y:u.h,z:l,room:u.room,p:r});break}o=h-u.h}if(h<-3500)break}if(!s)return $e.card(null);if(Ie.pick=s,s.room>=0){let r=J.rooms[s.room];$e.card(r,Ic[r.id]||yf(s.room),Ge.gm?Us[r.id]:null,!1,!0)}else $e.card({id:"",t:"Passage"},"",null,!1,!0)}Ie.walkHere=()=>{let n=Ie.pick;if(n){let e=J.settle(n.x,n.y,n.z,14);e&&(Fr(e),di("walk"))}};Ie.goRoom=async(n,e)=>{let t=()=>{let i=J.rooms.find(r=>r.id===e);if(!i)return;let s=J.settle(i.cx??i.x,i.y,i.cz??i.z,25);s&&Fr(s),cn=-2,et!=="walk"&&(et="god",di("god"),Ae.d=150)};if(J.key!==n){let i=qt.find(s=>s.k===n).r.find(s=>s[0]===e);await Oi(n,i&&[i[2],i[3],i[4]])}t()};var T_=se("labels"),Go=[];function A_(){let n=[];if(et==="god"&&J){for(let r of J.rooms)n.push([r.cx??r.x,r.y+9,r.cz??r.z,r.id.replace(/^.*-/,""),"r",r.t]);if(Ie.showMobs!==!1){for(let r of J.J.npcs)r[6]&&n.push([r[0],r[1]+9*r[5],r[2],r[6],"n"]);for(let r of Fs.groups)n.push([r.x,r.y+11,r.z,r.name,"w"])}}else if(et==="all"&&Kt)for(let r of Kt.children)n.push([...r.userData.c,Dc(qt.find(a=>a.k===r.userData.key)),"l"]);let e=0,t=[],i=innerWidth,s=innerHeight;for(let r of["l","w","r","n"])for(let a of n){if(a[4]!==r||e>=(fi?70:130)||(Dn.set(a[0],a[1],a[2]),et==="god"&&Dn.distanceTo(Xt.position)>(r==="n"?230:900))||(Dn.project(Xt),Dn.z>1||Math.abs(Dn.x)>1||Math.abs(Dn.y)>1))continue;let o=(Dn.x+1)/2*i,c=(1-Dn.y)/2*s,h=r==="r"&&Ae.d<190,l=h&&a[5]?`${a[3]} ${a[5]}`:a[3],u=Math.min(190,l.length*(r==="l"?7.6:6.6))/2+3;if(c<96||t.some(d=>Math.abs(d[0]-o)<d[2]+u&&Math.abs(d[1]-c)<15))continue;t.push([o,c,u]);let f=Go[e];f||(f=document.createElement("span"),T_.append(f),Go.push(f)),e++,f._t!==l&&(f.textContent=f._t=l),f.className=a[4],f.style.transform=`translate(${o.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-50%)`,f.hidden=!1}for(let r=e;r<Go.length;r++)Go[r].hidden=!0}var ui=0,bc=0;function Fc(n){if(!J)return;ui+=n;let e=innerWidth,t=innerHeight;if((tn._w!==e||tn._h!==t)&&(tn._w=e,tn._h=t,Ur.setSize(e,t,!1),Xt.aspect=e/t,Xt.updateProjectionMatrix()),Fs.step(n,B.x,B.z),et==="walk"){Math.hypot(B.x-Un[0],B.z-Un[1])>14&&(Un=[B.x,B.z],tf(B.x,B.z,ef()),xf=d_(J.J.props,40).filter(r=>Zo[r.t])),p_(n),a_(B.x,B.z,n?1:99),nf(n,B.x,B.z,150),sf(ui,B.x,B.z,ef()*.8),s_(n||1,ui);let i=Ie.moving?Math.sin(ui*9)*.07:0;Xt.position.set(B.x,B.eye+i,B.z),Xt.rotation.set(B.pitch,B.yaw,0),Dr.position.set(B.x+Math.cos(B.yaw)*1.1-Math.sin(B.yaw)*.6,B.eye-.2,B.z-Math.sin(B.yaw)*1.1-Math.cos(B.yaw)*.6),Dr.intensity=112*Ge.bright*(.96+.04*Math.sin(ui*11)*Math.sin(ui*4.1)),Nr.intensity=(J.J.sky?2.1:1.05)*Ge.bright,J.J.sky&&(Dr.intensity=0);let s=cn>=0&&J.rooms[cn];s&&(s.lit||s.glow)&&(Nr.intensity*=2.1),Jn.material.size=3+Math.sin(ui*13)*.3,bc+=n,(bc>.2||!n)&&(bc=0,c_(),x_(),m_(),vf(se("mini"),!1))}else R_(),et==="god"&&((Un[0]===1e9||Math.hypot(Ae.x-Un[0],Ae.z-Un[1])>60)&&(Un=[Ae.x,Ae.z],tf(Ae.x,Ae.z,fi?260:500)),sf(ui,Ae.x,Ae.z,fi?260:500),nf(n,Ae.x,Ae.z,fi?200:400));Ur.render(mt,Xt),et!=="walk"&&A_()}function R_(){Ae.po=Math.min(1.5,Math.max(.08,Ae.po)),Ae.d=Math.min(8e3,Math.max(25,Ae.d));let n=Math.sin(Ae.po);Xt.position.set(Ae.x+Math.sin(Ae.az)*n*Ae.d,Ae.y+Math.cos(Ae.po)*Ae.d,Ae.z+Math.cos(Ae.az)*n*Ae.d),Xt.lookAt(Ae.x,Ae.y,Ae.z)}Ie.render=Fc;Ie.openLevel=Oi;Ie.setMode=di;Ie.drawMap=vf;Ie.loadGM=Pc;Ie.setGM=async n=>{Ge.gm=n,Ns(),document.body.dataset.role=n?"gm":"player";for(let e of Nn)e.obj&&(mt.remove(e.obj),e.obj=null);!n&&et!=="walk"&&di("walk"),n&&await Pc(),cn>=0&&et==="walk"&&Nc(cn)};Ie.travel=async(n,e)=>{n!==J.key?await Oi(n,e):Jo(e),et!=="walk"&&(et="god",di("god"))};Ie.enter=()=>{cn>=0&&et==="walk"&&Nc(cn)};Ie.save=Ns;Ie.jump=Jo;Ie.tap=Mf;Ie.can=Tc;Ie.scene=mt;Ie.cam=Xt;Ie.ray=Lr;Ie.counts=()=>({info:Ur.info.render,doors:Nn.length});var lf=0;Ie.run=!0;function bf(n){let e=Math.min(.05,(n-lf)/1e3||0);lf=n,Ie.run&&!Xo&&!document.hidden&&Fc(e),requestAnimationFrame(bf)}setInterval(()=>{Ie.dirty&&(Ie.dirty=!1,Ge.pos=[B.x,B.y,B.z],Ns())},4e3);addEventListener("pagehide",()=>{Ge.pos=[B.x,B.y,B.z],Ns()});var Fi=new Map,Rc=se("stick"),Sf=se("nub"),Oc=0,Ni=null,C_=(n,e)=>{let t=Ae.d*.0011,i=Math.cos(Ae.az),s=Math.sin(Ae.az);Ae.x-=(n*i+e*s)*t,Ae.z-=(-n*s+e*i)*t};tn.addEventListener("pointerdown",n=>{tn.setPointerCapture?.(n.pointerId);let e={x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,b:n.button,move:et==="walk"&&n.pointerType==="touch"&&n.clientX<innerWidth*.45,type:n.pointerType};e.move&&[...Fi.values()].some(t=>t.move)&&(e.move=!1),Fi.set(n.pointerId,e),Oc=Fi.size>1?99:0,Ni=null,e.move&&(Rc.hidden=!1,Rc.style.transform=`translate(${n.clientX}px,${n.clientY}px)`,Sf.style.transform=""),$e.closeMenus(),et==="walk"&&n.pointerType==="mouse"&&Ie.lock!==!1&&tn.requestPointerLock?.()?.catch?.(()=>{Ie.lock=!1})});tn.addEventListener("pointermove",n=>{if(document.pointerLockElement===tn){B.yaw-=n.movementX*.0024,B.pitch=Math.max(-1.4,Math.min(1.4,B.pitch-n.movementY*.0024));return}let e=Fi.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;if(e.x=n.clientX,e.y=n.clientY,Oc+=Math.abs(t)+Math.abs(i),et==="walk"){if(e.move){let r=e.x-e.sx,a=e.y-e.sy,o=Math.hypot(r,a),c=52;o>c&&(r*=c/o,a*=c/o),Sf.style.transform=`translate(${r}px,${a}px)`;let h=o<7?0:1;Ct.s=r/c*h,Ct.f=-a/c*h,Ct.touch=!0}else{let r=e.type==="touch"?.0062:.004;B.yaw+=t*r,B.pitch=Math.max(-1.4,Math.min(1.4,B.pitch+i*r))}return}let s=[...Fi.values()];if(s.length===2){let[r,a]=s,o=Math.hypot(r.x-a.x,r.y-a.y),c=Math.atan2(r.y-a.y,r.x-a.x),h=(r.y+a.y)/2;if(Ni){Ae.d*=Ni.d/Math.max(20,o);let l=c-Ni.an;l=Math.atan2(Math.sin(l),Math.cos(l)),Ae.az+=l,Ae.po-=(h-Ni.my)*.005}Ni={d:o,an:c,my:h}}else e.b===2||n.shiftKey?(Ae.az-=t*.006,Ae.po-=i*.005):C_(t,i)});var Ef=n=>{let e=Fi.get(n.pointerId);Fi.delete(n.pointerId),Ni=null,e&&(e.move&&(Rc.hidden=!0,Ct.f=Ct.s=0),Oc<9&&et!=="walk"&&n.type==="pointerup"&&Mf(n.clientX,n.clientY))};tn.addEventListener("pointerup",Ef);tn.addEventListener("pointercancel",Ef);tn.addEventListener("contextmenu",n=>n.preventDefault());tn.addEventListener("wheel",n=>{n.preventDefault(),et!=="walk"&&(Ae.d*=Math.exp(n.deltaY*.0012))},{passive:!1});var Ko={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"q",ArrowRight:"e",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q"};addEventListener("keydown",n=>{n.target.matches?.("input,select,textarea")||(Ko[n.code]&&(Ct.keys.add(Ko[n.code]),et==="walk"&&n.preventDefault()),Ct.run=n.shiftKey,!n.repeat&&((n.code==="KeyE"||n.code==="Enter"&&n.target===document.body)&&Ie.act(),n.code==="KeyG"&&di(et==="walk"?"god":"walk"),n.code==="KeyM"&&$e.map(),n.code==="Escape"&&$e.closeMenus()))});addEventListener("keyup",n=>{Ko[n.code]&&Ct.keys.delete(Ko[n.code]),Ct.run=n.shiftKey});addEventListener("blur",()=>Ct.keys.clear());(async()=>{try{qt=Ie.index=await(await fetch("data/index.json")).json()}catch{$e.fail("The dungeon data did not load. If you opened this file directly, serve the folder from a web server instead.");return}document.body.dataset.role=Ge.gm?"gm":"player",$e.init(Ie);let n=decodeURIComponent(location.hash.slice(1)),e=n&&qt.flatMap(t=>t.r.map(i=>[t.k,i])).find(([,t])=>t[0]===n);e?await Oi(e[0],[e[1][2],e[1][3],e[1][4]]):await Oi(qt.some(t=>t.k===Ge.level)?Ge.level:"AV",Ge.pos),Ie.ready=!0,requestAnimationFrame(bf)})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
