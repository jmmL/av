var cf=0,uc=1,hf=2;var dc=1,ff=2,qn=3,oi=0,rn=1,Xe=2,ci=0,$i=1,hi=2,pc=3,mc=4,uf=5,wi=100,df=101,pf=102,mf=103,gf=104,xf=200,_f=201,yf=202,vf=203,Oo=204,Bo=205,bf=206,Mf=207,Sf=208,wf=209,Ef=210,Tf=211,Af=212,Cf=213,Rf=214,ca=0,ha=1,fa=2,Zi=3,ua=4,da=5,pa=6,ma=7,ga=0,If=1,Pf=2,fi=0,Df=1,Lf=2,Uf=3,xa=4,Nf=5,Ff=6,Of=7;var gc=300,ns=301,is=302,_a=303,ya=304,$r=306,Ei=1e3,Mi=1001,zo=1002,hn=1003,Bf=1004;var Zr=1005;var Ke=1006,va=1007;var Yn=1008;var Mn=1009,xc=1010,_c=1011,Xs=1012,ba=1013,Li=1014,Bn=1015,ui=1016,Ma=1017,Sa=1018,qs=1020,yc=35902,vc=35899,bc=1021,Mc=1022,on=1023,Us=1026,Ys=1027,wa=1028,Ea=1029,Sc=1030,Ta=1031;var Aa=1033,Jr=33776,Kr=33777,jr=33778,Qr=33779,Ca=35840,Ra=35841,Ia=35842,Pa=35843,Da=36196,La=37492,Ua=37496,Na=37808,Fa=37809,Oa=37810,Ba=37811,za=37812,Ha=37813,Va=37814,ka=37815,Ga=37816,Wa=37817,Xa=37818,qa=37819,Ya=37820,$a=37821,Za=36492,Ja=36494,Ka=36495,ja=36283,Qa=36284,tl=36285,el=36286;var wr=2300,Ho=2301,No=2302,ic=2400,sc=2401,rc=2402;var zf=3200,Hf=3201;var nl=0,Vf=1,di="",Ne="srgb",Ji="srgb-linear",Er="linear",fe="srgb";var Yi=7680;var oc=519,kf=512,Gf=513,Wf=514,wc=515,Xf=516,qf=517,Yf=518,$f=519,Vo=35044;var Ec="300 es",Ln=2e3,Tr=2001;var ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pl=Math.PI/180,ko=180/Math.PI;function Si(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Od(n,t){return(n%t+t)%t}function Dl(n,t,e){return(1-e)*n+e*t}function Gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,l){let h=i[s+0],d=i[s+1],p=i[s+2],m=i[s+3],a=r[o+0],c=r[o+1],g=r[o+2],x=r[o+3];if(l===0){t[e+0]=h,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(l===1){t[e+0]=a,t[e+1]=c,t[e+2]=g,t[e+3]=x;return}if(m!==x||h!==a||d!==c||p!==g){let f=1-l,u=h*a+d*c+p*g+m*x,_=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let A=Math.sqrt(y),M=Math.atan2(A,u*_);f=Math.sin(f*M)/A,l=Math.sin(l*M)/A}let v=l*_;if(h=h*f+a*v,d=d*f+c*v,p=p*f+g*v,m=m*f+x*v,f===1-l){let A=1/Math.sqrt(h*h+d*d+p*p+m*m);h*=A,d*=A,p*=A,m*=A}}t[e]=h,t[e+1]=d,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,o){let l=i[s],h=i[s+1],d=i[s+2],p=i[s+3],m=r[o],a=r[o+1],c=r[o+2],g=r[o+3];return t[e]=l*g+p*m+h*c-d*a,t[e+1]=h*g+p*a+d*m-l*c,t[e+2]=d*g+p*c+l*a-h*m,t[e+3]=p*g-l*m-h*a-d*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,h=Math.sin,d=l(i/2),p=l(s/2),m=l(r/2),a=h(i/2),c=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=a*p*m+d*c*g,this._y=d*c*m-a*p*g,this._z=d*p*g+a*c*m,this._w=d*p*m-a*c*g;break;case"YXZ":this._x=a*p*m+d*c*g,this._y=d*c*m-a*p*g,this._z=d*p*g-a*c*m,this._w=d*p*m+a*c*g;break;case"ZXY":this._x=a*p*m-d*c*g,this._y=d*c*m+a*p*g,this._z=d*p*g+a*c*m,this._w=d*p*m-a*c*g;break;case"ZYX":this._x=a*p*m-d*c*g,this._y=d*c*m+a*p*g,this._z=d*p*g-a*c*m,this._w=d*p*m+a*c*g;break;case"YZX":this._x=a*p*m+d*c*g,this._y=d*c*m+a*p*g,this._z=d*p*g-a*c*m,this._w=d*p*m-a*c*g;break;case"XZY":this._x=a*p*m-d*c*g,this._y=d*c*m-a*p*g,this._z=d*p*g+a*c*m,this._w=d*p*m+a*c*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],l=e[5],h=e[9],d=e[2],p=e[6],m=e[10],a=i+l+m;if(a>0){let c=.5/Math.sqrt(a+1);this._w=.25/c,this._x=(p-h)*c,this._y=(r-d)*c,this._z=(o-s)*c}else if(i>l&&i>m){let c=2*Math.sqrt(1+i-l-m);this._w=(p-h)/c,this._x=.25*c,this._y=(s+o)/c,this._z=(r+d)/c}else if(l>m){let c=2*Math.sqrt(1+l-i-m);this._w=(r-d)/c,this._x=(s+o)/c,this._y=.25*c,this._z=(h+p)/c}else{let c=2*Math.sqrt(1+m-i-l);this._w=(o-s)/c,this._x=(r+d)/c,this._y=(h+p)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,l=e._x,h=e._y,d=e._z,p=e._w;return this._x=i*p+o*l+s*d-r*h,this._y=s*p+o*h+r*l-i*d,this._z=r*p+o*d+i*h-s*l,this._w=o*p-i*l-s*h-r*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,l=o*t._w+i*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let h=1-l*l;if(h<=Number.EPSILON){let c=1-e;return this._w=c*o+e*this._w,this._x=c*i+e*this._x,this._y=c*s+e*this._y,this._z=c*r+e*this._z,this.normalize(),this}let d=Math.sqrt(h),p=Math.atan2(d,l),m=Math.sin((1-e)*p)/d,a=Math.sin(e*p)/d;return this._w=o*m+this._w*a,this._x=i*m+this._x*a,this._y=s*m+this._y*a,this._z=r*m+this._z*a,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,l=t.z,h=t.w,d=2*(o*s-l*i),p=2*(l*e-r*s),m=2*(r*i-o*e);return this.x=e+h*d+o*m-l*p,this.y=i+h*p+l*d-r*m,this.z=s+h*m+r*p-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*o-i*h,this.z=i*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new B,Uh=new fn,Xt=class n{constructor(t,e,i,s,r,o,l,h,d){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,h,d)}set(t,e,i,s,r,o,l,h,d){let p=this.elements;return p[0]=t,p[1]=s,p[2]=l,p[3]=e,p[4]=r,p[5]=h,p[6]=i,p[7]=o,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[3],h=i[6],d=i[1],p=i[4],m=i[7],a=i[2],c=i[5],g=i[8],x=s[0],f=s[3],u=s[6],_=s[1],y=s[4],v=s[7],A=s[2],M=s[5],T=s[8];return r[0]=o*x+l*_+h*A,r[3]=o*f+l*y+h*M,r[6]=o*u+l*v+h*T,r[1]=d*x+p*_+m*A,r[4]=d*f+p*y+m*M,r[7]=d*u+p*v+m*T,r[2]=a*x+c*_+g*A,r[5]=a*f+c*y+g*M,r[8]=a*u+c*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],h=t[6],d=t[7],p=t[8];return e*o*p-e*l*d-i*r*p+i*l*h+s*r*d-s*o*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],h=t[6],d=t[7],p=t[8],m=p*o-l*d,a=l*h-p*r,c=d*r-o*h,g=e*m+i*a+s*c;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=m*x,t[1]=(s*d-p*i)*x,t[2]=(l*i-s*o)*x,t[3]=a*x,t[4]=(p*e-s*h)*x,t[5]=(s*r-l*e)*x,t[6]=c*x,t[7]=(i*h-d*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,l){let h=Math.cos(r),d=Math.sin(r);return this.set(i*h,i*d,-i*(h*o+d*l)+o+t,-s*d,s*h,-s*(-d*o+h*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Xt;function Tc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ns(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zf(){let n=Ns("canvas");return n.style.display="block",n}var Nh={};function Fs(n){n in Nh||(Nh[n]=!0,console.warn(n))}function Jf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Fh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){let n={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ji]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),n}var se=Bd();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ms,Go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ms===void 0&&(ms=Ns("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ns("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ri(e[i]/255)*255):e[i]=ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zd=0,Os=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hd=0,Fl=new B,je=class n extends ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=Ke,o=Yn,l=on,h=Mn,d=n.DEFAULT_ANISOTROPY,p=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Si(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=gc;je.DEFAULT_ANISOTROPY=1;var ce=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,d=h[0],p=h[4],m=h[8],a=h[1],c=h[5],g=h[9],x=h[2],f=h[6],u=h[10];if(Math.abs(p-a)<.01&&Math.abs(m-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(p+a)<.1&&Math.abs(m+x)<.1&&Math.abs(g+f)<.1&&Math.abs(d+c+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(d+1)/2,v=(c+1)/2,A=(u+1)/2,M=(p+a)/4,T=(m+x)/4,E=(g+f)/4;return y>v&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=T/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=T/r,s=E/r),this.set(i,s,r,e),this}let _=Math.sqrt((f-g)*(f-g)+(m-x)*(m-x)+(a-p)*(a-p));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(m-x)/_,this.z=(a-p)/_,this.w=Math.acos((d+c+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];let o=i.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Wo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ar=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),fo.subVectors(this.max,pr),gs.subVectors(t.a,pr),xs.subVectors(t.b,pr),_s.subVectors(t.c,pr),gi.subVectors(xs,gs),xi.subVectors(_s,xs),Gi.subVectors(gs,_s);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Gi.z,Gi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Gi.z,0,-Gi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Gi.y,Gi.x,0];return!Ol(e,gs,xs,_s,fo)||(e=[1,0,0,0,1,0,0,0,1],!Ol(e,gs,xs,_s,fo))?!1:(uo.crossVectors(gi,xi),e=[uo.x,uo.y,uo.z],Ol(e,gs,xs,_s,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new B,new B,new B,new B,new B,new B,new B,new B],In=new B,ho=new un,gs=new B,xs=new B,_s=new B,gi=new B,xi=new B,Gi=new B,pr=new B,fo=new B,uo=new B,Wi=new B;function Ol(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Wi.fromArray(n,r);let l=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),h=t.dot(Wi),d=e.dot(Wi),p=i.dot(Wi);if(Math.max(-Math.max(h,d,p),Math.min(h,d,p))>l)return!1}return!0}var Vd=new un,mr=new B,Bl=new B,Un=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Bl)),this.expandByPoint(mr.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qn=new B,zl=new B,po=new B,_i=new B,Hl=new B,mo=new B,Vl=new B,Bs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zl.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(po),l=_i.dot(this.direction),h=-_i.dot(po),d=_i.lengthSq(),p=Math.abs(1-o*o),m,a,c,g;if(p>0)if(m=o*h-l,a=o*l-h,g=r*p,m>=0)if(a>=-g)if(a<=g){let x=1/p;m*=x,a*=x,c=m*(m+o*a+2*l)+a*(o*m+a+2*h)+d}else a=r,m=Math.max(0,-(o*a+l)),c=-m*m+a*(a+2*h)+d;else a=-r,m=Math.max(0,-(o*a+l)),c=-m*m+a*(a+2*h)+d;else a<=-g?(m=Math.max(0,-(-o*r+l)),a=m>0?-r:Math.min(Math.max(-r,-h),r),c=-m*m+a*(a+2*h)+d):a<=g?(m=0,a=Math.min(Math.max(-r,-h),r),c=a*(a+2*h)+d):(m=Math.max(0,-(o*r+l)),a=m>0?r:Math.min(Math.max(-r,-h),r),c=-m*m+a*(a+2*h)+d);else a=o>0?-r:r,m=Math.max(0,-(o*a+l)),c=-m*m+a*(a+2*h)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(zl).addScaledVector(po,a),c}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let i=Qn.dot(this.direction),s=Qn.dot(Qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,h=i+o;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,l,h,d=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,a=this.origin;return d>=0?(i=(t.min.x-a.x)*d,s=(t.max.x-a.x)*d):(i=(t.max.x-a.x)*d,s=(t.min.x-a.x)*d),p>=0?(r=(t.min.y-a.y)*p,o=(t.max.y-a.y)*p):(r=(t.max.y-a.y)*p,o=(t.min.y-a.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(t.min.z-a.z)*m,h=(t.max.z-a.z)*m):(l=(t.max.z-a.z)*m,h=(t.min.z-a.z)*m),i>h||l>s)||((l>i||i!==i)&&(i=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,i,s,r){Hl.subVectors(e,t),mo.subVectors(i,t),Vl.crossVectors(Hl,mo);let o=this.direction.dot(Vl),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;_i.subVectors(this.origin,t);let h=l*this.direction.dot(mo.crossVectors(_i,mo));if(h<0)return null;let d=l*this.direction.dot(Hl.cross(_i));if(d<0||h+d>o)return null;let p=-l*_i.dot(Vl);return p<0?null:this.at(p/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,l,h,d,p,m,a,c,g,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,h,d,p,m,a,c,g,x,f)}set(t,e,i,s,r,o,l,h,d,p,m,a,c,g,x,f){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=l,u[13]=h,u[2]=d,u[6]=p,u[10]=m,u[14]=a,u[3]=c,u[7]=g,u[11]=x,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let a=o*p,c=o*m,g=l*p,x=l*m;e[0]=h*p,e[4]=-h*m,e[8]=d,e[1]=c+g*d,e[5]=a-x*d,e[9]=-l*h,e[2]=x-a*d,e[6]=g+c*d,e[10]=o*h}else if(t.order==="YXZ"){let a=h*p,c=h*m,g=d*p,x=d*m;e[0]=a+x*l,e[4]=g*l-c,e[8]=o*d,e[1]=o*m,e[5]=o*p,e[9]=-l,e[2]=c*l-g,e[6]=x+a*l,e[10]=o*h}else if(t.order==="ZXY"){let a=h*p,c=h*m,g=d*p,x=d*m;e[0]=a-x*l,e[4]=-o*m,e[8]=g+c*l,e[1]=c+g*l,e[5]=o*p,e[9]=x-a*l,e[2]=-o*d,e[6]=l,e[10]=o*h}else if(t.order==="ZYX"){let a=o*p,c=o*m,g=l*p,x=l*m;e[0]=h*p,e[4]=g*d-c,e[8]=a*d+x,e[1]=h*m,e[5]=x*d+a,e[9]=c*d-g,e[2]=-d,e[6]=l*h,e[10]=o*h}else if(t.order==="YZX"){let a=o*h,c=o*d,g=l*h,x=l*d;e[0]=h*p,e[4]=x-a*m,e[8]=g*m+c,e[1]=m,e[5]=o*p,e[9]=-l*p,e[2]=-d*p,e[6]=c*m+g,e[10]=a-x*m}else if(t.order==="XZY"){let a=o*h,c=o*d,g=l*h,x=l*d;e[0]=h*p,e[4]=-m,e[8]=d*p,e[1]=a*m+x,e[5]=o*p,e[9]=c*m-g,e[2]=g*m-c,e[6]=l*p,e[10]=x*m+a}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Gd)}lookAt(t,e,i){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),yi.crossVectors(i,_n),yi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),yi.crossVectors(i,_n)),yi.normalize(),go.crossVectors(_n,yi),s[0]=yi.x,s[4]=go.x,s[8]=_n.x,s[1]=yi.y,s[5]=go.y,s[9]=_n.y,s[2]=yi.z,s[6]=go.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[4],h=i[8],d=i[12],p=i[1],m=i[5],a=i[9],c=i[13],g=i[2],x=i[6],f=i[10],u=i[14],_=i[3],y=i[7],v=i[11],A=i[15],M=s[0],T=s[4],E=s[8],b=s[12],w=s[1],S=s[5],L=s[9],N=s[13],H=s[2],V=s[6],D=s[10],X=s[14],G=s[3],$=s[7],F=s[11],Z=s[15];return r[0]=o*M+l*w+h*H+d*G,r[4]=o*T+l*S+h*V+d*$,r[8]=o*E+l*L+h*D+d*F,r[12]=o*b+l*N+h*X+d*Z,r[1]=p*M+m*w+a*H+c*G,r[5]=p*T+m*S+a*V+c*$,r[9]=p*E+m*L+a*D+c*F,r[13]=p*b+m*N+a*X+c*Z,r[2]=g*M+x*w+f*H+u*G,r[6]=g*T+x*S+f*V+u*$,r[10]=g*E+x*L+f*D+u*F,r[14]=g*b+x*N+f*X+u*Z,r[3]=_*M+y*w+v*H+A*G,r[7]=_*T+y*S+v*V+A*$,r[11]=_*E+y*L+v*D+A*F,r[15]=_*b+y*N+v*X+A*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],l=t[5],h=t[9],d=t[13],p=t[2],m=t[6],a=t[10],c=t[14],g=t[3],x=t[7],f=t[11],u=t[15];return g*(+r*h*m-s*d*m-r*l*a+i*d*a+s*l*c-i*h*c)+x*(+e*h*c-e*d*a+r*o*a-s*o*c+s*d*p-r*h*p)+f*(+e*d*m-e*l*c-r*o*m+i*o*c+r*l*p-i*d*p)+u*(-s*l*p-e*h*m+e*l*a+s*o*m-i*o*a+i*h*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],h=t[6],d=t[7],p=t[8],m=t[9],a=t[10],c=t[11],g=t[12],x=t[13],f=t[14],u=t[15],_=m*f*d-x*a*d+x*h*c-l*f*c-m*h*u+l*a*u,y=g*a*d-p*f*d-g*h*c+o*f*c+p*h*u-o*a*u,v=p*x*d-g*m*d+g*l*c-o*x*c-p*l*u+o*m*u,A=g*m*h-p*x*h-g*l*a+o*x*a+p*l*f-o*m*f,M=e*_+i*y+s*v+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=_*T,t[1]=(x*a*r-m*f*r-x*s*c+i*f*c+m*s*u-i*a*u)*T,t[2]=(l*f*r-x*h*r+x*s*d-i*f*d-l*s*u+i*h*u)*T,t[3]=(m*h*r-l*a*r-m*s*d+i*a*d+l*s*c-i*h*c)*T,t[4]=y*T,t[5]=(p*f*r-g*a*r+g*s*c-e*f*c-p*s*u+e*a*u)*T,t[6]=(g*h*r-o*f*r-g*s*d+e*f*d+o*s*u-e*h*u)*T,t[7]=(o*a*r-p*h*r+p*s*d-e*a*d-o*s*c+e*h*c)*T,t[8]=v*T,t[9]=(g*m*r-p*x*r-g*i*c+e*x*c+p*i*u-e*m*u)*T,t[10]=(o*x*r-g*l*r+g*i*d-e*x*d-o*i*u+e*l*u)*T,t[11]=(p*l*r-o*m*r-p*i*d+e*m*d+o*i*c-e*l*c)*T,t[12]=A*T,t[13]=(p*x*s-g*m*s+g*i*a-e*x*a-p*i*f+e*m*f)*T,t[14]=(g*l*s-o*x*s-g*i*h+e*x*h+o*i*f-e*l*f)*T,t[15]=(o*m*s-p*l*s+p*i*h-e*m*h-o*i*a+e*l*a)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,l=t.y,h=t.z,d=r*o,p=r*l;return this.set(d*o+i,d*l-s*h,d*h+s*l,0,d*l+s*h,p*l+i,p*h-s*o,0,d*h-s*l,p*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,l=e._z,h=e._w,d=r+r,p=o+o,m=l+l,a=r*d,c=r*p,g=r*m,x=o*p,f=o*m,u=l*m,_=h*d,y=h*p,v=h*m,A=i.x,M=i.y,T=i.z;return s[0]=(1-(x+u))*A,s[1]=(c+v)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(c-v)*M,s[5]=(1-(a+u))*M,s[6]=(f+_)*M,s[7]=0,s[8]=(g+y)*T,s[9]=(f-_)*T,s[10]=(1-(a+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let d=1/r,p=1/o,m=1/l;return Pn.elements[0]*=d,Pn.elements[1]*=d,Pn.elements[2]*=d,Pn.elements[4]*=p,Pn.elements[5]*=p,Pn.elements[6]*=p,Pn.elements[8]*=m,Pn.elements[9]*=m,Pn.elements[10]*=m,e.setFromRotationMatrix(Pn),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,o,l=Ln,h=!1){let d=this.elements,p=2*r/(e-t),m=2*r/(i-s),a=(e+t)/(e-t),c=(i+s)/(i-s),g,x;if(h)g=r/(o-r),x=o*r/(o-r);else if(l===Ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===Tr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return d[0]=p,d[4]=0,d[8]=a,d[12]=0,d[1]=0,d[5]=m,d[9]=c,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=x,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,i,s,r,o,l=Ln,h=!1){let d=this.elements,p=2/(e-t),m=2/(i-s),a=-(e+t)/(e-t),c=-(i+s)/(i-s),g,x;if(h)g=1/(o-r),x=o/(o-r);else if(l===Ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(l===Tr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return d[0]=p,d[4]=0,d[8]=0,d[12]=a,d[1]=0,d[5]=m,d[9]=0,d[13]=c,d[2]=0,d[6]=0,d[10]=g,d[14]=x,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ys=new B,Pn=new re,kd=new B(0,0,0),Gd=new B(1,1,1),yi=new B,go=new B,_n=new B,Bh=new re,zh=new fn,Ye=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],h=s[1],d=s[5],p=s[9],m=s[2],a=s[6],c=s[10];switch(e){case"XYZ":this._y=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(a,d),this._z=0);break;case"YXZ":this._x=Math.asin(-te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,c),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-m,c),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(a,c),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,c));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(a,d),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wd=0,Hh=new B,vs=new fn,ti=new re,xo=new B,gr=new B,Xd=new B,qd=new fn,Vh=new B(1,0,0),kh=new B(0,1,0),Gh=new B(0,0,1),Wh={type:"added"},Yd={type:"removed"},bs={type:"childadded",child:null},kl={type:"childremoved",child:null},We=class n extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Ye,i=new fn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Xt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(kh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(kh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xo.copy(t):xo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(gr,xo,this.up):ti.lookAt(xo,gr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ti),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wh),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yd),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wh),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let d=0,p=h.length;d<p;d++){let m=h[d];r(t.shapes,m)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,d=this.material.length;h<d;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=o(t.geometries),h=o(t.materials),d=o(t.textures),p=o(t.images),m=o(t.shapes),a=o(t.skeletons),c=o(t.animations),g=o(t.nodes);l.length>0&&(i.geometries=l),h.length>0&&(i.materials=h),d.length>0&&(i.textures=d),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),a.length>0&&(i.skeletons=a),c.length>0&&(i.animations=c),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(l){let h=[];for(let d in l){let p=l[d];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};We.DEFAULT_UP=new B(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new B,ei=new B,Gl=new B,ni=new B,Ms=new B,Ss=new B,Xh=new B,Wl=new B,Xl=new B,ql=new B,Yl=new ce,$l=new ce,Zl=new ce,ii=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Dn.subVectors(s,e),ei.subVectors(i,e),Gl.subVectors(t,e);let o=Dn.dot(Dn),l=Dn.dot(ei),h=Dn.dot(Gl),d=ei.dot(ei),p=ei.dot(Gl),m=o*d-l*l;if(m===0)return r.set(0,0,0),null;let a=1/m,c=(d*h-l*p)*a,g=(o*p-l*h)*a;return r.set(1-c-g,g,c)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,i,s,r,o,l,h){return this.getBarycoord(t,e,i,s,ni)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ni.x),h.addScaledVector(o,ni.y),h.addScaledVector(l,ni.z),h)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yl.setScalar(0),$l.setScalar(0),Zl.setScalar(0),Yl.fromBufferAttribute(t,e),$l.fromBufferAttribute(t,i),Zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yl,r.x),o.addScaledVector($l,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(t,e,i,s){return Dn.subVectors(i,e),ei.subVectors(t,e),Dn.cross(ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,l;Ms.subVectors(s,i),Ss.subVectors(r,i),Wl.subVectors(t,i);let h=Ms.dot(Wl),d=Ss.dot(Wl);if(h<=0&&d<=0)return e.copy(i);Xl.subVectors(t,s);let p=Ms.dot(Xl),m=Ss.dot(Xl);if(p>=0&&m<=p)return e.copy(s);let a=h*m-p*d;if(a<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(Ms,o);ql.subVectors(t,r);let c=Ms.dot(ql),g=Ss.dot(ql);if(g>=0&&c<=g)return e.copy(r);let x=c*d-h*g;if(x<=0&&d>=0&&g<=0)return l=d/(d-g),e.copy(i).addScaledVector(Ss,l);let f=p*g-c*m;if(f<=0&&m-p>=0&&c-g>=0)return Xh.subVectors(r,s),l=(m-p)/(m-p+(c-g)),e.copy(s).addScaledVector(Xh,l);let u=1/(f+x+a);return o=x*u,l=a*u,e.copy(i).addScaledVector(Ms,o).addScaledVector(Ss,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Jl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Od(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Jl(o,r,t+1/3),this.g=Jl(o,r,t),this.b=Jl(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=Kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return se.workingToColorSpace(Je.copy(this),t),Math.round(te(Je.r*255,0,255))*65536+Math.round(te(Je.g*255,0,255))*256+Math.round(te(Je.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Je.copy(this),e);let i=Je.r,s=Je.g,r=Je.b,o=Math.max(i,s,r),l=Math.min(i,s,r),h,d,p=(l+o)/2;if(l===o)h=0,d=0;else{let m=o-l;switch(d=p<=.5?m/(o+l):m/(2-o-l),o){case i:h=(s-r)/m+(s<r?6:0);break;case s:h=(r-i)/m+2;break;case r:h=(i-s)/m+4;break}h/=6}return t.h=h,t.s=d,t.l=p,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ne){se.workingToColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,s=Je.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(_o);let i=Dl(vi.h,_o.h,e),s=Dl(vi.s,_o.s,e),r=Dl(vi.l,_o.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Ut;Ut.NAMES=Kf;var $d=0,Nn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=$i,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Bo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oo&&(i.blendSrc=this.blendSrc),this.blendDst!==Bo&&(i.blendDst=this.blendDst),this.blendEquation!==wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let h=r[l];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ti=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},si=Zd();function Zd(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let h=0;h<256;++h){let d=h-127;d<-27?(i[h]=0,i[h|256]=32768,s[h]=24,s[h|256]=24):d<-14?(i[h]=1024>>-d-14,i[h|256]=1024>>-d-14|32768,s[h]=-d-1,s[h|256]=-d-1):d<=15?(i[h]=d+15<<10,i[h|256]=d+15<<10|32768,s[h]=13,s[h|256]=13):d<128?(i[h]=31744,i[h|256]=64512,s[h]=24,s[h|256]=24):(i[h]=31744,i[h|256]=64512,s[h]=13,s[h|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let h=1;h<1024;++h){let d=h<<13,p=0;for(;(d&8388608)===0;)d<<=1,p-=8388608;d&=-8388609,p+=947912704,r[h]=d|p}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(l[h]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function Jd(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=te(n,-65504,65504),si.floatView[0]=n;let t=si.uint32View[0],e=t>>23&511;return si.baseTable[e]+((t&8388607)>>si.shiftTable[e])}function Kd(n){let t=n>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[t]+(n&1023)]+si.exponentTable[t],si.floatView[0]}var Cr=class{static toHalfFloat(t){return Jd(t)}static fromHalfFloat(t){return Kd(t)}},Ue=new B,yo=new Bt,jd=0,Ae=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vo,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vo&&(t.usage=this.usage),t}};var Rr=class extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ir=class extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},Qd=0,An=new re,Kl=new We,ws=new B,yn=new un,xr=new un,Ge=new B,Pe=class n extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tc(t)?Ir:Rr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];xr.setFromBufferAttribute(l),this.morphTargetsRelative?(Ge.addVectors(yn.min,xr.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,xr.max),yn.expandByPoint(Ge)):(yn.expandByPoint(xr.min),yn.expandByPoint(xr.max))}yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],h=this.morphTargetsRelative;for(let d=0,p=l.count;d<p;d++)Ge.fromBufferAttribute(l,d),h&&(ws.fromBufferAttribute(t,d),Ge.add(ws)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),l=[],h=[];for(let E=0;E<i.count;E++)l[E]=new B,h[E]=new B;let d=new B,p=new B,m=new B,a=new Bt,c=new Bt,g=new Bt,x=new B,f=new B;function u(E,b,w){d.fromBufferAttribute(i,E),p.fromBufferAttribute(i,b),m.fromBufferAttribute(i,w),a.fromBufferAttribute(r,E),c.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),p.sub(d),m.sub(d),c.sub(a),g.sub(a);let S=1/(c.x*g.y-g.x*c.y);isFinite(S)&&(x.copy(p).multiplyScalar(g.y).addScaledVector(m,-c.y).multiplyScalar(S),f.copy(m).multiplyScalar(c.x).addScaledVector(p,-g.x).multiplyScalar(S),l[E].add(x),l[b].add(x),l[w].add(x),h[E].add(f),h[b].add(f),h[w].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,b=_.length;E<b;++E){let w=_[E],S=w.start,L=w.count;for(let N=S,H=S+L;N<H;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new B,v=new B,A=new B,M=new B;function T(E){A.fromBufferAttribute(s,E),M.copy(A);let b=l[E];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(M,b);let S=v.dot(h[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,S)}for(let E=0,b=_.length;E<b;++E){let w=_[E],S=w.start,L=w.count;for(let N=S,H=S+L;N<H;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let a=0,c=i.count;a<c;a++)i.setXYZ(a,0,0,0);let s=new B,r=new B,o=new B,l=new B,h=new B,d=new B,p=new B,m=new B;if(t)for(let a=0,c=t.count;a<c;a+=3){let g=t.getX(a+0),x=t.getX(a+1),f=t.getX(a+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),l.fromBufferAttribute(i,g),h.fromBufferAttribute(i,x),d.fromBufferAttribute(i,f),l.add(p),h.add(p),d.add(p),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,h.x,h.y,h.z),i.setXYZ(f,d.x,d.y,d.z)}else for(let a=0,c=e.count;a<c;a+=3)s.fromBufferAttribute(e,a+0),r.fromBufferAttribute(e,a+1),o.fromBufferAttribute(e,a+2),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),i.setXYZ(a+0,p.x,p.y,p.z),i.setXYZ(a+1,p.x,p.y,p.z),i.setXYZ(a+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(l,h){let d=l.array,p=l.itemSize,m=l.normalized,a=new d.constructor(h.length*p),c=0,g=0;for(let x=0,f=h.length;x<f;x++){l.isInterleavedBufferAttribute?c=h[x]*l.data.stride+l.offset:c=h[x]*p;for(let u=0;u<p;u++)a[g++]=d[c++]}return new Ae(a,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let h=s[l],d=t(h,i);e.setAttribute(l,d)}let r=this.morphAttributes;for(let l in r){let h=[],d=r[l];for(let p=0,m=d.length;p<m;p++){let a=d[p],c=t(a,i);h.push(c)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let d in h)h[d]!==void 0&&(t[d]=h[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let d=i[h];t.data.attributes[h]=d.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let d=this.morphAttributes[h],p=[];for(let m=0,a=d.length;m<a;m++){let c=d[m];p.push(c.toJSON(t.data))}p.length>0&&(s[h]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let d in s){let p=s[d];this.setAttribute(d,p.clone(e))}let r=t.morphAttributes;for(let d in r){let p=[],m=r[d];for(let a=0,c=m.length;a<c;a++)p.push(m[a].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let d=0,p=o.length;d<p;d++){let m=o[d];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new re,Xi=new Bs,vo=new Un,Yh=new B,bo=new B,Mo=new B,So=new B,jl=new B,wo=new B,$h=new B,Eo=new B,ue=class extends We{constructor(t=new Pe,e=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){wo.set(0,0,0);for(let h=0,d=r.length;h<d;h++){let p=l[h],m=r[h];p!==0&&(jl.fromBufferAttribute(m,t),o?wo.addScaledVector(jl,p):wo.addScaledVector(jl.sub(e),p))}e.add(wo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(vo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(vo,Yh)===null||Xi.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(qh),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,l=r.index,h=r.attributes.position,d=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,a=r.groups,c=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,x=a.length;g<x;g++){let f=a[g],u=o[f.materialIndex],_=Math.max(f.start,c.start),y=Math.min(l.count,Math.min(f.start+f.count,c.start+c.count));for(let v=_,A=y;v<A;v+=3){let M=l.getX(v),T=l.getX(v+1),E=l.getX(v+2);s=To(this,u,t,i,d,p,m,M,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,c.start),x=Math.min(l.count,c.start+c.count);for(let f=g,u=x;f<u;f+=3){let _=l.getX(f),y=l.getX(f+1),v=l.getX(f+2);s=To(this,o,t,i,d,p,m,_,y,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,x=a.length;g<x;g++){let f=a[g],u=o[f.materialIndex],_=Math.max(f.start,c.start),y=Math.min(h.count,Math.min(f.start+f.count,c.start+c.count));for(let v=_,A=y;v<A;v+=3){let M=v,T=v+1,E=v+2;s=To(this,u,t,i,d,p,m,M,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,c.start),x=Math.min(h.count,c.start+c.count);for(let f=g,u=x;f<u;f+=3){let _=f,y=f+1,v=f+2;s=To(this,o,t,i,d,p,m,_,y,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function tp(n,t,e,i,s,r,o,l){let h;if(t.side===rn?h=i.intersectTriangle(o,r,s,!0,l):h=i.intersectTriangle(s,r,o,t.side===oi,l),h===null)return null;Eo.copy(l),Eo.applyMatrix4(n.matrixWorld);let d=e.ray.origin.distanceTo(Eo);return d<e.near||d>e.far?null:{distance:d,point:Eo.clone(),object:n}}function To(n,t,e,i,s,r,o,l,h,d){n.getVertexPosition(l,bo),n.getVertexPosition(h,Mo),n.getVertexPosition(d,So);let p=tp(n,t,e,i,bo,Mo,So,$h);if(p){let m=new B;ii.getBarycoord($h,bo,Mo,So,m),s&&(p.uv=ii.getInterpolatedAttribute(s,l,h,d,m,new Bt)),r&&(p.uv1=ii.getInterpolatedAttribute(r,l,h,d,m,new Bt)),o&&(p.normal=ii.getInterpolatedAttribute(o,l,h,d,m,new B),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let a={a:l,b:h,c:d,normal:new B,materialIndex:0};ii.getNormal(bo,Mo,So,a.normal),p.face=a,p.barycoord=m}return p}var Fn=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],d=[],p=[],m=[],a=0,c=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(p,3)),this.setAttribute("uv",new me(m,2));function g(x,f,u,_,y,v,A,M,T,E,b){let w=v/T,S=A/E,L=v/2,N=A/2,H=M/2,V=T+1,D=E+1,X=0,G=0,$=new B;for(let F=0;F<D;F++){let Z=F*S-N;for(let nt=0;nt<V;nt++){let et=nt*w-L;$[x]=et*_,$[f]=Z*y,$[u]=H,d.push($.x,$.y,$.z),$[x]=0,$[f]=0,$[u]=M>0?1:-1,p.push($.x,$.y,$.z),m.push(nt/T),m.push(1-F/E),X+=1}}for(let F=0;F<E;F++)for(let Z=0;Z<T;Z++){let nt=a+Z+V*F,et=a+Z+V*(F+1),rt=a+(Z+1)+V*(F+1),it=a+(Z+1)+V*F;h.push(nt,et,it),h.push(et,rt,it),G+=6}l.addGroup(c,G,b),c+=G,a+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Qe(n){let t={};for(let e=0;e<n.length;e++){let i=ss(n[e]);for(let s in i)t[s]=i[s]}return t}function ep(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ac(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var jf={clone:ss,merge:Qe},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Pr=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new B,Zh=new Bt,Jh=new Bt,Fe=class extends Pr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*i/d,s*=o.width/h,i*=o.height/d}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,Ts=1,qo=class extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Es,Ts,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Es,Ts,t,e);r.layers=this.layers,this.add(r);let o=new Fe(Es,Ts,t,e);o.layers=this.layers,this.add(o);let l=new Fe(Es,Ts,t,e);l.layers=this.layers,this.add(l);let h=new Fe(Es,Ts,t,e);h.layers=this.layers,this.add(h);let d=new Fe(Es,Ts,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,l,h]=e;for(let d of e)this.remove(d);if(t===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,h,d,p]=this.children,m=t.getRenderTarget(),a=t.getActiveCubeFace(),c=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,l),t.setRenderTarget(i,3,s),t.render(e,h),t.setRenderTarget(i,4,s),t.render(e,d),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,p),t.setRenderTarget(m,a,c),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Dr=class extends je{constructor(t=[],e=ns,i,s,r,o,l,h,d,p){super(t,e,i,s,r,o,l,h,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yo=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:ci});r.uniforms.tEquirect.value=e;let o=new ue(s,r),l=e.minFilter;return e.minFilter===Yn&&(e.minFilter=Ke),new qo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Oe=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,l=this._targetRay,h=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),u=this._getHandJoint(d,x);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let p=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],a=p.position.distanceTo(m.position),c=.02,g=.005;d.inputState.pinching&&a>c+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&a<=c-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Lr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ai=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},$o=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vo,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new B,Ur=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ci=class extends Nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},As,_r=new B,Cs=new B,Rs=new B,Is=new Bt,yr=new Bt,Qf=new re,Ao=new B,vr=new B,Co=new B,Kh=new Bt,Ql=new Bt,jh=new Bt,Ki=class extends We{constructor(t=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $o(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Ur(i,3,0,!1)),As.setAttribute("uv",new Ur(i,2,3,!1))}this.geometry=As,this.material=t,this.center=new Bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Rs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ro(Ao.set(-.5,-.5,0),Rs,o,Cs,s,r),Ro(vr.set(.5,-.5,0),Rs,o,Cs,s,r),Ro(Co.set(.5,.5,0),Rs,o,Cs,s,r),Kh.set(0,0),Ql.set(1,0),jh.set(1,1);let l=t.ray.intersectTriangle(Ao,vr,Co,!1,_r);if(l===null&&(Ro(vr.set(-.5,.5,0),Rs,o,Cs,s,r),Ql.set(0,1),l=t.ray.intersectTriangle(Ao,Co,vr,!1,_r),l===null))return;let h=t.ray.origin.distanceTo(_r);h<t.near||h>t.far||e.push({distance:h,point:_r.clone(),uv:ii.getInterpolation(_r,Ao,vr,Co,Kh,Ql,jh,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ro(n,t,e,i,s,r){Is.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(yr.x=r*Is.x-s*Is.y,yr.y=s*Is.x+r*Is.y):yr.copy(Is),n.copy(t),n.x+=yr.x,n.y+=yr.y,n.applyMatrix4(Qf)}var Wn=class extends je{constructor(t=null,e=1,i=1,s,r,o,l,h,d=hn,p=hn,m,a){super(null,o,l,h,d,p,s,r,m,a),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends Ae{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ps=new re,Qh=new re,Io=[],tf=new un,rp=new re,br=new ue,Mr=new Un,Fr=class extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),tf.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),Mr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Qh.multiplyMatrices(i,Ps),br.matrixWorld=Qh,br.raycast(t,Io);for(let o=0,l=Io.length;o<l;o++){let h=Io[o];h.instanceId=r,h.object=this,e.push(h)}Io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wn(new Float32Array(s*this.count),s,this.count,wa,Bn));let r=this.morphTexture.source.data.data,o=0;for(let d=0;d<i.length;d++)o+=i[d];let l=this.geometry.morphTargetsRelative?1:1-o,h=s*t;r[h]=l,r.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tc=new B,op=new B,ap=new Xt,kn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=tc.subVectors(i,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(tc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ap.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Un,lp=new Bt(.5,.5),Po=new B,Vs=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ln,i=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],h=r[2],d=r[3],p=r[4],m=r[5],a=r[6],c=r[7],g=r[8],x=r[9],f=r[10],u=r[11],_=r[12],y=r[13],v=r[14],A=r[15];if(s[0].setComponents(d-o,c-p,u-g,A-_).normalize(),s[1].setComponents(d+o,c+p,u+g,A+_).normalize(),s[2].setComponents(d+l,c+m,u+x,A+y).normalize(),s[3].setComponents(d-l,c-m,u-x,A-y).normalize(),i)s[4].setComponents(h,a,f,v).normalize(),s[5].setComponents(d-h,c-a,u-f,A-v).normalize();else if(s[4].setComponents(d-h,c-a,u-f,A-v).normalize(),e===Ln)s[5].setComponents(d+h,c+a,u+f,A+v).normalize();else if(e===Tr)s[5].setComponents(h,a,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=lp.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ks=class extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ef=new re,ac=new Bs,Do=new Un,Lo=new B,Or=class extends We{constructor(t=new Pe,e=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;ef.copy(s).invert(),ac.copy(t.ray).applyMatrix4(ef);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,d=i.index,m=i.attributes.position;if(d!==null){let a=Math.max(0,o.start),c=Math.min(d.count,o.start+o.count);for(let g=a,x=c;g<x;g++){let f=d.getX(g);Lo.fromBufferAttribute(m,f),nf(Lo,f,h,s,t,e,this)}}else{let a=Math.max(0,o.start),c=Math.min(m.count,o.start+o.count);for(let g=a,x=c;g<x;g++)Lo.fromBufferAttribute(m,g),nf(Lo,g,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function nf(n,t,e,i,s,r,o){let l=ac.distanceSqToPoint(n);if(l<e){let h=new B;ac.closestPointToPoint(n,h),h.applyMatrix4(i);let d=s.ray.origin.distanceTo(h);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(l),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var li=class extends je{constructor(t,e,i,s,r,o,l,h,d){super(t,e,i,s,r,o,l,h,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},Br=class extends je{constructor(t,e,i=Li,s,r,o,l=hn,h=hn,d,p=Us,m=1){if(p!==Us&&p!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let a={width:t,height:e,depth:m};super(a,s,r,o,l,h,p,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Xn=class n extends Pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:h};let d=this;s=Math.floor(s),r=Math.floor(r);let p=[],m=[],a=[],c=[],g=0,x=[],f=i/2,u=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(p),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2));function _(){let v=new B,A=new B,M=0,T=(e-t)/i;for(let E=0;E<=r;E++){let b=[],w=E/r,S=w*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,H=N*h+l,V=Math.sin(H),D=Math.cos(H);A.x=S*V,A.y=-w*i+f,A.z=S*D,m.push(A.x,A.y,A.z),v.set(V,T,D).normalize(),a.push(v.x,v.y,v.z),c.push(N,1-w),b.push(g++)}x.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let w=x[b][E],S=x[b+1][E],L=x[b+1][E+1],N=x[b][E+1];(t>0||b!==0)&&(p.push(w,S,N),M+=3),(e>0||b!==r-1)&&(p.push(S,L,N),M+=3)}d.addGroup(u,M,0),u+=M}function y(v){let A=g,M=new Bt,T=new B,E=0,b=v===!0?t:e,w=v===!0?1:-1;for(let L=1;L<=s;L++)m.push(0,f*w,0),a.push(0,w,0),c.push(.5,.5),g++;let S=g;for(let L=0;L<=s;L++){let H=L/s*h+l,V=Math.cos(H),D=Math.sin(H);T.x=b*D,T.y=f*w,T.z=b*V,m.push(T.x,T.y,T.z),a.push(0,w,0),M.x=V*.5+.5,M.y=D*.5*w+.5,c.push(M.x,M.y),g++}for(let L=0;L<s;L++){let N=A+L,H=S+L;v===!0?p.push(H,H+1,N):p.push(H+1,H,N),E+=3}d.addGroup(u,E,v===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zo=class n extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];l(s),d(i),p(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let y=new B,v=new B,A=new B;for(let M=0;M<e.length;M+=3)c(e[M+0],y),c(e[M+1],v),c(e[M+2],A),h(y,v,A,_)}function h(_,y,v,A){let M=A+1,T=[];for(let E=0;E<=M;E++){T[E]=[];let b=_.clone().lerp(v,E/M),w=y.clone().lerp(v,E/M),S=M-E;for(let L=0;L<=S;L++)L===0&&E===M?T[E][L]=b:T[E][L]=b.clone().lerp(w,L/S)}for(let E=0;E<M;E++)for(let b=0;b<2*(M-E)-1;b++){let w=Math.floor(b/2);b%2===0?(a(T[E][w+1]),a(T[E+1][w]),a(T[E][w])):(a(T[E][w+1]),a(T[E+1][w+1]),a(T[E+1][w]))}}function d(_){let y=new B;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function p(){let _=new B;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=f(_)/2/Math.PI+.5,A=u(_)/Math.PI+.5;o.push(v,1-A)}g(),m()}function m(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],A=o[_+4],M=Math.max(y,v,A),T=Math.min(y,v,A);M>.9&&T<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function a(_){r.push(_.x,_.y,_.z)}function c(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new B,y=new B,v=new B,A=new B,M=new Bt,T=new Bt,E=new Bt;for(let b=0,w=0;b<r.length;b+=9,w+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),M.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),A.copy(_).add(y).add(v).divideScalar(3);let S=f(A);x(M,w+0,_,S),x(T,w+2,y,S),x(E,w+4,v,S)}}function x(_,y,v,A){A<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ji=class n extends Zo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Qi=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(i),h=Math.floor(s),d=l+1,p=h+1,m=t/l,a=e/h,c=[],g=[],x=[],f=[];for(let u=0;u<p;u++){let _=u*a-o;for(let y=0;y<d;y++){let v=y*m-r;g.push(v,-_,0),x.push(0,0,1),f.push(y/l),f.push(1-u/h)}}for(let u=0;u<h;u++)for(let _=0;_<l;_++){let y=_+d*u,v=_+d*(u+1),A=_+1+d*(u+1),M=_+1+d*u;c.push(y,v,M),c.push(v,A,M)}this.setIndex(c),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Hr=class n extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(o+l,Math.PI),d=0,p=[],m=new B,a=new B,c=[],g=[],x=[],f=[];for(let u=0;u<=i;u++){let _=[],y=u/i,v=0;u===0&&o===0?v=.5/e:u===i&&h===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let M=A/e;m.x=-t*Math.cos(s+M*r)*Math.sin(o+y*l),m.y=t*Math.cos(o+y*l),m.z=t*Math.sin(s+M*r)*Math.sin(o+y*l),g.push(m.x,m.y,m.z),a.copy(m).normalize(),x.push(a.x,a.y,a.z),f.push(M+v,1-y),_.push(d++)}p.push(_)}for(let u=0;u<i;u++)for(let _=0;_<e;_++){let y=p[u][_+1],v=p[u][_],A=p[u+1][_],M=p[u+1][_+1];(u!==0||o>0)&&c.push(y,v,M),(u!==i-1||h<Math.PI)&&c.push(v,A,M)}this.setIndex(c),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vr=class n extends Pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],h=[],d=[],p=new B,m=new B,a=new B;for(let c=0;c<=i;c++)for(let g=0;g<=s;g++){let x=g/s*r,f=c/i*Math.PI*2;m.x=(t+e*Math.cos(f))*Math.cos(x),m.y=(t+e*Math.cos(f))*Math.sin(x),m.z=e*Math.sin(f),l.push(m.x,m.y,m.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),a.subVectors(m,p).normalize(),h.push(a.x,a.y,a.z),d.push(g/s),d.push(c/i)}for(let c=1;c<=i;c++)for(let g=1;g<=s;g++){let x=(s+1)*c+g-1,f=(s+1)*(c-1)+g-1,u=(s+1)*(c-1)+g,_=(s+1)*c+g;o.push(x,f,_),o.push(f,u,_)}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kr=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var On=class extends Nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jo=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Uo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ts=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let l=i+o>>>1;t<e[l]?o=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jo=class extends ts{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],h=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case sc:r=t,l=2*e-i;break;case rc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(h===void 0)switch(this.getSettings_().endingEnd){case sc:o=t,h=2*i-e;break;case rc:o=1,h=i+s[1]-s[0];break;default:o=t-1,h=e}let d=(i-e)*.5,p=this.valueSize;this._weightPrev=d/(e-l),this._weightNext=d/(h-i),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=t*l,d=h-l,p=this._offsetPrev,m=this._offsetNext,a=this._weightPrev,c=this._weightNext,g=(i-e)/(s-e),x=g*g,f=x*g,u=-a*f+2*a*x-a*g,_=(1+a)*f+(-1.5-2*a)*x+(-.5+a)*g+1,y=(-1-c)*f+(1.5+c)*x+.5*g,v=c*f-c*x;for(let A=0;A!==l;++A)r[A]=u*o[p+A]+_*o[d+A]+y*o[h+A]+v*o[m+A];return r}},Qo=class extends ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=t*l,d=h-l,p=(i-e)/(s-e),m=1-p;for(let a=0;a!==l;++a)r[a]=o[d+a]*m+o[h+a]*p;return r}},ta=class extends ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uo(e,this.TimeBufferType),this.values=Uo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Uo(t.times,Array),values:Uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case Ho:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let h=i[l];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,h,o),t=!1;break}o=h}if(s!==void 0&&cp(s))for(let l=0,h=s.length;l!==h;++l){let d=s[l];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===No,r=t.length-1,o=1;for(let l=1;l<r;++l){let h=!1,d=t[l],p=t[l+1];if(d!==p&&(l!==1||d!==t[0]))if(s)h=!0;else{let m=l*i,a=m-i,c=m+i;for(let g=0;g!==i;++g){let x=e[m+g];if(x!==e[a+g]||x!==e[c+g]){h=!0;break}}}if(h){if(l!==o){t[o]=t[l];let m=l*i,a=o*i;for(let c=0;c!==i;++c)e[a+c]=e[m+c]}++o}}if(r>0){t[o]=t[r];for(let l=r*i,h=o*i,d=0;d!==i;++d)e[h+d]=e[l+d];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ho;var Ri=class extends bn{constructor(t,e,i){super(t,e,i)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=wr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends bn{constructor(t,e,i,s){super(t,e,i,s)}};ea.prototype.ValueTypeName="color";var na=class extends bn{constructor(t,e,i,s){super(t,e,i,s)}};na.prototype.ValueTypeName="number";var ia=class extends ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=(i-e)/(s-e),d=t*l;for(let p=d+l;d!==p;d+=4)fn.slerpFlat(r,0,o,d-l,o,d,h);return r}},Gr=class extends bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends bn{constructor(t,e,i){super(t,e,i)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=wr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends bn{constructor(t,e,i,s){super(t,e,i,s)}};sa.prototype.ValueTypeName="vector";var Fo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ra=class{constructor(t,e,i){let s=this,r=!1,o=0,l=0,h,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(p){l++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,l),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,m){return d.push(p,m),this},this.removeHandler=function(p){let m=d.indexOf(p);return m!==-1&&d.splice(m,2),this},this.getHandler=function(p){for(let m=0,a=d.length;m<a;m+=2){let c=d[m],g=d[m+1];if(c.global&&(c.lastIndex=0),c.test(p))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},tu=new ra,Gs=class{constructor(t){this.manager=t!==void 0?t:tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=new WeakMap,oa=class extends Gs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let m=Ds.get(o);m===void 0&&(m=[],Ds.set(o,m)),m.push({onLoad:e,onError:s})}return o}let l=Ns("img");function h(){p(),e&&e(this);let m=Ds.get(this)||[];for(let a=0;a<m.length;a++){let c=m[a];c.onLoad&&c.onLoad(this)}Ds.delete(this),r.manager.itemEnd(t)}function d(m){p(),s&&s(m),Fo.remove(`image:${t}`);let a=Ds.get(this)||[];for(let c=0;c<a.length;c++){let g=a[c];g.onError&&g.onError(m)}Ds.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function p(){l.removeEventListener("load",h,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",h,!1),l.addEventListener("error",d,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Fo.add(`image:${t}`,l),r.manager.itemStart(t),l.src=t,l}};var Wr=class extends Gs{constructor(t){super(t)}load(t,e,i,s){let r=new je,o=new oa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},es=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Pi=class extends es{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ec=new re,sf=new B,rf=new B,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var of=new re,Sr=new B,nc=new B,lc=class extends aa{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Sr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Sr),nc.copy(i.position),nc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(nc),i.updateMatrixWorld(),s.makeTranslation(-Sr.x,-Sr.y,-Sr.z),of.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of,i.coordinateSystem,i.reversedDepth)}},Di=class extends es{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Xr=class extends Pr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,l-=p*this.view.offsetY,h=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends aa{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends es{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new cc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},qr=class extends es{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var la=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Cc="\\[\\]\\.:\\/",hp=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",fp="[^"+Cc.replace("\\.","")+"]",up=/((?:WC+[\/:])*)/.source.replace("WC",Rc),dp=/(WCOD+)?/.source.replace("WCOD",fp),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),gp=new RegExp("^"+up+dp+pp+mp+"$"),xp=["material","materials","bones","map"],hc=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){let e=gp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let h=i(l.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let d=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===d){d=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let o=t[s];if(o===void 0){let d=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=hc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);var af=new re,Yr=class{constructor(t,e,i=0,s=1/0){this.ray=new Bs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return af.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(af),this}intersectObject(t,e=!0,i=[]){return fc(t,this,i,e),i.sort(lf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)fc(t[s],this,i,e);return i.sort(lf),i}};function lf(n,t){return n.distance-t.distance}function fc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,l=r.length;o<l;o++)fc(r[o],t,e,!0)}}function Ic(n,t,e,i){let s=_p(i);switch(e){case bc:return n*t;case wa:return n*t/s.components*s.byteLength;case Ea:return n*t/s.components*s.byteLength;case Sc:return n*t*2/s.components*s.byteLength;case Ta:return n*t*2/s.components*s.byteLength;case Mc:return n*t*3/s.components*s.byteLength;case on:return n*t*4/s.components*s.byteLength;case Aa:return n*t*4/s.components*s.byteLength;case Jr:case Kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jr:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Pa:return Math.max(n,16)*Math.max(t,8)/4;case Ca:case Ia:return Math.max(n,8)*Math.max(t,8)/2;case Da:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Va:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Za:case Ja:case Ka:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ja:case Qa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case tl:case el:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(n){switch(n){case Mn:case xc:return{byteLength:1,components:1};case Xs:case _c:case ui:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case Li:case ba:case Bn:return{byteLength:4,components:1};case yc:case vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function wu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vp(n){let t=new WeakMap;function e(l,h){let d=l.array,p=l.usage,m=d.byteLength,a=n.createBuffer();n.bindBuffer(h,a),n.bufferData(h,d,p),l.onUploadCallback();let c;if(d instanceof Float32Array)c=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)c=n.HALF_FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?c=n.HALF_FLOAT:c=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)c=n.SHORT;else if(d instanceof Uint32Array)c=n.UNSIGNED_INT;else if(d instanceof Int32Array)c=n.INT;else if(d instanceof Int8Array)c=n.BYTE;else if(d instanceof Uint8Array)c=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)c=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:a,type:c,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,h,d){let p=h.array,m=h.updateRanges;if(n.bindBuffer(d,l),m.length===0)n.bufferSubData(d,0,p);else{m.sort((c,g)=>c.start-g.start);let a=0;for(let c=1;c<m.length;c++){let g=m[a],x=m[c];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++a,m[a]=x)}m.length=a+1;for(let c=0,g=m.length;c<g;c++){let x=m[c];n.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(n.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,h),d.version=l.version}}return{get:s,remove:r,update:o}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,y0=`struct PhysicalMaterial {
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
}`,v0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,Cm=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:bp,alphahash_pars_fragment:Mp,alphamap_fragment:Sp,alphamap_pars_fragment:wp,alphatest_fragment:Ep,alphatest_pars_fragment:Tp,aomap_fragment:Ap,aomap_pars_fragment:Cp,batching_pars_vertex:Rp,batching_vertex:Ip,begin_vertex:Pp,beginnormal_vertex:Dp,bsdfs:Lp,iridescence_fragment:Up,bumpmap_pars_fragment:Np,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:zp,color_fragment:Hp,color_pars_fragment:Vp,color_pars_vertex:kp,color_vertex:Gp,common:Wp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:$p,emissivemap_fragment:Zp,emissivemap_pars_fragment:Jp,colorspace_fragment:Kp,colorspace_pars_fragment:jp,envmap_fragment:Qp,envmap_common_pars_fragment:t0,envmap_pars_fragment:e0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:d0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:o0,fog_pars_fragment:a0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:f0,lights_pars_begin:u0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:x0,lights_physical_fragment:_0,lights_physical_pars_fragment:y0,lights_fragment_begin:v0,lights_fragment_maps:b0,lights_fragment_end:M0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:T0,map_fragment:A0,map_pars_fragment:C0,map_particle_fragment:R0,map_particle_pars_fragment:I0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:D0,morphinstance_vertex:L0,morphcolor_vertex:U0,morphnormal_vertex:N0,morphtarget_pars_vertex:F0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:H0,normal_pars_vertex:V0,normal_vertex:k0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:$0,packing:Z0,premultiplied_alpha_fragment:J0,project_vertex:K0,dithering_fragment:j0,dithering_pars_fragment:Q0,roughnessmap_fragment:tm,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:om,skinning_pars_vertex:am,skinning_vertex:lm,skinnormal_vertex:cm,specularmap_fragment:hm,specularmap_pars_fragment:fm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:xm,uv_vertex:_m,worldpos_vertex:ym,background_vert:vm,background_frag:bm,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:wm,cube_frag:Em,depth_vert:Tm,depth_frag:Am,distanceRGBA_vert:Cm,distanceRGBA_frag:Rm,equirect_vert:Im,equirect_frag:Pm,linedashed_vert:Dm,linedashed_frag:Lm,meshbasic_vert:Um,meshbasic_frag:Nm,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:Hm,meshnormal_frag:Vm,meshphong_vert:km,meshphong_frag:Gm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:$m,points_frag:Zm,shadow_vert:Jm,shadow_frag:Km,sprite_vert:jm,sprite_frag:Qm},xt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},$n={basic:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Qe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Qe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Qe([xt.points,xt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Qe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Qe([xt.common,xt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Qe([xt.sprite,xt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Qe([xt.common,xt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Qe([xt.lights,xt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};$n.physical={uniforms:Qe([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var il={r:0,b:0,g:0},rs=new Ye,t1=new re;function e1(n,t,e,i,s,r,o){let l=new Ut(0),h=r===!0?0:1,d,p,m=null,a=0,c=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,A=g(y);A===null?u(l,h):A&&A.isColor&&(u(A,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(y,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===$r)?(p===void 0&&(p=new ue(new Fn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ss($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),rs.copy(v.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),p.material.uniforms.envMap.value=A,p.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(rs)),p.material.toneMapped=se.getTransfer(A.colorSpace)!==fe,(m!==A||a!==A.version||c!==n.toneMapping)&&(p.material.needsUpdate=!0,m=A,a=A.version,c=n.toneMapping),p.layers.enableAll(),y.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(d===void 0&&(d=new ue(new Qi(2,2),new vn({name:"BackgroundMaterial",uniforms:ss($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=A,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.toneMapped=se.getTransfer(A.colorSpace)!==fe,A.matrixAutoUpdate===!0&&A.updateMatrix(),d.material.uniforms.uvTransform.value.copy(A.matrix),(m!==A||a!==A.version||c!==n.toneMapping)&&(d.material.needsUpdate=!0,m=A,a=A.version,c=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function u(y,v){y.getRGB(il,Ac(n)),i.buffers.color.setClear(il.r,il.g,il.b,v,o)}function _(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(y,v=1){l.set(y),h=v,u(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,u(l,h)},render:x,addToRenderList:f,dispose:_}}function n1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=a(null),r=s,o=!1;function l(w,S,L,N,H){let V=!1,D=m(N,L,S);r!==D&&(r=D,d(r.object)),V=c(w,N,L,H),V&&g(w,N,L,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(w,S,L,N),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function h(){return n.createVertexArray()}function d(w){return n.bindVertexArray(w)}function p(w){return n.deleteVertexArray(w)}function m(w,S,L){let N=L.wireframe===!0,H=i[w.id];H===void 0&&(H={},i[w.id]=H);let V=H[S.id];V===void 0&&(V={},H[S.id]=V);let D=V[N];return D===void 0&&(D=a(h()),V[N]=D),D}function a(w){let S=[],L=[],N=[];for(let H=0;H<e;H++)S[H]=0,L[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:L,attributeDivisors:N,object:w,attributes:{},index:null}}function c(w,S,L,N){let H=r.attributes,V=S.attributes,D=0,X=L.getAttributes();for(let G in X)if(X[G].location>=0){let F=H[G],Z=V[G];if(Z===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),F===void 0||F.attribute!==Z||Z&&F.data!==Z.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(w,S,L,N){let H={},V=S.attributes,D=0,X=L.getAttributes();for(let G in X)if(X[G].location>=0){let F=V[G];F===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(F=w.instanceColor));let Z={};Z.attribute=F,F&&F.data&&(Z.data=F.data),H[G]=Z,D++}r.attributes=H,r.attributesNum=D,r.index=N}function x(){let w=r.newAttributes;for(let S=0,L=w.length;S<L;S++)w[S]=0}function f(w){u(w,0)}function u(w,S){let L=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;L[w]=1,N[w]===0&&(n.enableVertexAttribArray(w),N[w]=1),H[w]!==S&&(n.vertexAttribDivisor(w,S),H[w]=S)}function _(){let w=r.newAttributes,S=r.enabledAttributes;for(let L=0,N=S.length;L<N;L++)S[L]!==w[L]&&(n.disableVertexAttribArray(L),S[L]=0)}function y(w,S,L,N,H,V,D){D===!0?n.vertexAttribIPointer(w,S,L,H,V):n.vertexAttribPointer(w,S,L,N,H,V)}function v(w,S,L,N){x();let H=N.attributes,V=L.getAttributes(),D=S.defaultAttributeValues;for(let X in V){let G=V[X];if(G.location>=0){let $=H[X];if($===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),$!==void 0){let F=$.normalized,Z=$.itemSize,nt=t.get($);if(nt===void 0)continue;let et=nt.buffer,rt=nt.type,it=nt.bytesPerElement,P=rt===n.INT||rt===n.UNSIGNED_INT||$.gpuType===ba;if($.isInterleavedBufferAttribute){let k=$.data,ot=k.stride,bt=$.offset;if(k.isInstancedInterleavedBuffer){for(let gt=0;gt<G.locationSize;gt++)u(G.location+gt,k.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let gt=0;gt<G.locationSize;gt++)f(G.location+gt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let gt=0;gt<G.locationSize;gt++)y(G.location+gt,Z/G.locationSize,rt,F,ot*it,(bt+Z/G.locationSize*gt)*it,P)}else{if($.isInstancedBufferAttribute){for(let k=0;k<G.locationSize;k++)u(G.location+k,$.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let k=0;k<G.locationSize;k++)f(G.location+k);n.bindBuffer(n.ARRAY_BUFFER,et);for(let k=0;k<G.locationSize;k++)y(G.location+k,Z/G.locationSize,rt,F,Z*it,Z/G.locationSize*k*it,P)}}else if(D!==void 0){let F=D[X];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(G.location,F);break;case 3:n.vertexAttrib3fv(G.location,F);break;case 4:n.vertexAttrib4fv(G.location,F);break;default:n.vertexAttrib1fv(G.location,F)}}}}_()}function A(){E();for(let w in i){let S=i[w];for(let L in S){let N=S[L];for(let H in N)p(N[H].object),delete N[H];delete S[L]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let S=i[w.id];for(let L in S){let N=S[L];for(let H in N)p(N[H].object),delete N[H];delete S[L]}delete i[w.id]}function T(w){for(let S in i){let L=i[S];if(L[w.id]===void 0)continue;let N=L[w.id];for(let H in N)p(N[H].object),delete N[H];delete L[w.id]}}function E(){b(),o=!0,r!==s&&(r=s,d(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:E,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function i1(n,t,e){let i;function s(d){i=d}function r(d,p){n.drawArrays(i,d,p),e.update(p,i,1)}function o(d,p,m){m!==0&&(n.drawArraysInstanced(i,d,p,m),e.update(p,i,m))}function l(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,p,0,m);let c=0;for(let g=0;g<m;g++)c+=p[g];e.update(c,i,1)}function h(d,p,m,a){if(m===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let g=0;g<d.length;g++)o(d[g],p[g],a[g]);else{c.multiDrawArraysInstancedWEBGL(i,d,0,p,0,a,0,m);let g=0;for(let x=0;x<m;x++)g+=p[x]*a[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function s1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==on&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(T){let E=T===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Mn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bn&&!E)}function h(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",p=h(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let m=e.logarithmicDepthBuffer===!0,a=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:a,maxTextures:c,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:M}}function r1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new kn,l=new Xt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,a){let c=m.length!==0||a||i!==0||s;return s=a,i=m.length,c},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,a){e=p(m,a,0)},this.setState=function(m,a,c){let g=m.clippingPlanes,x=m.clipIntersection,f=m.clipShadows,u=n.get(m);if(!s||g===null||g.length===0||r&&!f)r?p(null):d();else{let _=r?0:i,y=_*4,v=u.clippingState||null;h.value=v,v=p(g,a,y,c);for(let A=0;A!==y;++A)v[A]=e[A];u.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function d(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(m,a,c,g){let x=m!==null?m.length:0,f=null;if(x!==0){if(f=h.value,g!==!0||f===null){let u=c+x*4,_=a.matrixWorldInverse;l.getNormalMatrix(_),(f===null||f.length<u)&&(f=new Float32Array(u));for(let y=0,v=c;y!==x;++y,v+=4)o.copy(m[y]).applyMatrix4(_,l),o.normal.toArray(f,v),f[v+3]=o.constant}h.value=f,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function o1(n){let t=new WeakMap;function e(o,l){return l===_a?o.mapping=ns:l===ya&&(o.mapping=is),o}function i(o){if(o&&o.isTexture){let l=o.mapping;if(l===_a||l===ya)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let d=new Yo(h.height);return d.fromEquirectangularTexture(n,o),t.set(o,d),o.addEventListener("dispose",s),e(d.texture,o.mapping)}else return null}}return o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Zs=4,eu=[.125,.215,.35,.446,.526,.582],ls=20,Pc=new Xr,nu=new Ut,Dc=null,Lc=0,Uc=0,Nc=!1,as=(1+Math.sqrt(5))/2,$s=1/as,iu=[new B(-as,$s,0),new B(as,$s,0),new B(-$s,0,as),new B($s,0,as),new B(0,as,-$s),new B(0,as,$s),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],a1=new B,ol=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:l=a1}=r;Dc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,l),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dc,Lc,Uc),this._renderer.xr.enabled=Nc,t.scissorTest=!1,sl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:ui,format:on,colorSpace:Ji,depthBuffer:!1},s=su(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=su(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l1(r)),this._blurMaterial=c1(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Pc)}_sceneToCubeUV(t,e,i,s,r){let h=new Fe(90,1,e,i),d=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,a=m.autoClear,c=m.toneMapping;m.getClearColor(nu),m.toneMapping=fi,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null));let x=new Ti({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),f=new ue(new Fn,x),u=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,u=!0):(x.color.copy(nu),u=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(h.up.set(0,d[y],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+p[y],r.y,r.z)):v===1?(h.up.set(0,0,d[y]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+p[y],r.z)):(h.up.set(0,d[y],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+p[y]));let A=this._cubeSize;sl(s,v*A,y>2?A:0,A,A),m.setRenderTarget(s),u&&m.render(f,h),m.render(t,h)}f.geometry.dispose(),f.material.dispose(),m.toneMapping=c,m.autoClear=a,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ns||t.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;let h=this._cubeSize;sl(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,Pc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=iu[(s-r-1)%iu.length];this._blur(t,r-1,r,o,l)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,l){let h=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new ue(this._lodPlanes[s],d),a=d.uniforms,c=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*c):2*Math.PI/(2*ls-1),x=r/g,f=isFinite(r)?1+Math.floor(p*x):ls;f>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ls}`);let u=[],_=0;for(let T=0;T<ls;++T){let E=T/x,b=Math.exp(-E*E/2);u.push(b),T===0?_+=b:T<f&&(_+=2*b)}for(let T=0;T<u.length;T++)u[T]=u[T]/_;a.envMap.value=t.texture,a.samples.value=f,a.weights.value=u,a.latitudinal.value=o==="latitudinal",l&&(a.poleAxis.value=l);let{_lodMax:y}=this;a.dTheta.value=g,a.mipInt.value=y-i;let v=this._sizeLods[s],A=3*v*(s>y-Zs?s-y+Zs:0),M=4*(this._cubeSize-v);sl(e,A,M,3*v,2*v),h.setRenderTarget(e),h.render(m,Pc)}};function l1(n){let t=[],e=[],i=[],s=n,r=n-Zs+1+eu.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);e.push(l);let h=1/l;o>n-Zs?h=eu[o-n+Zs-1]:o===0&&(h=0),i.push(h);let d=1/(l-2),p=-d,m=1+d,a=[p,p,m,p,m,m,p,p,m,m,p,m],c=6,g=6,x=3,f=2,u=1,_=new Float32Array(x*g*c),y=new Float32Array(f*g*c),v=new Float32Array(u*g*c);for(let M=0;M<c;M++){let T=M%3*2/3-1,E=M>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(b,x*g*M),y.set(a,f*g*M);let w=[M,M,M,M,M,M];v.set(w,u*g*M)}let A=new Pe;A.setAttribute("position",new Ae(_,x)),A.setAttribute("uv",new Ae(y,f)),A.setAttribute("faceIndex",new Ae(v,u)),t.push(A),s>Zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function su(n,t,e){let i=new Cn(n,t,e);return i.texture.mapping=$r,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function c1(n,t,e){let i=new Float32Array(ls),s=new B(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ru(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ou(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function h1(n){let t=new WeakMap,e=null;function i(l){if(l&&l.isTexture){let h=l.mapping,d=h===_a||h===ya,p=h===ns||h===is;if(d||p){let m=t.get(l),a=m!==void 0?m.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==a)return e===null&&(e=new ol(n)),m=d?e.fromEquirectangular(l,m):e.fromCubemap(l,m),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),m.texture;if(m!==void 0)return m.texture;{let c=l.image;return d&&c&&c.height>0||p&&c&&s(c)?(e===null&&(e=new ol(n)),m=d?e.fromEquirectangular(l):e.fromCubemap(l),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),l.addEventListener("dispose",r),m.texture):null}}}return l}function s(l){let h=0,d=6;for(let p=0;p<d;p++)l[p]!==void 0&&h++;return h===d}function r(l){let h=l.target;h.removeEventListener("dispose",r);let d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function f1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function u1(n,t,e,i){let s={},r=new WeakMap;function o(m){let a=m.target;a.index!==null&&t.remove(a.index);for(let g in a.attributes)t.remove(a.attributes[g]);a.removeEventListener("dispose",o),delete s[a.id];let c=r.get(a);c&&(t.remove(c),r.delete(a)),i.releaseStatesOfGeometry(a),a.isInstancedBufferGeometry===!0&&delete a._maxInstanceCount,e.memory.geometries--}function l(m,a){return s[a.id]===!0||(a.addEventListener("dispose",o),s[a.id]=!0,e.memory.geometries++),a}function h(m){let a=m.attributes;for(let c in a)t.update(a[c],n.ARRAY_BUFFER)}function d(m){let a=[],c=m.index,g=m.attributes.position,x=0;if(c!==null){let _=c.array;x=c.version;for(let y=0,v=_.length;y<v;y+=3){let A=_[y+0],M=_[y+1],T=_[y+2];a.push(A,M,M,T,T,A)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let A=y+0,M=y+1,T=y+2;a.push(A,M,M,T,T,A)}}else return;let f=new(Tc(a)?Ir:Rr)(a,1);f.version=x;let u=r.get(m);u&&t.remove(u),r.set(m,f)}function p(m){let a=r.get(m);if(a){let c=m.index;c!==null&&a.version<c.version&&d(m)}else d(m);return r.get(m)}return{get:l,update:h,getWireframeAttribute:p}}function d1(n,t,e){let i;function s(a){i=a}let r,o;function l(a){r=a.type,o=a.bytesPerElement}function h(a,c){n.drawElements(i,c,r,a*o),e.update(c,i,1)}function d(a,c,g){g!==0&&(n.drawElementsInstanced(i,c,r,a*o,g),e.update(c,i,g))}function p(a,c,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,a,0,g);let f=0;for(let u=0;u<g;u++)f+=c[u];e.update(f,i,1)}function m(a,c,g,x){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let u=0;u<a.length;u++)d(a[u]/o,c[u],x[u]);else{f.multiDrawElementsInstancedWEBGL(i,c,0,r,a,0,x,0,g);let u=0;for(let _=0;_<g;_++)u+=c[_]*x[_];e.update(u,i,1)}}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function p1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function m1(n,t,e){let i=new WeakMap,s=new ce;function r(o,l,h){let d=o.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=p!==void 0?p.length:0,a=i.get(l);if(a===void 0||a.count!==m){let b=function(){T.dispose(),i.delete(l),l.removeEventListener("dispose",b)};a!==void 0&&a.texture.dispose();let c=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],y=0;c===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=l.attributes.position.count*y,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*A*4*m),T=new Ar(M,v,A,m);T.type=Bn,T.needsUpdate=!0;let E=y*4;for(let w=0;w<m;w++){let S=f[w],L=u[w],N=_[w],H=v*A*4*w;for(let V=0;V<S.count;V++){let D=V*E;c===!0&&(s.fromBufferAttribute(S,V),M[H+D+0]=s.x,M[H+D+1]=s.y,M[H+D+2]=s.z,M[H+D+3]=0),g===!0&&(s.fromBufferAttribute(L,V),M[H+D+4]=s.x,M[H+D+5]=s.y,M[H+D+6]=s.z,M[H+D+7]=0),x===!0&&(s.fromBufferAttribute(N,V),M[H+D+8]=s.x,M[H+D+9]=s.y,M[H+D+10]=s.z,M[H+D+11]=N.itemSize===4?s.w:1)}}a={count:m,texture:T,size:new Bt(v,A)},i.set(l,a),l.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let c=0;for(let x=0;x<d.length;x++)c+=d[x];let g=l.morphTargetsRelative?1:1-c;h.getUniforms().setValue(n,"morphTargetBaseInfluence",g),h.getUniforms().setValue(n,"morphTargetInfluences",d)}h.getUniforms().setValue(n,"morphTargetsTexture",a.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",a.size)}return{update:r}}function g1(n,t,e,i){let s=new WeakMap;function r(h){let d=i.render.frame,p=h.geometry,m=t.get(h,p);if(s.get(m)!==d&&(t.update(m),s.set(m,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==d&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,d))),h.isSkinnedMesh){let a=h.skeleton;s.get(a)!==d&&(a.update(),s.set(a,d))}return m}function o(){s=new WeakMap}function l(h){let d=h.target;d.removeEventListener("dispose",l),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}var Eu=new je,au=new Br(1,1),Tu=new Ar,Au=new Xo,Cu=new Dr,lu=[],cu=[],hu=new Float32Array(16),fu=new Float32Array(9),uu=new Float32Array(4);function Ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){i.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,n[o].toArray(r,l)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ll(n,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function x1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function b1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;uu.set(i),n.uniformMatrix2fv(this.addr,!1,uu),He(e,i)}}function M1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;fu.set(i),n.uniformMatrix3fv(this.addr,!1,fu),He(e,i)}}function S1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;hu.set(i),n.uniformMatrix4fv(this.addr,!1,hu),He(e,i)}}function w1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function T1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function A1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function C1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function R1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function I1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function P1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function D1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(au.compareFunction=wc,r=au):r=Eu,e.setTexture2D(t||r,s)}function L1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Au,s)}function U1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Cu,s)}function N1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tu,s)}function F1(n){switch(n){case 5126:return x1;case 35664:return _1;case 35665:return y1;case 35666:return v1;case 35674:return b1;case 35675:return M1;case 35676:return S1;case 5124:case 35670:return w1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return C1;case 36294:return R1;case 36295:return I1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return N1}}function O1(n,t){n.uniform1fv(this.addr,t)}function B1(n,t){let e=Ks(t,this.size,2);n.uniform2fv(this.addr,e)}function z1(n,t){let e=Ks(t,this.size,3);n.uniform3fv(this.addr,e)}function H1(n,t){let e=Ks(t,this.size,4);n.uniform4fv(this.addr,e)}function V1(n,t){let e=Ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function k1(n,t){let e=Ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function G1(n,t){let e=Ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function W1(n,t){n.uniform1iv(this.addr,t)}function X1(n,t){n.uniform2iv(this.addr,t)}function q1(n,t){n.uniform3iv(this.addr,t)}function Y1(n,t){n.uniform4iv(this.addr,t)}function $1(n,t){n.uniform1uiv(this.addr,t)}function Z1(n,t){n.uniform2uiv(this.addr,t)}function J1(n,t){n.uniform3uiv(this.addr,t)}function K1(n,t){n.uniform4uiv(this.addr,t)}function j1(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eu,r[o])}function Q1(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Au,r[o])}function tg(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cu,r[o])}function eg(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tu,r[o])}function ng(n){switch(n){case 5126:return O1;case 35664:return B1;case 35665:return z1;case 35666:return H1;case 35674:return V1;case 35675:return k1;case 35676:return G1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return $1;case 36294:return Z1;case 36295:return J1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}var Oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=F1(e.type)}},Bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function du(n,t){n.seq.push(t),n.map[t.id]=t}function ig(n,t,e){let i=n.name,s=i.length;for(Fc.lastIndex=0;;){let r=Fc.exec(i),o=Fc.lastIndex,l=r[1],h=r[2]==="]",d=r[3];if(h&&(l=l|0),d===void 0||d==="["&&o+2===s){du(e,d===void 0?new Oc(l,n,t):new Bc(l,n,t));break}else{let m=e.map[l];m===void 0&&(m=new zc(l),du(e,m)),e=m}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ig(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],h=i[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function pu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sg=37297,rg=0;function og(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return i.join(`
`)}var mu=new Xt;function ag(n){se._getMatrix(mu,se.workingColorSpace,n);let t=`mat3( ${mu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Er:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function gu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+og(n.getShaderSource(t),l)}else return r}function lg(n,t){let e=ag(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cg(n,t){let e;switch(t){case Df:e="Linear";break;case Lf:e="Reinhard";break;case Uf:e="Cineon";break;case xa:e="ACESFilmic";break;case Ff:e="AgX";break;case Of:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new B;function hg(){se.getLuminanceCoefficients(rl);let n=rl.x.toFixed(4),t=rl.y.toFixed(4),e=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function ug(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:l}}return e}function to(n){return n!==""}function xu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(pg,gg)}var mg=new Map;function gg(n,t){let e=Kt[t];if(e===void 0){let i=mg.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(n){return n.replace(xg,_g)}function _g(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function yg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ff?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function vg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case $r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===is&&(t="ENVMAP_MODE_REFRACTION"),t}function Mg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ga:t="ENVMAP_BLENDING_MULTIPLY";break;case If:t="ENVMAP_BLENDING_MIX";break;case Pf:t="ENVMAP_BLENDING_ADD";break}return t}function Sg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function wg(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,h=yg(e),d=vg(e),p=bg(e),m=Mg(e),a=Sg(e),c=fg(e),g=ug(r),x=s.createProgram(),f,u,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(to).join(`
`),f.length>0&&(f+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(to).join(`
`),u.length>0&&(u+=`
`)):(f=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),u=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",a?"#define CUBEUV_TEXEL_WIDTH "+a.texelWidth:"",a?"#define CUBEUV_TEXEL_HEIGHT "+a.texelHeight:"",a?"#define CUBEUV_MAX_MIP "+a.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==fi?cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,lg("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),o=Hc(o),o=xu(o,e),o=_u(o,e),l=Hc(l),l=xu(l,e),l=_u(l,e),o=yu(o),l=yu(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,u=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=_+f+o,v=_+u+l,A=pu(s,s.VERTEX_SHADER,y),M=pu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(S){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(A)||"",H=s.getShaderInfoLog(M)||"",V=L.trim(),D=N.trim(),X=H.trim(),G=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,M);else{let F=gu(s,A,"vertex"),Z=gu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+V+`
`+F+`
`+Z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(D===""||X==="")&&($=!1);$&&(S.diagnostics={runnable:G,programLog:V,vertexShader:{log:D,prefix:f},fragmentShader:{log:X,prefix:u}})}s.deleteShader(A),s.deleteShader(M),E=new Js(s,x),b=dg(s,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,sg)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=M,this}var Eg=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kc(t),e.set(t,i)),i}},kc=class{constructor(t){this.id=Eg++,this.code=t,this.usedTimes=0}};function Tg(n,t,e,i,s,r,o){let l=new zs,h=new Vc,d=new Set,p=[],m=s.logarithmicDepthBuffer,a=s.vertexTextures,c=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return d.add(b),b===0?"uv":`uv${b}`}function f(b,w,S,L,N){let H=L.fog,V=N.geometry,D=b.isMeshStandardMaterial?L.environment:null,X=(b.isMeshStandardMaterial?e:t).get(b.envMap||D),G=X&&X.mapping===$r?X.image.height:null,$=g[b.type];b.precision!==null&&(c=s.getMaxPrecision(b.precision),c!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",c,"instead."));let F=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Z=F!==void 0?F.length:0,nt=0;V.morphAttributes.position!==void 0&&(nt=1),V.morphAttributes.normal!==void 0&&(nt=2),V.morphAttributes.color!==void 0&&(nt=3);let et,rt,it,P;if($){let he=$n[$];et=he.vertexShader,rt=he.fragmentShader}else et=b.vertexShader,rt=b.fragmentShader,h.update(b),it=h.getVertexShaderID(b),P=h.getFragmentShaderID(b);let k=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),bt=N.isInstancedMesh===!0,gt=N.isBatchedMesh===!0,qt=!!b.map,ve=!!b.matcap,U=!!X,Se=!!b.aoMap,$t=!!b.lightMap,Vt=!!b.bumpMap,Ct=!!b.normalMap,we=!!b.displacementMap,Rt=!!b.emissiveMap,Jt=!!b.metalnessMap,ke=!!b.roughnessMap,Ie=b.anisotropy>0,I=b.clearcoat>0,C=b.dispersion>0,Y=b.iridescence>0,tt=b.sheen>0,lt=b.transmission>0,j=Ie&&!!b.anisotropyMap,Lt=I&&!!b.clearcoatMap,pt=I&&!!b.clearcoatNormalMap,It=I&&!!b.clearcoatRoughnessMap,Pt=Y&&!!b.iridescenceMap,ft=Y&&!!b.iridescenceThicknessMap,vt=tt&&!!b.sheenColorMap,Ht=tt&&!!b.sheenRoughnessMap,Dt=!!b.specularMap,_t=!!b.specularColorMap,Zt=!!b.specularIntensityMap,z=lt&&!!b.transmissionMap,ut=lt&&!!b.thicknessMap,mt=!!b.gradientMap,Et=!!b.alphaMap,ct=b.alphaTest>0,st=!!b.alphaHash,At=!!b.extensions,Yt=fi;b.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let _e={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:rt,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:P,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:c,batching:gt,batchingColor:gt&&N._colorsTexture!==null,instancing:bt,instancingColor:bt&&N.instanceColor!==null,instancingMorph:bt&&N.morphTexture!==null,supportsVertexTextures:a,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ji,alphaToCoverage:!!b.alphaToCoverage,map:qt,matcap:ve,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:G,aoMap:Se,lightMap:$t,bumpMap:Vt,normalMap:Ct,displacementMap:a&&we,emissiveMap:Rt,normalMapObjectSpace:Ct&&b.normalMapType===Vf,normalMapTangentSpace:Ct&&b.normalMapType===nl,metalnessMap:Jt,roughnessMap:ke,anisotropy:Ie,anisotropyMap:j,clearcoat:I,clearcoatMap:Lt,clearcoatNormalMap:pt,clearcoatRoughnessMap:It,dispersion:C,iridescence:Y,iridescenceMap:Pt,iridescenceThicknessMap:ft,sheen:tt,sheenColorMap:vt,sheenRoughnessMap:Ht,specularMap:Dt,specularColorMap:_t,specularIntensityMap:Zt,transmission:lt,transmissionMap:z,thicknessMap:ut,gradientMap:mt,opaque:b.transparent===!1&&b.blending===$i&&b.alphaToCoverage===!1,alphaMap:Et,alphaTest:ct,alphaHash:st,combine:b.combine,mapUv:qt&&x(b.map.channel),aoMapUv:Se&&x(b.aoMap.channel),lightMapUv:$t&&x(b.lightMap.channel),bumpMapUv:Vt&&x(b.bumpMap.channel),normalMapUv:Ct&&x(b.normalMap.channel),displacementMapUv:we&&x(b.displacementMap.channel),emissiveMapUv:Rt&&x(b.emissiveMap.channel),metalnessMapUv:Jt&&x(b.metalnessMap.channel),roughnessMapUv:ke&&x(b.roughnessMap.channel),anisotropyMapUv:j&&x(b.anisotropyMap.channel),clearcoatMapUv:Lt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(b.sheenRoughnessMap.channel),specularMapUv:Dt&&x(b.specularMap.channel),specularColorMapUv:_t&&x(b.specularColorMap.channel),specularIntensityMapUv:Zt&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:ut&&x(b.thicknessMap.channel),alphaMapUv:Et&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ct||Ie),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(qt||Et),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ot,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:nt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:qt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===fe,decodeVideoTextureEmissive:Rt&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xe,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:At&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&b.extensions.multiDraw===!0||gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _e.vertexUv1s=d.has(1),_e.vertexUv2s=d.has(2),_e.vertexUv3s=d.has(3),d.clear(),_e}function u(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let S in b.defines)w.push(S),w.push(b.defines[S]);return b.isRawShaderMaterial===!1&&(_(w,b),y(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){l.disableAll(),w.supportsVertexTextures&&l.enable(0),w.instancing&&l.enable(1),w.instancingColor&&l.enable(2),w.instancingMorph&&l.enable(3),w.matcap&&l.enable(4),w.envMap&&l.enable(5),w.normalMapObjectSpace&&l.enable(6),w.normalMapTangentSpace&&l.enable(7),w.clearcoat&&l.enable(8),w.iridescence&&l.enable(9),w.alphaTest&&l.enable(10),w.vertexColors&&l.enable(11),w.vertexAlphas&&l.enable(12),w.vertexUv1s&&l.enable(13),w.vertexUv2s&&l.enable(14),w.vertexUv3s&&l.enable(15),w.vertexTangents&&l.enable(16),w.anisotropy&&l.enable(17),w.alphaHash&&l.enable(18),w.batching&&l.enable(19),w.dispersion&&l.enable(20),w.batchingColor&&l.enable(21),w.gradientMap&&l.enable(22),b.push(l.mask),l.disableAll(),w.fog&&l.enable(0),w.useFog&&l.enable(1),w.flatShading&&l.enable(2),w.logarithmicDepthBuffer&&l.enable(3),w.reversedDepthBuffer&&l.enable(4),w.skinning&&l.enable(5),w.morphTargets&&l.enable(6),w.morphNormals&&l.enable(7),w.morphColors&&l.enable(8),w.premultipliedAlpha&&l.enable(9),w.shadowMapEnabled&&l.enable(10),w.doubleSided&&l.enable(11),w.flipSided&&l.enable(12),w.useDepthPacking&&l.enable(13),w.dithering&&l.enable(14),w.transmission&&l.enable(15),w.sheen&&l.enable(16),w.opaque&&l.enable(17),w.pointsUvs&&l.enable(18),w.decodeVideoTexture&&l.enable(19),w.decodeVideoTextureEmissive&&l.enable(20),w.alphaToCoverage&&l.enable(21),b.push(l.mask)}function v(b){let w=g[b.type],S;if(w){let L=$n[w];S=jf.clone(L.uniforms)}else S=b.uniforms;return S}function A(b,w){let S;for(let L=0,N=p.length;L<N;L++){let H=p[L];if(H.cacheKey===w){S=H,++S.usedTimes;break}}return S===void 0&&(S=new wg(n,w,b,r),p.push(S)),S}function M(b){if(--b.usedTimes===0){let w=p.indexOf(b);p[w]=p[p.length-1],p.pop(),b.destroy()}}function T(b){h.remove(b)}function E(){h.dispose()}return{getParameters:f,getProgramCacheKey:u,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:p,dispose:E}}function Ag(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,h){n.get(o)[l]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Cg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function bu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m,a,c,g,x,f){let u=n[t];return u===void 0?(u={id:m.id,object:m,geometry:a,material:c,groupOrder:g,renderOrder:m.renderOrder,z:x,group:f},n[t]=u):(u.id=m.id,u.object=m,u.geometry=a,u.material=c,u.groupOrder=g,u.renderOrder=m.renderOrder,u.z=x,u.group=f),t++,u}function l(m,a,c,g,x,f){let u=o(m,a,c,g,x,f);c.transmission>0?i.push(u):c.transparent===!0?s.push(u):e.push(u)}function h(m,a,c,g,x,f){let u=o(m,a,c,g,x,f);c.transmission>0?i.unshift(u):c.transparent===!0?s.unshift(u):e.unshift(u)}function d(m,a){e.length>1&&e.sort(m||Cg),i.length>1&&i.sort(a||bu),s.length>1&&s.sort(a||bu)}function p(){for(let m=t,a=n.length;m<a;m++){let c=n[m];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:p,sort:d}}function Rg(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Mu,n.set(i,[o])):s>=r.length?(o=new Mu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ig(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Ut};break;case"SpotLight":e={position:new B,direction:new B,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Pg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Dg=0;function Lg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ug(n){let t=new Ig,e=Pg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new B);let s=new B,r=new re,o=new re;function l(d){let p=0,m=0,a=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let c=0,g=0,x=0,f=0,u=0,_=0,y=0,v=0,A=0,M=0,T=0;d.sort(Lg);for(let b=0,w=d.length;b<w;b++){let S=d[b],L=S.color,N=S.intensity,H=S.distance,V=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)p+=L.r*N,m+=L.g*N,a+=L.b*N;else if(S.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(S.sh.coefficients[D],N);T++}else if(S.isDirectionalLight){let D=t.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let X=S.shadow,G=e.get(S);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.directionalShadow[c]=G,i.directionalShadowMap[c]=V,i.directionalShadowMatrix[c]=S.shadow.matrix,_++}i.directional[c]=D,c++}else if(S.isSpotLight){let D=t.get(S);D.position.setFromMatrixPosition(S.matrixWorld),D.color.copy(L).multiplyScalar(N),D.distance=H,D.coneCos=Math.cos(S.angle),D.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),D.decay=S.decay,i.spot[x]=D;let X=S.shadow;if(S.map&&(i.spotLightMap[A]=S.map,A++,X.updateMatrices(S),S.castShadow&&M++),i.spotLightMatrix[x]=X.matrix,S.castShadow){let G=e.get(S);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=V,v++}x++}else if(S.isRectAreaLight){let D=t.get(S);D.color.copy(L).multiplyScalar(N),D.halfWidth.set(S.width*.5,0,0),D.halfHeight.set(0,S.height*.5,0),i.rectArea[f]=D,f++}else if(S.isPointLight){let D=t.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),D.distance=S.distance,D.decay=S.decay,S.castShadow){let X=S.shadow,G=e.get(S);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=S.shadow.matrix,y++}i.point[g]=D,g++}else if(S.isHemisphereLight){let D=t.get(S);D.skyColor.copy(S.color).multiplyScalar(N),D.groundColor.copy(S.groundColor).multiplyScalar(N),i.hemi[u]=D,u++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=a;let E=i.hash;(E.directionalLength!==c||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==f||E.hemiLength!==u||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==v||E.numSpotMaps!==A||E.numLightProbes!==T)&&(i.directional.length=c,i.spot.length=x,i.rectArea.length=f,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+A-M,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,E.directionalLength=c,E.pointLength=g,E.spotLength=x,E.rectAreaLength=f,E.hemiLength=u,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=v,E.numSpotMaps=A,E.numLightProbes=T,i.version=Dg++)}function h(d,p){let m=0,a=0,c=0,g=0,x=0,f=p.matrixWorldInverse;for(let u=0,_=d.length;u<_;u++){let y=d[u];if(y.isDirectionalLight){let v=i.directional[m];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),m++}else if(y.isSpotLight){let v=i.spot[c];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),c++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[a];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),a++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(f),x++}}}return{setup:l,setupView:h,state:i}}function Su(n){let t=new Ug(n),e=[],i=[];function s(p){d.camera=p,e.length=0,i.length=0}function r(p){e.push(p)}function o(p){i.push(p)}function l(){t.setup(e)}function h(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:o}}function Ng(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Su(n),t.set(s,[l])):r>=o.length?(l=new Su(n),o.push(l)):l=o[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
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
}`;function Bg(n,t,e){let i=new Vs,s=new Bt,r=new Bt,o=new ce,l=new Jo({depthPacking:Hf}),h=new Ko,d={},p=e.maxTextureSize,m={[oi]:rn,[rn]:oi,[Xe]:Xe},a=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Fg,fragmentShader:Og}),c=a.clone();c.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(g,a),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let u=this.type;this.render=function(M,T,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ci),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=u!==qn&&this.type===qn,H=u===qn&&this.type!==qn;for(let V=0,D=M.length;V<D;V++){let X=M[V],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let $=G.getFrameExtents();if(s.multiply($),r.copy(G.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/$.y),s.y=r.y*$.y,G.mapSize.y=r.y)),G.map===null||N===!0||H===!0){let Z=this.type!==qn?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new Cn(s.x,s.y,Z),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let F=G.getViewportCount();for(let Z=0;Z<F;Z++){let nt=G.getViewport(Z);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),L.viewport(o),G.updateMatrices(X,Z),i=G.getFrustum(),v(T,E,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===qn&&_(G,E),G.needsUpdate=!1}u=this.type,f.needsUpdate=!1,n.setRenderTarget(b,w,S)};function _(M,T){let E=t.update(x);a.defines.VSM_SAMPLES!==M.blurSamples&&(a.defines.VSM_SAMPLES=M.blurSamples,c.defines.VSM_SAMPLES=M.blurSamples,a.needsUpdate=!0,c.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Cn(s.x,s.y)),a.uniforms.shadow_pass.value=M.map.texture,a.uniforms.resolution.value=M.mapSize,a.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,E,a,x,null),c.uniforms.shadow_pass.value=M.mapPass.texture,c.uniforms.resolution.value=M.mapSize,c.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,E,c,x,null)}function y(M,T,E,b){let w=null,S=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(S!==void 0)w=S;else if(w=E.isPointLight===!0?h:l,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=w.uuid,N=T.uuid,H=d[L];H===void 0&&(H={},d[L]=H);let V=H[N];V===void 0&&(V=w.clone(),H[N]=V,T.addEventListener("dispose",A)),w=V}if(w.visible=T.visible,w.wireframe=T.wireframe,b===qn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:m[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=n.properties.get(w);L.light=E}return w}function v(M,T,E,b,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===qn)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let N=t.update(M),H=M.material;if(Array.isArray(H)){let V=N.groups;for(let D=0,X=V.length;D<X;D++){let G=V[D],$=H[G.materialIndex];if($&&$.visible){let F=y(M,$,b,w);M.onBeforeShadow(n,M,T,E,N,F,G),n.renderBufferDirect(E,null,N,F,M,G),M.onAfterShadow(n,M,T,E,N,F,G)}}}else if(H.visible){let V=y(M,H,b,w);M.onBeforeShadow(n,M,T,E,N,V,null),n.renderBufferDirect(E,null,N,V,M,null),M.onAfterShadow(n,M,T,E,N,V,null)}}let L=M.children;for(let N=0,H=L.length;N<H;N++)v(L[N],T,E,b,w)}function A(M){M.target.removeEventListener("dispose",A);for(let E in d){let b=d[E],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var zg={[ca]:ha,[fa]:pa,[ua]:ma,[Zi]:da,[ha]:ca,[pa]:fa,[ma]:ua,[da]:Zi};function Hg(n,t){function e(){let z=!1,ut=new ce,mt=null,Et=new ce(0,0,0,0);return{setMask:function(ct){mt!==ct&&!z&&(n.colorMask(ct,ct,ct,ct),mt=ct)},setLocked:function(ct){z=ct},setClear:function(ct,st,At,Yt,_e){_e===!0&&(ct*=Yt,st*=Yt,At*=Yt),ut.set(ct,st,At,Yt),Et.equals(ut)===!1&&(n.clearColor(ct,st,At,Yt),Et.copy(ut))},reset:function(){z=!1,mt=null,Et.set(-1,0,0,0)}}}function i(){let z=!1,ut=!1,mt=null,Et=null,ct=null;return{setReversed:function(st){if(ut!==st){let At=t.get("EXT_clip_control");st?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ut=st;let Yt=ct;ct=null,this.setClear(Yt)}},getReversed:function(){return ut},setTest:function(st){st?k(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(st){mt!==st&&!z&&(n.depthMask(st),mt=st)},setFunc:function(st){if(ut&&(st=zg[st]),Et!==st){switch(st){case ca:n.depthFunc(n.NEVER);break;case ha:n.depthFunc(n.ALWAYS);break;case fa:n.depthFunc(n.LESS);break;case Zi:n.depthFunc(n.LEQUAL);break;case ua:n.depthFunc(n.EQUAL);break;case da:n.depthFunc(n.GEQUAL);break;case pa:n.depthFunc(n.GREATER);break;case ma:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=st}},setLocked:function(st){z=st},setClear:function(st){ct!==st&&(ut&&(st=1-st),n.clearDepth(st),ct=st)},reset:function(){z=!1,mt=null,Et=null,ct=null,ut=!1}}}function s(){let z=!1,ut=null,mt=null,Et=null,ct=null,st=null,At=null,Yt=null,_e=null;return{setTest:function(he){z||(he?k(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(he){ut!==he&&!z&&(n.stencilMask(he),ut=he)},setFunc:function(he,Kn,Vn){(mt!==he||Et!==Kn||ct!==Vn)&&(n.stencilFunc(he,Kn,Vn),mt=he,Et=Kn,ct=Vn)},setOp:function(he,Kn,Vn){(st!==he||At!==Kn||Yt!==Vn)&&(n.stencilOp(he,Kn,Vn),st=he,At=Kn,Yt=Vn)},setLocked:function(he){z=he},setClear:function(he){_e!==he&&(n.clearStencil(he),_e=he)},reset:function(){z=!1,ut=null,mt=null,Et=null,ct=null,st=null,At=null,Yt=null,_e=null}}}let r=new e,o=new i,l=new s,h=new WeakMap,d=new WeakMap,p={},m={},a=new WeakMap,c=[],g=null,x=!1,f=null,u=null,_=null,y=null,v=null,A=null,M=null,T=new Ut(0,0,0),E=0,b=!1,w=null,S=null,L=null,N=null,H=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=X>=2);let $=null,F={},Z=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),et=new ce().fromArray(Z),rt=new ce().fromArray(nt);function it(z,ut,mt,Et){let ct=new Uint8Array(4),st=n.createTexture();n.bindTexture(z,st),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<mt;At++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(ut+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return st}let P={};P[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),P[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),P[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),k(n.DEPTH_TEST),o.setFunc(Zi),Vt(!1),Ct(uc),k(n.CULL_FACE),Se(ci);function k(z){p[z]!==!0&&(n.enable(z),p[z]=!0)}function ot(z){p[z]!==!1&&(n.disable(z),p[z]=!1)}function bt(z,ut){return m[z]!==ut?(n.bindFramebuffer(z,ut),m[z]=ut,z===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=ut),z===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function gt(z,ut){let mt=c,Et=!1;if(z){mt=a.get(ut),mt===void 0&&(mt=[],a.set(ut,mt));let ct=z.textures;if(mt.length!==ct.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let st=0,At=ct.length;st<At;st++)mt[st]=n.COLOR_ATTACHMENT0+st;mt.length=ct.length,Et=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(mt)}function qt(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let ve={[wi]:n.FUNC_ADD,[df]:n.FUNC_SUBTRACT,[pf]:n.FUNC_REVERSE_SUBTRACT};ve[mf]=n.MIN,ve[gf]=n.MAX;let U={[xf]:n.ZERO,[_f]:n.ONE,[yf]:n.SRC_COLOR,[Oo]:n.SRC_ALPHA,[Ef]:n.SRC_ALPHA_SATURATE,[Sf]:n.DST_COLOR,[bf]:n.DST_ALPHA,[vf]:n.ONE_MINUS_SRC_COLOR,[Bo]:n.ONE_MINUS_SRC_ALPHA,[wf]:n.ONE_MINUS_DST_COLOR,[Mf]:n.ONE_MINUS_DST_ALPHA,[Tf]:n.CONSTANT_COLOR,[Af]:n.ONE_MINUS_CONSTANT_COLOR,[Cf]:n.CONSTANT_ALPHA,[Rf]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(z,ut,mt,Et,ct,st,At,Yt,_e,he){if(z===ci){x===!0&&(ot(n.BLEND),x=!1);return}if(x===!1&&(k(n.BLEND),x=!0),z!==uf){if(z!==f||he!==b){if((u!==wi||v!==wi)&&(n.blendEquation(n.FUNC_ADD),u=wi,v=wi),he)switch(z){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.ONE,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,y=null,A=null,M=null,T.set(0,0,0),E=0,f=z,b=he}return}ct=ct||ut,st=st||mt,At=At||Et,(ut!==u||ct!==v)&&(n.blendEquationSeparate(ve[ut],ve[ct]),u=ut,v=ct),(mt!==_||Et!==y||st!==A||At!==M)&&(n.blendFuncSeparate(U[mt],U[Et],U[st],U[At]),_=mt,y=Et,A=st,M=At),(Yt.equals(T)===!1||_e!==E)&&(n.blendColor(Yt.r,Yt.g,Yt.b,_e),T.copy(Yt),E=_e),f=z,b=!1}function $t(z,ut){z.side===Xe?ot(n.CULL_FACE):k(n.CULL_FACE);let mt=z.side===rn;ut&&(mt=!mt),Vt(mt),z.blending===$i&&z.transparent===!1?Se(ci):Se(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Et=z.stencilWrite;l.setTest(Et),Et&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Rt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(z){w!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),w=z)}function Ct(z){z!==cf?(k(n.CULL_FACE),z!==S&&(z===uc?n.cullFace(n.BACK):z===hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),S=z}function we(z){z!==L&&(D&&n.lineWidth(z),L=z)}function Rt(z,ut,mt){z?(k(n.POLYGON_OFFSET_FILL),(N!==ut||H!==mt)&&(n.polygonOffset(ut,mt),N=ut,H=mt)):ot(n.POLYGON_OFFSET_FILL)}function Jt(z){z?k(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function ke(z){z===void 0&&(z=n.TEXTURE0+V-1),$!==z&&(n.activeTexture(z),$=z)}function Ie(z,ut,mt){mt===void 0&&($===null?mt=n.TEXTURE0+V-1:mt=$);let Et=F[mt];Et===void 0&&(Et={type:void 0,texture:void 0},F[mt]=Et),(Et.type!==z||Et.texture!==ut)&&($!==mt&&(n.activeTexture(mt),$=mt),n.bindTexture(z,ut||P[z]),Et.type=z,Et.texture=ut)}function I(){let z=F[$];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(z){et.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),et.copy(z))}function Ht(z){rt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),rt.copy(z))}function Dt(z,ut){let mt=d.get(ut);mt===void 0&&(mt=new WeakMap,d.set(ut,mt));let Et=mt.get(z);Et===void 0&&(Et=n.getUniformBlockIndex(ut,z.name),mt.set(z,Et))}function _t(z,ut){let Et=d.get(ut).get(z);h.get(ut)!==Et&&(n.uniformBlockBinding(ut,Et,z.__bindingPointIndex),h.set(ut,Et))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},$=null,F={},m={},a=new WeakMap,c=[],g=null,x=!1,f=null,u=null,_=null,y=null,v=null,A=null,M=null,T=new Ut(0,0,0),E=0,b=!1,w=null,S=null,L=null,N=null,H=null,et.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:k,disable:ot,bindFramebuffer:bt,drawBuffers:gt,useProgram:qt,setBlending:Se,setMaterial:$t,setFlipSided:Vt,setCullFace:Ct,setLineWidth:we,setPolygonOffset:Rt,setScissorTest:Jt,activeTexture:ke,bindTexture:Ie,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:Y,texImage2D:Pt,texImage3D:ft,updateUBOMapping:Dt,uniformBlockBinding:_t,texStorage2D:pt,texStorage3D:It,texSubImage2D:tt,texSubImage3D:lt,compressedTexSubImage2D:j,compressedTexSubImage3D:Lt,scissor:vt,viewport:Ht,reset:Zt}}function Vg(n,t,e,i,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Bt,p=new WeakMap,m,a=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,C){return c?new OffscreenCanvas(I,C):Ns("canvas")}function x(I,C,Y){let tt=1,lt=Ie(I);if((lt.width>Y||lt.height>Y)&&(tt=Y/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(tt*lt.width),Lt=Math.floor(tt*lt.height);m===void 0&&(m=g(j,Lt));let pt=C?g(j,Lt):m;return pt.width=j,pt.height=Lt,pt.getContext("2d").drawImage(I,0,0,j,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+j+"x"+Lt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function f(I){return I.generateMipmaps}function u(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,C,Y,tt,lt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=C;if(C===n.RED&&(Y===n.FLOAT&&(j=n.R32F),Y===n.HALF_FLOAT&&(j=n.R16F),Y===n.UNSIGNED_BYTE&&(j=n.R8)),C===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.R8UI),Y===n.UNSIGNED_SHORT&&(j=n.R16UI),Y===n.UNSIGNED_INT&&(j=n.R32UI),Y===n.BYTE&&(j=n.R8I),Y===n.SHORT&&(j=n.R16I),Y===n.INT&&(j=n.R32I)),C===n.RG&&(Y===n.FLOAT&&(j=n.RG32F),Y===n.HALF_FLOAT&&(j=n.RG16F),Y===n.UNSIGNED_BYTE&&(j=n.RG8)),C===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RG8UI),Y===n.UNSIGNED_SHORT&&(j=n.RG16UI),Y===n.UNSIGNED_INT&&(j=n.RG32UI),Y===n.BYTE&&(j=n.RG8I),Y===n.SHORT&&(j=n.RG16I),Y===n.INT&&(j=n.RG32I)),C===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGB16UI),Y===n.UNSIGNED_INT&&(j=n.RGB32UI),Y===n.BYTE&&(j=n.RGB8I),Y===n.SHORT&&(j=n.RGB16I),Y===n.INT&&(j=n.RGB32I)),C===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),Y===n.UNSIGNED_INT&&(j=n.RGBA32UI),Y===n.BYTE&&(j=n.RGBA8I),Y===n.SHORT&&(j=n.RGBA16I),Y===n.INT&&(j=n.RGBA32I)),C===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),C===n.RGBA){let Lt=lt?Er:se.getTransfer(tt);Y===n.FLOAT&&(j=n.RGBA32F),Y===n.HALF_FLOAT&&(j=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(j=Lt===fe?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(I,C){let Y;return I?C===null||C===Li||C===qs?Y=n.DEPTH24_STENCIL8:C===Bn?Y=n.DEPTH32F_STENCIL8:C===Xs&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Li||C===qs?Y=n.DEPTH_COMPONENT24:C===Bn?Y=n.DEPTH_COMPONENT32F:C===Xs&&(Y=n.DEPTH_COMPONENT16),Y}function A(I,C){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==hn&&I.minFilter!==Ke?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function M(I){let C=I.target;C.removeEventListener("dispose",M),E(C),C.isVideoTexture&&p.delete(C)}function T(I){let C=I.target;C.removeEventListener("dispose",T),w(C)}function E(I){let C=i.get(I);if(C.__webglInit===void 0)return;let Y=I.source,tt=a.get(Y);if(tt){let lt=tt[C.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(I),Object.keys(tt).length===0&&a.delete(Y)}i.remove(I)}function b(I){let C=i.get(I);n.deleteTexture(C.__webglTexture);let Y=I.source,tt=a.get(Y);delete tt[C.__cacheKey],o.memory.textures--}function w(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let lt=0;lt<C.__webglFramebuffer[tt].length;lt++)n.deleteFramebuffer(C.__webglFramebuffer[tt][lt]);else n.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)n.deleteFramebuffer(C.__webglFramebuffer[tt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Y=I.textures;for(let tt=0,lt=Y.length;tt<lt;tt++){let j=i.get(Y[tt]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(Y[tt])}i.remove(I)}let S=0;function L(){S=0}function N(){let I=S;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),S+=1,I}function H(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function V(I,C){let Y=i.get(I);if(I.isVideoTexture&&Jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(Y,I,C);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+C)}function D(I,C){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){P(Y,I,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+C)}function X(I,C){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){P(Y,I,C);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+C)}function G(I,C){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){k(Y,I,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+C)}let $={[Ei]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},F={[hn]:n.NEAREST,[Bf]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[Ke]:n.LINEAR,[va]:n.LINEAR_MIPMAP_NEAREST,[Yn]:n.LINEAR_MIPMAP_LINEAR},Z={[kf]:n.NEVER,[$f]:n.ALWAYS,[Gf]:n.LESS,[wc]:n.LEQUAL,[Wf]:n.EQUAL,[Yf]:n.GEQUAL,[Xf]:n.GREATER,[qf]:n.NOTEQUAL};function nt(I,C){if(C.type===Bn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Ke||C.magFilter===va||C.magFilter===Zr||C.magFilter===Yn||C.minFilter===Ke||C.minFilter===va||C.minFilter===Zr||C.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,$[C.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,$[C.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,$[C.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,F[C.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,F[C.minFilter]),C.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Z[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===hn||C.minFilter!==Zr&&C.minFilter!==Yn||C.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function et(I,C){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",M));let tt=C.source,lt=a.get(tt);lt===void 0&&(lt={},a.set(tt,lt));let j=H(C);if(j!==I.__cacheKey){lt[j]===void 0&&(lt[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[j].usedTimes++;let Lt=lt[I.__cacheKey];Lt!==void 0&&(lt[I.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(C)),I.__cacheKey=j,I.__webglTexture=lt[j].texture}return Y}function rt(I,C,Y){return Math.floor(Math.floor(I/Y)/C)}function it(I,C,Y,tt){let j=I.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Y,tt,C.data);else{j.sort((ft,vt)=>ft.start-vt.start);let Lt=0;for(let ft=1;ft<j.length;ft++){let vt=j[Lt],Ht=j[ft],Dt=vt.start+vt.count,_t=rt(Ht.start,C.width,4),Zt=rt(vt.start,C.width,4);Ht.start<=Dt+1&&_t===Zt&&rt(Ht.start+Ht.count-1,C.width,4)===_t?vt.count=Math.max(vt.count,Ht.start+Ht.count-vt.start):(++Lt,j[Lt]=Ht)}j.length=Lt+1;let pt=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Pt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ft=0,vt=j.length;ft<vt;ft++){let Ht=j[ft],Dt=Math.floor(Ht.start/4),_t=Math.ceil(Ht.count/4),Zt=Dt%C.width,z=Math.floor(Dt/C.width),ut=_t,mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,Zt,z,ut,mt,Y,tt,C.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function P(I,C,Y){let tt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=n.TEXTURE_3D);let lt=et(I,C),j=C.source;e.bindTexture(tt,I.__webglTexture,n.TEXTURE0+Y);let Lt=i.get(j);if(j.version!==Lt.__version||lt===!0){e.activeTexture(n.TEXTURE0+Y);let pt=se.getPrimaries(se.workingColorSpace),It=C.colorSpace===di?null:se.getPrimaries(C.colorSpace),Pt=C.colorSpace===di||pt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ft=x(C.image,!1,s.maxTextureSize);ft=ke(C,ft);let vt=r.convert(C.format,C.colorSpace),Ht=r.convert(C.type),Dt=y(C.internalFormat,vt,Ht,C.colorSpace,C.isVideoTexture);nt(tt,C);let _t,Zt=C.mipmaps,z=C.isVideoTexture!==!0,ut=Lt.__version===void 0||lt===!0,mt=j.dataReady,Et=A(C,ft);if(C.isDepthTexture)Dt=v(C.format===Ys,C.type),ut&&(z?e.texStorage2D(n.TEXTURE_2D,1,Dt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,Dt,ft.width,ft.height,0,vt,Ht,null));else if(C.isDataTexture)if(Zt.length>0){z&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,Dt,Zt[0].width,Zt[0].height);for(let ct=0,st=Zt.length;ct<st;ct++)_t=Zt[ct],z?mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,_t.width,_t.height,vt,Ht,_t.data):e.texImage2D(n.TEXTURE_2D,ct,Dt,_t.width,_t.height,0,vt,Ht,_t.data);C.generateMipmaps=!1}else z?(ut&&e.texStorage2D(n.TEXTURE_2D,Et,Dt,ft.width,ft.height),mt&&it(C,ft,vt,Ht)):e.texImage2D(n.TEXTURE_2D,0,Dt,ft.width,ft.height,0,vt,Ht,ft.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){z&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Dt,Zt[0].width,Zt[0].height,ft.depth);for(let ct=0,st=Zt.length;ct<st;ct++)if(_t=Zt[ct],C.format!==on)if(vt!==null)if(z){if(mt)if(C.layerUpdates.size>0){let At=Ic(_t.width,_t.height,C.format,C.type);for(let Yt of C.layerUpdates){let _e=_t.data.subarray(Yt*At/_t.data.BYTES_PER_ELEMENT,(Yt+1)*At/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Yt,_t.width,_t.height,1,vt,_e)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,_t.width,_t.height,ft.depth,vt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Dt,_t.width,_t.height,ft.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,_t.width,_t.height,ft.depth,vt,Ht,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Dt,_t.width,_t.height,ft.depth,0,vt,Ht,_t.data)}else{z&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,Dt,Zt[0].width,Zt[0].height);for(let ct=0,st=Zt.length;ct<st;ct++)_t=Zt[ct],C.format!==on?vt!==null?z?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Dt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,_t.width,_t.height,vt,Ht,_t.data):e.texImage2D(n.TEXTURE_2D,ct,Dt,_t.width,_t.height,0,vt,Ht,_t.data)}else if(C.isDataArrayTexture)if(z){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Dt,ft.width,ft.height,ft.depth),mt)if(C.layerUpdates.size>0){let ct=Ic(ft.width,ft.height,C.format,C.type);for(let st of C.layerUpdates){let At=ft.data.subarray(st*ct/ft.data.BYTES_PER_ELEMENT,(st+1)*ct/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,ft.width,ft.height,1,vt,Ht,At)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,vt,Ht,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,ft.width,ft.height,ft.depth,0,vt,Ht,ft.data);else if(C.isData3DTexture)z?(ut&&e.texStorage3D(n.TEXTURE_3D,Et,Dt,ft.width,ft.height,ft.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,vt,Ht,ft.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,ft.width,ft.height,ft.depth,0,vt,Ht,ft.data);else if(C.isFramebufferTexture){if(ut)if(z)e.texStorage2D(n.TEXTURE_2D,Et,Dt,ft.width,ft.height);else{let ct=ft.width,st=ft.height;for(let At=0;At<Et;At++)e.texImage2D(n.TEXTURE_2D,At,Dt,ct,st,0,vt,Ht,null),ct>>=1,st>>=1}}else if(Zt.length>0){if(z&&ut){let ct=Ie(Zt[0]);e.texStorage2D(n.TEXTURE_2D,Et,Dt,ct.width,ct.height)}for(let ct=0,st=Zt.length;ct<st;ct++)_t=Zt[ct],z?mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt,Ht,_t):e.texImage2D(n.TEXTURE_2D,ct,Dt,vt,Ht,_t);C.generateMipmaps=!1}else if(z){if(ut){let ct=Ie(ft);e.texStorage2D(n.TEXTURE_2D,Et,Dt,ct.width,ct.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Ht,ft)}else e.texImage2D(n.TEXTURE_2D,0,Dt,vt,Ht,ft);f(C)&&u(tt),Lt.__version=j.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function k(I,C,Y){if(C.image.length!==6)return;let tt=et(I,C),lt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let j=i.get(lt);if(lt.version!==j.__version||tt===!0){e.activeTexture(n.TEXTURE0+Y);let Lt=se.getPrimaries(se.workingColorSpace),pt=C.colorSpace===di?null:se.getPrimaries(C.colorSpace),It=C.colorSpace===di||Lt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Pt=C.isCompressedTexture||C.image[0].isCompressedTexture,ft=C.image[0]&&C.image[0].isDataTexture,vt=[];for(let st=0;st<6;st++)!Pt&&!ft?vt[st]=x(C.image[st],!0,s.maxCubemapSize):vt[st]=ft?C.image[st].image:C.image[st],vt[st]=ke(C,vt[st]);let Ht=vt[0],Dt=r.convert(C.format,C.colorSpace),_t=r.convert(C.type),Zt=y(C.internalFormat,Dt,_t,C.colorSpace),z=C.isVideoTexture!==!0,ut=j.__version===void 0||tt===!0,mt=lt.dataReady,Et=A(C,Ht);nt(n.TEXTURE_CUBE_MAP,C);let ct;if(Pt){z&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Zt,Ht.width,Ht.height);for(let st=0;st<6;st++){ct=vt[st].mipmaps;for(let At=0;At<ct.length;At++){let Yt=ct[At];C.format!==on?Dt!==null?z?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,At,0,0,Yt.width,Yt.height,Dt,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,At,Zt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,At,0,0,Yt.width,Yt.height,Dt,_t,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,At,Zt,Yt.width,Yt.height,0,Dt,_t,Yt.data)}}}else{if(ct=C.mipmaps,z&&ut){ct.length>0&&Et++;let st=Ie(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(ft){z?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,vt[st].width,vt[st].height,Dt,_t,vt[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,vt[st].width,vt[st].height,0,Dt,_t,vt[st].data);for(let At=0;At<ct.length;At++){let _e=ct[At].image[st].image;z?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,At+1,0,0,_e.width,_e.height,Dt,_t,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,At+1,Zt,_e.width,_e.height,0,Dt,_t,_e.data)}}else{z?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Dt,_t,vt[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Dt,_t,vt[st]);for(let At=0;At<ct.length;At++){let Yt=ct[At];z?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,At+1,0,0,Dt,_t,Yt.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,At+1,Zt,Dt,_t,Yt.image[st])}}}f(C)&&u(n.TEXTURE_CUBE_MAP),j.__version=lt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function ot(I,C,Y,tt,lt,j){let Lt=r.convert(Y.format,Y.colorSpace),pt=r.convert(Y.type),It=y(Y.internalFormat,Lt,pt,Y.colorSpace),Pt=i.get(C),ft=i.get(Y);if(ft.__renderTarget=C,!Pt.__hasExternalTextures){let vt=Math.max(1,C.width>>j),Ht=Math.max(1,C.height>>j);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,j,It,vt,Ht,C.depth,0,Lt,pt,null):e.texImage2D(lt,j,It,vt,Ht,0,Lt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Rt(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,lt,ft.__webglTexture,0,we(C)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,lt,ft.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(I,C,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),C.depthBuffer){let tt=C.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,j=v(C.stencilBuffer,lt),Lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=we(C);Rt(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,j,C.width,C.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,j,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,j,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,I)}else{let tt=C.textures;for(let lt=0;lt<tt.length;lt++){let j=tt[lt],Lt=r.convert(j.format,j.colorSpace),pt=r.convert(j.type),It=y(j.internalFormat,Lt,pt,j.colorSpace),Pt=we(C);Y&&Rt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,It,C.width,C.height):Rt(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,It,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,It,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let lt=tt.__webglTexture,j=we(C);if(C.depthTexture.format===Us)Rt(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(C.depthTexture.format===Ys)Rt(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function qt(I){let C=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){let lt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),C.__depthDisposeCallback=lt}C.__boundDepthTexture=tt}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let tt=I.texture.mipmaps;tt&&tt.length>0?gt(C.__webglFramebuffer[0],I):gt(C.__webglFramebuffer,I)}else if(Y){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=n.createRenderbuffer(),bt(C.__webglDepthbuffer[tt],I,!1);else{let lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,j)}}else{let tt=I.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),bt(C.__webglDepthbuffer,I,!1);else{let lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(I,C,Y){let tt=i.get(I);C!==void 0&&ot(tt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&qt(I)}function U(I){let C=I.texture,Y=i.get(I),tt=i.get(C);I.addEventListener("dispose",T);let lt=I.textures,j=I.isWebGLCubeRenderTarget===!0,Lt=lt.length>1;if(Lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=C.version,o.memory.textures++),j){Y.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[pt]=[];for(let It=0;It<C.mipmaps.length;It++)Y.__webglFramebuffer[pt][It]=n.createFramebuffer()}else Y.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let pt=0;pt<C.mipmaps.length;pt++)Y.__webglFramebuffer[pt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let pt=0,It=lt.length;pt<It;pt++){let Pt=i.get(lt[pt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Rt(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let pt=0;pt<lt.length;pt++){let It=lt[pt];Y.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[pt]);let Pt=r.convert(It.format,It.colorSpace),ft=r.convert(It.type),vt=y(It.internalFormat,Pt,ft,It.colorSpace,I.isXRRenderTarget===!0),Ht=we(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,vt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),bt(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),nt(n.TEXTURE_CUBE_MAP,C);for(let pt=0;pt<6;pt++)if(C.mipmaps&&C.mipmaps.length>0)for(let It=0;It<C.mipmaps.length;It++)ot(Y.__webglFramebuffer[pt][It],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It);else ot(Y.__webglFramebuffer[pt],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);f(C)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let pt=0,It=lt.length;pt<It;pt++){let Pt=lt[pt],ft=i.get(Pt),vt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,ft.__webglTexture),nt(vt,Pt),ot(Y.__webglFramebuffer,I,Pt,n.COLOR_ATTACHMENT0+pt,vt,0),f(Pt)&&u(vt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),nt(pt,C),C.mipmaps&&C.mipmaps.length>0)for(let It=0;It<C.mipmaps.length;It++)ot(Y.__webglFramebuffer[It],I,C,n.COLOR_ATTACHMENT0,pt,It);else ot(Y.__webglFramebuffer,I,C,n.COLOR_ATTACHMENT0,pt,0);f(C)&&u(pt),e.unbindTexture()}I.depthBuffer&&qt(I)}function Se(I){let C=I.textures;for(let Y=0,tt=C.length;Y<tt;Y++){let lt=C[Y];if(f(lt)){let j=_(I),Lt=i.get(lt).__webglTexture;e.bindTexture(j,Lt),u(j),e.unbindTexture()}}}let $t=[],Vt=[];function Ct(I){if(I.samples>0){if(Rt(I)===!1){let C=I.textures,Y=I.width,tt=I.height,lt=n.COLOR_BUFFER_BIT,j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(I),pt=C.length>1;if(pt)for(let Pt=0;Pt<C.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let It=I.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<C.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let ft=i.get(C[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,lt,n.NEAREST),h===!0&&($t.length=0,Vt.length=0,$t.push(n.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&($t.push(j),Vt.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Pt=0;Pt<C.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let ft=i.get(C[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){let C=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function we(I){return Math.min(s.maxSamples,I.samples)}function Rt(I){let C=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Jt(I){let C=o.render.frame;p.get(I)!==C&&(p.set(I,C),I.update())}function ke(I,C){let Y=I.colorSpace,tt=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Ji&&Y!==di&&(se.getTransfer(Y)===fe?(tt!==on||lt!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=D,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=ve,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Rt}function kg(n,t){function e(i,s=di){let r,o=se.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Ma)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xc)return n.BYTE;if(i===_c)return n.SHORT;if(i===Xs)return n.UNSIGNED_SHORT;if(i===ba)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===ui)return n.HALF_FLOAT;if(i===bc)return n.ALPHA;if(i===Mc)return n.RGB;if(i===on)return n.RGBA;if(i===Us)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===wa)return n.RED;if(i===Ea)return n.RED_INTEGER;if(i===Sc)return n.RG;if(i===Ta)return n.RG_INTEGER;if(i===Aa)return n.RGBA_INTEGER;if(i===Jr||i===Kr||i===jr||i===Qr)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ca||i===Ra||i===Ia||i===Pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Da||i===La||i===Ua)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Da||i===La)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ua)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Na||i===Fa||i===Oa||i===Ba||i===za||i===Ha||i===Va||i===ka||i===Ga||i===Wa||i===Xa||i===qa||i===Ya||i===$a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Na)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ba)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===za)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ha)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Va)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ka)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ga)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ya)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$a)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Za||i===Ja||i===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Za)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ja||i===Qa||i===tl||i===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vn({vertexShader:Gg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends ai{constructor(t,e){super();let i=this,s=null,r=1,o=null,l="local-floor",h=1,d=null,p=null,m=null,a=null,c=null,g=null,x=typeof XRWebGLBinding<"u",f=new Gc,u={},_=e.getContextAttributes(),y=null,v=null,A=[],M=[],T=new Bt,E=null,b=new Fe;b.viewport=new ce;let w=new Fe;w.viewport=new ce;let S=[b,w],L=new la,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let k=A[P];return k===void 0&&(k=new Hs,A[P]=k),k.getTargetRaySpace()},this.getControllerGrip=function(P){let k=A[P];return k===void 0&&(k=new Hs,A[P]=k),k.getGripSpace()},this.getHand=function(P){let k=A[P];return k===void 0&&(k=new Hs,A[P]=k),k.getHandSpace()};function V(P){let k=M.indexOf(P.inputSource);if(k===-1)return;let ot=A[k];ot!==void 0&&(ot.update(P.inputSource,P.frame,d||o),ot.dispatchEvent({type:P.type,data:P.inputSource}))}function D(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",X);for(let P=0;P<A.length;P++){let k=M[P];k!==null&&(M[P]=null,A[P].disconnect(k))}N=null,H=null,f.reset();for(let P in u)delete u[P];t.setRenderTarget(y),c=null,a=null,m=null,s=null,v=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){l=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(P){d=P},this.getBaseLayer=function(){return a!==null?a:c},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",D),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,bt=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?Ys:Us,bt=_.stencil?qs:Li);let qt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};m=this.getBinding(),a=m.createProjectionLayer(qt),s.updateRenderState({layers:[a]}),t.setPixelRatio(1),t.setSize(a.textureWidth,a.textureHeight,!1),v=new Cn(a.textureWidth,a.textureHeight,{format:on,type:Mn,depthTexture:new Br(a.textureWidth,a.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:c}),t.setPixelRatio(1),t.setSize(c.framebufferWidth,c.framebufferHeight,!1),v=new Cn(c.framebufferWidth,c.framebufferHeight,{format:on,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),d=null,o=await s.requestReferenceSpace(l),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function X(P){for(let k=0;k<P.removed.length;k++){let ot=P.removed[k],bt=M.indexOf(ot);bt>=0&&(M[bt]=null,A[bt].disconnect(ot))}for(let k=0;k<P.added.length;k++){let ot=P.added[k],bt=M.indexOf(ot);if(bt===-1){for(let qt=0;qt<A.length;qt++)if(qt>=M.length){M.push(ot),bt=qt;break}else if(M[qt]===null){M[qt]=ot,bt=qt;break}if(bt===-1)break}let gt=A[bt];gt&&gt.connect(ot)}}let G=new B,$=new B;function F(P,k,ot){G.setFromMatrixPosition(k.matrixWorld),$.setFromMatrixPosition(ot.matrixWorld);let bt=G.distanceTo($),gt=k.projectionMatrix.elements,qt=ot.projectionMatrix.elements,ve=gt[14]/(gt[10]-1),U=gt[14]/(gt[10]+1),Se=(gt[9]+1)/gt[5],$t=(gt[9]-1)/gt[5],Vt=(gt[8]-1)/gt[0],Ct=(qt[8]+1)/qt[0],we=ve*Vt,Rt=ve*Ct,Jt=bt/(-Vt+Ct),ke=Jt*-Vt;if(k.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(ke),P.translateZ(Jt),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),gt[10]===-1)P.projectionMatrix.copy(k.projectionMatrix),P.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let Ie=ve+Jt,I=U+Jt,C=we-ke,Y=Rt+(bt-ke),tt=Se*U/I*Ie,lt=$t*U/I*Ie;P.projectionMatrix.makePerspective(C,Y,tt,lt,Ie,I),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function Z(P,k){k===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(k.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let k=P.near,ot=P.far;f.texture!==null&&(f.depthNear>0&&(k=f.depthNear),f.depthFar>0&&(ot=f.depthFar)),L.near=w.near=b.near=k,L.far=w.far=b.far=ot,(N!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,H=L.far),L.layers.mask=P.layers.mask|6,b.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;let bt=P.parent,gt=L.cameras;Z(L,bt);for(let qt=0;qt<gt.length;qt++)Z(gt[qt],bt);gt.length===2?F(L,b,w):L.projectionMatrix.copy(b.projectionMatrix),nt(P,L,bt)};function nt(P,k,ot){ot===null?P.matrix.copy(k.matrixWorld):(P.matrix.copy(ot.matrixWorld),P.matrix.invert(),P.matrix.multiply(k.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(k.projectionMatrix),P.projectionMatrixInverse.copy(k.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=ko*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(a===null&&c===null))return h},this.setFoveation=function(P){h=P,a!==null&&(a.fixedFoveation=P),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=P)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(P){return u[P]};let et=null;function rt(P,k){if(p=k.getViewerPose(d||o),g=k,p!==null){let ot=p.views;c!==null&&(t.setRenderTargetFramebuffer(v,c.framebuffer),t.setRenderTarget(v));let bt=!1;ot.length!==L.cameras.length&&(L.cameras.length=0,bt=!0);for(let U=0;U<ot.length;U++){let Se=ot[U],$t=null;if(c!==null)$t=c.getViewport(Se);else{let Ct=m.getViewSubImage(a,Se);$t=Ct.viewport,U===0&&(t.setRenderTargetTextures(v,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(v))}let Vt=S[U];Vt===void 0&&(Vt=new Fe,Vt.layers.enable(U),Vt.viewport=new ce,S[U]=Vt),Vt.matrix.fromArray(Se.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Se.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set($t.x,$t.y,$t.width,$t.height),U===0&&(L.matrix.copy(Vt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),bt===!0&&L.cameras.push(Vt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=i.getBinding();let U=m.getDepthInformation(ot[0]);U&&U.isValid&&U.texture&&f.init(U,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),m=i.getBinding();for(let U=0;U<ot.length;U++){let Se=ot[U].camera;if(Se){let $t=u[Se];$t||($t=new zr,u[Se]=$t);let Vt=m.getCameraImage(Se);$t.sourceTexture=Vt}}}}for(let ot=0;ot<A.length;ot++){let bt=M[ot],gt=A[ot];bt!==null&&gt!==void 0&&gt.update(bt,k,d||o)}et&&et(P,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}let it=new wu;it.setAnimationLoop(rt),this.setAnimationLoop=function(P){et=P},this.dispose=function(){}}},os=new Ye,Xg=new re;function qg(n,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function i(f,u){u.color.getRGB(f.fogColor.value,Ac(n)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,_,y,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(f,u):u.isMeshToonMaterial?(r(f,u),m(f,u)):u.isMeshPhongMaterial?(r(f,u),p(f,u)):u.isMeshStandardMaterial?(r(f,u),a(f,u),u.isMeshPhysicalMaterial&&c(f,u,v)):u.isMeshMatcapMaterial?(r(f,u),g(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),x(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(o(f,u),u.isLineDashedMaterial&&l(f,u)):u.isPointsMaterial?h(f,u,_,y):u.isSpriteMaterial?d(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===rn&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===rn&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let _=t.get(u),y=_.envMap,v=_.envMapRotation;y&&(f.envMap.value=y,os.copy(v),os.x*=-1,os.y*=-1,os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),f.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(os)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function o(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function l(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function h(f,u,_,y){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*_,f.scale.value=y*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function d(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function p(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function m(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function a(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function c(f,u,_){f.ior.value=u.ior,u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===rn&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,u){u.matcap&&(f.matcap.value=u.matcap)}function x(f,u){let _=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yg(n,t,e,i){let s={},r={},o=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function d(_,y){let v=s[_.id];v===void 0&&(g(_),v=p(_),s[_.id]=v,_.addEventListener("dispose",f));let A=y.program;i.updateUBOMapping(_,A);let M=t.render.frame;r[_.id]!==M&&(a(_),r[_.id]=M)}function p(_){let y=m();_.__bindingPointIndex=y;let v=n.createBuffer(),A=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function m(){for(let _=0;_<l;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function a(_){let y=s[_.id],v=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,T=v.length;M<T;M++){let E=Array.isArray(v[M])?v[M]:[v[M]];for(let b=0,w=E.length;b<w;b++){let S=E[b];if(c(S,M,b,A)===!0){let L=S.__offset,N=Array.isArray(S.value)?S.value:[S.value],H=0;for(let V=0;V<N.length;V++){let D=N[V],X=x(D);typeof D=="number"||typeof D=="boolean"?(S.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,L+H,S.__data)):D.isMatrix3?(S.__data[0]=D.elements[0],S.__data[1]=D.elements[1],S.__data[2]=D.elements[2],S.__data[3]=0,S.__data[4]=D.elements[3],S.__data[5]=D.elements[4],S.__data[6]=D.elements[5],S.__data[7]=0,S.__data[8]=D.elements[6],S.__data[9]=D.elements[7],S.__data[10]=D.elements[8],S.__data[11]=0):(D.toArray(S.__data,H),H+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,y,v,A){let M=_.value,T=y+"_"+v;if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:A[T]=M.clone(),!0;{let E=A[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(_){let y=_.uniforms,v=0,A=16;for(let T=0,E=y.length;T<E;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,S=b.length;w<S;w++){let L=b[w],N=Array.isArray(L.value)?L.value:[L.value];for(let H=0,V=N.length;H<V;H++){let D=N[H],X=x(D),G=v%A,$=G%X.boundary,F=G+$;v+=$,F!==0&&A-F<X.storage&&(v+=A-F),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=X.storage}}}let M=v%A;return M>0&&(v+=A-M),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function f(_){let y=_.target;y.removeEventListener("dispose",f);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:h,update:d,dispose:u}}var al=class{constructor(t={}){let{canvas:e=Zf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:a=!1}=t;this.isWebGLRenderer=!0;let c;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=i.getContextAttributes().alpha}else c=o;let g=new Uint32Array(4),x=new Int32Array(4),f=null,u=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=Ne;let M=0,T=0,E=null,b=-1,w=null,S=new ce,L=new ce,N=null,H=new Ut(0),V=0,D=e.width,X=e.height,G=1,$=null,F=null,Z=new ce(0,0,D,X),nt=new ce(0,0,D,X),et=!1,rt=new Vs,it=!1,P=!1,k=new re,ot=new B,bt=new ce,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ve(){return E===null?G:1}let U=i;function Se(R,W){return e.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ct,!1),U===null){let W="webgl2";if(U=Se(W,R),U===null)throw Se(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let $t,Vt,Ct,we,Rt,Jt,ke,Ie,I,C,Y,tt,lt,j,Lt,pt,It,Pt,ft,vt,Ht,Dt,_t,Zt;function z(){$t=new f1(U),$t.init(),Dt=new kg(U,$t),Vt=new s1(U,$t,t,Dt),Ct=new Hg(U,$t),Vt.reversedDepthBuffer&&a&&Ct.buffers.depth.setReversed(!0),we=new p1(U),Rt=new Ag,Jt=new Vg(U,$t,Ct,Rt,Vt,Dt,we),ke=new o1(v),Ie=new h1(v),I=new vp(U),_t=new n1(U,I),C=new u1(U,I,we,_t),Y=new g1(U,C,I,we),ft=new m1(U,Vt,Jt),pt=new r1(Rt),tt=new Tg(v,ke,Ie,$t,Vt,_t,pt),lt=new qg(v,Rt),j=new Rg,Lt=new Ng($t),Pt=new e1(v,ke,Ie,Ct,Y,c,h),It=new Bg(v,Y,Vt),Zt=new Yg(U,we,Vt,Ct),vt=new i1(U,$t,we),Ht=new d1(U,$t,we),we.programs=tt.programs,v.capabilities=Vt,v.extensions=$t,v.properties=Rt,v.renderLists=j,v.shadowMap=It,v.state=Ct,v.info=we}z();let ut=new Wc(v,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=$t.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=$t.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(D,X,!1))},this.getSize=function(R){return R.set(D,X)},this.setSize=function(R,W,J=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,X=W,e.width=Math.floor(R*G),e.height=Math.floor(W*G),J===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(D*G,X*G).floor()},this.setDrawingBufferSize=function(R,W,J){D=R,X=W,G=J,e.width=Math.floor(R*J),e.height=Math.floor(W*J),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,W,J,K){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,W,J,K),Ct.viewport(S.copy(Z).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(nt)},this.setScissor=function(R,W,J,K){R.isVector4?nt.set(R.x,R.y,R.z,R.w):nt.set(R,W,J,K),Ct.scissor(L.copy(nt).multiplyScalar(G).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){Ct.setScissorTest(et=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){F=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,J=!0){let K=0;if(R){let q=!1;if(E!==null){let ht=E.texture.format;q=ht===Aa||ht===Ta||ht===Ea}if(q){let ht=E.texture.type,yt=ht===Mn||ht===Li||ht===Xs||ht===qs||ht===Ma||ht===Sa,Tt=Pt.getClearColor(),St=Pt.getClearAlpha(),zt=Tt.r,kt=Tt.g,Ft=Tt.b;yt?(g[0]=zt,g[1]=kt,g[2]=Ft,g[3]=St,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=zt,x[1]=kt,x[2]=Ft,x[3]=St,U.clearBufferiv(U.COLOR,0,x))}else K|=U.COLOR_BUFFER_BIT}W&&(K|=U.DEPTH_BUFFER_BIT),J&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Pt.dispose(),j.dispose(),Lt.dispose(),Rt.dispose(),ke.dispose(),Ie.dispose(),Y.dispose(),_t.dispose(),Zt.dispose(),tt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Vn),ut.removeEventListener("sessionend",Ch),Vi.stop()};function mt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=we.autoReset,W=It.enabled,J=It.autoUpdate,K=It.needsUpdate,q=It.type;z(),we.autoReset=R,It.enabled=W,It.autoUpdate=J,It.needsUpdate=K,It.type=q}function ct(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function st(R){let W=R.target;W.removeEventListener("dispose",st),At(W)}function At(R){Yt(R),Rt.remove(R)}function Yt(R){let W=Rt.get(R).programs;W!==void 0&&(W.forEach(function(J){tt.releaseProgram(J)}),R.isShaderMaterial&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,J,K,q,ht){W===null&&(W=gt);let yt=q.isMesh&&q.matrixWorld.determinant()<0,Tt=Pd(R,W,J,K,q);Ct.setMaterial(K,yt);let St=J.index,zt=1;if(K.wireframe===!0){if(St=C.getWireframeAttribute(J),St===void 0)return;zt=2}let kt=J.drawRange,Ft=J.attributes.position,Qt=kt.start*zt,de=(kt.start+kt.count)*zt;ht!==null&&(Qt=Math.max(Qt,ht.start*zt),de=Math.min(de,(ht.start+ht.count)*zt)),St!==null?(Qt=Math.max(Qt,0),de=Math.min(de,St.count)):Ft!=null&&(Qt=Math.max(Qt,0),de=Math.min(de,Ft.count));let Re=de-Qt;if(Re<0||Re===1/0)return;_t.setup(q,K,Tt,J,St);let be,xe=vt;if(St!==null&&(be=I.get(St),xe=Ht,xe.setIndex(be)),q.isMesh)K.wireframe===!0?(Ct.setLineWidth(K.wireframeLinewidth*ve()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(q.isLine){let Ot=K.linewidth;Ot===void 0&&(Ot=1),Ct.setLineWidth(Ot*ve()),q.isLineSegments?xe.setMode(U.LINES):q.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else q.isPoints?xe.setMode(U.POINTS):q.isSprite&&xe.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))xe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ot=q._multiDrawStarts,Ee=q._multiDrawCounts,le=q._multiDrawCount,gn=St?I.get(St).bytesPerElement:1,ps=Rt.get(K).currentProgram.getUniforms();for(let xn=0;xn<le;xn++)ps.setValue(U,"_gl_DrawID",xn),xe.render(Ot[xn]/gn,Ee[xn])}else if(q.isInstancedMesh)xe.renderInstances(Qt,Re,q.count);else if(J.isInstancedBufferGeometry){let Ot=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ee=Math.min(J.instanceCount,Ot);xe.renderInstances(Qt,Re,Ee)}else xe.render(Qt,Re)};function _e(R,W,J){R.transparent===!0&&R.side===Xe&&R.forceSinglePass===!1?(R.side=rn,R.needsUpdate=!0,co(R,W,J),R.side=oi,R.needsUpdate=!0,co(R,W,J),R.side=Xe):co(R,W,J)}this.compile=function(R,W,J=null){J===null&&(J=R),u=Lt.get(J),u.init(W),y.push(u),J.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),R!==J&&R.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();let K=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ht=q.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){let Tt=ht[yt];_e(Tt,J,q),K.add(Tt)}else _e(ht,J,q),K.add(ht)}),u=y.pop(),K},this.compileAsync=function(R,W,J=null){let K=this.compile(R,W,J);return new Promise(q=>{function ht(){if(K.forEach(function(yt){Rt.get(yt).currentProgram.isReady()&&K.delete(yt)}),K.size===0){q(R);return}setTimeout(ht,10)}$t.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let he=null;function Kn(R){he&&he(R)}function Vn(){Vi.stop()}function Ch(){Vi.start()}let Vi=new wu;Vi.setAnimationLoop(Kn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(R){he=R,ut.setAnimationLoop(R),R===null?Vi.stop():Vi.start()},ut.addEventListener("sessionstart",Vn),ut.addEventListener("sessionend",Ch),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(W),W=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,W,E),u=Lt.get(R,y.length),u.init(W),y.push(u),k.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),rt.setFromProjectionMatrix(k,Ln,W.reversedDepth),P=this.localClippingEnabled,it=pt.init(this.clippingPlanes,P),f=j.get(R,_.length),f.init(),_.push(f),ut.enabled===!0&&ut.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&Rl(ht,W,-1/0,v.sortObjects)}Rl(R,W,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort($,F),qt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,qt&&Pt.addToRenderList(f,R),this.info.render.frame++,it===!0&&pt.beginShadows();let J=u.state.shadowsArray;It.render(J,R,W),it===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=f.opaque,q=f.transmissive;if(u.setupLights(),W.isArrayCamera){let ht=W.cameras;if(q.length>0)for(let yt=0,Tt=ht.length;yt<Tt;yt++){let St=ht[yt];Ih(K,q,R,St)}qt&&Pt.render(R);for(let yt=0,Tt=ht.length;yt<Tt;yt++){let St=ht[yt];Rh(f,R,St,St.viewport)}}else q.length>0&&Ih(K,q,R,W),qt&&Pt.render(R),Rh(f,R,W);E!==null&&T===0&&(Jt.updateMultisampleRenderTarget(E),Jt.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(v,R,W),_t.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(u=y[y.length-1],it===!0&&pt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?f=_[_.length-1]:f=null};function Rl(R,W,J,K){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||rt.intersectsSprite(R)){K&&bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(k);let yt=Y.update(R),Tt=R.material;Tt.visible&&f.push(R,yt,Tt,J,bt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||rt.intersectsObject(R))){let yt=Y.update(R),Tt=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),bt.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),bt.copy(yt.boundingSphere.center)),bt.applyMatrix4(R.matrixWorld).applyMatrix4(k)),Array.isArray(Tt)){let St=yt.groups;for(let zt=0,kt=St.length;zt<kt;zt++){let Ft=St[zt],Qt=Tt[Ft.materialIndex];Qt&&Qt.visible&&f.push(R,yt,Qt,J,bt.z,Ft)}}else Tt.visible&&f.push(R,yt,Tt,J,bt.z,null)}}let ht=R.children;for(let yt=0,Tt=ht.length;yt<Tt;yt++)Rl(ht[yt],W,J,K)}function Rh(R,W,J,K){let q=R.opaque,ht=R.transmissive,yt=R.transparent;u.setupLightsView(J),it===!0&&pt.setGlobalState(v.clippingPlanes,J),K&&Ct.viewport(S.copy(K)),q.length>0&&lo(q,W,J),ht.length>0&&lo(ht,W,J),yt.length>0&&lo(yt,W,J),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Ih(R,W,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new Cn(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?ui:Mn,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let ht=u.state.transmissionRenderTarget[K.id],yt=K.viewport||S;ht.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);let Tt=v.getRenderTarget(),St=v.getActiveCubeFace(),zt=v.getActiveMipmapLevel();v.setRenderTarget(ht),v.getClearColor(H),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),qt&&Pt.render(J);let kt=v.toneMapping;v.toneMapping=fi;let Ft=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),it===!0&&pt.setGlobalState(v.clippingPlanes,K),lo(R,J,K),Jt.updateMultisampleRenderTarget(ht),Jt.updateRenderTargetMipmap(ht),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let de=0,Re=W.length;de<Re;de++){let be=W[de],xe=be.object,Ot=be.geometry,Ee=be.material,le=be.group;if(Ee.side===Xe&&xe.layers.test(K.layers)){let gn=Ee.side;Ee.side=rn,Ee.needsUpdate=!0,Ph(xe,J,K,Ot,Ee,le),Ee.side=gn,Ee.needsUpdate=!0,Qt=!0}}Qt===!0&&(Jt.updateMultisampleRenderTarget(ht),Jt.updateRenderTargetMipmap(ht))}v.setRenderTarget(Tt,St,zt),v.setClearColor(H,V),Ft!==void 0&&(K.viewport=Ft),v.toneMapping=kt}function lo(R,W,J){let K=W.isScene===!0?W.overrideMaterial:null;for(let q=0,ht=R.length;q<ht;q++){let yt=R[q],Tt=yt.object,St=yt.geometry,zt=yt.group,kt=yt.material;kt.allowOverride===!0&&K!==null&&(kt=K),Tt.layers.test(J.layers)&&Ph(Tt,W,J,St,kt,zt)}}function Ph(R,W,J,K,q,ht){R.onBeforeRender(v,W,J,K,q,ht),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(v,W,J,K,R,ht),q.transparent===!0&&q.side===Xe&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,v.renderBufferDirect(J,W,K,q,R,ht),q.side=oi,q.needsUpdate=!0,v.renderBufferDirect(J,W,K,q,R,ht),q.side=Xe):v.renderBufferDirect(J,W,K,q,R,ht),R.onAfterRender(v,W,J,K,q,ht)}function co(R,W,J){W.isScene!==!0&&(W=gt);let K=Rt.get(R),q=u.state.lights,ht=u.state.shadowsArray,yt=q.state.version,Tt=tt.getParameters(R,q.state,ht,W,J),St=tt.getProgramCacheKey(Tt),zt=K.programs;K.environment=R.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(R.isMeshStandardMaterial?Ie:ke).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",st),zt=new Map,K.programs=zt);let kt=zt.get(St);if(kt!==void 0){if(K.currentProgram===kt&&K.lightsStateVersion===yt)return Lh(R,Tt),kt}else Tt.uniforms=tt.getUniforms(R),R.onBeforeCompile(Tt,v),kt=tt.acquireProgram(Tt,St),zt.set(St,kt),K.uniforms=Tt.uniforms;let Ft=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=pt.uniform),Lh(R,Tt),K.needsLights=Ld(R),K.lightsStateVersion=yt,K.needsLights&&(Ft.ambientLightColor.value=q.state.ambient,Ft.lightProbe.value=q.state.probe,Ft.directionalLights.value=q.state.directional,Ft.directionalLightShadows.value=q.state.directionalShadow,Ft.spotLights.value=q.state.spot,Ft.spotLightShadows.value=q.state.spotShadow,Ft.rectAreaLights.value=q.state.rectArea,Ft.ltc_1.value=q.state.rectAreaLTC1,Ft.ltc_2.value=q.state.rectAreaLTC2,Ft.pointLights.value=q.state.point,Ft.pointLightShadows.value=q.state.pointShadow,Ft.hemisphereLights.value=q.state.hemi,Ft.directionalShadowMap.value=q.state.directionalShadowMap,Ft.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ft.spotShadowMap.value=q.state.spotShadowMap,Ft.spotLightMatrix.value=q.state.spotLightMatrix,Ft.spotLightMap.value=q.state.spotLightMap,Ft.pointShadowMap.value=q.state.pointShadowMap,Ft.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=kt,K.uniformsList=null,kt}function Dh(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Js.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Lh(R,W){let J=Rt.get(R);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Pd(R,W,J,K,q){W.isScene!==!0&&(W=gt),Jt.resetTextureUnits();let ht=W.fog,yt=K.isMeshStandardMaterial?W.environment:null,Tt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ji,St=(K.isMeshStandardMaterial?Ie:ke).get(K.envMap||yt),zt=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,kt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ft=!!J.morphAttributes.position,Qt=!!J.morphAttributes.normal,de=!!J.morphAttributes.color,Re=fi;K.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Re=v.toneMapping);let be=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xe=be!==void 0?be.length:0,Ot=Rt.get(K),Ee=u.state.lights;if(it===!0&&(P===!0||R!==w)){let nn=R===w&&K.id===b;pt.setState(K,R,nn)}let le=!1;K.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ee.state.version||Ot.outputColorSpace!==Tt||q.isBatchedMesh&&Ot.batching===!1||!q.isBatchedMesh&&Ot.batching===!0||q.isBatchedMesh&&Ot.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ot.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ot.instancing===!1||!q.isInstancedMesh&&Ot.instancing===!0||q.isSkinnedMesh&&Ot.skinning===!1||!q.isSkinnedMesh&&Ot.skinning===!0||q.isInstancedMesh&&Ot.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ot.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ot.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ot.instancingMorph===!1&&q.morphTexture!==null||Ot.envMap!==St||K.fog===!0&&Ot.fog!==ht||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==pt.numPlanes||Ot.numIntersection!==pt.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==kt||Ot.morphTargets!==Ft||Ot.morphNormals!==Qt||Ot.morphColors!==de||Ot.toneMapping!==Re||Ot.morphTargetsCount!==xe)&&(le=!0):(le=!0,Ot.__version=K.version);let gn=Ot.currentProgram;le===!0&&(gn=co(K,W,q));let ps=!1,xn=!1,dr=!1,Te=gn.getUniforms(),En=Ot.uniforms;if(Ct.useProgram(gn.program)&&(ps=!0,xn=!0,dr=!0),K.id!==b&&(b=K.id,xn=!0),ps||w!==R){Ct.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Te.setValue(U,"projectionMatrix",R.projectionMatrix),Te.setValue(U,"viewMatrix",R.matrixWorldInverse);let cn=Te.map.cameraPosition;cn!==void 0&&cn.setValue(U,ot.setFromMatrixPosition(R.matrixWorld)),Vt.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Te.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,xn=!0,dr=!0)}if(q.isSkinnedMesh){Te.setOptional(U,q,"bindMatrix"),Te.setOptional(U,q,"bindMatrixInverse");let nn=q.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Te.setValue(U,"boneTexture",nn.boneTexture,Jt))}q.isBatchedMesh&&(Te.setOptional(U,q,"batchingTexture"),Te.setValue(U,"batchingTexture",q._matricesTexture,Jt),Te.setOptional(U,q,"batchingIdTexture"),Te.setValue(U,"batchingIdTexture",q._indirectTexture,Jt),Te.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Te.setValue(U,"batchingColorTexture",q._colorsTexture,Jt));let Tn=J.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&ft.update(q,J,gn),(xn||Ot.receiveShadow!==q.receiveShadow)&&(Ot.receiveShadow=q.receiveShadow,Te.setValue(U,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(En.envMap.value=St,En.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&W.environment!==null&&(En.envMapIntensity.value=W.environmentIntensity),xn&&(Te.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&Dd(En,dr),ht&&K.fog===!0&&lt.refreshFogUniforms(En,ht),lt.refreshMaterialUniforms(En,K,G,X,u.state.transmissionRenderTarget[R.id]),Js.upload(U,Dh(Ot),En,Jt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Js.upload(U,Dh(Ot),En,Jt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Te.setValue(U,"center",q.center),Te.setValue(U,"modelViewMatrix",q.modelViewMatrix),Te.setValue(U,"normalMatrix",q.normalMatrix),Te.setValue(U,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let nn=K.uniformsGroups;for(let cn=0,Il=nn.length;cn<Il;cn++){let ki=nn[cn];Zt.update(ki,gn),Zt.bind(ki,gn)}}return gn}function Dd(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Ld(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,W,J){let K=Rt.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Rt.get(R.texture).__webglTexture=W,Rt.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let J=Rt.get(R);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};let Ud=U.createFramebuffer();this.setRenderTarget=function(R,W=0,J=0){E=R,M=W,T=J;let K=!0,q=null,ht=!1,yt=!1;if(R){let St=Rt.get(R);if(St.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(U.FRAMEBUFFER,null),K=!1;else if(St.__webglFramebuffer===void 0)Jt.setupRenderTarget(R);else if(St.__hasExternalTextures)Jt.rebindTextures(R,Rt.get(R.texture).__webglTexture,Rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ft=R.depthTexture;if(St.__boundDepthTexture!==Ft){if(Ft!==null&&Rt.has(Ft)&&(R.width!==Ft.image.width||R.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(R)}}let zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(yt=!0);let kt=Rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(kt[W])?q=kt[W][J]:q=kt[W],ht=!0):R.samples>0&&Jt.useMultisampledRTT(R)===!1?q=Rt.get(R).__webglMultisampledFramebuffer:Array.isArray(kt)?q=kt[J]:q=kt,S.copy(R.viewport),L.copy(R.scissor),N=R.scissorTest}else S.copy(Z).multiplyScalar(G).floor(),L.copy(nt).multiplyScalar(G).floor(),N=et;if(J!==0&&(q=Ud),Ct.bindFramebuffer(U.FRAMEBUFFER,q)&&K&&Ct.drawBuffers(R,q),Ct.viewport(S),Ct.scissor(L),Ct.setScissorTest(N),ht){let St=Rt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,St.__webglTexture,J)}else if(yt){let St=W;for(let zt=0;zt<R.textures.length;zt++){let kt=Rt.get(R.textures[zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+zt,kt.__webglTexture,J,St)}}else if(R!==null&&J!==0){let St=Rt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,St.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(R,W,J,K,q,ht,yt,Tt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(St=St[yt]),St){Ct.bindFramebuffer(U.FRAMEBUFFER,St);try{let zt=R.textures[Tt],kt=zt.format,Ft=zt.type;if(!Vt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-K&&J>=0&&J<=R.height-q&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt),U.readPixels(W,J,K,q,Dt.convert(kt),Dt.convert(Ft),ht))}finally{let zt=E!==null?Rt.get(E).__webglFramebuffer:null;Ct.bindFramebuffer(U.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,W,J,K,q,ht,yt,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(St=St[yt]),St)if(W>=0&&W<=R.width-K&&J>=0&&J<=R.height-q){Ct.bindFramebuffer(U.FRAMEBUFFER,St);let zt=R.textures[Tt],kt=zt.format,Ft=zt.type;if(!Vt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt),U.readPixels(W,J,K,q,Dt.convert(kt),Dt.convert(Ft),0);let de=E!==null?Rt.get(E).__webglFramebuffer:null;Ct.bindFramebuffer(U.FRAMEBUFFER,de);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Jf(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.deleteBuffer(Qt),U.deleteSync(Re),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,J=0){let K=Math.pow(2,-J),q=Math.floor(R.image.width*K),ht=Math.floor(R.image.height*K),yt=W!==null?W.x:0,Tt=W!==null?W.y:0;Jt.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,yt,Tt,q,ht),Ct.unbindTexture()};let Nd=U.createFramebuffer(),Fd=U.createFramebuffer();this.copyTextureToTexture=function(R,W,J=null,K=null,q=0,ht=null){ht===null&&(q!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=q,q=0):ht=0);let yt,Tt,St,zt,kt,Ft,Qt,de,Re,be=R.isCompressedTexture?R.mipmaps[ht]:R.image;if(J!==null)yt=J.max.x-J.min.x,Tt=J.max.y-J.min.y,St=J.isBox3?J.max.z-J.min.z:1,zt=J.min.x,kt=J.min.y,Ft=J.isBox3?J.min.z:0;else{let Tn=Math.pow(2,-q);yt=Math.floor(be.width*Tn),Tt=Math.floor(be.height*Tn),R.isDataArrayTexture?St=be.depth:R.isData3DTexture?St=Math.floor(be.depth*Tn):St=1,zt=0,kt=0,Ft=0}K!==null?(Qt=K.x,de=K.y,Re=K.z):(Qt=0,de=0,Re=0);let xe=Dt.convert(W.format),Ot=Dt.convert(W.type),Ee;W.isData3DTexture?(Jt.setTexture3D(W,0),Ee=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Jt.setTexture2DArray(W,0),Ee=U.TEXTURE_2D_ARRAY):(Jt.setTexture2D(W,0),Ee=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let le=U.getParameter(U.UNPACK_ROW_LENGTH),gn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ps=U.getParameter(U.UNPACK_SKIP_PIXELS),xn=U.getParameter(U.UNPACK_SKIP_ROWS),dr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ft);let Te=R.isDataArrayTexture||R.isData3DTexture,En=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Tn=Rt.get(R),nn=Rt.get(W),cn=Rt.get(Tn.__renderTarget),Il=Rt.get(nn.__renderTarget);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,cn.__webglFramebuffer),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Il.__webglFramebuffer);for(let ki=0;ki<St;ki++)Te&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(R).__webglTexture,q,Ft+ki),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(W).__webglTexture,ht,Re+ki)),U.blitFramebuffer(zt,kt,yt,Tt,Qt,de,yt,Tt,U.DEPTH_BUFFER_BIT,U.NEAREST);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Rt.has(R)){let Tn=Rt.get(R),nn=Rt.get(W);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,Nd),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fd);for(let cn=0;cn<St;cn++)Te?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tn.__webglTexture,q,Ft+cn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tn.__webglTexture,q),En?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,ht,Re+cn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,ht),q!==0?U.blitFramebuffer(zt,kt,yt,Tt,Qt,de,yt,Tt,U.COLOR_BUFFER_BIT,U.NEAREST):En?U.copyTexSubImage3D(Ee,ht,Qt,de,Re+cn,zt,kt,yt,Tt):U.copyTexSubImage2D(Ee,ht,Qt,de,zt,kt,yt,Tt);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else En?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ee,ht,Qt,de,Re,yt,Tt,St,xe,Ot,be.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,ht,Qt,de,Re,yt,Tt,St,xe,be.data):U.texSubImage3D(Ee,ht,Qt,de,Re,yt,Tt,St,xe,Ot,be):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ht,Qt,de,yt,Tt,xe,Ot,be.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ht,Qt,de,be.width,be.height,xe,be.data):U.texSubImage2D(U.TEXTURE_2D,ht,Qt,de,yt,Tt,xe,Ot,be);U.pixelStorei(U.UNPACK_ROW_LENGTH,le),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ps),U.pixelStorei(U.UNPACK_SKIP_ROWS,xn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,dr),ht===0&&W.generateMipmaps&&U.generateMipmap(Ee),Ct.unbindTexture()},this.initRenderTarget=function(R){Rt.get(R).__webglFramebuffer===void 0&&Jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Jt.setTextureCube(R,0):R.isData3DTexture?Jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Jt.setTexture2DArray(R,0):Jt.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,Ct.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Ru=(n,t=Mn)=>{let e=new Wn(n,1,1,on,t);return e.needsUpdate=!0,e},tn={uLm:{value:Ru(new Uint8Array([0,0,0,255]))},uInfo:{value:Ru(new Uint16Array(4),ui)},uRect:{value:new ce(0,0,1,1)},uCell:{value:new Bt(1,1)},uBake:{value:0},uAo:{value:0},uLamp:{value:new B},uLampK:{value:0},uTime:{value:0},uRelief:{value:1}},$g={column:1.1,statue:1.7,altar:2.6,sarcophagus:2.5,throne:1.9,table:2,bookcase:1.6,cabinet:1.4,machine:2,tank:1.8,forge:2.2,brazier:.8,pedestal:1.1,basin:1.5,barrel:1,crate:1.4,well:2.6,fountain:3.6,obelisk:1.6,cauldron:1.3,chest:1.3,bed:2,tree:1.2,rubble:1.4};function Zg(n,t){let e=n.J,i,s,r,o=null;if(t.lm){let[M,T,E,b]=t.lm;i=T,s=E,r=b,o=n.blob(Uint8Array,M)}else r=Math.max(1,Math.ceil(Math.sqrt(t.w*t.h*t.cell*t.cell/16e5))),i=Math.floor(t.w*t.cell/r)+1,s=Math.floor(t.h*t.cell/r)+1;let l=i*s,h=new Uint8Array(l*4),d=r/t.cell,p=new Float32Array(l);if(o)for(let M=0;M<3;M++)for(let T=0,E=0;T<s;T++){let b=0;for(let w=0;w<i;w++,E++)b=b+o[M*l+E]&255,h[E*4+M]=b}for(let M=0,T=0;M<s;M++){let E=Math.min(t.h-1,Math.floor((M+.5)*d))*t.w;for(let b=0;b<i;b++,T++)p[T]=t.reg[E+Math.min(t.w-1,Math.floor((b+.5)*d))]?99:-.35}for(let M of e.props){let T=$g[M.t];if(!T)continue;let E=M.t==="column"?M.s||1:T*(M.s||1),b=(M.x-t.x)/r-.5,w=(M.z-t.z)/r-.5,S=Math.ceil(E/r);if(b<0||w<0||b>=i||w>=s)continue;let L=n.at(t,M.x,M.z);if(!(!L||Math.abs(L.h-M.y)>2))for(let N=-S;N<=S;N++)for(let H=-S;H<=S;H++){let V=Math.round(b)+H,D=Math.round(w)+N;V>=0&&D>=0&&V<i&&D<s&&Math.hypot(V-b,D-w)*r-E<0&&(p[D*i+V]=Math.min(p[D*i+V],.55))}}let m=Math.SQRT2;for(let M=0,T=0;M<s;M++)for(let E=0;E<i;E++,T++){let b=p[T];E&&p[T-1]+1<b&&(b=p[T-1]+1),M&&(p[T-i]+1<b&&(b=p[T-i]+1),E&&p[T-i-1]+m<b&&(b=p[T-i-1]+m),E<i-1&&p[T-i+1]+m<b&&(b=p[T-i+1]+m)),p[T]=b}for(let M=l-1,T=s-1;T>=0;T--)for(let E=i-1;E>=0;E--,M--){let b=p[M];E<i-1&&p[M+1]+1<b&&(b=p[M+1]+1),T<s-1&&(p[M+i]+1<b&&(b=p[M+i]+1),E<i-1&&p[M+i+1]+m<b&&(b=p[M+i+1]+m),E&&p[M+i-1]+m<b&&(b=p[M+i-1]+m)),p[M]=b,h[M*4+3]=Math.max(0,Math.min(255,b*r*42))}let a=new Wn(h,i,s);a.magFilter=a.minFilter=Ke,a.needsUpdate=!0;let c=2*r,g=Math.ceil(i/2),x=Math.ceil(s/2),f=new Uint16Array(g*x*4),u=Cr.toHalfFloat,_={},y=t.lh&&n.blob(Uint8Array,t.lh[0]),v=new Float32Array(g*x*3).fill(NaN);for(let M=0;M<x;M++)for(let T=0;T<g;T++){let E=null;for(let[b,w]of[[.5,.5],[.25,.25],[.75,.75],[.25,.75],[.75,.25]])if(E=n.at(t,t.x+(T+b)*c,t.z+(M+w)*c,_))break;if(E){let b=(M*g+T)*3;v[b]=E.h,v[b+1]=y?y[Math.min(t.lh[2]-1,M>>1)*t.lh[1]+Math.min(t.lh[1]-1,T>>1)]:6,v[b+2]=E.h+E.reg[1]}}for(let M=0;M<2;M++){let T=v.slice();for(let E=0;E<x;E++)for(let b=0;b<g;b++){let w=(E*g+b)*3;if(v[w]!==v[w]){for(let S of[b&&w-3,b<g-1&&w+3,E&&w-g*3,E<x-1&&w+g*3])if(S&&v[S]===v[S]){T[w]=v[S],T[w+1]=v[S+1],T[w+2]=v[S+2];break}}}v.set(T)}for(let M=0;M<g*x;M++)for(let T=0;T<3;T++)f[M*4+T]=u(v[M*3+T]||0);let A=new Wn(f,g,x,on,ui);return A.magFilter=A.minFilter=Ke,A.needsUpdate=!0,{lm:a,info:A,rect:new ce(t.x,t.z,i*r,s*r),T:r,w:c*g,h:c*x}}var js=[];function Iu(n,t){if(!t)return;let e=js.find(i=>i.p===t);if(!e&&(e={p:t,...Zg(n,t)},js.push(e),js.length>2)){let i=js.shift();i.lm.dispose(),i.info.dispose()}return tn.uLm.value=e.lm,tn.uInfo.value=e.info,tn.uRect.value.copy(e.rect),tn.uCell.value.set(e.w/e.rect.z,e.h/e.rect.w),e}function Pu(){for(let n of js)n.lm.dispose(),n.info.dispose();js=[]}var Jg=`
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
}`;function cs(n,t,e){let i=n.onBeforeCompile;return n.onBeforeCompile=(s,r)=>{i?.call(n,s,r),Object.assign(s.uniforms,tn),e?.(s),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 w_ = vec4(transformed, 1.);
#ifdef USE_INSTANCING
w_ = instanceMatrix * w_;
#endif
vWp = (modelMatrix * w_).xyz; }`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>${Jg}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float ao; vec3 sp; vec3 wn = inverseTransformDirection(normal, viewMatrix), wv = normalize(cameraPosition - vWp); vec3 b = bakedLight(wn, wv, gPolish, ao, sp); reflectedLight.indirectDiffuse *= ao; reflectedLight.directDiffuse *= mix(1., ao, .55); reflectedLight.directDiffuse += (b * ao * diffuseColor.rgb + sp * ao * (.35 + .65 * diffuseColor.rgb)) * uBake; }`)},n.customProgramCacheKey=()=>"av-lit-"+t,n}var Kg={ashlar:8,plaster:11,granite:8,pebble:7,octa:8,rock:17,flag:12,tile:8,dirt:13,relief:9,wood:7,water:20,slime:9,grass:14,cobble:11,slab:11},jg=80,qc={},Qg=new Wr;function Du(n,t=""){let e=n+t;if(!qc[e]){let i=qc[e]=Qg.load(window.FILES?`data:image/jpeg;base64,${window.FILES[`tex/${e}.jpg`]}`:`tex/${e}.jpg`);i.wrapS=i.wrapT=Ei,t||(i.colorSpace=Ne),i.anisotropy=8,i.repeat.setScalar(1/8/Kg[n])}return qc[e]}async function Lu(n){let t=await fetch(`data/${n}.bin`);if(!t.ok)throw new Error(`Level ${n} did not load (${t.status})`);let e=await t.arrayBuffer(),i=new Uint8Array(e);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),new Yc(e)}var t2=new Uint16Array(256).map((n,t)=>{let e=t/255;return Math.round((e<=.04045?e/12.92:((e+.055)/1.055)**2.4)*65535)}),$c=(n,t,e)=>Math.abs(e.h-n)>3.1&&(e.h+e.reg[1]<n+6||e.h>n+t-1),Yc=class{constructor(t){let e=new DataView(t).getUint32(0,!0),i=this.J=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e;this.key=i.key,this.rooms=i.rooms,this.regs=i.regs;let r=this.blob=(o,l)=>{let[h,d]=i.blobs[l];return new o(t,s+h,d/o.BYTES_PER_ELEMENT)};this.pieces=i.pieces.map(o=>({...o,reg:r(Uint16Array,o.grid),fl:r(Uint8Array,o.grid+1),z16:o.zg?r(Int16Array,o.zg[0]):null})),this.group=new Oe,this.ceil=new Oe,this.group.add(this.ceil);for(let[o,l]of Object.entries(i.mesh))this.addMesh(o,l,r)}addMesh(t,e,i){let s=i(Int16Array,e.v),r=i(Int16Array,e.v+1),o=i(Uint8Array,e.v+2),l=i(Uint32Array,e.i),h=new Uint16Array(o.length);for(let y=0;y<o.length;y++)h[y]=t2[o[y]];let d=new Ae(s,3),p=new Ae(r,2),m=new Ae(h,3,!0),a=new Uint32Array(l.length),c=new Ae(a,1),g=jg*16,x=0,f=[];for(let[y,v,A]of e.g){let M=new Map;for(let T=v;T<v+A;T+=3){let E=l[T]*3,b=Math.floor(s[E]/g)*4096+Math.floor(s[E+2]/g),w=M.get(b);w||M.set(b,w=[]),w.push(l[T],l[T+1],l[T+2])}for(let T of M.values())a.set(T,x),f.push([y,x,T.length]),x+=T.length}let u=this.J.org,_=t==="water";for(let[y,v,A]of f){let M=new Pe;M.setAttribute("position",d),M.setAttribute("uv",p),M.setAttribute("color",m),M.setIndex(c),M.setDrawRange(v,A);let T=new un,E=new B;for(let w=v;w<v+A;w++){let S=a[w]*3;T.expandByPoint(E.set(s[S],s[S+1],s[S+2]))}M.boundingBox=T,M.boundingSphere=T.getBoundingSphere(new Un);let b=new ue(M,i2(this.J.mats[y],_));b.scale.setScalar(1/16),b.position.set(u[0],u[1],u[2]),b.updateMatrixWorld(),b.matrixAutoUpdate=!1,(t==="ceil"?this.ceil:this.group).add(b),_&&(b.renderOrder=2)}}at(t,e,i,s=this._o||={}){let r=Math.floor((e-t.x)/t.cell),o=Math.floor((i-t.z)/t.cell);if(r<0||o<0||r>=t.w||o>=t.h)return null;let l=o*t.w+r,h=t.reg[l];if(!h)return null;let d=this.regs[h-1];if(s.reg=d,s.f=t.fl[l],s.room=d[2],s.h=d[0],d[4]&&t.z16){let[,p,m,a]=t.zg,c=Math.min(Math.max((e-t.x)/a,0),p-1.001),g=Math.min(Math.max((i-t.z)/a,0),m-1.001),x=Math.floor(c),f=Math.floor(g),u=c-x,_=g-f,y=t.z16,v=f*p+x;s.h=((y[v]*(1-u)+y[v+1]*u)*(1-_)+(y[v+p]*(1-u)+y[v+p+1]*u)*_)/16}return s}settle(t,e,i,s=30){let r=null,o=1e9;for(let l of this.pieces)if(!(t<l.x-s||i<l.z-s||t>l.x+l.w*l.cell+s||i>l.z+l.h*l.cell+s))for(let h=0;h<=s;h+=h<6?1:2){let d=h?Math.ceil(h*3):1;for(let p=0;p<d;p++){let m=p/d*6.283,a=t+Math.cos(m)*h,c=i+Math.sin(m)*h,g=this.at(l,a,c);if(!g)continue;let x=h+Math.abs(g.h-e)*.6;x<o&&this.clear(l,a,c,1.2)&&(o=x,r={p:l,x:a,y:this.at(l,a,c).h,z:c})}if(o<h)break}return r}clear(t,e,i,s){let r=this.at(t,e,i,{});if(!r)return!1;for(let o=0;o<8;o++){let l=this.at(t,e+Math.cos(o*.785)*s,i+Math.sin(o*.785)*s,this._c||={});if(!l||$c(r.h,r.reg[1],l))return!1}return!0}dispose(){this.group.traverse(t=>t.geometry?.dispose())}},e2={},n2={rock:1.15,dirt:.8,relief:1.2,water:.5,slime:.7,plaster:.7};function Zc(n,t={},e=""){let i=new On({map:Du(n),normalMap:Du(n,"_n"),vertexColors:!0,flatShading:!0,...t}),s=n==="water",r=n2[n]||1;return i.normalScale.set(r,-r),cs(i,`world${s?"w":""}${e}`,o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{ float big = dot(texture2D(map, vMapUv.yx * .137 + .31).rgb, vec3(.4)) + .06; diffuseColor.rgb *= mix(1., big * 1.12, .5); }`).replace("#include <normal_fragment_maps>",`{ vec3 nt = texture2D(normalMap, vNormalMapUv${s?" + vec2(uTime * .012, uTime * .007)":""}).xyz; ${s?"nt = .5 * (nt + texture2D(normalMap, vNormalMapUv * 1.37 + vec2(-uTime * .009, uTime * .011)).xyz);":""} gPolish = nt.z; vec2 d = (nt.xy * 2. - 1.) * normalScale * uRelief; normal = normalize(tbn * vec3(d, sqrt(max(.05, 1. - dot(d, d))))); }`)})}function i2(n,t){return e2[n]||=Zc(n,{...t?{transparent:!0,opacity:.86,depthWrite:!1}:{},...n==="slime"?{polygonOffset:!0,polygonOffsetFactor:-1}:{}})}var eo=class{constructor(t,e){this.scene=t,this.mats=e,this.map=new Map}begin(){for(let t of this.map.values())t.n=0}add(t,e,i){let s=this.map.get(t);if(!s){let r=e();this.map.set(t,s={geo:r,n:0,cap:0,mesh:null,mat:r.groups.length>1?this.mats:this.mats[0]})}if(s.n===s.cap){let r=Math.max(4,s.cap*2),o=new Fr(s.geo,s.mat,r);o.frustumCulled=!1,s.mesh&&(o.instanceMatrix.array.set(s.mesh.instanceMatrix.array),this.scene.remove(s.mesh),s.mesh.dispose()),this.scene.add(o),s.mesh=o,s.cap=r}s.mesh.setMatrixAt(s.n++,i)}end(){for(let t of this.map.values())t.mesh&&(t.mesh.count=t.n,t.mesh.visible=t.n>0,t.mesh.instanceMatrix.needsUpdate=!0)}clear(){for(let t of this.map.values())t.mesh&&(this.scene.remove(t.mesh),t.mesh.dispose()),t.geo.dispose();this.map.clear()}};var cl=new Ut,Uu=n=>(cl.set(n),[cl.r,cl.g,cl.b]),at=(n,t,e)=>"#"+new Ut(n).lerp(new Ut(t),e).getHexString();var s2=new Set(["#9aa0a4","#a8813c","#8a6a30","#c9a040","#d8b040","#4a4c50","#44464a","#55575c","#4a4c52","#55575e","#8a8e92","#8a9098","#b08a3c","#5a5c60","#8f6a34","#d2a53a","#b8bcc2","#a5623a","#7a7c80","#d8ac3e","#60646c","#8a8e92","#7a7e84"]),r2=new Set(["#6a4a2a","#5e4228","#4e3820","#7a5634","#6e4a2a","#4e3420","#4a3424","#3a2a20","#7a4b2a"]),Jc=new Map,Qs=(n,t)=>{if(!Jc.has(n)){let e=t();e.index&&(e=e.toNonIndexed()),Jc.set(n,e)}return Jc.get(n)},Kc=n=>(n=n.index?n.toNonIndexed():n,n.computeVertexNormals(),n),th=()=>new B,Mt=th(),$e=th(),hl=th(),no=new fn,fl=new Ye,jc=new re,Qc=new Xt,o2=new B(0,1,0),Rn=class{constructor(t=!1){this.lo=t,this.t=null,this.mono=null,this.p=[],this.n=[],this.c=[],this.a=[],this.leafP=[],this.leafN=[],this.leafC=[],this.leafA=[],this.m=new re,this.stack=[]}push(t=0,e=0,i=0,s=0,r=1,o=0,l=0){return this.stack.push(this.m.clone()),this.m.multiply(jc.compose(Mt.set(t,e,i),no.setFromEuler(fl.set(o,s,l,"YXZ")),$e.set(r,r,r))),this}pop(){return this.m=this.stack.pop(),this}tint(t){let e=Uu(t),i=this.t,s=typeof t=="string"?t.toLowerCase():"";if(this.mono){let r=Math.sqrt(e[0]*.3+e[1]*.6+e[2]*.1),o=Uu(this.mono),l=.74+.4*Math.min(1,r);return[o[0]*l,o[1]*l,o[2]*l,this.monoT??0]}return s2.has(s)?i=2:r2.has(s)&&i!==0&&(i=1),[...e,i??0]}add(t,e,i,s,r,o,l,h,d=0,p=0,m=0){let a=this.m.clone().multiply(jc.compose(Mt.set(i,s,r),no.setFromEuler(fl.set(d,p,m,"YXZ")),$e.set(o,l,h))),c=Qc.getNormalMatrix(a),g=t.attributes.position,x=t.attributes.normal,[f,u,_,y]=this.tint(e);for(let v=0;v<g.count;v++)Mt.fromBufferAttribute(g,v).applyMatrix4(a),this.p.push(Mt.x,Mt.y,Mt.z),Mt.fromBufferAttribute(x,v).applyMatrix3(c).normalize(),this.n.push(Mt.x,Mt.y,Mt.z),this.c.push(f,u,_),this.a.push(0,0,y);return this}box(t,e,i,s,r=0,o=0,l=0,h=0,d=0,p=0){e=Math.abs(e),i=Math.abs(i),s=Math.abs(s);let m=Math.min(e,i,s);if(this.lo||m<.13)return this.add(Qs("b",()=>Kc(new Fn(1,1,1))),t,r,o+i/2,l,e,i,s,h,d,p);let a=Math.min(.07,m*.16),[c,g,x,f]=this.tint(t),u=this.m.clone().multiply(jc.compose(Mt.set(r,o+i/2,l),no.setFromEuler(fl.set(h,d,p,"YXZ")),$e.set(1,1,1))),_=Qc.getNormalMatrix(u),y=[e/2,i/2,s/2],v=(M,T)=>{Mt.set(...M).applyMatrix4(u),this.p.push(Mt.x,Mt.y,Mt.z),Mt.set(...T).applyMatrix3(_).normalize(),this.n.push(Mt.x,Mt.y,Mt.z),this.c.push(c,g,x),this.a.push(0,0,f)},A=(M,T)=>{let E=$e.subVectors(new B(...M[1]),new B(...M[0])).cross(hl.subVectors(new B(...M[2]),new B(...M[0]))),b=E.x*T[0][0]+E.y*T[0][1]+E.z*T[0][2]>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let w of b)M[w]&&v(M[w],T[w])};for(let M=0;M<3;M++)for(let T of[-1,1]){let E=(M+1)%3,b=(M+2)%3,w=[0,0,0];w[M]=T,A([[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,L])=>{let N=[0,0,0];return N[M]=T*y[M],N[E]=S*(y[E]-a),N[b]=L*(y[b]-a),N}),[w,w,w,w]);for(let S of[-1,1]){let L=[0,0,0],N=[0,0,0];L[M]=T,N[E]=S;let H=(V,D)=>{let X=[0,0,0];return X[b]=D*(y[b]-a),V?(X[M]=T*y[M],X[E]=S*(y[E]-a)):(X[M]=T*(y[M]-a),X[E]=S*y[E]),X};A([H(1,-1),H(1,1),H(0,1),H(0,-1)],[L,L,N,N])}}for(let M of[-1,1])for(let T of[-1,1])for(let E of[-1,1]){let b=[[M*y[0],T*(y[1]-a),E*(y[2]-a)],[M*(y[0]-a),T*y[1],E*(y[2]-a)],[M*(y[0]-a),T*(y[1]-a),E*y[2]]],w=[M,T,E],S=M*T*E>0?[0,1,2]:[0,2,1];for(let L of S)v(b[L],w)}return this}cyl(t,e,i,s,r=0,o=0,l=0,h=8,d=0,p=0,m=0){let a=Math.max(e,i)||1,c=Math.round(i/a*20)/20,g=Math.round(e/a*20)/20,x=h<=4?h:this.lo?Math.min(h,8):a<.12?Math.max(6,h):Math.max(12,Math.round(h*1.6));return this.add(Qs(`c${x}|${g}|${c}`,()=>{let f=new Xn(c,g,1,x);return x<=4?Kc(f):f}),t,r,o+s/2,l,a,s,a,d,p,m)}ball(t,e,i,s,r=0,o=0,l=0,h=1,d=0,p=0,m=0){let a=Math.max(e,i??0,s??0),c=h<0||h===0&&a>.3&&!this.round?0:this.lo?1:a>.9?3:a>.16?2:1;return this.add(Qs("s"+c+(h<0),()=>c===0?Kc(new ji(1,0)):a2(c)),t,r,o,l,e,i??e,s??e,d,p,m)}rock(t,e,i,s,r=0,o=0,l=0,h=1,d=.22){let p=this.lo?1:Math.max(e,i,s)>.7?3:2;return this.add(Qs(`r${p}|${h%7}|${d}`,()=>{let m=new ji(1,p),a=m.attributes.position,c=h%7*5.1;for(let g=0;g<a.count;g++){Mt.fromBufferAttribute(a,g).normalize();let f=1+(Math.sin(Mt.x*3.1+c)*Math.cos(Mt.y*2.7-c)+Math.sin(Mt.z*4.3+c*2)*.7+Math.sin(Mt.x*9+Mt.y*7+c)*.25)*d,u=Mt.x*Math.cos(c)+Mt.z*Math.sin(c)+Mt.y*.4;u>.55&&(f*=.55/u*.3+.7),a.setXYZ(g,Mt.x*f,Mt.y*f,Mt.z*f)}return l2(m,.5)}),t,r,o,l,e,i,s,0,h*1.3,0)}ring(t,e,i,s=0,r=0,o=0,l=Math.PI/2,h=0,d=14){let p=this.lo?Math.min(12,d):Math.max(18,Math.round(d*1.5)),m=this.lo?5:i/e<.06?6:9;return this.add(Qs(`t${p}|${m}|${(i/e).toFixed(2)}`,()=>new Vr(1,i/e,m,p)),t,s,r,o,e,e,e,l,h)}limb(t,e,i,s,r=s,o=6){if(Math.max(s,r)<.05||this.lo&&Math.max(s,r)<.2){Mt.set(...e),$e.set(...i);let x=hl.subVectors($e,Mt),f=x.length()||.01,u=Math.max(s,r),_=Math.round(r/u*10)/10,y=Math.round(s/u*10)/10,v=this.lo?4:5,A=Qs(`l${v}|${y}|${_}`,()=>new Xn(_,y,1,v)),M=new Ye().setFromQuaternion(new fn().setFromUnitVectors(o2,x.normalize()),"YXZ");return this.add(A,t,(e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2,u,f,u,M.x,M.y,M.z)}let h=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],d=Math.hypot(...h)||.01,p=h.map(x=>x/d),m=[],a=Math.max(s,r)<.17,c=this.lo?[0]:a?[.7]:[.35,.8],g=(x,f)=>[e[0]+p[0]*x,e[1]+p[1]*x,e[2]+p[2]*x,f,f];m.push(g(-s*.98,s*.12));for(let x of c)m.push(g(-s*Math.sqrt(1-(x*.95+.05)**2)*.98,s*(x*.95+.05)));m.push(g(0,s),g(d,r));for(let x of[...c].reverse())m.push(g(d+r*Math.sqrt(1-(x*.95+.05)**2)*.98,r*(x*.95+.05)));return m.push(g(d+r*.98,r*.12)),this.tube(t,m,this.lo?6:a?7:Math.max(9,o+3),{},p)}loft(t,e,i=14,s={}){return this.tube(t,e,this.lo?Math.max(6,Math.round(i*.55)):i,s,s.axis==="z"?[0,0,1]:[0,1,0])}tube(t,e,i,s,r){let[o,l,h,d]=this.tint(t),p=Math.abs(r[1])>.9?[1,0,0]:[0,1,0],m=s.axis==="z",a,c;m?(a=[1,0,0],c=[0,1,0]):r[1]===1&&!r[0]?(a=[1,0,0],c=[0,0,1]):(Mt.set(...r).cross($e.set(...p)).normalize(),a=[Mt.x,Mt.y,Mt.z],$e.set(...r).cross(Mt),c=[$e.x,$e.y,$e.z]);let g=e.length,x=[],f=s.sq||1,u=s.rough||0;for(let T=0;T<g;T++)for(let E=0;E<i;E++){let b=E/i*6.28319,w=Math.cos(b),S=Math.sin(b),[L,N,H,V,D=V,X]=e[T],G=1+(X??s.fold??0)*Math.cos(b*(s.n||6)+(s.ph||0)+(s.twist||0)*T)+(u?u*(Math.sin(b*3+T*1.7+(s.ph||0))+Math.sin(b*5-T*2.3))*.5:0),$=Math.sign(w)*Math.abs(w)**f*V*G,F=Math.sign(S)*Math.abs(S)**f*D*G;x.push([L+a[0]*$+c[0]*F,N+a[1]*$+c[1]*F,H+a[2]*$+c[2]*F])}let _=(T,E)=>x[Math.max(0,Math.min(g-1,T))*i+(E+i)%i],y=[],v=Math.sign((a[1]*c[2]-a[2]*c[1])*r[0]+(a[2]*c[0]-a[0]*c[2])*r[1]+(a[0]*c[1]-a[1]*c[0])*r[2])*Math.sign((e[g-1][0]-e[0][0])*r[0]+(e[g-1][1]-e[0][1])*r[1]+(e[g-1][2]-e[0][2])*r[2]||1);for(let T=0;T<g;T++)for(let E=0;E<i;E++)Mt.set(..._(T,E+1)).sub($e.set(..._(T,E-1))),hl.set(..._(T+1,E)).sub($e.set(..._(T-1,E))),Mt.cross(hl).multiplyScalar(v),Mt.lengthSq()<1e-14&&Mt.set(...r).multiplyScalar(T?1:-1),y.push([Mt.x,Mt.y,Mt.z]);let A=Qc.getNormalMatrix(this.m).clone(),M=(T,E)=>{Mt.set(...T).applyMatrix4(this.m),this.p.push(Mt.x,Mt.y,Mt.z),Mt.set(...E).applyMatrix3(A).normalize(),this.n.push(Mt.x,Mt.y,Mt.z),this.c.push(o,l,h),this.a.push(0,0,d)};for(let T=0;T<g-1;T++)for(let E=0;E<i;E++){let b=T*i+E,w=T*i+(E+1)%i,S=b+i,L=w+i;for(let N of v>0?[b,w,L,b,L,S]:[b,L,w,b,S,L])M(x[N],y[N])}for(let[T,E]of[[0,-1],[g-1,1]]){if(s.open||Math.max(e[T][3],e[T][4]??e[T][3])<.004)continue;let b=e[T].slice(0,3),w=Math.sign((e[g-1][0]-e[0][0])*r[0]+(e[g-1][1]-e[0][1])*r[1]+(e[g-1][2]-e[0][2])*r[2]||1)*E,S=r.map(L=>L*w);for(let L=0;L<i;L++){let N=x[T*i+L],H=x[T*i+(L+1)%i];for(let V of v*E>0?[b,N,H]:[b,H,N])M(V,S)}}return this}leaf(t,e,i,s,r,o,l,h,d=0,p=0,m=i,a=s-3,c=r){let[g,x,f]=this.tint(t),u=e%2*.5,_=Math.floor(e/2)*.5;no.setFromEuler(fl.set(d,h,p,"YXZ"));for(let[y,v]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){Mt.set(y*o/2,e===3?v*l:(v-.5)*l,0).applyQuaternion(no),Mt.x+=i,Mt.y+=s,Mt.z+=r,$e.set(Mt.x-m,(Mt.y-a)*.9+.6,Mt.z-c).normalize(),Mt.applyMatrix4(this.m),this.leafP.push(Mt.x,Mt.y,Mt.z),this.leafN.push($e.x,$e.y,$e.z);let A=e===3?.55+v*.6:1;this.leafC.push(g*A,x*A,f*A),this.leafA.push(u+(y+1)/2*.5,_+v*.5,5)}return this}geo(){let t=new Pe,e=(r,o,l)=>new me(o.length?r.concat(o):r,l),i=this.p.length/3,s=this.leafP.length/3;return t.setAttribute("position",e(this.p,this.leafP,3)),t.setAttribute("normal",e(this.n,this.leafN,3)),t.setAttribute("color",e(this.c,this.leafC,3)),t.setAttribute("aux",e(this.a,this.leafA,3)),t.addGroup(0,i,0),s&&t.addGroup(i,s,1),t}};function a2(n){let t=new ji(1,n),e=t.attributes.position,i=t.attributes.normal;for(let s=0;s<e.count;s++)i.setXYZ(s,e.getX(s),e.getY(s),e.getZ(s));return t}function l2(n,t){n.computeVertexNormals();let e=n.attributes.position,i=n.attributes.normal,s=new Map,r=o=>`${e.getX(o).toFixed(3)},${e.getY(o).toFixed(3)},${e.getZ(o).toFixed(3)}`;for(let o=0;o<e.count;o++){let l=s.get(r(o))||s.set(r(o),[0,0,0]).get(r(o));l[0]+=i.getX(o),l[1]+=i.getY(o),l[2]+=i.getZ(o)}for(let o=0;o<e.count;o++){let l=s.get(r(o)),h=Math.hypot(...l)||1;Mt.set(i.getX(o)*t+l[0]/h*(1-t),i.getY(o)*t+l[1]/h*(1-t),i.getZ(o)*t+l[2]/h*(1-t)).normalize(),i.setXYZ(o,Mt.x,Mt.y,Mt.z)}return n}var Sn=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ul=n=>{let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0};var dl=["#c99a72","#a97850","#8a5c3c","#d8b08c","#6e4a32"],tr=["#6b4a2e","#4a5560","#7a3b2e","#50603a","#8a7a58","#3f3a4c","#94602e","#2f5560"],oe=(n,t)=>t.test(n),c2=Math.PI,dn=(n,t,e,i,s,r="#3a2a1a",o="#e9e2d2",l)=>{if(n.lo)return;let h=n.t;for(let d of[-1,1])n.t=7,n.ball(o,s,s,s*.8,d*t,e,i),n.ball(r,s*(l?.3:.55),s*(l?.75:.55),s*.4,d*t*1.03,e,i+s*.55);n.t=h},zn=(n,t,e,i,s,r=4,o=0)=>{if(n.lo)return;let l=n.t;n.t=0;for(let h=0;h<r;h++)n.cyl("#e4dcc0",o?s*.3:0,o?0:s*.3,s,(h/(r-1)-.5)*i,t,e-Math.abs(h/(r-1)-.5)*i*.25,5);n.t=l};function ae(n,t,e,i,s,r="#2a2320",o="#3a2a1c",l=4){let h=(...m)=>n.ball(...m),d=n.t,p=m=>{let a=n.t;n.t=8,m(),n.t=a};switch(n.push(0,e,0,0,i),n.t=l,t){case"ibis":n.loft(s,[[0,-.25,-.12,.2,.2],[0,.05,-.05,.16,.17],[0,.3,.02,.24,.3],[0,.5,.04,.25,.31],[0,.66,.02,.15,.2],[0,.71,0,.04,.05]]),n.limb(r,[0,.4,.24],[0,.3,.62],.1,.07),n.limb(r,[0,.3,.62],[0,.08,.9],.07,.05),n.limb(r,[0,.08,.9],[0,-.2,1.02],.05,.02),dn(n,.21,.46,.16,.05,"#1a1410","#c8a060"),n.t=3,n.loft(o,[[0,-.5,-.12,.42,.2],[0,-.1,-.18,.42,.2],[0,.4,-.14,.33,.24],[0,.7,-.06,.2,.22],[0,.78,-.04,.04,.05]],16,{fold:.04,n:14});break;case"baboon":p(()=>{n.loft(o,[[0,-.3,-.15,.5,.36],[0,.05,-.2,.62,.42],[0,.4,-.22,.62,.4],[0,.7,-.18,.44,.32],[0,.85,-.12,.1,.1]],16,{fold:.07,n:11}),h(s,.4,.42,.36,0,.42,.05)}),n.loft(at(s,"#aa5544",.4),[[0,.3,.2,.24,.24],[0,.24,.5,.2,.19],[0,.2,.78,.17,.16],[0,.18,.86,.1,.09]],12,{axis:"z"}),n.box(o,.46,.09,.14,0,.5,.32);for(let m of[-.06,.06])h(r,.025,.03,.02,m,.26,.87);dn(n,.13,.46,.4,.05,"#6a3a14","#d8b060"),zn(n,.05,.82,.18,.1,2);break;case"jackal":case"set":case"bear":case"wolf":{let m=t==="bear",a=m||t==="wolf";n.t=a?8:l,n.loft(s,[[0,.05,-.3,.22,.26],[0,.36,-.18,.33,.34],[0,.42,.06,.33,.33],[0,.36,.28,.24,.25],[0,.24,.5,.16,.17],[0,.17,.82,.12,.12],[0,.15,.98,.08,.08]],14,{axis:"z"}),n.loft(at(s,"#000",.2),[[0,.08,.2,.15,.06],[0,.06,.5,.11,.06],[0,.05,.85,.07,.04]],8,{axis:"z"}),n.t=7,h(r,.07,.055,.05,0,.2,1),n.t=a?8:l;for(let c of[-1,1])m?n.ball(s,.13,.14,.07,c*.27,.68,-.1):(n.push(c*.19,.62,-.1,0,1,a?0:-.05,-c*.12),n.loft(s,[[0,0,0,.13,.08],[0,.28,.01,t==="set"?.13:.1,.05],[0,t==="set"?.62:.5,0,t==="set"?.12:.02,.02]],8),n.pop());dn(n,.17,.46,.26,.05,"#1a1208","#d8a83a"),a&&zn(n,.02,.92,.14,.1,2);break}case"lion":p(()=>{for(let m=0;m<(n.lo?7:15);m++){let a=m/(n.lo?7:15)*6.28;n.limb(o,[Math.cos(a)*.3,.36+Math.sin(a)*.3,-.05],[Math.cos(a)*.64,.32+Math.sin(a)*.64,-.3],.22,.07)}h(o,.55,.58,.4,0,.35,-.16),h(s,.38,.4,.36,0,.4,.14)}),n.t=8,n.loft(s,[[0,.28,.3,.22,.2],[0,.22,.52,.2,.17],[0,.2,.62,.13,.1]],12,{axis:"z"}),n.t=7,h(r,.1,.06,.05,0,.33,.62),n.t=8;for(let m of[-1,1])h(s,.12,.12,.06,m*.32,.74,.02);dn(n,.16,.47,.44,.055,"#1a1208","#d8a83a"),zn(n,.03,.58,.18,.11,2);break;case"frog":n.loft(s,[[0,.2,-.45,.3,.24],[0,.26,-.1,.54,.36],[0,.24,.25,.52,.3],[0,.18,.5,.36,.2],[0,.16,.62,.12,.08]],16,{axis:"z"}),n.loft(at(s,"#f0e8b0",.5),[[0,.02,-.3,.3,.16],[0,.03,.1,.47,.18],[0,.06,.48,.3,.1]],12,{axis:"z"}),n.t=7;for(let m of[-1,1])h(s,.17,.17,.17,m*.33,.52,.12),h("#d8c840",.13,.13,.1,m*.36,.56,.22),h("#14100c",.09,.035,.06,m*.37,.56,.29);n.t=l,n.lo||n.loft(r,[[-.46,.14,.3,.02,.015],[-.3,.13,.5,.02,.015],[0,.12,.61,.02,.015],[.3,.13,.5,.02,.015],[.46,.14,.3,.02,.015]],6);break;case"snake":if(n.loft(s,[[0,-.5,-.05,.24,.22],[0,-.2,-.1,.62,.12],[0,.1,-.08,.68,.12],[0,.32,-.02,.4,.16],[0,.45,.05,.28,.2],[0,.52,.1,.1,.1]],18),n.loft(s,[[0,.36,-.05,.27,.18],[0,.38,.2,.27,.18],[0,.34,.5,.19,.12],[0,.32,.66,.07,.05]],14,{axis:"z"}),n.loft(at(s,"#fff0b0",.4),[[0,-.5,.08,.17,.1],[0,-.1,.02,.28,.06],[0,.2,.05,.2,.08]],10),dn(n,.2,.42,.4,.055,"#100c08","#e0c030",1),zn(n,.14,.55,.16,.14,2),!n.lo)for(let m of[-.04,.04])n.limb("#a02a2a",[0,.27,.62],[m,.22,.95],.012,.008);break;case"falcon":case"eagle":n.loft(s,[[0,-.25,-.1,.28,.26],[0,.1,-.04,.27,.28],[0,.42,.02,.32,.36],[0,.62,0,.24,.28],[0,.72,-.02,.06,.07]],14),n.t=7,n.limb("#d0a040",[0,.42,.3],[0,.34,.5],.11,.08),n.limb("#3a3028",[0,.34,.5],[0,.18,.56],.07,.015),dn(n,.24,.46,.2,.065,"#100c08","#e0b030");break;case"goat":case"horned":{let m=t==="goat";n.t=m?8:l,m?(n.loft(s,[[0,.08,-.28,.22,.26],[0,.4,-.1,.31,.34],[0,.36,.18,.25,.26],[0,.2,.45,.17,.17],[0,.1,.66,.15,.13],[0,.08,.74,.08,.07]],14,{axis:"z"}),dn(n,.2,.43,.2,.05,"#100c08","#d8b040")):(Nu(n,s,r),dn(n,.125,.5,.29,.05,"#200808","#f0c030"));for(let a of[-1,1]){n.t=0;let c=[[.15,.7,.02],[.32,.98,-.08],[.5,1.12,-.28],[.6,1.05,-.5],[.6,.86,-.6]];for(let g=0;g<4;g++)n.limb("#c5b78f",[c[g][0]*a,c[g][1],c[g][2]],[c[g+1][0]*a,c[g+1][1],c[g+1][2]],.115-g*.025,.095-g*.027);n.t=8,m&&n.limb(s,[a*.28,.52,-.05],[a*.52,.42,-.08],.08,.03)}m?(n.t=8,n.cyl(o,.02,.1,.36,0,-.32,.56,6)):zn(n,.13,.33,.16,.09,2,1);break}case"horse":n.t=8,n.loft(s,[[0,.1,-.35,.2,.3],[0,.48,-.12,.26,.34],[0,.44,.15,.24,.28],[0,.24,.5,.16,.19],[0,.08,.82,.15,.15],[0,.04,.94,.08,.08]],14,{axis:"z"});for(let m of[-1,1])n.loft(s,[[m*.13,.74,-.12,.07,.06],[m*.15,.92,-.1,.06,.03],[m*.14,1.04,-.1,.01,.01]],8);for(let m=0;m<5;m++)n.limb(o,[0,.76-m*.16,-.26-m*.1],[.1,.6-m*.18,-.4-m*.1],.1,.04);dn(n,.22,.5,.16,.055);break;case"croc":case"dragon":case"lizard":if(n.loft(s,[[0,.16,-.4,.32,.26],[0,.32,-.1,.38,.3],[0,.3,.15,.33,.23],[0,.25,.5,.22,.14],[0,.23,.95,.17,.11],[0,.23,1.2,.15,.1],[0,.22,1.27,.07,.04]],14,{axis:"z"}),n.loft(at(s,"#efe6c0",.4),[[0,.06,-.2,.28,.12],[0,.08,.3,.22,.08],[0,.1,.9,.15,.06],[0,.12,1.2,.1,.04]],10,{axis:"z"}),dn(n,.24,.53,.12,.075,"#100c08","#d8b030",1),!n.lo)for(let m of[-1,1])for(let a=0;a<6;a++)n.t=0,n.cyl("#e8e0c4",.003,.026,.1,m*(.2-a*.008),.1,.4+a*.14,5);if(n.t=l,t==="dragon")for(let m of[-1,1])n.t=0,n.limb("#c5b78f",[m*.2,.55,-.15],[m*.36,.86,-.5],.1,.06),n.limb("#c5b78f",[m*.36,.86,-.5],[m*.34,1.02,-.85],.06,.015);else for(let m=0;m<4;m++)n.cyl(at(s,"#000",.3),.07,.01,.16,0,.53-m*.02,-.05-m*.14,5);break;case"rat":n.t=8,n.loft(s,[[0,.2,-.35,.26,.28],[0,.32,-.05,.3,.31],[0,.28,.25,.22,.22],[0,.18,.55,.12,.12],[0,.14,.76,.06,.06]],12,{axis:"z"}),n.t=4,h("#b07a74",.05,.045,.05,0,.15,.78);for(let m of[-1,1])h(at(s,"#d99",.5),.15,.17,.04,m*.25,.58,-.08,1,0,m*.4);if(dn(n,.17,.38,.3,.045,"#100808","#1a1010"),zn(n,.02,.7,.06,.1,2),!n.lo)for(let m of[-1,1])for(let a=0;a<3;a++)n.limb("#cfc6b8",[m*.06,.16,.66],[m*.4,.1+a*.07,.6],.006,.004);break;case"fish":n.loft(s,[[0,.2,-.45,.3,.38],[0,.34,-.1,.42,.46],[0,.32,.25,.36,.38],[0,.24,.5,.24,.24],[0,.2,.6,.1,.1]],16,{axis:"z"}),n.t=7;for(let m of[-1,1])h("#e8e4d0",.15,.16,.16,m*.3,.45,.2),h("#101418",.08,.09,.08,m*.38,.46,.29);n.t=4;for(let m=0;m<5;m++)n.limb(at(s,"#c05a4a",.35),[0,.62-Math.abs(m-2)*.02,.15-m*.16],[0,1.02-Math.abs(m-1.5)*.08,-.05-m*.2],.04,.015);for(let m of[-1,1])for(let a=0;a<3;a++)n.limb(at(s,"#c05a4a",.35),[m*.33,.25-a*.12,-.1],[m*.72,.3-a*.2,-.35],.05,.015);n.lo||n.loft(r,[[-.24,.12,.44,.025,.03],[0,.13,.585,.03,.035],[.24,.12,.44,.025,.03]],6);break;case"skull":if(n.t=0,n.loft(s,[[0,.2,.02,.24,.27],[0,.36,-.02,.33,.38],[0,.56,-.03,.36,.42],[0,.74,-.05,.3,.36],[0,.87,-.06,.14,.18],[0,.9,-.06,.03,.04]],18),n.loft(s,[[0,.02,.2,.2,.13],[0,.14,.22,.19,.13],[0,.26,.22,.21,.14]],12,{sq:.8}),n.loft(s,[[0,-.12,.2,.14,.11],[0,-.02,.18,.2,.15]],12),!n.lo)for(let m of[-1,1])h("#0c0a08",.095,.085,.07,m*.145,.45,.3),n.limb(s,[m*.24,.32,.22],[m*.31,.3,-.05],.035,.03);if(h("#0c0a08",.045,.07,.04,0,.3,.345),!n.lo)for(let m=0;m<6;m++)n.box("#efe6cc",.042,.075,.035,(m-2.5)*.052,-.01,.32-Math.abs(m-2.5)*.018);break;case"troll":n.loft(s,[[0,-.12,.02,.26,.26],[0,.06,.16,.32,.32],[0,.22,.16,.34,.36],[0,.44,.06,.36,.4],[0,.7,-.02,.3,.36],[0,.84,-.05,.06,.08]],16),n.limb(s,[0,.42,.4],[0,.2,.78],.1,.13),n.limb(s,[0,.2,.78],[0,.06,.84],.13,.05),n.box(at(s,"#000",.2),.5,.13,.16,0,.5,.36),p(()=>{for(let m=0;m<(n.lo?5:13);m++){let a=m*2.4,c=Math.sin(a)*.28;n.limb(o,[c,.72,-.1-m%4*.08],[c*1.9,.25-m%3*.25,-.3-m%3*.1],.11,.02)}});for(let m of[-1,1])n.loft(s,[[m*.34,.28,0,.05,.1],[m*.6,.42,-.08,.04,.1],[m*.85,.6,-.18,.01,.015]],8);dn(n,.15,.44,.4,.055,"#1a0c04","#e8c030"),zn(n,.05,.46,.3,.2,2,1);break;case"goblin":n.loft(s,[[0,-.08,0,.18,.2],[0,.08,.12,.26,.28],[0,.3,.06,.37,.38],[0,.52,0,.36,.38],[0,.7,-.03,.22,.25],[0,.76,-.03,.04,.05]],16),n.limb(s,[0,.3,.38],[0,.16,.68],.08,.04);for(let m of[-1,1])n.loft(s,[[m*.3,.32,0,.06,.1],[m*.58,.45,-.06,.04,.11],[m*.95,.66,-.16,.01,.015]],8);dn(n,.15,.4,.33,.075,"#200c04","#ffcf4a",1),n.box(at(s,"#000",.25),.42,.06,.1,0,.49,.34,.1),zn(n,.1,.38,.22,.08,4,1);break;default:{if(Nu(n,s,r),dn(n,.118,.5,.3,.042,t==="woman"?"#3a5a4a":"#3a2a1a"),!n.lo){for(let m of[-1,1])n.box(o,.13,.03,.04,m*.12,.575,.325,0,m*.2),h(s,.045,.09,.06,m*.325,.46,-.01);n.t=4,h(at(s,"#a03a34",.4),.09,.028,.03,0,.25,.315)}if(t!=="bald"&&p(()=>n.loft(o,[[0,.38,-.16,.33,.22],[0,.58,-.1,.355,.32],[0,.74,-.06,.34,.37],[0,.9,-.05,.25,.28],[0,.99,-.05,.05,.06]],16,{fold:.025,n:13})),t==="woman"&&p(()=>n.loft(o,[[0,-.5,-.2,.3,.1],[0,-.1,-.22,.36,.15],[0,.4,-.18,.37,.24],[0,.7,-.1,.34,.3]],14,{fold:.06,n:10})),t==="king"){n.t=2,n.cyl("#d8b040",.36,.39,.16,0,.7,-.03,16);for(let m=0;m<8;m++)n.cyl("#d8b040",.06,.005,.2,Math.cos(m*.785)*.37,.84,Math.sin(m*.785)*.37-.03,5);n.t=7,h("#a02a2a",.05,.05,.03,0,.78,.36)}if((t==="king"||t==="man"&&s.charCodeAt(2)%2)&&p(()=>n.loft(o,[[0,-.22,.24,.06,.05],[0,-.02,.2,.18,.12],[0,.16,.14,.27,.2],[0,.3,.06,.3,.24]],12,{fold:.06,n:9})),t==="soldier"){n.t=2,n.loft("#a8813c",[[0,.36,-.08,.37,.36],[0,.62,-.04,.4,.42],[0,.82,-.04,.35,.38],[0,1,-.05,.16,.18],[0,1.05,-.05,.03,.03]],18),n.box("#a8813c",.07,.34,.05,0,.34,.37);for(let m of[-1,1])n.box("#a8813c",.06,.34,.22,m*.33,.12,.12,0,0,-m*.08);n.t=8;for(let m=0;m<9;m++)n.limb("#8c2f26",[0,1-Math.abs(m-3)*.035,.28-m*.1],[0,1.3-Math.abs(m-3.5)*.05,.3-m*.12],.05,.035)}t==="priest"&&(n.t=3,n.loft("#e4dcc4",[[0,.64,-.02,.36,.38],[0,.8,-.04,.36,.38],[0,1.15,-.08,.3,.3],[0,1.42,-.1,.16,.16],[0,1.48,-.1,.03,.03]],16))}}n.t=d,n.pop()}function Nu(n,t,e){if(n.loft(t,[[0,-.2,-.03,.17,.17],[0,.04,-.01,.17,.18],[0,.1,.08,.16,.2],[0,.18,.07,.235,.25],[0,.32,.03,.285,.3],[0,.46,.01,.31,.325],[0,.62,-.02,.32,.34],[0,.78,-.05,.285,.32],[0,.9,-.06,.16,.19],[0,.95,-.06,.03,.04]],20),!n.lo){n.limb(t,[0,.53,.3],[0,.37,.39],.028,.052);for(let i of[-1,1])n.ball(t,.032,.03,.035,i*.045,.355,.365);n.ball(t,.1,.07,.08,0,.12,.24);for(let i of[-1,1])n.ball(t,.1,.08,.08,i*.16,.37,.21)}}function io(n,t){let{skin:e=dl[0],cloth:i=tr[0],kind:s="man",bulk:r=1,robe:o=!1,hold:l=null,h=5.8,hair:d,pose:p=0,tail:m,legs:a=at(i,"#000",.35),armour:c,wings:g,bone:x,skinT:f=4,cloak:u}=t,_=h/5.8,y=r,v=n.lo;n.push(0,0,0,0,_);let A=.74*y,M="#5b3f22",T=/troll|goat|croc|frog|horned|fish/.test(s),E=D=>{let X=n.t;n.t=x?0:f,D(),n.t=X},b=(D,X=3)=>{let G=n.t;n.t=X,D(),n.t=G};if(o)b(()=>{if(n.loft(i,[[0,.02,0,.92*y,.8*y,.09],[0,.5,0,.8*y,.68*y,.08],[0,1.6,0,.62*y,.5*y,.055],[0,2.8,0,.5*y,.37*y,.02],[0,3.1,.01,.5*y,.36*y,.01],[0,3.9,.03,.6*y,.4*y,.012],[0,4.45,0,.7*y,.36*y,0],[0,4.72,-.02,.4*y,.27*y,0],[0,4.9,-.02,.2*y,.19*y,0]],28,{n:9}),n.loft(at(i,"#d8b060",.55),[[0,2.86,0,.525*y,.395*y],[0,3.06,0,.525*y,.395*y]],20,{open:1}),!v){n.box(at(i,"#d8b060",.55),.17,1.7,.04,.08,1.2,.5*y,-.1);for(let D of[-1,1])n.box(at(a,"#000",.3),.2,.13,.5,D*.24,0,.62*y)}});else for(let D of[-1,1]){let X=[D*.27*y,2.8,0],G=[D*.33*y,1.52,.08],$=[D*.35*y,.3,-.04];if(x){n.t=0,n.limb(e,X,G,.085,.075),n.limb(e,G,$,.08,.05),n.ball(e,.12,.12,.12,...G),n.limb(e,[$[0],.1,-.1],[$[0],.06,.45],.08,.09);continue}let F=!!(T&&!c);(F?E:b)(()=>{n.loft(F?e:a,[[X[0],2.95,0,.29*y,.31*y],[D*.29*y,2.45,.02,.29*y,.31*y],[D*.31*y,1.95,.06,.225*y,.24*y],[G[0],1.52,.08,.175*y,.19*y],[D*.34*y,1.36,.05,.165*y,.17*y]],14)}),(F?E:b)(()=>n.loft(F?e:at(a,"#3a2a1c",.5),[[D*.34*y,1.45,.06,.17*y,.18*y],[D*.35*y,1.05,-.03,.195*y,.21*y],[D*.35*y,.6,-.04,.135*y,.14*y],[$[0],.25,-.04,.125*y,.14*y]],14),1);let Z=F?e:"#3f2c1c",nt=()=>{if(n.loft(Z,[[$[0],.13,-.2,.1*y,.12],[$[0],.16,.02,.15*y,.17],[$[0],.11,.3,.17*y,.11],[$[0],.07,.5,.13*y,.07],[$[0],.06,.57,.05,.03]],12,{axis:"z"}),F&&!v)for(let et=-1;et<2;et++)n.t=0,n.limb("#3a3024",[$[0]+et*.1*y,.07,.5],[$[0]+et*.13*y,.03,.72],.04,.01),n.t=f};F?E(nt):b(nt,1)}if(x){n.t=0;for(let D=0;D<(v?1:9);D++)v?n.limb(e,[0,2.7,-.08],[0,4.8,-.05],.09,.08):n.ball(e,.085,.1,.1,0,2.95+D*.225,-.1);for(let D=0;D<(v?3:6);D++){let X=v?D*2:D;n.push(0,3.42+X*.2,0,0,1,.22),n.ring(e,.34+.09*Math.sin((X+1)*.5),.032,0,0,.04,c2/2,0,16),n.pop()}n.box(e,.08,1,.05,0,3.45,.42),n.loft(e,[[0,2.62,0,.22,.16],[0,2.8,0,.4,.22],[0,2.98,-.03,.46,.2]],14,{fold:.08,n:2});for(let D of[-1,1])n.limb(e,[D*.08,4.62,.25],[D*.66,4.62,.02],.045,.05),n.loft(e,[[D*.4,3.9,-.3,.05,.02],[D*.42,4.5,-.3,.2,.035]],8);!o&&t.cloth&&b(()=>{n.loft(i,[[0,1.9,.03,.5,.36,.1],[0,2.5,0,.46,.32,.06],[0,2.95,0,.47,.3,.02]],18,{n:7,open:1})})}else if(!o){let D=c||(T&&s!=="fish"&&r>1.1?null:i),X=[[0,2.72,0,.46*y,.34*y],[0,3.1,.01,.44*y,.32*y],[0,3.5,.03,.5*y,.36*y],[0,3.95,.05,.6*y,.41*y],[0,4.3,.02,.68*y,.4*y],[0,4.55,-.02,.62*y,.33*y],[0,4.72,-.03,.38*y,.26*y],[0,4.92,-.03,.19*y,.19*y]];if(D?b(()=>n.loft(D,X,22,{sq:.9}),c?2:3):E(()=>n.loft(e,X,22,{sq:.9})),!D&&!v&&E(()=>{for(let G of[-1,1]){n.ball(e,.27*y,.2*y,.14*y,G*.26*y,4.12,.33*y);for(let $=0;$<3;$++)n.ball(e,.13*y,.1*y,.07*y,G*.13*y,3.76-$*.23,.34*y)}}),b(()=>{n.loft(D&&!c?i:at(i,"#000",.15),[[0,1.95,.02,.6*y,.5*y,.08],[0,2.4,0,.54*y,.43*y,.05],[0,2.95,0,.47*y,.35*y,.01]],24,{n:9,open:1})}),c&&!v){for(let G=0;G<10;G++){let $=G*.628;n.t=1,n.box(M,.2*y,.85,.05,Math.sin($)*.5*y,2,Math.cos($)*.4*y,.1,$)}for(let G of[-1,1])n.t=2,n.ball(c,.27*y,.2*y,.29*y,G*A,4.55,0),n.ball(c,.22*y,.17*y,.13*y,G*.24*y,4.12,.33*y);n.t=null}b(()=>{n.loft(M,[[0,2.88,0,.49*y,.37*y],[0,3.06,0,.49*y,.37*y]],20,{open:1})},1),v||(n.t=2,n.box("#b08a3c",.17,.17,.05,0,2.89,.38*y),n.t=1,n.box(M,.24,.28,.14,.34*y,2.62,.3*y,0,.6),n.t=null)}u&&!x&&b(()=>n.loft(u,[[0,.7,-.5*y,.72*y,.16,.14],[0,2.5,-.42*y,.64*y,.13,.1],[0,4.2,-.34*y,.66*y,.12,.04],[0,4.72,-.16*y,.5*y,.18,.01]],22,{n:9}));let w=(D,X)=>{let G=[D*A,4.46,-.01],$=[D*(A+.17),3.6,X?.1:-.08],F=X?[D*(A+.06),3.38,.92]:[D*(A+.16),2.72,.16],Z=F.map((nt,et)=>$[et]+(nt-$[et])*.86);if(x)n.t=0,n.limb(e,G,$,.07,.06),n.limb(e,$,F,.055,.045),n.ball(e,.085,.085,.085,...$);else{let nt=o||c||!T;(nt?b:E)(()=>{n.limb(nt?i:e,G,$,(o?.22:.2)*y,.155*y,9),o&&n.limb(i,$,Z,.17*y,.26*y,9)}),o||E(()=>{n.limb(e,$,$.map((et,rt)=>et+(F[rt]-et)*.35),.15*y,.155*y,8),n.limb(e,$.map((et,rt)=>et+(F[rt]-et)*.35),F,.155*y,.09*y,8)}),c&&!v&&(n.t=1,n.limb("#4a3020",$.map((et,rt)=>et+(F[rt]-et)*.4),Z,.165*y,.125*y,8),n.t=null)}return E(()=>{if(v)return n.ball(e,.13*y,.13*y,.13*y,...F);let nt=X?[0,0,1]:[0,-1,.15],et=x?.035:.042*y;x||n.ball(e,.095*y,.11*y,.11*y,...F);for(let rt=0;rt<4;rt++){let it=(rt-1.5)*.065*y,P=X?[F[0]+.03*D,F[1]+it,F[2]+.06]:[F[0],F[1]-.06,F[2]+it],k=[P[0]+nt[0]*.13,P[1]+nt[1]*.13,P[2]+nt[2]*.1],ot=X?[k[0]-D*.12,k[1],k[2]-.02]:[k[0]-D*.05,k[1]-.11,k[2]+.02];n.limb(e,P,k,et,et),n.limb(T?at(e,"#000",.4):e,k,ot,et,et*(T?.3:.8))}n.limb(e,[F[0]-D*.05,F[1],F[2]],X?[F[0]-D*.13,F[1]+.08,F[2]+.12]:[F[0]-D*.08,F[1]-.12,F[2]+.14],et*1.1,et*.8)}),F},S=w(1,!!l||p),L=w(-1,l==="shield"||l==="book"||p>1),N="#6a4a2a",H="#9aa0a4";if(n.t=null,(l==="spear"||l==="staff")&&(n.t=1,n.cyl(N,.055,.05,7,S[0],.1,S[2]+.08,8),l==="spear"?(n.t=2,n.loft(H,[[S[0],6.9,S[2]+.08,.05,.05],[S[0],7.08,S[2]+.08,.055,.05],[S[0],7.2,S[2]+.08,.16,.035],[S[0],7.4,S[2]+.08,.13,.03],[S[0],7.95,S[2]+.08,.005,.005]],8),n.cyl("#8a6a30",.075,.075,.14,S[0],6.8,S[2]+.08,8)):(n.t=2,n.ring("#c9a040",.24,.045,S[0],7.32,S[2]+.08,0),n.t=7,n.ball("#7ab8d0",.15,.15,.15,S[0],7.32,S[2]+.08))),(l==="sword"||l==="shield")&&(n.push(S[0],S[1],S[2]+.1,0,1,.5),n.t=2,n.loft(H,[[0,.22,0,.085,.022],[0,1.9,0,.07,.02],[0,2.35,0,.035,.015],[0,2.55,0,.004,.004]],8,{sq:1.4}),n.box("#8a6a30",.5,.08,.12,0,.16,0),n.ball("#8a6a30",.075,.075,.075,0,-.26,0),n.t=1,n.cyl("#4a3020",.042,.042,.38,0,-.2,0,8),n.pop()),l==="shield"){if(n.push(L[0]-.1,L[1]+.1,L[2]+.16,-.25,1,0),n.t=1,n.loft("#7a4b2a",[[0,0,-.04,.98,.98],[0,0,.03,1,1],[0,0,.09,.8,.8],[0,0,.16,.4,.4],[0,0,.18,.1,.1]],26,{axis:"z"}),n.t=2,n.ring("#8a6a30",.97,.055,0,0,.03,0,0,24),n.ball(H,.24,.24,.15,0,0,.17),!v)for(let D=0;D<8;D++)n.ball(H,.045,.045,.04,Math.cos(D*.785)*.72,Math.sin(D*.785)*.72,.11);n.pop()}if(l==="club"&&(n.t=1,n.loft(N,[[S[0],S[1]-.35,S[2]+.02,.08,.08],[S[0],S[1]+.2,S[2]+.14,.09,.09],[S[0]+.1,S[1]+1.2,S[2]+.32,.2,.2],[S[0]+.14,S[1]+1.8,S[2]+.42,.29,.27],[S[0]+.16,S[1]+2.12,S[2]+.48,.2,.19],[S[0]+.16,S[1]+2.2,S[2]+.5,.05,.05]],12,{rough:.12}),!v))for(let D=0;D<7;D++){let X=D*2.2;n.cyl("#5a5c60",.05,.004,.22,S[0]+.13+Math.cos(X)*.28,S[1]+1.35+D*.1,S[2]+.38+Math.sin(X)*.28,5,Math.sin(X)*1.5,0,-Math.cos(X)*1.5)}if(l==="axe"&&(n.t=1,n.cyl(N,.06,.055,3.4,S[0],S[1]-1,S[2]+.1,8),n.t=2,n.push(S[0],S[1]+1.95,S[2]+.1),n.loft(H,[[0,0,-.12,.09,.13],[0,0,.1,.08,.14],[0,-.02,.4,.05,.3],[0,-.05,.62,.012,.5]],12,{axis:"z"}),n.pop()),l==="book"){n.t=1,n.push(0,3.38,1.02,0,1,.4),n.box("#7a3b2e",1,.05,.72),n.t=3;for(let D of[-1,1])n.box("#e6dcc0",.46,.07,.64,D*.24,.05,0,0,0,D*.06);n.pop()}if(n.t=f,m){let D=[[0,2.7,-.3,.26],[0,2,-.75,.22],[0,1.1,-1.2,.16],[.1,.45,-1.75,.1],[.25,.2,-2.4,.03]];for(let X=0;X<4;X++)n.limb(e,D[X],D[X+1],D[X][3]*y,D[X+1][3]*y,9)}if(g)for(let D of[-1,1]){let X=[D*.3,4.4,-.35],G=[D*1.5,5.9,-.8],$=[[D*3.3,5.3,-1.2],[D*3.1,3.6,-1.1],[D*2.2,2.5,-.95],[D*1.1,2.3,-.7]],F=at(e,"#000",.3);n.limb(F,X,G,.13,.09),$.forEach(et=>n.limb(F,G,et,.07,.02));let Z=at(e,"#1a0808",.5),nt=[...$,[D*.3,3,-.4]];for(let et=0;et<4;et++)pn(n,Z,G,nt[et],nt[et+1]);pn(n,Z,G,nt[4],X)}ae(n,s,s==="man"||s==="woman"?4.82:4.85,(r>1.35?1.2:.98)*(h<4.5?1.12:1),e,void 0,d,f),n.t=null,n.pop()}function pn(n,t,e,i,s){let r=n.tint(t),o=[(i[1]-e[1])*(s[2]-e[2])-(i[2]-e[2])*(s[1]-e[1]),(i[2]-e[2])*(s[0]-e[0])-(i[0]-e[0])*(s[2]-e[2]),(i[0]-e[0])*(s[1]-e[1])-(i[1]-e[1])*(s[0]-e[0])],l=Math.hypot(...o)||1,h=n.m.elements,d=a=>[h[0]*a[0]+h[4]*a[1]+h[8]*a[2]+h[12],h[1]*a[0]+h[5]*a[1]+h[9]*a[2]+h[13],h[2]*a[0]+h[6]*a[1]+h[10]*a[2]+h[14]],p=Math.hypot(h[0],h[1],h[2]),m=a=>[(h[0]*a[0]+h[4]*a[1]+h[8]*a[2])/p,(h[1]*a[0]+h[5]*a[1]+h[9]*a[2])/p,(h[2]*a[0]+h[6]*a[1]+h[10]*a[2])/p];for(let[a,c]of[[[e,i,s],1],[[e,s,i],-1]])for(let g of a)n.p.push(...d(g)),n.n.push(...m(o.map(x=>x/l*c))),n.c.push(r[0],r[1],r[2]),n.a.push(0,0,r[3])}function Fu(n,{c:t,L:e=3,H:i=2.4,r:s=.6,kind:r="wolf",tail:o=1.4,legw:l=.16,hair:h,belly:d,t:p=8}){let m=i-s*.55,a=e/2,c=l*.98,g=d||at(t,"#e8dcc0",.18);n.t=p,n.loft(t,[[0,m,-a*1.02,s*.3,s*.35],[0,m+.04,-a*.85,s*.78,s*.82],[0,m,-a*.5,s*.9,s*.92],[0,m-s*.02,0,s*.84,s*.84],[0,m-s*.08,a*.4,s*1.02,s*1.08],[0,m+s*.05,a*.75,s*.88,s*.98],[0,m+s*.3,a*1.05,s*.55,s*.62],[0,m+s*.5,a*1.2,s*.3,s*.35]],18,{axis:"z"}),n.loft(g,[[0,m-s*.35,-a*.5,s*.5,s*.52],[0,m-s*.4,a*.1,s*.55,s*.52],[0,m-s*.45,a*.5,s*.55,s*.6]],12,{axis:"z"});for(let x of[-1,1]){let f=a*.62,u=-a*.68,_=x*s*.62;n.limb(t,[_,m-s*.1,f],[_*1.08,i*.5,f-.06],c*1.5,c),n.limb(t,[_*1.08,i*.5,f-.06],[_*1.05,.2,f+.02],c,c*.62),n.limb(t,[_,m,u],[_*1.1,i*.52,u+.22],c*2,c*1.1),n.limb(t,[_*1.1,i*.52,u+.22],[_*1.1,i*.3,u-.22],c*1.1,c*.7),n.limb(t,[_*1.1,i*.3,u-.22],[_*1.08,.18,u-.1],c*.7,c*.62);for(let y of[f+.06,u-.04])if(n.ball(t,c*.95,.13,c*1.35,_*1.06,.12,y+.1),!n.lo)for(let v=-1;v<2;v++)n.t=0,n.limb("#2c2620",[_*1.06+v*c*.5,.1,y+c*1.2],[_*1.06+v*c*.55,.03,y+c*1.7],c*.18,.01),n.t=p}if(r==="wolf"&&!n.lo)for(let x=0;x<9;x++)n.limb(at(t,"#000",.25),[0,m+s*.85,a*(.8-x*.14)],[0,m+s*1.02,a*(.55-x*.14)],.09,.03);if(n.limb(t,[0,m+s*.25,a*.85],[0,m+s*1.05,a*1.25],s*.62,s*.46,10),n.push(0,0,a*1.25),ae(n,r,m+s*.72,s*1.35,t,void 0,h,p),n.pop(),n.t=p,o){let x=[0,m+s*.3,-a*.98],f=[0,m-.1,-a-o*.5],u=[.1,m-.55,-a-o];n.limb(t,x,f,s*.22,s*.24),n.limb(t,f,u,s*.24,.05)}}var eh=(n,t,e)=>{n.push(0,0,t),e(),n.pop()};function nh(n,t,e,i=!1){let s=new Rn(i),r=Sn(e+ul(t||n)),o=a=>a[Math.floor(r()*a.length)],l=(t||"").toLowerCase(),h=a=>{for(let[c,g]of[["black","#25242a"],["white","#e4e0d4"],["albino","#e9e2d8"],["red","#a03a2a"],["green","#4f7a3a"],["blue","#3f5f94"],["brown","#6a4a30"],["grey","#86868a"],["gray","#86868a"],["yellow","#c8a83a"],["gold","#c89a3a"],["violet","#6a4a8a"],["bronze","#8a6a34"],["iron","#5a5c60"],["stone","#8f8a80"],["crystal","#a8c8d8"],["fire","#c8521e"],["clay","#9a6a4a"],["obsidian","#1d1b22"]])if(l.includes(c))return g;return a};/petrif|statue/.test(l)&&(s.mono="#8f8a80",s.monoT=0);let d=oe(l,/priest|cleric|acolyte|cultist|monk|wizard|mage|magic|sorcer|scholar|sage|oracle|alchem|shaman|necro|warlock|druid/)?"robe":oe(l,/guard|soldier|warrior|fighter|legion|captain|leader|chief|knight|merc|thegn|marine|hoplite/)?"war":oe(l,/slave|prisoner|captive|child|servant|worker/)?"poor":"any",p=a=>io(s,a),m=oe(l,/captain|leader|chief|king|lord|queen|general/);switch(s.t=4,n){case"troll":p({skin:h("#5f7a58"),cloth:"#5a4632",kind:"troll",bulk:1.55,h:oe(l,/child|young|whelp/)?5:8.4,hair:"#2c3a2c",hold:d==="robe"?"staff":o(["club",null,"axe"]),robe:d==="robe"});break;case"goblin":p({skin:h("#8a8a4a"),cloth:o(tr),kind:"goblin",h:oe(l,/bugbear|hobgoblin|ogre/)?6.4:3.9,bulk:1.05,armour:d==="war"?"#6e6a58":void 0,hold:o(["spear","sword","club",null])});break;case"frogman":p({skin:h("#5f7c48"),cloth:o(["#4a4030","#64503a","#3a5048"]),kind:"frog",h:5,bulk:1.2,hold:d==="robe"?"staff":o(["spear","club",null]),robe:d==="robe"});break;case"zombie":p({skin:h("#7f8466"),cloth:o(["#4c443a","#5a5348","#3f4440"]),kind:"man",hair:"#2a2620",pose:2});break;case"skeleton":p({skin:h("#d9d0b8"),cloth:"#5a4a3a",bone:!0,kind:"skull",hold:o(["sword","spear",null,"shield"])});break;case"golem":{let a=h("#8a8478");s.mono=a,s.monoT=oe(l,/iron|bronze|gold|metal/)?2:oe(l,/crystal|glass/)?7:oe(l,/flesh/)?4:0,io(s,{skin:a,cloth:a,legs:a,armour:at(a,"#000",.12),kind:"bald",bulk:1.5,h:8});break}case"robot":{let a=h("#9a8a5c");s.t=2,s.loft(a,[[0,1.5,0,.55,.55],[0,1.8,0,.95,.9],[0,2.9,0,1.12,1.02],[0,3.8,0,1.05,.95],[0,4.1,0,.7,.65]],24),s.loft(a,[[0,4.05,0,.95,.92],[0,4.4,0,1,.98],[0,4.85,0,.72,.7],[0,5.05,0,.2,.2]],24);for(let c of[2.1,3.6])s.ring("#6e5f38",c>3?1.08:1.02,.05,0,c,0);if(s.ring("#4a4a48",.32,.07,0,4.45,.93,0),s.t=6,s.ball("#7fe0ff",.27,.27,.14,0,4.45,.95),s.t=2,!i)for(let c=0;c<16;c++)s.ball("#6e5f38",.05,.05,.05,Math.cos(c*.393)*1.13,2.9,Math.sin(c*.393)*1.03);for(let c of[-1,1]){s.limb("#5e5a50",[c*.5,1.8,0],[c*.85,1,.25],.2,.17),s.limb("#5e5a50",[c*.85,1,.25],[c*.8,.2,0],.17,.15),s.loft("#4a4a48",[[c*.8,0,.08,.36,.5],[c*.8,.2,.05,.28,.38]],16),s.ball("#6e5f38",.3,.3,.3,c*1.12,3.7,0),s.limb("#5e5a50",[c*1.15,3.7,0],[c*1.55,2.8,.1],.17,.15),s.limb("#5e5a50",[c*1.55,2.8,.1],[c*1.45,2.3,.8],.15,.13);for(let g of[-1,1])s.limb("#4a4a48",[c*1.45,2.3+g*.1,.8],[c*1.42,2.3+g*.06,1.2],.07,.03)}break}case"ghost":{let a="#b9d4dc";s.t=7,s.loft(a,[[.25,.7,-.5,.1,.06,.2],[.12,1.4,-.25,.38,.24,.2],[0,2.4,-.05,.55,.38,.12],[0,3.4,0,.5,.34,.05],[0,4.2,0,.72,.38,.02],[0,4.55,0,.5,.3,0],[0,4.8,0,.2,.18,0]],24,{n:7,twist:.2});for(let c of[-1,1]){s.limb(a,[c*.68,4.3,0],[c*.9,3.6,.4],.19,.15),s.limb(a,[c*.9,3.6,.4],[c*.7,3.6,1.2],.15,.06);for(let g=-1;g<2;g++)s.limb(a,[c*.7,3.6,1.2],[c*(.7+g*.09),3.52,1.55],.035,.012)}ae(s,"skull",4.6,1,a);break}case"goatman":p({skin:h("#8a6a4a"),cloth:"#5a4632",kind:"goat",h:6.4,bulk:1.25,skinT:8,hold:o(["spear","axe","club"])});break;case"lizardman":p({skin:h("#4f7a5a"),cloth:"#6a5a3a",kind:"croc",h:6.4,bulk:1.15,tail:!0,hold:o(["spear","club"])});break;case"fishman":p({skin:h("#5a8088"),cloth:"#4a5a4a",kind:"fish",bulk:1.1,hold:o(["spear",null])});break;case"baboon":if(oe(l,/thoth|priest|scribe/))p({skin:"#7a6a50",cloth:"#d8ccb0",kind:"baboon",h:5,robe:!0,hair:"#8a7a5a",skinT:8});else{let a=h("#7a6a4a");Fu(s,{c:a,L:2.6,H:2.2,r:.62,kind:"baboon",tail:1,hair:at(a,"#fff",.15)})}break;case"halfling":p({skin:o(dl),cloth:o(tr),h:4.4,hair:"#5a3a20",hold:d==="war"?"sword":null});break;case"dwarf":p({skin:o(dl),cloth:o(tr),h:4.3,bulk:1.35,hair:"#7a4a24",armour:d==="war"?"#7a7e84":void 0,hold:"axe"});break;case"demon":p({skin:h("#8a3428"),cloth:"#2a1e1c",kind:"horned",h:7.2,bulk:1.35,wings:r()>.35,tail:!0,hold:o(["sword",null])});break;case"wolf":Fu(s,{c:h(oe(l,/bear/)?"#4a3626":oe(l,/cat|lion|leopard|panther|tiger/)?"#b08a4a":oe(l,/boar|pig/)?"#5a463a":"#6a6258"),L:oe(l,/bear/)?4.6:3.4,H:oe(l,/bear/)?3.6:2.7,r:oe(l,/bear/)?1.05:.62,kind:oe(l,/lion/)?"lion":oe(l,/bear/)?"bear":"wolf",tail:oe(l,/bear/)?.3:1.5,legw:oe(l,/bear/)?.34:.18,hair:"#5a3a1c"});break;case"lizard":{let a=h("#6a7a4a"),c=at(a,"#efe6c0",.4);s.loft(a,[[0,.3,-4.6,.03,.03],[.35,.35,-3.7,.14,.14],[.2,.55,-2.7,.3,.28],[0,.8,-1.7,.52,.42],[0,.92,-.6,.8,.55],[0,.92,.5,.84,.56],[0,.88,1.4,.6,.45],[0,.86,2,.42,.36],[0,.84,2.3,.3,.26]],18,{axis:"z"}),s.loft(c,[[0,.62,-1.6,.35,.28],[0,.62,0,.62,.34],[0,.62,1.5,.42,.28]],12,{axis:"z"});for(let g of[-1,1])for(let x of[-1.1,1.1]){let f=x>0?1:-1;if(s.limb(a,[g*.55,.85,x],[g*1.3,.85,x-f*.1],.25,.18),s.limb(a,[g*1.3,.85,x-f*.1],[g*1.42,.18,x+.15],.17,.11),!i)for(let u=-1;u<2;u++)s.limb(at(a,"#000",.25),[g*1.42,.12,x+.2],[g*(1.42+u*.16),.04,x+.6],.06,.015)}eh(s,1.95,()=>ae(s,"croc",.6,1.25,a));for(let g=0;g<(i?5:13);g++){let x=i?g*2.6:g;s.cyl(at(a,"#000",.35),.12,.01,.36-Math.abs(x-7)*.02,0,1.32-Math.abs(x-7)*.055,1.7-x*.4,5,-.4)}break}case"rat":{let a=h("#5a4e44");s.t=8,s.loft(a,[[0,.42,-.9,.12,.12],[0,.5,-.6,.38,.36],[0,.54,-.15,.42,.42],[0,.48,.35,.33,.34],[0,.5,.7,.22,.24],[0,.5,.85,.1,.1]],14,{axis:"z"}),eh(s,.72,()=>ae(s,"rat",.3,.8,a,void 0,void 0,8)),s.t=4;let c=[[0,.4,-.85],[.1,.16,-1.4],[.35,.08,-1.9],[.3,.06,-2.5]];for(let g=0;g<3;g++)s.limb("#b08a80",c[g],c[g+1],.075-g*.02,.055-g*.02);for(let g of[-1,1])for(let x of[-.5,.4])s.t=8,s.limb(a,[g*.26,.38,x],[g*.34,.14,x+.06],.13,.07),s.t=4,s.limb("#b08a80",[g*.34,.08,x+.02],[g*.36,.03,x+.24],.05,.025);break}case"bat":{let a=oe(l,/stirge|bloodsucker/),c=h(a?"#7a3a30":"#3a302c");s.t=8,s.loft(c,[[0,-.05,-.6,.08,.08],[0,0,-.35,.25,.27],[0,.05,.05,.32,.34],[0,.06,.35,.2,.22],[0,.06,.45,.08,.08]],14,{axis:"z"}),eh(s,.38,()=>ae(s,a?"ibis":"rat",-.12,.62,c,void 0,void 0,8)),s.t=4;let g=at(c,"#a66",.25),x=at(c,"#000",.2);for(let f of[-1,1]){let u=[f*.2,.12,.1],_=[f*1.1,.55,.25],y=[[f*2.6,.5,.1],[f*2.3,.25,-.8],[f*1.5,.1,-1],[f*.8,0,-.95]];s.limb(x,u,_,.06,.045),y.forEach(A=>s.limb(x,_,A,.035,.012));let v=[...y,[f*.15,0,-.45]];for(let A=0;A<4;A++)pn(s,g,_,v[A],v[A+1]);pn(s,g,_,v[4],u)}break}case"spider":{let a=h("#352c2a");if(s.t=8,s.loft(a,[[0,1.2,-2,.15,.14],[0,1.38,-1.7,.6,.55],[0,1.45,-1.1,.85,.78],[0,1.32,-.5,.6,.56],[0,1.2,-.2,.2,.2]],20,{axis:"z"}),s.loft(a,[[0,1.15,-.3,.25,.2],[0,1.18,.1,.5,.36],[0,1.14,.5,.4,.3],[0,1.08,.75,.2,.18]],16,{axis:"z"}),!i)for(let c=0;c<3;c++)s.ball(at(a,"#b04a2a",.6),.16-c*.03,.05,.12,0,2.16-c*c*.05,-1.45+c*.38);for(let c of[-1,1]){for(let g=0;g<4;g++){let x=.5-g*.26,f=1.9-g*1.25,u=[c*1.45,2.25,x+(f-x)*.45],_=[c*2.1,1.1,x+(f-x)*.8];s.limb(a,[c*.35,1.12,x],u,.1,.085),s.limb(a,u,_,.085,.06),s.limb(a,_,[c*2.45,0,f],.055,.02)}s.t=0,s.limb("#1a1412",[c*.14,1,.72],[c*.12,.72,.95],.09,.05),s.limb("#1a1412",[c*.12,.72,.95],[c*.06,.5,.85],.045,.006),s.t=8,s.limb(a,[c*.25,1,.7],[c*.35,.95,1.2],.06,.04)}s.t=7;for(let[c,g,x]of[[.09,1.34,.075],[.22,1.32,.055],[.12,1.2,.045],[.26,1.2,.04]])for(let f of[-1,1])s.ball("#b0241a",x,x,x,f*c,g,.68-c*.5);break}case"insect":{let a=h("#4a3a24");s.t=7,s.loft(a,[[0,.8,-2,.08,.08],[0,.86,-1.7,.42,.34,.02],[0,.95,-1.1,.66,.52,.02],[0,.92,-.5,.5,.42],[0,.85,-.25,.2,.2]],18,{axis:"z"}),s.loft(a,[[0,.85,-.3,.2,.2],[0,.95,.1,.42,.38],[0,.88,.5,.25,.24]],16,{axis:"z"}),s.loft(at(a,"#000",.25),[[0,.85,.5,.2,.18],[0,.86,.8,.38,.3],[0,.8,1.12,.26,.2],[0,.78,1.2,.08,.06]],14,{axis:"z"});for(let c of[-1,1]){for(let g=0;g<3;g++){let x=.35-g*.3,f=[c*1,1.35,x+(1-g)*.4],u=[c*1.45,0,x+(1-g)*.9];s.limb(a,[c*.3,.82,x],f,.075,.055),s.limb(a,f,u,.05,.018)}s.limb(a,[c*.14,1.05,1.05],[c*.45,1.5,1.5],.03,.025),s.limb(a,[c*.45,1.5,1.5],[c*.6,1.4,2.1],.025,.012),s.limb("#2a1c10",[c*.18,.72,1.1],[c*.28,.66,1.45],.08,.05),s.limb("#2a1c10",[c*.28,.66,1.45],[c*.06,.64,1.68],.05,.008),s.ball("#1a1008",.11,.13,.13,c*.3,.95,.92)}if(oe(l,/bee|wasp|fly/))for(let c of[-1,1])for(let g of[0,1])pn(s,"#c8d0d0",[c*.15,1.25,.1-g*.15],[c*(1.7-g*.3),1.7,-.2-g*.7],[c*(.9-g*.2),1.45,-1-g*.5]);break}case"centipede":{let a=h("#7a4a28"),c=11;s.t=7;for(let g=0;g<c;g++){let x=2.3-g*.46,f=Math.sin(g*.75)*.42,u=Math.sin((g+1)*.75)*.42;s.loft(g%2?a:at(a,"#000",.2),[[u,.42,x-.5,.2,.16],[(f+u)/2,.46,x-.28,.36-g*.01,.24],[f,.45,x,.3,.2],[f,.42,x+.1,.18,.12]],12,{axis:"z"});for(let _ of[-1,1])s.limb("#a8702e",[f+_*.25,.42,x-.2],[f+_*.65,.5,x-.15],.045,.04),s.limb("#a8702e",[f+_*.65,.5,x-.15],[f+_*.92,0,x-.05-g*.03],.038,.01)}s.loft("#5a2a18",[[0,.42,2.3,.22,.16],[0,.45,2.6,.32,.2],[0,.4,2.9,.16,.12]],12,{axis:"z"});for(let g of[-1,1])s.limb("#c88a3a",[g*.14,.52,2.8],[g*.5,.85,3.5],.035,.012),s.limb("#2a1410",[g*.2,.36,2.8],[g*.08,.3,3.12],.06,.008),s.ball("#100808",.05,.05,.05,g*.2,.55,2.74);break}case"snake":{let a=h("#6a6a34"),c=at(a,"#000",.4),g=[],x=i?16:40;for(let f=0;f<=x;f++){let u=f/x,_=u*11,y=1.6-u*1.05;g.push([Math.cos(_)*y,.26+u*.75,Math.sin(_)*y,.05+Math.min(.26,u*2)])}g.push([.1,1.35,.35,.3],[0,1.9,.28,.28],[0,2.4,.05,.25],[0,2.75,0,.23]);for(let f=0;f<g.length-1;f++)s.limb(f%4<2?a:c,g[f],g[f+1],g[f][3],g[f+1][3],9);ae(s,"snake",2.95,.95,a);break}case"squid":{let a=h("#7a4a52"),c=at(a,"#e8c8b8",.45);s.loft(a,[[0,1.6,-3,.1,.08],[0,1.65,-2.5,.6,.5],[0,1.6,-1.5,1.08,.95],[0,1.5,-.5,1,.92],[0,1.35,.15,.75,.7],[0,1.2,.5,.5,.45]],20,{axis:"z"}),s.t=7;for(let g of[-1,1])s.ball("#e0d8b0",.27,.27,.27,g*.78,1.65,-.05),s.ball("#101010",.1,.16,.1,g*.98,1.67,.08);s.t=4;for(let g=0;g<8;g++){let x=(g-3.5)*.36,f=Math.sin(g*2.1),u=[[Math.sin(x)*.5,1.05,.3],[Math.sin(x)*1.5,.55+g%2*.7,1.1+Math.cos(x)*.6],[Math.sin(x)*2.6,.25+g%3*.6,1.2+Math.cos(x)*1.6],[Math.sin(x+f*.2)*3.4,.2+g%3*.95,1+Math.cos(x)*2.9],[Math.sin(x+f*.35)*3.6,.55+g%3*1.1,.9+Math.cos(x)*3.7]];for(let _=0;_<4;_++)s.limb(a,u[_],u[_+1],.26-_*.06,.2-_*.06,8);if(!i)for(let _=1;_<4;_++)for(let y of[0,.5])s.ball(c,.075,.05,.075,u[_][0]+(u[_+1][0]-u[_][0])*y,u[_][1]+(u[_+1][1]-u[_][1])*y-.17+_*.03,u[_][2]+(u[_+1][2]-u[_][2])*y)}break}case"fish":{let a=h("#7f98a0");s.t=7,s.loft(a,[[0,0,-1.2,.05,.12],[0,0,-.9,.1,.2],[0,.02,-.3,.27,.5],[0,0,.35,.29,.5],[0,-.03,.8,.2,.3],[0,-.05,1.02,.07,.1]],16,{axis:"z"});let c=at(a,"#000",.3);pn(s,c,[0,0,-1.1],[0,.55,-1.75],[0,.02,-1.45]),pn(s,c,[0,0,-1.1],[0,.02,-1.45],[0,-.5,-1.7]),pn(s,c,[0,.45,.3],[0,.95,-.2],[0,.4,-.6]);for(let g of[-1,1])pn(s,c,[g*.27,-.1,.4],[g*.65,-.35,-.05],[g*.27,-.25,.15]),s.ball("#e8e4d0",.075,.08,.08,g*.2,.12,.68),s.ball("#101010",.04,.045,.045,g*.255,.13,.71);break}case"jelly":{let a=h(oe(l,/ochre/)?"#b08a2a":oe(l,/black|pudding/)?"#1e1c20":oe(l,/ooze/)?"#6a6e70":"#7aa070");if(s.t=7,oe(l,/cube/))s.box("#9ac0b0",4.6,4.6,4.6,0,0,0);else{s.loft(a,[[0,.02,0,2.3,2.05,.14],[0,.25,0,2.15,1.9,.12],[.1,.6,0,1.75,1.5,.1],[.2,.95,.1,1.1,1,.1],[.25,1.15,.1,.4,.35,.05],[.25,1.18,.1,.04,.04,0]],30,{n:5,twist:.25});for(let[c,g,x]of[[-1.9,1.3,.6],[1.9,-1.2,.5],[.8,1.9,.45],[-.7,.4,.4]])s.ball(at(a,"#fff",.12),x,x*.55,x*.9,c,c===-.7?.95:.2,g);if(!i)for(let c=0;c<8;c++)s.ball(at(a,"#fff",.3),.1,.09,.1,Math.cos(c*2.4)*(.4+c*.15),1.02-c*.09,Math.sin(c*2.4)*(.4+c*.15))}break}case"plant":{let a=h("#5a7a3a");if(oe(l,/fung|mushroom|shriek|mold|myc/)){s.loft("#c8bca0",[[0,0,0,.7,.7,.06],[0,.4,0,.48,.48,.03],[.05,1.6,0,.38,.38],[0,2.7,0,.34,.34]],16);let c=h("#8a4a6a");if(s.loft("#d8ccb0",[[0,2.5,0,.4,.4,0],[0,2.42,0,1.45,1.4,.015]],30,{n:30,open:1}),s.loft(c,[[0,2.42,0,1.5,1.45],[0,2.62,0,1.6,1.55],[0,3.05,0,1.25,1.2],[0,3.38,0,.6,.58],[0,3.46,0,.06,.06]],24,{rough:.05}),!i)for(let g=0;g<9;g++)s.ball(at(c,"#fff",.55),.15,.07,.15,Math.cos(g*2.4)*(.3+g*.11),3.36-g*g*.012,Math.sin(g*2.4)*(.3+g*.11))}else{s.t=5;for(let c=0;c<11;c++){let g=c*.7,x=1+c%3*.5,f=1.5+c%4*.7,u=[Math.cos(g)*x*.55,f*.7,Math.sin(g)*x*.55],_=[Math.cos(g)*x,f,Math.sin(g)*x];s.limb(a,[0,.1,0],u,.16,.11),s.limb(a,u,_,.11,.05);for(let y=0;y<2;y++)s.leaf(at(a,"#fff",.12),1,_[0],_[1]+.1,_[2],1.5,1.5,g+y*1.57,.5,c,0,1,0)}s.t=4,s.ball("#8a2a3a",.5,.42,.5,0,1.2,0),zn(s,1.4,.4,.5,.22,5,1)}break}case"eye":{let a=h("#8a5a4a");if(s.ball(a,1.7,1.62,1.62,0,0,0,2),!i)for(let c=0;c<16;c++){let g=c*2.4,x=1-c/8,f=Math.sqrt(1-x*x);Math.sin(g)*f>.5||s.ball(at(a,"#000",.2),.22,.22,.22,Math.cos(g)*f*1.6,x*1.5,Math.sin(g)*f*1.5)}s.t=7,s.ball("#e8e0cc",.78,.78,.5,0,.25,1.28,2),s.ball("#2a5a3a",.4,.4,.2,0,.25,1.66),s.ball("#080808",.18,.24,.12,0,.25,1.82),s.t=4;for(let c of[1,-1])s.loft(a,[[-.8,.25+c*.15,1.3,.07,.1],[-.4,.25+c*.68,1.5,.1,.13],[0,.25+c*.84,1.55,.11,.14],[.4,.25+c*.68,1.5,.1,.13],[.8,.25+c*.15,1.3,.07,.1]],8);s.ball("#2a1410",.8,.24,.3,0,-.88,1.22),zn(s,-.82,1.5,1.2,.26,9),zn(s,-1.12,1.46,1,.22,7,1);for(let c=0;c<9;c++){let g=c*.698,x=Math.cos(g),f=Math.sin(g)*.8-.1;s.limb(a,[x*.7,1.35,f*.7],[x*1.1,2,f*1.1],.13,.09),s.limb(a,[x*1.1,2,f*1.1],[x*1.35,2.45,f*1.35+.1],.09,.08),s.t=7,s.ball("#e8e0cc",.19,.19,.19,x*1.38,2.58,f*1.38+.12),s.ball("#101010",.09,.09,.06,x*1.38,2.6,f*1.38+.28),s.t=4}break}default:{let a=oe(l,/woman|witch|priestess|queen|lady|girl|harpy/)?"woman":oe(l,/king|lord|prince|emperor/)?"king":r()<.4?"woman":"man",c=d==="war"||oe(l,/bandit|brigand|thief|assassin/);p({skin:o(dl),cloth:d==="poor"?"#8a7a60":h(o(tr)),kind:a,robe:d==="robe"||a==="woman"&&!c&&r()<.6,hair:o(["#2a1c12","#5a3a1e","#8a6a3a","#777777","#1a1614"]),armour:c&&r()<.6?"#8a8e92":void 0,h:oe(l,/giant|ogre/)?9.5:oe(l,/child/)?3.6:5.3+r()*.8,bulk:oe(l,/giant|ogre/)?1.4:1,hold:d==="robe"?o(["staff","book",null]):c?o(["spear","sword","shield"]):null,cloak:m||d!=="poor"&&r()<.3?o(tr):null})}}return s.geo()}var Ou={red:"#a03426",white:"#ece4d2",blue:"#31609a",gold:"#d3a43a",golden:"#d3a43a",purple:"#6a3f86",orange:"#c56d28",yellow:"#d6b23c",black:"#2a252c",green:"#4d7a3e",brown:"#6a4a2e"};function wn(n){let t=1,e=1,i=null;n=n.replace(/@([\d.]+)/,(h,d)=>(i=+d,"")).replace(/\^([\d.]*\d)/,(h,d)=>(e=+d,"")).replace(/\*(\d+)/,(h,d)=>(t=+d,""));let s=n[0]==="#",[r,...o]=(s?n.slice(1):n).split("."),l=new Set(o);return{creature:s,head:r,tags:l,has:(...h)=>h.some(d=>l.has(d)),n:t,scale:e,at:i,colour:o.map(h=>Ou[h]).find(Boolean)}}var pl=n=>["kilt","robe","gown","toga","armor","uniform","nude","rags","cloak","wrap","straps","apron","bust"].find(t=>n.tags.has(t))||"kilt";function er(n){let t=p=>n.tags.has(p),e={hip:2.8,lean:0,seat:null,lie:!1};e.a={knee:[0,1.5,.34],foot:[-.12,.18,.36]},e.b={knee:[.22,1.52,.34],foot:[.42,.18,.36]},(t("walk")||t("dance")||t("stab")||t("trample"))&&(e.a={knee:[-.3,1.5,.34],foot:[-.8,.22,.36]},e.b={knee:[.6,1.55,.34],foot:[.85,.18,.36]}),t("dance")&&(e.b={knee:[.8,2.5,.5],foot:[.6,1.35,.45]}),t("trample")&&(e.b={knee:[1,2.2,.36],foot:[1.15,.85,.36]}),t("crouch")&&(e.hip=1.75,e.lean=.25,e.a={knee:[.9,1.5,.55],foot:[.15,.18,.55]},e.b={knee:[1,1.5,.55],foot:[.35,.18,.55]}),(t("kneel")||t("bow"))&&(e.hip=1.7,e.a={knee:[.05,.25,.36],foot:[-1.3,.2,.36]},e.b={knee:[1.15,1.6,.36],foot:[1.1,.18,.36]},t("bow")&&(e.lean=.9)),(t("throne")||t("sit"))&&(e.hip=1.95,e.seat="chair",e.a={knee:[1.35,1.95,.36],foot:[1.4,.18,.38]},e.b={knee:[1.35,1.95,.36],foot:[1.4,.18,.38]}),t("sit")&&t("book")&&(e.hip=.55,e.seat="cross",e.a={knee:[.75,.4,1.25],foot:[1.05,.22,-.25]},e.b={knee:[.75,.4,1.25],foot:[.85,.22,-.35]}),t("brood")&&(e.lean=.55);let i=e.hip+1.72,s=(p,m)=>({elbow:[p[0]+e.lean,i+p[1]-(e.lean>.7?.25:0),p[2]],hand:[m[0]+e.lean,i+m[1]-(e.lean>.7?.4:0),m[2]]}),r=s([0,-.95,.9],[.06,-1.85,.92]),o=s([.2,-.95,.86],[1.1,-1.5,.45]),l=s([.85,-.2,.74],[1.75,-.15,.66]),h=s([.15,.5,1.15],[.25,1.55,1]),d=s([.5,-.85,.76],[1.4,-.65,.34]);return e.A=e.seat?o:r,e.B=e.seat?o:r,(t("offer")||t("carry"))&&(e.A=e.B=d),(t("point")||t("wand"))&&(e.A=l),t("arms")&&(e.A=e.B=r),(t("raise")||t("applaud")&&!1)&&(e.A=e.B=h),t("sing")&&(e.A=e.B=s([.45,-.55,1.1],[1.1,.15,1.2])),t("book")&&!t("write")&&(e.seat?e.A=e.B=s([.4,-1.15,.82],[1.05,-1.35,.34]):e.B=s([.35,-.85,.84],[1.05,-.55,.3])),t("write")&&(e.B=s([.35,-1,.84],[1.05,-1.05,.28]),e.A=s([.55,-.8,.84],[1.15,-.55,.12])),n.has("spear","staff","was","glaive","trident")&&!t("stab")&&(e.A=s([.35,-.8,.98],[.75,-.55,1])),t("hammer")&&n.tags.size&&!t("raise")&&!t("point")&&!t("dance")&&!t("throne")&&(e.A=s([.25,-.9,.95],[.85,-.8,.75])),n.has("sword","axe","club","hammer","pick","whip","torch","dagger","mace","lantern")&&t("raise")&&(e.A=s([.3,.55,.95],[.55,1.45,.7]),e.B=r),t("stab")&&(e.A=s([.1,.45,.95],[.75,.95,.55]),e.B=s([.7,-.5,.7],[1.4,-.5,.4])),t("ankh")&&!t("raise")&&!t("offer")&&!e.seat&&(e.B=s([.1,-.95,.95],[.35,-1.7,1])),t("shield")&&(e.B=s([.45,-.85,.9],[.9,-.7,.55])),t("cross")&&(e.A=e.B=s([.25,-.9,.82],[.55,-.45,-.3])),t("applaud")&&(e.A=e.B=s([.45,-.7,.85],[.95,-.35,.07])),t("flail")&&t("wrap")&&(e.A=s([.25,-.95,.8],[.55,-.4,-.25]),e.B=e.A),t("stop")&&(e.A=s([.65,-.55,.8],[1.05,.25,.75])),t("blow")&&(e.A=s([.5,-.7,.8],[1.1,-.35,.4])),t("brood")&&(e.A=e.B=s([.45,-1.35,.42],[.35,-.05,.12])),t("knees")&&(e.A=e.B=s([.3,-.95,.7],[1.15,-1.55,.42])),e.lie=t("fall")||t("dead")||t("fallen"),e.S=i,e}var De=Math.PI,qe="#d2a53a",Ni="#e8dfc4",Bu={limestone:"#c4b595",granite:"#85817e",basalt:"#47464c",onyx:"#2b2730",marble:"#dad6cc",sandstone:"#bc9a66",bronze:"#8d6a36",brass:"#b08a3c",copper:"#a5623a",gold:"#d2a53a",silver:"#bfc3c8",ivory:"#e4dabc",soapstone:"#77807a",obsidian:"#25222c",ironwood:"#3c2c24",iron:"#5a5c62",painted:"#c9b890",setgold:"#857871",goldmarble:"#dcd4be",marbleebony:"#d6d2c8",marblegold:"#dcd6c4",varuda:"#8a5c38",blackyellow:"#26242a",porphyry:"#7d3b3f",redgranite:"#96635a"},h2=new Set(["bronze","brass","copper","gold","silver","iron"]);function ih(n,t,e,i="limestone"){let s=wn(t),r=Sn(ul(t)%9999),o=Bu[i]||Bu.limestone,l=at(o,"#000",.2),h=h2.has(i)?2:i==="obsidian"?7:i==="ironwood"?1:0,d=pl(s),p=d==="bust",m=p?0:1,a=p?Math.min(3.6,Math.max(2.4,5-e)):Math.min(2.2,Math.max(.6,e*.11)),c=Math.max(2,Math.min(e*.44,11));n.t=h;let g=["#labourpillar","#feet","#torso","#gisant","#stump","#face"].includes("#"+s.head)&&s.creature;if(!g){let u=p?Math.max(1.6,e*.55):s.creature&&/kauket|maw|slug|salamander|croc|serpent|dragon|wormidol/.test(s.head)?c*1.3:c;if(n.box(l,u*1.12,a*.22,u*1.12),n.box(o,u*.96,a*.56,u*.96,0,a*.2),n.box(l,u*1.06,a*.24,u*1.06,0,a*.76),e>12)for(let _ of[1,-1])for(let y=-2;y<=2;y++)n.box(y%2?qe:at(o,"#000",.35),u*.09,a*.3,.06,y*u*.16,a*.34,_*u*.485)}let x=i==="painted"||s.colour&&i==="painted";x||(n.mono=o,n.monoT=h),n.push(0,g?0:a,0);let f=e-(g?0:a);return s.creature?d2(n,s,f,{c:o,dk:l,finish:h,mt:i,R:r,painted:x}):nr(n,s,f,{c:o,dk:l,finish:h,mt:i,R:r,painted:x,g:d}),n.pop(),n.mono=null,m}var ne=(n,t,e=2)=>{let i=n.mono,s=n.t;n.mono=null,n.t=e,t(),n.mono=i,n.t=s},f2={pschent:1.75,nemes:1.15,disc:1.8,feather:2.1,hat:1.55,crown:1.2,ishat:1.45,horns:1.7,helm:1.2,crest:1.45,anktop:1.7};function nr(n,t,e,i){let s=er(t),{c:r,painted:o,g:l}=i,h=F=>t.tags.has(F),d=h("fat")?1.35:["troll"].includes(t.head)?1.4:t.head==="dwarf"?1.25:["woman"].includes(t.head)?.88:1,p=o?t.head==="woman"?"#d29a70":t.head==="heqeti"||t.head==="troll"?"#6a7c50":"#a9693f":r,m=o?t.colour||{robe:"#e8dfc8",gown:"#d9d2c0",toga:"#ece6d8",armor:"#a8813c",kilt:"#e6dcc0",cloak:"#3f5a44"}[l]||"#8a7a58":at(r,"#fff",.07),a=o?"#9c3b26":at(r,"#000",.14),c=o?h("redhair")?"#9a3a1a":"#241a14":at(r,"#000",.22),g=/^(man|woman|king|knight|dwarf|hood|boarhead)$/.test(t.head)||!t.head,x=Math.max(0,...[...t.tags].map(F=>f2[F]||0)),f=t.has("spear","staff","glaive","trident","was","canopy"),u=s.S+.28+(l==="bust"?0:.97),_=l==="bust"?2.2:s.lie?6:Math.max(u+x*.75,h("raise")?s.S+1.8:0,f?7.2:0,s.seat?4.6:6),y=e/_;if(l==="bust"){n.push(0,0,0,0,y*1.15),n.loft(m,[[0,0,0,.6,.4],[0,.25,0,.74,.42],[0,.6,-.02,.7,.36],[0,.82,-.02,.34,.26],[0,1.1,0,.17,.17]],20),n.push(0,1.05,0,0,1.15),ml(n,t,1,p,c,i),n.pop(),n.pop();return}s.lie?n.push(0,.45*y,-2.8*y,0,y,De/2*.98):n.push(0,0,-(s.seat==="chair"?.35:0)*y,0,y),h("kneel")&&h("offer");let v=s.hip,A=s.S,M=s.lean,T=F=>M*Math.max(0,Math.min(1,(F-v)/1.72));if(s.seat==="chair"){ne(n,()=>{},0);let F=h("throne");if(n.box(i.dk,2.6,v-.3,1.9,0,0,-.25),n.box(r,2.8,.25,2.1,0,v-.45,-.2),n.box(r,2.6,F?3.8:1.3,.4,0,v-.2,-1.1),F){for(let Z of[-1.25,1.25])n.box(r,.34,1,1.9,Z,v-.2,-.15),n.ball(r,.25,.25,.25,Z,v+.9,.75),n.cyl(r,.2,.06,1,Z,v+3.55,-1.1,8);ne(n,()=>{n.ring(qe,.55,.07,0,v+4.1,-1.1,0,0,24)})}}s.seat==="cross"&&n.box(i.dk,3.4,.22,2.6,0,-.05,.2);let E=(F,Z)=>[F*Z[2]*(d>1.2?1.15:1),Z[1],Z[0]],b=l==="robe"||l==="gown"||l==="toga"||l==="cloak",w=/^(troll|heqeti|croc|lizard|demon|horned|varuda|kaliyani)$/.test(t.head);if(l!=="wrap")for(let[F,Z]of[[-1,s.a],[1,s.b]]){let nt=[F*.27*d,v,0],et=E(F,Z.knee),rt=E(F,Z.foot),P=l==="uniform"||l==="armor"&&!1?m:p;if(n.limb(P,nt,et,.28*d,.175*d,12),n.ball(P,.18*d,.18*d,.19*d,...et),n.limb(P,et,rt,.19*d,.11*d,12),n.ball(P,.17*d,.26,.18*d,(et[0]*2+rt[0])/3,(et[1]*2+rt[1])/3,(et[2]*2+rt[2])/3-.06),n.loft(p,[[rt[0],rt[1]-.08,rt[2]-.2,.11*d,.1],[rt[0],rt[1]-.06,rt[2]+.08,.15*d,.12],[rt[0],rt[1]-.1,rt[2]+.38,.17*d,.08],[rt[0],rt[1]-.12,rt[2]+.56,.05,.03]],10,{axis:"z"}),w)for(let k=-1;k<2;k++)n.limb(i.dk,[rt[0]+k*.1,.08,rt[2]+.45],[rt[0]+k*.15,.02,rt[2]+.72],.045,.01);l==="armor"&&n.limb(a,[et[0],et[1]-.15,et[2]+.03],[rt[0],rt[1]+.15,rt[2]+.03],.2*d,.13*d,10)}let S=d,L=[[v-.1,.44*S,.32*S],[v+.35,.42*S,.3*S],[v+.75,.48*S,.34*S],[v+1.2,.6*S,.4*S],[v+1.55,.68*S,.38*S],[A+.03,.6*S,.3*S],[A+.18,.3*S,.24*S],[A+.34,.19,.19]].map(([F,Z,nt])=>[0,F,T(F),Z,nt]),N=l==="kilt"||l==="straps"||l==="nude"||l==="rags"||l==="apron",H=N?p:m;n.loft(H,L,26,{sq:.9});let V=(F,Z)=>T(F)+Z;if(N)if(t.head==="woman"||t.head==="kaliyani")for(let F of[-1,1])n.ball(p,.19,.18,.16,F*.24,A-.58,V(A-.58,.3));else for(let F of[-1,1])n.ball(p,.27*S,.15*S,.05*S,F*.25*S,A-.4,V(A-.4,.3*S));let D=(F,Z)=>{let nt=E(F,Z.knee),et=[F*.27*d,v,0];return[et,nt.map((rt,it)=>et[it]+(rt-et[it])*.82)]},X=!s.seat&&!h("kneel")&&!h("bow")&&!h("crouch"),G=(F,Z,nt)=>n.loft(m,[[0,F,.06,Z*S,Z*.72*S,nt],[0,(F+v)/2,.02,(Z*.5+.3)*S,(Z*.3+.25)*S,nt*.7],[0,v+.2,0,.47*S,.35*S,.01]],28,{n:9,open:1});if(l==="kilt"||l==="rags"||l==="straps"||l==="armor"||l==="apron"){if(X)G(l==="rags"?v-.8:v-1.05,.68,l==="rags"?.14:.07);else for(let[F,Z]of[[-1,s.a],[1,s.b]]){let[nt,et]=D(F,Z);n.limb(m,nt,et,.36*S,.25*S,12)}if(n.loft(a,[[0,v-.05,0,.49*S,.37*S],[0,v+.2,T(v+.2),.48*S,.36*S]],24,{open:1}),l==="kilt"&&(n.box(a,.34*S,1,.08,0,v-1,.5*S,X?-.08:-1.2),ne(n,()=>n.box(qe,.2,.2,.06,0,v-.03,.39*S))),l==="armor"){for(let F=0;F<13;F++){let Z=F*De*2/13;n.box(F%2?m:a,.2*S,.8,.05,Math.sin(Z)*.6*S,v-.75,Math.cos(Z)*.48*S,-.14,Z)}for(let F of[-1,1])n.ball(a,.3*S,.2*S,.31*S,F*.7*S,A+.03,M),n.ball(m,.25*S,.18*S,.12*S,F*.25*S,A-.45,V(A-.45,.34*S));ne(n,()=>n.ring(qe,.15,.04,0,A-.5,V(A-.5,.46*S),0,0,16))}if(l==="straps")for(let F of[-1,1])n.limb(i.dk,[F*.55*S,A,V(A,.2)],[-F*.4*S,v+.15,.36*S],.07,.07);l==="apron"&&n.box(a,.85*S,2.3,.09,0,v-1.4,.5*S)}if(b){let F=l==="gown",Z=F?.52:l==="toga"?.78:.86;if(X)n.loft(m,[[0,.12,.08,Z*S,Z*.8*S,F?.03:.09],[0,1,.04,(F?.42:.66)*S,(F?.34:.52)*S,F?.025:.07],[0,v-.6,.02,(F?.5:.55)*S,(F?.38:.42)*S,.03],[0,v+.25,0,.48*S,.36*S,.005]],32,{n:10,open:1});else for(let[nt,et]of[[-1,s.a],[1,s.b]]){let[rt,it]=D(nt,et),P=E(nt,et.knee),k=E(nt,et.foot);n.limb(m,rt,it,.4*S,.3*S,14),s.seat!=="cross"?(n.limb(m,it,[P[0],P[1],P[2]],.3*S,.28*S,12),P[1]>.8&&n.limb(m,P,[k[0],k[1]+.1,k[2]],.3*S,.27*S,12)):n.limb(m,P,[nt*.2,.3,k[2]],.28*S,.2*S,10)}!X&&s.seat==="chair"&&n.box(m,1.25*S,v-.2,.22,0,.15,1.45),ne(n,()=>n.loft(o?qe:at(r,"#fff",.12),[[0,v+.08,T(v+.08),.51*S,.39*S],[0,v+.26,T(v+.26),.5*S,.38*S]],22,{open:1}),o?2:i.finish),l==="toga"&&(n.limb(a,[.55*S,A+.02,V(A,.22)],[-.4*S,v+.3,.4*S],.14,.2,10),n.limb(a,[.55*S,A+.02,M-.2],[.6*S,v-1.2,-.3],.16,.24,10)),l==="robe"&&(n.box(a,.26,v+.9*X,.05,0,X?.2:v,V(v,.52*S),X?-.08:0),ne(n,()=>n.ring(o?qe:r,.34,.05,0,A-.25,V(A-.25,.2),1.1,0,24),o?2:i.finish))}if(l==="uniform"&&(n.loft(a,[[0,v,0,.49*S,.37*S],[0,v+.22,0,.48*S,.36*S]],20,{open:1}),n.ring(a,.24,.06,0,A+.3,M,De/2,0,20)),l==="wrap"){let F=s.seat?null:1;if(F)n.loft(m,[[0,.2,.1,.3,.36],[0,.5,0,.34,.3],[0,1.5,0,.42,.33],[0,v,0,.5,.37]],24);else for(let[Z,nt]of[[-1,s.a],[1,s.b]]){let[et,rt]=D(Z,nt);n.limb(m,et,rt,.38,.3,14),n.limb(m,E(Z,nt.knee),E(Z,nt.foot),.3,.2,12)}for(let Z=.7;Z<A;Z+=.42)(F||Z>v)&&n.ring(a,Z>v?.5:.24+Z*.09,.03,0,Z,0,De/2+.12*Math.sin(Z*3),0,22)}if(l==="nude"&&h("writhe")&&n.ring(i.dk,.7,.14,0,v,0,1.3,.4,20),(N||l==="gown")&&ne(n,()=>{for(let F=0;F<2;F++)n.ring(o?[qe,"#2a6a86"][F]:at(r,"#000",.15*F),.42+F*.13,.06,0,A+.12-F*.12,V(A,.02),De/2-.5,0,26)},o?2:i.finish),(l==="cloak"||h("cloak"))&&n.loft(o?t.colour||"#3f6a44":a,[[0,.25,-.55,.9,.16,.16],[0,v-.4,-.45,.72,.13,.1],[0,A-.2,-.34,.74,.13,.04],[0,A+.15,-.12,.5,.2,.01]],22,{n:9}),h("patch")||h("cloak")&&l!=="cloak")for(let F=0;F<3;F++)n.box(i.dk,.22,.22,.05,-.3+F*.3,v-.4+F*.5,.5);let $=[];for(let[F,Z]of[[-1,s.A],[1,s.B]]){let nt=[F*.72*S,A-.03,M],et=E(F,Z.elbow),rt=E(F,Z.hand),P=l==="robe"||l==="uniform"||l==="cloak"||l==="wrap"?m:p;n.ball(P,.2*S,.19*S,.2*S,...nt),n.limb(P,nt,et,.2*S,.145*S,12),n.ball(P,.15*S,.15*S,.15*S,...et),n.limb(P,et,rt,.15*S,.085*S,12),l==="robe"&&n.limb(m,et,et.map((k,ot)=>k+(rt[ot]-k)*.8),.17*S,.27*S,14),l==="toga"&&F>0&&n.limb(m,nt,et,.24,.2,10),n.ball(p,.11*S,.14*S,.12*S,...rt);for(let k=0;k<3;k++)n.limb(p,[rt[0]-.07+k*.07,rt[1]-.02,rt[2]+.05],[rt[0]-.07+k*.07,rt[1]-.2,rt[2]+.1],.033,.026);(N||l==="gown")&&ne(n,()=>{let k=et.map((ot,bt)=>ot+(rt[bt]-ot)*.82);n.limb(o?qe:at(r,"#000",.14),k,et.map((ot,bt)=>ot+(rt[bt]-ot)*.94),.12*S,.115*S,10)},o?2:i.finish),$.push(rt)}if(t.head==="kaliyani"||h("fourarm"))for(let F of[-1,1]){let Z=[F*.6,A-.6,M],nt=[F*1.25,A-1.2,.2],et=[F*1.3,A-.7,.9];n.limb(p,Z,nt,.17,.12,10),n.limb(p,nt,et,.12,.08,10),n.ball(p,.12,.13,.12,...et)}(h("wings")||t.head==="demon")&&Hu(n,i.dk,A),u2(n,t,$,{...i,P:s,S:A,skin:p,cl:m,cl2:a,painted:o}),h("headless")?n.rock(r,.2,.09,.2,0,A+.36,M,3):(n.push(0,A+.25,M+(M>.5?.15:0),0,t.head==="man"||!t.head?1.02:1.14,h("brood")||h("bow")||h("kneel")&&!h("offer")?.25:h("sing")?-.2:0),ml(n,t,1,p,c,{...i,cl:m,cl2:a}),n.pop()),n.pop()}function ml(n,t,e,i,s,r){let o=x=>t.tags.has(x),{c:l,painted:h}=r,d=t.head,p=n.mono,m=r.mt==="setgold"||o("ivoryhead");if(m){n.mono=r.mt==="setgold"?qe:Ni;let x=n.monoT;n.monoT=r.mt==="setgold"?2:0,r.monoWas=x}n.push(0,0,0,0,e);let a=m?r.mt==="setgold"?qe:Ni:i,c=t.has("nemes","helm","crown","pschent","hat","cap","turban","veil");if(d==="hood"||d==="knight")if(d==="knight"){n.t=2,n.loft(l,[[0,-.05,0,.3,.32],[0,.2,.02,.37,.39],[0,.6,0,.38,.4],[0,.9,-.02,.3,.32],[0,1.05,-.02,.08,.1]],16),n.box(r.dk,.5,.07,.06,0,.52,.38),n.box(r.dk,.06,.42,.06,0,.12,.39);for(let x of[-1,1])n.limb(l,[x*.3,.75,0],[x*.62,1.15,-.1],.09,.015)}else n.loft(r.cl,[[0,-.25,-.02,.62,.42],[0,.1,-.08,.45,.4],[0,.55,-.1,.43,.45],[0,.95,-.12,.34,.4],[0,1.2,-.2,.08,.1]],18),ne(n,()=>n.ball("#0e0c0c",.25,.33,.1,0,.45,.27),0);else if(d==="boarhead"){n.loft(a,[[0,.2,-.3,.28,.3],[0,.42,0,.38,.38],[0,.34,.32,.27,.27],[0,.26,.62,.17,.16],[0,.26,.74,.17,.16]],16,{axis:"z"});for(let x of[-1,1])n.loft(a,[[x*.24,.65,-.1,.13,.07],[x*.36,1.02,-.1,.02,.02]],8),ne(n,()=>n.limb(Ni,[x*.15,.16,.6],[x*.3,.4,.74],.06,.01),0),n.ball(r.dk,.05,.05,.04,x*.07,.28,.75),n.ball(r.dk,.05,.05,.04,x*.2,.5,.3);for(let x=0;x<6;x++)n.limb(r.dk,[0,.8-x*.03,.1-x*.1],[0,1.02-x*.05,-.02-x*.12],.05,.01)}else if(d==="cat"||d==="catfull"){n.loft(a,[[0,-.1,-.05,.19,.19],[0,.15,0,.24,.24],[0,.45,.02,.36,.3],[0,.7,-.02,.27,.25],[0,.82,-.04,.05,.05]],16),n.ball(a,.17,.12,.16,0,.28,.27);for(let x of[-1,1])n.loft(a,[[x*.2,.68,-.02,.15,.07],[x*.3,1.12,-.02,.01,.01]],8),ne(n,()=>n.ball("#d8a83a",.075,.055,.03,x*.13,.47,.28),7),n.ball(r.dk,.022,.05,.02,x*.13,.47,.31);ne(n,()=>n.ring(qe,.06,.014,.36,.36,-.02,0,De/2),2)}else if(d==="cobra")ae(n,"snake",0,1,a,"#1a1410",s);else if(d==="heqeti")ae(n,"frog",0,1.05,a,r.dk,s);else if(d==="varuda"){ae(n,"falcon",0,1.05,a,r.dk,s);for(let x=0;x<5;x++)n.limb(r.dk,[0,.66,-.05-x*.06],[0,1.05-x*.07,-.25-x*.13],.06,.01)}else if(d==="demon")ae(n,"horned",0,1,a,r.dk,s);else if(d==="kaliyani")n.loft(a,[[0,-.2,0,.18,.18],[0,.15,.03,.2,.2],[0,.45,.08,.46,.26],[0,.7,.06,.52,.24],[0,.92,0,.3,.18],[0,1,-.02,.04,.04]],18),ne(n,()=>{for(let x of[-.34,-.15,.15,.34])n.ball("#e0a030",.075,.055,.04,x,.66-Math.abs(x)*.1,.28-Math.abs(x)*.12)},7),n.box(r.dk,.04,.2,.04,0,.3,.27);else if(d==="snakehead")ae(n,"snake",0,1,a);else if(d==="lizard")ae(n,"lizard",0,1,a);else{let x=d==="man"||d==="dwarf"||!d?o("helm")?"soldier":o("hat")&&!h?"priest":o("crown")?"king":o("bald")||c?"bald":"man":d==="woman"?c?"bald":"woman":d==="king"?"king":d;if(ae(n,x,0,1,a,h?"#2a2320":at(l,"#000",.25),s),o("beard")||d==="dwarf"){let f=d==="dwarf";n.loft(s,[[0,f?-.85:-.34,.28,.05,.04],[0,-.1,.24,.2,.12],[0,.16,.15,.28,.2],[0,.3,.06,.3,.24]],14,{fold:.07,n:9})}if(o("moustache"))for(let f of[-1,1])n.limb(s,[f*.02,.28,.38],[f*.3,.12,.28],.07,.015);o("patch")&&n.ball(r.dk,.09,.07,.04,.12,.5,.33),(o("hair")||o("redhair")&&d!=="woman")&&n.loft(s,[[0,-.3,-.22,.3,.1],[0,.2,-.22,.4,.2],[0,.6,-.14,.38,.3]],14,{fold:.08,n:10})}let g=x=>h||m?ne(n,()=>x(qe),2):x(at(l,"#fff",.05));if(o("hat")&&(d!=="man"&&d!==""||h)&&(n.cyl(h?"#e8e0cc":at(l,"#fff",.05),.34,.31,.72,0,.72,-.05,20),g(x=>n.ring(x,.34,.04,0,.76,-.05,De/2,0,22))),o("pschent")&&(g(()=>{}),n.cyl(h?"#a03426":l,.34,.39,.42,0,.72,-.04,18),n.box(h?"#a03426":l,.34,.8,.12,0,.9,-.36,-.18),n.loft(h?"#ece4d2":at(l,"#fff",.1),[[0,1.05,-.06,.27,.27],[0,1.35,-.08,.26,.26],[0,1.75,-.14,.13,.13],[0,1.95,-.17,.12,.12],[0,2.02,-.18,.02,.02]],16),g(x=>n.limb(x,[0,.8,.34],[0,1.12,.44],.05,.035))),o("nemes")){let x=h?"#d6b23c":at(l,"#fff",.05);n.loft(x,[[0,.55,-.02,.37,.4],[0,.82,-.05,.34,.36],[0,.98,-.06,.14,.16]],18);for(let f of[-1,1])n.loft(x,[[f*.33,.68,-.05,.08,.26],[f*.47,.2,-.08,.1,.24],[f*.42,-.28,.08,.13,.08]],12,{fold:.08,n:6});n.loft(x,[[0,.5,-.34,.3,.1],[0,-.2,-.36,.18,.08]],10),g(f=>n.limb(f,[0,.72,.36],[0,1,.46],.05,.03))}if(o("disc")){let x=d==="ibis"?1.3:1.4;g(f=>{if(n.push(0,x,-.05),n.ball(f,.42,.42,.07),d==="ibis"){let u=[];for(let _=0;_<=10;_++){let y=De*(1.15+.7*_/10);u.push([Math.cos(y)*.6,Math.sin(y)*.42-.02])}for(let _=0;_<10;_++)n.limb(f,[...u[_],0],[...u[_+1],0],.075-Math.abs(_-5)*.011,.075-Math.abs(_-4)*.011)}n.pop()})}if(o("feather")&&g(x=>{n.loft(x,[[0,.9,-.08,.06,.03],[0,1.4,-.1,.2,.04],[0,2.1,-.14,.26,.045],[0,2.45,-.24,.14,.03],[0,2.52,-.32,.02,.02]],12),n.limb(x,[0,.9,-.04],[0,2.3,-.12],.03,.015)}),o("horns")&&g(x=>{for(let f of[-1,1])n.limb(x,[f*.2,.85,-.04],[f*.55,1.35,-.06],.09,.06),n.limb(x,[f*.55,1.35,-.06],[f*.42,1.95,-.08],.06,.015);n.ball(x,.32,.32,.07,0,1.4,-.07)}),o("crown")&&g(x=>{n.cyl(x,.37,.41,.2,0,.74,-.03,18);for(let f=0;f<8;f++)n.cyl(x,.065,.005,.34,Math.cos(f*.785)*.38,.92,Math.sin(f*.785)*.38-.03,6)}),o("crest")){let x=h?"#9c3026":at(l,"#000",.1);for(let f=0;f<9;f++)n.limb(x,[0,1-Math.abs(f-3)*.035,.28-f*.1],[0,1.4-Math.abs(f-3.5)*.05,.3-f*.12],.06,.04)}if(o("laurel")&&g(x=>{for(let f=0;f<18;f++){let u=f/18*De*2;Math.sin(u)>.85||n.limb(x,[Math.cos(u)*.36,.76,Math.sin(u)*.37-.03],[Math.cos(u+.3)*.4,.9+.05*(f%2),Math.sin(u+.3)*.4-.03],.045,.01)}}),o("cap")&&n.loft(h?"#3f6a3a":r.cl2||l,[[0,.66,-.02,.38,.4],[0,.9,-.04,.32,.34],[0,1.18,-.14,.08,.1]],16),o("turban")&&(n.loft(r.cl,[[0,.68,-.02,.38,.4],[0,.82,-.04,.48,.48],[0,1.02,-.05,.38,.4],[0,1.12,-.05,.08,.08]],20,{fold:.06,n:7}),g(x=>n.ball(x,.08,.1,.05,0,.86,.42))),o("veil")&&n.loft(at(l,"#fff",.1),[[0,-.4,-.2,.55,.2],[0,.3,-.18,.45,.3],[0,.8,-.06,.4,.42],[0,1.02,-.05,.06,.06]],18,{fold:.04,n:11}),o("anktop")&&g(x=>zu(n,x,0,1.25,-.05,.75)),o("ibishat")&&(n.cyl(r.cl2||l,.3,.34,.26,0,.76,-.05,16),ae(n,"ibis",1,.48,l)),o("scorpion")){let x=h?"#5a3018":r.dk;ne(n,()=>{n.ball(x,.2,.09,.26,0,1,-.02);for(let f of[-1,1]){n.limb(x,[f*.1,1,.18],[f*.32,1.02,.4],.05,.05),n.ball(x,.09,.05,.11,f*.32,1.02,.42);for(let u=0;u<3;u++)n.limb(x,[f*.15,1,.06-u*.1],[f*.42,.86,.1-u*.14],.025,.012)}n.limb(x,[0,1.02,-.24],[0,1.3,-.42],.07,.05),n.limb(x,[0,1.3,-.42],[0,1.45,-.2],.05,.012)},0)}n.pop(),n.mono=p,m&&(n.monoT=r.monoWas,r.mt==="setgold"&&ne(n,()=>{for(let x of[-1,1])n.ball("#c01828",.075,.06,.05,x*.17*e,.46*e,.27*e)},7))}function zu(n,t,e,i,s,r){n.limb(t,[e,i-.7*r,s],[e,i+.06*r,s],.07*r,.07*r),n.limb(t,[e-.3*r,i,s],[e+.3*r,i,s],.07*r,.07*r),n.push(e,i+.34*r,s,0,1,0,0),n.ring(t,.21*r,.065*r,0,0,0,0,0,18),n.pop()}function Hu(n,t,e,i=1){for(let s of[-1,1]){let r=[s*.3,e-.2,-.35],o=[s*1.6*i,e+1.3,-.7];n.limb(t,r,o,.15,.1);for(let l=0;l<7;l++){let h=l/6,d=[r[0]+(o[0]-r[0])*(1-h*.75),r[1]+(o[1]-r[1])*(1-h*.75),-.55],p=[s*(3.4-h*2.6)*i,e+.9-h*2.9,-.95];n.limb(t,d,p,.16,.03),n.limb(t,[d[0],d[1]-.2,d[2]-.03],[p[0]*.82,p[1]-.35,p[2]],.15,.03)}}}function u2(n,t,e,i){let s=f=>t.tags.has(f),[r,o]=e,{painted:l,c:h}=i,d=l?"#6a4a2a":at(h,"#000",.08),p=l?"#c9a040":at(h,"#fff",.1),m=f=>l?ne(n,f,2):f(),a=(f,u,_=.065)=>m(()=>n.cyl(p,_,_*.85,u-.05,f[0],.05,f[2]+.05,10)),c=f=>[...t.tags].filter(u=>u===f).length;if(s("spear")||s("glaive")||s("trident")){let f=s("throne")||s("sit")?5:6.6;a(r,f),m(()=>{if(s("trident"))for(let u of[-.2,0,.2])n.limb(p,[r[0],f-.1,r[2]+.05],[r[0]+u,f+.1,r[2]+.05],.045,.045),n.limb(p,[r[0]+u,f+.1,r[2]+.05],[r[0]+u,f+.6,r[2]+.05],.045,.01);else n.loft(p,[[r[0],f,r[2]+.05,.07,.06],[r[0],f+.25,r[2]+.05,s("glaive")?.28:.17,.035],[r[0],f+.85,r[2]+.05,.004,.004]],8)})}if(s("staff")&&(a(r,6.4),m(()=>n.ring(p,.2,.05,r[0],6.65,r[2]+.05,0,0,18))),s("was")&&(a(r,6),m(()=>{n.limb(p,[r[0],6,r[2]+.05],[r[0]+.28,6.3,r[2]+.25],.07,.07),n.limb(p,[r[0]+.28,6.3,r[2]+.25],[r[0]+.46,6.12,r[2]+.34],.08,.03);for(let f of[-.07,.07])n.limb(p,[r[0]+f*.5,.5,r[2]+.05],[r[0]+f*2.4,.02,r[2]+.05],.035,.025)})),s("ankh")){let f=t.has("spear","staff","was")||s("raise")?o:t.has("book","scroll")?r:o;m(()=>zu(n,p,f[0],f[1]-.05,f[2]+.12,.95))}if(s("book")){let f=s("write")||i.P.seat,u=f?[0,(o[1]+r[1])/2-.12,(o[2]+r[2])/2+.15]:[o[0]-.2,o[1],o[2]+.2],_=i.mt==="onyx"?Ni:l?"#7a3b2e":p,y=l||i.mt==="onyx"?Ni:at(h,"#fff",.18);ne(n,()=>{},0);let v=()=>{if(n.push(...u,0,1,f?.25:1.35),f){n.box(_,1.25,.08,.85);for(let A of[-1,1])n.box(y,.57,.09,.76,A*.3,.08,0,0,0,A*.07)}else n.box(_,.7,.2,.9),n.box(y,.66,.13,.86,.04,.035,0);n.pop()};i.mt==="onyx"?ne(n,v,0):v()}if(s("write")){let f=()=>{n.limb(Ni,[r[0],r[1]-.15,r[2]+.2],[r[0]-.25,r[1]+.55,r[2]-.05],.035,.025),n.loft(Ni,[[r[0]-.2,r[1]+.4,r[2]-.02,.02,.02],[r[0]-.32,r[1]+.75,r[2]-.08,.12,.02],[r[0]-.38,r[1]+1.05,r[2]-.14,.01,.01]],8)};i.mt==="onyx"?ne(n,f,0):f()}if(s("scroll")){let f=t.has("staff","spear")?o:r;n.limb(l?Ni:at(h,"#fff",.18),[f[0]-.4,f[1]+.05,f[2]+.15],[f[0]+.4,f[1]+.1,f[2]+.15],.13,.13,12);for(let u of[-.46,.46])n.ball(d,.09,.11,.11,f[0]+u,f[1]+.07,f[2]+.15)}if(s("flail")){let f=s("wrap")?o:r;m(()=>{n.limb(p,f,[f[0],f[1]+.8,f[2]+.1],.045,.045);for(let u of[-.12,0,.12])n.limb(p,[f[0],f[1]+.8,f[2]+.1],[f[0]+.35+u,f[1]+.25+u,f[2]+.1],.045,.02);s("wrap")&&(n.limb(p,r,[r[0],r[1]+.7,r[2]+.1],.05,.05),n.limb(p,[r[0],r[1]+.7,r[2]+.1],[r[0]-.3,r[1]+.85,r[2]+.1],.05,.05))})}if(s("whip")){let f=[r[0],r[1],r[2]+.1];m(()=>{n.limb(p,[f[0],f[1]-.2,f[2]],f,.06,.06);for(let u=1;u<=10;u++){let _=[r[0]+Math.sin(u*.7)*.5,r[1]+.1-u*.2+Math.sin(u)*.15,r[2]+.2+u*.08];n.limb(p,f,_,.05-u*.003,.047-u*.003),f=_}})}let g=f=>m(()=>{n.push(f[0],f[1],f[2]+.08,0,1,.25),n.loft(p,[[0,.18,0,.1,.025],[0,1.7,0,.085,.022],[0,2.1,0,.004,.004]],8,{sq:1.4}),n.box(p,.55,.09,.13,0,.12,0),n.ball(p,.08,.08,.08,0,-.22,0),n.pop()});if(s("sword")&&g(r),s("dagger")&&m(()=>{n.loft(p,[[r[0],r[1]+.1,r[2]+.1,.09,.025],[r[0],r[1]+.75,r[2]+.2,.004,.004]],8),n.box(p,.32,.07,.1,r[0],r[1]+.06,r[2]+.1)}),s("hammer")){let f=c("hammer")>0&&s("mace"),u=_=>m(()=>{n.limb(d,[_[0],_[1]-.5,_[2]],[_[0],_[1]+1.1,_[2]+.2],.07,.07),n.box(p,.42,.45,.85,_[0],_[1]+.95,_[2]+.2)});u(r),(t.tags.has("twin")||f)&&u(o)}if(s("axe")&&m(()=>{n.limb(d,[r[0],r[1]-1.2,r[2]],[r[0],r[1]+1.5,r[2]+.2],.065,.065),n.push(r[0],r[1]+1.3,r[2]+.18),n.loft(p,[[0,0,-.1,.09,.14],[0,0,.3,.06,.28],[0,0,.6,.012,.5]],12,{axis:"z"}),n.pop()}),s("pick")&&m(()=>{n.limb(d,[r[0],r[1]-.8,r[2]],[r[0],r[1]+1.1,r[2]+.2],.06,.06),n.limb(p,[r[0],r[1]+1.1,r[2]+.2],[r[0],r[1]+.85,r[2]+.9],.09,.02),n.limb(p,[r[0],r[1]+1.1,r[2]+.2],[r[0],r[1]+.9,r[2]-.5],.09,.02)}),s("club")&&n.loft(d,[[r[0],r[1]-.3,r[2],.08,.08],[r[0],r[1]+1.1,r[2]+.2,.18,.18],[r[0],r[1]+1.8,r[2]+.35,.27,.26],[r[0],r[1]+2.05,r[2]+.4,.04,.04]],12,{rough:.1}),s("wand")&&m(()=>{n.limb(p,[r[0],r[1],r[2]-.2],[r[0],r[1]+.1,r[2]+1.1],.05,.035),n.ball(p,.09,.09,.09,r[0],r[1]+.11,r[2]+1.16)}),s("shield")){n.push(o[0]+.25,o[1]-.25,o[2]+.2,.35,.85);let f=l?"#7a4b2a":h;n.loft(f,[[0,0,-.05,1,1.25],[0,0,.04,1.02,1.28],[0,0,.12,.8,1],[0,0,.2,.35,.45],[0,0,.22,.05,.05]],28,{axis:"z"}),m(()=>{n.ball(p,.24,.24,.16,0,0,.2);for(let u=0;u<10;u++)n.ball(p,.05,.05,.04,Math.cos(u*.628)*.78,Math.sin(u*.628)*.98,.11)}),n.pop()}let x=[(o[0]+r[0])/2,(o[1]+r[1])/2,(o[2]+r[2])/2];if(s("bowl")&&n.loft(p,[[x[0],x[1]+.02,x[2]+.1,.14,.14],[x[0],x[1]+.24,x[2]+.1,.44,.44],[x[0],x[1]+.3,x[2]+.1,.46,.46]],18),s("jewels")&&ne(n,()=>{for(let f=0;f<7;f++)n.ball(["#c01828","#2a60c0","#1e9050",qe][f%4],.09,.09,.09,x[0]-.25+f%4*.17,x[1]+.2+(f>3)*.12,x[2]+.1)},7),s("orb")&&ne(n,()=>n.ball(l?"#e88030":"#b8d8e8",.26,.26,.26,x[0],x[1]+.28,x[2]+.12),7),s("scales")&&m(()=>{n.limb(p,[o[0],o[1]+.1,o[2]],[r[0],r[1]+.1,r[2]],.045,.045);for(let f of[o,r]){for(let u of[-.2,.2])n.limb(p,[f[0],f[1],f[2]],[f[0]+u,f[1]-.8,f[2]],.016,.016);n.cyl(p,.28,.34,.08,f[0],f[1]-.88,f[2],14)}}),s("compass")&&m(()=>{for(let f of[-.3,.3])n.limb(p,[r[0],r[1]+.5,r[2]+.1],[r[0]+f,r[1]-.45,r[2]+.35],.05,.015);n.ball(p,.09,.09,.09,r[0],r[1]+.52,r[2]+.1)}),s("lyre")&&m(()=>{let[f,u,_]=[o[0]-.2,o[1]+.2,o[2]+.15];for(let y of[-1,1])n.limb(p,[f+y*.2,u-.4,_],[f+y*.5,u+.2,_],.07,.06),n.limb(p,[f+y*.5,u+.2,_],[f+y*.35,u+.8,_],.06,.04);n.box(p,1.05,.1,.1,f,u+.66,_),n.box(p,.6,.3,.2,f,u-.55,_);for(let y=-2;y<=2;y++)n.limb(p,[f+y*.12,u-.3,_],[f+y*.12,u+.68,_],.012,.012)}),s("lantern")&&(m(()=>{n.ring(p,.1,.025,r[0],r[1]-.1,r[2]+.2,0),n.cyl(p,.2,.26,.14,r[0],r[1]-.35,r[2]+.2,8),n.cyl(p,.24,.24,.08,r[0],r[1]-.95,r[2]+.2,8)}),ne(n,()=>n.cyl("#ffd070",.18,.18,.52,r[0],r[1]-.87,r[2]+.2,8),6)),s("torch")&&(n.limb(d,r,[r[0],r[1]+.8,r[2]+.2],.07,.09),ne(n,()=>n.loft("#ffa030",[[r[0],r[1]+.8,r[2]+.2,.14,.14],[r[0],r[1]+1.05,r[2]+.2,.2,.2],[r[0],r[1]+1.5,r[2]+.24,.01,.01]],10),6)),s("rose")&&ne(n,()=>{n.limb("#4a7a30",r,[r[0],r[1]+.7,r[2]+.2],.025,.02);for(let f=0;f<6;f++)n.ball("#a0182c",.11,.09,.11,r[0]+Math.cos(f)*.09,r[1]+.76+f%2*.05,r[2]+.2+Math.sin(f)*.09)},3),s("sack")&&n.rock(l?"#8a6a40":i.cl2,.5,.62,.42,.55,i.S-.1,-.55,4,.08),s("mace")&&m(()=>{n.limb(d,[o[0],o[1]-.4,o[2]],[o[0],o[1]+.9,o[2]+.1],.06,.06),n.ball(p,.24,.26,.24,o[0],o[1]+1.05,o[2]+.1)}),s("disc")&&s("held")&&m(()=>n.ball(p,.5,.5,.06,x[0],x[1]+.3,x[2]+.2)),s("canopy")){for(let f of[-2.4,2.4])for(let u of[-1.7,1.7])n.cyl(p,.14,.12,7.2,f,-.05,u,12);n.box(i.cl2,5.4,.22,3.9,0,7.15,0),n.loft(i.cl,[[0,7.35,0,2.6,1.9],[0,8.1,0,.2,.15]],4,{sq:.4})}}function d2(n,t,e,i){let s=f=>t.tags.has(f),{c:r,dk:o,R:l,painted:h}=i,d=t.head,p=(f,u,_,y,v,A)=>n.ball(r,f,u,_,y,v,A),m=(f,u,_,y,v=10)=>n.limb(r,f,u,_,y,v),a=(f,u,_,y,v)=>ne(n,()=>n.ball(f,u,u,u*.7,_,y,v),7),c=(f,u)=>{n.push(0,0,0,0,e/f),u(),n.pop()},g=(f,u,_,y,v,A)=>ne(n,()=>{for(let M=0;M<v;M++)n.cyl(x,A?y*.22:0,A?0:y*.22,y,(M/(v-1)-.5)*_,f,u-Math.abs(M/(v-1)-.5)*_*.3,6)},0),x=i.mt==="bronze"||i.mt==="gold"?"#c8ccd4":at(r,"#fff",.35);if(d==="baboon")c(s("smash")||s("raise")?7.2:4.9,()=>{if(s("smash")||s("raise")||s("angry")&&!1){for(let f of[-1,1])m([f*.55,2.3,-.3],[f*1,1.4,.5],.55,.34),m([f*1,1.4,.5],[f*.8,.2,-.2],.3,.18),p(.3,.17,.5,f*.82,.15,.1),m([f*.9,4,.1],[f*1.55,5.1,.35],.42,.27),m([f*1.55,5.1,.35],[f*.85,6.35,.6],.26,.18),p(.34,.34,.34,f*.82,6.5,.65);n.loft(r,[[0,1.8,-.45,.6,.55],[0,2.7,-.15,.66,.6],[0,3.6,.05,1.05,.78],[0,4.3,.05,.95,.66],[0,4.6,.1,.4,.4]],22),ae(n,"baboon",4.35,1.75,r,o,r),m([0,2,-.8],[.2,1,-1.5],.2,.12),m([.2,1,-1.5],[.9,.5,-1.6],.12,.08)}else{n.loft(r,[[0,.1,-.25,.9,1.05],[0,.9,-.3,1.02,1.05],[0,1.8,-.1,.86,.86],[0,2.7,.1,.82,.76],[0,3.1,.15,.45,.45]],24);for(let f of[-1,1])n.loft(r,[[f*.85,.6,-.7,.3,.5],[f*.95,.72,0,.42,.64],[f*.85,.78,.75,.34,.4],[f*.82,.6,1.05,.15,.18]],16,{axis:"z"}),m([f*.82,.65,.85],[f*.82,.2,.95],.27,.2),p(.24,.15,.42,f*.82,.15,1.2),m([f*.66,2.65,.3],[f*.85,1.7,.7],.3,.22),m([f*.85,1.7,.7],[f*.75,1.05,1.15],.22,.17),p(.2,.16,.28,f*.75,1.02,1.2);ae(n,"baboon",2.95,1.7,r,o,r),s("angry")&&g(3.35,1.45,.4,.3,4),m([.3,.3,-1.1],[1.3,.15,.2],.18,.1)}});else if(d==="pukel"||d==="worn"&&!1)c(5,()=>{n.loft(r,[[0,0,0,1.3,1.05],[0,.9,.1,1.55,1.3],[0,1.8,.15,1.45,1.25],[0,2.7,0,1.15,.9],[0,3.1,0,.7,.6]],14,{rough:.05});for(let f of[-1,1])m([f*1.15,2.7,.1],[f*1.55,1.5,.5],.42,.34),m([f*1.55,1.5,.5],[f*.55,1,1.35],.34,.26),p(.34,.26,.34,f*.48,1,1.4),m([f*1,.7,.3],[f*1.25,.5,1.3],.5,.34),p(.4,.22,.55,f*1.2,.2,1.4);n.loft(r,[[0,2.9,.15,.72,.7],[0,3.5,.3,.95,.8],[0,4.2,.2,.85,.75],[0,4.8,.1,.5,.5],[0,5,.05,.1,.1]],14,{rough:.05}),n.box(r,1.7,.32,.5,0,4.05,.85),n.box(o,1.15,.14,.14,0,3.35,1.02),p(.3,.4,.3,0,3.75,1.05);for(let f of[-.4,.4])a(o,.14,f,3.95,.98)});else if(d==="ibis")c(s("wings")?4.6:4.4,()=>{let f=s("sit")||s("fall"),u=f?.9:2.2;n.loft(r,[[0,u,-1.3,.08,.08],[0,u+.05,-.9,.42,.36],[0,u,0,.66,.62],[0,u+.2,.6,.5,.5],[0,u+.4,.85,.2,.2]],18,{axis:"z"});for(let _ of[-1,1]){if(f)p(.2,.25,.7,_*.45,.3,.1);else{m([_*.25,u-.3,.05],[_*.28,1,-.2],.13,.09),m([_*.28,1,-.2],[_*.28,.08,.1],.09,.08);for(let y=-1;y<2;y++)m([_*.28,.08,.1],[_*.28+y*.2,.04,.6],.055,.03)}s("wings")||n.loft(r,[[_*.58,u,-1.5,.03,.05],[_*.66,u+.1,-.4,.12,.45],[_*.55,u+.2,.5,.08,.3]],12,{axis:"z"})}m([0,u+.3,.7],[0,u+1.2,1.05],.26,.15),m([0,u+1.2,1.05],[0,u+1.85,.85],.15,.17),p(.26,.25,.3,0,u+1.95,.9),m([0,u+1.95,1.1],[0,u+1.75,1.75],.11,.07),m([0,u+1.75,1.75],[0,u+1.2,2.05],.07,.02);for(let _ of[-.2,.2])a(qe,.06,_,u+2.02,1.05);s("wings")&&Hu(n,r,u+.3,.9)});else if(d==="croc"||d==="crochead")c(3,()=>{n.t=i.finish;let f=s("bite");n.loft(r,[[0,.7,-3.2,.06,.08],[.5,.55,-2.4,.25,.22],[0,.75,-1.3,.66,.5],[0,.85,0,.85,.62],[0,.95,.9,.66,.52],[0,1.2,1.5,.5,.42]],18,{axis:"z"});for(let u of[-1,1])for(let _ of[-1,.8])m([u*.6,.7,_],[u*1.25,.45,_+.2],.26,.18),m([u*1.25,.45,_+.2],[u*1.2,.08,_+.6],.18,.13);n.loft(r,[[0,1.3,1.4,.55,.3],[0,f?1.8:1.3,2.4,.36,.18],[0,f?2.35:1.2,3.3,.24,.13],[0,f?2.45:1.18,3.5,.1,.08]],14,{axis:"z"}),n.loft(r,[[0,.85,1.4,.5,.22],[0,f?.65:.95,2.4,.32,.13],[0,f?.55:.95,3.35,.18,.08]],12,{axis:"z"}),f&&ne(n,()=>{for(let u of[-1,1])for(let _=0;_<7;_++){let y=_/6;n.cyl(x,.005,.06,.24,u*(.4-y*.22),1.5+y*.66,1.8+y*1.55,5),n.cyl(x,.06,.005,.24,u*(.34-y*.18),.82-y*.2,1.8+y*1.5,5)}},0);for(let u of[-.32,.32])p(.2,.2,.22,u,1.66,1.6),a("#d8b030",.11,u,1.72,1.78);for(let u=0;u<12;u++)n.cyl(r,.12,.01,.28,0,1.36-Math.max(0,u-7)*.08,1-u*.28,6)});else if(d==="serpent"||d==="snake"||d==="ouroboros")c(5,()=>{let f=[];if(d==="ouroboros"){for(let u=0;u<=40;u++){let _=-De/2+u/40*De*1.93;f.push([Math.cos(_)*2.1,2.5+Math.sin(_)*2.1,0,.14+Math.min(.34,u/40)])}for(let u=0;u<40;u++)m(f[u].slice(0,3),f[u+1].slice(0,3),f[u][3],f[u+1][3]);n.push(.35,.15,0,De/2),ae(n,"snake",0,1.2,r),n.pop();return}for(let u=0;u<=56;u++){let _=u/56,y=_*18,v=1.6-_*.8;f.push([Math.cos(y)*v,.35+_*1.9,Math.sin(y)*v,.1+Math.min(.34,_*2)])}f.push([.1,2.9,.25,.42],[0,3.7,.15,.4],[0,4.3,0,.36]);for(let u=0;u<f.length-1;u++)m(f[u].slice(0,3),f[u+1].slice(0,3),f[u][3],f[u+1][3],9);ae(n,"snake",4.5,1.2,r)});else if(d==="cobra")c(5,()=>{for(let f=0;f<26;f++){let u=f*.5,_=1.3;m([Math.cos(u)*_,.3+f*.03,Math.sin(u)*_],[Math.cos(u+.5)*_,.33+f*.03,Math.sin(u+.5)*_],.34,.34,8)}n.loft(r,[[0,1,.2,.42,.36],[0,2,.4,.46,.3],[0,2.9,.3,1.15,.24],[0,3.6,.2,.85,.22],[0,4.2,.3,.36,.3]],20),ae(n,"snake",4.05,1.3,r);for(let f=0;f<9;f++)n.box(o,.9-f*.04,.08,.06,0,1.5+f*.22,.7-Math.abs(f-4)*.02)});else if(d==="slug")c(4,()=>{let f=i.mt==="blackyellow";n.loft(r,[[0,.5,-4.6,.15,.15],[0,.9,-3.2,.8,.75],[0,1.4,-1.2,1.45,1.25],[0,1.5,.8,1.55,1.3],[0,1.9,2.3,1.15,1.2],[0,2.4,3.2,.8,.85]],24,{axis:"z",rough:.04});for(let u of[-1,1])m([u*1.3,1.5,-.9],[u*2.1,1.1,-.3],.6,.4),m([u*2.1,1.1,-.3],[u*1.9,.2,.5],.4,.38),p(.5,.2,.6,u*1.9,.15,.7),m([u*.5,3,3],[u*1,3.8,3.4],.2,.09),a("#d8c030",.2,u*1.02,3.85,3.45),m([u*.9,1.6,2.4],[u*1.3,.9,3.3],.3,.2);n.box(o,1.3,.16,.2,0,2.1,3.9),f&&ne(n,()=>{for(let u=0;u<34;u++){let _=-3+l()*5.5,y=l()*2.6-1.3,v=_<-1.5?.9:1.45;n.ball("#d8b820",.14+l()*.22,.06,.14+l()*.22,Math.sin(y)*v,1.35+Math.cos(y)*v*.9,_,1,0,0,-y)}},0)});else if(d==="salamander"||d==="lizard"||d==="heqeti"&&!s("spear")&&!s("raise")&&!s("headless")&&i.H)c(3.4,()=>{n.loft(r,[[0,.25,-2.6,.05,.05],[.4,.4,-1.8,.2,.2],[0,.8,-.8,.55,.48],[0,1.1,.3,.7,.6],[0,1.7,1,.5,.48]],18,{axis:"z"});for(let f of[-1,1])m([f*.5,1,-.6],[f*1.3,1.2,-.1],.34,.24),m([f*1.3,1.2,-.1],[f*1.25,.15,.1],.22,.16),m([f*.5,1.2,.7],[f*.95,.7,1.2],.2,.15),m([f*.95,.7,1.2],[f*.8,.08,1.5],.15,.1);ae(n,"frog",2,1.35,r,o)});else if(d==="heqeti")nr(n,{...t,creature:!1,head:"heqeti",tags:new Set([...t.tags,"nude"])},e,{...i,g:"nude"});else if(d==="kaliyani")c(8.4,()=>{let f=[[0,.2,-2.2],[0,.5,-1.1],[0,1.4,-.2],[0,2.8,.1],[0,4.2,-.1],[0,5.4,.1],[0,6.6,.25]],u=[.12,.35,.55,.6,.55,.5,.3];for(let _=0;_<6;_++)m(f[_],f[_+1],u[_],u[_+1],14);for(let[_,y,v]of[[1.4,-.2,1.4],[4.4,-.05,1],[5.5,.1,1.1]])for(let A of[-1,1]){let M=_<2,T=[A*v,M?1.5:_-.4,y+.3];m([A*.4,_,y],T,.24,.16),m(T,M?[A*1.1,.1,y+.5]:[A*(v+.2),_+.25,y+1.2],.16,.1),p(.16,.12,.24,M?A*1.1:A*(v+.2),M?.1:_+.25,y+(M?.7:1.3))}ml(n.push(0,6.5,.3,0,1.5),{head:"kaliyani",tags:new Set,has:()=>!1},1,r,o,i),n.pop(),ne(n,()=>{for(let _ of[-.5,-.22,.22,.5])n.ball("#e8a020",.1,.08,.05,_,7.45-Math.abs(_)*.15,.75-Math.abs(_)*.2)},7)});else if(d==="varuda")c(7.6,()=>{let f=(v,A)=>h?v:r;h&&(n.mono=null);let u=h?"#7a4a28":r,_=h?"#2f5f9a":r,y=h?"#d8b030":o;for(let v of[-1,1]){n.limb(u,[v*.6,2.6,-.2],[v*1.5,2.3,1],.55,.34,12),n.limb(u,[v*1.5,2.3,1],[v*1.05,.9,.1],.32,.2,10),n.limb(u,[v*1.05,.9,.1],[v*1.1,.15,.5],.2,.16,8);for(let A=-1;A<2;A++)n.limb(h?"#c8ccd4":o,[v*1.1,.15,.5],[v*1.1+A*.35,.05,1.25],.11,.02);n.limb(u,[v*.9,4.5,0],[v*1.5,3.3,.6],.3,.2,10),n.limb(u,[v*1.5,3.3,.6],[v*1.2,2.5,1.45],.2,.12,10);for(let A=-1;A<2;A++)n.limb(h?"#c8ccd4":o,[v*1.2,2.5,1.45],[v*1.2+A*.22,2.2,1.9],.07,.01);for(let A=0;A<13;A++){let M=A/12,T=[v*.35,4.3-M*.8,-.55],E=[v*(.5+Math.sin(M*2.7)*4),8-M*6.2,-1.2];n.limb(y,T,E,.26,.04,8)}}n.loft(u,[[0,2.3,-.2,.6,.5],[0,3.3,0,.7,.62],[0,4.3,.05,1.05,.72],[0,4.85,.05,.7,.5],[0,5.2,.15,.25,.25]],20),ae(n,"falcon",5,1.6,_,o,_);for(let v=0;v<5;v++)n.limb(_,[0,6,-.05-v*.1],[0,6.75-v*.13,-.4-v*.25],.1,.015)});else if(d==="nataraja")c(9,()=>{n.push(0,0,0),nr(n,wn("horned.nude.dance.raise.wings_no"),7.2*1,{...i,g:"nude"}),n.pop();for(let f of[-1,1])m([f*.7,5.2,0],[f*1.9,4.6,.3],.2,.14),m([f*1.9,4.6,.3],[f*2.6,5.5,.6],.14,.09),p(.16,.2,.16,f*2.65,5.65,.65);ne(n,()=>{n.ring(i.mt==="bronze"?"#b07a30":at(r,"#fff",.1),4.2,.16,0,4.4,-.6,0,0,60);for(let f=0;f<34;f++){let u=f/34*De*2;n.limb("#d8a040",[Math.cos(u)*4.2,4.4+Math.sin(u)*4.2,-.6],[Math.cos(u+.12)*4.85,4.4+Math.sin(u+.12)*4.85,-.6],.17,.01)}},2)});else if(d==="fourarm"||d==="sixarm")c(7.6,()=>{let f=d==="sixarm";nr(n,wn(f?"demon.nude.dance.raise":"troll.kilt"),7.4,{...i,g:f?"nude":"kilt"});for(let u of[-1,1])for(let _=0;_<(f?2:1);_++){let y=4.9-_*.9,v=[u*(1.9-_*.2),y-.2-_*.5,.3],A=[u*(2.5-_*.5),y+1.1-_*1.4,.9];m([u*.8,y,0],v,.26,.18),m(v,A,.18,.11),p(.2,.2,.2,...A);for(let M=-1;M<2;M++)m(A,[A[0]+M*.18,A[1]+.25,A[2]+.35],.06,.01)}f||(g(6,.75,.5,.3,5),g(5.65,.72,.4,.26,4,1))});else if(d==="kauket")c(7.4,()=>{let f=s("fallen");f&&n.push(0,.6,-2.6,0,.9,De/2*.96),n.loft(r,[[0,0,.1,.8,.66,.05],[0,1,0,.5,.44,.02],[0,2.8,0,.6,.46],[0,3.4,0,.42,.34],[0,4.6,0,.72,.46],[0,5.1,0,.4,.3],[0,5.4,0,.22,.22]],24,{n:9});for(let u of[-1,1])p(.24,.22,.2,u*.3,4.45,.36),m([u*.75,4.8,0],[u*1.15,3.8,.3],.22,.16),m([u*1.15,3.8,.3],[u*.5,3.7,1.15],.16,.1),p(.16,.18,.16,u*.48,3.72,1.2);ae(n,"frog",5.25,1.75,r,o),ne(n,()=>{for(let u=0;u<3;u++)n.ring(qe,.5+u*.18,.08,0,5.15-u*.16,.05,De/2-.45,0,28);n.ring(qe,.62,.09,0,3.4,0,De/2,0,28),n.ball(qe,.5,.5,.1,0,7,-.1);for(let u of[-1,1])n.limb(qe,[u*.35,6.6,-.1],[u*.9,7.5,-.1],.1,.02);for(let u of[-.48,.48])n.ball("#1e9050",.16,.16,.12,u,6.2,.62)},2),f&&n.pop()});else if(d==="head"||d==="ladyhead"||d==="ardenbust"||d==="olmec")c(4.4,()=>{let f=d==="ladyhead",u=d==="ardenbust";if(n.push(0,0,0,0,1),u&&n.loft(r,[[0,0,0,2.1,1.1],[0,.7,0,2.3,1.2],[0,1.2,0,1.3,.9],[0,1.4,0,.6,.6]],24),n.push(0,u?1.2:.2,0,0,u?3:d==="olmec"?3.9:3.7),ae(n,f||u?"woman":d==="olmec"?"bald":"man",0,1,r,o,r),u){n.loft(r,[[0,.7,-.04,.36,.38],[0,1,-.08,.26,.28],[0,1.45,-.14,.03,.03]],16);for(let _ of[-1,1])for(let y=0;y<7;y++)m([_*(.36+.03*Math.sin(y*2)),.6-y*.15,-.04],[_*(.36+.03*Math.sin(y*2+2)),.46-y*.15,-.04],.07,.07)}if(d==="olmec"){n.loft(r,[[0,.5,-.05,.39,.41],[0,.85,-.06,.36,.38],[0,1.02,-.07,.12,.14]],18),n.box(r,.72,.09,.1,0,.7,.32);for(let _ of[-1,1])n.cyl(r,.1,.1,.09,_*.37,.34,0,12,0,0,De/2)}n.pop(),n.pop()});else if(d==="maw")c(4,()=>{n.rock(r,2.4,2.1,1.4,0,1.9,-.5,5,.08),ne(n,()=>n.ball("#100606",1.55,1.15,.5,0,1.6,.72),0);for(let f of[-1,1])p(.55,.4,.45,f*.95,3.15,.7),a("#e0b020",.24,f*.95,3.1,1.1),m([f*1.7,3.4,.7],[f*.3,3.7,1],.2,.26);g(2.25,1.2,2.5,.75,9),g(.5,1.2,2.3,.65,8,1)});else if(d==="wormidol")c(7,()=>{let f=[];for(let u=0;u<=20;u++){let _=u/20;f.push([Math.sin(_*9)*(1-_)*1.6,.4+Math.max(0,_-.35)*8,Math.cos(_*9)*(1-_)*1.4])}ne(n,()=>{for(let u=0;u<20;u++)n.limb("#e8dfc4",f[u],f[u+1],.35+u*.022,.37+u*.022,14);for(let u=3;u<20;u+=2)n.ring("#c8bc98",.42+u*.022,.05,...f[u],De/2,0,22);n.push(f[20][0],f[20][1]-.3,f[20][2],0,1.9),ae(n,"man",0,1,"#d2a53a","#8a6a20","#d2a53a"),n.pop();for(let u of[-.22,.22])n.ball("#ffd040",.12,.09,.08,f[20][0]+u,f[20][1]+.6,f[20][2]+.6);for(let u=0;u<7;u++)n.cyl("#b8c0c8",.004,.06,.22,f[20][0]-.24+u*.08,f[20][1]+.1,f[20][2]+.62,5)},0)});else if(d==="heron")c(5,()=>{for(let f of[-1,1]){m([f*.2,2,0],[f*.25,1.1,-.25],.08,.06),m([f*.25,1.1,-.25],[f*.25,.05,.1],.06,.06);for(let u=-1;u<2;u++)m([f*.25,.05,.1],[f*.25+u*.18,.03,.55],.04,.02);n.loft(r,[[f*.42,2.2,-1.2,.02,.04],[f*.46,2.4,-.3,.08,.3],[f*.36,2.6,.4,.05,.2]],12,{axis:"z"})}n.loft(r,[[0,2.2,-1.3,.05,.05],[0,2.3,-.6,.34,.3],[0,2.45,.1,.44,.42],[0,2.7,.55,.2,.22]],16,{axis:"z"}),m([0,2.6,.45],[0,3.6,.15],.17,.11),m([0,3.6,.15],[0,4.6,.55],.11,.1),p(.15,.16,.22,0,4.65,.65),m([0,4.65,.8],[0,4.45,1.75],.08,.01),m([0,4.75,.55],[0,4.6,-.1],.04,.01)});else if(d==="dog"||d==="panther"||d==="antelope"||d==="cat")c(d==="antelope"?5:4,()=>{if((d==="cat"||d==="dog")&&!s("stand")){n.loft(r,[[0,.15,-.45,.62,.7],[0,.8,-.35,.66,.66],[0,1.6,-.05,.42,.42],[0,2.3,.15,.46,.38],[0,2.75,.2,.24,.24]],22);for(let u of[-1,1])m([u*.28,2.1,.35],[u*.26,.15,.7],.18,.12),p(.16,.11,.24,u*.26,.1,.84),p(.28,.45,.62,u*.52,.45,-.2);m([.55,.14,-.7],[.7,.12,.75],.15,.08),d==="cat"?(ml(n.push(0,2.65,.25,0,1.25),{head:"cat",tags:new Set,has:()=>!1},1,r,o,i),n.pop()):(n.push(0,2.6,.25,0,1.25),ae(n,"jackal",0,1,r),n.pop()),s("black")}else{let u=d==="antelope"?1.6:1;for(let _ of[-1,1])for(let y of[-1,1])m([_*.45,1.6*u,y*.95],[_*.48,.8*u,y*.95+(y<0?-.3:.05)],d==="antelope"?.15:.26,.11),m([_*.48,.8*u,y*.95+(y<0?-.3:.05)],[_*.48,.1,y*.95+.08],.11,.09),p(.13,.1,.2,_*.48,.08,y*.95+.18);n.loft(r,[[0,1.7*u,-1.35,.2,.22],[0,1.72*u,-.9,.52,.54],[0,1.65*u,0,.46,.48],[0,1.8*u,.9,.55,.62],[0,2.1*u,1.35,.28,.3]],18,{axis:"z"}),m([0,2*u,1.1],[0,2.6*u,1.65],.3,.24),n.push(0,2.5*u,1.65,0,1.05),ae(n,d==="antelope"?"goat":"lion",0,1,r,o,d==="antelope"?r:at(r,"#000",.1)),n.pop(),m([0,1.8*u,-1.3],[.3,1.1,-2],.11,.08),m([.3,1.1,-2],[.2,1.5,-2.6],.08,.04)}});else if(d==="dragon")c(7,()=>{let f=i.mt==="gold";n.loft(r,[[0,.6,-2.8,.1,.1],[.8,.5,-2,.3,.3],[0,1.1,-1.2,.75,.7],[0,1.9,-.1,.95,.95],[0,2.7,.6,.7,.75],[0,3.3,.9,.4,.4]],20,{axis:"z"});for(let u of[-1,1]){m([u*.7,1.5,-.8],[u*1.55,1.3,-.2],.55,.32),m([u*1.55,1.3,-.2],[u*1.3,.15,-.3],.3,.2),m([u*.6,2.3,.7],[u*.95,1.3,1.25],.32,.2),m([u*.95,1.3,1.25],[u*.85,.15,1.5],.2,.15);for(let v of[[u*1.3,-.3],[u*.85,1.5]])for(let A=-1;A<2;A++)m([v[0],.15,v[1]],[v[0]+A*.3,.04,v[1]+.65],.12,.02);let _=[u*2.3,5.6,-.6];m([u*.5,2.9,.2],_,.28,.16);let y=[[u*4.6,5.4,-1],[u*4.3,3.6,-1],[u*3,2.4,-.9],[u*1.3,1.9,-.7]];for(let v of y)m(_,v,.14,.03);for(let v=0;v<3;v++)for(let A=1;A<4;A++)m(_.map((M,T)=>M+(y[v][T]-M)*A/4),_.map((M,T)=>M+(y[v+1][T]-M)*A/4),.06,.06)}m([0,3,.85],[0,4.5,.75],.42,.32),m([0,4.5,.75],[0,5.4,1.35],.32,.3),ae(n,"dragon",5.05,1.6,r,o);for(let u=0;u<9;u++)n.cyl(r,.14,.01,.42,0,3.1-Math.abs(u-2)*.25+(u<3?.5:0),.3-u*.28,6)});else if(d==="face"){let f=e/1.45,u=s("troll")?"troll":s("horned")?"horned":s("arden")?"woman":"bald";if(n.push(0,.3*f,0,0,f),ae(n,u,0,1,r,o,r),(s("beard")||s("dwarf"))&&n.loft(r,[[0,s("dwarf")?-.55:-.32,.2,.06,.05],[0,-.08,.2,.24,.14],[0,.16,.14,.3,.2],[0,.3,.05,.32,.22]],18,{fold:.09,n:11}),s("moustache")||s("dwarf"))for(let _ of[-1,1])n.limb(r,[_*.02,.29,.38],[_*.38,.08,.26],.09,.02);if(s("ringlets"))for(let _ of[-1,1])for(let y=0;y<7;y++)n.ball(r,.11,.11,.11,_*(.36+.04*(y%2)),.7-y*.14,.05);if(s("warts"))for(let _=0;_<14;_++)n.ball(r,.04,.04,.04,(l()-.5)*.5,.1+l()*.7,.3);!s("troll")&&!s("arden")&&n.loft(o,[[0,.7,-.05,.37,.38],[0,.86,-.06,.33,.34],[0,1,-.07,.1,.12]],18),n.pop()}else if(d==="feet"){let f=Math.min(e,12);for(let u of[-1,1]){let _=f/5;n.loft(r,[[u*1.6*_,.1*_,-1.4*_,.7*_,.55*_],[u*1.6*_,.2*_,0,.95*_,.7*_],[u*1.6*_,.05*_,1.8*_,1.1*_,.42*_],[u*1.6*_,-.05*_,2.6*_,.9*_,.2*_]],18,{axis:"z"});for(let y=0;y<5;y++)n.ball(r,.24*_,.24*_,.42*_,(u*1.6+(y-2)*.42)*_,.2*_,2.75*_);n.loft(r,[[u*1.6*_,.2*_,-.4*_,.85*_,.8*_],[u*1.6*_,1.5*_,-.5*_,.6*_,.65*_],[u*1.6*_,3.2*_,-.5*_,.75*_,.8*_],[u*1.6*_+.2*_*u,(u>0?3.9:5)*_,-.5*_,.8*_,.85*_]],16,{rough:.09})}n.box(o,f*1.3,f*.12,f*1.3,0,-f*.12,.1*f)}else if(d==="torso"){let f=e/7;n.push(0,1.2*f,0,.5,f,0,1.35),n.loft(r,[[0,-2.8,0,1.3,1],[0,-1,0,1.15,.85],[0,1.2,0,1.9,1.2],[0,2.6,0,1.8,.9],[0,3.1,0,.6,.55]],24,{rough:.05});for(let u of[-1,1])n.ball(r,.85,.65,.5,u*.75,1.5,.85);for(let u=0;u<9;u++)n.box(o,.55,1.6,.16,Math.sin(u*.7)*1.35,-3,Math.cos(u*.7)*1,-.1,u*.7);n.pop()}else if(d==="stump"){for(let f=0;f<2;f++){let u=f?.5:-.5,_=e/3;n.loft(r,[[u*_,0,0,.34*_,.42*_],[u*_,.6*_,0,.22*_,.26*_],[u*_,(f?1.8:2.6)*_,.02*_,.3*_,.32*_],[u*1.2*_,(f?2.1:2.9)*_,.05*_,.12*_,.1*_]],12,{rough:.16})}for(let f=0;f<9;f++)n.rock(r,.2+l()*.5,.2+l()*.3,.2+l()*.5,(l()-.5)*3.4,l()*.2,(l()-.2)*3,f+2)}else if(d==="gisant"){n.box(o,4.2,.4,7.6),n.box(r,3.6,1.8,7,0,.4),n.box(o,4,.3,7.4,0,2.2),n.push(0,2.9,-2.9,0,1,De/2),n.loft(r,[[0,0,0,.5,.38],[0,1,0,.75,.42],[0,2.4,0,.55,.38],[0,4.4,0,.4,.3],[0,5,-.05,.42,.34]],20,{fold:.05,n:10}),ae(n,"man",4.85,1,r,o,r),n.pop();for(let f of[-.12,.12])n.limb(r,[f*4,3.2,-1.4],[f,3.5,-.8],.14,.1);n.box(r,1.4,.3,.9,0,2.45,-3.1)}else if(d==="labourpillar"){let f=e/10;n.cyl(r,2.1*f,2.1*f,.7*f,0,0,0,20),n.cyl(r,1.55*f,1.45*f,8.6*f,0,.7*f,0,28),n.cyl(r,1.6*f,2.2*f,.7*f,0,9.3*f,0,20);for(let u=0;u<4;u++){n.ring(o,1.56*f,.09*f,0,(1.2+u*2)*f,0,De/2,0,30);for(let _=0;_<6;_++){let y=_*De/3+u*.5;n.push(Math.sin(y)*1.5*f,(1.35+u*2)*f,Math.cos(y)*1.5*f,y,f*.27,0);let v=n.lo;n.lo=!0,nr(n,wn(["woman.armor.helm.spear.stab","troll.kilt.club.raise","woman.armor.raise","man.rags.fall","man.robe.point","woman.armor.helm.hammer.raise"][(_+u)%6]),6,{...i,g:(_+u)%2?"kilt":"armor"}),n.lo=v,n.pop()}}}else nr(n,wn("man.kilt"),e,{...i,g:"kilt"})}var Vu={wood:"#7a5634",oak:"#6e4a2a",ebony:"#2c2422",stone:"#8f8a7f",marble:"#d9d4c8",granite:"#77767a",basalt:"#3c3c42",obsidian:"#1f1d26",limestone:"#c2b596",sandstone:"#b99a68",alabaster:"#e8dfce",porphyry:"#6a3440",slate:"#545a62",onyx:"#26232a",jade:"#5a9a78",bronze:"#8f6a34",brass:"#b08a3c",copper:"#a5623a",iron:"#55575c",steel:"#8a9098",gold:"#d2a53a",silver:"#b8bcc2",lead:"#60646c",bone:"#d9d0b8",ivory:"#e6dcc0",crystal:"#a9cfe0",glass:"#a9c8c8",clay:"#a5673f",leather:"#6a4426",cloth:"#7a3b36",metal:"#7a7c80",ceramic:"#b07a52",wicker:"#a5834e"},Gu={red:"#9a3226",crimson:"#8a1e26",scarlet:"#a82a22",green:"#48703a",blue:"#365a90",azure:"#4a86b8",purple:"#5c3a78",violet:"#5c3a78",yellow:"#c8a63e",golden:"#c89a34",gold:"#c89a34",gilded:"#c89a34",black:"#24222a",white:"#e4ded0",grey:"#85858a",gray:"#85858a",brown:"#6a4a2e",orange:"#b8682a",pink:"#c08a8a",silver:"#b8bcc2",bronze:"#8f6a34",ochre:"#b8863a"},ye=(n,t)=>Vu[n.mt]||Gu[n.co]||Vu[t]||t,Ve=(n,t)=>Gu[n.co]||t,Wu=n=>[n.t,n.mt||"",n.co||"",n.v||"",n.br?1:0,n.on?1:0,Math.round((n.h||0)*2)/2,Math.round((n.L||0)*2)/2,Math.round((n.W||0)*2)/2,n.st||"",n.c?n.c.join():"",n.H?Math.round(n.H):"",Math.abs(Math.round(n.x*7+n.z*13))%3].join("|");var ku={wood:1,oak:1,ebony:1,wicker:1,bronze:2,brass:2,copper:2,iron:2,steel:2,gold:2,silver:2,lead:2,metal:2,crystal:7,glass:7,jade:7,obsidian:7,leather:4,cloth:3},p2={table:1,desk:1,chair:1,bench:1,workbench:1,bookcase:1,shelf:1,cabinet:1,chest:1,bed:1,bunk:1,barrel:1,crate:1,rack:1,ladder:1,boat:1,cart:1,gong:1,tree:1,bedroll:3,sack:3,rug:3,tapestry:3,banner:3,drape:3,tent:3,straw:5,nest:5,reeds:5,shrub:5,plant:5,lichen:5,web:3,cauldron:2,brazier:2,torch:1,candle:2,lantern:2,anvil:2,manacles:2,lever:2,crank:2,portcullis:2,cage:2,coins:2,spike:2,machine:2,tank:2,mirror:2,orb:7,crystal:7,mushroom:4,egg:4};function sh(n,t=!1){let e=new Rn(t),i=Sn(Math.abs(Math.round(n.x*7+n.z*13))%3+11),s=Math.round((n.h||0)*2)/2,r=Math.round((n.L||0)*2)/2,o=Math.round((n.W||0)*2)/2,l="#8f8a7f",h=ye(n,"wood"),d=at(h,"#000",.3),p=(a,c)=>a+i()*(c-a);e.t=ku[n.mt]??p2[n.t]??0;let m=e.t;switch(n.t){case"pilaster":{let a=n.c?"#"+new Ut(`rgb(${n.c.join(",")})`).getHexString():"#8f8a7f",c=s||10;if(e.t=0,e.box(a,2.3,.5,.95,0,0,.3),e.box(at(a,"#fff",.06),2.05,.35,.8,0,.5,.25),e.box(a,1.7,c-2,.6,0,.85,.2),!t)for(let g of[-.45,0,.45])e.box(at(a,"#000",.16),.16,c-3.4,.66,g,1.5,.2);e.box(at(a,"#fff",.06),2,.4,.8,0,c-1.2,.25),e.box(a,2.4,.8,1.05,0,c-.8,.3);break}case"globe":{let a=n.co||"#fff0c8",c=n.H||10;e.t=2,e.cyl("#8f6a34",.03,.03,Math.max(.2,c-s-.5),0,s+.5,0,6),e.cyl("#8f6a34",.22,.1,.2,0,s+.42,0,10),e.t=6,e.ball(a,.48,.48,.48,0,s,0),e.t=2,e.ring("#8f6a34",.5,.035,0,s,0,Math.PI/2,0,20);break}case"column":{let a=ye(n,{fused:"#c9ccd2",dark:"#6c6a72",pebbled:"#5f6858",carved:"#a58a66",cave:"#756c62"}[n.st]||"limestone"),c=s||10,g=at(a,"#000",.1),x=at(a,"#fff",.08);if(n.br){e.box(g,2.3,.5,2.3),e.loft(a,[[0,.4,0,1,1],[0,.8,0,.92,.92],[0,c*.7,0,.88,.88],[.05,c*.78,.05,.8,.84],[.2,c*.84,.12,.5,.6],[.3,c*.87,.2,.15,.2]],32,{fold:.025,n:16});for(let _=0;_<4;_++)e.rock(a,.45,.35,.4,Math.cos(_*1.7)*1.5,.25,Math.sin(_*1.7)*1.5,_+1);break}if(n.st==="cave"){let _=[];for(let y=0;y<=10;y++){let v=y/10,A=.62+1.05*Math.pow(Math.abs(v-.52)*2,2.2);_.push([Math.sin(v*5)*.12,c*v,Math.cos(v*4)*.12,A,A*.94])}e.loft(a,_,18,{rough:.16});break}e.box(g,2.15,.38,2.15),e.loft(g,[[0,.38,0,1.02,1.02],[0,.5,0,1.08,1.08],[0,.62,0,1.02,1.02],[0,.7,0,.9,.9],[0,.8,0,.94,.94],[0,.9,0,.86,.86]],28);let f=c-1.7,u={fold:.03,n:16,open:1};e.loft(a,[[0,.85,0,.82,.82],[0,c*.35,0,.84,.84],[0,f,0,.72,.72]],t?16:48,u),e.loft(x,[[0,f-.1,0,.78,.78],[0,f+.05,0,.8,.8],[0,f+.15,0,.74,.74]],24),e.loft(x,[[0,f+.12,0,.72,.72,0],[0,f+.5,0,.76,.76,.03],[0,f+.95,0,.92,.92,.06],[0,f+1.22,0,1.14,1.14,.08],[0,f+1.3,0,1.08,1.08,.06]],t?16:40,{n:8}),e.box(g,2.2,.45,2.2,0,c-.45,0);break}case"tree":{let a=n.v||"oak",c={birch:"#c9c4b4",dead:"#6e6558",pine:"#5b4433"}[a]||"#5d4a36",g=a==="pine"?32:a==="birch"?24:25,x={oak:0,maple:0,birch:1,pine:2}[a];if(e.t=1,a==="pine"){e.loft(c,[[0,-.8,0,1.3,1.3,.12],[0,.6,0,.85,.85,.08],[.1,g*.4,0,.6,.6],[0,g*.93,.1,.08,.08]],10,{n:5}),e.t=5;let E=["#3c5a34","#466640","#33502e"];for(let b=0;b<(t?7:13);b++){let w=b/(t?7:13),S=5+w*(g-5),L=7.4*(1-w)+.7,N=t?4:Math.round(8-w*3);for(let H=0;H<N;H++){let V=H/N*6.283+b*1.1+p(-.2,.2),D=L*p(.85,1.1);!t&&w<.8&&(e.t=1,e.limb(c,[0,S+.3,0],[Math.sin(V)*D*.7,S-.5,Math.cos(V)*D*.7],.1,.04),e.t=5),e.leaf(E[(b+H)%3],2,Math.sin(V)*D*.55,S-D*.1,Math.cos(V)*D*.55,D*(t?1.6:1.05),D*1.15,V,-1.15-p(0,.25),0,0,S-5,0)}}for(let b=0;b<2;b++)e.leaf(E[0],2,0,g-.4,0,2.4,3.6,b*1.57,0,0,0,g-6,0);break}let f=a==="birch"?.62:1.15,u=[p(-.9,.9),p(-.9,.9)],_=g*(a==="birch"?.5:.36),y=[u[0],_,u[1]];if(e.loft(c,[[0,-1,0,f*1.9,f*1.9,.22],[0,.1,0,f*1.45,f*1.4,.16],[u[0]*.1,1.4,u[1]*.1,f,f,.07],[u[0]*.45,_*.55,u[1]*.5,f*.82,f*.8,.04],[...y,f*.7,f*.68,.02]],14,{n:5,twist:.15}),a==="birch"&&!t)for(let E=0;E<12;E++){let b=E*2.4,w=1.5+E*.85,S=w/_;e.box("#2e2a26",.45,.09,.05,u[0]*S*.9+Math.sin(b)*f*.84,w,u[1]*S*.9+Math.cos(b)*f*.84,0,b)}let v=a==="dead"?6:a==="birch"?7:6,A={oak:["#5f7d3a","#6d8b42","#527034"],maple:["#7f9040","#8f9a48","#6c823a"],birch:["#8ba65a","#9ab265","#7a964c"]}[a],M=[],T=[u[0],g*.72,u[1]];for(let E=0;E<=v;E++){let b=E===v,w=E*6.283/v+p(-.35,.35),S=b?p(0,1.5):p(4.6,7)*(a==="birch"?.72:1),L=b?g*.84:g*p(.52,.8),N=[y[0]+Math.cos(w)*S*.45,_+(L-_)*.55+.6,y[2]+Math.sin(w)*S*.45],H=[y[0]+Math.cos(w)*S,L,y[2]+Math.sin(w)*S],V=f*.42;if(e.limb(c,[y[0],_-.4-E%3*.5,y[2]],N,V,V*.66,7),e.limb(c,N,H,V*.66,V*.3,6),M.push(H),!t)for(let D=0;D<(a==="dead"?4:2);D++){let X=w+(D%2?.9:-.8)+p(-.2,.2),G=D<2?N:H,$=[G[0]+Math.cos(X)*S*.42,G[1]+p(1.2,3.4),G[2]+Math.sin(X)*S*.42];if(e.limb(c,G,$,V*.36,V*.1,5),a!=="dead")M.push($);else for(let F of[-.5,.5])e.limb(c,$,[$[0]+Math.cos(X+F)*1.4,$[1]+p(.5,1.6),$[2]+Math.sin(X+F)*1.4],.05,.015)}}if(A){e.t=5;let E=t?5:9;M.forEach((b,w)=>{let S=(t?3.4:2.7)*(a==="birch"?.8:1);for(let L=0;L<E;L++){let N=1-2*(L+.5)/E,H=Math.sqrt(1-N*N)*S,V=L*2.4+w,D=b[0]+Math.cos(V)*H,X=b[1]+.8+N*S*.72,G=b[2]+Math.sin(V)*H,$=p(3,4.2)*(t?1.5:1)*(a==="birch"?.85:1);e.leaf(A[(w+L)%3],x,D,X,G,$,$,V+p(-.6,.6),p(-.9,.5),p(0,6),T[0],T[1]-3,T[2])}})}break}case"shrub":{let a=["#6d8644","#7f944e","#5d7638","#8c9654"];if(e.t=1,!t)for(let c=0;c<6;c++)e.limb("#5d4a36",[0,-.2,0],[p(-1,1),p(.7,1.6),p(-1,1)],.07,.025);e.t=5;for(let c=0;c<(t?9:26);c++){let g=c*2.4,x=Math.sqrt(c/(t?9:26))*1.7,f=p(1.2,1.9)*(t?1.5:1);e.leaf(a[(c+Math.floor(i()*2))%4],c%3?1:0,Math.cos(g)*x,1.5-x*.45+p(-.3,.3),Math.sin(g)*x,f,f,g+p(-.5,.5),p(-.8,.4),p(0,6),0,-.4,0)}break}case"reeds":{let a=["#8c9a54","#a3a266","#75864a"];for(let c=0;c<(t?4:11);c++)e.leaf(a[c%3],3,p(-1.4,1.4),-.8,p(-1.4,1.4),p(2,3),p(3.4,5.8),p(0,3),p(-.1,.1),0,0,-6,0);for(let c=0;c<(t?2:5);c++){let g=p(-1.4,1.4),x=p(-1.4,1.4),f=p(3.4,5.4);e.limb(a[2],[g,-.8,x],[g,f,x],.035,.025),e.loft("#5e4228",[[g,f,x,.04,.04],[g,f+.1,x,.12,.12],[g,f+.75,x,.12,.12],[g,f+.85,x,.03,.03]],9)}break}case"statue":{let a=s||7;if(n.v&&/[.#]/.test(n.v)){ih(e,n.v,a,n.mt);break}if(n.br){let x=ye(n,"stone"),f=Math.min(1.6,a*.16),u=Math.min(3.4,a*.42);e.box(at(x,"#000",.2),u,f,u);for(let _ of[-1,1])e.cyl(x,.16*a/5,.12*a/5,a*(_>0?.28:.4),_*.3*a/6,f,0,10);for(let _=0;_<6;_++)e.rock(x,p(.25,.6),p(.2,.45),p(.25,.55),p(-1.9,1.9),.2,p(1,2.1),_);break}let c=n.v||"man";ih(e,{man:"man.kilt",soldier:"man.armor.helm.spear",king:"man.robe.crown.staff",priest:"man.robe.hat.staff",woman:"woman.gown",frog:"#salamander",baboon:"#baboon.sit",snake:"#snake",lion:"lion.kilt",dragon:"#dragon",horned:"demon.kilt",croc:"croc.kilt",horse:"#antelope",goat:"goat.kilt"}[c]||`${c}.kilt${c==="ibis"?".ankh":""}`,a,n.mt||"limestone");break}case"altar":{let a=ye(n,"stone"),c=r||6,g=o||3,x=at(a,"#000",.15);if(e.box(x,c,.32,g),e.box(x,c*.92,.24,g*.9,0,.3,0),e.box(a,c*.8,1.9,g*.76,0,.52,0),!t)for(let f of[-1,1])for(let u=0;u<4;u++)e.box(at(a,"#000",.28),c*.15,1.3,.06,(u-1.5)*c*.19,.8,f*(g*.38+.01));e.box(at(a,"#fff",.03),c*.9,.2,g*.88,0,2.42,0),e.box(at(a,"#fff",.06),c,.5,g,0,2.62,0);for(let f of[-1,1])for(let u of[-1,1])e.loft(at(a,"#fff",.06),[[f*c*.46,3.1,u*g*.44,.16,.16],[f*c*.47,3.3,u*g*.45,.12,.12],[f*c*.49,3.45,u*g*.47,.02,.02]],8);n.br&&(e.rock(a,c*.16,.4,g*.25,c*.5,.3,g*.7,3),e.rock(a,.5,.3,.4,c*.3,.25,g*.85,5));break}case"sarcophagus":{let a=ye(n,"stone"),c=r||7,g=o||3.2,x=at(a,"#fff",.08),f=at(a,"#000",.2);if(e.box(f,c*1.02,.36,g*1.03),e.box(a,c*.92,1.75,g*.86,0,.36,0),e.box(f,c*.95,.2,g*.9,0,2.05,0),!t)for(let _ of[-1,1])for(let y=0;y<5;y++)e.box(at(a,"#000",.25),c*.12,1.15,.06,(y-2)*c*.17,.62,_*(g*.43+.01));e.push(n.br?c*.12:0,2.24,n.br?g*.3:0,n.br?.3:0),e.box(x,c*.95,.3,g*.9),e.push(0,.28,0,Math.PI/2);let u=g*.3;if(e.loft(x,[[0,.1,c*.4,u*.5,.3],[0,.1,c*.34,u*.55,.34],[0,.12,c*.1,u*.8,.42],[0,.14,-c*.1,u*1.02,.48],[0,.1,-c*.2,u*1.1,.42],[0,.1,-c*.24,u*.5,.3]],18,{axis:"z"}),e.ball(x,u*.5,.5,u*.56,0,.22,-c*.32),e.loft(at(x,"#000",.1),[[0,.05,-c*.24,u*.78,.3],[0,.15,-c*.32,u*.72,.48],[0,.1,-c*.4,u*.55,.35]],14,{axis:"z",fold:.05,n:16}),!t){for(let _ of[-1,1])e.limb(x,[_*u*.85,.4,-c*.16],[-_*u*.25,.6,-c*.02],.13,.11);e.limb(at(x,"#000",.2),[u*.2,.6,0],[u*.55,.62,-c*.16],.05,.05)}e.pop(),e.pop();break}case"throne":{let a=ye(n,"stone"),c=at(a,"#000",.15);e.box(at(a,"#000",.2),5.2,.32,4.4),e.box(at(a,"#000",.2),4.4,.3,3.7,0,.3,0),e.box(a,3,1.5,2.4,0,.58,-.2),e.box(a,3,5.2,.5,0,.6,-1.5),e.loft(a,[[-1.4,5.8,-1.5,.1,.24],[-.9,6.35,-1.5,.1,.24],[0,6.75,-1.5,.16,.25],[.9,6.35,-1.5,.1,.24],[1.4,5.8,-1.5,.1,.24]],8),e.box(at(a,"#fff",.05),2.2,3,.1,0,2.5,-1.2),e.t=2,e.ring("#b08a3c",.55,.07,0,4.4,-1.12,0),e.ball("#d2a53a",.26,.26,.08,0,4.4,-1.12),e.t=m;for(let g of[-1,1])e.box(c,.5,1.2,2.3,g*1.42,2.05,-.25),e.loft(c,[[g*1.42,3.28,-1.2,.27,.14],[g*1.42,3.3,.6,.27,.15],[g*1.42,3.3,.95,.33,.24],[g*1.42,3.3,1.1,.2,.14]],12,{axis:"z"}),e.box(c,.55,.25,.6,g*1.42,.56,.95),e.loft(a,[[g*1.4,5.75,-1.5,.3,.3],[g*1.4,6.05,-1.5,.16,.16],[g*1.4,6.35,-1.5,.27,.27],[g*1.4,6.6,-1.5,.22,.22],[g*1.4,6.68,-1.5,.04,.04]],14);e.t=3,e.loft("#8a2e2a",[[0,2.06,-.15,1,.92],[0,2.18,-.15,1.08,1],[0,2.32,-.15,.95,.87],[0,2.36,-.15,.3,.3]],20,{sq:.5});break}case"dais":{let a=ye(n,l),c=r||10,g=o||r||6;r&&!o?(e.cyl(at(a,"#000",.1),c/2,c/2,.5,0,0,0,20),e.cyl(a,c*.4,c*.4,.4,0,.5,0,20)):(e.box(at(a,"#000",.1),c,.5,g),e.box(a,c*.82,.4,g*.8,0,.5,0));break}case"pedestal":{let a=ye(n,"stone");e.box(at(a,"#000",.15),2,.4,2),e.box(a,1.4,2.4,1.4,0,.4,0),e.box(a,1.9,.35,1.9,0,2.8,0);break}case"obelisk":{let a=ye(n,"granite"),c=at(a,"#000",.15);if(e.box(c,3,.35,3),e.box(c,2.5,.4,2.5,0,.34,0),e.cyl(a,1.25,.84,7,0,.72,0,4,0,Math.PI/4),e.cyl(at(a,"#d2a53a",.4),.86,.02,1.05,0,7.7,0,4,0,Math.PI/4),!t)for(let g=0;g<4;g++){let x=g*1.5708;e.push(0,0,0,x);for(let f=0;f<7;f++)e.box(at(a,"#000",.35),.16+f*7%3*.12,.1+f%3*.1,.05,(f*5%3-1)*.16,1.6+f*.78,.845-f*.034,-.042);e.pop()}break}case"fountain":case"basin":case"well":case"pool":{let a=ye(n,"stone"),c=r?r/2:{fountain:4,basin:1.8,well:2.4,pool:4}[n.t],g={fountain:1.8,basin:2.6,well:2.6,pool:.7}[n.t];if(e.loft(a,[[0,0,0,c*(n.t==="basin"?.5:1.08),c*(n.t==="basin"?.5:1.08)],[0,.25,0,c*(n.t==="basin"?.42:1.06),c*(n.t==="basin"?.42:1.06)],[0,.3,0,c*(n.t==="basin"?.34:1),c*(n.t==="basin"?.34:1)],[0,g*.55,0,c*(n.t==="basin"?.36:.98),c*(n.t==="basin"?.36:.98)],[0,g-.22,0,c*1,c*1],[0,g-.08,0,c*1.09,c*1.09],[0,g+.12,0,c*1.09,c*1.09],[0,g+.18,0,c*1.03,c*1.03],[0,g+.12,0,c*.94,c*.94],[0,g-.1,0,c*.93,c*.93]],32,{open:1}),e.t=7,e.cyl(n.t==="well"?"#0a0c10":Ve(n,"#33606a"),c*.93,c*.93,.05,0,g-.06,0,18),e.t=m,n.t==="fountain"&&(e.loft(a,[[0,g-.1,0,.75,.75],[0,g+.3,0,.5,.5],[0,g+1.1,0,.34,.34],[0,g+1.5,0,.5,.5],[0,g+1.9,0,.32,.32],[0,g+2.4,0,.5,.5],[0,g+2.65,0,1.45,1.45,.04],[0,g+2.85,0,1.6,1.6,.04],[0,g+2.8,0,1.45,1.45,.03],[0,g+2.62,0,.5,.5]],28,{n:12}),e.loft(a,[[0,g+2.6,0,.28,.28],[0,g+3.2,0,.18,.18],[0,g+3.5,0,.32,.32],[0,g+3.8,0,.05,.05]],14)),n.t==="well"){for(let x of[-1,1])e.box("#5e4228",.3,6.4,.3,x*c,0,0);e.cyl("#5e4228",.18,.18,c*2,0,6.2-c,0,6,0,0,Math.PI/2)}break}case"table":{let a=r||6,c=o||3;e.box(h,a,.25,c,0,2.4,0,n.br?.12:0,0,n.br?.14:0);for(let g of[-1,1])for(let x of[-1,1])(!n.br||g+x<2)&&e.box(d,.3,2.4,.3,g*(a/2-.35),0,x*(c/2-.3));i()>.4&&(e.cyl("#8a8e92",.22,.25,.5,a*.2,2.65,.2,6),e.cyl("#a5673f",.5,.6,.1,-a*.2,2.65,-.3,8));break}case"desk":e.box(h,r||5,.25,o||2.4,0,2.5,0),e.box(d,1.3,2.5,2,-1.6,0,0),e.box(d,.3,2.5,2,2.1,0,0),e.box("#d8ccae",.9,.05,1.2,.4,2.76,.2,0,.2),e.cyl("#222",.12,.1,.25,1.4,2.75,-.4,6);break;case"chair":if(n.br){e.box(h,1.5,.18,1.5,0,.3,0,1.3,.3),e.box(h,1.5,1.8,.18,.6,.1,-.6,-1.4);break}e.box(h,1.5,.18,1.5,0,1.5,0),e.box(h,1.5,2,.16,0,1.6,-.68);for(let a of[-1,1])for(let c of[-1,1])e.box(d,.16,1.5,.16,a*.6,0,c*.6);break;case"bench":e.box(ye(n,"wood"),r||5.6,.3,1.3,0,1.4,0);for(let a of[-2.1,2.1])e.box(d,.35,1.4,1.1,a,0,0);break;case"workbench":e.box(h,r||6.6,.35,o||2.4,0,2.7,0);for(let a of[-2.8,2.8])for(let c of[-.8,.8])e.box(d,.35,2.7,.35,a,0,c);e.box("#8a8e92",.9,.2,.3,1,3.05,.3,0,.6),e.box("#5e4228",.2,.2,1.1,1.4,3.05,0,0,.6),e.cyl("#a9c8c8",.3,.12,.8,-1.5,3.05,-.3,7),e.box("#55575c",.8,.7,.7,-2.4,3.05,.2);break;case"bookcase":case"shelf":{let a=n.t==="shelf"?4:4.8;e.box(d,a,7,.2,0,0,-.5);for(let c of[-1,1])e.box(h,.22,7,1.1,c*a/2,0,0);for(let c=0;c<5;c++){let g=c*1.68+.1;if(e.box(h,a,.15,1.1,0,g,0),c<4)for(let x=-a/2+.3;x<a/2-.4;){let f=p(.16,.34);i()>(n.br?.6:.2)&&(n.t==="shelf"?e.cyl(["#a5673f","#a9c8c8","#8a8e92"][Math.floor(i()*3)],.2,.16,p(.5,1),x+.15,g+.15,0,6):e.box(["#6a2a22","#2a4a3a","#7a5a2a","#2f3f5a","#4a3040","#8a7a58"][Math.floor(i()*6)],f*.9,p(.9,1.3),.75,x+f/2,g+.15,0)),x+=n.t==="shelf"?.6:f}}break}case"cabinet":e.box(h,3.6,6,1.5),e.box(d,.08,5.4,.05,0,.3,.78);for(let a of[-.3,.3])e.ball("#b08a3c",.09,.09,.09,a,3,.82);e.box(d,3.9,.3,1.7,0,6,0);break;case"chest":{let a=r||3,c=o||1.7;e.box(h,a,1.25,c),e.box(d,a+.06,.14,c+.06),e.push(0,1.27,n.br?-.8:0,0,1,n.br?-1.1:0);let g=[];for(let x=0;x<=8;x++){let f=x/8*Math.PI;g.push([Math.cos(f)*c/2,Math.sin(f)*c*.36])}for(let[x,f,u,_]of[[a,0,h,1],...[-1,0,1].map(y=>[.2,y*a*.4,"#55575c",2])]){e.t=_;let y=_===2?1.05:1;for(let v=0;v<8;v++){let[A,M]=[g[v],g[v+1]].map(T=>[T[0]*y,T[1]*y]);pn(e,u,[f-x/2,A[1],A[0]],[f+x/2,A[1],A[0]],[f+x/2,M[1],M[0]]),pn(e,u,[f-x/2,A[1],A[0]],[f+x/2,M[1],M[0]],[f-x/2,M[1],M[0]]);for(let T of[-1,1])pn(e,u,[f+T*x/2,0,0],[f+T*x/2,A[1],A[0]],[f+T*x/2,M[1],M[0]])}}e.pop(),e.t=2;for(let x of[-1,0,1])e.box("#55575c",.2,1.28,c+.07,x*a*.4,0,0);e.box("#b08a3c",.42,.5,.12,0,.86,c/2+.04),e.ring("#8a6a30",.12,.03,0,.85,c/2+.12,0,0,12);break}case"bed":case"bunk":{let a=n.t==="bunk"?2:1,c=r||6.6,g=Math.min(o||3.3,5),x=!r;e.push(0,0,0,x?Math.PI/2:0);for(let f=0;f<a;f++){let u=.9+f*3;e.box(h,c,.35,g,0,u,0),e.t=3,e.box(n.br?"#6a6048":"#b8ab8c",c*.96,.42,g*.9,0,u+.33,0),e.box(n.br?"#5a4a3a":Ve(n,"#6a4040"),c*.6,.16,g*.97,c*.17,u+.7,0),e.box(at(n.br?"#5a4a3a":Ve(n,"#6a4040"),"#fff",.18),c*.08,.19,g*.98,-c*.12,u+.7,0),e.loft("#d8ccae",[[-c*.4,u+.85,-g*.34,.1,.06],[-c*.4,u+.87,-g*.28,c*.07,.16],[-c*.4,u+.87,g*.28,c*.07,.16],[-c*.4,u+.85,g*.34,.1,.06]],12,{axis:"z"}),e.t=1}for(let f of[-1,1])for(let u of[-1,1])e.box(d,.3,a>1?5.6:f<0?3:1.6,.3,f*c*.49,0,u*g*.47);e.pop();break}case"bedroll":e.box(Ve(n,["#6a4040","#4a5a40","#6a5a3a"][Math.floor(i()*3)]),2.4,.22,5.6),e.cyl("#a08a60",.3,.3,2.2,0,-.8,-2.4,7,0,0,Math.PI/2);break;case"straw":case"nest":for(let a=0;a<(t?4:9);a++)e.leaf(["#c9ab58","#ad9040","#d8bc6c"][a%3],3,p(-.9,.9),.12+a*.02,p(-.9,.9),2.2,2.6,a*2.4,-1.45,0,0,-5,0);if(e.loft("#93793a",[[0,0,0,2.1,1.9,.08],[0,.16,0,1.6,1.5,.1],[0,.24,0,.5,.5,.1]],18,{n:7}),n.t==="nest"&&(e.ring("#7a6230",1.8,.35,0,.35,0,Math.PI/2,0,16),!t))for(let a=0;a<24;a++){let c=a*.262;e.limb(["#8a7038","#6a5428"][a%2],[Math.cos(c)*1.8,.2+a%3*.2,Math.sin(c)*1.8],[Math.cos(c+.5)*1.95,.6-a%3*.15,Math.sin(c+.5)*1.95],.05,.03)}break;case"barrel":e.loft(h,[[0,0,0,.72,.72],[0,.06,0,.74,.74],[0,.7,0,.87,.87],[0,1.4,0,.92,.92],[0,2.1,0,.87,.87],[0,2.74,0,.74,.74],[0,2.8,0,.7,.7],[0,2.7,0,.66,.66]],30,{fold:.012,n:15,open:1}),e.cyl(at(h,"#000",.15),.67,.67,.06,0,2.66,0,16),e.t=2;for(let[a,c]of[[.3,.815],[.95,.905],[1.85,.905],[2.5,.815]])e.loft("#4a4c50",[[0,a-.07,0,c,c],[0,a+.07,0,c+(a<1.4?.012:-.012),c+(a<1.4?.012:-.012)]],26,{open:1});e.t=1,n.br&&e.box(h,.3,2,.12,1.1,0,.6,1.4,.5);break;case"crate":{let a=Math.min(r||2.6,5);e.box(h,a,2.3,o||2.3);for(let c of[0,1.05,2])e.box(d,a+.08,.24,(o||2.3)+.08,0,c,0);break}case"sack":{let a=Ve(n,"#a08a60");e.loft(a,[[0,0,0,.62,.55,.03],[0,.18,0,.8,.72,.04],[0,.6,0,.78,.7,.05],[0,1,0,.5,.46,.09],[0,1.16,0,.2,.2,.14],[.02,1.28,0,.26,.26,.2],[.05,1.46,0,.36,.34,.24]],22,{n:7}),e.ring("#6a5334",.21,.035,0,1.17,0),e.push(.95,0,.45,.7,.8),e.loft("#94804e",[[0,0,0,.7,.62,.04],[0,.22,0,.85,.74,.04],[0,.55,0,.74,.66,.06],[0,.82,.1,.36,.34,.1],[0,.92,.15,.16,.16,.1],[0,1.02,.2,.22,.2,.2]],20,{n:6}),e.pop();break}case"urn":{let a=ye(n,"clay"),c=at(a,"#000",.35);e.t=ku[n.mt]??0,e.loft(a,[[0,0,0,.42,.42],[0,.12,0,.4,.4],[0,.2,0,.34,.34],[0,.7,0,.68,.68],[0,1.15,0,.82,.82],[0,1.5,0,.68,.68],[0,1.75,0,.38,.38],[0,1.95,0,.33,.33],[0,2.1,0,.46,.46],[0,2.15,0,.48,.48],[0,2.1,0,.38,.38],[0,1.8,0,.28,.28]],26,{open:1});for(let g of[1,1.3])e.ring(c,(g<1.2,.79),.025,0,g,0);for(let g of[-1,1])e.limb(a,[g*.36,1.92,0],[g*.72,1.85,0],.06,.06),e.limb(a,[g*.72,1.85,0],[g*.74,1.42,0],.06,.05);n.br&&(e.rock(a,.35,.1,.3,1,.08,.5,2,.3),e.rock(a,.25,.08,.3,.8,.08,.9,4,.3));break}case"cauldron":e.loft(ye(n,"iron"),[[0,.35,0,.3,.3],[0,.42,0,.7,.7],[0,.8,0,1.15,1.15],[0,1.4,0,1.32,1.32],[0,1.95,0,1.15,1.15],[0,2.15,0,1.08,1.08],[0,2.25,0,1.24,1.24],[0,2.33,0,1.24,1.24],[0,2.3,0,1.08,1.08],[0,2,0,1.05,1.05]],28,{open:1});for(let a of[-1,1])e.ring(ye(n,"iron"),.25,.05,a*1.3,1.95,0,0,0);e.t=7,e.cyl(Ve(n,"#3a4a2a"),1.1,1.1,.05,0,2.15,0,12);for(let a=0;a<3;a++)e.limb("#44464a",[Math.cos(a*2.1)*.9,.8,Math.sin(a*2.1)*.9],[Math.cos(a*2.1)*1.3,0,Math.sin(a*2.1)*1.3],.12,.1);break;case"brazier":{let a=ye(n,"bronze");e.loft(a,[[0,2.25,0,.3,.3],[0,2.4,0,.7,.7],[0,2.75,0,1,1],[0,3.05,0,1.08,1.08],[0,3.14,0,1.18,1.18],[0,3.14,0,1.02,1.02],[0,2.9,0,.92,.92]],24,{open:1}),e.ring(a,.72,.05,0,1.1,0);for(let c=0;c<3;c++)e.limb(a,[Math.cos(c*2.1)*.4,2.4,Math.sin(c*2.1)*.4],[Math.cos(c*2.1)*.95,0,Math.sin(c*2.1)*.95],.1,.09);e.t=0,e.cyl("#2a2420",.92,.92,.1,0,2.9,0,12);for(let c=0;c<9;c++)e.t=n.on&&c%2?6:0,e.rock(n.on?c%2?"#ff6a1e":"#4a2418":"#2a2420",.24,.18,.22,Math.cos(c*2.4)*.22*Math.sqrt(c),3.06,Math.sin(c*2.4)*.22*Math.sqrt(c),c);n.on&&so(e,0,3,0,.6,1.5);break}case"torch":e.box("#4a4c50",.3,.5,.15,0,5.4,-.35),e.limb("#6a4a2a",[0,5.1,-.25],[0,6.5,.15],.09,.14),e.ball("#2a221c",.17,.2,.17,0,6.5,.15),n.on&&so(e,0,6.5,.17,.2,.75);break;case"candle":e.cyl(ye(n,"iron"),.6,.5,.15,0,0,0,8),e.cyl(ye(n,"iron"),.07,.07,3,0,0,0,5),e.cyl(ye(n,"iron"),.3,.55,.12,0,3,0,8);for(let a of[-.3,0,.3])e.t=4,e.cyl("#e8dcb8",.085,.075,a?.4:.6,a,3.1,0,8),e.t=6,e.ball("#ffd890",.035,.09,.035,a,a?3.6:3.8,0);break;case"lantern":{let a=Math.max(2,(s||10)-2.8);e.cyl("#4a4c50",.03,.03,2.2,0,a+1,0,4),e.cyl("#4a4c50",.3,.3,.12,0,a,0,6),e.t=n.on?6:7,e.cyl(n.on?"#ffd27a":"#8a9a94",.22,.22,.6,0,a+.12,0,8),e.t=2;for(let c=0;c<4;c++)e.limb("#4a4c50",[Math.cos(c*1.57+.8)*.27,a+.1,Math.sin(c*1.57+.8)*.27],[Math.cos(c*1.57+.8)*.27,a+.74,Math.sin(c*1.57+.8)*.27],.02,.02);e.cyl("#4a4c50",.36,.05,.35,0,a+.72,0,6);break}case"fireplace":{let a=ye(n,"stone");for(let c of[-1,1])e.box(a,1.1,4.4,1.7,c*2.7,0,0);e.box(at(a,"#fff",.06),7,.9,2,0,4.4,0),e.box("#17130f",4.3,4.4,.2,0,0,-.7);for(let c=0;c<3;c++)e.limb("#4a3424",[-1.2,.3+c*.22,c*.2-.2],[1.2,.35+c*.2,.2-c*.2],.2,.2);if(n.on)for(let c of[-.7,0,.7])so(e,c,.5,0,.35,1.3);break}case"campfire":for(let a=0;a<8;a++)e.rock(l,.36,.28,.34,Math.cos(a*.785)*1.4,.15,Math.sin(a*.785)*1.4,a);for(let a=0;a<4;a++)e.limb("#3a2a20",[Math.cos(a*1.57)*1,.1,Math.sin(a*1.57)],[0,.8,0],.14,.12);e.t=0,e.ball("#2a2624",.8,.16,.8,0,.06,0),n.on&&so(e,0,.2,0,.55,1.7);break;case"forge":e.box("#7a6a60",4.6,2.8,2.6),e.box("#5e504a",3,5,1.4,0,2.8,-.6),e.t=n.on?6:0,e.box(n.on?"#ff6a20":"#241e1c",2.2,.1,1,0,2.8,.6),n.on&&so(e,0,2.85,.6,.45,1),e.t=0,e.box("#55575c",1.2,.9,.6,3,1.6,.4),e.cyl("#5e4228",.5,.6,1.6,3,0,.4,8);break;case"anvil":e.cyl("#5e4228",.8,.9,1.6,0,0,0,9),e.box("#4a4c52",.8,.5,.6,0,1.6,0),e.box("#55575e",2,.5,.75,0,2.1,0),e.cyl("#55575e",.3,.03,.9,1.4,1.9,0,6,0,0,-1.57);break;case"rug":e.box(Ve(n,"#7a2e2a"),r||7,.06,(r||7)*.66),e.box(at(Ve(n,"#7a2e2a"),"#d8b060",.5),(r||7)*.9,.07,(r||7)*.56),e.box(Ve(n,"#7a2e2a"),(r||7)*.84,.08,(r||7)*.5);break;case"tapestry":case"banner":case"drape":{let a=Ve(n,{tapestry:"#6a3038",banner:"#7a2a24",drape:"#5a3048"}[n.t]),c=r||(n.t==="banner"?2.6:6),g=Math.min(s||10,13)-1.4,x=n.t==="drape"?.2:g*.32;e.cyl("#5e4228",.1,.1,c+.6,0,g-c/2-.3,0,5,0,0,Math.PI/2);let f=Math.max(3,Math.round(c/(n.t==="drape"?.8:1.5)));for(let u=0;u<f;u++)e.box(u%2?a:at(a,"#000",n.t==="drape"?.25:.06),c/f+.02,g-x-(n.br?i()*3:0),.08,(u+.5)*c/f-c/2,x+(n.br?i()*2:0),n.t==="drape"&&u%2?.12:0);if(n.t!=="drape"){let u=at(a,"#d8b060",.7),_=(g+x)/2;for(let y of[x+.3,g-.5])e.box(u,c,.22,.12,0,y,0),e.box(u,c,.07,.12,0,y+(y<_?.34:-.16),0);e.ring(u,c*.24,.07,0,_,.06,0),e.ring(u,c*.16,.05,0,_,.06,0);for(let y=0;y<8;y++)e.ball(u,.1,.1,.04,Math.cos(y*.785)*c*.2,_+Math.sin(y*.785)*c*.2,.07);if(!t)for(let y=0;y<c*3;y++)e.limb(u,[(y+.5)/3-c/2,x,.02],[(y+.5)/3-c/2,x-.32,.02],.03,.04)}break}case"rack":e.box(d,.3,5,.3,-2.2,0,0),e.box(d,.3,5,.3,2.2,0,0),e.box(h,4.8,.3,.4,0,1.4,0),e.box(h,4.8,.3,.4,0,4,0);for(let a=0;a<5;a++)if(i()>.25){let c=-1.7+a*.85;e.limb("#6a4a2a",[c,.1,.4],[c,5.8,0],.06,.06,4),e.cyl("#8a9098",.14,.01,.8,c,5.7,0,4)}break;case"manacles":for(let a of[-.8,.8]){e.box("#44464a",.3,.3,.2,a,5.4,-.1);for(let c=0;c<4;c++)e.ring("#55575c",.15,.04,a,5.2-c*.28,.02,c%2?0:1.57,c%2?0:1.57,6);e.ring("#55575c",.26,.06,a,3.95,.05,0,0,8)}break;case"niche":e.box("#3b352d",2.4,3.6,.14,0,2.4,-.12),e.box("#1c1814",2.4,.5,.16,0,5.5,-.11),e.box("#26211b",.35,3.6,.16,-1.05,2.4,-.11),e.box(l,3,.3,.5,0,2.1,.05),e.box(l,.3,3.6,.3,-1.35,2.4,-.05),e.box(l,.3,3.6,.3,1.35,2.4,-.05),e.box(l,3,.35,.4,0,6,0);break;case"mirror":e.box("#b08a3c",2.8,5,.15,0,2,-.1),e.box("#a9bcc4",2.4,4.6,.18,0,2.2,-.09);break;case"lever":e.box("#55575c",.5,1,.2,0,3.6,-.1),e.limb("#8a8e92",[0,4.1,0],[0,5,.7],.07,.06),e.ball("#8a2a22",.14,.14,.14,0,5,.7);break;case"crank":e.box(ye(n,"iron"),1.4,3,1),e.ring(ye(n,"iron"),1.1,.1,0,2.6,.7,0);for(let a of[0,1.05,2.1])e.box(ye(n,"iron"),2.2,.12,.12,0,2.55,.7,0,0,a);break;case"portcullis":{let a=s||10;for(let c=-2;c<=2;c++)e.cyl("#4a4c50",.1,.1,a-1.2,c*.95,1,0,5),e.cyl("#4a4c50",.02,.1,.6,c*.95,.4,0,5);for(let c=2;c<a;c+=1.8)e.box("#4a4c50",4.6,.16,.16,0,c,0);break}case"cage":for(let a=0;a<16;a++){let c=a%4,g=(Math.floor(a/4)-1.5)*1.1,x=[[g,2.2],[g,-2.2],[2.2,g],[-2.2,g]][c];e.cyl("#4a4c50",.07,.07,5,x[0],0,x[1],5)}e.box("#44464a",4.8,.2,4.8),e.box("#44464a",4.8,.2,4.8,0,5,0);break;case"ladder":{let a=Math.max(8,s||10);for(let c of[-.7,.7])e.box(h,.16,a,.16,c,0,0);for(let c=.8;c<a;c+=1)e.box(h,1.4,.12,.12,0,c,0);break}case"gong":for(let a of[-1.4,1.4])e.box("#5e4228",.25,5.6,.25,a,0,0);e.box("#5e4228",3.4,.25,.25,0,5.5,0),e.cyl(ye(n,"bronze"),1.1,1.1,.16,0,3.6,0,16,Math.PI/2);break;case"tent":e.loft(Ve(n,"#a08a60"),[[0,0,0,3.7,3.7,.05],[0,.4,0,3.4,3.4,.05],[0,2.4,0,1.9,1.9,.06],[0,4.6,0,.75,.75,.08],[0,6,0,.1,.1]],36,{n:8}),e.t=1;for(let a=0;a<3;a++)e.limb("#6a4a2a",[Math.cos(a*2.1)*.1,5.6,Math.sin(a*2.1)*.1],[Math.cos(a*2.1)*-.5,7,Math.sin(a*2.1)*-.5],.06,.04);e.t=3,pn(e,"#1c1610",[-.8,.02,3.45],[.8,.02,3.45],[0,4,1.18]);break;case"boat":e.box(h,7,.25,1.8,0,.2,0);for(let a of[-1,1])e.box(h,7.4,1.2,.15,0,.35,a*1.05,a*.25);for(let a of[-1,1])e.box(h,.15,1.4,1.8,a*3.7,.35,0,0,0,-a*.4);for(let a of[-1.6,1.4])e.box(d,.8,.12,2.2,a,1.1,0);break;case"cart":e.box(h,5,.25,2.8,0,1.6,0);for(let a of[-1,1]){e.box(h,5,.9,.15,0,1.8,a*1.35);for(let c of[-1.5,1.5])e.ring("#4e3820",1.1,.14,c,1.1,a*1.6,0,0,12)}e.limb(h,[2.5,1.6,0],[5,.4,0],.1,.1);break;case"machine":case"tank":{let a=ye(n,"brass");if(n.t==="tank")e.cyl("#55575c",1.6,1.6,.6,0,0,0,12),e.cyl(Ve(n,"#7ab0a8"),1.35,1.35,5,0,.6,0,12),e.cyl("#55575c",1.6,1.6,.5,0,5.6,0,12);else{e.box(at(a,"#000",.35),r?Math.min(r,6):4.4,4,2,0,0,0),e.cyl(a,.7,.7,6,-1.4,0,0,10),e.ring(a,.8,.14,.9,2.7,1.05,0,0,12),e.cyl("#bfe6e6",.4,.4,.12,1,1.3,1,10,1.57);for(let c=0;c<3;c++)e.ball(["#c84a3a","#4ab87a","#d8c04a"][c],.13,.13,.1,-.4+c*.4,3.6,1.02);e.limb(a,[-1.4,5.4,0],[1.6,5,0],.16,.16),e.limb(a,[1.6,5,0],[1.6,4,0],.16,.16)}break}case"orb":e.cyl(ye(n,"brass"),.8,.3,.9,0,0,0,8),e.cyl(ye(n,"brass"),.3,.6,1.6,0,.9,0,8),e.ball(Ve(n,"#9ad0e8"),.85,.85,.85,0,3.2,0,2);break;case"crystal":for(let a=0;a<9;a++){let c=a*.7,g=p(.8,3.4)*(a%3?.7:1),x=p(.3,1.2),f=p(.16,.34),u=Ve(n,["#a9cfe0","#b8a0d8","#a0d8c0"][Math.floor(i()*2.99)]);e.push(Math.cos(c)*.3,0,Math.sin(c)*.3,0,1,Math.sin(c)*x*.35,-Math.cos(c)*x*.35),e.cyl(u,f,f*.9,g*.8,0,0,0,6),e.cyl(u,f*.9,.01,g*.2,0,g*.8,0,6),e.pop()}break;case"egg":for(let a=0;a<4;a++)e.loft(Ve(n,"#c8bca0"),[[Math.cos(a*1.7)*.6,0,Math.sin(a*1.7)*.6,.12,.12],[Math.cos(a*1.7)*.6,.12,Math.sin(a*1.7)*.6,.34,.34],[Math.cos(a*1.7)*.6,.42,Math.sin(a*1.7)*.6,.46,.46],[Math.cos(a*1.7)*.6,.8,Math.sin(a*1.7)*.6,.33,.33],[Math.cos(a*1.7)*.6,1.08,Math.sin(a*1.7)*.6,.1,.1],[Math.cos(a*1.7)*.6,1.1,Math.sin(a*1.7)*.6,.01,.01]],16);break;case"mushroom":for(let a=0;a<7;a++){let c=p(-1.2,1.2),g=p(-1.2,1.2),x=p(.35,2.2),f=Ve(n,["#8a5a3a","#a08a70","#7a4a5a"][Math.floor(i()*3)]),u=p(-.1,.1)*x;e.loft("#cfc4a8",[[c,0,g,x*.15,x*.15],[c+u*.3,x*.4,g,x*.09,x*.09],[c+u,x*.95,g,x*.08,x*.08]],10),e.loft(f,[[c+u,x*.9,g,x*.1,x*.1],[c+u,x*.84,g,x*.42,x*.42],[c+u,x*.92,g,x*.45,x*.45],[c+u,x*1.1,g,x*.33,x*.33],[c+u,x*1.2,g,x*.12,x*.12],[c+u,x*1.22,g,.02,.02]],16)}break;case"lichen":case"coral":for(let a=0;a<7;a++)n.t==="lichen"?e.ball(Ve(n,["#7a9a5a","#9a9a5a","#5a8a7a"][a%3]),p(.4,1),.07,p(.4,1),p(-2,2),.06,p(-1.4,1.4)):e.limb(Ve(n,["#b86a5a","#c89a6a"][a%2]),[p(-.6,.6),0,p(-.4,.4)],[p(-1.6,1.6),p(1,2.8),p(-1,1)],.16,.07,5);break;case"stalagmite":for(let a=0;a<3;a++){let c=p(.4,.9),g=p(1.4,4.4),x=p(-1,1),f=p(-1,1);e.loft("#81776b",[[x,-.2,f,c*1.5,c*1.4],[x,g*.12,f,c,c],[x+.05,g*.4,f,c*.62,c*.6],[x,g*.75,f+.04,c*.3,c*.3],[x,g,f,.05,.05]],14,{rough:.16,ph:a})}break;case"stalactite":{let a=s||10;for(let c=0;c<3;c++){let g=Math.min(p(1,3.6),a-6.5>1?a-6.5:1),x=p(.3,.7),f=p(-1,1),u=p(-1,1);e.loft("#81776b",[[f,a-g-.4,u,.03,.03],[f,a-g*.7,u+.03,x*.3,x*.3],[f,a-g*.3,u,x*.62,x*.6],[f,a+.6,u,x*1.4,x*1.3]],12,{rough:.15,ph:c})}break}case"plant":{let a=["#5c863f","#6c964b","#4d7642"];i()>.5&&(e.t=0,e.loft("#a5673f",[[0,-.1,0,.45,.45],[0,.5,0,.62,.62],[0,.75,0,.72,.72],[0,.85,0,.72,.72],[0,.8,0,.6,.6]],18,{open:1})),e.t=5;for(let c=0;c<(t?5:13);c++){let g=c*2.4,x=p(.4,1.3),f=p(.8,2.6),u=Ve(n,a[c%3]);t||e.limb(u,[0,.2,0],[Math.cos(g)*x,f,Math.sin(g)*x],.05,.02),e.leaf(u,1,Math.cos(g)*x,f,Math.sin(g)*x,1.3,1.3,g,-.6,c,0,0,0)}break}case"web":{let a=Math.min(s||10,12);for(let c=0;c<9;c++)e.limb("#c8c8c4",[p(-2.4,2.4),a-p(.2,1),p(-.5,.5)],[p(-2.4,2.4),a-p(3,7),p(-.6,1.4)],.025,.025,3);break}case"rubble":for(let a=0;a<13;a++){let c=p(.14,.8)*(a>8?.45:1);e.rock(at("#8a8376","#6a6056",i()),c,c*.72,c*.9,p(-1.8,1.8),c*.35,p(-1.8,1.8),Math.floor(i()*7))}break;case"bones":e.t=0;for(let a=0;a<(t?5:12);a++){let c=p(0,3.1),g=p(-1.1,1.1),x=p(-1.1,1.1),f=p(.25,.65),u=[g-Math.cos(c)*f,.08,x-Math.sin(c)*f],_=[g+Math.cos(c)*f,.1,x+Math.sin(c)*f];if(e.limb("#cfc5aa",u,_,.045,.04),!t)for(let y of[u,_])e.ball("#cfc5aa",.08,.07,.08,...y)}if(!t)for(let a=0;a<5;a++)e.push(-.5+a*.17,.12,-.6,0,1,0,1.4),e.ring("#cfc5aa",.3,.025,0,0,0,0,0,10),e.pop();ae(e,"skull",.1,.8,"#cfc5aa");break;case"corpse":e.push(0,.45,-2.7,0,1,Math.PI/2*.98),io(e,{skin:"#8a8472",cloth:["#4a4038","#5a3a30","#3a4048"][Math.floor(i()*3)],kind:"man",h:5.5}),e.pop();break;case"skeleton":e.push(0,.3,-2.7,0,1,Math.PI/2),io(e,{skin:"#d9d0b8",cloth:"#5a4a3a",bone:!0,kind:"skull",h:5.5}),e.pop();break;case"trash":for(let a=0;a<9;a++)e.box(["#6a5a44","#8a7a5a","#4a4038","#7a4a38","#8f8a7f"][a%5],p(.2,.9),p(.04,.2),p(.2,.8),p(-1.4,1.4),0,p(-1.4,1.4),0,p(0,3));break;case"coins":e.t=2,e.loft("#c89c34",[[0,0,0,1.1,1,.12],[0,.14,0,.75,.7,.1],[.05,.26,0,.3,.3,.1],[.05,.28,0,.04,.04]],18,{n:7});for(let a=0;a<(t?10:60);a++){let c=a*2.4,g=Math.sqrt(i())*1.4;e.cyl(i()>.25?"#d8ac3e":"#b8bcc2",.11,.11,.035,Math.cos(c)*g,Math.max(.01,.3-g*.26)+i()*.03,Math.sin(c)*g,9,p(-.5,.5),0,p(-.4,.4))}break;case"spike":for(let a=0;a<3;a++)e.limb("#5a5c60",[p(-.6,.6),0,p(-.6,.6)],[p(-.6,.6),p(1,1.8),p(-.6,.6)],.1,.01,4);break;default:e.box(h,1.5,1.5,1.5)}return e.geo()}function so(n,t,e,i,s,r){let o=n.t;n.t=6;for(let l=0;l<5;l++){let h=l*2.4,d=l?s*.5:0,p=r*(l?.62:1),m=t+Math.cos(h)*d,a=i+Math.sin(h)*d,c=Math.sin(h*2)*s*.3;n.loft(["#ffe2a0","#ff9a34","#ff7a1e","#ffb04a","#ff6a18"][l],[[m,e,a,s*.3,s*.3],[m,e+p*.2,a,s*.42,s*.42],[m+c*.5,e+p*.55,a,s*.24,s*.24],[m+c,e+p,a,.01,.01]],9)}n.t=o}var Xu={paint:["#9c3b26","#c08a2e","#2f5d72","#4d6b3a","#e8d9b4","#3a2820","#7a4a6a"],mosaic:["#a5402a","#d8a83a","#2a6a86","#3f7a58","#f0e6cc","#33272a","#7a5a8a"]};var m2={man:"man.kilt",woman:"woman.gown",priest:"man.robe.hat.staff",king:"man.robe.crown.staff",soldier:"man.armor.helm.spear.shield",thoth:"ibis.kilt.ankh",set:"set.kilt.was",heqet:"heqeti.kilt",demon:"demon.nude.wings",troll:"troll.straps.club",beastman:"jackal.kilt"},ie={quad(n,t,e,i,s={}){n.e(i,0,.42,.32,.14);for(let r of[-.26,-.14,.14,.25])n.f(i,[[r-.03,0],[r+.03,0],[r+.05,.4],[r-.05,.4]]);n.f(i,[[.2,.4],[.32,.4],[.42,.66],[.28,.68]]),n.f(i,[[.27,.58],[.38,.72],[.5,.62],[.48,.54]]),n.l(i,.03,[[-.3,.46],[-.42,.5],[-.46,s.tail||.3]])},ibis(n,t){n.e(t[4],-.02,.5,.24,.13),n.f(t[5],[[-.3,.45],[-.2,.56],[-.08,.46],[-.32,.36]]),n.l(t[4],.04,[[.18,.55],[.28,.72],[.22,.84]]),n.c(t[5],.23,.86,.05),n.l(t[5],.025,[[.26,.87],[.38,.82],[.42,.7]]),n.l(t[0],.02,[[-.02,.38],[-.02,.02],[.08,0]]),n.l(t[0],.02,[[.06,.38],[.08,.02],[.18,0]])},thoth(n,t,e){ie.beastman(n,t,e,"ibis")},priest(n,t){ie.man(n,t),n.f(t[4],[[-.17,.02],[.18,.02],[.11,.6],[-.11,.6]]),n.f(t[4],[[-.06,.92],[.06,.92],[.08,1.04],[-.08,1.04]]),n.l(t[1],.02,[[.36,.02],[.36,.98]])},woman(n,t){ie.man(n,t),n.f(t[2],[[-.14,.02],[.15,.02],[.09,.74],[-.09,.74]]),n.f(t[5],[[-.09,.66],[-.03,.66],[.02,.95],[-.09,.95]])},king(n,t){ie.man(n,t),n.f(t[6],[[-.18,.02],[.19,.02],[.13,.76],[-.13,.76]]),n.f(t[1],[[-.08,.92],[.08,.92],[.1,1.03],[.04,.97],[0,1.05],[-.04,.97],[-.1,1.03]]),n.l(t[1],.025,[[.36,.3],[.36,.9]]),n.c(t[1],.36,.92,.035)},soldier(n,t){ie.man(n,t,null,{nohair:!0}),n.f(t[1],[[-.12,.5],[.12,.5],[.15,.76],[-.15,.76]]),n.f(t[1],[[-.08,.86],[.08,.86],[.05,.96],[-.05,.96]]),n.l(t[0],.035,[[-.07,.98],[.02,1.02],[.08,.95]]),n.l(t[5],.018,[[.36,0],[.36,1.05]]),n.f(t[4],[[.33,1.02],[.39,1.02],[.36,1.12]]),n.e(t[0],-.18,.52,.13,.2),n.c(t[1],-.18,.52,.04)},baboon(n,t){n.e(t[1],-.04,.32,.2,.26),n.c(t[1],.04,.66,.15),n.f(t[0],[[.1,.58],[.28,.56],[.28,.66],[.12,.7]]),n.l(t[1],.06,[[.08,.45],[.18,.22],[.16,.02]]),n.l(t[1],.07,[[-.05,.14],[.12,.12],[.1,.02]]),n.c(t[5],.12,.7,.018),n.l(t[1],.025,[[-.2,.15],[-.36,.2],[-.38,.38]])},boar(n,t){ie.quad(n,t,null,t[5]),n.f(t[4],[[.47,.56],[.53,.68],[.49,.6]]),n.l(t[0],.03,[[-.2,.57],[.2,.57]])},lion(n,t){n.c(t[0],.32,.6,.16),ie.quad(n,t,null,t[1],{tail:.62})},jackal(n,t){ie.quad(n,t,null,t[5]),n.f(t[5],[[.3,.68],[.32,.82],[.37,.69]])},horse(n,t){ie.quad(n,t,null,t[4],{tail:.1}),n.f(t[5],[[.2,.5],[.27,.74],[.33,.7]])},goat(n,t){ie.quad(n,t,null,t[4]),n.l(t[5],.025,[[.36,.7],[.26,.84],[.34,.9]])},goatman(n,t,e){ie.beastman(n,t,e,"goat")},falcon(n,t){n.e(t[1],0,.4,.12,.28),n.c(t[4],.03,.72,.09),n.f(t[5],[[.1,.74],[.19,.69],[.1,.67]]),n.f(t[2],[[-.12,.5],[-.03,.5],[-.12,.04],[-.2,.06]]),n.l(t[0],.02,[[.03,.14],[.03,0]])},eagle(n,t){ie.falcon(n,t),n.f(t[1],[[-.05,.5],[-.5,.85],[-.4,.5]]),n.f(t[1],[[.05,.5],[.5,.85],[.4,.5]])},snake(n,t){let e=[];for(let i=0;i<22;i++)e.push([-.44+i*.037,.2+Math.sin(i*.85)*.12+(i>16?(i-16)*.07:0)]);n.l(t[3],.07,e),n.l(t[1],.02,e),n.e(t[3],.38,.66,.09,.055),n.c(t[0],.42,.68,.015)},croc(n,t){n.e(t[3],-.02,.22,.3,.09),n.f(t[3],[[.2,.3],[.5,.24],[.5,.18],[.2,.14]]),n.f(t[3],[[-.25,.28],[-.5,.12],[-.25,.15]]);for(let e of[-.18,.12])n.f(t[3],[[e,.2],[e+.1,.2],[e+.12,0],[e+.02,0]]);for(let e=0;e<9;e++)n.f(t[1],[[-.26+e*.05,.29],[-.235+e*.05,.35],[-.21+e*.05,.29]])},frog(n,t){n.e(t[3],0,.3,.24,.22),n.e(t[3],.02,.54,.2,.12),n.c(t[1],-.1,.65,.05),n.c(t[1],.14,.65,.05),n.l(t[3],.07,[[-.18,.3],[-.36,.22],[-.26,.03]]),n.l(t[3],.07,[[.18,.3],[.36,.22],[.26,.03]]),n.l(t[5],.012,[[-.12,.5],[.02,.47],[.16,.5]])},heqet(n,t,e){ie.beastman(n,t,e,"frog")},set(n,t,e){ie.beastman(n,t,e,"jackal")},demon(n,t){ie.man(n,t,null,{nohair:!0,skin:t[0],cloth:t[5]}),n.f(t[5],[[-.12,.74],[-.5,.98],[-.42,.55],[-.3,.62]]),n.f(t[5],[[.12,.74],[.5,.98],[.42,.55],[.3,.62]]),n.l(t[4],.025,[[-.04,.93],[-.12,1.04]]),n.l(t[4],.025,[[.04,.93],[.12,1.04]])},troll(n,t){ie.man(n,t,null,{skin:t[3],cloth:t[5]}),n.l(t[3],.035,[[.05,.87],[.17,.82]])},dragon(n,t){ie.snake(n,t),n.f(t[0],[[-.1,.3],[-.25,.9],[.05,.6],[.1,.3]]),n.f(t[0],[[.1,.3],[.05,.95],[.3,.6]])},spider(n,t){n.c(t[5],0,.5,.15),n.c(t[5],0,.72,.09);for(let e of[-1,1])for(let i=0;i<4;i++)n.l(t[5],.022,[[0,.55],[e*.28,.82-i*.16],[e*.44,.62-i*.2]])},skull(n,t){n.c(t[4],0,.56,.22),n.f(t[4],[[-.12,.28],[.12,.28],[.14,.42],[-.14,.42]]),n.c(t[5],-.09,.56,.06),n.c(t[5],.09,.56,.06),n.f(t[5],[[-.03,.42],[.03,.42],[0,.5]]);for(let e of[-.07,0,.07])n.l(t[5],.01,[[e,.28],[e,.37]])},sun(n,t){for(let e=0;e<16;e++){let i=e*Math.PI/8;n.f(t[1],[[Math.cos(i)*.42,.5+Math.sin(i)*.42],[Math.cos(i+.16)*.22,.5+Math.sin(i+.16)*.22],[Math.cos(i-.16)*.22,.5+Math.sin(i-.16)*.22]])}n.c(t[1],0,.5,.23),n.c(t[0],0,.5,.16)},moon(n,t){n.moon(t[4],0,.5,.3)},star(n,t,e){for(let i=0;i<7;i++){let s=i?e()*.9-.45:0,r=i?e()*.9+.05:.5,o=i?.07:.2,l=[];for(let h=0;h<10;h++)l.push([s+Math.cos(h*.628+1.57)*o*(h%2?.42:1),r+Math.sin(h*.628+1.57)*o*(h%2?.42:1)]);n.f(t[1],l)}},ship(n,t){n.f(t[5],[[-.45,.26],[-.32,.1],[.3,.1],[.46,.32],[.3,.24],[-.3,.24]]),n.l(t[5],.025,[[0,.2],[0,.95]]),n.f(t[4],[[-.26,.4],[.26,.4],[.2,.88],[-.2,.88]]),n.f(t[0],[[-.07,.4],[.07,.4],[.05,.88],[-.05,.88]]);for(let e=0;e<6;e++)n.l(t[5],.012,[[-.25+e*.1,.18],[-.31+e*.1,.02]]);ie.sea(n,t,null,.12)},sea(n,t,e,i=.5){for(let s=0;s<i*8;s++){let r=[];for(let o=0;o<=20;o++)r.push([-.5+o*.05,.04+s*.12+Math.sin(o*1.3+s)*.025]);n.l(t[2],.02,r)}if(i>.3)for(let[s,r]of[[-.2,.3],[.22,.42]])n.e(t[1],s,r,.1,.04),n.f(t[1],[[s-.08,r],[s-.16,r+.05],[s-.16,r-.05]])},tree(n,t){n.f(t[5],[[-.05,0],[.05,0],[.03,.5],[-.03,.5]]);for(let[e,i,s]of[[0,.72,.2],[-.18,.58,.15],[.18,.58,.15]])n.c(t[3],e,i,s);for(let[e,i]of[[-.1,.7],[.1,.62],[0,.82]])n.c(t[0],e,i,.025)},building(n,t){n.f(t[4],[[-.4,0],[.4,0],[.4,.06],[-.4,.06]]);for(let e=0;e<5;e++)n.f(t[4],[[-.36+e*.165,.06],[-.3+e*.165,.06],[-.3+e*.165,.56],[-.36+e*.165,.56]]);n.f(t[1],[[-.42,.56],[.42,.56],[.42,.64],[-.42,.64]]),n.f(t[0],[[-.42,.64],[.42,.64],[0,.86]])},book(n,t){n.f(t[4],[[-.3,.2],[.3,.2],[.3,.8],[-.3,.8]]),n.e(t[1],0,.82,.34,.05),n.e(t[1],0,.18,.34,.05);for(let e=0;e<6;e++)n.l(t[5],.012,[[-.22,.72-e*.09],[.16+e%3*.03,.72-e*.09]])},magic(n,t){n.o(t[1],0,.5,.38,.02),n.o(t[1],0,.5,.3,.012);let e=[];for(let i=0;i<=5;i++)e.push([Math.cos(i*2.513+1.57)*.3,.5+Math.sin(i*2.513+1.57)*.3]);n.l(t[2],.015,e),n.c(t[0],0,.5,.05)},feast(n,t){n.f(t[5],[[-.45,.34],[.45,.34],[.45,.4],[-.45,.4]]);for(let e of[-.38,.36])n.f(t[5],[[e-.02,0],[e+.03,0],[e+.03,.34],[e-.02,.34]]);n.f(t[1],[[-.3,.4],[-.18,.4],[-.15,.54],[-.33,.54]]),n.e(t[0],.02,.44,.12,.05),n.e(t[3],.28,.44,.08,.06);for(let e of[-.3,0,.3])n.c(t[0],e,.78,.07),n.f(t[2],[[e-.1,.5],[e+.1,.5],[e+.07,.7],[e-.07,.7]])},hand(n,t){n.f(t[0],[[-.13,.1],[.13,.1],[.15,.5],[-.15,.5]]);for(let e=0;e<4;e++)n.l(t[0],.055,[[-.11+e*.073,.5],[-.13+e*.086,.84-Math.abs(e-1.5)*.05]]);n.l(t[0],.06,[[.13,.3],[.28,.5]]),n.c(t[4],0,.33,.05)},geom(n,t){for(let e=0;e<4;e++)n.o(t[[0,1,2,3][e]],0,.5,.42-e*.1,.05);for(let e=0;e<8;e++){let i=e*.785;n.c(t[1],Math.cos(i)*.37,.5+Math.sin(i)*.37,.025)}},salamander(n,t,e,i){let s=i.tint||t[3];n.l(s,.06,[[-.46,.08],[-.3,.16],[-.12,.3]]),n.e(s,.02,.36,.2,.12),n.c(s,.24,.52,.1),n.e(s,.34,.5,.09,.055),n.c(t[1],.26,.57,.025);for(let r of[-.1,.12])n.l(s,.055,[[r,.32],[r+.1,.18],[r+.04,.02]]);n.l(s,.04,[[.14,.4],[.3,.3],[.36,.34]])},doors(n,t,e){n.f(t[1],[[-.42,0],[.42,0],[.42,.9],[-.42,.9]]);for(let i of[-.39,.02]){n.f(t[5],[[i,.02],[i+.37,.02],[i+.37,.84],[i,.84]]);for(let s=0;s<4;s++)for(let r=0;r<2;r++)n.c(t[1],i+.09+r*.19,.14+s*.2,.022)}n.f(t[1],[[-.5,.9],[.5,.9],[.44,1],[-.44,1]])},pyramid(n,t){n.f(t[1],[[-.5,0],[.5,0],[.17,.72],[-.17,.72]]);for(let e=1;e<9;e++){let i=e*.08,s=.5-i*.46;n.l(t[5],.008,[[-s,i],[s,i]])}n.f(t[4],[[-.1,.72],[.1,.72],[.1,.86],[-.1,.86]]),n.f(t[0],[[-.14,.86],[.14,.86],[0,.97]]),n.f(t[5],[[-.05,0],[.05,0],[.04,.14],[-.04,.14]])},columns(n,t){for(let e of[-.34,0,.34]){n.f(t[4],[[e-.07,.06],[e+.07,.06],[e+.06,.82],[e-.06,.82]]),n.f(t[2],[[e-.06,.82],[e+.06,.82],[e+.12,.93],[e-.12,.93]]);for(let i of[.2,.5,.76])n.l(t[0],.02,[[e-.065,i],[e+.065,i]])}n.f(t[1],[[-.5,.93],[.5,.93],[.5,1],[-.5,1]]),n.f(t[1],[[-.5,0],[.5,0],[.5,.06],[-.5,.06]])},throne(n,t){n.f(t[1],[[-.24,0],[.24,0],[.24,.34],[-.24,.34]]),n.f(t[1],[[-.24,.34],[-.12,.34],[-.12,.9],[-.24,.9]]),n.c(t[0],-.18,.94,.06),n.f(t[2],[[-.12,.34],[.26,.34],[.26,.42],[-.12,.42]]),n.c(t[1],.24,.46,.05)},cliff(n,t){n.f(t[5],[[-.5,0],[-.5,.8],[-.3,.75],[-.14,.9],[-.04,.5],[.05,.42],[.08,0]]),ie.sea(n,t,null,.14)},stairs(n,t){for(let e=0;e<9;e++)n.f(e%2?t[4]:t[1],[[-.45+e*.1,0],[-.35+e*.1,0],[-.35+e*.1,.08+e*.08],[-.45+e*.1,.08+e*.08]])},chariot(n,t){n.o(t[1],-.1,.2,.17,.035);for(let e=0;e<6;e++)n.l(t[1],.018,[[-.1,.2],[-.1+Math.cos(e*1.05)*.17,.2+Math.sin(e*1.05)*.17]]);n.f(t[0],[[-.34,.26],[.12,.26],[.16,.56],[-.02,.46],[-.3,.44]]),n.l(t[5],.025,[[.12,.3],[.48,.44]]),ie.fig(n,t,()=>.5,wn("ibis.kilt.was"),{s:.5,x:-.12,y:.42})},rays(n,t){for(let e=0;e<19;e++){let i=e*Math.PI/18;n.f(t[1],[[Math.cos(i)*.55,.45+Math.sin(i)*.55],[Math.cos(i+.06)*.16,.45+Math.sin(i+.06)*.16],[Math.cos(i-.06)*.16,.45+Math.sin(i-.06)*.16]])}},text(n,t,e){n.f(t[4],[[-.3,.08],[.3,.08],[.3,.92],[-.3,.92]]);for(let i=0;i<5;i++)for(let s=0;s<9;s++){let r=-.23+i*.115,o=.84-s*.085,l=Math.floor(e()*4);l===0?n.c(t[0],r,o,.022):l===1?n.l(t[5],.016,[[r-.03,o],[r,o+.03],[r+.03,o-.02]]):l===2?n.f(t[2],[[r-.025,o-.025],[r+.025,o-.025],[r,o+.03]]):n.l(t[5],.016,[[r,o-.03],[r,o+.03]])}},monster(n,t){n.e(t[6],-.05,.3,.28,.18),n.c(t[6],.24,.52,.16),n.f(t[5],[[.24,.48],[.48,.56],[.46,.42],[.28,.4]]);for(let e=0;e<4;e++)n.f(t[4],[[.32+e*.035,.46],[.34+e*.035,.52],[.36+e*.035,.46]]);for(let e of[-.22,-.08,.1,.2])n.l(t[6],.07,[[e,.24],[e+.02,.02]]);n.l(t[1],.03,[[.2,.66],[.14,.82]]),n.l(t[1],.03,[[.3,.66],[.34,.82]]),n.c(t[1],.28,.57,.025)},feather(n,t){n.f(t[4],[[-.03,.12],[-.2,.5],[-.14,.85],[0,.98],[.14,.85],[.2,.5],[.03,.12]]),n.l(t[5],.02,[[0,0],[0,.9]]);for(let e=0;e<7;e++)for(let i of[-1,1])n.l(t[2],.01,[[0,.25+e*.09],[i*.15,.35+e*.085]])},knot(n,t){for(let[e,i]of[[0,.68],[0,.32],[-.18,.5],[.18,.5]])n.o(t[2],e,i,.2,.07);n.o(t[1],0,.5,.46,.025),n.c(t[1],0,.5,.05)},face(n,t,e,i){let s=i.tags,r=i.tint||(s.has("troll")||s.has("warts")?"#7f9060":t[0]),o=s.has("brown")?"#6a4a2e":s.has("troll")?"#2a3a22":t[5];if(s.has("ringlets"))for(let l of[-1,1])for(let h=0;h<6;h++)n.o(o,l*(.34+h%2*.04),.72-h*.11,.065,.04);if(n.e(r,0,.52,.3,.4),n.f(o,[[-.31,.62],[-.28,.92],[0,1],[.28,.92],[.31,.62],[.2,.82],[0,.86],[-.2,.82]]),s.has("horned"))for(let l of[-1,1])n.f(t[4],[[l*.2,.86],[l*.46,1],[l*.27,.76]]);for(let l of[-1,1])n.e(t[4],l*.12,.62,.075,.038),n.c(t[5],l*.12,.62,.027),n.l(o,.03,[[l*.04,.69],[l*.2,.7]]),n.e(r,l*.31,.55,.04,.08);if(n.f(r,[[-.03,.62],[.03,.62],[.07,.42],[-.07,.42]]),n.l(t[5],.022,[[-.1,.3],[0,.32],[.1,.3]]),s.has("troll"))for(let l of[-1,1])n.f(t[4],[[l*.08,.29],[l*.13,.44],[l*.15,.29]]);if(s.has("warts"))for(let l=0;l<9;l++)n.c("#5a6a40",e()*.4-.2,.25+e()*.55,.022);(s.has("moustache")||s.has("beard")||s.has("dwarf"))&&n.f(o,[[-.22,.3],[0,.38],[.22,.3],[.02,.34]]),(s.has("beard")||s.has("dwarf"))&&n.f(o,[[-.26,.36],[-.12,.24],[0,.28],[.12,.24],[.26,.36],[.18,.06],[0,s.has("dwarf")?-.05:.04],[-.18,.06]])},nose(n,t){n.f(t[0],[[-.08,.9],[.08,.9],[.3,.24],[.14,.12],[0,.18],[-.14,.12],[-.3,.24]]),n.e(t[5],-.11,.2,.06,.035),n.e(t[5],.11,.2,.06,.035)},eyes(n,t){for(let e of[-.24,.24])n.e(t[4],e,.5,.2,.1),n.c(t[2],e,.5,.085),n.c(t[5],e,.5,.04),n.l(t[5],.03,[[e-.22,.5],[e,.62],[e+.22,.5]]),n.l(t[5],.025,[[e-.2,.7],[e+.2,.72]])},city(n,t){for(let e=0;e<9;e++){let i=-.5+e*.11,s=.25+e*7%5*.11;n.f(e%2?t[4]:t[1],[[i,0],[i+.1,0],[i+.1,s],[i,s]]),e%3===0&&n.f(t[0],[[i-.01,s],[i+.05,s+.14],[i+.11,s]]);for(let r=.08;r<s-.06;r+=.1)n.c(t[5],i+.05,r,.016)}},bridge(n,t){n.f(t[4],[[-.5,.42],[.5,.42],[.5,.54],[-.5,.54]]);for(let e of[-.3,0,.3])n.f(t[4],[[e-.17,0],[e-.13,0],[e-.13,.42],[e-.17,.42]]),n.o(t[5],e,.28,.11,.02);ie.sea(n,t,null,.16)},obelisk(n,t){n.f(t[1],[[-.09,0],[.09,0],[.055,.86],[0,.98],[-.055,.86]]);for(let e=0;e<8;e++)n.l(t[5],.012,[[-.03,.12+e*.09],[.03,.14+e*.09]])},ziggurat(n,t){for(let e=0;e<5;e++){let i=.5-e*.09,s=e*.17;n.f(e%2?t[4]:t[1],[[-i,s],[i,s],[i-.02,s+.17],[-i+.02,s+.17]])}n.f(t[5],[[-.05,0],[.05,0],[.03,.85],[-.03,.85]])},saucer(n,t){n.e("#151417",0,.55,.46,.16),n.e("#151417",0,.66,.22,.12);for(let e=-3;e<=3;e++)n.c(t[4],e*.12,.53,.028)},flower(n,t,e){n.l(t[3],.03,[[0,0],[.02,.6]]),n.e(t[3],-.1,.3,.12,.05),n.e(t[3],.12,.42,.12,.05);let i=[t[0],t[1],t[6]][Math.floor(e()*3)];for(let s=0;s<8;s++)n.c(i,.02+Math.cos(s*.785)*.14,.72+Math.sin(s*.785)*.14,.07);n.c(t[1],.02,.72,.08)},vine(n,t){let e=[];for(let i=0;i<=24;i++)e.push([-.48+i*.04,.5+Math.sin(i*.6)*.25]);n.l(t[3],.035,e);for(let i=2;i<24;i+=3)n.e(t[3],e[i][0],e[i][1]+.09,.06,.035),n.c(t[6],e[i][0]+.03,e[i][1]-.08,.035)},tentacle(n,t){for(let e of[-1,0,1]){let i=e*.22,s=0;for(let r=0;r<12;r++){let o=i+Math.sin(r*.6+e*2)*.055,l=s+.075;n.l(t[6],.12-r*.008,[[i,s],[o,l]]),i=o,s=l}}},squid(n,t){n.e(t[6],0,.72,.17,.24);for(let e of[-1,1])n.c(t[4],e*.09,.6,.055),n.c(t[5],e*.09,.6,.025);for(let e=0;e<6;e++){let i=-.2+e*.08;n.l(t[6],.04,[[i*.6,.52],[i,.3],[i*1.6+.05,.14],[i*2,.02]])}},bee(n,t){n.e(t[1],0,.46,.22,.15);for(let e of[-.08,.04])n.l(t[5],.05,[[e,.32],[e,.6]]);n.c(t[5],.25,.5,.09),n.e(t[4],-.08,.7,.16,.09),n.e(t[4],.12,.72,.14,.08),n.f(t[5],[[-.22,.5],[-.34,.44],[-.22,.4]])},scorpion(n,t){n.e(t[5],0,.3,.18,.09),n.l(t[5],.05,[[-.16,.32],[-.34,.44],[-.32,.72],[-.14,.8]]),n.f(t[0],[[-.14,.83],[-.04,.76],[-.15,.75]]);for(let e of[.42,.22])n.l(t[5],.035,[[.14,e],[.3,e+.08],[.4,e+.02]]),n.c(t[5],.43,e+.02,.05);for(let e=0;e<4;e++)n.l(t[5],.02,[[-.1+e*.07,.26],[-.16+e*.1,.04]])},bat(n,t){n.e(t[5],0,.5,.07,.13),n.c(t[5],0,.66,.065);for(let e of[-1,1])n.f(t[5],[[e*.04,.58],[e*.46,.82],[e*.4,.48],[e*.3,.56],[e*.22,.4],[e*.13,.5],[e*.04,.4]]),n.f(t[5],[[e*.02,.7],[e*.08,.8],[e*.07,.68]])},mushroom(n,t){for(let[e,i,s]of[[-.2,.45,.17],[.14,.72,.24],[.34,.26,.1]]){n.f(t[4],[[e-.03,0],[e+.03,0],[e+.025,i],[e-.025,i]]),n.f(t[0],[[e-s,i-.02],[e-s*.6,i+.14],[e,i+.2],[e+s*.6,i+.14],[e+s,i-.02]]);for(let r=-1;r<2;r++)n.c(t[4],e+r*s*.45,i+.08-Math.abs(r)*.03,.02)}},sarcophagus(n,t){n.f(t[1],[[-.4,0],[.4,0],[.38,.26],[-.38,.26]]),n.f(t[2],[[-.42,.26],[.42,.26],[.4,.34],[-.4,.34]]),n.e(t[4],0,.42,.34,.08),n.c(t[0],.28,.47,.07);for(let e=-3;e<=3;e++)n.l(t[5],.012,[[e*.1,.04],[e*.1,.22]])},elephant(n,t,e,i){n.e(t[6],-.06,.42,.28,.2),n.c(t[6],.24,.56,.16),n.e(t[4],.15,.56,.07,.13),n.l(t[6],.08,[[.34,.54],[.42,.36],[.4,.14],[.47,.1]]),n.l(t[4],.03,[[.33,.46],[.46,.36]]);for(let s of[-.27,-.13,.07,.19])n.f(t[6],[[s-.05,0],[s+.05,0],[s+.05,.4],[s-.05,.4]]);n.c(t[5],.29,.62,.018),i.tags.has("rider")&&ie.fig(n,t,e,wn("man.kilt.spear.sit"),{s:.42,x:-.08,y:.5})},pool(n,t){n.e(t[1],0,.16,.48,.13),n.e(t[2],0,.17,.41,.09),n.l(t[4],.012,[[-.2,.17],[-.05,.2],[.1,.16],[.24,.19]])},stalagmite(n,t){for(let[e,i]of[[-.3,.55],[-.08,.85],[.17,.42],[.33,.68]])n.f("#8a7a66",[[e-.09,0],[e+.09,0],[e+.01,i]])},geyser(n,t){n.f(t[5],[[-.25,0],[.25,0],[.1,.14],[-.1,.14]]);for(let e=-3;e<=3;e++)n.l(t[4],.045,[[e*.025,.14],[e*.07,.7],[e*.14,.92-Math.abs(e)*.06],[e*.17,.72]])},block(n,t){n.f(t[1],[[-.3,.06],[.3,.06],[.3,.5],[-.3,.5]]),n.l(t[5],.012,[[-.3,.42],[.3,.42]]);for(let e of[-.24,0,.24])n.c(t[5],e,.03,.045);n.l(t[5],.018,[[.3,.34],[.5,.42]])},butterfly(n,t,e){let i=[t[0],t[1],t[2],t[6]][Math.floor(e()*4)],s=.3+e()*.4;for(let r of[-1,1])n.e(i,r*.17,s+.12,.17,.14),n.e(i,r*.13,s-.11,.12,.1),n.c(t[4],r*.2,s+.14,.04),n.l(t[5],.012,[[0,s+.18],[r*.1,s+.34]]);n.e(t[5],0,s,.03,.17)},helmet(n,t){n.f(t[1],[[-.3,.4],[-.26,.75],[0,.9],[.26,.75],[.3,.4],[.2,.4],[.16,.58],[.03,.58],[.02,.34],[-.02,.34],[-.03,.58],[-.16,.58],[-.2,.4]]);for(let e=0;e<9;e++)n.l(t[0],.05,[[-.18+e*.045,.84+Math.sin(e/8*3.14)*.06],[-.26+e*.065,.96+Math.sin(e/8*3.14)*.1]])},cathead(n,t,e,i){let s=i.tint||t[5];n.e(s,0,.44,.3,.28);for(let r of[-1,1])n.f(s,[[r*.1,.66],[r*.32,1],[r*.3,.52]]),n.e(t[1],r*.12,.48,.08,.05),n.e(t[5],r*.12,.48,.02,.048),n.l(t[4],.008,[[r*.08,.32],[r*.42,.36]]),n.l(t[4],.008,[[r*.08,.3],[r*.4,.25]]),n.c(t[1],r*.31,.34,.03);n.f(t[0],[[-.04,.36],[.04,.36],[0,.31]]),n.f(s,[[-.18,.02],[.18,.02],[.14,.2],[-.14,.2]]),n.f(t[1],[[-.2,.16],[.2,.16],[.16,.22],[-.16,.22]])},sethead(n,t,e,i){ie.fig(n,t,e,wn("set.bust"),{s:2.4,x:-.1,y:-1.35})},crochead(n,t){n.f(t[3],[[-.38,.3],[-.3,.72],[-.05,.66],[.46,.7],[.48,.58],[-.02,.5]]),n.f(t[3],[[-.38,.3],[-.02,.46],[.44,.24],[.42,.16],[-.3,.2]]);for(let e=0;e<6;e++)n.f(t[4],[[.06+e*.065,.53],[.09+e*.065,.44],[.12+e*.065,.54]]),n.f(t[4],[[.04+e*.06,.42-e*.03],[.07+e*.06,.49-e*.03],[.1+e*.06,.39-e*.03]]);n.c(t[1],-.18,.65,.06),n.c(t[5],-.17,.65,.025)},dragonhead(n,t,e,i){let s=i.tint||t[0];n.l(s,.16,[[-.3,0],[-.3,.3],[-.14,.52],[.02,.62]]),n.f(s,[[-.1,.76],[.1,.76],[.46,.62],[.44,.54],[.1,.56],[-.04,.5]]),n.f(s,[[0,.52],[.4,.42],[.38,.36],[-.04,.44]]),n.l(t[1],.03,[[-.02,.74],[-.2,.96]]),n.l(t[1],.03,[[.06,.74],[-.06,1]]),n.c(t[1],.08,.69,.028);for(let r=0;r<4;r++)n.f(t[4],[[.14+r*.08,.56],[.16+r*.08,.5],[.19+r*.08,.56]])},setbeast(n,t){ie.quad(n,t,null,t[0],{tail:.84}),n.f(t[0],[[.28,.68],[.26,.9],[.34,.9],[.35,.7]]),n.l(t[0],.05,[[.46,.62],[.56,.52]])},serpent(n,t,e,i){let s=[];for(let l=0;l<24;l++)s.push([-.46+l*.036,.25+Math.sin(l*.7)*.14+Math.max(0,l-16)*.055]);let r=i.tint||t[3];n.l(r,.11,s),n.l(t[1],.025,s);let o=s[23];n.e(r,o[0]+.04,o[1]+.02,.11,.07),n.c(t[1],o[0]+.07,o[1]+.05,.018),n.l(t[0],.012,[[o[0]+.14,o[1]],[o[0]+.2,o[1]-.04]]),i.tags.has("dead")&&n.l(t[0],.05,[[o[0]-.02,o[1]-.14],[o[0]+.08,o[1]+.14]])},ouroboros(n,t){let e=[];for(let i=0;i<=30;i++){let s=-1.3+i*.2;e.push([Math.cos(s)*.4,.5+Math.sin(s)*.4])}n.l(t[3],.12,e),n.l(t[1],.025,e),n.e(t[3],.14,.11,.1,.08),n.c(t[1],.17,.13,.02)},maw(n,t){n.e(t[6],0,.5,.48,.46),n.e("#1a0808",0,.4,.34,.26);for(let e=0;e<9;e++){let i=-.3+e*.075;n.f(t[4],[[i-.035,.6-Math.abs(i)*.4],[i+.035,.6-Math.abs(i)*.4],[i,.42]]),n.f(t[4],[[i-.035,.18+Math.abs(i)*.3],[i+.035,.18+Math.abs(i)*.3],[i,.34]])}for(let e of[-1,1])n.e(t[1],e*.18,.76,.1,.07),n.c(t[5],e*.18,.76,.035)},bull(n,t,e,i){n.e(i.tint||t[5],-.04,.4,.32,.19),ie.quad(n,t,null,i.tint||t[5]);for(let s of[.74,.76])n.l(t[4],.03,[[.4,.68],[.5,s+.06],[.44,s+.14]])},crab(n,t,e,i){let s=i.tint||t[0];n.e(s,0,.36,.24,.15);for(let r of[-1,1]){n.l(s,.05,[[r*.2,.44],[r*.4,.56],[r*.34,.72]]),n.o(s,r*.33,.78,.07,.045);for(let o=0;o<3;o++)n.l(s,.03,[[r*.18,.32-o*.05],[r*.34,.3-o*.08],[r*.4,.12-o*.05]]);n.c(t[5],r*.07,.53,.03)}},fish(n,t,e,i){let s=i.tint||t[1],r=.3+e()*.4;n.e(s,.03,r,.3,.14),n.f(s,[[-.24,r],[-.46,r+.16],[-.46,r-.16]]),n.c(t[5],.22,r+.04,.025);for(let o=0;o<4;o++)n.o(t[0],-.12+o*.08,r,.04,.01)},scales(n,t,e,i){let s=i.tint||t[1];n.l(s,.035,[[0,0],[0,.86]]),n.l(s,.03,[[-.34,.8],[.34,.8]]),n.c(s,0,.9,.05);for(let r of[-1,1])n.l(s,.012,[[r*.34,.8],[r*.46,.46]]),n.l(s,.012,[[r*.34,.8],[r*.22,.46]]),n.f(s,[[r*.48,.46],[r*.2,.46],[r*.27,.38],[r*.41,.38]]);n.f(s,[[-.14,0],[.14,0],[.06,.06],[-.06,.06]])},weapons(n,t,e){for(let i=0;i<4;i++){let s=-.36+i*.24;n.l(t[5],.022,[[s-.06,.1],[s+.06,.86]]),n.f(t[5],i%2?[[s+.02,.84],[s+.15,.8],[s+.1,.64],[s+.04,.72]]:[[s+.03,.86],[s+.07,1],[s+.1,.85]])}},crossed(n,t){for(let e of[-1,1])n.l(t[5],.045,[[-e*.34,.08],[e*.34,.9]]),n.f(t[1],[[e*.28,.86],[e*.46,1],[e*.4,.78]]),n.l(t[1],.035,[[-e*.34,.24],[-e*.18,.1]])},worm(n,t){let e=[];for(let i=0;i<20;i++)e.push([-.42+i*.042,.2+Math.sin(i*.5)*.1+(i>13?(i-13)*.06:0)]);for(let i=0;i<20;i++)n.c(i%2?"#c8a890":"#b8947c",e[i][0],e[i][1],.075);n.e("#3a1010",e[19][0]+.03,e[19][1]+.02,.05,.065)},monkey(n,t){n.e(t[5],-.02,.36,.13,.18),n.c(t[5],.06,.62,.11),n.c(t[0],.1,.61,.065),n.l(t[5],.045,[[.04,.46],[.24,.5],[.32,.66]]),n.l(t[5],.045,[[-.06,.24],[.14,.14],[.1,0]]),n.l(t[5],.03,[[-.12,.26],[-.34,.2],[-.38,.42],[-.26,.46]])},canopy(n,t){for(let e of[-.4,.4])n.l(t[1],.025,[[e,0],[e,.84]]);n.f(t[0],[[-.48,.84],[.48,.84],[.3,.96],[-.3,.96]])},bird(n,t,e){let i=.4+e()*.35,s=[t[0],t[1],t[2],t[3],t[5]][Math.floor(e()*5)];n.e(s,0,i,.2,.09),n.c(s,.2,i+.08,.07),n.f(t[1],[[.26,i+.1],[.38,i+.06],[.25,i+.04]]),n.f(s,[[-.05,i+.05],[-.26,i+.34],[.1,i+.06]]),n.f(s,[[-.16,i],[-.38,i-.1],[-.36,i+.04]])},cat(n,t,e,i){let s=i.tint||t[5];n.e(s,-.08,.26,.2,.24),n.e(s,.06,.42,.11,.28),n.c(s,.1,.74,.12);for(let r of[.02,.16])n.f(s,[[r-.05,.8],[r+.02,.98],[r+.07,.8]]);n.l(s,.06,[[.1,.42],[.14,.04]]),n.l(s,.04,[[-.2,.1],[-.36,.06],[-.4,.2]]),n.c(t[1],.15,.76,.022)},dog(n,t){ie.cat(n,t,null,{})},cobra(n,t,e,i){let s=i.tint||t[3];n.l(s,.09,[[-.4,.08],[-.2,.04],[0,.12],[.08,.34],[.04,.56]]),n.e(s,.04,.68,.17,.22),n.e(s,.12,.86,.1,.07),n.c(t[1],.15,.88,.02);for(let r=0;r<5;r++)n.l(t[1],.018,[[-.06,.5+r*.08],[.14,.5+r*.08]])},panther(n,t){ie.quad(n,t,null,t[5],{tail:.66})},antelope(n,t){ie.quad(n,t,null,t[0]),n.l(t[5],.02,[[.4,.7],[.3,.98]]),n.l(t[5],.02,[[.44,.7],[.4,1]])},lizard(n,t,e,i){let s=i.tint||t[3];n.l(s,.05,[[-.48,.3],[-.3,.18],[-.12,.26]]),n.e(s,.06,.28,.22,.09),n.e(s,.34,.34,.12,.07),n.c(t[1],.37,.37,.018);for(let r of[-.08,.18])n.l(s,.04,[[r,.28],[r-.08,.12],[r-.02,.02]]),n.l(s,.04,[[r,.28],[r+.1,.14],[r+.16,.04]])},ankh(n,t){n.o(t[1],0,.72,.16,.09),n.l(t[1],.09,[[0,.56],[0,.04]]),n.l(t[1],.09,[[-.24,.5],[.24,.5]])},was(n,t){n.l(t[1],.05,[[0,.08],[0,.84],[.12,.94],[.24,.86]]),n.l(t[1],.035,[[-.06,0],[0,.1],[.06,0]])},fig:Yu};var rh={man:"#a9582f",woman:"#d59a5c",troll:"#6f8a4a",heqeti:"#5c8a52",horned:"#8a93a8",demon:"#8a2f2a",goblin:"#8a8a3c",lizard:"#56803e",frog:"#5c8a52",ibis:"#8a5a3a",kaliyani:"#b07a58",varuda:"#8a5a30",dwarf:"#c07a52",boarhead:"#8a6450",snakehead:"#7a9a50"};function Yu(n,t,e,i,s={}){let r=er(i),o=P=>i.tags.has(P),l=pl(i),h=(s.s||1)/7.2,d=s.x||0,p=s.y||0,m=r.lie,a=(P,k)=>m?[d+(k-3)*h,p+(.5-P*.6)*h]:[d+P*h,p+k*h],c=P=>a(P[0],P[1]),g=(P,k)=>n.f(P,k.map(c)),x=(P,k,ot)=>n.l(P,k*h,ot.map(c)),f=(P,k,ot,bt)=>{let gt=a(k,ot);n.c(P,gt[0],gt[1],bt*h)},u=(P,k,ot,bt,gt)=>{let qt=a(k,ot);n.e(P,qt[0],qt[1],(m?gt:bt)*h,(m?bt:gt)*h)},_=i.head,y=o("black")&&_==="boar"?t[5]:rh[_]||rh.man,v="#2a1c14",A="#f1e9d4",M="#dcae3c",T=i.colour||{robe:A,gown:"#e7dcc4",toga:"#efe8d8",armor:"#b8862e",uniform:"#5a6a8a",cloak:"#3f6a44",wrap:"#e6ddc4",rags:"#8a7452",apron:"#6a4a2e"}[l]||A,E=T===A?t[0]:M,b=r.hip,w=r.S,S=r.lean,L=S+.1,N=w+.82,H=(P,k)=>{let ot=S+k*.55,bt=gt=>[gt[0]+k*gt[2]*Math.max(0,1-Math.abs(gt[0]-S))*.75,gt[1]];return[[ot,w-.08],bt(P.elbow),bt(P.hand)]},V=H(r.A,-1),D=H(r.B,1),X=V[2],G=D[2],$=P=>{let k=l==="robe"||l==="uniform"||l==="cloak"||l==="wrap";x(k?T:y,.3,[P[0],P[1]]),x(k&&l!=="robe"?T:y,.23,[P[1],P[2]]),l==="robe"&&x(T,.44,[P[1],[P[1][0]*.5+P[2][0]*.5,P[1][1]*.5+P[2][1]*.5]]),f(y,P[2][0],P[2][1],.16),k||x(M,.27,[[P[1][0]*.2+P[2][0]*.8,P[1][1]*.2+P[2][1]*.8],[P[1][0]*.1+P[2][0]*.9,P[1][1]*.1+P[2][1]*.9]])},F=(P,k)=>[[k*.12,b],[P.knee[0]+k*.1,P.knee[1]],[P.foot[0]+k*.1,P.foot[1]]],Z=(P,k)=>{let ot=F(P,k),bt=l==="uniform"?T:y;x(bt,.46,[ot[0],ot[1]]),x(bt,.3,[ot[1],ot[2]]),g(y,[[ot[2][0]-.18,ot[2][1]+.1],[ot[2][0]+.55,ot[2][1]-.14],[ot[2][0]-.18,ot[2][1]-.16]]),l==="armor"&&x(E,.34,[ot[1],ot[2]])};if(o("wings")||_==="demon"||_==="varuda"||o("fly"))for(let P of[-1,1])g(_==="varuda"?M:v,[[S+P*.3,w-.2],[S+P*2.3,w+1.7],[S+P*2.5,w+.2],[S+P*1.7,w-.2],[S+P*1.8,w-1.3],[S+P*.9,w-.8],[S+P*.3,w-1.4]]);(l==="cloak"||o("cloak"))&&g(l==="cloak"?T:"#3f6a44",[[S-.5,w+.1],[S+.3,w+.1],[-.2,.6],[-1.15,.4]]),r.seat==="chair"&&(g(M,[[-1.1,0],[.5,0],[.5,b-.2],[-1.1,b-.2]]),g(M,[[-1.1,b-.2],[-.65,b-.2],[-.65,b+(o("throne")?3.2:1.2)],[-1.1,b+(o("throne")?3.2:1.2)]]),g(t[2],[[-.65,b-.2],[.8,b-.2],[.8,b+.08],[-.65,b+.08]])),$(V);let nt=l==="robe"||l==="gown"||l==="toga"||l==="cloak";l!=="wrap"&&(r.seat==="cross"?(u(y,0,.45,1.35,.34),u(l==="kilt"?T:y,0,.7,.75,.32)):(Z(r.a,-1),Z(r.b,1)));let et=l==="kilt"||l==="nude"||l==="rags"||l==="straps"||l==="apron"||l==="bust";g(et?y:T,[[S-.72,w],[S-.25,w+.18],[S+.25,w+.18],[S+.72,w],[S+.42,b+.9],[.4,b+.35],[.48,b-.1],[-.42,b-.1],[-.36,b+.35],[S-.38,b+.9]]),_==="woman"&&l==="nude"&&f(y,S+.35,w-.5,.2);let rt=!r.seat&&!o("kneel")&&!o("bow")&&!o("crouch"),it=(P,k)=>{for(let[ot,bt]of[[r.a,-1],[r.b,1]]){let gt=F(ot,bt);x(P,k,[gt[0],[gt[0][0]+(gt[1][0]-gt[0][0])*.75,gt[0][1]+(gt[1][1]-gt[0][1])*.75]])}};if(l==="kilt"||l==="rags"||l==="armor"||l==="straps"||l==="apron"){let P=b-1.05;if(rt?g(T,l==="rags"?[[-.5,b+.15],[.52,b+.15],[.7,P+.2],[.4,P+.55],[.15,P],[-.15,P+.5],[-.6,P+.1]]:[[-.48,b+.15],[.5,b+.15],[Math.max(.75,r.b.knee[0]+.35),P],[-.66,P]]):it(T,.6),x(E,.2,[[-.48,b+.1],[.5,b+.1]]),rt&&l==="kilt"&&g(E,[[.05,b+.1],[.4,b+.1],[.55,P-.05],[.2,P-.05]]),l==="armor"){for(let k=0;k<6;k++)x(k%2?M:t[0],.14,[[-.42+k*.17,b],[-.5+k*.21,P+.25]]);f(M,S+.05,w-.55,.2)}l==="straps"&&(x(v,.13,[[S-.6,w],[.4,b+.1]]),x(v,.13,[[S+.6,w],[-.4,b+.1]]))}if(nt){if(rt)g(T,[[-.45,b+.3],[.45,b+.3],[Math.max(.6,r.b.foot[0]+(l==="gown"?.15:.35)),.2],[l==="gown"?-.4:-.75,.2]]);else{it(T,.72);for(let[P,k]of[[r.a,-1],[r.b,1]]){let ot=F(P,k);x(T,.6,[ot[1],[ot[2][0],ot[2][1]+.15]])}}x(E,.18,[[-.45,b+.2],[.46,b+.2]]),l==="toga"&&(x(t[0],.26,[[S+.6,w],[-.35,b+.2]]),x(t[0],.2,[[S+.55,w],[S+.7,b-1.3]])),l==="robe"&&x(E,.18,[[S,w],[.1,rt?.25:b]])}if(l==="wrap"){rt?g(T,[[-.5,w-.4],[.55,w-.4],[.3,.5],[.6,.05],[-.35,.05]]):it(T,.7);for(let P=.7;P<w-.2;P+=.42)(rt||P>b)&&x("#9a8c6a",.06,[[-.38,P],[.42,P+.16]])}if(l==="bust"&&g(M,[[-.9,b+.9],[.9,b+.9],[.8,b+.6],[-.8,b+.6]]),(et||l==="gown")&&(x(M,.2,[[S-.42,w+.05],[S,w-.3],[S+.42,w+.05]]),x(t[2],.1,[[S-.5,w-.05],[S,w-.48],[S+.5,w-.05]])),_==="kaliyani"||o("fourarm"))for(let P of[-1,1])x(y,.24,[[S+P*.4,w-.7],[S+P*1.4,w-1.2],[S+P*1.5,w-.2]]),f(y,S+P*1.5,w-.1,.16);o("headless")?f(t[0],L-.1,w+.3,.18):g2({F:g,L:x,C:f,E:u},t,i,L,N,y,T,s),$(D),x2({F:g,L:x,C:f,E:u},t,i,X,G,r,T)}function g2({F:n,L:t,C:e,E:i},s,r,o,l,h,d,p){let m=M=>r.tags.has(M),a=r.head,c="#241712",g="#f1e9d4",x="#dcae3c",f=M=>o+M,u=M=>l+M,_=M=>M.map(([T,E])=>[o+T,l+E]);t(h,.34,_([[-.1,-.75],[-.02,-.35]]));let y=(M,T)=>{i(g,f(M),u(T),.14,.075),e(c,f(M+.03),u(T),.058),t(c,.05,_([[M-.2,T+.01],[M+.15,T+.07]]))},v=()=>{i(h,f(0),u(0),.42,.5),n(h,_([[.34,.18],[.62,-.1],[.34,-.14]])),t(c,.05,_([[.2,-.27],[.38,-.25]])),y(.14,.08)},A=r.has("nemes","helm","crown","pschent","hat","cap","turban","veil");if(a==="ibis")n("#3a4a5a",_([[-.5,.1],[-.05,.35],[.02,-.95],[-.55,-.8]])),e(g,f(.02),u(.08),.36),t(c,.2,_([[.26,.14],[.7,.05]])),t(c,.14,_([[.7,.05],[1.02,-.3]])),t(c,.08,_([[1.02,-.3],[1.14,-.66]])),e(x,f(.14),u(.18),.08),e(c,f(.16),u(.18),.045);else if(a==="jackal"||a==="set"){let M=a==="set"?"#8a3a24":"#26201e";n("#2a5a78",_([[-.5,.1],[0,.3],[.02,-.9],[-.55,-.75]])),e(M,f(0),u(.02),.38),n(M,_([[.2,.2],[1.05,-.08],[1,-.24],[.2,-.3]]));for(let T of[-.22,.06])n(M,_(a==="set"?[[T-.06,.28],[T-.12,1.05],[T+.2,1.05],[T+.16,.3]]:[[T-.1,.26],[T,.95],[T+.16,.3]]));y(.14,.08)}else if(a==="baboon")i("#7a6a58",f(-.14),u(-.1),.5,.58),e("#8a6a50",f(.04),u(.06),.36),n(h,_([[.2,.12],[.8,-.06],[.76,-.3],[.18,-.32]])),e(c,f(.74),u(-.08),.045),y(.16,.14);else if(a==="lion"){for(let M=0;M<14;M++)e("#a8742c",f(Math.cos(M*.449)*.46),u(Math.sin(M*.449)*.52),.2);e("#cf9a44",f(.02),u(0),.42),i("#e8c884",f(.36),u(-.16),.28,.2),e(c,f(.6),u(-.08),.07),y(.12,.12);for(let M of[-.2,.24])e("#cf9a44",f(M),u(.48),.12)}else if(a==="falcon"||a==="varuda"){let M=a==="varuda"?"#2f5f9a":"#7a5230";if(n("#2a5a78",_([[-.48,.08],[0,.3],[0,-.9],[-.55,-.75]])),e(M,f(0),u(.05),.4),i(g,f(.12),u(-.14),.24,.18),n("#d8a83a",_([[.34,.18],[.78,-.02],[.66,-.34],[.56,-.08],[.34,-.08]])),y(.12,.12),a==="varuda")for(let T=0;T<4;T++)t(M,.1,_([[-.1-T*.1,.36-T*.05],[-.35-T*.24,.8-T*.15]]))}else if(a==="frog"||a==="heqeti")i(h,f(.1),u(-.08),.62,.36),e(h,f(.08),u(.32),.2),e(x,f(.1),u(.34),.13),i(c,f(.12),u(.34),.09,.04),t(c,.06,_([[-.1,-.18],[.4,-.24],[.7,-.12]]));else if(a==="cat"){e(c,f(0),u(0),.38),i(c,f(.3),u(-.14),.2,.16);for(let M of[-.2,.14])n(c,_([[M-.14,.24],[M,.86],[M+.16,.28]]));i(x,f(.16),u(.08),.13,.08),i(c,f(.18),u(.08),.035,.075),e(x,f(-.14),u(-.3),.07)}else if(a==="cobra"||a==="snakehead")i(a==="cobra"?"#4a7a3a":h,f(-.14),u(-.2),.5,.66),i(h===rh.man?"#5c8a52":h,f(.2),u(.06),.46,.28),y(.32,.12),t("#a02a2a",.045,_([[.66,-.02],[.98,-.14],[1.1,-.06]]));else if(a==="lizard"||a==="croc"||a==="kaliyani")if(a==="kaliyani"){n(h,_([[-.3,-.4],[-.45,.25],[-.2,.62],[.35,.55],[.62,.1],[.2,-.45]]));for(let[M,T]of[[0,.28],[.3,.3],[-.02,.06],[.34,.08]])e(x,f(M),u(T),.085),e(c,f(M),u(T),.035);t(c,.05,_([[.3,-.14],[.48,-.1]]))}else{e(h,f(0),u(0),.38),n(h,_([[.1,.28],[1.12,.02],[1.1,-.2],[.1,-.34]])),t(c,.05,_([[.3,-.14],[1.1,-.1]]));for(let M=0;M<5;M++)n(g,_([[.42+M*.13,-.11],[.47+M*.13,-.23],[.52+M*.13,-.11]]));y(.1,.14)}else if(a==="boar"||a==="boarhead")e(h,f(0),u(0),.42),n(h,_([[.18,.2],[.82,-.06],[.82,-.36],[.16,-.36]])),i("#b07a6a",f(.82),u(-.2),.09,.17),n(g,_([[.5,-.28],[.66,.02],[.66,-.28]])),n(h,_([[-.28,.28],[-.32,.82],[.04,.38]])),y(.14,.12);else if(a==="troll"){i(h,f(0),u(-.04),.46,.54),n(h,_([[.3,.18],[.92,-.22],[.34,-.2]])),n(h,_([[-.1,-.4],[.6,-.44],[.4,-.7],[-.1,-.64]])),n(g,_([[.34,-.46],[.44,-.18],[.52,-.46]])),n(h,_([[-.3,.05],[-.82,.36],[-.3,-.22]])),y(.14,.14);for(let M=0;M<6;M++)t("#26341f",.12,_([[-.2-M*.02,.42-M*.08],[-.6-M*.05,.25-M*.22]]))}else if(a==="goblin")i(h,f(0),u(0),.44,.44),n(h,_([[-.3,.1],[-.95,.5],[-.36,-.18]])),n(h,_([[.34,.14],[.74,-.14],[.34,-.14]])),y(.14,.1),t(c,.05,_([[.1,-.26],[.42,-.22]]));else if(a==="horned"||a==="demon"){i(h,f(0),u(0),.36,.56),n(h,_([[.28,.1],[.52,-.14],[.28,-.14]]));for(let[M,T]of[[-.14,-.62],[.18,.5]])t("#d8ccaa",.13,_([[M,.42],[M+T*.4,.86],[M+T,1.02]]));y(.12,.1),t(c,.045,_([[.14,-.3],[.34,-.28]]))}else if(a==="horse"||a==="goat"){let M=a==="horse"?"#8a5a34":"#d8ccb0";t(M,.5,_([[-.1,-.4],[.02,.1]])),n(M,_([[-.2,.3],[.3,.34],[.86,-.3],[.6,-.44],[-.1,-.16]])),n(M,_([[-.16,.3],[-.12,.76],[.08,.36]])),a==="goat"&&(t(c,.1,_([[.04,.34],[-.3,.84],[-.62,.7]])),n(M,_([[.55,-.4],[.6,-.74],[.72,-.36]]))),y(.14,.12)}else if(a==="hood")n(d,_([[-.6,-.9],[-.55,.3],[-.1,.68],[.45,.46],[.56,-.2],[.3,-.6],[.5,-.9]])),i("#15100e",f(.2),u(-.02),.26,.36);else if(a==="knight")n("#a8b0ba",_([[-.46,-.55],[-.44,.4],[0,.62],[.46,.4],[.52,-.55]])),t(c,.09,_([[0,.06],[.5,.04]])),t(c,.06,_([[.26,.04],[.28,-.42]]));else{let M=a==="woman",T=m("redhair")?"#a8441c":(m("white")&&a==="man",c);M&&!A&&n(T,_([[-.1,.55],[-.55,.25],[-.62,-.85],[-.16,-.85],[-.1,-.1]])),v(),!m("bald")&&!A&&n(T,_(M?[[-.46,-.05],[-.36,.48],[.06,.62],[.4,.34],[.1,.28],[-.12,-.05]]:[[-.46,-.14],[-.38,.42],[.06,.58],[.38,.36],[.04,.28],[-.16,-.14]])),m("hair")&&n(T,_([[-.42,.3],[-.66,-1.05],[-.2,-.95],[-.1,.1]])),(m("beard")||a==="dwarf")&&n(a==="dwarf"?"#8a3a1e":"#6a5a48",_([[-.04,-.2],[.44,-.26],[.36,a==="dwarf"?-1.35:-.82],[.06,a==="dwarf"?-1.1:-.7]])),m("patch")&&(e(c,f(.14),u(.08),.13),t(c,.05,_([[-.34,.3],[.44,-.02]])))}if(m("hat")&&(n(g,_([[-.36,.34],[.36,.34],[.3,1.2],[-.3,1.2]])),t(x,.09,_([[-.36,.4],[.36,.4]]))),m("pschent")&&(n("#a03426",_([[-.46,.2],[.4,.36],[.36,.66],[-.3,.72],[-.42,1.3],[-.62,1.26]])),n(g,_([[-.28,.66],[.28,.6],[.12,1.3],[.06,1.55],[-.12,1.5],[-.2,1.1]]))),m("nemes")){n(x,_([[-.02,.6],[.4,.34],[.02,.3],[-.06,-.9],[-.55,-.85],[-.56,.2],[-.36,.52]]));for(let M=0;M<5;M++)t("#2a5a86",.07,_([[-.54,.24-M*.24],[-.1,.2-M*.24]]))}if(m("disc"))if(e("#c8402a",f(-.05),u(1.05),.42),a==="ibis")t(x,.12,_([[-.66,1.16],[-.4,.72],[-.05,.6],[.3,.72],[.56,1.16]]));else for(let M=0;M<12;M++)t(x,.05,_([[-.05+Math.cos(M*.524)*.46,1.05+Math.sin(M*.524)*.46],[-.05+Math.cos(M*.524)*.6,1.05+Math.sin(M*.524)*.6]]));if(m("horns")&&(t(x,.13,_([[-.2,.44],[-.54,.92],[-.4,1.5]])),t(x,.13,_([[.2,.44],[.54,.92],[.4,1.5]])),e("#c8402a",f(0),u(1),.3)),m("feather")&&(i(g,f(-.14),u(1.05),.2,.66),t(x,.05,_([[-.1,.42],[-.14,1.6]]))),m("crown")&&n(x,_([[-.42,.34],[.42,.34],[.5,.95],[.24,.62],[.05,1.05],[-.14,.62],[-.46,.95]])),m("helm")&&a!=="knight"&&n("#c09038",_([[-.5,-.2],[-.46,.42],[0,.66],[.44,.4],[.46,.2],[.1,.24],[-.14,-.3]])),m("crest"))for(let M=0;M<8;M++)t("#a03026",.11,_([[.3-M*.1,.58-Math.abs(M-3)*.025],[.36-M*.14,.98-Math.abs(M-3)*.05]]));if(m("laurel"))for(let M=0;M<7;M++)i("#4f7a34",f(-.4+M*.13),u(.4+Math.sin(M/6*3.14)*.14),.11,.055);if(m("cap")&&n("#3f6a3a",_([[-.44,.3],[.42,.34],[.16,.7],[-.5,.94],[-.34,.56]])),m("turban")&&(i(d,f(-.02),u(.52),.48,.3),e(x,f(.36),u(.54),.09)),m("veil")&&n(g,_([[.1,.6],[-.5,.3],[-.72,-1],[-.3,-.9],[-.2,.2]])),m("anktop")&&(t(x,.1,_([[0,.55],[0,1.15]])),t(x,.1,_([[-.24,.95],[.24,.95]])),i(x,f(0),u(1.34),.14,.2),i(d,f(0),u(1.34),.05,.1)),m("ibishat")&&(e(g,f(-.02),u(.76),.22),t(c,.09,_([[.12,.8],[.48,.66],[.54,.42]]))),m("rays"))for(let M=0;M<11;M++){let T=M*.31;t(x,.09,_([[Math.cos(T)*.7,Math.sin(T)*.8+.1],[Math.cos(T)*1.5,Math.sin(T)*1.7+.1]]))}}function x2({F:n,L:t,C:e,E:i},s,r,o,l,h,d){let p=v=>r.tags.has(v),m="#241712",a="#6a4426",c="#dcae3c",g="#aab0b8",x="#f1e9d4",f=r.has("spear","staff","was","glaive","trident"),u=[(o[0]+l[0])/2,(o[1]+l[1])/2],_=(v,A)=>t(a,.11,[[v[0],.1],[v[0],A]]);if(p("spear")||p("glaive")||p("trident")){let v=h.seat?5.2:6.7;if(_(o,v),p("trident"))for(let A of[-.25,0,.25])t(g,.09,[[o[0],v],[o[0]+A,v+.2],[o[0]+A,v+.65]]);else n(g,[[o[0]-.2,v],[o[0],v+.8],[o[0]+.2,v],[o[0],v-.12]])}if(p("staff")&&(_(o,6.4),e(c,o[0],6.55,.2)),p("was")&&(_(o,6),t(c,.14,[[o[0],6],[o[0]+.34,6.3],[o[0]+.54,6.05]]),t(c,.08,[[o[0]-.2,0],[o[0],.4],[o[0]+.2,0]])),p("ankh")){let v=f||p("raise")?l:r.has("book","scroll")?o:l;t(c,.14,[[v[0],v[1]-.55],[v[0],v[1]+.12]]),t(c,.14,[[v[0]-.3,v[1]+.08],[v[0]+.3,v[1]+.08]]),i(c,v[0],v[1]+.42,.21,.3),i(d,v[0],v[1]+.42,.08,.15)}if(p("book")){let v=p("write")||h.seat?u:l;n(x,[[v[0]-.5,v[1]+.05],[v[0]+.5,v[1]-.08],[v[0]+.55,v[1]+.5],[v[0]-.45,v[1]+.62]]);for(let A=1;A<4;A++)t(m,.045,[[v[0]-.34,v[1]+.06+A*.13],[v[0]+.38,v[1]-.06+A*.13]])}if(p("write")&&t(x,.1,[[o[0]+.05,o[1]-.15],[o[0]-.35,o[1]+.85]]),p("scroll")){let v=f?l:o;t(x,.28,[[v[0]-.45,v[1]+.02],[v[0]+.5,v[1]+.14]]),e(a,v[0]-.5,v[1]+.01,.13),e(a,v[0]+.55,v[1]+.15,.13)}if(p("flail")){let v=l;t(c,.09,[v,[v[0],v[1]+.85]]);for(let A of[0,.14,.28])t(c,.07,[[v[0],v[1]+.85],[v[0]+.4+A,v[1]+.25+A]]);p("wrap")&&t(c,.1,[o,[o[0],o[1]+.75],[o[0]-.35,o[1]+.9]])}if(p("whip")){let v=[];for(let A=0;A<=10;A++)v.push([o[0]+A*.12+Math.sin(A*.8)*.25,o[1]-A*.2]);t(a,.09,v)}let y=(v,A)=>{n(g,[[v[0]-.1,v[1]+.1],[v[0]+.12,v[1]+.06],[v[0]+.12+A*.35,v[1]+A]]),t(c,.1,[[v[0]-.26,v[1]+.16],[v[0]+.3,v[1]+.02]])};if(p("sword")&&y(o,1.8),p("dagger")&&y(o,.8),p("hammer")&&(t(a,.13,[[o[0]-.1,o[1]-.5],[o[0]+.2,o[1]+1]]),n(g,[[o[0]-.25,o[1]+1],[o[0]+.6,o[1]+.75],[o[0]+.7,o[1]+1.25],[o[0]-.15,o[1]+1.5]])),p("axe")&&(t(a,.12,[[o[0]-.25,o[1]-1.1],[o[0]+.3,o[1]+1.4]]),n(g,[[o[0]+.2,o[1]+1.45],[o[0]+.9,o[1]+1.7],[o[0]+.85,o[1]+.7],[o[0]+.14,o[1]+1]])),p("pick")&&(t(a,.12,[[o[0]-.25,o[1]-.9],[o[0]+.2,o[1]+1]]),t(g,.13,[[o[0]-.5,o[1]+.7],[o[0]+.2,o[1]+1.05],[o[0]+.9,o[1]+.6]])),p("club")&&n(a,[[o[0]-.1,o[1]-.2],[o[0]+.12,o[1]-.2],[o[0]+.65,o[1]+1.7],[o[0]+.35,o[1]+2],[o[0]+.05,o[1]+1.75]]),p("wand")&&(t(c,.1,[o,[o[0]+.9,o[1]+.25]]),e(x,o[0]+1,o[1]+.28,.13)),p("shield")&&(i(a,l[0]+.1,l[1]-.2,.62,.95),i(c,l[0]+.1,l[1]-.2,.48,.78),i("#a03426",l[0]+.1,l[1]-.2,.34,.58),e(c,l[0]+.1,l[1]-.2,.16)),p("bowl")&&n(c,[[u[0]-.42,u[1]+.4],[u[0]+.5,u[1]+.4],[u[0]+.24,u[1]+.02],[u[0]-.16,u[1]+.02]]),p("jewels")){t(c,.14,[[u[0]-.35,u[1]+.1],[u[0]+.45,u[1]+.1]]);for(let v=0;v<6;v++)e(["#c01828","#2a60c0","#1e9050"][v%3],u[0]-.25+v%4*.2,u[1]+.28+(v>3)*.17,.11)}if(p("orb")&&(e("#e88030",u[0]+.05,u[1]+.38,.32),e("#ffd8a0",u[0]-.03,u[1]+.46,.1)),p("scales")){t(c,.08,[o,l]);for(let v of[o,l]){for(let A of[-.25,.25])t(c,.035,[v,[v[0]+A,v[1]-.8]]);t(c,.1,[[v[0]-.34,v[1]-.82],[v[0]+.34,v[1]-.82]])}}if(p("compass"))for(let v of[-.35,.35])t(c,.09,[[o[0],o[1]+.5],[o[0]+v,o[1]-.5]]);if(p("lyre")){for(let v of[-1,1])t(c,.13,[[l[0]+v*.15,l[1]-.4],[l[0]+v*.55,l[1]+.2],[l[0]+v*.35,l[1]+.85]]);t(a,.13,[[l[0]-.45,l[1]+.7],[l[0]+.45,l[1]+.7]]);for(let v=-1;v<2;v++)t(x,.025,[[l[0]+v*.15,l[1]-.35],[l[0]+v*.15,l[1]+.7]])}(p("lantern")||p("torch"))&&(t(a,.08,[o,[o[0]+.2,o[1]+.55]]),i("#ffb040",o[0]+.24,o[1]+.85,.22,.34),i("#ffe890",o[0]+.24,o[1]+.78,.1,.18)),p("rose")&&(t("#4a7a30",.06,[o,[o[0]+.25,o[1]+.8]]),e("#a0182c",o[0]+.27,o[1]+.9,.2),e("#d03048",o[0]+.25,o[1]+.92,.09)),p("sack")&&(i("#8a6a40",h.lean-.85,h.S-.2,.6,.72),t(a,.09,[[h.lean-.5,h.S+.25],l]))}var _2=new Set(["ship","sea","building","feast","snake","croc","boar","lion","jackal","horse","goat","dragon","geom","magic","sun","star","serpent","columns","pyramid","city","bridge","saucer","vine","chariot","weapons","eyes","sarcophagus","pool","bull","setbeast","lizard","elephant","rays","doors","cliff","stairs","ziggurat"]),qu={gold:["#d9b25a","#a8772c"],sky:["#a8c8d0","#b89a5c"],swamp:["#8aa080","#3f6a58"],black:["#1e1a20","#3a3038"],tomb:["#c2985c","#6a4a30"],lapis:["#24457a","#1a2c52"],ruin:["#cbb48a","#8a7454"],hall:["#d8c49a","#8a5a40"],plain:["#e2d3ac","#a8885a"],field:["#b4ccc4","#7a8a40"],stone:["#978a74","#978a74"],red:["#9a3a26","#4a2018"],sunset:["#e09050","#6a3a30"],cliff:["#a8c0cc","#8a7a60"],cave:["#5a4638","#2e241c"],sea:["#7aa8b8","#245a78"],night:["#1c2448","#2c2a20"],desert:["#b8d0d4","#d0a860"],city:["#c4b494","#8a7454"],white:["#ece4d0","#b0a080"],yellow:["#e0c060","#a87830"],jungle:["#5a7a50","#2e4a28"],snow:["#c8d4dc","#f0f0ec"],full:["#dccba0","#8a6a44"]};function y2(n,t,e,i,s,r){let[o,l]=qu[t]||qu.plain,h=n.createLinearGradient(0,0,0,i);h.addColorStop(0,o),h.addColorStop(1,o),n.fillStyle=h,n.fillRect(0,0,e,i);let d=(a,c)=>{n.fillStyle=c,n.fillRect(0,i*a,e,i*(1-a))},p=(a,c,g,x)=>{n.fillStyle=x,n.beginPath(),n.arc(a,c,g,0,7),n.fill()},m=(a,c,g,x,f=i*.82)=>{n.fillStyle=x,n.beginPath(),n.moveTo(a-c,f),n.lineTo(a,f-g),n.lineTo(a+c,f),n.fill()};if(t==="gold"){n.strokeStyle="rgba(255,236,170,.28)",n.lineWidth=i*.025;for(let a=0;a<=20;a++){let c=Math.PI*a/20;n.beginPath(),n.moveTo(e/2,i*.7),n.lineTo(e/2+Math.cos(c)*e,i*.7-Math.sin(c)*e),n.stroke()}}if(t==="night"||t==="lapis"||t==="black")for(let a=0;a<e*i/1800;a++)p(s()*e,s()*i*.75,i*(.002+s()*.006),t==="black"?"rgba(200,190,220,.25)":"#e8cc70");if(t==="sky"||t==="field"||t==="desert"||t==="cliff")for(let a=0;a<6;a++){let c=s()*e,g=s()*i*.3+i*.1;n.fillStyle="rgba(245,240,230,.55)";for(let x=0;x<4;x++)n.beginPath(),n.ellipse(c+x*i*.05,g+x%2*i*.015,i*.07,i*.025,0,0,7),n.fill()}if(t==="sunset"&&p(e*.5,i*.62,i*.2,"#f4c860"),t==="desert")for(let a=0;a<4;a++)m(s()*e,i*.2,i*(.14+s()*.16),"#c8984c");if(t==="snow")for(let a=0;a<7;a++){let c=a*e/6,g=i*(.25+s()*.2);m(c,i*.3,g,"#8a9aac"),m(c,i*.09,g*.3,"#f4f4f0",i*.82-g*.7)}if(t==="field"||t==="swamp"||t==="jungle")for(let a=0;a<e/12;a++){let c=s()*e,g=i*(t==="jungle"?.3+s()*.6:.7+s()*.2);n.strokeStyle=a%3?"#55803a":"#8a9a48",n.lineWidth=Math.max(1,i*.008),n.beginPath(),n.moveTo(c,g+i*.12),n.quadraticCurveTo(c+i*.02,g,c+i*(s()-.5)*.1,g-i*.06),n.stroke(),t==="jungle"&&p(c,g-i*.06,i*.025,"#3f6a30")}if(t==="swamp"||t==="sea")for(let a=i*.72;a<i;a+=i*.05){n.strokeStyle="rgba(220,235,235,.5)",n.lineWidth=Math.max(1,i*.008),n.beginPath();for(let c=0;c<=e;c+=6)n.lineTo(c,a+Math.sin(c*.07+a)*i*.012);n.stroke()}if(t==="hall"||t==="ruin")for(let a=i*.2;a<e;a+=i*.55){let c=t==="ruin"?i*(.2+s()*.45):i*.14;n.fillStyle=t==="ruin"?"#a8926c":"#b88a5a",n.fillRect(a,c,i*.09,i-c),t==="hall"&&(n.fillStyle="#2f5d72",n.fillRect(a-i*.025,c,i*.14,i*.05))}if(t==="city")for(let a=0;a<e;a+=i*.16){let c=i*(.2+s()*.3);n.fillStyle=s()<.5?"#a8946e":"#98805a",n.fillRect(a,i*.82-c,i*.13,c)}if(t==="cave")for(let a=0;a<e/22;a++){let c=s()*e,g=i*(.02+s()*.04);n.fillStyle="#2c221a",n.beginPath(),n.moveTo(c-g,0),n.lineTo(c,i*(.05+s()*.22)),n.lineTo(c+g,0),n.fill()}t==="cliff"&&(n.fillStyle="#7a6448",n.beginPath(),n.moveTo(e,i),n.lineTo(e,i*.2),n.lineTo(e*.82,i*.3),n.lineTo(e*.72,i),n.fill()),t!=="stone"&&d(.86,l)}function $u(n,t,e){let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d"),r=Sn(n.s*7+3),o=(Xu[n.k]||Xu.paint).slice(),l=n.k==="relief",h=n.k==="graffiti",d=(n.g?n.g.split(" "):(n.m||[]).map(E=>m2[E]||(ie[E]?`#${E}`:null)).filter(Boolean).flatMap(E=>E[0]==="#"?[E]:[`${E}*${1+Math.floor(r()*2)}`])).map(wn);d.length||(d=(h?["man.kilt.spear","#geom"]:["man.robe.hat.offer","woman.gown.offer","man.kilt","man.armor.helm.spear"]).map(wn));let p=(E,b,w,S,L=0)=>{let N=Math.cos(L),H=Math.sin(L),V=Z=>[E+(Z[0]*N-(Z[1]-.5)*H)*w*S,b-((Z[1]-.5)*N+Z[0]*H+.5)*w],D=(Z,nt)=>{s.beginPath(),Z.forEach((et,rt)=>{let it=V(et);rt?s.lineTo(it[0],it[1]):s.moveTo(it[0],it[1])}),nt&&s.closePath()},X=Math.max(1,w*.008),G=(Z,nt)=>{if(h)return nt(Z);l?(s.save(),s.translate(X*1.5,X*1.5),nt("rgba(28,20,14,.8)"),s.restore(),s.save(),s.translate(-X,-X),nt("rgba(255,246,222,.75)"),s.restore(),nt("#a89a82")):nt(Z)},$=Math.max(.8,w*.005),F={f:(Z,nt)=>G(Z,et=>{s.fillStyle=et,D(nt,!0),s.fill(),l||(s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=$,s.stroke())}),l:(Z,nt,et)=>G(Z,rt=>{if(s.strokeStyle=rt,s.lineWidth=Math.max(1,nt*w),s.lineJoin=s.lineCap="round",D(et),!l&&!h&&nt*w>3){let it=s.lineWidth;s.strokeStyle="rgba(40,24,16,.6)",s.lineWidth=it+$*2,s.stroke(),s.strokeStyle=rt,s.lineWidth=it}s.stroke()}),e:(Z,nt,et,rt,it)=>G(Z,P=>{let k=V([nt,et]);s.fillStyle=P,s.beginPath(),s.ellipse(k[0],k[1],Math.abs(rt)*w,Math.abs(it)*w,-L*S,0,7),s.fill(),!l&&rt*w>4&&(s.strokeStyle="rgba(40,24,16,.7)",s.lineWidth=$,s.stroke())}),o:(Z,nt,et,rt,it)=>G(Z,P=>{let k=V([nt,et]);s.strokeStyle=P,s.lineWidth=it*w,s.beginPath(),s.arc(k[0],k[1],rt*w,0,7),s.stroke()})};return F.c=(Z,nt,et,rt)=>F.e(Z,nt,et,rt,rt),F.moon=(Z,nt,et,rt)=>{let it=[];for(let P=0;P<=12;P++){let k=-1.9+P*.317;it.push([nt+Math.cos(k)*rt,et+Math.sin(k)*rt])}for(let P=12;P>=0;P--){let k=-1.9+P*.317;it.push([nt+Math.cos(k)*rt*.55-rt*.12,et+Math.sin(k)*rt*.85])}F.f(Z,it)},F},m=(E,b,w,S,L)=>{if(E.creature){let N=S*6*E.scale,H=o.slice();E.colour&&(H[3]=E.colour,H[5]=E.colour,H[1]=E.has("gold")?E.colour:H[1]);let V=p(b,w,N,L,E.has("fall","fallen")?1.9:0),D=E.head==="ibis"&&E.has("rays")?(ie.rays(V,H,r),"ibis"):E.head;if((ie[D]||ie.geom)(V,H,r,{tags:E.tags,tint:E.colour}),E.has("club")&&V.l(H[5],.07,[[.16,.45],[.42,.86]]),E.has("smash")&&(V.l(H[1],.07,[[.04,.56],[.3,.8],[.34,.98]]),V.c(H[1],.34,.98,.07)),E.has("wings"))for(let X of[-1,1])V.f(H[1],[[X*.05,.5],[X*.55,.95],[X*.45,.5]]);E.has("rider")&&ie.fig(V,o,r,wn("man.kilt.spear.sit"),{s:.4,x:-.05,y:.4})}else{let N=S*7.2*E.scale;Yu(p(b,w,N,L),o,r,E)}};if(h){s.lineCap="round";let E=4+Math.floor(t/90);for(let w=0;w<E;w++){let S=r()*t*.75+8,L=r()*e*.8+e*.12,N=e*(.035+r()*.03);s.strokeStyle=["rgba(236,226,200,.7)","rgba(30,22,16,.75)","rgba(150,48,32,.75)"][Math.floor(r()*3)],s.lineWidth=Math.max(1.4,N*.14);let H=3+Math.floor(r()*8);for(let V=0;V<H;V++){s.beginPath();let D=2+Math.floor(r()*3);s.moveTo(S+r()*N*.3,L);for(let X=0;X<D;X++)s.lineTo(S+r()*N*.75,L-r()*N*1.5);s.stroke(),S+=N}}let b=d.slice(0,3);if(b.forEach((w,S)=>m(w,t*(S+.5)/b.length,e*.94,Math.min(e/12,t/b.length/7),1)),n.bl){s.fillStyle="rgba(14,12,12,.9)";for(let w=0;w<40;w++)s.beginPath(),s.ellipse(t*(.5+(r()-.5)*.6),e*(.45+(r()-.5)*.5),e*(.02+r()*.09),e*(.01+r()*.05),r()*3,0,7),s.fill()}return i}let a=Math.max(5,Math.min(t,e)*.055);l?(s.fillStyle="#978a74",s.fillRect(0,0,t,e)):y2(s,n.bg||["plain","tomb","sky"][Math.floor(r()*3)],t,e,r,o);let c=[];for(let E of d)for(let b=0;b<Math.min(E.n,14);b++)c.push({f:E,at:E.at==null?null:E.at,wide:E.creature?(_2.has(E.head)?6.2:4.6)*E.scale:(er(E).lie?6.4:E.has("throne","sit")?3.8:E.has("dance","walk","stab","kneel")?3.4:2.7)*E.scale,tall:E.creature?6*E.scale:(er(E).lie?3:7.2)*E.scale});let g=[t-2*a,e-2*a],x=Math.max(...c.map(E=>E.tall),6),f=c.reduce((E,b)=>E+b.wide,0),u=c.length>7&&x<8&&t<f*g[1]/x*.8,_=u?2:1,y=g[1]/_,v=f;for(;g[0]*_*.98/v<y*.6/x;){let E=c.length-1;for(;E>=0&&!c.some((b,w)=>w<E&&b.f===c[E].f);)E--;if(E<0)break;v-=c[E].wide,c.splice(E,1)}let A=Math.min(y*.96/x,g[0]*_*.98/v);if((u?[c.filter((E,b)=>b%2===0),c.filter((E,b)=>b%2)]:[c]).forEach((E,b)=>{let w=a+(b+1)*y-y*.03,S=Math.max(...E.map(it=>it.f.scale)),L=E.filter(it=>it.at==null&&it.f.scale===S&&S>1),N=E.filter(it=>it.at!=null),H=E.filter(it=>it.at==null&&!L.includes(it)),V;if(L.length){let it=H.filter((k,ot)=>ot%2===0),P=H.filter((k,ot)=>ot%2);V=[...it,...L,...P]}else V=H;let D=N.map(it=>[a+it.at*g[0]-it.wide*A/2,a+it.at*g[0]+it.wide*A/2]).sort((it,P)=>it[0]-P[0]),X=[],G=a;for(let[it,P]of D)it-G>A&&X.push([G,it]),G=Math.max(G,P);t-a-G>A&&X.push([G,t-a]),X.length||(X=[[a,t-a]]);let $=X.reduce((it,[P,k])=>it+k-P,0),F=V.reduce((it,P)=>it+P.wide*A,0),Z=Math.max(0,($-F)/Math.max(1,V.length)),nt=0,et=X[0][0];for(let it of V){let P=it.wide*A+Z;for(;nt<X.length-1&&et+P*.6>X[nt][1];)et=X[++nt][0];it.x=et+P/2,et+=P,F>$&&(et-=(F-$)/V.length)}for(let it of N)it.x=a+it.at*g[0];let rt=L.length?L.reduce((it,P)=>it+P.x,0)/L.length:N.length?N.reduce((it,P)=>P.f.scale>it.f.scale?P:it,N[0]).x:t/2;l||(s.fillStyle="rgba(60,36,20,.55)",s.fillRect(0,w,t,Math.max(2,y*.012)));for(let it of[...E].sort((P,k)=>k.f.scale-P.f.scale)){let P=it.x<rt-2?1:it.x>rt+2?-1:1,k=it.f.has("fly")?y*.2*(1+r()*.6):(it.f.has("rider"),0);if(m(it.f,it.x,w-k,A,P),!l&&it.f.scale>1.2){s.fillStyle=o[5];let bt=it.x+it.wide*A*.5;for(let gt=0;gt<4;gt++){let qt=w-it.tall*A*.9+gt*y*.045,ve=y*.026;[()=>s.fillRect(bt,qt,ve,ve*.5),()=>{s.beginPath(),s.arc(bt+ve/2,qt,ve/2,0,7),s.fill()},()=>{s.beginPath(),s.moveTo(bt,qt+ve),s.lineTo(bt+ve/2,qt),s.lineTo(bt+ve,qt+ve),s.fill()}][Math.floor(r()*3)]()}}}}),l)s.strokeStyle="rgba(30,22,14,.55)",s.lineWidth=a,s.strokeRect(a/2,a/2,t-a,e-a),s.strokeStyle="rgba(255,240,215,.35)",s.lineWidth=a*.3,s.strokeRect(a,a,t-2*a,e-2*a);else{s.strokeStyle=o[2],s.lineWidth=a,s.strokeRect(a/2,a/2,t-a,e-a),s.fillStyle=o[1];for(let E=a;E<t-a;E+=a)s.beginPath(),s.moveTo(E,a-1),s.lineTo(E+a/2,1),s.lineTo(E+a,a-1),s.fill(),s.beginPath(),s.moveTo(E,e-1),s.lineTo(E+a/2,e-a+1),s.lineTo(E+a,e-1),s.fill();s.strokeStyle=o[0],s.lineWidth=Math.max(1.5,a*.14),s.strokeRect(a,a,t-2*a,e-2*a)}if(n.k==="tapestry"){for(let E=0;E<t;E+=3)s.fillStyle=`rgba(30,16,10,${.08+r()*.08})`,s.fillRect(E,0,1,e);for(let E=0;E<e;E+=4)s.fillStyle="rgba(255,230,200,.07)",s.fillRect(0,E,t,1);s.clearRect(0,e-a*.5,t,a*.5),s.fillStyle=o[1];for(let E=2;E<t;E+=7)s.fillRect(E,e-a*.55,3,a*.55)}if(n.k==="mosaic"){let E=Math.max(3,Math.round(Math.min(t,e)/120)),b=s.getImageData(0,0,t,e),w=b.data;for(let S=0;S<e;S+=E){let L=S/E%2*(E>>1);for(let N=-L;N<t;N+=E){let H=(Math.min(e-1,S+(E>>1))*t+Math.max(0,Math.min(t-1,N+(E>>1))))*4,V=.86+r()*.28,D=w[H]*V,X=w[H+1]*V,G=w[H+2]*V;for(let $=S;$<Math.min(e,S+E);$++)for(let F=Math.max(0,N);F<Math.min(t,N+E);F++){let Z=($*t+F)*4,nt=$===S||F===N?.66:1;w[Z]=D*nt,w[Z+1]=X*nt,w[Z+2]=G*nt}}}s.putImageData(b,0,0)}for(let E=0;E<26;E++)s.fillStyle=`rgba(${l?"40,32,24":"70,54,36"},${.03+r()*.06})`,s.beginPath(),s.ellipse(r()*t,r()*e,r()*e*.3,r()*e*.2,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";let T=n.o?26:l?0:5;for(let E=0;E<T;E++){let b=r()<(n.o?.5:.8),w=r()*t,S=b?r()<.5?r()*e*.08:e-r()*e*.12:r()*e,L=e*(n.o?.03+r()*.11:.01+r()*.045);s.beginPath();for(let N=0;N<6.28;N+=.5)s.lineTo(w+Math.cos(N)*L*(.6+r()*.6),S+Math.sin(N)*L*(.6+r()*.6));s.fill()}return n.f===2&&(s.globalCompositeOperation="destination-in",s.beginPath(),s.arc(t/2,e/2,Math.min(t,e)/2-1,0,7),s.fill()),s.globalCompositeOperation="source-over",i}var Ov=Object.keys(ie);var ir=2,gl=class{constructor(t,e,i){this.L=t,this.groups=[],this.R=Sn(Date.now()%1e9);let s=this.R,r=h=>{let d=h.match(/^(.*)-(\d+)/);return d?[d[1],+d[2]]:["",0]},o=t.rooms.map(h=>r(h.id)),l=[];for(let h of e){let d=t.rooms.filter((p,m)=>h.e.some(([a,c,g])=>o[m][0]===String(a)&&o[m][1]>=c&&o[m][1]<=g));d.length&&h.g.length&&l.push([h,d])}for(let[h,d]of l){let p=Math.min(4,1+Math.round(d.length/14));for(let m=0;m<p&&this.groups.length<16;m++)this.spawn(h.g[Math.floor(s()*h.g.length)],d)}}spawn(t,e){let i=this.R,s=this.L,r=[];for(let o of t)for(let l=0;l<Math.min(o.c,6)&&r.length<8;l++)r.push({u:o,s:{S:.72,M:1,L:1.5}[o.s]*(.95+i()*.1),seed:Math.floor(i()*4)});if(r.length)for(let o=0;o<12;o++){let l=e[Math.floor(i()*e.length)],h=s.settle(l.cx??l.x,l.y,l.cz??l.z,12);if(!(!h||r.some(d=>d.u.w)!==!!(s.at(h.p,h.x,h.z).f&1)&&o<11)){this.groups.push({p:h.p,x:h.x,z:h.z,y:h.y,yaw:i()*6,trail:[[h.x,h.y,h.z]],path:null,wait:i()*4,mem:r,name:t.map(d=>d.n.replace(/\\/g,"").trim()).join(", "),sp:r.some(d=>/zomb|jelly|golem|plant/.test(d.u.a))?2.6:4.6,fly:r[0].u.f});return}}}route(t){let{L:e}=this,i=t.p,s=Math.ceil(i.w*i.cell/ir),r=Math.ceil(i.h*i.cell/ir),o=(A,M)=>M*s+A,l=A=>i.x+(A+.5)*ir,h=A=>i.z+(A+.5)*ir,d=new Map,p=new Map,m=t.mem[0].u.w,a=(A,M)=>{let T=o(A,M);if(p.has(T))return p.get(T);let E=e.at(i,l(A),h(M)),b=E?E.h+(E.f&4?1e5:0):null;return b!==null&&(m&&!(E.f&1)||!e.clear(i,l(A),h(M),1.1))&&(b=null),p.set(T,b),b},c=Math.floor((t.x-i.x)/ir),g=Math.floor((t.z-i.z)/ir),x=[[c,g]];d.set(o(c,g),-1);let f=0,u=2500+this.R()*5e3;for(;f<x.length&&x.length<u;f++){let[A,M]=x[f],T=a(A,M);for(let[E,b]of[[1,0],[-1,0],[0,1],[0,-1]]){let w=A+E,S=M+b;if(w<0||S<0||w>=s||S>=r||d.has(o(w,S)))continue;let L=a(w,S);if(L===null)continue;let N=T>5e4||L>5e4;T!==null&&Math.abs((T>5e4?T-1e5:T)-(L>5e4?L-1e5:L))>(N||t.fly?14:2.6)||(d.set(o(w,S),o(A,M)),x.push([w,S]))}}if(x.length<6)return null;let _=x[Math.floor(x.length*(.55+this.R()*.44))],y=o(..._),v=[];for(;y!==-1;)v.push([l(y%s),h(Math.floor(y/s))]),y=d.get(y);return v.reverse().slice(1)}step(t,e,i){let s=1;for(let r of this.groups){if(r.wait>0){r.wait-=t;continue}if(!r.path){if(s--<=0)continue;if(r.path=this.route(r),!r.path){r.wait=8;continue}}let o=r.sp*t;for(r.move=!0;o>0&&r.path.length;){let[d,p]=r.path[0],m=d-r.x,a=p-r.z,c=Math.hypot(m,a);if(c>.01){let x=Math.atan2(m,a)-r.yaw;x=Math.atan2(Math.sin(x),Math.cos(x)),r.yaw+=x*Math.min(1,t*6)}c<=o?(r.x=d,r.z=p,o-=c,r.path.shift()):(r.x+=m/c*o,r.z+=a/c*o,o=0)}let l=this.L.at(r.p,r.x,r.z);l&&(r.y+=(l.h-r.y)*Math.min(1,t*7));let h=r.trail[0];Math.hypot(h[0]-r.x,h[2]-r.z)>1&&(r.trail.unshift([r.x,r.y,r.z]),r.trail.length>40&&r.trail.pop()),r.path.length||(r.path=null,r.wait=2+this.R()*7,r.move=!1)}}*each(){for(let t of this.groups)for(let e=0;e<t.mem.length;e++){let i=t.mem[e],s=Math.floor(e/2),r=e%2?1:-1,o=t.x,l=t.y,h=t.z,d=t.yaw;if(e){let p=t.trail[Math.min(t.trail.length-1,Math.max(0,Math.round((s+.6)*4.2*i.s)-1))],m=t.trail[Math.min(t.trail.length-1,Math.max(0,Math.round((s+.6)*4.2*i.s)-3))];o=p[0],l=p[1],h=p[2],m!==p&&(d=Math.atan2(m[0]-o,m[2]-h));let a=Math.cos(d)*r*1.3,c=-Math.sin(d)*r*1.3;this.L.at(t.p,o+a*1.5,h+c*1.5)&&(o+=a,h+=c)}yield[o,l,h,d,i,t,e]}}};var Zu=null,Ju=null,v2=null;function b2(){let t=new Uint8Array(262144),e=Sn(7),i=(h,d=h)=>{let p=Float32Array.from({length:h*d},e);return(m,a)=>{let c=m/256*h,g=a/256*d,x=Math.floor(c),f=Math.floor(g),u=c-x,_=g-f,y=u*u*(3-2*u),v=_*_*(3-2*_),A=(M,T)=>p[T%d*h+M%h];return(A(x,f)*(1-y)+A(x+1,f)*y)*(1-v)+(A(x,f+1)*(1-y)+A(x+1,f+1)*y)*v}},s=[i(8),i(16),i(32),i(64),i(128)],r=i(64,4),o=i(128,8);for(let h=0;h<256;h++)for(let d=0;d<256;d++){let p=(h*256+d)*4;t[p]=255*(s[0](d,h)*.45+s[1](d,h)*.3+s[2](d,h)*.25),t[p+1]=255*(s[3](d,h)*.5+s[4](d,h)*.5),t[p+2]=255*(r(d,h)*.6+o(d,h)*.4),t[p+3]=255}let l=new Wn(t,256,256);return l.wrapS=l.wrapT=Ei,l.magFilter=Ke,l.minFilter=Yn,l.generateMipmaps=!0,l.needsUpdate=!0,l}function M2(){let e=document.createElement("canvas");e.width=e.height=512;let i=e.getContext("2d"),s=Sn(5),r=(m,a)=>m+s()*(a-m),o=()=>{let m=Math.round(r(150,255));return`rgb(${m},${m},${Math.round(m*.93)})`},l=(m,a)=>{i.save(),i.beginPath(),i.rect(m%2*256,256-Math.floor(m/2)*256,256,256),i.clip(),i.translate(m%2*256+256/2,256-Math.floor(m/2)*256+256/2),a(),i.restore()},h=(m,a,c,g,x,f)=>{if(i.save(),i.translate(m,a),i.rotate(c),i.fillStyle=o(),i.beginPath(),i.moveTo(0,0),f){for(let u=1;u<=3;u++)i.quadraticCurveTo(x*(u%2?1.3:1.1),g*(u-.6)/3,x*.5,g*u/3.2);i.lineTo(0,g);for(let u=3;u>=1;u--)i.quadraticCurveTo(-x*1.25,g*(u-.4)/3,-x*.5,g*(u-1)/3.2)}else i.quadraticCurveTo(x,g*.4,0,g),i.quadraticCurveTo(-x,g*.4,0,0);i.fill(),i.strokeStyle="rgba(70,70,60,.55)",i.lineWidth=1,i.beginPath(),i.moveTo(0,0),i.lineTo(0,g*.9),i.stroke(),i.restore()},d=(m,a,c,g)=>{i.strokeStyle="#6a5c48",i.lineWidth=3;for(let x=0;x<7;x++){let f=x*.9;i.beginPath(),i.moveTo(0,0),i.lineTo(Math.cos(f)*88,Math.sin(f)*88),i.stroke()}for(let x=0;x<m;x++){let f=r(0,6.28),u=Math.sqrt(s())*98;h(Math.cos(f)*u,Math.sin(f)*u,f-1.57+r(-1,1),Math.min(a,122-u)*r(.7,1.05),c*r(.7,1.1),g)}};l(0,()=>d(80,36,11,!0)),l(1,()=>d(110,24,11,!1)),l(2,()=>{i.lineCap="round";for(let m=0;m<9;m++){let a=-1.57+(m-4)*.33,c=r(85,118);for(let g=0;g<34;g++){let x=g/34,f=Math.cos(a)*c*x,u=Math.sin(a)*c*x+96,_=24*(1.1-x*.6);i.strokeStyle=o(),i.lineWidth=2.4;for(let y of[-1,1])i.beginPath(),i.moveTo(f,u),i.lineTo(f+Math.cos(a+y*.85)*_,u+Math.sin(a+y*.85)*_),i.stroke()}}}),l(3,()=>{for(let m=0;m<46;m++){let a=r(-90,90),c=r(90,236),g=r(-50,50);i.fillStyle=o(),i.beginPath(),i.moveTo(a-3.4,256/2),i.quadraticCurveTo(a,256/2-c*.6,a+g,256/2-c),i.quadraticCurveTo(a+4,256/2-c*.5,a+3.4,256/2),i.fill()}});let p=new li(e);return p.colorSpace=Ne,p.anisotropy=4,p}function oh(n=!1){let t=new kr({vertexColors:!0,roughness:.9,metalness:0});return Zu||=b2(),t.onBeforeCompile=e=>{e.uniforms.uNoise={value:Zu},n||(e.uniforms.uRelief={value:1}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
finish(diffuseColor.rgb);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = gMetal;").replace("#include <normal_fragment_maps>","{ float far = clamp(1.3 - length(vViewPosition) / 45., 0., 1.) * uRelief; if (far > 0. && gBump > 0.) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1), h0 = grain(gUv); vec2 dh = clamp(vec2(grain(gUv + gDx) - h0, grain(gUv + gDy) - h0), -.25, .25) * gBump * 2. * far; vec3 g = sign(dt) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(dt) * normal - g); } }").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb * gGlow * .9;")},t.customProgramCacheKey=()=>"av-solid",n?cs(t,"solid",e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`gPolish = clamp(.95 - gRough, 0., .8);
#include <lights_fragment_begin>`)}):t}function S2(){let n=new On({vertexColors:!0,alphaTest:.42,side:Xe});return Ju||=M2(),n.onBeforeCompile=t=>{t.uniforms.uLeaf={value:Ju},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aux; varying vec2 vLf;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLf = aux.xy;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLeaf; varying vec2 vLf;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 lf = texture2D(uLeaf, vLf); diffuseColor.rgb *= lf.rgb * 1.25; diffuseColor.a = lf.a;`).replace("#include <normal_fragment_begin>","float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},cs(n,"leaf")}var Ku=()=>v2||=[oh(!0),S2()];var xl=class{constructor(t,e){this.side=e?-1:1,this.scene=new Ai,this.cam=new Fe(60,1,.05,10),this.arm=new Oe,this.swing=new Oe,this.arm.add(this.swing),this.scene.add(this.arm);let i=oh(),s=new Rn,r="#a87c36",o="#6e4f22";s.t=2,s.ring(r,.075,.011,0,-.075,0,0,0,20),s.cyl(r,.012,.012,.05,0,-.19,0,8),s.loft(r,[[0,-.36,0,.15,.15],[0,-.34,0,.155,.155],[0,-.3,0,.1,.1],[0,-.25,0,.055,.055],[0,-.215,0,.05,.05],[0,-.185,0,.012,.012]],18);for(let m=0;m<6;m++){let a=m*1.047;s.limb(o,[Math.cos(a)*.125,-.36,Math.sin(a)*.125],[Math.cos(a)*.125,-.68,Math.sin(a)*.125],.008,.008,6)}for(let m of[-.44,-.6])s.ring(o,.127,.006,0,m,0,Math.PI/2,0,24);s.loft(r,[[0,-.68,0,.15,.15],[0,-.7,0,.155,.155],[0,-.76,0,.125,.125],[0,-.8,0,.14,.14],[0,-.815,0,.14,.14]],18),s.cyl(o,.03,.025,.06,0,-.68,0,10),this.swing.add(new ue(s.geo(),i)),this.glass=new ue(new Xn(.112,.112,.31,20,1,!0),new Ti({color:"#ffb45a",transparent:!0,opacity:.16,blending:hi,depthWrite:!1,side:Xe})),this.glass.position.y=-.52,this.swing.add(this.glass),this.flame=new ue(new Hr(.026,10,10),new Ti({color:"#fff0c0"})),this.flame.position.y=-.555,this.flame.scale.y=2.1,this.swing.add(this.flame),this.halo=new Ki(new Ci({map:t,color:"#ffb868",transparent:!0,blending:hi,depthWrite:!1})),this.halo.position.y=-.54,this.halo.scale.setScalar(.62),this.swing.add(this.halo);let l=new Rn,h="#5a3d26",d="#4a4f3c";l.t=1,l.t=3,l.ball(h,.062,.05,.06,.012,-.002,.035);for(let m=0;m<4;m++){let a=-.036+m*.026;l.limb(h,[a,.03,.01],[a,.012,-.034],.017,.016,8),l.limb(h,[a,.012,-.034],[a,-.028,-.012],.016,.013,8)}l.limb(h,[.045,.02,.035],[.03,-.034,-.006],.019,.015,8),l.limb(h,[.014,-.004,.06],[.05,-.05,.19],.05,.058,12),l.loft(d,[[.044,-.044,.165,.07,.07],[.05,-.05,.19,.078,.078],[.13,-.16,.5,.1,.1],[.2,-.27,.8,.115,.115]],14,{fold:.05,n:7});let p=new ue(l.geo(),i);e&&(p.scale.x=-1,p.material=i.clone(),p.material.onBeforeCompile=i.onBeforeCompile,p.material.customProgramCacheKey=i.customProgramCacheKey),this.arm.add(p),this.light=new Di("#ffbe78",1.1,4,1.4),this.light.position.y=-.5,this.swing.add(this.light),this.fill=new Pi("#ffdcae","#4a3420",1.5),this.scene.add(this.fill,new qr("#ffb870",.5)),this.a=this.b=this.va=this.vb=0,this.last=null,this.k=0}draw(t,e,i,s,r,o,l){let h=this.last,d=Math.min(.05,i||0),p=u=>Math.atan2(Math.sin(u),Math.cos(u));if(this.k+=((o?1:0)-this.k)*Math.min(1,d*6),h&&d){let u=Math.max(-6,Math.min(6,p(r.yaw-h.yaw)/d));this.va+=(-this.a*60-this.va*4+u*3.2+Math.sin(s*9)*this.k*5)*d,this.vb+=(-this.b*60-this.vb*4+Math.cos(s*4.5)*this.k*5+(r.air?r.vy*-.5:0))*d,this.a+=this.va*d,this.b+=this.vb*d}this.last={yaw:r.yaw},this.cam.aspect=e,this.cam.updateProjectionMatrix();let m=Math.tan(Math.PI/6)*1.18*e,a=this.side*Math.min(.5,m*.7),c=Math.min(.8,.3+m*.62),g=Math.sin(s*9)*.014*this.k;this.arm.scale.setScalar(c),this.arm.position.set(a+Math.sin(s*4.5)*.012*this.k,-.2-(1-c)*.34+g-(r.dip||0)*.1-Math.max(-.09,Math.min(.09,(r.vy||0)*.006)),-1.18),this.swing.rotation.set(Math.max(-.5,Math.min(.5,this.b)),.4,Math.max(-.7,Math.min(.7,this.a)));let x=.94+.06*Math.sin(s*11)*Math.sin(s*4.1);this.flame.scale.set(1,2.1*x,1),this.halo.material.opacity=.75*x,this.light.intensity=1.1*x;let f=t.toneMappingExposure;t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=!0,t.toneMappingExposure=f}};var dt=n=>document.getElementById(n),Ce=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},Wt,ju,lh=n=>{let t=dt("toast");t.textContent=n,t.hidden=!1,clearTimeout(ju),ju=setTimeout(()=>{t.hidden=!0},3500)};function ah(n,t){return t.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|_[^_\n]+_)/).forEach(e=>{/^\*\*.+\*\*$/.test(e)?n.append(Ce("b","",e.slice(2,-2))):/^([*_]).+\1$/.test(e)?n.append(Ce("i","",e.slice(1,-1))):e&&n.append(e)}),n}function Qu(n,t){n.replaceChildren();let e=null;for(let i of(t||"").split(/\n+/)){let s=i.trim();if(!s||/^(-{3,}|\|[\s|:-]+\|)$/.test(s))continue;let r;(r=s.match(/^#+\s*(.*)/))?(e=null,n.append(ah(Ce("h4"),r[1]))):(r=s.match(/^[-*]\s+(.*)/))?(e||n.append(e=Ce("ul")),e.append(ah(Ce("li"),r[1]))):(e=null,n.append(ah(Ce("p",s[0]==="|"?"row":""),s.replace(/^>\s*(\[!\w+\][-+]?\s*)?/,"").replace(/^\||\|$/g,"").replace(/\s*\|\s*/g,"  \xB7  "))))}}var td=["mapPanel","journal","settings","find"],_l=n=>{let t=!dt(n).hidden;return td.forEach(e=>{dt(e).hidden=!0}),dt(n).hidden=t,document.body.classList.toggle("panel",!t),!t},ee={init(n){Wt=n;let t=Wt.store;dt("bMap").onclick=dt("mini").onclick=()=>ee.map(),dt("bGod").onclick=()=>Wt.setMode(Wt.mode==="walk"?"god":"walk"),dt("bAll").onclick=()=>Wt.setMode(Wt.mode==="all"?"god":"all"),dt("bJournal").onclick=()=>{_l("journal")&&ee.journal()},dt("bSet").onclick=()=>_l("settings"),dt("bFind").onclick=()=>{_l("find")&&(ee.search(""),matchMedia("(pointer: fine)").matches&&dt("q").focus())},document.querySelectorAll("[data-close]").forEach(p=>{p.onclick=()=>ee.closeMenus()}),dt("jump").addEventListener("pointerdown",p=>{p.preventDefault(),Wt.leap()}),dt("walkHere").onclick=()=>{dt("card").hidden=!0,Wt.walkHere()},dt("cardMore").onclick=()=>{let p=dt("card").classList.toggle("open");dt("cardMore").setAttribute("aria-expanded",p),dt("cardMore").textContent=p?"Less":"More"},dt("cardX").onclick=()=>{dt("card").hidden=!0},dt("q").oninput=p=>ee.search(p.target.value);let e=dt("bright");e.value=t.bright,e.oninput=()=>{t.bright=+e.value,Wt.save()};let i=dt("gm");i.checked=t.gm,i.onchange=()=>Wt.setGM(i.checked);let s=dt("full");s.checked=!!t.fullmap,s.onchange=()=>{t.fullmap=s.checked,Wt.save()};let r=dt("mobs");r.onchange=()=>{Wt.showMobs=r.checked},dt("reset").onclick=()=>{dt("reset").dataset.sure?(t.seen={},Wt.save(),location.reload()):(dt("reset").dataset.sure=1,dt("reset").textContent="Tap again to forget everything you have found")};let o=dt("big"),l=null,h=new Map;o.addEventListener("pointerdown",p=>{o.setPointerCapture(p.pointerId),h.set(p.pointerId,[p.clientX,p.clientY]),l=null}),o.addEventListener("pointermove",p=>{let m=h.get(p.pointerId);if(!m)return;let a=o.width/o.clientWidth,c=Wt.mapZoom||3;if(h.size===1){let g=Wt.mapAt||[Wt.me.x,Wt.me.z];Wt.mapAt=[g[0]-(p.clientX-m[0])*a/c,g[1]-(p.clientY-m[1])*a/c]}if(h.set(p.pointerId,[p.clientX,p.clientY]),h.size===2){let[g,x]=[...h.values()],f=Math.hypot(g[0]-x[0],g[1]-x[1]);l&&(Wt.mapZoom=Math.min(14,Math.max(.6,c*f/l))),l=f}Wt.drawMap(o,!0)});for(let p of["pointerup","pointercancel"])o.addEventListener(p,m=>{h.delete(m.pointerId),l=null});o.addEventListener("wheel",p=>{p.preventDefault(),Wt.mapZoom=Math.min(14,Math.max(.6,(Wt.mapZoom||3)*Math.exp(-p.deltaY*.0014))),Wt.drawMap(o,!0)},{passive:!1}),t.helped&&(dt("help").hidden=!0);let d=p=>()=>{dt("help").hidden=!0,t.helped=1,i.checked=p,Wt.setGM(p)};dt("helpOk").onclick=d(!1),dt("helpGM").onclick=d(!0),dt("banner").onclick=()=>{dt("banner").hidden=!0,dt("card").hidden=!1},dt("bHelp").onclick=()=>{ee.closeMenus(),dt("help").hidden=!1}},loading(n){dt("load").hidden=!n,n&&(dt("loadT").textContent=n)},fail(n){dt("load").hidden=!1,dt("loadT").textContent=n,dt("load").classList.add("bad")},level(n,t){dt("levelName").textContent=n.n,ee.count(t,n.r.length)},count(n,t){dt("found").textContent=`${n} of ${t} rooms found`},mode(n){dt("bGod").textContent=n==="walk"?"God view":"Walk",dt("bAll").setAttribute("aria-pressed",n==="all"),n!=="walk"&&(dt("card").hidden=!0,ee.prompt([]))},prompt(n){let t=dt("acts"),e=n.join("|");t.hidden=!n.length,t._k!==e&&(t._k=e,t.replaceChildren(...n.map((i,s)=>{let r=Ce("button");return r.append(Ce("span","",i)),s||(r.id="prompt",r.firstChild.id="promptT"),r.onclick=()=>Wt.act(s),r})))},banner(n,t,e){let i=dt("banner");dt("bnA").textContent=n,dt("bnB").textContent=t,i.hidden=!1,i.classList.remove("go_"),i.offsetWidth,i.classList.add("go_"),clearTimeout(ee._b),ee._b=setTimeout(()=>{i.hidden=!0},e?6e3:3500)},card(n,t,e,i,s,r){let o=dt("card");if(!n){o.hidden=!0;return}o.hidden=!!r&&o.hidden,o.classList.toggle("new",!!i),o.classList.remove("open"),dt("cardMore").textContent="More",dt("cardMore").setAttribute("aria-expanded",!1),dt("cardId").textContent=n.id,dt("cardT").textContent=n.t||"Unnamed room",Qu(dt("cardP"),t||"");let l=dt("cardG");l.hidden=!e,e&&Qu(l,e),dt("walkHere").hidden=!s,requestAnimationFrame(()=>{dt("cardMore").hidden=!(e||dt("cardP").scrollHeight>dt("cardP").clientHeight+4)}),dt("cardP").scrollTop=0},leave(){dt("card").classList.contains("open")||(dt("card").hidden=!0)},closeMenus(){td.forEach(n=>{dt(n).hidden=!0}),document.body.classList.remove("panel")},map(){if(_l("mapPanel")){Wt.mapAt=null;let n=dt("big"),t=Math.min(2,devicePixelRatio);n.width=n.clientWidth*t,n.height=n.clientHeight*t,Wt.mapZoom=3*t*.8,Wt.drawMap(n,!0)}},journal(){let n=dt("jList");n.replaceChildren();let t=0,e=0;for(let i of Wt.index){let s=Wt.store.seen[i.k]?.rooms||[],r=i.k===Wt.L.key;t+=s.length,e+=i.r.length;let o=Ce("details"),l=Ce("summary");o.open=r,l.append(Ce("span","",i.n),Ce("em","",`${s.length} / ${i.r.length}`)),o.append(l);let h=new Map(i.r.map(d=>[d[0],d[1]]));if(!s.length){let d=Ce("button","go","Go to this level");d.onclick=()=>{ee.closeMenus(),Wt.openLevel(i.k)},o.append(Ce("p","dim","Nothing found yet.")),Wt.store.gm&&o.append(d)}for(let d of Wt.store.seen[i.k]?.stairs||[]){let p=Ce("button","room");p.append(Ce("b","","Way"),` ${d.n}`),p.onclick=()=>{ee.closeMenus(),Wt.travel(i.k,d.p)},o.append(p)}for(let d of s){let p=Ce("button","room");p.append(Ce("b","",d),` ${Wt.title({t:h.get(d)})}`),p.onclick=()=>{ee.closeMenus(),Wt.goRoom(i.k,d)},o.append(p)}n.append(o)}dt("jSum").textContent=`${t} of ${e} rooms found`},search(n){let t=dt("fList");t.replaceChildren(),n=n.trim().toLowerCase();let e=0,i=Wt.store.gm,s=r=>Wt.store.seen[r.k]?.rooms||[];if(dt("findNote").textContent=i?"Any room, on any level.":"Places you have already found.",!n){for(let r of Wt.index){if(!i&&!s(r).length)continue;let o=Ce("button","room",r.n);o.onclick=()=>{ee.closeMenus(),i?Wt.openLevel(r.k):Wt.goRoom(r.k,s(r)[0])},t.append(o)}return}for(let r of Wt.index)for(let o of r.r){if(e>=60)break;if(!i&&!s(r).includes(o[0]))continue;let l=Wt.title({t:o[1]});if(o[0].toLowerCase().startsWith(n)||l.toLowerCase().includes(n)){e++;let h=Ce("button","room");h.append(Ce("b","",o[0]),` ${l}`),h.onclick=()=>{ee.closeMenus(),Wt.goRoom(r.k,o[0])},t.append(h)}}e||t.append(Ce("p","dim",i?"No room matches. Try a number such as 3-12, or a word from its title.":"You have not found a room by that name."))},pickLevel(n,t){ee.card({id:"",t:n.n},`${n.r.length} rooms, about ${Math.abs(n.e)} feet below the city.`,null,!1,!0),dt("walkHere").hidden=!0;let e=dt("cardP"),i=Ce("button","go","Open this level");i.onclick=()=>{dt("card").hidden=!0,t()},e.append(i)}};var ed=new Ut("#b4c8d4"),Al=5.1,nd=.95,fd=3.1,Bi=matchMedia("(pointer: coarse)").matches,Gt=(()=>{try{return JSON.parse(localStorage.getItem("av-walk")||"{}")}catch{return{}}})(),hr=()=>{try{localStorage.setItem("av-walk",JSON.stringify(Gt))}catch{}};Gt.seen||={};Gt.bright??=1;Gt.gm??=!1;var ln=dt("view"),mi=new al({canvas:ln,antialias:!Bi,powerPreference:"high-performance"});mi.setPixelRatio(Math.min(devicePixelRatio,Bi?1.6:2));mi.toneMapping=xa;mi.info.autoReset=!1;var ge=new Ai,Be=new Fe(72,1,.25,420),bl=new Ut("#0a0807");ge.background=bl.clone();ge.fog=new Lr(bl,.011);Be.rotation.order="YXZ";var Ml=new Pi("#b9c4d6","#5a4632",.5),Sl=new Ws("#fff1d8",0),rr=new Di("#ffcf98",60,110,1.12);Sl.position.set(.5,1,.35);ge.add(Ml,Sl,rr);var sr=Array.from({length:2},()=>{let n=new Di("#ffa24d",0,60,1.3);return n.userData={src:null,k:0},ge.add(n),n}),Cl=Ku(),or=new eo(ge,Cl),ar=new eo(ge,Cl),w2=new re,E2=new fn,Zn=new B,T2=new B,A2=new Ye(0,0,0,"YXZ"),ud=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,225,170,.75)"),e.addColorStop(.5,"rgba(255,170,90,.2)"),e.addColorStop(1,"rgba(255,140,60,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new li(n)})(),ch=new xl(ud,Bi),O={x:0,y:0,z:0,p:null,yaw:0,pitch:0,eye:0},Nt={x:0,y:0,z:0,d:260,az:.5,po:.85},Q=null,en=[],jt="walk",fr=null,Hn=-2,mn=[],zi=null,wl=[],lr=null,vl=[],ro=!1,yh={},cr={},Jn=[1e9,0,0,""],C2=null,wt=window.app={me:O,god:Nt,store:Gt,get L(){return Q},get mode(){return jt},get wander(){return fr}};async function ds(n,t){if(!ro){ro=!0,ee.loading(en.find(e=>e.k===n)?.n||n);try{let[e,i]=await Promise.all([Lu(n),en[0].text?fetch(`data/text/${n}.json`).then(o=>o.ok?o.json():{}).catch(()=>({})):{}]);if(Q){Pu(),ge.remove(Q.group),Q.dispose(),or.clear(),ar.clear();for(let o of wl)bh(o);for(let o of mn)o.obj&&ge.remove(o.obj);zi&&(ge.remove(zi),zi.geometry.dispose()),an&&(ge.remove(an),an=null)}Q=e,yh=i,cr={},Gt.level=n,ge.add(Q.group),Hn=-2,Jn[0]=1e9;let s=Q.J;mn=s.doors.map(([o,l,h,d,p,m,a,c,g,x=c,f=g])=>({x:o,y:l,z:h,r:d,w:p,t:m,H:a,mat:c,tint:g,mat2:x,tint2:f,id:`${Math.round(o)},${Math.round(h)}`,k:0,open:m===3&&!!Gt.seen[n]?.open?.includes(`${Math.round(o)},${Math.round(h)}`)})),wl=s.murals.map(o=>({m:o,mesh:null})),fr=new gl(Q,en.find(o=>o.k===n)?.w||[],n),U2(s.lights),R2(),j2(),_d(),vl=[],Gt.gm&&await vh();let r=t&&Q.settle(t[0],t[1],t[2],40)||Q.settle(...I2(),60);r&&ao(r),Nt.x=O.x,Nt.z=O.z,Nt.y=O.y,ee.level(en.find(o=>o.k===n),Gt.seen[n]?.rooms?.length||0),hr(),Hi(jt==="all"?"god":jt)}catch(e){console.error(e),lh("That level did not load. Check your connection and try again.")}finally{if(ee.loading(null),ro=!1,Q?.key===n&&jt==="walk"){let e=en.find(i=>i.k===n);ee.banner(e.n,dd(),!0)}}}}function R2(){for(let n of Q.J.links){let t=Q.settle(n.p[0],n.p[1],n.p[2],40);if(!t)continue;let e=1.5,i=new Set,s=(h,d)=>h*100003+d,r=[[t.x,t.z,t.y]],o=new Set,l=0;for(i.add(s(Math.round(t.x/e),Math.round(t.z/e)));l<4e3;){if(!r.length){let m=[...o].find(a=>!a.inner);if(!m)break;m.inner=!0,o.delete(m),r=m.wait}let[h,d,p]=r.pop();l++;for(let[m,a]of[[e,0],[-e,0],[0,e],[0,-e]]){let c=h+m,g=d+a,x=s(Math.round(c/e),Math.round(g/e));if(i.has(x))continue;let f=Q.at(t.p,c,g,ur);if(!f||Math.abs(f.h-p)>(f.f&4?13:fd))continue;i.add(x);let u=f.h,_=mn.find(y=>y.t===3&&!y.inner&&!y.open&&Math.abs(y.y-u)<6&&Math.abs((c-y.x)*Math.cos(y.r)-(g-y.z)*Math.sin(y.r))<y.w/2+1.2&&Math.abs((c-y.x)*Math.sin(y.r)+(g-y.z)*Math.cos(y.r))<1.6);_?(o.add(_),(_.wait||=[]).push([c,g,u])):r.push([c,g,u])}}for(let h of mn)h.wait=null}}var Fi={d:.011,see:170},id=()=>Q.J.sky?Bi?330:460:Fi.see,dd=()=>{let n=Math.round(-O.y/5)*5;return n>4?`${n} ft below the city`:n<-4?`${-n} ft above the city`:"At city level"},I2=()=>{if(Q.J.sky){let e=Q.rooms.find(i=>i.id==="AV-1");return[e.x,e.y,e.z]}let n=Q.J.links.filter(e=>e.q[1]>e.p[1]);if(n.length)return n[0].p;let t=Q.rooms[0];return[t.cx??t.x,t.y,t.cz??t.z]};function ao(n){O.x=n.x,O.z=n.z,O.y=n.y,O.eye=n.y+Al,O.p=n.p,O.air=!1,O.vy=0,P2(),Jn[0]=1e9,D2()}function P2(){let n=[...Q.J.props.filter(e=>oo[e.t]).map(e=>[e.x,e.z,e.t==="column"?(e.s||1)+1:(e.rad||oo[e.t])+.8]),...Q.J.npcs.map(e=>[e[0],e[2],(/wolf|lizard$|squid|jelly|centipede|spider/.test(e[4])?4.6:2.2)*e[5]])].filter(e=>Math.abs(e[0]-O.x)<24&&Math.abs(e[1]-O.z)<24),t=(e,i)=>n.every(s=>Math.hypot(s[0]-e,s[1]-i)>s[2]+1);for(let e=0;e<16;e+=1.5)for(let i=0;i<(e?12:1);i++){let s=O.x+Math.cos(i*.524)*e,r=O.z+Math.sin(i*.524)*e,o=Q.at(O.p,s,r);if(o&&Math.abs(o.h-O.y)<3&&Q.clear(O.p,s,r,1.4)&&t(s,r)){O.x=s,O.z=r,O.y=o.h,O.eye=o.h+Al;return}}}function D2(){let n=0,t=O.yaw;for(let e=0;e<16;e++){let i=e*Math.PI/8,s=0;for(;s<60&&Q.at(O.p,O.x-Math.sin(i)*s,O.z-Math.cos(i)*s);)s+=2;s>n&&(n=s,t=i)}O.yaw=t,O.pitch=0}var vh=async()=>{let n=Q.key;if(!(!en[0].text||cr._k===n))try{let t=await(await fetch(`data/text/${n}.gm.json`)).json();Q.key===n&&(cr=t,cr._k=n)}catch{lh("GM notes are not included in this copy.")}},fh=[],L2=new vn({transparent:!0,depthWrite:!1,side:Xe,blending:hi,uniforms:{uTime:tn.uTime,uCol:{value:new Ut("#ffe9c0")}},vertexShader:"varying vec2 vU; varying vec3 vW; varying float vF; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vec3 n = normalize(mat3(modelMatrix) * normal); vF = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec2 vU; varying vec3 vW; varying float vF; uniform float uTime; uniform vec3 uCol; void main(){ float s = .75 + .25 * sin(vU.x * 44. + sin(vU.x * 17.) * 3. + uTime * .13); float d = distance(cameraPosition, vW); gl_FragColor = vec4(uCol, vF * vF * s * .16 * smoothstep(0., .25, vU.y) * smoothstep(1., 60., 260. - d) * smoothstep(1., 7., d)); 
#include <colorspace_fragment>
}`});function U2(n){let t=[],e=[],i=[],s={torch:2.6,brazier:4.4,candle:1.1,fire:5,ember:4,globe:3.4,magic:3.2,panel:2.2,shaft:0,glow:0};for(let l of fh.splice(0))ge.remove(l),l.geometry.dispose();for(let l of n){let h=s[l[5]]??3;if(l[5]==="shaft"){let p=Q.settle(l[0],l[1]-20,l[2],6),m=p?p.y:l[1]-12,a=l[1]+.7-m,c=new Xn(3,5.2,a,20,1,!0),g=new ue(c,L2);g.position.set(l[0],m+a/2,l[2]),g.renderOrder=4,ge.add(g),fh.push(g)}if(!h)continue;t.push(l[0],l[1]+(l[5]==="magic"||l[5]==="globe"?0:.3),l[2]);let d=new Ut(l[3]);e.push(d.r,d.g,d.b),i.push(h)}let r=new Pe;r.setAttribute("position",new me(t,3)),r.setAttribute("color",new me(e,3)),r.setAttribute("size",new me(i,1));let o=new ks({map:ud,size:1,transparent:!0,depthWrite:!1,blending:hi,vertexColors:!0,fog:!0});o.onBeforeCompile=l=>{l.uniforms.uTime=tn.uTime,l.vertexShader=l.vertexShader.replace("uniform float size;","attribute float size; uniform float uTime;").replace("gl_PointSize = size;","gl_PointSize = size * (.93 + .07 * sin(uTime * 11. + position.x * 3.1) * sin(uTime * 6.3 + position.z));")},zi=new Or(r,o),zi.frustumCulled=!1,ge.add(zi)}var N2={torch:1,brazier:1,fire:1.3,candle:.5,ember:.8,globe:.8,glow:.4,magic:.9,panel:.7,shaft:.6};function F2(n,t){let e=Q.J.lights.map(i=>[(i[0]-O.x)**2+(i[1]-O.y)**2*4+(i[2]-O.z)**2,i]).filter(i=>i[0]<4900&&Q.at(O.p,i[1][0],i[1][2],ur)).sort((i,s)=>i[0]-s[0]).slice(0,sr.length).map(i=>i[1]);for(let i of sr){let s=i.userData;s.src&&!e.includes(s.src)?(s.k-=n*2.5,s.k<=0&&(s.src=null)):s.src&&(s.k=Math.min(1,s.k+n*2.5))}for(let i of e)if(!sr.some(s=>s.userData.src===i)){let s=sr.find(r=>!r.userData.src);s&&(s.userData.src=i,s.userData.k=.02,s.position.set(i[0],i[1]+(i[5]==="magic"?-1:.4),i[2]),s.color.set(i[3]))}sr.forEach((i,s)=>{let r=i.userData,o=r.src&&r.src[5],l=/torch|brazier|fire|candle|ember/.test(o||"");i.intensity=r.src?r.k*r.src[4]*34*(N2[o]||1)*(l?.8+.2*Math.sin(t*9+s*2)*Math.sin(t*5.3+s):1)*Gt.bright:0})}function O2(n){let t=Q.at(O.p,O.x,O.z,ur);if(Q.J.sky||!t)return;let e=t.room>=0?Q.rooms[t.room]:null,i=Math.min(1,Math.max(0,(t.reg[1]-12)/45)+(e?Math.min(.45,e.a/22e3):0)),s=.0115-.0068*i;Fi.d+=(s-Fi.d)*Math.min(1,n*1.2),Fi.see=Math.min(330,1.85/Fi.d),ge.fog.density=Fi.d}var uh=(n,t,e,i,s,r=s,o=s,l=0,h=0)=>w2.compose(Zn.set(n,t,e),E2.setFromEuler(A2.set(l,i,h)),T2.set(s,r,o));function sd(n,t,e){or.begin();for(let i of Q.J.props){if(Math.abs(i.x-n)>e||Math.abs(i.z-t)>e||jt!=="walk"&&(i.t==="web"||i.t==="stalactite"))continue;let s=i.s||1,r=jt!=="walk"||Math.max(Math.abs(i.x-n),Math.abs(i.z-t))>(i.t==="tree"?110:i.t==="column"?70:52);or.add((i._k||=Wu(i))+(r?"~":""),()=>sh(i,r),i.t==="column"?uh(i.x,i.y,i.z,i.r,s,1,s):uh(i.x,i.y,i.z,i.r,s))}or.end()}var B2=n=>n.m.k==="relief"?1:n.m.k==="mosaic"?.97:.94;function bh(n){n.mesh&&(ge.remove(n.mesh),n.mesh.material.map.dispose(),n.mesh.material.dispose(),n.mesh.geometry.dispose(),n.mesh=null)}function z2(n,t,e){let i=jt==="walk"?85:0,s=0;for(let r of wl){let o=Math.hypot(r.m.x-n,r.m.z-t);if(r.mesh)o>i+40&&bh(r);else if(o<i&&s<e){s++;let l=r.m,h=Math.min(40,512/Math.max(l.w,l.h)*(l.w>14?1.7:1)),d=$u(l,Math.round(l.w*h),Math.round(l.h*h)),p=new li(d);p.colorSpace=Ne,p.anisotropy=4;let m=new Qi(l.w,l.h);l.f&&m.rotateX(l.f===3?Math.PI/2:-Math.PI/2),r.mesh=new ue(m,cs(new On({map:p,transparent:!0,opacity:B2(r),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,depthWrite:!1}),"mural")),r.mesh.position.set(l.x,l.y,l.z),r.mesh.rotation.y=l.r,r.mesh.renderOrder=1,ge.add(r.mesh)}}return s}var dh=Cl[0],pd=7.6,H2={},md=(n,t,e,i,s)=>{let r=new Oe;for(let o of[1,-1]){let l=new Fn(t,e,i/2),h=l.attributes.position,d=l.attributes.normal,p=l.attributes.uv,m=Q.J.mats[o>0?n.mat:n.mat2]||"ashlar",a=new Ut(`rgb(${((o>0?n.tint:n.tint2)||[150,140,120]).join(",")})`);for(let g=0;g<h.count;g++)p.setXY(g,(Math.abs(d.getX(g))>.5?h.getZ(g):h.getX(g))*8,(h.getY(g)+e/2+s+n.y-Q.J.elev)*8);let c=new ue(l,H2[m+a.getHexString()]||=Zc(m,{color:a,vertexColors:!1},"p"));c.position.set(0,s+e/2,o*i/4),r.add(c)}return r};function V2(n){let t=new Oe,e=new Oe;if(e.add(md(n,n.w+1,n.H+.3,1.6,0)),n.leaf=[e],t.add(e),Gt.gm){let i=gd("S","Secret door","#ffb35c");i.position.y=5,i.scale.multiplyScalar(.6),i.material.depthTest=!1,t.add(i)}return t.position.set(n.x,n.y,n.z),t.rotation.y=n.r,t}var hs=[];function gd(n,t,e="#f4e2b8"){let i=document.createElement("canvas"),s=i.getContext("2d");i.width=512,i.height=144,s.fillStyle="rgba(21,16,12,.86)",s.strokeStyle=e,s.lineWidth=5,s.beginPath(),s.roundRect(4,4,504,136,22),s.fill(),s.stroke(),s.textAlign="center",s.fillStyle=e,s.font="600 56px Georgia,serif",s.fillText(n,256,64,480),s.font="34px Georgia,serif",s.fillStyle="#e2d5b8",s.fillText(t,256,114,480);let r=new li(i);r.colorSpace=Ne;let o=new Ki(new Ci({map:r,transparent:!0,depthWrite:!1,fog:!0}));return o.scale.set(5.4,1.52,1),o.renderOrder=3,o}var xd=n=>{n.removeFromParent(),n.material.map.dispose(),n.material.dispose()};function _d(){for(let n of hs)n&&xd(n);hs=[]}function yd(n){let t=n.q[1]>n.p[1]+5,e=n.q[1]<n.p[1]-5,i=n.to===Q.key?null:en.find(s=>s.k===n.to);return[`${t?"\u25B2 ":e?"\u25BC ":""}${i?Sh(i):"This level"}`,i?i.n.split(" \xB7 ")[1]||i.n:n.n]}function k2(){Q.J.links.forEach((n,t)=>{let e=Math.hypot(n.p[0]-O.x,n.p[2]-O.z),i=jt==="walk"&&e<80&&Math.abs(n.p[1]-O.y)<25;if(i&&!hs[t]){let s=Q.settle(n.p[0],n.p[1],n.p[2],12),r=hs[t]=gd(...yd(n));r.position.set(n.p[0],(s?s.y:n.p[1])+6.6+1.6*Q.J.links.slice(0,t).filter(o=>Math.hypot(o.p[0]-n.p[0],o.p[2]-n.p[2])<3).length,n.p[2]),ge.add(r)}else!i&&hs[t]&&(xd(hs[t]),hs[t]=null)})}function G2(n){if(n.t===3)return V2(n);let t=new Oe,e=n.w,i=Math.min(n.t===1?10:pd,n.H-.3),s=1.5,r=["#8d8474","#b9bcc4","#666d58","#8a8172"][n.t],o=new Rn;n.H>i+.2&&t.add(md(n,e+.8,n.H-i+.3,s,i));for(let h of[-1,1])o.box(r,.5,i,s+.25,h*(e/2+.1),0,0);n.t!==3&&o.box(r,e+1.2,.5,s+.3,0,i-.1,0),t.add(new ue(o.geo(),dh));let l=n.t===1?2:1;n.leaf=[];for(let h=0;h<l;h++){let d=new Rn,p=e/l;if(n.t===0){d.box("#6e4a2a",p-.1,i-.1,.3,p/2,.05,0);for(let c=1;c<5;c++)d.box("#4e3420",.06,i-.1,.34,p*c/5,.05,0);for(let c of[1.2,i-1.8])d.box("#4a4c50",p-.3,.35,.4,p/2,c,0);d.ring("#4a4c50",.3,.07,p-.6,3.4,.26,0,0,8),d.ring("#4a4c50",.3,.07,p-.6,3.4,-.26,0,0,8)}else n.t===1?(d.box("#9aa0ac",p,i-.1,.5,p/2,.05,0),d.box("#7f8694",p*.7,i*.28,.6,p/2,i*.1,0),d.box("#7f8694",p*.7,i*.28,.6,p/2,i*.58,0)):d.box(n.t===3?"#8f8674":"#5c6650",p-.06,i-.06,.7,p/2,.03,0);let m=new ue(d.geo(),dh),a=new Oe;a.add(m),h&&(a.scale.x=-1,m.material=vd),a.position.x=h?e/2:-e/2,t.add(a),n.leaf.push(a)}return t.position.set(n.x,n.y,n.z),t.rotation.y=n.r,t}var vd=dh.clone();vd.side=Xe;function rd(n,t,e,i){for(let s of mn){let r=Math.hypot(s.x-t,s.z-e);if(r>i+25){s.obj&&(ge.remove(s.obj),s.obj.traverse(h=>{h.isSprite?(h.material.map.dispose(),h.material.dispose()):h.geometry?.dispose()}),s.obj=null);continue}if(r<i&&!s.obj&&ge.add(s.obj=G2(s)),!s.obj)continue;let o=s.t===3?s.open||Gt.gm&&jt==="walk"&&r<9&&Math.abs(s.y-O.y)<8:jt==="walk"&&r<8&&Math.abs(s.y-O.y)<8;if(!o&&s.t!==3){for(let h of fr.groups)if(Math.hypot(h.x-s.x,h.z-s.z)<8){o=!0;break}}s.k+=(o?1:-1)*n*(s.t?1.1:1.8),s.k=Math.min(1,Math.max(0,s.k));let l=s.k*s.k*(3-2*s.k);s.leaf.forEach((h,d)=>{s.t===0?h.rotation.y=-l*1.65:s.t===1?h.position.x=(d?1:-1)*(s.w/2+l*s.w*.46):h.position.y=-l*(s.t===3?s.H+.4:pd)*.985})}}function od(n,t,e,i){ar.begin();let s=0,r=(o,l,h,d,p,m,a,c,g,x,f)=>{let u=/petrif/i.test(l),_=`${o}|${(l||"").slice(0,40)}|${h%3}`,y=p,v=0,A=0;u||(g||o==="fish"?y+=(o==="fish"?.2:5.2)+Math.sin(n*1.7+x)*.5:o==="ghost"?y+=Math.sin(n+x)*.3:f?(y+=Math.abs(Math.sin(n*6+x))*.14,v=Math.sin(n*6+x)*.035):(v=Math.sin(n*1.1+x)*.012,A=Math.sin(n*.8+x*2)*.012,a+=Math.sin(n*.35+x)*.1));let M=jt!=="walk"||(d-t)**2+(m-e)**2>(c>1.4?5200:2300);ar.add(M?_+"~":_,()=>nh(o,l,h%3,M),uh(d,y,m,a,c,c*(u||f?1:1+Math.sin(n*1.6+x)*.008),c,A,v)),s++};for(let o of Q.J.npcs)Math.abs(o[0]-t)<i&&Math.abs(o[2]-e)<i&&r(o[4],o._n??=o[6]||W2(o),o[9],o[0],o[1],o[2],o[3],o[5],o[8],o[9],!1);for(let[o,l,h,d,p,m]of fr.each())Math.abs(o-t)<i&&Math.abs(h-e)<i&&r(p.u.a,p.u.n,p.seed,o,l,h,d,p.s,p.u.f,p.seed*2+p.s*9,m.move);return ar.end(),s}var W2=n=>{let t=Q.J.npcs.indexOf(n);for(let e=t;e>=0;e--)if(Q.J.npcs[e][7]===n[7]&&Q.J.npcs[e][4]===n[4]&&Q.J.npcs[e][6])return Q.J.npcs[e][6];return""},Le={f:0,s:0,run:!1,keys:new Set},oo={column:1,statue:1.6,altar:2.4,sarcophagus:2.4,throne:1.8,fountain:3.6,well:2.4,obelisk:1.4,table:1.7,bookcase:1.4,cabinet:1.2,machine:1.8,tank:1.7,forge:2,cauldron:1.2,brazier:.8,pedestal:1,basin:1.4,barrel:.9,crate:1.2,cage:2.2,tent:0,orb:.8,tree:1.2};function ph(n,t){let e=Q.at(O.p,n,t);if(!e)return"wall";let i=Md(n,t,e.h),s=e.f,r=Q.at(O.p,O.x,O.z,bd),o=r?r.f:0,l=i-O.y;if(O.air?l>2.2:Math.abs(l)>((s|o)&4?13:fd))return l;for(let h=0;h<8;h++){let d=Q.at(O.p,n+Math.cos(h*.785)*nd,t+Math.sin(h*.785)*nd,ur);if(!d||$c(i,e.reg[1],d))return"wall"}for(let h of mn)if(h.t===3&&!h.open&&!(Gt.gm&&h.k>.6)&&Math.abs(h.y-O.y)<6){let d=n-h.x,p=t-h.z,m=Math.cos(h.r),a=Math.sin(h.r),c=d*m-p*a,g=d*a+p*m;if(Math.abs(c)<h.w/2+.5&&Math.abs(g)<1.5){let x=(O.x-h.x)*a+(O.z-h.z)*m;if(Math.abs(g)<Math.abs(x))return"secret"}}return{h:i}}var bd={},ur={},mh={table:2.65,altar:3.15,sarcophagus:2.8,crate:2.3,barrel:2.8,basin:2.7,pedestal:3.15,forge:2.9},X2=31,q2=14.6;function Md(n,t,e){for(let i of Mh){let s=mh[i.t];if(s&&Math.abs(i.y-e)<1&&O.y>i.y+s-1.2&&Math.hypot(n-i.x,t-i.z)<oo[i.t]+.5)return i.y+s}return e}wt.input=Le;wt.doors=()=>mn;wt.leap=()=>{jt==="walk"&&!O.air&&!ro&&(O.air=!0,O.vy=q2)};function Y2(n){let t=Q.at(O.p,O.x,O.z,bd);if(!t){O.air=!1;return}let e=Md(O.x,O.z,t.h),i=t.h+t.reg[1]-Al-.7;O.vy-=X2*n,O.y+=O.vy*n,O.vy>0&&O.y>Math.max(e,i)&&(O.y=Math.max(e,i),O.vy=0),O.y<=e&&(O.vy<=0||e-O.y>.6)&&(O.y=e,O.air=!1,O.dip=Math.min(1.1,Math.max(0,-O.vy)*.035),O.vy=0)}function $2(n,t){return n.filter(e=>Math.abs(e.x-O.x)<t&&Math.abs(e.z-O.z)<t)}var Mh=[];function Z2(n){let t=Le.f+(Le.keys.has("w")?1:0)-(Le.keys.has("s")?1:0),e=Le.s+(Le.keys.has("d")?1:0)-(Le.keys.has("a")?1:0);Le.keys.has("q")&&(O.yaw+=n*1.9),Le.keys.has("e")&&(O.yaw-=n*1.9);let i=Math.hypot(t,e);wt.moving=i>.05;let s=null;if(i>.05){let r=Q.at(O.p,O.x,O.z),o=(Le.run||i>.97&&Le.touch?15:8)*Math.min(1,i)*(r&&r.f&1?.6:1),l=(-Math.sin(O.yaw)*t+Math.cos(O.yaw)*e)/i*o*n,h=(-Math.cos(O.yaw)*t-Math.sin(O.yaw)*e)/i*o*n,d=Math.max(1,Math.ceil(Math.hypot(l,h)/.4));for(let p=0;p<d;p++){let m=O.x+l/d,a=O.z+h/d;for(let x of Mh){if(mh[x.t]&&O.y>x.y+mh[x.t]-1.2)continue;let f=(x.t==="column"?x.s||1:x.rad||oo[x.t])+.75,u=m-x.x,_=a-x.z,y=Math.hypot(u,_);y<f&&y>.01&&Math.abs(x.y-O.y)<5&&Math.hypot(O.x-x.x,O.z-x.z)>y-.001&&(m=x.x+u/y*f,a=x.z+_/y*f)}let c=ph(m,a);if(typeof c=="object"){O.x=m,O.z=a,O.air||(O.y=c.h);continue}typeof c=="number"&&(s=[c,m,a]);let g=!1;for(let[x,f]of Math.abs(l)>Math.abs(h)?[[m,O.z],[O.x,a]]:[[O.x,a],[m,O.z]])if(c=ph(x,f),typeof c=="object"){O.x=x,O.z=f,O.air||(O.y=c.h),g=!0;break}if(!g)break}}O.air&&Y2(n),O.dip=(O.dip||0)*Math.exp(-n*8),O.eye+=(O.y+Al-O.eye)*Math.min(1,n*(O.air?26:9)),s&&!O.air?wt.ledge={dy:s[0],x:s[1],z:s[2],t:3}:wt.ledge&&(wt.ledge.t-=n)<=0&&(wt.ledge=null)}var Sd=n=>{n.open=!0,(Gt.seen[Q.key].open||=[]).push(n.id),hr()};function gh(n,t){Oi.setFromCamera(new Bt(n/innerWidth*2-1,1-t/innerHeight*2),Be);let e=Oi.ray.origin,i=Oi.ray.direction,s=null;for(let r of mn){if(r.t!==3||r.open||Math.hypot(r.x-O.x,r.z-O.z)>14)continue;let o=Math.sin(r.r),l=Math.cos(r.r),h=i.x*o+i.z*l;if(Math.abs(h)<.05)continue;let d=((r.x-e.x)*o+(r.z-e.z)*l)/h;if(d<0||d>16||s&&d>s.t)continue;let p=e.x+i.x*d,m=e.y+i.y*d,a=e.z+i.z*d,c=(p-r.x)*l-(a-r.z)*o;if(Math.abs(c)>r.w/2+.7||m<r.y-.5||m>r.y+r.H+.5)continue;let g=!1;for(let x=1;x<d-1.6;x+=.8)if(!Q.at(O.p,e.x+i.x*x,e.z+i.z*x,ur)){g=!0;break}g||(s={d:r,t:d})}return s&&Sd(s.d),!!s}wt.knock=gh;function J2(){let n=null,t=[],e=Q.J.links.filter(i=>Math.abs(i.p[1]-O.y)<25).map(i=>[Math.hypot(i.p[0]-O.x,i.p[2]-O.z),i]).sort((i,s)=>i[0]-s[0]);if(e[0]?.[0]<9){let i=e[0][1].p;for(let[s,r]of e){if(t.length>3||s>26||s>=9&&Math.hypot(r.p[0]-i[0],r.p[2]-i[2])>18)continue;let o=r.q[1]>r.p[1]+5,l=r.q[1]<r.p[1]-5,h=en.find(p=>p.k===r.to),d=`${o?"Go up":l?"Go down":"Go on"} to ${r.to===Q.key?r.n:Sh(h)}`;t.some(p=>p.text===d)||t.push({text:d,go:()=>r.to===Q.key?El(r.q):ds(r.to,r.q)})}n=t[0]}for(let i of mn)i.t===3&&!i.open&&!Gt.gm&&i.inner&&Math.hypot(i.x-O.x,i.z-O.z)<6.5&&Math.abs(i.y-O.y)<6&&t.unshift(n={id:"S"+i.x,text:"Open the hidden door",go:()=>Sd(i)});if(!n&&wt.ledge){let i=wt.ledge;n={id:"C"+Math.round(i.x)+Math.round(i.z),text:`Climb ${i.dy>0?"up":"down"} ${Math.round(Math.abs(i.dy))} ft`,go:()=>{let s=Q.settle(i.x+(i.x-O.x)*3,O.y+i.dy,i.z+(i.z-O.z)*3,8);if(s){let r=O.yaw;ao(s),O.yaw=r}wt.ledge=null}}}if(!n&&Q){let i=K2().find(s=>Math.hypot(s.x-O.x,s.z-O.z)<7&&s.p===O.p);i&&(n={id:"H"+i.x,text:Gt.gm?i.text:i.text.replace(/ to .*/,""),go:()=>El(i.to)})}wt.acts=t.length?t:n?[n]:[],C2=n,ee.prompt(wt.acts.map(i=>i.text))}var Sh=n=>(n?.n||"").split(" \xB7 ")[0],El=n=>{let t=Q.settle(n[0],n[1],n[2],40);t&&ao(t)},K2=()=>Q._h||=(en.find(n=>n.k===Q.key)?.h||[]).map(n=>({...n,p:Q.pieces[n.p]}));wt.act=(n=0)=>wt.acts?.[n]?.go();function j2(){let n=Gt.seen[Q.key]||={rooms:[],c:""};lr=new Set(n.c?n.c.split(","):[]),Array.isArray(n.rooms)||(n.rooms=[])}var xh=()=>Q.J.sky?16:8;function Q2(){let n=Q.at(O.p,O.x,O.z);if(!n)return;let t=Q.pieces.indexOf(O.p),e=!1,i=(m,a)=>{let c=`${t}.${Math.floor((m-O.p.x)/xh())}.${Math.floor((a-O.p.z)/xh())}`;lr.has(c)||(lr.add(c),e=!0)},s=mn.filter(m=>m.t===3&&!m.open&&!(Gt.gm&&m.k>.4)&&Math.hypot(m.x-O.x,m.z-O.z)<52),r=(m,a)=>s.some(c=>{let g=Math.cos(c.r),x=Math.sin(c.r),f=(m-c.x)*g-(a-c.z)*x,u=(m-c.x)*x+(a-c.z)*g,_=(O.x-c.x)*x+(O.z-c.z)*g;return Math.abs(f)<c.w/2+2&&(Math.abs(u)<2||u*_<0&&Math.abs(u)<6)});i(O.x,O.z);let o=Q.J.sky,l=o?40:24,h=o?140:44,d=o?8:4;for(let m=0;m<l;m++){let a=m/l*6.283;for(let c=4;c<h;c+=d){let g=O.x+Math.cos(a)*c,x=O.z+Math.sin(a)*c;if(!Q.at(O.p,g,x,ur)||r(g,x))break;i(g,x)}}for(let m of Q.J.links)if(Math.hypot(m.p[0]-O.x,m.p[2]-O.z)<14&&Math.abs(m.p[1]-O.y)<25){let a=Gt.seen[Q.key].stairs||=[],c=yd(m).join(" ");a.some(g=>g.n===c&&g.p[0]===m.p[0])||(a.push({n:c,p:m.p}),wt.dirty=!0)}e&&(Gt.seen[Q.key].c=[...lr].join(","),wt.dirty=!0);let p=n.reg[3]?-1:n.room;p!==Hn&&!(p<0&&Hn>=0&&Math.hypot(Q.rooms[Hn].cx-O.x,Q.rooms[Hn].cz-O.z)<14)&&(Hn=p,p>=0?Eh(p):ee.leave())}var wh=n=>{let t=n.t||"Unnamed room";return Gt.gm?t:/secret|hidden|conceal|trap|false|fake|illus|ambush|disguis|decoy|lair|nest|den\b|treasur|wight|wraith|ghoul|ghost|zombie|undead|demon|dragon|wyrm|troll|goblin|ogre|giant|golem|spider|beast|monster|guard/i.test(t)?/cave|tunnel|cavern/i.test(t)?"Unmarked cave":"Unmarked chamber":t.replace(/\s*\(.*$|[,;:]? (with|leading|leads|containing|guarded)\b.*$|:.*$/i,"").trim()||"Unmarked chamber"};wt.title=wh;var tx=n=>({...n,t:wh(n)});function Eh(n){let t=Q.rooms[n],e=Gt.seen[Q.key],i=!e.rooms.includes(t.id);i&&(e.rooms.push(t.id),wt.dirty=!0),ee.banner(wh(t),`${en.find(s=>s.k===Q.key).n}, ${dd().toLowerCase()}`,i),ee.card(tx(t),yh[t.id]||wd(n),Gt.gm?cr[t.id]:null,i,!1,!0),ee.count(e.rooms.length,Q.rooms.length)}var ad={bench:"benches",torch:"torches",bookcase:"bookcases",niche:"niches",shelf:"shelves",trash:"litter",reeds:"reeds",rubble:"rubble",bones:"bones",corpse:"corpses",coins:"coins",straw:"straw",lichen:"lichen",coral:"coral",manacles:"manacles",dais:"daises",sarcophagus:"sarcophagi",web:"webs"},ex=new Set(["trash","rubble","bones","coins","straw","lichen","coral","manacles","reeds"]),nx=n=>`${n.a>9e3?"A wide stretch":n.a>2500?"A stretch":"A small patch"} of open ground in the ruined city.`,ix={set:"Set",thoth:"Thoth",heqet:"Heqet",geom:"patterns",magic:"magical signs",woman:"women",sea:"the sea",sun:"the sun",moon:"the moon",feast:"a feast",hand:"hands",ibis:"ibises",croc:"crocodiles",building:"buildings"},ld={paint:"Wall paintings",mosaic:"Mosaics",relief:"Carved reliefs",graffiti:"Graffiti",tapestry:"Tapestries"},cd=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;function wd(n){if(!Q._in){Q._in=Q.rooms.map(()=>new Map);for(let h of Q.J.props)for(let d of Q.pieces){let p=Q.at(d,h.x,h.z);if(p&&Math.abs(p.h-h.y)<2){if(p.room>=0){let m=Q._in[p.room];m.set(h.t,(m.get(h.t)||0)+1)}break}}}let t=Q.rooms[n],e=[],i=t.a>3500?"huge ":t.a>1400?"large ":t.a<220?"small ":"";if(t.o&&e.push(nx(t)),!t.st&&!t.o)return"";let s=t.st==="cave"?`${i}cave`:`${i}${{pebbled:"pebble-walled",fused:"smooth white",dark:"dark stone",carved:"carved"}[t.st]||"stone"} chamber`;t.o||e.push(`${/^[aeiou]/i.test(s)?"An":"A"} ${s}, about ${Math.round(t.h)} feet high.`);let r=[...Q._in[n]].map(([h,d])=>ex.has(h)?ad[h]:d===1?`${/^[aeiou]/.test(h)?"an":"a"} ${h}`:`${d>6?"many":["","","two","three","four","five","six"][d]} ${ad[h]||h+"s"}`);r.length&&e.push(`It holds ${cd(r.slice(0,8))}.`);let o=new Map;for(let h of Q.J.murals)if(h.room===n){let d=o.get(h.k)||o.set(h.k,new Set).get(h.k);h.m.forEach(p=>d.add(h.g?p:ix[p]||`${p}s`))}for(let[h,d]of o)e.push(d.size?`${ld[h]} show ${cd([...d].slice(0,5))}.`:`${ld[h]} ${h==="graffiti"?"covers":"cover"} the walls.`);let l=[...new Set(Q.J.npcs.filter(h=>h[7]===n&&h[6]).map(h=>h[6]))];return l.length&&Gt.gm&&e.push(`Here: ${l.slice(0,5).join("; ")}.`),e.join(" ")}function sx(n){if(vl[n])return vl[n];let t=Q.pieces[n],e=Math.round(1/t.cell),i=Math.floor(t.w/e),s=Math.floor(t.h/e),r=[92,134,150],o=document.createElement("canvas");o.width=i,o.height=s;let l=o.getContext("2d"),h=l.createImageData(i,s),d=h.data;for(let p=0;p<s;p++)for(let m=0;m<i;m++){let a=(p*t.w+m)*e,c=t.reg[a];if(!c){if(t.fl[a]&1){let y=(p*i+m)*4;d[y]=r[0],d[y+1]=r[1],d[y+2]=r[2],d[y+3]=255}continue}let g=Q.regs[c-1],x=t.fl[a],f=(p*i+m)*4,u=!(t.reg[a-1]&&t.reg[a+e]&&t.reg[a-t.w]&&t.reg[a+e*t.w]),_=u?[52,38,26]:x&1?[84,122,134]:x&4?[160,128,84]:Q.J.sky&&g[4]?[170,178,128]:g[5]===1?[176,156,128]:g[3]?[196,180,148]:[222,207,172];d[f]=_[0],d[f+1]=_[1],d[f+2]=_[2],d[f+3]=255}return l.putImageData(h,0,0),vl[n]=o}function Ed(n,t){let e=Q.pieces.indexOf(O.p),i=O.p,s=n.getContext("2d"),r=n.width,o=n.height,l=(t?wt.mapZoom||3:2.2*(r/240))*(Q.J.sky?.4:1),h=xh();s.setTransform(1,0,0,1,0,0),s.globalCompositeOperation="source-over",s.clearRect(0,0,r,o);let d=(t&&wt.mapAt?wt.mapAt[0]:O.x)-i.x,p=(t&&wt.mapAt?wt.mapAt[1]:O.z)-i.z;if(s.setTransform(l,0,0,l,r/2-d*l,o/2-p*l),!(Gt.gm&&Gt.fullmap)){s.beginPath();let g=d-r/l/2-h,x=d+r/l/2+h,f=p-o/l/2-h,u=p+o/l/2+h;for(let _=Math.floor(f/h);_*h<u;_++)for(let y=Math.floor(g/h);y*h<x;y++)lr.has(`${e}.${y}.${_}`)&&s.rect(y*h-.1,_*h-.1,h+.2,h+.2);s.fillStyle="#000",s.fill(),s.globalCompositeOperation="source-in"}s.imageSmoothingEnabled=l<2,s.drawImage(sx(e),0,0),s.globalCompositeOperation="source-over";let a=new Set(Gt.seen[Q.key].rooms);if(t){s.setTransform(1,0,0,1,0,0),s.textAlign="center",s.font=`600 ${Math.max(11,Math.min(20,l*4.4))}px Georgia,serif`;for(let g of Q.rooms){if(Q.pieces[g.p]!==i||!(Gt.gm&&Gt.fullmap||a.has(g.id)))continue;let x=r/2+((g.cx??g.x)-i.x-d)*l,f=o/2+((g.cz??g.z)-i.z-p)*l;if(x<0||f<0||x>r||f>o)continue;s.lineWidth=3,s.strokeStyle="rgba(240,228,196,.9)";let u=g.id.replace(/^.*-/,"");s.strokeText(u,x,f),s.fillStyle="#5a1f16",s.fillText(u,x,f)}for(let g of Q.J.links){let x=r/2+(g.p[0]-i.x-d)*l,f=o/2+(g.p[2]-i.z-p)*l;!(Gt.gm&&Gt.fullmap)&&!lr.has(`${e}.${Math.floor((g.p[0]-i.x)/h)}.${Math.floor((g.p[2]-i.z)/h)}`)||(s.fillStyle="#b8641e",s.beginPath(),s.arc(x,f,5,0,7),s.fill())}}if(t&&Gt.gm){s.setTransform(1,0,0,1,0,0),s.font="700 14px Georgia,serif",s.textAlign="center";for(let g of mn)if(g.t===3){let x=r/2+(g.x-i.x-d)*l,f=o/2+(g.z-i.z-p)*l;s.fillStyle="#7a1fa0",s.beginPath(),s.arc(x,f,8,0,7),s.fill(),s.fillStyle="#fff",s.fillText("S",x,f+5)}}s.setTransform(1,0,0,1,r/2+(O.x-i.x-d)*l,o/2+(O.z-i.z-p)*l),s.rotate(-O.yaw);let c=t?1.5:r/240;s.scale(c,c),s.fillStyle="#c8321e",s.strokeStyle="#fff4d8",s.lineWidth=1.5,s.beginPath(),s.moveTo(0,-8),s.lineTo(6,7),s.lineTo(0,3.5),s.lineTo(-6,7),s.closePath(),s.fill(),s.stroke()}var an=null,rx=[];async function Hi(n){Gt.gm||(n="walk"),n!=="walk"&&_d(),jt=n;let t=n!=="walk";document.body.dataset.mode=n,document.pointerLockElement&&document.exitPointerLock(),Q&&(Q.group.visible=n!=="all",Q.ceil.visible=n==="walk"),zi&&(zi.visible=n==="walk");for(let i of fh)i.visible=n==="walk";let e=!t&&Q?.J.sky;if(ge.fog.density=t?0:e?.0017:Fi.d,ge.fog.color.copy(e?ed:bl),ge.background.copy(e?ed:bl),rr.visible=!t,sr.forEach(i=>{i.visible=!t}),Sl.intensity=t?3:e?2.7:0,Ml.intensity=t?4.6:1.05*Gt.bright,Be.far=t?9e3:e?2600:420,Be.near=t?2:e?.5:.25,Be.fov=t?45:Ad(),Be.updateProjectionMatrix(),Jn[0]=1e9,n==="god"){Nt.x=O.x,Nt.y=O.y,Nt.z=O.z,Nt.d=Math.min(Nt.d,420);for(let i of wl)bh(i)}if(n==="all"){or.begin(),or.end(),ar.begin(),ar.end();for(let r of mn)r.obj&&(ge.remove(r.obj),r.obj=null);an||await ox();let i=new un().setFromObject(an),s=i.getCenter(new B);Nt.x=s.x,Nt.y=s.y,Nt.z=s.z,Nt.d=i.getSize(Zn).length()*(innerWidth<innerHeight?1.15:.75),Nt.po=1.05}else an&&(an.visible=!1);n==="all"&&an&&(an.visible=!0),n==="all"&&(Sl.intensity=1.6,Ml.intensity=1.5),ee.mode(n),Th(0)}async function ox(){let n=await(await fetch("data/overview.bin")).arrayBuffer(),t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let e=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e)));an=new Oe,rx=[],i.forEach((s,r)=>{let o=new Pe;o.setAttribute("position",new Ae(new Int16Array(n,4+e+s.v[0],s.v[1]),3)),o.setIndex(new Ae(new Uint32Array(n,4+e+s.i[0],s.i[1]),1)),o.computeBoundingSphere();let l=new ue(o,new On({color:new Ut().setHSL(r*.137%1,.38,.58),flatShading:!0,side:Xe}));l.userData.key=s.k,l.userData.c=s.c,an.add(l)}),ge.add(an)}var Oi=new Yr;function Td(n,t){Oi.setFromCamera(new Bt(n/innerWidth*2-1,1-t/innerHeight*2),Be);let e=Oi.ray.origin,i=Oi.ray.direction;if(jt==="all"){let r=Oi.intersectObjects(an.children)[0];if(r){let o=r.object.userData.key;ee.pickLevel(en.find(l=>l.k===o),()=>{jt="god",o===Q.key?Hi("god"):ds(o)})}return}let s=null;for(let r of Q.pieces)for(let o=0,l=1;o<3e3;o+=2){let h=e.x+i.x*o,d=e.y+i.y*o,p=e.z+i.z*o,m=Q.at(r,h,p);if(m){if(d<=m.h+.2&&l>0){(!s||o<s.t)&&(s={t:o,x:h,y:m.h,z:p,room:m.room,p:r});break}l=d-m.h}if(d<-3500)break}if(!s)return ee.card(null);if(wt.pick=s,s.room>=0){let r=Q.rooms[s.room];ee.card(r,yh[r.id]||wd(s.room),Gt.gm?cr[r.id]:null,!1,!0)}else ee.card({id:"",t:"Passage"},"",null,!1,!0)}wt.walkHere=()=>{let n=wt.pick;if(n){let t=Q.settle(n.x,n.y,n.z,14);t&&(ao(t),Hi("walk"))}};wt.goRoom=async(n,t)=>{let e=()=>{let i=Q.rooms.find(r=>r.id===t);if(!i)return;let s=Q.settle(i.cx??i.x,i.y,i.cz??i.z,25);s&&ao(s),Hn=-2,jt!=="walk"&&(jt="god",Hi("god"),Nt.d=150)};if(Q.key!==n){let i=en.find(s=>s.k===n).r.find(s=>s[0]===t);await ds(n,i&&[i[2],i[3],i[4]])}e()};var ax=dt("labels"),yl=[];function lx(){let n=[];if(jt==="god"&&Q){for(let r of Q.rooms)n.push([r.cx??r.x,r.y+9,r.cz??r.z,r.id.replace(/^.*-/,""),"r",r.t]);if(wt.showMobs!==!1){for(let r of Q.J.npcs)r[6]&&n.push([r[0],r[1]+9*r[5],r[2],r[6],"n"]);for(let r of fr.groups)n.push([r.x,r.y+11,r.z,r.name,"w"])}}else if(jt==="all"&&an)for(let r of an.children)n.push([...r.userData.c,Sh(en.find(o=>o.k===r.userData.key)),"l"]);let t=0,e=[],i=innerWidth,s=innerHeight;for(let r of["l","w","r","n"])for(let o of n){if(o[4]!==r||t>=(Bi?70:130)||(Zn.set(o[0],o[1],o[2]),jt==="god"&&Zn.distanceTo(Be.position)>(r==="n"?230:900))||(Zn.project(Be),Zn.z>1||Math.abs(Zn.x)>1||Math.abs(Zn.y)>1))continue;let l=(Zn.x+1)/2*i,h=(1-Zn.y)/2*s,d=r==="r"&&Nt.d<190,p=d&&o[5]?`${o[3]} ${o[5]}`:o[3],m=Math.min(190,p.length*(r==="l"?7.6:6.6))/2+3;if(h<96||e.some(c=>Math.abs(c[0]-l)<c[2]+m&&Math.abs(c[1]-h)<15))continue;e.push([l,h,m]);let a=yl[t];a||(a=document.createElement("span"),ax.append(a),yl.push(a)),t++,a._t!==p&&(a.textContent=a._t=p),a.className=o[4],a.style.transform=`translate(${l.toFixed(1)}px,${h.toFixed(1)}px) translate(-50%,-50%)`,a.hidden=!1}for(let r=t;r<yl.length;r++)yl[r].hidden=!0}var pi=0,hh=0,Ad=()=>innerWidth<innerHeight?82:72;function Th(n,t){if(!Q)return;mi.info.reset(),pi+=n;let e=innerWidth,i=innerHeight;if((ln._w!==e||ln._h!==i)&&(ln._w=e,ln._h=i,mi.setSize(e,i,!1),Be.aspect=e/i,jt==="walk"&&(Be.fov=Ad(Be.aspect)),Be.updateProjectionMatrix()),fr.step(n,O.x,O.z),jt==="walk"){Math.hypot(O.x-Jn[0],O.z-Jn[1])>14&&(Jn=[O.x,O.z],sd(O.x,O.z,id()),Mh=$2(Q.J.props,40).filter(r=>oo[r.t])),Z2(n),z2(O.x,O.z,n?1:99),rd(n,O.x,O.z,150),od(pi,O.x,O.z,id()*.8),F2(n||1,pi);let s=wt.moving?Math.sin(pi*8.4)*.045:0;Be.position.set(O.x,O.eye+s-O.dip,O.z),Be.rotation.set(O.pitch,O.yaw,0),rr.position.set(O.x+Math.cos(O.yaw)*1.1*ch.side-Math.sin(O.yaw)*.6,O.eye-.2,O.z-Math.sin(O.yaw)*1.1*ch.side-Math.cos(O.yaw)*.6),rr.intensity=62*Gt.bright*(.96+.04*Math.sin(pi*11)*Math.sin(pi*4.1)),Ml.intensity=(Q.J.sky?2.1:.8+.7*(.0115-Fi.d)/.0068)*Gt.bright,Q.J.sky&&(rr.intensity=0),Iu(Q,O.p),O2(n||1),tn.uTime.value=pi,tn.uBake.value=1.15*Gt.bright,tn.uAo.value=1,tn.uLamp.value.copy(rr.position),tn.uLampK.value=Q.J.sky?0:1.4*Gt.bright,hh+=n,(hh>.2||!n)&&(hh=0,k2(),Q2(),J2(),Ed(dt("mini"),!1))}else tn.uBake.value=tn.uAo.value=tn.uLampK.value=0,cx(),jt==="god"&&((Jn[0]===1e9||Math.hypot(Nt.x-Jn[0],Nt.z-Jn[1])>60)&&(Jn=[Nt.x,Nt.z],sd(Nt.x,Nt.z,Bi?260:500)),od(pi,Nt.x,Nt.z,Bi?260:500),rd(n,Nt.x,Nt.z,Bi?200:400));t||(mi.render(ge,Be),jt==="walk"&&!Q.J.sky&&ch.draw(mi,Be.aspect,n,pi,O,wt.moving,Gt.bright),jt!=="walk"&&lx())}function cx(){Nt.po=Math.min(1.5,Math.max(.08,Nt.po)),Nt.d=Math.min(8e3,Math.max(25,Nt.d));let n=Math.sin(Nt.po);Be.position.set(Nt.x+Math.sin(Nt.az)*n*Nt.d,Nt.y+Math.cos(Nt.po)*Nt.d,Nt.z+Math.cos(Nt.az)*n*Nt.d),Be.lookAt(Nt.x,Nt.y,Nt.z)}wt.render=Th;wt.openLevel=ds;wt.setMode=Hi;wt.drawMap=Ed;wt.loadGM=vh;wt.setGM=async n=>{Gt.gm=n,hr(),document.body.dataset.role=n?"gm":"player";for(let t of mn)t.obj&&(ge.remove(t.obj),t.obj=null);!n&&jt!=="walk"&&Hi("walk"),n&&await vh(),Hn>=0&&jt==="walk"&&Eh(Hn)};wt.travel=async(n,t)=>{n!==Q.key?await ds(n,t):El(t),jt!=="walk"&&(jt="god",Hi("god"))};wt.enter=()=>{Hn>=0&&jt==="walk"&&Eh(Hn)};wt.save=hr;wt.jump=El;wt.tap=Td;wt.can=ph;wt.scene=ge;wt.renderer=mi;wt.THREE={Scene:Ai,PerspectiveCamera:Fe,Color:Ut,Vector3:B,Mesh:ue,BoxGeometry:Fn,MeshLambertMaterial:On,HemisphereLight:Pi,DirectionalLight:Ws,WebGLRenderTarget:Cn};wt.being=nh;wt.prop=sh;wt.things=Cl;wt.cam=Be;wt.ray=Oi;wt.counts=()=>({info:mi.info.render,doors:mn.length});var hd=0;wt.run=!0;function Cd(n){let t=Math.min(.05,(n-hd)/1e3||0);hd=n,wt.run&&!ro&&!document.hidden&&Th(t),requestAnimationFrame(Cd)}setInterval(()=>{wt.dirty&&(wt.dirty=!1,Gt.pos=[O.x,O.y,O.z],hr())},4e3);addEventListener("pagehide",()=>{Gt.pos=[O.x,O.y,O.z],hr()});var us=new Map,_h=dt("stick"),Rd=dt("nub"),Ah=0,fs=null,hx=(n,t)=>{let e=Nt.d*.0011,i=Math.cos(Nt.az),s=Math.sin(Nt.az);Nt.x-=(n*i+t*s)*e,Nt.z-=(-n*s+t*i)*e};ln.addEventListener("pointerdown",n=>{ln.setPointerCapture?.(n.pointerId);let t={x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,b:n.button,locked:document.pointerLockElement===ln,move:jt==="walk"&&n.pointerType==="touch"&&n.clientX<innerWidth*.45,type:n.pointerType};t.move&&[...us.values()].some(e=>e.move)&&(t.move=!1),us.set(n.pointerId,t),Ah=us.size>1?99:0,fs=null,t.move&&(_h.hidden=!1,_h.style.transform=`translate(${n.clientX}px,${n.clientY}px)`,Rd.style.transform=""),ee.closeMenus(),jt==="walk"&&n.pointerType==="mouse"&&wt.lock!==!1&&ln.requestPointerLock?.()?.catch?.(()=>{wt.lock=!1})});ln.addEventListener("pointermove",n=>{if(document.pointerLockElement===ln){O.yaw-=n.movementX*.0024,O.pitch=Math.max(-1.4,Math.min(1.4,O.pitch-n.movementY*.0024));return}let t=us.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,Ah+=Math.abs(e)+Math.abs(i),jt==="walk"){if(t.move){let r=t.x-t.sx,o=t.y-t.sy,l=Math.hypot(r,o),h=52;l>h&&(r*=h/l,o*=h/l),Rd.style.transform=`translate(${r}px,${o}px)`;let d=l<7?0:1;Le.s=r/h*d,Le.f=-o/h*d,Le.touch=!0}else{let r=t.type==="touch"?.0062:.004;O.yaw+=e*r,O.pitch=Math.max(-1.4,Math.min(1.4,O.pitch+i*r))}return}let s=[...us.values()];if(s.length===2){let[r,o]=s,l=Math.hypot(r.x-o.x,r.y-o.y),h=Math.atan2(r.y-o.y,r.x-o.x),d=(r.y+o.y)/2;if(fs){Nt.d*=fs.d/Math.max(20,l);let p=h-fs.an;p=Math.atan2(Math.sin(p),Math.cos(p)),Nt.az+=p,Nt.po-=(d-fs.my)*.005}fs={d:l,an:h,my:d}}else t.b===2||n.shiftKey?(Nt.az-=e*.006,Nt.po-=i*.005):hx(e,i)});var Id=n=>{let t=us.get(n.pointerId);us.delete(n.pointerId),fs=null,t&&(t.move&&(_h.hidden=!0,Le.f=Le.s=0),Ah<9&&n.type==="pointerup"&&(jt!=="walk"?Td(n.clientX,n.clientY):t.locked?gh(innerWidth/2,innerHeight/2):gh(n.clientX,n.clientY)))};ln.addEventListener("pointerup",Id);ln.addEventListener("pointercancel",Id);ln.addEventListener("contextmenu",n=>n.preventDefault());ln.addEventListener("wheel",n=>{n.preventDefault(),jt!=="walk"&&(Nt.d*=Math.exp(n.deltaY*.0012))},{passive:!1});var Tl={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"q",ArrowRight:"e",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q"};addEventListener("keydown",n=>{n.target.matches?.("input,select,textarea")||(Tl[n.code]&&(Le.keys.add(Tl[n.code]),jt==="walk"&&n.preventDefault()),Le.run=n.shiftKey,n.code==="Space"&&jt==="walk"&&n.target===document.body&&(n.preventDefault(),wt.leap()),!n.repeat&&(/^Digit[1-4]$/.test(n.code)&&wt.act(+n.code[5]-1),(n.code==="KeyE"||n.code==="Enter"&&n.target===document.body)&&wt.act(),n.code==="KeyG"&&Hi(jt==="walk"?"god":"walk"),n.code==="KeyM"&&ee.map(),n.code==="Escape"&&ee.closeMenus()))});addEventListener("keyup",n=>{Tl[n.code]&&Le.keys.delete(Tl[n.code]),Le.run=n.shiftKey});addEventListener("blur",()=>Le.keys.clear());(async()=>{try{en=wt.index=await(await fetch("data/index.json")).json()}catch{ee.fail("The dungeon data did not load. If you opened this file directly, serve the folder from a web server instead.");return}document.body.dataset.role=Gt.gm?"gm":"player",ee.init(wt);let n=decodeURIComponent(location.hash.slice(1)),t=n&&en.flatMap(e=>e.r.map(i=>[e.k,i])).find(([,e])=>e[0]===n);t?await ds(t[0],[t[1][2],t[1][3],t[1][4]]):await ds(en.some(e=>e.k===Gt.level)?Gt.level:"AV",Gt.pos),wt.ready=!0,requestAnimationFrame(Cd)})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
