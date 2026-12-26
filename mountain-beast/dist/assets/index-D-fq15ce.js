(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var wo=`attached`,Tc=1e3,Sl=1001,Cl=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,P=2303,dt=2400,ft=2401,pt=2402,F=3200,mt=3201,ht=`srgb`,I=`srgb-linear`,L=`linear`,gt=`srgb`,_t=7680,vt=35044,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,R(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=1234567,nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fn={DEG2RAD:nn,RAD2DEG:rn,generateUUID:an,clamp:B,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(tn=e);let t=tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*nn},radToDeg:function(e){return e*rn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new H,hn=new pn,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new U,_n=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?L:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:L,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=bt(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var er=0,tr=new H,nr=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Sl,i=Sl,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=an(),this.name=``,this.source=new Tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tr).x}get height(){return this.source.getSize(tr).y}get depth(){return this.source.getSize(tr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tc:e.x-=Math.floor(e.x);break;case Sl:e.x=e.x<0?0:1;break;case Cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Tc:e.y-=Math.floor(e.y);break;case Sl:e.y=e.y<0?0:1;break;case Cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=300,nr.DEFAULT_ANISOTROPY=1;var rr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rr(0,0,e,t),this.scissorTest=!1,this.viewport=new rr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=Sl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sr=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=Sl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new H,lr=new W,ur=new H(0,0,0),dr=new H(1,1,1),fr=new H,pr=new H,mr=new H,hr=new W,gr=new pn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new H,xr=new pn,Sr=new W,Cr=new H,wr=new H,Tr=new H,Er=new pn,ei=new H(1,0,0),ti=new H(0,1,0),ni=new H(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new _r,r=new pn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};si.DEFAULT_UP=new H(0,1,0),si.DEFAULT_MATRIX_AUTO_UPDATE=!0,si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=on(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=di[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return yn.workingToColorSpace(hi.copy(this),e),Math.round(B(hi.r*255,0,255))*65536+Math.round(B(hi.g*255,0,255))*256+Math.round(B(hi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=ht){yn.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi);let n=sn(fi.h,pi.h,t),r=sn(fi.s,pi.s,t),i=sn(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new G;G.NAMES=di;var gi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},_i=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new H,yi=new H,bi=new H,xi=new H,Si=new H,Ci=new H,wi=new H,Ti=new H,Ei=new H,ea=new H,ta=new rr,na=new rr,ra=new rr,ia=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vi.subVectors(r,t),yi.subVectors(n,t),bi.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(yi),s=vi.dot(bi),c=yi.dot(yi),l=yi.dot(bi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xi.x),s.addScaledVector(a,xi.y),s.addScaledVector(o,xi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ta.setScalar(0),na.setScalar(0),ra.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,i.x),a.addScaledVector(na,i.y),a.addScaledVector(ra,i.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),yi.subVectors(e,t),vi.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),vi.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Si.subVectors(r,n),Ci.subVectors(i,n),Ti.subVectors(e,n);let s=Si.dot(Ti),c=Ci.dot(Ti);if(s<=0&&c<=0)return t.copy(n);Ei.subVectors(e,r);let l=Si.dot(Ei),u=Ci.dot(Ei);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Si,a);ea.subVectors(e,i);let f=Si.dot(ea),p=Ci.dot(ea);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ci,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Si,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sa):sa.fromBufferAttribute(r,t),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),ga.subVectors(this.max,ha),la.subVectors(e.a,ha),ua.subVectors(e.b,ha),da.subVectors(e.c,ha),fa.subVectors(ua,la),pa.subVectors(da,ua),ma.subVectors(la,da);let t=[0,-fa.z,fa.y,0,-pa.z,pa.y,0,-ma.z,ma.y,fa.z,0,-fa.x,pa.z,0,-pa.x,ma.z,0,-ma.x,-fa.y,fa.x,0,-pa.y,pa.x,0,-ma.y,ma.x,0];return!ya(t,la,ua,da,ga)||(t=[1,0,0,0,1,0,0,0,1],!ya(t,la,ua,da,ga))?!1:(_a.crossVectors(fa,pa),t=[_a.x,_a.y,_a.z],ya(t,la,ua,da,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new H,new H,new H,new H,new H,new H,new H,new H],sa=new H,ca=new aa,la=new H,ua=new H,da=new H,fa=new H,pa=new H,ma=new H,ha=new H,ga=new H,_a=new H,va=new H;function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){va.fromArray(e,a);let o=i.x*Math.abs(va.x)+i.y*Math.abs(va.y)+i.z*Math.abs(va.z),s=t.dot(va),c=n.dot(va),l=r.dot(va);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),xa=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&R(`DataUtils.toHalfFloat(): Value out of range.`),e=B(e,-65504,65504),ba.floatView[0]=e;let t=ba.uint32View[0],n=t>>23&511;return ba.baseTable[n]+((t&8388607)>>ba.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return ba.uint32View[0]=ba.mantissaTable[ba.offsetTable[t]+(e&1023)]+ba.exponentTable[t],ba.floatView[0]}(e)}},Sa=new H,Ca=new V,wa=0,K=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},Ta=class extends K{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends K{constructor(e,t,n){super(new Uint32Array(e),t,n)}},eo=class extends K{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new aa,no=new H,ro=new H,io=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new W,so=new si,co=new H,lo=new aa,uo=new aa,fo=new H,po=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,lo.min),this.boundingBox.expandByPoint(fo),fo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(lo.min,uo.min),lo.expandByPoint(fo),fo.addVectors(lo.max,uo.max),lo.expandByPoint(fo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new K(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new K(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new K(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mo=new H,ho=new H,go=new U,_o=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mo.subVectors(n,t).cross(ho.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||go.getNormalMatrix(e),r=this.coplanarPoint(mo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vo=0,yo=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _o().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bo=new H,xo=new H,So=new H,Co=new H,e=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bo.copy(this.origin).addScaledVector(this.direction,t),bo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xo.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(xo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=Co.dot(this.direction),s=-Co.dot(So),c=Co.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xo).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;bo.subVectors(e.center,this.origin);let n=bo.dot(this.direction),r=bo.dot(bo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends yo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eo=new W,es=new e,ts=new io,ns=new H,rs=new H,is=new H,as=new H,os=new H,ss=new H,cs=new H,ls=new H,us=class extends si{constructor(e=new po,t=new To){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ss.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(os.fromBufferAttribute(s,e),a?ss.addScaledVector(os,r):ss.addScaledVector(os.sub(t),r))}t.add(ss)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(i),es.copy(e.ray).recast(e.near),ts.containsPoint(es.origin)===!1&&(es.intersectSphere(ts,ns)===null||es.origin.distanceToSquared(ns)>(e.far-e.near)**2)||(Eo.copy(i).invert(),es.copy(e.ray).applyMatrix4(Eo),(n.boundingBox===null||es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ds(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ds(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ds(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ds(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ds(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,rs),e.getVertexPosition(c,is),e.getVertexPosition(l,as);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ls.copy(s),ls.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ls);return c<n.near||c>n.far?null:{distance:c,point:ls.clone(),object:e}}(e,t,n,r,rs,is,as,cs);if(u){let e=new H;ia.getBarycoord(cs,rs,is,as,e),i&&(u.uv=ia.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=ia.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=ia.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};ia.getNormal(rs,is,as,t.normal),u.face=t,u.barycoord=e}return u}var fs=new rr,ps=new rr,ms=new rr,hs=new rr,gs=new W,_s=new H,vs=new io,ys=new W,bs=new e,xs=class extends us{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=wo,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new aa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_s),this.boundingBox.expandByPoint(_s)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new io),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_s),this.boundingSphere.expandByPoint(_s)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(r),e.ray.intersectsSphere(vs)!==!1&&(ys.copy(r).invert(),bs.copy(e.ray).applyMatrix4(ys),this.boundingBox===null||bs.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,bs))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ps.fromBufferAttribute(r.attributes.skinIndex,e),ms.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(fs.copy(t),t.set(0,0,0,0)):(fs.set(t.x,t.y,t.z,1),t.set(0,0,0)),fs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ms.getComponent(e);if(r!==0){let i=ps.getComponent(e);gs.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(hs.copy(fs).applyMatrix4(gs),r)}}return t.isVector4&&(t.w=fs.w),t.applyMatrix4(this.bindMatrixInverse)}},Ss=class extends si{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Cs=class extends nr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ws=new W,Ts=new W,Es=class e{constructor(e=[],t=[]){this.uuid=an(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ts;ws.multiplyMatrices(i,t[r]),ws.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cs(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new Ss),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ec=class extends K{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tc=new W,nc=new W,rc=[],ic=new aa,ac=new W,oc=new us,sc=new io,cc=class extends us{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ac)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tc),ic.copy(e.boundingBox).applyMatrix4(tc),this.boundingBox.union(ic)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tc),sc.copy(e.boundingSphere).applyMatrix4(tc),this.boundingSphere.union(sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(oc.geometry=this.geometry,oc.material=this.material,oc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(n),e.ray.intersectsSphere(sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,tc),nc.multiplyMatrices(n,tc),oc.matrixWorld=nc,oc.raycast(e,rc);for(let e=0,n=rc.length;e<n;e++){let n=rc[e];n.instanceId=i,n.object=this,t.push(n)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lc=new io,uc=new V(.5,.5),dc=new H,fc=class{constructor(e=new _o,t=new _o,n=new _o,r=new _o,i=new _o,a=new _o){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lc)}intersectsSprite(e){return lc.center.set(0,0,0),lc.radius=.7071067811865476+uc.distanceTo(e.center),lc.applyMatrix4(e.matrixWorld),this.intersectsSphere(lc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dc.x=r.normal.x>0?e.max.x:e.min.x,dc.y=r.normal.y>0?e.max.y:e.min.y,dc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pc=new W,mc=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fc),n[e].setFromProjectionMatrix(pc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hc=class extends nr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends nr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_c=class extends nr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vc=class extends _c{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yc=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bc=class e extends po{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xc=class e extends po{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new eo(a,3)),this.setAttribute(`normal`,new eo(o,3)),this.setAttribute(`uv`,new eo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sc=class e extends po{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cc=class e extends po{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function wc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ec(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ec(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function t(e){let t={};for(let n=0;n<e.length;n++){let r=wc(e[n]);for(let e in r)t[e]=r[e]}return t}function Ec(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function el(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var tl={clone:wc,merge:t},nl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,il=class extends yo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nl,this.fragmentShader=rl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends il{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ol=class extends yo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends yo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=F,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends yo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ll(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ul(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var dl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fl=class extends dl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ml=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends dl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vl(n,t,g,y,r);i[p]=gl(x,o,_,b,m)}return i}};function gl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _l(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_l(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ul(e.settings)&&(n.settings={inTangents:ll(e.settings.inTangents,Array),outTangents:ll(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ul(this.settings)&&(bl(this.settings.inTangents,e),bl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ul(this.settings)&&(xl(this.settings.inTangents,e),xl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ul(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yl.prototype.ValueTypeName=``,yl.prototype.TimeBufferType=Float32Array,yl.prototype.ValueBufferType=Float32Array,yl.prototype.DefaultInterpolation=lt;var n=class extends yl{constructor(e,t,n){super(e,t,n)}};n.prototype.ValueTypeName=`bool`,n.prototype.ValueBufferType=Array,n.prototype.DefaultInterpolation=ct,n.prototype.InterpolantFactoryMethodLinear=void 0,n.prototype.InterpolantFactoryMethodSmooth=void 0;var r=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}};r.prototype.ValueTypeName=`color`;var wl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName=`number`;var Tl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},El=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};El.prototype.ValueTypeName=`quaternion`,El.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends yl{constructor(e,t,n){super(e,t,n)}};eu.prototype.ValueTypeName=`string`,eu.prototype.ValueBufferType=Array,eu.prototype.DefaultInterpolation=ct,eu.prototype.InterpolantFactoryMethodLinear=void 0,eu.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}};tu.prototype.ValueTypeName=`vector`;var nu=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ru=class extends nu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},iu=new W,au=new H,ou=new H,su=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fc,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new rr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;au.setFromMatrixPosition(e.matrixWorld),t.position.copy(au),ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(iu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cu=new H,lu=new pn,uu=new H,du=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cu,lu,uu),uu.x===1&&uu.y===1&&uu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,lu,uu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(cu,lu,uu),uu.x===1&&uu.y===1&&uu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,lu,uu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fu=new H,pu=new V,mu=new V,hu=class extends du{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fu.x,fu.y).multiplyScalar(-e/fu.z),fu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fu.x,fu.y).multiplyScalar(-e/fu.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gu=class extends du{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_u=class extends su{constructor(){super(new gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vu=class extends nu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yu=class extends po{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},bu=-90,xu=1,Su=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hu(bu,xu,e,t);r.layers=this.layers,this.add(r);let i=new hu(bu,xu,e,t);i.layers=this.layers,this.add(i);let a=new hu(bu,xu,e,t);a.layers=this.layers,this.add(a);let o=new hu(bu,xu,e,t);o.layers=this.layers,this.add(o);let s=new hu(bu,xu,e,t);s.layers=this.layers,this.add(s);let c=new hu(bu,xu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cu=class extends hu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wu=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tu=`[^\\[\\]\\.:\\/]`,Eu=`((?:WC+[\\/:])*)`.replace(`WC`,Tu),ed=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tu),td=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tu),nd=RegExp(`^`+Eu+`([^\\[\\]:\\/]+)?`+ed+td+`$`),rd=[`material`,`materials`,`bones`,`map`],id=class{constructor(e,t,n){let r=n||ad.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ad=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wu,``)}static parseTrackName(e){let t=nd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ad.Composite=id,ad.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ad.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ad.prototype.GetterByBindingType=[ad.prototype._getValue_direct,ad.prototype._getValue_array,ad.prototype._getValue_arrayElement,ad.prototype._getValue_toArray],ad.prototype.SetterByBindingTypeAndVersioning=[[ad.prototype._setValue_direct,ad.prototype._setValue_direct_setNeedsUpdate,ad.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ad.prototype._setValue_array,ad.prototype._setValue_array_setNeedsUpdate,ad.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ad.prototype._setValue_arrayElement,ad.prototype._setValue_arrayElement_setNeedsUpdate,ad.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ad.prototype._setValue_fromArray,ad.prototype._setValue_fromArray_setNeedsUpdate,ad.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var od=new H,sd=new H,cd=new H,ld=new H,ud=new H,dd=new H,fd=new H,pd=class{constructor(e=new H,t=new H){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){od.subVectors(e,this.start),sd.subVectors(this.end,this.start);let n=sd.dot(sd);if(n===0)return 0;let r=sd.dot(od)/n;return t&&(r=B(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=dd,n=fd){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;cd.subVectors(c,o),ld.subVectors(l,s),ud.subVectors(o,s);let u=cd.dot(cd),d=ld.dot(ld),f=ld.dot(ud);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=B(a,0,1);else{let e=cd.dot(ud);if(d<=r)a=0,i=B(-e/u,0,1);else{let t=cd.dot(ld),n=u*d-t*t;i=n===0?0:B((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=B(-e/u,0,1)):a>1&&(a=1,i=B((t-e)/u,0,1))}}return t.copy(o).addScaledVector(cd,i),n.copy(s).addScaledVector(ld,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function md(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function hd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gd(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},_d={basic:{uniforms:t([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:t([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:t([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:t([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:t([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:t([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:t([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:t([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:t([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:t([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:t([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:t([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:t([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};_d.physical={uniforms:t([_d.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var vd={r:0,b:0,g:0},yd=new W,bd=new U;bd.set(-1,0,0,0,1,0,0,0,1);function xd(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(vd,el(e)),n.buffers.color.setClear(vd.r,vd.g,vd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new us(new bc(1,1,1),new il({name:`BackgroundCubeMaterial`,uniforms:wc(_d.backgroundCube.uniforms),vertexShader:_d.backgroundCube.vertexShader,fragmentShader:_d.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==gt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new us(new Sc(2,2),new il({name:`BackgroundMaterial`,uniforms:wc(_d.background.uniforms),vertexShader:_d.background.vertexShader,fragmentShader:_d.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==gt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Sd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Cd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Td(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _o,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ed=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bc(5,5,5),i=new il({name:`CubemapFromEquirect`,uniforms:wc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new us(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Su(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ef=256,tf=3,nf=20,rf=256,af=16,of=3,sf=new H,cf=new G,lf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Su(1,10,null),this._boxMesh=new us(new bc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cf));let h=new Su(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ef,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uf(e,!1,!1),n=Math.log2(e)-tf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=df(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`),this._integrationMaterial=df(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/af);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-of)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=df(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function uf(e,t,n){return new Ed(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:I,depthBuffer:n})}function df(e,t,n){return new il({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ff(){return df(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pf(){return df(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new lf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new lf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Ed(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _f(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function yf(e,t,n){let r=new WeakMap,i=new rr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new or(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function bf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sf(e,t,n,r,i,a){let o=new ar(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new po;u.setAttribute(`position`,new eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new eo([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new us(u,d),p=new gu(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ar(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new ar(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _c(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Cf=new nr,wf=new _c(1,1),Tf=new vc(1),Ef=new or,ep=new sr,tp=new hc,np=[],rp=[],ip=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function sp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=np[i];if(a===void 0&&(a=new Float32Array(i),np[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function lp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function up(e,t){let n=rp[t];n===void 0&&(n=new Int32Array(t),rp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cp(n,t))return;e.uniform2fv(this.addr,t),lp(n,t)}}function pp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cp(n,t))return;e.uniform3fv(this.addr,t),lp(n,t)}}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cp(n,t))return;e.uniform4fv(this.addr,t),lp(n,t)}}function hp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),lp(n,t)}else{if(cp(n,r))return;op.set(r),e.uniformMatrix2fv(this.addr,!1,op),lp(n,r)}}function gp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),lp(n,t)}else{if(cp(n,r))return;ap.set(r),e.uniformMatrix3fv(this.addr,!1,ap),lp(n,r)}}function _p(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),lp(n,t)}else{if(cp(n,r))return;ip.set(r),e.uniformMatrix4fv(this.addr,!1,ip),lp(n,r)}}function vp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function yp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cp(n,t))return;e.uniform2iv(this.addr,t),lp(n,t)}}function bp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cp(n,t))return;e.uniform3iv(this.addr,t),lp(n,t)}}function xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cp(n,t))return;e.uniform4iv(this.addr,t),lp(n,t)}}function Sp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cp(n,t))return;e.uniform2uiv(this.addr,t),lp(n,t)}}function wp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cp(n,t))return;e.uniform3uiv(this.addr,t),lp(n,t)}}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cp(n,t))return;e.uniform4uiv(this.addr,t),lp(n,t)}}function Ep(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function em(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Ep(wf):Cf,n.setTexture2D(t||a,i)}function tm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ep,i)}function nm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Ep(Tf):tp,n.setTextureCube(t||a,i)}function rm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ef,i)}function im(e,t){e.uniform1fv(this.addr,t)}function am(e,t){let n=sp(t,this.size,2);e.uniform2fv(this.addr,n)}function om(e,t){let n=sp(t,this.size,3);e.uniform3fv(this.addr,n)}function sm(e,t){let n=sp(t,this.size,4);e.uniform4fv(this.addr,n)}function cm(e,t){let n=sp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function lm(e,t){let n=sp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function um(e,t){let n=sp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function dm(e,t){e.uniform1iv(this.addr,t)}function fm(e,t){e.uniform2iv(this.addr,t)}function pm(e,t){e.uniform3iv(this.addr,t)}function mm(e,t){e.uniform4iv(this.addr,t)}function hm(e,t){e.uniform1uiv(this.addr,t)}function gm(e,t){e.uniform2uiv(this.addr,t)}function _m(e,t){e.uniform3uiv(this.addr,t)}function vm(e,t){e.uniform4uiv(this.addr,t)}function ym(e,t,n){let r=this.cache,i=t.length,a=up(n,i),o;cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Ep(wf):Cf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function bm(e,t,n){let r=this.cache,i=t.length,a=up(n,i);cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ep,a[e])}function xm(e,t,n){let r=this.cache,i=t.length,a=up(n,i),o;cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Ep(Tf):tp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Sm(e,t,n){let r=this.cache,i=t.length,a=up(n,i);cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ef,a[e])}var Cm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return dp;case 35664:return fp;case 35665:return pp;case 35666:return mp;case 35674:return hp;case 35675:return gp;case 35676:return _p;case 5124:case 35670:return vp;case 35667:case 35671:return yp;case 35668:case 35672:return bp;case 35669:case 35673:return xp;case 5125:return Sp;case 36294:return Cp;case 36295:return wp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return rm}}(t.type)}},wm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return im;case 35664:return am;case 35665:return om;case 35666:return sm;case 35674:return cm;case 35675:return lm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return hm;case 36294:return gm;case 36295:return _m;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return Sm}}(t.type)}},Tm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Em=/(\w+)(\])?(\[|\.)?/g;function eh(e,t){e.seq.push(t),e.map[t.id]=t}function th(e,t,n){let r=e.name,i=r.length;for(Em.lastIndex=0;;){let a=Em.exec(r),o=Em.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){eh(n,l===void 0?new Cm(s,e,t):new wm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Tm(s),eh(n,e)),n=e}}}var nh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);th(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function rh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ih=37297,ah=0,oh=new U;function sh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ch={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},lh=new H;function uh(e){return e!==``}function dh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ph=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(e){return e.replace(ph,hh)}function hh(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return mh(n)}var gh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(e){return e.replace(gh,vh)}function vh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function yh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var bh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},xh={302:`ENVMAP_MODE_REFRACTION`},Sh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ch(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return bh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:xh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Sh[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(uh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(uh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(uh).join(`
`)).length>0&&(g+=`
`)):(h=[yh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(uh).join(`
`),g=[yh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ch[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){yn._getMatrix(oh,yn.workingColorSpace,e);let t=`mat3( ${oh.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case L:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yn.getLuminanceCoefficients(lh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${lh.x.toFixed(4)}, ${lh.y.toFixed(4)}, ${lh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(uh).join(`
`)),o=mh(o),o=dh(o,n),o=fh(o,n),s=mh(s),s=dh(s,n),s=fh(s,n),o=_h(o),s=_h(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=rh(i,i.VERTEX_SHADER,v),x=rh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=sh(i,b,`vertex`),n=sh(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new nh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ih)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ah++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var wh=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eh(e),t.set(e,n)),n}},Eh=class{constructor(e){this.id=wh++,this.code=e,this.usedTimes=0}};function eg(e,t,n,r,i,a){let o=new vr,s=new Th,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_d[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_d[t];n=tl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Ch(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function tg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ng(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ig(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ng),r.length>1&&r.sort(t||rg),i.length>1&&i.sort(t||rg)}}}function ag(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ig,e.set(t,[i])):n>=r.length?(i=new ig,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function og(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var sg=0;function cg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function lg(e){let t=new og,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(cg);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=sg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ug(e){let t=new lg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ug(e),t.set(n,[a])):r>=i.length?(a=new ug(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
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
}`,mg=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],hg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],gg=new W,_g=new H,vg=new H;function yg(e,t,n){let r=new fc,a=new V,o=new V,c=new rr,l=new sl,u=new cl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new il({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:fg,fragmentShader:pg}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new po;y.setAttribute(`position`,new K(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new us(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ar(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new _c(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Ed(a.x),p.map.depthTexture=new vc(a.x,h)):(p.map=new ar(a.x,a.y),p.map.depthTexture=new _c(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_g.setFromMatrixPosition(d.matrixWorld),e.position.copy(_g),vg.copy(e.position),vg.add(mg[t]),e.up.copy(hg[t]),e.lookAt(vg),e.updateMatrixWorld(),n.makeTranslation(-_g.x,-_g.y,-_g.z),gg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(gg,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ar(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function bg(e,t){let n=new function(){let t=!1,n=new rr,r=null,i=new rr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new rr().fromArray(ne),N=new rr().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function xg(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new V,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):bt(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?L:yn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[Tc]:e.REPEAT,[Sl]:e.CLAMP_TO_EDGE,[Cl]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,u.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=w(i.image,!1,u.maxTextureSize);t=Se(i,t);let r=d.convert(i.format,i.colorSpace),f=d.convert(i.type),p=O(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,b=A(i,t);if(i.isDepthTexture)p=k(i.format===D,i.type),v&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else g?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=md(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=md(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)g?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),_.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&v){let t=Ce(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(g){if(v){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function Sg(e,t){return{convert:function(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`,Tg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new il({vertexShader:Cg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new us(new Sc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eg=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Tg,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new V,O=null,k=null,A=new hu;A.viewport=new rr;let te=new hu;te.viewport=new rr;let j=[A,te],M=new Cu,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ar(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new _c(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ar(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new hd;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new hu,o.layers.enable(n),o.viewport=new rr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new yc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},e_=new W,t_=new U;t_.set(-1,0,0,0,1,0,0,0,1);function n_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(t_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,el(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function r_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),a_=null,o_=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=ht;let ue=0,de=0,fe=null,pe=-1,me=null,he=new rr,ge=new rr,_e=null,ve=new G(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new rr(0,0,be,xe),Ee=new rr(0,0,be,xe),et=!1,tt=new fc,nt=new mc,rt=!1,it=!1,at=new W,ot=new H,st=new rr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,mt,I,L,gt,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an,B,on,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,V,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,V,!1),z(`WebGLRenderer: `+e.message),e}function ln(){ft=new hf(P),ft.init(),on=new Sg(P,ft),pt=new wd(P,ft,e,on),F=new bg(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),mt=new vf(P),I=new tg,L=new xg(P,ft,F,I,pt,on,mt),gt=new mf(N),_t=new gd(P),sn=new Sd(P,_t),vt=new gf(P,_t,mt,sn),xt=new bf(P,vt,_t,sn,mt),rn=new yf(P,pt,L),en=new Td(I),Ct=new eg(N,gt,ft,pt,sn,en),wt=new n_(N,I),Tt=new ag,Et=new dg(ft),nn=new xd(N,gt,F,xt,S,c),tn=new yg(N,xt,pt),cn=new r_(P,mt,pt,F),an=new Cd(P,ft,mt),B=new _f(P,ft,mt),mt.programs=Ct.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Tt,N.shadowMap=tn,N.state=F,N.info=mt}C!==1009&&(ie=new Sf(C,t.width,t.height,o,r,i));let un=new Eg(N,P);function dn(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),ae=!0}function fn(){St(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;ln(),mt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function V(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial&&Ct.releaseShaderCache(e))})(e),I.remove(e)}(t)}function mn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=un,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){un.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,V,!1),nn.dispose(),Tt.dispose(),Et.dispose(),L.dispose(),I.dispose(),gt.dispose(),xt.dispose(),vt.dispose(),sn.dispose(),cn.dispose(),Ct.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,U),un.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:yn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===wn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):Tn(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,L),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,L),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,L),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,L)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,L),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,L),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&rn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(a_===null&&(a_=new Cs(i_,16,16,k,_),a_.name=`DFG_LUT`,a_.minFilter=s,a_.magFilter=s,a_.wrapS=Sl,a_.wrapT=Sl,a_.generateMipmaps=!1,a_.needsUpdate=!0),a_)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&wt.refreshFogUniforms(A,a),wt.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}nh.upload(P,En(b),A,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(nh.upload(P,En(b),A,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,w),cn.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=vt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;sn.setup(i,r,c,n,l);let g,v=an;if(l!==null&&(g=_t.get(l),(v=B).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=Et.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=en.init(this.clippingPlanes,it))===!0&&en.setGlobalState(this.clippingPlanes,t),oe!==null&&tn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function U(){_n.stop()}function gn(){_n.start()}let _n=new hd;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=xt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&en.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new ar(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&nn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&en.setGlobalState(N.clippingPlanes,r),Sn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=Ct.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=nh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){hn=e,un.setAnimationLoop(e),e===null?_n.stop():_n.start()},un.addEventListener(`sessionstart`,U),un.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=Et.get(e,re.length),M.init(t),M.state.textureUnits=L.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,yt,t.reversedDepth),it=this.localClippingEnabled,rt=en.init(this.clippingPlanes,it),j=Tt.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,N.sortObjects)}vn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&nn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&en.beginShadows();let i=M.state.shadowsArray;if(tn.render(i,e,t),rt===!0&&en.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);lt&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(j,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),lt&&nn.render(e),bn(j,e,t)}fe!==null&&de===0&&(L.updateMultisampleRenderTarget(fe),L.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),sn.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],L.setTextureUnits(M.state.textureUnits),rt===!0&&en.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).floor(),ge.copy(Ee).multiplyScalar(Se).floor(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{let e=fe===null?null:I.get(fe).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=tr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,on.convert(l),on.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=fe===null?null:I.get(fe).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},s_=new URLSearchParams(globalThis.location?.search??``).get(`level`)===`2`?2:1,Y=s_===2,c_={1:{title:`山主`,place:`第一關　草原`,blurb:`爬上像山一樣高的鹿角巨獸`,loading:`山主正在走來…`,start:`跑向光點，從牠的左前腳爬上去`,rule:`只有綠色苔蘚抓得住，灰色岩壁會打滑`,seal:`按住 Shift，把手套按上封印`,ending:`山主醒了`},2:{title:`巨角獸`,place:`第二關　沙漠`,blurb:`沿著超長巨角，爬到 200 公尺高的角尖`,loading:`巨角獸正在走來…`,start:`跑向光點，從牠的左後腳爬上去`,rule:`森林和草皮抓得住，石頭會打滑`,seal:`按住 Shift，把手套按上角尖的封印`,ending:`巨角獸醒了`}},l_=c_[s_],u_=e=>e.pad?e.points[0]:e.points.at(-1),d_=.22,f_=5.2,p_=5.5,m_=16,h_=class{trails;summit;firstHold;shelves;climbs;constructor(e,{specs:t,axes:n,summit:r,firstHold:i}){this.summit=r,this.firstHold=i,this.trails=t.map(t=>({name:t.name,link:t.link,width:t.width,cave:!!t.cave,pad:!!t.pad,taper:t.taper??d_,points:t.over?__(t.over,e):g_(t,e,n[t.axis]),arch:t.arch??15,hub:t.axis&&n[t.axis].hub?n[t.axis].at(t.to[1]):null})),this.shelves=this.trails.map(e=>{let t=e.points.slice(1).map((t,n)=>({a:e.points[n],b:t,width:e.width,taper:e.taper})),n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let t of e.points)for(let i=0;i<3;i++)n[i]=Math.min(n[i],t[i]-(i===1?e.width/e.taper:e.width)-m_),r[i]=Math.max(r[i],t[i]+e.width+m_);return{lo:n,hi:r,segments:t}}),this.climbs=[];let a=i;for(let e of this.trails)e.link===`climb`&&this.climbs.push({a,b:e.points[0],width:p_,taper:d_}),a=u_(e);this.climbs.push({a,b:r,width:p_,taper:d_})}carve(e,t,n,r){let i=e,a=1/0;for(let{lo:e,hi:o,segments:s}of this.shelves){if(t<e[0]||t>o[0]||n<e[1]||n>o[1]||r<e[2]||r>o[2])continue;let c=1/0;for(let e of s){let{away:i,top:o}=v_(e,t,r),s=n-o;c=Math.min(c,Math.max((i-e.width+Math.max(0,-s)*e.taper)*.93,s)),a=Math.min(a,Math.max(i-e.width,-s,s-f_))}i=b_(i,c,1.2)}return Math.max(i,-a)}near(e,t,n,r){let i=1/0;for(let{lo:r,hi:a,segments:o}of this.shelves)if(!(e<r[0]||e>a[0]||t<r[1]||t>a[1]||n<r[2]||n>a[2]))for(let r of o){let{away:a,top:o}=v_(r,e,n);i=Math.min(i,Math.max(a-r.width,t-o-3,o-4-t))}for(let r of this.climbs)i=Math.min(i,y_(r,e,t,n)-r.width);return 1-Math.min(1,Math.max(0,i/r))}offTrail(e,t,n){let r=1/0;for(let{segments:i}of this.shelves)for(let a of i){let{away:i,top:o}=v_(a,e,n);Math.abs(t-o)<6&&(r=Math.min(r,i-a.width))}return r}},g_=(e,t,n)=>{let r=e.from,i=e.to,a=e.out??-.4,o=e=>{let o=(r[0]+(i[0]-r[0])*e)*Math.PI/180,s=r[1]+(i[1]-r[1])*e,[c,l]=n.at(s),u=Math.sin(o),d=Math.cos(o),f=n.from;for(;f>0&&t(c+u*f,s,l+d*f)>0;)f-=.25;return[c+u*(f+a),s,l+d*(f+a)]};return Array.from({length:n.steps+1},(e,t)=>o(t/n.steps))},__=(e,t)=>e.map(([e,n])=>{let r=210;for(;r>0&&t(e,r,n)>0;)r-=.25;return[e,r,n]}),v_=(e,t,n)=>{let r=e.b[0]-e.a[0],i=e.b[2]-e.a[2],a=Math.min(1,Math.max(0,((t-e.a[0])*r+(n-e.a[2])*i)/(r*r+i*i||1)));return{away:Math.hypot(t-e.a[0]-r*a,n-e.a[2]-i*a),top:e.a[1]+(e.b[1]-e.a[1])*a}},y_=(e,t,n,r)=>{let i=e.b[0]-e.a[0],a=e.b[1]-e.a[1],o=e.b[2]-e.a[2],s=t-e.a[0],c=n-e.a[1],l=r-e.a[2],u=Math.min(1,Math.max(0,(s*i+c*a+l*o)/(i*i+a*a+o*o||1)));return Math.hypot(s-i*u,c-a*u,l-o*u)},b_=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},X=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},Z=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},x_=(e,t,n,r,i,a,o,s,c)=>{let l=e-r,u=t-i,d=n-a,f=Math.hypot(l/o,u/s,d/c),p=Math.hypot(l/(o*o),u/(s*s),d/(c*c));return p<1e-9?-Math.min(o,s,c):f*(f-1)/p},S_=(e,t,n,r,i,a,o)=>{let s=i[0]-r[0],c=i[1]-r[1],l=i[2]-r[2],u=e-r[0],d=t-r[1],f=n-r[2],p=Math.min(1,Math.max(0,(u*s+d*c+f*l)/(s*s+c*c+l*l)));return Math.hypot(u-s*p,d-c*p,f-l*p)-(a+(o-a)*p)},C_=(e,t,n)=>{let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/0xffffffff},w_=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=e=>{let t=C_(r,i,e),n=C_(r+1,i,e),a=C_(r,i+1,e),o=C_(r+1,i+1,e),s=t+(n-t)*l;return s+(a+(o-a)*l-s)*u},p=f(a);return(p+(f(a+1)-p)*d)*2-1},T_=[[`position`,Float32Array],[`index`,Uint32Array],[`skinWeight`,Float32Array],[`grip`,Float32Array],[`open`,Float32Array],[`trees`,Float32Array],[`skinIndex`,Uint8Array],...Y?[[`lawn`,Uint8Array],[`bare`,Uint8Array]]:[]],E_=(e,t)=>{let n=new Uint32Array(t,0,e.length),r=e.length*4;return Object.fromEntries(e.map(([e,i],a)=>{let o=new i(t,r,n[a]);return r+=o.byteLength,[e,o]}))},e1,t1=e=>{e1=E_(T_,e)},n1=()=>{if(!e1)throw Error(`the beast has not been loaded: call useShape first`);return e1},r1=(e,t,n,r,i)=>{let a=1/0;for(let[o,s,c,l]of r)a=X(a,S_(e,t,n,o,s,c,l),i);return a},i1=(e,t,n)=>-X(-e,-t,n),a1=[0,94,122],o1=[0,-Math.sin(.7),Math.cos(.7)],s1=[0,Math.cos(.7),Math.sin(.7)],c1=((e,t,n)=>[e,a1[1]+o1[1]*t+s1[1]*n,a1[2]+o1[2]*t+s1[2]*n])(10.6,14,11.2),l1=[.9,s1[1]*.12+o1[1]*.4,s1[2]*.12+o1[2]*.4],u1=(e,t,n)=>{let r=4.2+4.6*Z(10,-4,t)+2.4*Z(24,38,t)-1.6*Z(38,46,t);return Math.min(r-e,t+8,45.5-t,n-5.5)},d1=(e,t,n)=>Math.min(2.6-Math.abs(n-4-(t-26)*.1),t-19,41-t,e-3),f1=(e,t,n)=>{if(n<104||t>128)return-9;let r=t-a1[1],i=n-a1[2],a=r*o1[1]+i*o1[2],o=r*s1[1]+i*s1[2];return Math.max(u1(Math.abs(e),a,o),d1(Math.abs(e),a,o))},p1=(e,t,n,r,i,a)=>{let o=Math.min(1,Math.max(0,(t-r[0])/(i[0]-r[0]))),s=e=>r[e]+(i[e]-r[e])*o,c=Math.abs(e)-s(2)+a,l=Math.abs(n-s(1))-s(3)+a,u=Math.max(r[0]-t,t-i[0])+a;return Math.hypot(Math.max(c,0),Math.max(l,0),Math.max(u,0))+Math.min(Math.max(c,l,u),0)-a},m1=(e,t,n)=>{let r=t-a1[1],i=n-a1[2],a=Math.abs(e),o=r*o1[1]+i*o1[2],s=r*s1[1]+i*s1[2];if(Math.hypot(a,o-22,s-6)>62)return Math.hypot(a,o-22,s-6)-48;let c=x_(a,o,s,0,0,8,14.5,19,14);c=X(c,p1(a,o,s,[8,8.5,10.5,9.5],[47,5.2,6.4,5.8],3.2),5),c=X(c,x_(a,o,s,0,48,5.6,7.6,6.2,6.8),3),c=X(c,x_(a,o,s,8.2,5,-.5,5.6,12,9.5),3),c=X(c,S_(a,o,s,[0,6,-6],[0,42,-3.8],7,4.2),2.5);let l=Math.max(Math.abs(s+.7+(o-30)*.03)-.75,22-o,o-60);c=i1(c,-l,.6),c=X(c,S_(a,o,s,[6.5,1,20],[13.4,17,15.6],4,2.2),1.6),c=i1(c,-x_(a,o,s,14.2,14.5,11,4.6,6.4,4.6),.8),c=i1(c,-x_(a,o,s,5.6,51,8.2,2,3.4,2.1),.7),c=Math.min(c,Math.max(c-1.5,-u1(a,o,s)),Math.max(c-1.1,-d1(a,o,s)));let u=a-13,d=s-13,f=o+9,p=u*.9+d*.3-f*.31,m=-u*.29+d*.95+f*.1,h=u*.32+d*0+f*.95,g=x_(p,m,h,14,0,0,15.5,5.6,2.7);return X(c,Math.max(g,-x_(p,m,h,16,1,3.6,12,3.6,2.4)),2.2)},h1=[[0,100,70],[0,103,114],35,18],g1=[[[0,78,94],[0,30,104],15,2],[[8,82,102],[10,40,111],10,1.6],[[0,84,112],[0,44,122],9,1.6],[[5,88,118],[6.5,57,129],6.5,1.4],[[13,84,94],[16,52,101],7,1.6]],_1=(e,t,n)=>n<84||n>134||t>92||t<24?0:(1-Z(1,4,r1(Math.abs(e),t,n,g1,3.5)))*(1-Z(78,90,t)),v1=(e,t,n)=>X(S_(e,t,n,...h1),r1(Math.abs(e),t,n,g1,3.5),6),y1=[[31,42,96,176,13.5,8,-10],[43,30,92,156,10.5,9,-6],[22,58,100,152,9.5,4,2],[44,48,88,138,8,7,3],[-32,36,96,169,14,-9,-9],[-45,22,90,150,10.5,-9,-4],[-19,62,100,148,9,-3,4],[-47,44,88,134,8.5,-7,3],[15,-34,128,185,10,3,-5],[27,-27,122,171,10.5,6,-3],[5,-48,128,173,9.5,1,-6],[20,-49,120,158,8.5,5,-7],[-6,-61,126,157,8,-2,-6],[-7,-119,100,162,12,-2,-12],[9,-131,92,147,10,4,-10],[-25,-114,92,146,11,-8,-8],[23,-118,90,134,8.5,7,-6],[-14,-143,84,131,8.5,-3,-9],[-36,-100,88,128,8,-8,-3],[-50,-28,74,116,9.5,-8,-2],[-54,-60,70,106,8.5,-7,-3]],b1=(e,t,n,r,i)=>{let[a,o,s,c,l,u,d]=r,f=Math.min(1.1,Math.max(0,(t-s)/(c-s))),p=e-a-u*f,m=n-o-d*f,h=-1/0;for(let e=0;e<7;e++){let t=C_(i,e,3),n=(e+.75*C_(i,e,1))*(2*Math.PI/7);h=Math.max(h,p*Math.cos(n)+m*Math.sin(n)-l*(.82+.36*t)*(1-f*(.3+.55*C_(i,e,2))))}let g=(C_(i,1,9)-.5)*1.5,_=(C_(i,2,9)-.5)*1.5;return Math.max(h*.94,(t-c+g*p+_*m)/Math.hypot(1,g,_))},x1=(e,t,n,r)=>{let i=e;for(let e=0;e<y1.length;e++){let a=y1[e];n<a[2]-14||n>a[3]+14||Math.hypot(t-a[0],r-a[1])>a[4]*1.3+30||(i=X(i,b1(t,n,r,a,e+1),3.2))}return i},S1=[[[-10,5.5,12],[-12,3.2,25],8,5],[[10,5.5,12],[12,3.2,25],8,5],[[0,6,13],[0,4,22],7.5,5]],C1=(e,t,n,r)=>r1(e-r[0],t,n-r[2],S1,1.2),w1=[[[[8,111,118],[20,123,105],[38,136,94],[54,153,92],[63,171,100],[62,189,113]],5.6,1],[[[13,116,113],[21,119,131],[26,128,147],[24,141,157]],3.4,.9],[[[30,130,98],[40,133,116],[48,143,130],[47,157,138]],3.2,.9],[[[47,145,92],[62,150,97],[75,160,105],[80,175,108]],3,.9],[[[54,153,92],[61,165,79],[62,181,71]],2.7,.9],[[[62,168,99],[73,178,96],[80,192,91]],2.5,.9],[[[57,160,94],[47,172,90],[42,187,85]],2.5,.9],[[[36,134,95],[33,146,86],[27,158,83]],2.3,.9],[[[70,156,102],[83,158,100],[91,166,96]],1.9,.8]],T1=(e,t)=>{let n=t*(e.length-1),r=Math.min(e.length-2,Math.floor(n)),i=n-r,a=[e[Math.max(0,r-1)],e[r],e[r+1],e[Math.min(e.length-1,r+2)]];return[0,1,2].map(e=>.5*(2*a[1][e]+(a[2][e]-a[0][e])*i+(2*a[0][e]-5*a[1][e]+4*a[2][e]-a[3][e])*i*i+(3*a[1][e]-a[0][e]-3*a[2][e]+a[3][e])*i**3))},E1=w1.map(([e,t,n],r)=>{let i=(e.length-1)*3,a=t=>{let n=T1(e,t),i=1.5*Math.sin(Math.PI*Math.min(1,t*1.4));return[n[0]+i*w_(t*7,r,1),n[1]+i*w_(t*7,r,2),n[2]+i*w_(t*7,r,3)]},o=Array.from({length:i},(e,r)=>{let o=r/i,s=(r+1)/i;return[a(o),a(s),t+(n-t)*o,t+(n-t)*s]}),s=o.flatMap(e=>[e[0],e[1]]),c=[0,1,2].map(e=>(Math.min(...s.map(t=>t[e]))+Math.max(...s.map(t=>t[e])))/2);return{limbs:o,centre:c,reach:Math.max(...s.map(e=>Math.hypot(e[0]-c[0],e[1]-c[1],e[2]-c[2])))+t}});E1.flatMap(({limbs:e})=>e.slice(-4).map(([e,t])=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);return{at:t,along:[(t[0]-e[0])/n,(t[1]-e[1])/n,(t[2]-e[2])/n]}}));var e0=(e,t,n)=>{let r=Math.abs(e),i=1/0;for(let{limbs:e,centre:a,reach:o}of E1){let s=Math.hypot(r-a[0],t-a[1],n-a[2])-o;i=s>8?Math.min(i,s):X(i,r1(r,t,n,e,.8),2.2)}return i},t0=(e,t,n,r,i,a)=>{let o=e/r,s=t/(r*i),c=n/r,l=Math.floor(o),u=Math.floor(s),d=Math.floor(c),f=9,p=9,m=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=l+n,i=u+t,h=d+e,g=r+C_(r,i,h+a)-o,_=i+C_(h,r+a,i)-s,v=h+C_(i+a,h,r)-c,y=Math.sqrt(g*g+_*_+v*v);if(y<f){p=f,f=y;let e=C_(r+7,i+a,h)-.5;m=.45+.55*C_(r,i+5,h+a)+e*(g+_)*.9}else y<p&&(p=y)}return Math.max(0,m)*Z(0,.2,p-f)},n0=[{name:`腳踝`,link:`climb`,axis:`leg`,from:[-6,10],to:[38,12],width:3.4},{name:`前腿`,link:`climb`,axis:`leg`,from:[76,17.5],to:[96,18.5],width:3.4,pad:!0},{name:`前腿`,link:`climb`,axis:`leg`,from:[42,24],to:[20,25],width:3.4,pad:!0},{name:`前腿`,link:`climb`,axis:`leg`,from:[77,30.5],to:[97,31.5],width:3.4,pad:!0},{name:`前腿`,link:`climb`,axis:`leg`,from:[42,36.5],to:[20,37.5],width:3.4,pad:!0},{name:`肩部岩棚`,link:`climb`,axis:`leg`,from:[78,43],to:[106,45],width:5,cave:!0},{name:`側腹森林`,link:`wind`,axis:`body`,from:[48,69],to:[90,77.5],width:4},{name:`側腹森林`,link:`climb`,axis:`body`,from:[101,82],to:[130,89.5],width:3.6},{name:`側腹風穴`,link:`climb`,axis:`body`,from:[137.5,93.5],to:[154,98],width:4.4,cave:!0},{name:`背脊森林`,link:`wind`,axis:`body`,from:[140,124],to:[174,130],width:4.5},{name:`背脊森林`,link:`climb`,axis:`body`,from:[179.5,136],to:[225,145],width:4.5},{name:`背脊風穴`,link:`climb`,axis:`body`,from:[244,150],to:[262,151],width:4.4,cave:!0},{name:`山峰裸岩`,link:`wind`,axis:`body`,from:[262,175],to:[292,176],width:3.6},{name:`山峰裸岩`,link:`climb`,axis:`body`,from:[322,182],to:[345,184.5],width:3.4},{name:`山峰裸岩`,link:`climb`,axis:`body`,from:[383,190.5],to:[400,193],width:3.2}],r0=[0,200,-8],i0=[38,3,90],a0=200,o0=[`spine`,`hips`,`chest`,`neck`,`head`,`thighFL`,`shinFL`,`footFL`,`thighFR`,`shinFR`,`footFR`,`thighBL`,`shinBL`,`footBL`,`thighBR`,`shinBR`,`footBR`],s0=e=>o0.indexOf(e),c0=[{id:`FL`,side:1,z:66,front:!0},{id:`FR`,side:-1,z:66,front:!0},{id:`BL`,side:1,z:-98,front:!1},{id:`BR`,side:-1,z:-98,front:!1}],l0=e=>({hip:[34*e.side,62,e.z-1],knee:[35*e.side,33,e.z+6],ankle:[36*e.side,8,e.z]}),u0=(()=>{let e={spine:[0,90,-10],hips:[0,85,-90],chest:[0,88,55],neck:[0,86,92],head:[0,94,116]};for(let t of c0){let{hip:n,knee:r,ankle:i}=l0(t);e[`thigh${t.id}`]=n,e[`shin${t.id}`]=r,e[`foot${t.id}`]=i}return e})(),d0=(e,t,n)=>{let r=5+(a0-t)*.54,i=(Math.hypot(e/.85,(n+8)/1.45)-r)*.8;return Math.max(i,t-a0,88-t)},f0=(e,t,n)=>{let r=Math.abs(e),i=x_(e,t,n,0,92,-25,52,58,128);return i=X(i,d0(e,t,n),18),i=X(i,x_(e,t,n,0,112,-78,36,34,50),14),i=X(i,x_(e,t,n,0,108,46,38,34,46),14),i=X(i,x_(r,t,n,32,72,62,28,36,32),14),X(i,x_(r,t,n,31,70,-95,29,36,36),14)},p0=c0.map(l0),m0=(e,t,n,r)=>{let{hip:i,knee:a,ankle:o}=p0[e];return[S_(t,n,r,i,a,19,16),S_(t,n,r,a,o,16,15),x_(t,n,r,o[0],2,o[2]+3,20,13,23)]},h0=(e,t,n)=>{let r=X(f0(e,t,n),S_(e,t,n,[0,86,82],[0,78,124],31,23),14);for(let i=e>=0?0:1;i<4;i+=2){let[a,o,s]=m0(i,e,t,n);r=X(r,X(X(a,o,6),s,7),10)}return Math.max(r,-t)},g0=(e,t,n)=>{let r=X(x1(f0(e,t,n),e,t,n),v1(e,t,n),12);r=X(r,m1(e,t,n),6);for(let i=e>=0?0:1;i<4;i+=2){let[a,o,s]=m0(i,e,t,n),c=X(X(a,o,6),s,7);c<14&&(c=X(c,C1(e,t,n,p0[i].ankle),2.5)),r=X(r,c,10)}return Math.max(r,-t)},_0=new h_(h0,(e=>({specs:n0,summit:r0,firstHold:i0,axes:{leg:{at:e,from:30,steps:4},body:{at:()=>[0,-8],from:150,steps:12}}}))(e=>{let{hip:t,knee:n,ankle:r}=p0[0],[i,a]=e>n[1]?[n,t]:[r,n],o=Math.min(1,Math.max(0,(e-i[1])/(a[1]-i[1])));return[i[0]+(a[0]-i[0])*o,i[2]+(a[2]-i[2])*o]})),v0=[6,16],y0=(e,t,n)=>{let r=g0(e,t,n);if(Math.abs(r)>26)return r;let i=(1-_0.near(e,t,n,v0[1]))*v0[1];return i<v0[1]?r+(h0(e,t,n)-r)*(1-Z(v0[0],v0[1],i)):r},b0=9,x0=(e,t,n)=>{let r=(t+w_(e/26,t/45,n/26)*8+w_(e/70,11,n/70)*7)/b0,i=r-Math.floor(r);return i<.82?i/.82:(1-i)/.18},S0=(e,t,n)=>{let r=e+w_(e/21,t/21,n/21)*6,i=n+w_(e/21+9,t/21,n/21)*6,a=.72+1.5*(1-Z(48,66,t)),o=t0(r,t,i,17,a,11)*3.6+t0(r,t,i,6.8,a,23)*1.5-1.9,s=(x0(e,t,n)-.5)*2.2*Z(40,70,t)*(1-.6*Z(125,145,t))*Z(-.4,.4,w_(e/27,t/27,n/27+5));return w_(e/34+7,t/30,n/34)*3.4+o*(1-.5*w0(e,t,n))+s},C0=(e,t,n)=>{let r=y0(e,t,n),i=n>66&&t>100?e0(e,t,n):1/0;if(Math.abs(r)>14)return Math.min(r,i);let a=Z(0,7,t)*(1-Z(194,199,t))*(1-_0.near(e,t,n,8))*(1-.92*Z(100,120,n)),o=0;if(a>0){let r=Z(.4,1,1-_0.near(e,t,n,16));o=(r<1?((e,t,n)=>w_(e/34+7,t/30,n/34)*4.2+w_(e/13,t/11+3,n/13)*1.5+(x0(e,t,n)-.5)*2.8*(1-.5*Z(125,145,t))*Z(-.5,.3,w_(e/27,t/27,n/27+5)))(e,t,n)*(1-r):0)+(r>0?S0(e,t,n)*r:0)}return X(Math.max(_0.carve(r-o*a,e,t,n),-t),i,2.5)},w0=(e,t,n)=>{let r=Z(.02,.2,w_(e/15+40,t/26,n/15)+.35*w_(e/6,t/9,n/6+20))*(1-Z(140,165,t));return Math.max(r*(1-Z(-.4,.2,f1(e,t,n))),_1(e,t,n),_0.near(e,t,n,2.5),1-Z(9,12,t))},T0={BONES:o0,JOINTS:u0,LEGS:c0,legJoints:l0,ROUTE:_0,field:C0,cullField:(e,t,n)=>Math.min(g0(e,t,n),e0(e,t,n)),gripAt:w0,weightsAt:(e,t,n,r,i)=>{let a=[],o=c0.map((r,i)=>m0(i,e,t,n)),s=x1(f0(e,t,n),e,t,n),c=v1(e,t,n),l=Math.min(m1(e,t,n),e0(e,t,n)),u=Math.min(s,c,l,...o.flat()),d=e=>Math.exp((u-e)/5),f=d(s),p=1-Z(100,140,t),m=(1-Z(-105,-35,n))*p,h=Z(5,75,n)*p;a.push([s0(`hips`),f*m],[s0(`chest`),f*h]),a.push([s0(`spine`),f*(1-m-h)]),a.push([s0(`neck`),d(c)],[s0(`head`),d(l)]),o.forEach((e,t)=>e.forEach((e,n)=>a.push([5+t*3+n,d(e)]))),a.sort((e,t)=>t[1]-e[1]);let g=a[0][1]+a[1][1]+a[2][1]+a[3][1];for(let e=0;e<4;e++)r[e]=a[e][0],i[e]=a[e][1]/g},plantAt:({x:e,y:t,z:n,ny:r,grip:i,vertex:a})=>{if(t<40||r<.42||n>96||_0.offTrail(e,t,n)<.8)return null;let o=C_(a,3,4),s=C_(a,8,1),c=Z(-.3,.35,w_(e/24,t/40,n/24+9))*Z(48,62,t)*(1-Z(148,170,t))*(1-Z(72,92,n));return o<.62*c&&r>.5?w_(e/11+30,t/11,n/11)>.22?[1,5.2,5+3.5*s]:[0,3.1,6.5+6*s*s+2*c]:o>.8&&t>52&&i>.3?[2,2.6,1.2+1.5*s]:t>140&&o>.72?[3,6.5,5+4*s]:null},maneAt:_1,BOUNDS:{min:[-94,-3,-186],max:[94,213,186],cell:2},lawnAt:()=>0,bareAt:()=>0,GAIT:{arm:a0-u0.spine[1],neck:{pitch:2,yaw:3,roll:1.5,lift:20},head:{pitch:2.5,yaw:4,roll:2,lift:14},loose:[]},EYE:{at:c1,radius:3.5,facing:l1,along:o1,up:s1}},E0=(e,t,n)=>-X(-e,-t,n),ev=(e,t,n,r,i)=>{let a=1/0;for(let[o,s,c,l]of r)a=X(a,S_(e,t,n,o,s,c,l),i);return a},tv=e=>e.slice(1).map((t,n)=>[[e[n][0],e[n][1],e[n][2]],[t[0],t[1],t[2]],e[n][3],t[3]]),nv=(e,t,n)=>{let r=x_(e,t,n,0,97,-36,35,37,35);return r=X(r,x_(e,t,n,0,92,-4,32,35,43),12),X(r,x_(e,t,n,0,80,36,29,29,27),12)},rv=(e,t,n)=>x_(e,t,n,0,79,46,23,26,14),iv=[[0,76,68,21.5],[0,78,88,17.5],[0,86,102,13.6],[0,102,111.5,11],[0,125,116,9.4],[0,150,116,7.8],[0,175,113,6.3],[0,190,110.8,5],[0,200,109.5,4]],av=tv(iv),ov=e=>{let t=Math.min(iv.length-1,Math.max(3,iv.findIndex((t,n)=>n>2&&t[1]>=e))),n=iv[t-1],r=iv[t];return[0,n[2]+(r[2]-n[2])*(e-n[1])/(r[1]-n[1])]},sv=[.9,.2,.38],cv=[16.4,88,56],lv=(e,t,n)=>{let r=Math.abs(e);return X(X(x_(r,t,n,0,70,58,21,31.5,20),x_(r,t,n,0,46,62,10.5,11,11),12),Math.max(ev(r,t,n,av,3),t-200),7)},uv=(e,t,n,r)=>{let i=Math.abs(t)-cv[0],a=n-cv[1],o=r-cv[2],s=Math.hypot(...sv),c=(i*sv[0]+a*sv[1]+o*sv[2])/s,l=Math.sqrt(Math.max(0,i*i+a*a+o*o-c*c));return l>16||Math.abs(c)>18?e:E0(X(E0(e,-Math.max(l-9.5,1.2-c),3),Math.hypot(l-7.4,c-1.6)-2.3,2),-(Math.hypot(l,c-2.6)-6),.7)},dv=tv([[17,80,68,5],[25,76,76,4.9],[28.5,65,81,4.3],[27,52,81,3.3],[22,41,76,1.5]]),fv=(e,t,n)=>{let r=Math.abs(e),i=Math.hypot(r-23,t-62,n-75)-32;return i>6?i:ev(r,t,n,dv,1.5)},pv=[16,94,37],mv=[33,179,15],hv=[.62,0,.78],gv=Math.hypot(mv[0]-pv[0],mv[1]-pv[1],mv[2]-pv[2]),_v=[(mv[0]-pv[0])/gv,(mv[1]-pv[1])/gv,(mv[2]-pv[2])/gv],vv=(()=>{let e=hv[0]*_v[0]+hv[1]*_v[1]+hv[2]*_v[2],t=[0,1,2].map(t=>hv[t]-_v[t]*e),n=Math.hypot(t[0],t[1],t[2]);return[t[0]/n,t[1]/n,t[2]/n]})(),yv=(e,t,n)=>{let r=[Math.abs(e)-pv[0],t-pv[1],n-pv[2]],i=r[0]*_v[0]+r[1]*_v[1]+r[2]*_v[2],a=r[0]*vv[0]+r[1]*vv[1]+r[2]*vv[2],o=r[0]*(_v[1]*vv[2]-_v[2]*vv[1])+r[1]*(_v[2]*vv[0]-_v[0]*vv[2])+r[2]*(_v[0]*vv[1]-_v[1]*vv[0]);return[i/gv,o,a]},bv=(e,t,n)=>{let[r,i,a]=yv(e,t,n);if(Math.hypot((r-.5)*gv,i,a)>62)return Math.hypot((r-.5)*gv,i,a)-52;let o=(e=>e<.55?4.4+5*Math.sin(e/.55*(Math.PI/2)):9.4*Math.max(0,1-((e-.55)/.46)**2.1))(Math.min(1,Math.max(0,r))),s=Math.min(1,Math.abs(i)/Math.max(o,.5));return E0(E0((Math.abs(a-3.2*s*s+.8)-(2.5+.9*(1-s)))*.8,(Math.abs(i)-o)*.75,2.6),Math.max((r-1)*gv*.6,(-.06-r)*gv),1)},xv=[-9.5,0,9.5].map(e=>[[e,8.5,12-Math.abs(e)*.25],[e*1.25,1.2,29-Math.abs(e)*.45],4.3,.9]),Sv=(e,t,n,r)=>ev(e-r[0],t,n-r[2],xv,.6),Cv=[[0,114,-62,6],[1.5,101,-79,4.6],[4,100,-93,3.8],[7,115,-102,3.4],[8,138,-102,3],[6,161,-97,2.6],[3,182,-92,2.2]],wv=tv(Cv),Tv=[[[3,182,-92],[3,195,-99],2.1,1.3],[[3,182,-92],[1,194,-82],2.1,1.3]],Ev=(e,t,n)=>{let r=wv.map(([r,i,a,o])=>S_(e,t,n,r,i,a,o));return r[r.length-1]=X(r[r.length-1],ev(e,t,n,Tv,1),1.5),r},ey=[[[497,556],[565,505],[569,580],[508,624]],[[567,584],[640,580],[662,650],[575,765],[516,704],[558,640]],[[662,650],[765,784],[755,938],[636,888],[634,740]],[[508,842],[497,1002],[452,955]],[[355,978],[400,985],[413,1060],[398,1185],[350,1185]],[[482,1086],[500,1185],[424,1185],[440,1112]],[[215,512],[270,520],[347,660],[298,790],[200,700]]],ty=[[[347,655],[380,672],[386,800],[298,790]],[[412,768],[506,768],[506,842]],[[682,902],[718,915],[702,1075],[698,1190],[660,1190],[670,1e3]]],ny=[[215,130],[240,121],[272,108],[345,92],[377,80],[430,42],[500,22],[635,-30],[695,-47],[762,-72],[805,-101]],ry=1170,iy=200/1030,ay=e=>{let t=1;for(;t<ny.length-1&&e<ny[t][1];)t++;let[n,r]=[ny[t-1],ny[t]];return n[0]+(r[0]-n[0])*(e-n[1])/(r[1]-n[1])},oy=(e,t,n)=>{let r=1/0,i=!1;for(let a=0,o=e.length-1;a<e.length;o=a++){let[s,c]=e[o],[l,u]=e[a];u>n!=c>n&&t<(s-l)*(n-u)/(c-u)+l&&(i=!i);let d=l-s,f=u-c,p=Math.min(1,Math.max(0,((t-s)*d+(n-c)*f)/(d*d+f*f)));r=Math.min(r,Math.hypot(t-s-d*p,n-c-f*p))}return i?r:-r},sy=(e,t,n)=>{let r=w_(e/11+3,t/11,n/11)*2.4+w_(e/4.5,t/4.5+9,n/4.5)*.9,i=ay(n),a=ry-t/iy,o=e=>Math.max(...e.map(e=>oy(e,i,a)))*iy+r;return{grass:o(ey),stone:o(ty)}},cy=(e,t,n)=>Z(-.7,.7,sy(e,t,n).stone),ly=(e,t,n,r={},i=46)=>({name:`巨角`,link:`climb`,axis:`horn`,from:[e,t],to:[e+i,t+1],width:n,taper:.5,out:.9,...r}),uy=[{name:`後腿`,link:`climb`,axis:`leg`,from:[14,10],to:[58,12],width:3.4},{name:`後腿`,link:`climb`,axis:`leg`,from:[96,17.5],to:[116,18.5],width:3.4,pad:!0},{name:`後腿`,link:`climb`,axis:`leg`,from:[62,24],to:[40,25],width:3.4,pad:!0},{name:`後腿`,link:`climb`,axis:`leg`,from:[97,30.5],to:[117,31.5],width:3.4,pad:!0},{name:`後腿`,link:`climb`,axis:`leg`,from:[62,36.5],to:[40,37.5],width:3.4,pad:!0},{name:`腿根風穴`,link:`climb`,axis:`leg`,from:[98,43],to:[126,45],width:4.6,cave:!0},{name:`側腹`,link:`wind`,axis:`body`,from:[54,71],to:[92,78.5],width:4,taper:.6},{name:`側腹`,link:`climb`,axis:`body`,from:[102,83.5],to:[126,90],width:3.8,taper:.42},{name:`尾根風穴`,link:`climb`,axis:`body`,from:[134,95.5],to:[157,101.5],width:4.2,cave:!0,arch:32},{name:`背上小屋`,link:`wind`,over:[[5,-42],[5,-32],[4,-22],[3,-12],[2,-2],[1,8],[0,18],[0,28],[0,38],[0,48],[0,58],[0,68],[0,78],[0,88]],width:4.6},ly(180,105,3),ly(276,112,3),ly(372,119,3.2,{name:`巨角風穴`,cave:!0}),ly(470,152,3,{link:`wind`}),ly(572,159,2.9),ly(676,166,2.8),ly(782,173,2.8,{},40),ly(890,180,2.7,{},40),ly(1e3,187,2.7,{},40),ly(1110,193.6,2.6,{},40)],dy=[`spine`,`hips`,`chest`,`neck`,`head`,`thighFL`,`shinFL`,`footFL`,`thighFR`,`shinFR`,`footFR`,`thighBL`,`shinBL`,`footBL`,`thighBR`,`shinBR`,`footBR`,`earL`,`earR`,`tail1`,`tail2`,`tail3`,`tail4`,`tail5`],fy=e=>dy.indexOf(e),py=[{id:`FL`,side:1,z:40,front:!0},{id:`FR`,side:-1,z:40,front:!0},{id:`BL`,side:1,z:-46,front:!1},{id:`BR`,side:-1,z:-46,front:!1}],my=e=>({hip:[22*e.side,66,e.z-1],knee:[23*e.side,36,e.z+5],ankle:[24*e.side,8,e.z]}),hy=py.map(my),gy=e=>[Cv[e][0],Cv[e][1],Cv[e][2]],_y={spine:[0,92,-6],hips:[0,90,-42],chest:[0,88,30],neck:[0,84,38],head:[0,80,52],earL:pv,earR:[-pv[0],pv[1],pv[2]],tail1:gy(0),tail2:gy(2),tail3:gy(3),tail4:gy(4),tail5:gy(5),...Object.fromEntries(py.flatMap((e,t)=>[[`thigh${e.id}`,hy[t].hip],[`shin${e.id}`,hy[t].knee],[`foot${e.id}`,hy[t].ankle]]))},vy=(e,t,n,r)=>{let{hip:i,knee:a,ankle:o}=hy[e];return[S_(t,n,r,i,a,17,14.6),S_(t,n,r,a,o,14.6,14),x_(t,n,r,o[0],2,o[2]+1,17,12,18)]},yy=(e,t,n)=>{let r=X(X(nv(e,t,n),rv(e,t,n),10),lv(e,t,n),9);for(let i=e>=0?0:1;i<4;i+=2){let[a,o,s]=vy(i,e,t,n);r=X(r,X(X(a,o,6),s,6),9)}return Math.max(uv(r,e,t,n),-t)},by=(e,t,n)=>{let r=Math.min(fv(e,t,n),n<62?bv(e,t,n):1/0,n<-50?Ev(e,t,n).reduce((e,t)=>X(e,t,1.5)):1/0);if(t<26)for(let i=e>=0?0:1;i<4;i+=2)r=Math.min(r,Sv(e,t,n,hy[i].ankle));return r},xy=new h_(yy,(e=>({specs:uy,summit:[0,200,109.5],firstHold:[30.5,3,-27.5],axes:{leg:{at:e,from:30,steps:4},body:{at:()=>[0,-8],from:90,steps:12},horn:{at:ov,from:26,steps:5,hub:!0}}}))(e=>{let{hip:t,knee:n,ankle:r}=hy[2],[i,a]=e>n[1]?[n,t]:[r,n],o=Math.min(1,Math.max(0,(e-i[1])/(a[1]-i[1])));return[i[0]+(a[0]-i[0])*o,i[2]+(a[2]-i[2])*o]})),Sy=(e,t,n)=>{let r=t/5.4+w_(e/30,t/30,n/30)*.5,i=Math.floor(r),a=e=>Math.min(e-Math.floor(e),Math.ceil(e)-e),o=(e*.72+n)/6.6+(i&1)*.5,s=(e-n*.72)/6.6+(i&1)*.5;return(.55+.45*C_(i,Math.floor(o),Math.floor(s)))*Z(.03,.13,Math.min(a(r),a(o)*1.1,a(s)*1.1))},Cy=(e,t,n)=>{let r=w_(e/26+7,t/24,n/26)*2.2+w_(e/10,t/10+3,n/10)*1.1,i=cy(e,t,n),a=Z(1,-1,sy(e,t,n).grass)*.9;return i>0?r*(1-.7*i)+(Sy(e,t,n)*2.6-.5)*i+a*(1-i):r+a},wy=(e,t,n)=>{let r=yy(e,t,n),i=by(e,t,n);if(Math.abs(r)>12)return Math.min(r,i);let a=n>90&&t>96?.4:1,o=Z(0,7,t)*(1-Z(194,199,t))*(1-xy.near(e,t,n,8))*a*Z(5,9,Math.hypot(Math.abs(e)-cv[0],t-cv[1],n-cv[2]));return X(Math.max(xy.carve(o>0?r-Cy(e,t,n)*o:r,e,t,n),-t),i,1.6)},Ty=(e,t,n)=>Math.max(Ey(e,t,n),Z(.8,-.6,by(e,t,n)-Math.max(0,yy(e,t,n)-2.5))),Ey=(e,t,n)=>{if(n<90||t<112)return 0;let r=w_(e/7+21,t/7,n/7)*4+w_(e/2.6,t/2.6+5,n/2.6)*1.3,i=Z(.5,-.5,Math.abs(e)+r*.4-4.2*Z(172,135,t))*Z(-1,1,n-116);return Z(-1,1,t-128+r)*(1-i)*(1-xy.near(e,t,n,2.8+r*.25))},e2=(e,t,n)=>{let r=1-Ty(e,t,n),i=Math.max(xy.near(e,t,n,2.5),(1-Z(9,12,t))*r);if(i>=1)return 1;let a=r*(1-cy(e,t,n)),o=Z(8,10.5,Math.hypot(Math.abs(e)-cv[0],t-cv[1],n-cv[2]));return Math.max(a*o*Z(.8,.62,w_(e/9+40,t/12,n/9)),i)},t2=(e,t,n)=>Z(-.8,.8,sy(e,t,n).grass),n2=(e,t,n,r,i)=>{let a=[],o=py.map((r,i)=>vy(i,e,t,n)),s=Ev(e,t,n),c=nv(e,t,n),l=rv(e,t,n),u=Math.min(lv(e,t,n),fv(e,t,n)),d=bv(e,t,n);o.forEach((r,i)=>r[2]=Math.min(r[2],Sv(e,t,n,hy[i].ankle)));let f=Math.min(c,l,u,d,...o.flat(),...s),p=e=>Math.exp((f-e)/5),m=e=>Math.exp((f-e)/2),h=p(c),g=1-Z(-44,-8,n),_=Z(-4,34,n);a.push([fy(`hips`),h*g],[fy(`chest`),h*_],[fy(`spine`),h*Math.max(0,1-g-_)]),a.push([fy(`neck`),p(l)],[fy(`head`),p(u)],[fy(e>=0?`earL`:`earR`),m(d)]),o.forEach((e,t)=>e.forEach((e,n)=>a.push([fy(`thighFL`)+t*3+n,p(e)]))),s.forEach((e,t)=>a.push([fy(`tail1`)+Math.max(0,t-1),m(e)])),a.sort((e,t)=>t[1]-e[1]);let v=a[0][1]+a[1][1]+a[2][1]+a[3][1];for(let e=0;e<4;e++)r[e]=a[e][0],i[e]=a[e][1]/v},r2=({x:e,y:t,z:n,ny:r,grip:i,vertex:a})=>{if(t<14||i<.6||xy.offTrail(e,t,n)<.8||Math.hypot(e+7,n+38)<9||Math.hypot(e,n+26)<4.5)return null;let o=C_(a,3,4),s=C_(a,8,1),c=t2(e,t,n),l=n>88&&t>98;return r<.45||l?r<-.25||xy.near(e,t,n,1.5)>0?null:o<(c>.5?.05:.5)?[2,l?4.2:3.4,l?1.2+s:1.6+2*s]:null:c>.5?o<.02?[4,14,8+4*s]:o>.96?[2,4,.8+s]:null:o<.3?[4,5.4,8.5+5*s]:o<.52?[1,5.6,6+3.5*s]:o>.66?[2,2.6,1.3+1.7*s]:null},i2=e=>e*Math.PI/180,[a2,o2]=__([[-7.2,-37],[.2,-26]],yy),s2={CAMP:{hut:a2,keeper:o2},BONES:dy,JOINTS:_y,LEGS:py,legJoints:my,ROUTE:xy,field:wy,gripAt:e2,lawnAt:t2,bareAt:Ty,weightsAt:n2,plantAt:r2,cullField:(e,t,n)=>Math.min(yy(e,t,n),by(e,t,n)),BOUNDS:{min:[-50,-3,-114],max:[50,209,138],cell:1.4},maneAt:()=>0,GAIT:{arm:140,neck:{pitch:.5,yaw:2.2,roll:1,lift:5},head:{pitch:.7,yaw:3.4,roll:.15,lift:6},loose:[...[[`earL`,1],[`earR`,-1]].map(([e,t])=>({bone:e,parent:`head`,swing:({walk:e,time:n,shake:r})=>{let i=(n+(t>0?0:4.1))%9.7,a=i<1.6?Math.sin(i/1.6*Math.PI)**2*Math.sin(i*7):0;return[i2(2.6)*Math.sin(2*e-.8),i2(4)*a*t,i2(2.2)*Math.sin(e+t)+i2(3)*a+2.2*r(.34)]}})),...[`tail1`,`tail2`,`tail3`,`tail4`,`tail5`].map((e,t)=>({bone:e,parent:t?`tail${t}`:`hips`,swing:({walk:e,time:n,shake:r})=>[i2(1.2+t*.5)*Math.sin(n*.55-t*.6),i2(1.5+t)*Math.sin(e-t*.7),i2(2.4+t*.6)*Math.sin(e-.6-t*.75)-.8*r(.1+t*.07)]}))]},EYE:{open:1.5,at:cv,radius:5.2,facing:sv,along:[-.4,-.22,.89],up:[0,1,0]}},c2=Y?s2:T0,{CAMP:l2}=c2,{BONES:u2,LEGS:d2,GAIT:f2,ROUTE:p2,EYE:m2,BOUNDS:h2,legJoints:g2,field:_2,cullField:v2,gripAt:y2,weightsAt:b2,lawnAt:x2,bareAt:S2,plantAt:C2,maneAt:w2}=c2,T2=c2.JOINTS,{summit:E2,firstHold:e4}=p2,t4=u2.length,n4=e=>u2.indexOf(e),r4=9.8,i4={height:200,pace:1,shakeDeg:2.2,shakeLoad:1.4},a4=600,o4=.65,s4=30,c4=12,l4=6,u4=2.6,d4={BL:0,FL:.25,BR:.5,FR:.75},f4={hips:0,spine:.07,chest:.14,neck:.18,head:.22},p4=e=>e>0&&e<1?Math.sin(Math.PI*e)**2*Math.sin(2*Math.PI*e):0,[m4,h4]=(()=>{let e=0,t=0,n=.001;for(let r=n;r<.999;r+=n)e=Math.max(e,Math.abs(p4(r))),t=Math.max(t,Math.abs(p4(r+n)-2*p4(r)+p4(r-n))/(n*n));return[e,t]})(),g4={shoulders:{roll:1,yaw:0,sway:0,heave:0,head:1},spine:{roll:.5,yaw:1.1,sway:2.2,heave:0,head:1},stomp:{roll:.35,yaw:0,sway:0,heave:2.6,head:.5},head:{roll:.6,yaw:.5,sway:1.8,heave:0,head:3}},_4=e=>e*e*e*(10+e*(6*e-15)),v4=e=>e*Math.PI/180,y4=new H(1,0,0),b4=class{tuning;phase=.1;time=0;shakeTime=1/0;shakeSign=1;shake=g4.shoulders;lift=0;skin=new Float64Array(t4*12);world=u2.map(()=>new W);constructor(e){this.tuning=e,this.update()}get scale(){return this.tuning.height/200}get cycleSeconds(){return c4*Math.sqrt(this.scale)}get shakeSeconds(){let e=f2.arm*this.scale*Math.sin(v4(this.tuning.shakeDeg));return Math.sqrt(e/m4*h4/(this.tuning.shakeLoad*r4))}get shaking(){return this.shakeTime<this.shakeSeconds*(1+f4.head)}startShake(e=`shoulders`){this.shaking||(this.shake=g4[e],this.shakeTime=0,this.shakeSign=-this.shakeSign)}advance(e){this.time+=e,this.shakeTime+=e,this.phase+=e*this.tuning.pace/this.cycleSeconds,this.update()}bodyFrame(e,t=new W){let n=s4*this.scale*e/a4;return t.makeRotationY(-n),t.setPosition(a4*(Math.cos(n)-1),0,a4*Math.sin(n))}footPlanted(e){let t=this.phase-d4[e.id];return t-Math.floor(t)<o4}shakeSwing(e){let t=this.shakeTime/this.shakeSeconds-e;return this.shakeSign*p4(t)/m4}shakeDrop(){let e=this.shakeTime/this.shakeSeconds;return e>0&&e<1?(Math.sin(Math.PI*e)*Math.sin(2*Math.PI*e))**2:0}update(){let e=this.scale,t=2*Math.PI*this.phase,n=Math.sin(this.time*2*Math.PI/(7*Math.sqrt(e))),r=this.shake,i=v4(this.tuning.shakeDeg),a=e=>r.roll*i*this.shakeSwing(f4[e]),o=e=>r.yaw*i*this.shakeSwing(f4[e]*1.6),s=this.bodyFrame(this.phase);this.world[n4(`spine`)].copy(s).multiply(S4((T2.spine[0]+1.6*Math.sin(t)+r.sway*this.shakeSwing(0))*e,(T2.spine[1]-u4+.9*Math.cos(2*t)-r.heave*this.shakeDrop())*e,T2.spine[2]*e,v4(.5)*Math.sin(2*t),v4(1)*Math.sin(t+.6)+o(`spine`),v4(.9)*Math.sin(t+.3)+a(`spine`))),this.attach(`hips`,`spine`,0,v4(1.6)*Math.sin(t)+o(`hips`)-o(`spine`),v4(.8)*Math.sin(t-.6)+a(`hips`)-a(`spine`)),this.attach(`chest`,`spine`,v4(.5)*n,v4(-1.6)*Math.sin(t)+o(`chest`)-o(`spine`),v4(.8)*Math.sin(t+.9)+a(`chest`)-a(`spine`));let{neck:c,head:l}=f2;this.attach(`neck`,`chest`,v4(c.pitch)*Math.sin(2*t+.5)+v4(1)*n-v4(c.lift)*this.lift,v4(c.yaw)*Math.sin(t+1.2),c.roll*(a(`neck`)-a(`chest`))),this.attach(`head`,`neck`,v4(l.pitch)*Math.sin(2*t)-v4(l.lift)*this.lift,v4(l.yaw)*Math.sin(t+1.8),l.roll*r.head*i*this.shakeSwing(f4.head));let u={walk:t,time:this.time/Math.sqrt(e),breath:n,shake:e=>i*this.shakeSwing(e)};for(let{bone:e,parent:t,swing:n}of f2.loose)this.attach(e,t,...n(u));for(let e of d2)this.poseLeg(e);for(let t=0;t<t4;t++){let n=this.world[t].elements,[r,i,a]=T2[u2[t]];for(let o=0;o<3;o++){let s=n[o],c=n[o+4],l=n[o+8];this.skin[t*12+o*4]=s,this.skin[t*12+o*4+1]=c,this.skin[t*12+o*4+2]=l,this.skin[t*12+o*4+3]=n[o+12]-(s*r+c*i+l*a)*e}}}attach(e,t,n,r,i){let a=T2[e],o=T2[t],s=this.scale;this.world[n4(e)].copy(this.world[n4(t)]).multiply(S4((a[0]-o[0])*s,(a[1]-o[1])*s,(a[2]-o[2])*s,n,r,i))}foothold(e,t,n){let{ankle:r}=g2(e),i=t+d4[e.id]+o4/2;return n.set(r[0]*this.scale,0,r[2]*this.scale).applyMatrix4(this.bodyFrame(i))}poseLeg(e){let t=this.scale,n=g2(e),r=this.phase-d4[e.id],i=Math.floor(r),a=Math.max(0,(r-i-o4)/.35),o=this.foothold(e,i,new H);a>0&&o.lerp(this.foothold(e,i+1,new H),_4(a)),o.y=n.ankle[1]*t+l4*t*Math.sin(Math.PI*a)**2;let s=e.front?`chest`:`hips`,c=T2[s],l=new H(n.hip[0]-c[0],n.hip[1]-c[1],n.hip[2]-c[2]).multiplyScalar(t).applyMatrix4(this.world[n4(s)]),u=this.bodyFrame(i+d4[e.id]+o4/2+_4(a)),d=new H().setFromMatrixColumn(u,0),f=new H().setFromMatrixColumn(u,2),p=x4(n.hip,n.knee)*t,m=x4(n.knee,n.ankle)*t,h=o.clone().sub(l),g=Math.min(h.length(),(p+m)*.9999);h.normalize();let _=(p*p-m*m+g*g)/(2*g),v=Math.sqrt(Math.max(0,p*p-_*_)),y=f.clone().addScaledVector(h,-f.dot(h)).normalize(),b=l.clone().addScaledVector(h,_).addScaledVector(y,v);w4(this.world[n4(`thigh${e.id}`)],l,b,d,n.hip,n.knee),w4(this.world[n4(`shin${e.id}`)],b,o,d,n.knee,n.ankle);let x=new pn().setFromAxisAngle(y4,v4(14)*Math.sin(2*Math.PI*a)*Math.sin(Math.PI*a)**2);this.world[n4(`foot${e.id}`)].makeRotationFromQuaternion(new pn().setFromRotationMatrix(u).multiply(x)).setPosition(o)}},x4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),S4=(e,t,n,r,i,a)=>new W().makeRotationFromEuler(new _r(r,i,a,`YXZ`)).setPosition(e,t,n),C4=(e,t)=>{let n=t.clone().addScaledVector(e,-t.dot(e)).normalize();return new W().makeBasis(n,e,new H().crossVectors(n,e))},w4=(e,t,n,r,i,a)=>{let o=new H(a[0]-i[0],a[1]-i[1],a[2]-i[2]).normalize(),s=C4(n.clone().sub(t).normalize(),r);e.copy(s).multiply(C4(o,y4).transpose()).setPosition(t)},T4=343,E4=class{sim;context;wind;noise;master;state=`calm`;planted=d2.map(()=>!0);beat=0;falls=0;constructor(e){this.sim=e;let t=()=>this.start();addEventListener(`keydown`,t,{once:!0}),addEventListener(`pointerdown`,e=>e.pointerType===`mouse`&&t()),addEventListener(`pointerup`,t),addEventListener(`visibilitychange`,()=>void(document.hidden?this.context?.suspend():this.context?.resume()))}update(e){let{player:t,motion:n,tremors:r}=this.sim;if(!this.context||!this.wind)return;let i=this.context.currentTime,a=Math.min(1,Math.max(0,t.position.y/(200*n.scale))),o=t.mode===`air`?Math.min(1,t.velocity.length()/25):0;this.wind.gain.gain.setTargetAtTime(.03+.09*a+.22*o,i,.3),this.wind.filter.frequency.setTargetAtTime(260+500*a+900*o,i,.3),r.state!==this.state&&(r.state===`warning`&&this.growl(1.6,.5),r.state===`shaking`&&this.rumble(n.shakeSeconds,.45),this.state=r.state),d2.forEach((e,r)=>{let i=n.footPlanted(e);if(i&&!this.planted[r]){let r=n.world[n4(`foot${e.id}`)].elements,i=Math.hypot(r[12]-t.position.x,r[13]-t.position.y,r[14]-t.position.z);this.thud(i/T4,.9/(1+i/90))}this.planted[r]=i}),t.bracing&&t.climbing?(this.beat-=e,this.beat<=0&&(this.beat=.45+.4*(t.stamina/100),this.tone(58,.14,.3),this.tone(50,.14,.22,.16))):this.beat=0,t.falls>this.falls&&this.sweep(),this.falls=t.falls}chime(e){e.forEach((e,t)=>this.tone(e,1.6,.12,t*.13,`triangle`))}start(){if(this.context)return;let e=this.context=new AudioContext;this.master=e.createGain(),this.master.gain.value=.8,this.master.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let t=this.noise.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;this.wind=this.hiss(`bandpass`,300),this.wind.gain.gain.value=0}hiss(e,t,n){let r=this.context,i=r.createBufferSource(),a=r.createBiquadFilter(),o=r.createGain();return i.buffer=this.noise,i.loop=!0,a.type=e,a.frequency.value=t,i.connect(a).connect(o).connect(this.master),i.start(),n&&i.stop(n),{gain:o,filter:a}}tone(e,t,n,r=0,i=`sine`){if(!this.context)return;let a=this.context,o=a.currentTime+r,s=a.createOscillator(),c=a.createGain();s.type=i,s.frequency.value=e,c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(n,o+.02),c.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(c).connect(this.master),s.start(o),s.stop(o+t+.05)}growl(e,t){let n=this.context,r=n.currentTime,i=n.createOscillator(),a=n.createOscillator(),o=n.createGain(),s=n.createBiquadFilter(),c=n.createGain();i.type=`sawtooth`,i.frequency.setValueAtTime(44,r),i.frequency.linearRampToValueAtTime(68,r+e*.6),i.frequency.linearRampToValueAtTime(40,r+e),a.frequency.value=17,o.gain.value=9,a.connect(o).connect(i.frequency),s.type=`lowpass`,s.frequency.value=320,c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(t,r+.35),c.gain.exponentialRampToValueAtTime(1e-4,r+e),i.connect(s).connect(c).connect(this.master);for(let t of[i,a])t.start(r),t.stop(r+e)}rumble(e,t){let n=this.context.currentTime,{gain:r}=this.hiss(`lowpass`,95,n+e);r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(t,n+e*.4),r.gain.linearRampToValueAtTime(1e-4,n+e)}thud(e,t){this.tone(38,.7,t,e);let n=this.context.currentTime+e,{gain:r}=this.hiss(`lowpass`,140,n+.6);r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(t*.7,n+.03),r.gain.exponentialRampToValueAtTime(1e-4,n+.55)}sweep(){let e=this.context.currentTime,{gain:t,filter:n}=this.hiss(`bandpass`,1400,e+.6);n.frequency.exponentialRampToValueAtTime(300,e+.5),t.gain.setValueAtTime(.3,e),t.gain.exponentialRampToValueAtTime(1e-4,e+.55)}},e3=[400,1200,3e3],t3=async e=>{for(let t=0;;t++)try{let t=await fetch(e);if(!t.ok)throw Error(`${t.status} ${e}`);return await t.blob()}catch(e){if(t===e3.length)throw e;await new Promise(e=>setTimeout(e,e3[t]))}},n3=512,r3=n3/2,i3=()=>{let e=document.createElement(`canvas`);e.width=e.height=n3;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#fff`,t.fillRect(0,0,n3,n3),t.strokeStyle=`#000`,t.lineWidth=19,t.lineJoin=`miter`;for(let e=0;e<2;e++)for(let n=0;n<2;n++){t.save(),t.translate(n*r3+r3/2,e*r3+r3/2),t.scale(n?-1:1,e?-1:1),t.translate(-128,-128),t.beginPath(),t.moveTo(24,r3);for(let e=0;e*43<r3/2-24;e++){let n=24+e*43,r=232-e*43;t.lineTo(n,n),t.lineTo(r,n),t.lineTo(r,r),t.lineTo(n+43,r)}t.stroke(),t.restore()}let n=t.getImageData(0,0,n3,n3).data,r=a3(a3(Float32Array.from({length:n3*n3},(e,t)=>n[(511-Math.floor(t/n3))*n3*4+t%n3*4]/255),2),2),i=a3(a3(r,11),11),a=(e,t)=>r[(t&511)*n3+(e&511)],o=new Uint8Array(n3*n3*4),c=e=>Math.round(255*Math.min(1,Math.max(0,e)));for(let e=0;e<n3;e++)for(let t=0;t<n3;t++){let n=e*n3+t;o[n*4]=c(.5+(a(t+1,e)-a(t-1,e))*1.5),o[n*4+1]=c(.5+(a(t,e+1)-a(t,e-1))*1.5),o[n*4+2]=c(r[n]),o[n*4+3]=c(.62+(r[n]-i[n])*.9)}let u=new Cs(o,n3,n3,T);return u.wrapS=u.wrapT=Tc,u.magFilter=s,u.minFilter=l,u.generateMipmaps=!0,u.anisotropy=8,u.needsUpdate=!0,u},a3=(e,t)=>{let n=(e,n,r)=>{let i=new Float32Array(e.length);for(let a=0;a<n3;a++)for(let o=0;o<n3;o++){let s=0;for(let i=-t;i<=t;i++)s+=e[a*r+(o+i&511)*n];i[a*r+o*n]=s/(t*2+1)}return i};return n(n(e,1,n3),n3,1)},o3=class{position=[];colour=[];index=[];tube(e,t,n,r,i=!1,a=.8){let o=this.position.length/3,s=e.map(e=>new H(e[0],e[1],e[2])),c=new H,l=new H,u=new H;return e.forEach((d,f)=>{u.subVectors(s[Math.min(s.length-1,f+1)],s[Math.max(0,f-1)]).normalize(),c.set(Math.abs(u.y)<.9?0:1,+(Math.abs(u.y)<.9),0).cross(u).normalize(),l.crossVectors(u,c);for(let s=0;s<t;s++){let u=s/t*Math.PI*2,p=i&&s%2?1:i?a:1,m=d[3]*p;this.position.push(d[0]+(c.x*Math.cos(u)+l.x*Math.sin(u))*m,d[1]+(c.y*Math.cos(u)+l.y*Math.sin(u))*m,d[2]+(c.z*Math.cos(u)+l.z*Math.sin(u))*m);let h=n.clone().lerp(r,i?s%2?1:0:f/(e.length-1));if(this.colour.push(h.r,h.g,h.b),!f)continue;let g=o+f*t,_=(s+1)%t;this.index.push(g-t+s,g-t+_,g+s,g+s,g-t+_,g+_)}}),this}ball(e,t,n,r,i,a,o,s,c,l=10,u=7,d=0){let f=this.position.length/3,p=new H,m=new H(0,1,0),h=new H(1,0,0);for(let g=0;g<=u;g++)for(let _=0;_<=l;_++){let v=g/u*Math.PI,y=_/l*Math.PI*2;p.set(Math.sin(v)*Math.cos(y)*r,Math.cos(v)*i,Math.sin(v)*Math.sin(y)*a).applyAxisAngle(h,d).applyAxisAngle(m,o),this.position.push(e+p.x,t+p.y,n+p.z);let b=s.clone().lerp(c,fn.smoothstep(Math.cos(v),-.8,.9));if(this.colour.push(b.r,b.g,b.b),!_||!g)continue;let x=f+g*(l+1)+_;this.index.push(x-l-2,x-l-1,x-1,x-1,x-l-1,x)}return this}block(e,t,n=t){for(let[r,i,a,o]of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]]){let s=this.position.length/3;for(let s of[r,i,a,o]){this.position.push(...e[s]);let r=s>3?n:t;this.colour.push(r.r,r.g,r.b)}this.index.push(s,s+2,s+1,s,s+3,s+2)}return this}box(e,t,n,r,i,a,o,s=o){let c=t=>[[e-r/2,t,n-a/2],[e+r/2,t,n-a/2],[e+r/2,t,n+a/2],[e-r/2,t,n+a/2]];return this.block([...c(t),...c(t+i)],o,s)}build(){let e=new po;return e.setAttribute(`position`,new K(new Float32Array(this.position),3)),e.setAttribute(`color`,new K(new Float32Array(this.colour),3)),e.setIndex(this.index),e.computeVertexNormals(),e}},s3=(e,t,n)=>new G(e,t,n),c3=new H(0,1,0),l3=class{motion;surface;group=new ci;hut;keeper;arm;head;spine;turn=0;raised=0;time=0;constructor(e,t){this.motion=e,this.surface=t;let{hut:n,keeper:r}=l2,i=e.scale,a=e=>{let n=new ci,r=t.anchorAtBind(new H(e[0],e[1],e[2]).multiplyScalar(i));return this.group.add(n),{group:n,anchor:r}};this.spine=n4(`hips`);let o=new ol({vertexColors:!0,side:2}),s=e=>{let t=new us(e.build().toNonIndexed(),o);return t.geometry.computeVertexNormals(),t.castShadow=t.receiveShadow=!0,t};this.hut=a(n),this.hut.group.add(s(y3())),this.keeper=a(r),this.arm=s(r6()),this.arm.position.set(.46,1.62,.05),this.head=s(n6()),this.head.position.set(0,2.02,0),this.keeper.group.add(s(t6()),this.arm,this.head)}update(e,t){this.time+=e;let n=this.motion.world[this.spine],r=new pn().setFromRotationMatrix(n);this.surface.point(this.hut.anchor,this.hut.group.position),this.hut.group.quaternion.copy(r).multiply(new pn().setFromAxisAngle(c3,1.05));let{group:i,anchor:a}=this.keeper;this.surface.point(a,i.position);let o=new H(E2[0]-T2.hips[0],0,E2[2]-T2.hips[2]),s=Math.atan2(o.x,o.z),c=t.clone().sub(i.position),l=c.length()<30&&Math.abs(c.y)<12;c.applyQuaternion(r.clone().invert());let u=l?Math.atan2(c.x,c.z):s,d=Math.atan2(Math.sin(u-this.turn),Math.cos(u-this.turn)),f=1-Math.exp(-2.2*e);this.turn+=d*f,this.raised+=(+!!l-this.raised)*f,i.quaternion.copy(r).multiply(new pn().setFromAxisAngle(c3,s+(this.turn-s)*.45)),this.head.rotation.set(.05*Math.sin(this.time*.8),(this.turn-s)*.55,.03*Math.sin(this.time*.5)),this.arm.quaternion.setFromAxisAngle(c3,-(this.turn-s)*.45*this.raised).multiply(new pn().setFromAxisAngle(new H(1,0,0),1.02*this.raised+.03*Math.sin(this.time*1.3)))}get keeperAt(){return this.keeper.group.position}},u3=s3(.56,.34,.19),d3=s3(.68,.45,.27),f3=s3(.17,.095,.05),p3=s3(.34,.2,.105),m3=s3(2.6,1.45,.42),h3=s3(.24,.17,.065),g3=s3(.56,.43,.185),_3=s3(.3,.22,.155),v3=s3(.5,.385,.27),y3=()=>{let e=new o3,t=1.95,n=1.65,r=(e,r)=>[[-1.95*r,e,-1.65*r],[t*r,e,-1.65*r],[t*r,e,n*r],[-1.95*r,e,n*r]];e.block([...r(-1.6,1.12),...r(.28,1.09)],_3,v3),e.block([...r(.28,1),...r(2.35,.9)],u3,d3),e.box(-.72,.28,n*.965,.92,1.62,.12,f3,p3);for(let t=0;t<4;t++)e.box(-1.06+t*.225,.32,1.64225,.2,1.52,.07,t%2?p3:f3);let i=(t,n,r,i)=>{let a=(a,o,s,c,l,u)=>i?e.box(t,n+o,r+a,l,c,s,u):e.box(t+a,n+o,r,s,c,l,u);a(0,0,.72,.72,.1,m3);for(let e of[-1,0,1])a(e*.72*.5,-.04,.085,.7999999999999999,.22,p3),a(0,.36+e*.72*.5-.04,.88,.085,.22,p3)};i(.82,1.12,n*.955,!1),i(t*.955,1.12,0,!0),i(-1.86225,1.12,0,!0);for(let t=-2;t<=2;t++)e.tube([[t*.72,2.25,-2.15,.075],[t*.72,2.25,2.15,.075]],6,f3,p3);for(let r=0;r<5;r++){let i=2.17+r*.33,a=1.36-r*.255;for(let o=0;o<30;o++){let s=o/30*Math.PI*2,c=(o+1.3)/30*Math.PI*2,l=.1+.17*((o*7+r*3)%5/5),u=(e,r,i)=>{let a=Math.cos(e),o=Math.sin(e),s=(Math.abs(a)**3.4+Math.abs(o)**3.4)**(-1/3.4);return[a*s*t*r,i,o*s*n*r]},d=u(s,a,i-l),f=u(c,a,i-l),p=u(c,a-.34,i+.36),m=u(s,a-.34,i+.36);e.block([d,f,[f[0],f[1]+.06,f[2]],[d[0],d[1]+.06,d[2]],m,p,p,m],h3,g3)}}e.ball(0,3.71,0,.3,.2,.26,0,h3,g3),e.tube([[-1.55,-.3,2.15,.2],[-1.55,.1,2.15,.27],[-1.55,.36,2.15,.15],[-1.55,.45,2.15,.19]],10,u3,d3),e.box(.75,.3,2.12,1.25,.09,.4,p3);for(let t of[.25,1.25])e.box(t,-.5,2.12,.1,.82,.32,f3);return e},b3=s3(.055,.125,.145),x3=s3(.12,.27,.285),S3=s3(.62,.21,.07),C3=s3(.5,.4,.27),w3=s3(.8,.7,.52),T3=s3(.02,.016,.018),E3=s3(.34,.185,.055),e6=s3(.74,.46,.17),t6=()=>new o3().tube([[0,-.4,0,.66],[0,.25,0,.58],[0,.85,0,.44],[0,1.18,0,.36],[0,1.55,0,.42],[0,1.8,0,.3],[0,1.95,0,.13]],12,b3,x3,!0,.88).tube([[0,1.1,0,.4],[0,1.24,0,.4]],12,S3,S3).tube([[-.36,1.68,0,.17],[-.52,1.3,.06,.14],[-.42,1.02,.24,.1]],8,x3,b3).ball(-.4,.98,.28,.09,.09,.09,0,T3,T3,6,4),n6=()=>{let e=new o3().ball(0,.18,-.03,.29,.34,.3,0,b3,x3,12,8).ball(0,.14,.13,.2,.23,.17,0,T3,T3,10,7);for(let t of[-1,1])e.ball(t*.085,.17,.275,.042,.03,.03,0,m3,m3,6,4),e.tube([[t*.17,.4,0,.082],[t*.34,.52,0,.07],[t*.42,.72,.03,.05],[t*.36,.93,.07,.012]],8,C3,w3);return e},r6=()=>{let e=new o3().tube([[-.08,.05,0,.17],[.12,-.3,.1,.14],[.2,-.42,.34,.1]],8,x3,b3).ball(.21,-.42,.42,.09,.09,.09,0,T3,T3,6,4);e.tube([[.21,-1.55,.44,.034],[.21,1.35,.44,.034]],6,f3,p3),e.tube([[.21,1.3,.44,.065],[.21,1.42,.44,.065]],8,E3,e6),e.tube([[-.09,1.52,.44,.034],[.21,1.42,.44,.042],[.51,1.52,.44,.034]],6,E3,E3);for(let[t,n]of[[-.3,.52],[0,.72],[.3,.52]])e.tube([[.21+t,1.44+Math.abs(t)*.25,.44,.036],[.21+t,1.44+n*.7,.44,.042],[.21+t,1.46+n,.44,.004]],6,E3,e6);return e},Q=(typeof location<`u`&&new URLSearchParams(location.search).get(`style`)===`ink`?`ink`:`mist`)==`ink`,i6=(Y?new H(.78,.56,-.26):new H(-.24,.4,-.89)).normalize(),a6=e=>`vec3(${e.x.toFixed(5)}, ${e.y.toFixed(5)}, ${e.z.toFixed(5)})`,o6=`
  uniform sampler3D noiseMap;
  // stays smooth when one texel covers many pixels, so it can be used for relief up close
  vec4 softNoise(vec3 p) {
    vec3 t = p * 64. + .5, i = floor(t), f = t - i;
    return texture(noiseMap, (i + f * f * f * (f * (f * 6. - 15.) + 10.) - .5) / 64.);
  }`,s6=`
  vec3 encode(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(.41667)) - .055, step(.0031308, c)); }
  vec3 toDisplay(vec3 c) {
    c = mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, .90);
    c = encode(clamp(c * (1. + c * .16) / (1. + c * .60), 0., 1.));
    // deep tones lean green-blue, bright ones toward old paper
    float v = dot(c, vec3(.3, .59, .11));
    return clamp(c + mix(vec3(-.006, .004, .008), vec3(.014, .008, -.016), smoothstep(.12, .75, v)), 0., 1.);
  }

  /** What the air looks like in a direction, in display colours: everything far away fades into this. */
  vec3 airColor(vec3 d) {
    float up = max(d.y, 0.);
    float toSun = dot(normalize(d.xz + 1e-5), normalize(SUN_DIR.xz)) * .5 + .5;
    float s = max(dot(d, SUN_DIR), 0.);
    vec3 low = mix(${Y?`vec3(.800, .735, .640), vec3(.950, .850, .680)`:`vec3(.600, .650, .640), vec3(.880, .846, .742)`}, toSun * toSun);
    vec3 high = mix(${Y?`vec3(.205, .430, .640), vec3(.400, .600, .720)`:`vec3(.340, .435, .470), vec3(.500, .578, .580)`}, toSun);
    vec3 c = mix(low, high, 1. - exp(-up * 2.4));
    c += vec3(1., .84, .60) * (pow(s, 5.) * .10 + pow(s, 26.) * .12);
    return c * (1. - .14 * smoothstep(0., -.5, d.y));
  }`,c6=`
  const vec3 PAPER = vec3(.948, .922, .858);
  /** Pigments take light out of the paper, as a wash does: ink, malachite, ochre, indigo. */
  vec3 wash(vec3 ground, vec4 pigment) {
    return ground * exp(-(pigment.x * vec3(2.25, 2.16, 2.00) + pigment.y * vec3(1.32, .52, .86)
      + pigment.z * vec3(.20, .50, 1.05) + pigment.w * vec3(1.15, .66, .34)));
  }
  vec3 toDisplay(vec3 c) {
    c = clamp(c * 1.12 / (1. + c * .42), 0., 1.);
    return PAPER * mix(vec3(1.), pow(c, vec3(.45)), .95);
  }

  /** Empty paper, a little stained toward the top and warm around the sun. */
  vec3 airColor(vec3 d) {
    float up = max(d.y, 0.), s = max(dot(d, SUN_DIR), 0.);
    vec3 c = wash(PAPER, vec4(.055 * smoothstep(.10, .95, up), 0., .05 * (1. - up), .10 * smoothstep(.05, .9, up)));
    return mix(c, vec3(.985, .935, .820), pow(s, 6.) * .55);
  }`,l6=`
  float fogDepth(vec3 offset, float eye) {
    const float FALL = ${Q?`30.`:Y?`34.`:`26.`};
    float far = length(offset), rise = offset.y;
    float a = exp(-max(eye, 0.) / FALL), b = exp(-max(eye + rise, 0.) / FALL);
    float mist = abs(rise) < .5 ? a : FALL * (a - b) / rise;
    return far * (${Q?`.00052 + .00200`:Y?`.00026 + .00060`:`.00046 + .00110`} * max(mist, 0.));
  }`;q.common+=`
#ifndef PAINT_COMMON
#define PAINT_COMMON
${Q?`#define INK`:``}
const vec3 SUN_DIR = ${a6(i6)};
${Q?c6:s6}
#endif
`;var u6=`${Q?`#define INK`:``}
const vec3 SUN_DIR = ${a6(i6)};
${Q?c6:s6}`;q.tonemapping_fragment=`#ifndef PAINTED
 gl_FragColor.rgb = toDisplay(gl_FragColor.rgb);
#endif`,q.colorspace_fragment=``,q.fog_pars_vertex=`#ifdef USE_FOG
 varying vec3 vFogOffset;
#endif`,q.fog_vertex=`#ifdef USE_FOG
 vFogOffset = mvPosition.xyz * mat3(viewMatrix);
#endif`,q.fog_pars_fragment=`#ifdef USE_FOG
 uniform vec3 fogColor; uniform float fogDensity; varying vec3 vFogOffset;
${l6}
#endif`,q.fog_fragment=`#ifdef USE_FOG
  float keep = exp(-fogDensity * fogDepth(vFogOffset, cameraPosition.y));
  // air in the shadow of something vast is darker than the open air beyond it
  gl_FragColor.rgb = mix(airColor(normalize(vFogOffset)) * mix(${Q?`1.`:`.80`}, 1., smoothstep(.55, .05, keep)), gl_FragColor.rgb, keep);
#endif`;var d6=`
  vec3 backlight(vec3 normal, vec3 toEye, float fuzz) {
    vec3 sun = normalize((viewMatrix * vec4(SUN_DIR, 0.)).xyz);
    float through = pow(max(dot(-toEye, sun), 0.), 3.);
    return vec3(1., .80, .42) * through * pow(1. - abs(dot(normal, toEye)), 2.) * fuzz;
  }`,f6=`
  uniform vec3 look, along, up; uniform float shut;
  /** x: outside the opening, y: distance below the upper lid. */
  vec2 lids(vec3 d) {
    float x = dot(d, along), y = dot(d, up), arch = max(1. - pow(abs(x + .06) / .90, 2.4), -.6) * ${(m2.open??1).toFixed(3)};
    float low = -.33 * arch - .02 * x, high = mix(.40 * arch + .07 * x, low + .02, shut);
    float o = max(y - high, low - y);
    return vec2(dot(d, look) < 0. ? 1. : o, high - y);
  }`,p6=class{mesh;shut={value:0};gaze;look;constructor(e,t,n,r){this.gaze=new H(m2.facing[0]*e,m2.facing[1],m2.facing[2]).normalize(),this.look=this.gaze.clone();let i=new H(m2.along[0]*e,m2.along[1],m2.along[2]),a=i.clone().addScaledVector(this.gaze,-this.gaze.dot(i)).normalize(),o=new H().crossVectors(this.gaze,a);o.dot(new H(...m2.up))<0&&o.negate(),this.mesh=new us(m6(this.gaze,a,o,m2.radius*t),new il({side:2,uniforms:{shut:this.shut,look:{value:this.look},along:{value:a},up:{value:o},noiseMap:{value:n},stoneMap:{value:r},haze:{value:1}},vertexShader:`${f6}
        varying vec3 vWay, vWorld, vOut;
        vec3 place(vec3 d) {
          float o = lids(d).x;
          return d * (1. + .135 * smoothstep(-.01, .085, o) - .050 * smoothstep(.12, .17, o) * (1. - smoothstep(.18, .27, o)) - .34 * smoothstep(.24, .62, o));
        }
        void main() {
          vec3 d = normalize(position), a = normalize(cross(d, abs(d.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), b = cross(d, a);
          vec3 p = place(d), n = normalize(cross(place(normalize(d + a * .012)) - p, place(normalize(d + b * .012)) - p));
          if (dot(n, d) < 0.) n = -n;
          vWay = d; vOut = mat3(modelMatrix) * n;
          vec4 world = modelMatrix * vec4(p * length(position), 1.);
          vWorld = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,fragmentShader:`${u6}
${o6}
${l6}
${f6}
${h6}`})),this.mesh.matrixAutoUpdate=!1}update(e){let t=e%7.3;this.shut.value=Math.max(0,1-Math.abs(t-.22)/.2)**.7}},m6=(e,t,n,r)=>{let i=new Float32Array(28815),a=[],o=new H;for(let s=0;s<=84;s++)for(let c=0;c<=112;c++){let l=(c/112-.5)*2.5,u=(s/84-.5)*2.3,d=s*113+c;o.copy(e).multiplyScalar(Math.cos(l)*Math.cos(u)).addScaledVector(t,Math.sin(l)*Math.cos(u)).addScaledVector(n,Math.sin(u)),o.normalize().multiplyScalar(r).toArray(i,d*3),c&&s&&a.push(d-112-2,d-112-1,d,d-112-2,d,d-1)}let s=new po;return s.setAttribute(`position`,new K(i,3)),s.setIndex(a),s},h6=`
  uniform sampler2D stoneMap; uniform mat4 modelMatrix; uniform float haze;
  varying vec3 vWay, vWorld, vOut;
  void main() {
    vec3 d = normalize(vWay), V = normalize(cameraPosition - vWorld);
    vec2 lid = lids(d);
    mat3 turn = mat3(modelMatrix);
    vec3 N = normalize(turn * d), c;
    float seen = distance(cameraPosition, vWorld);
    if (lid.x < 0.) {
      // the iris lies a little way below the clear front of the eye
      vec2 e = vec2(dot(d, along), dot(d, up)) - vec2(dot(V, turn * along), dot(V, turn * up)) * .09 + vec2(.02, .01);
      float r = length(e), a = atan(e.y, e.x);
      float fibre = texture(noiseMap, vec3(cos(a), sin(a), r * .5) * 1.1).a * .55 + texture(noiseMap, vec3(cos(a) * 2.7, sin(a) * 2.7, r * .8 + .3)).a * .45;
      float ring = smoothstep(.15, .50, r + (fibre - .5) * .26);
      float pupil = 1. - smoothstep(.88, 1.06, length(e * ${Y?`vec2(4.4)`:`vec2(2.9, 6.6)`}));
      float rim = smoothstep(.47, .58, r);
      float under = smoothstep(.0, .22, lid.y);
      #ifdef INK
        c = wash(PAPER, vec4(.05 + .30 * (1. - fibre) * ring + rim * .9 + pupil * 2.2 + (1. - under) * .9, 0., mix(.55, 1.25, ring), 0.));
      #else
        c = mix(vec3(.98, .66, .20), vec3(.46, .15, .030), ring) * (.42 + 1.05 * fibre);
        c = mix(c, vec3(.045, .022, .010), rim);
        c = mix(c, vec3(.004, .004, .005), pupil);
        c *= (.42 + .50 * max(dot(N, SUN_DIR), 0.)) * mix(.16, 1., under) * 1.5;
        c = toDisplay(c);
        // the sky, and one bright window of it, lie on the wet surface
        vec3 R = reflect(-V, N);
        float slant = pow(1. - max(dot(N, V), 0.), 4.);
        c = mix(c, airColor(normalize(vec3(R.x, abs(R.y), R.z))) * (R.y > 0. ? 1. : .35), (.055 + .55 * slant) * under);
        c += vec3(.80, .82, .78) * smoothstep(.955, .985, dot(R, normalize(turn * (look * .80 + up * .55 - along * .28)))) * under * .75;
      #endif
    } else {
      vec3 q = d * 1.7, w = pow(abs(d), vec3(4.)); w /= w.x + w.y + w.z;
      vec4 grain = texture2D(stoneMap, q.zy) * w.x + texture2D(stoneMap, q.xy) * w.z + texture2D(stoneMap, q.xz) * w.y;
      N = normalize(normalize(vOut) - turn * vec3(grain.x - .5, grain.y - .5, 0.) * .9);
      float edge = smoothstep(.0, .05, lid.x), fold = smoothstep(.10, .155, lid.x) * (1. - smoothstep(.19, .26, lid.x));
      float tone = grain.w * edge * (1. - .60 * fold);
      float light = max(dot(N, SUN_DIR), 0.) * 1.9 + (.62 + .45 * N.y);
      #ifdef INK
        c = wash(PAPER, vec4(.18 + .75 * (1. - tone) * .7 + (1. - edge) * 1.2 + fold * .5, 0., .35, .1));
      #else
        vec4 mid = texture(noiseMap, d * .55 + .3);
        c = mix(${Y?`vec3(.110, .055, .032), vec3(.560, .380, .235)`:`vec3(.028, .029, .025), vec3(.250, .232, .188)`}, smoothstep(.10, .92, tone)) * mix(vec3(1.12, .96, .78), vec3(.9, .96, .92), mid.r);
        c = toDisplay(mix(c, vec3(.120, .135, .055) * (.4 + grain.w), smoothstep(.45, .70, mid.a * .6 + dot(d, up) * .5) * smoothstep(.10, .30, lid.x)) * light * .92);
      #endif
    }
    float keep = exp(-haze * fogDepth(vWorld - cameraPosition, cameraPosition.y));
    // what light it has of its own reaches further through the haze than its stone lids do
    gl_FragColor = vec4(mix(airColor(-V), c, lid.x < 0. ? mix(keep, 1., .22) : keep), 1.);
  }`,$=512,g6=4,_6=2,v6={bough:[0,.5],pad:[.25,.5],fur:[.5,.5],grass:[.75,.5],frond:[0,0],spray:[.25,0],tuft:[.5,0],meadow:[.75,0]},y6=[1/g6,1/_6],b6=.93,x6=()=>{let e=document.createElement(`canvas`);e.width=$*g6,e.height=$*_6;let t=e.getContext(`2d`,{willReadFrequently:!0});t.lineCap=`round`;let n=7,r=(e=0,t=1)=>(n=Math.imul(n^n>>>15,739982445)+0x9e3779b9,e+((n^n>>>13)>>>0)/4294967296*(t-e)),i=(e,t=0)=>{let n=Math.round(255*Math.min(1,Math.max(0,e)));return`rgb(${n},${Math.round(255*t)},${n})`},a=(e,n,a,o,s,c,l=0)=>{t.strokeStyle=i(c,l),t.lineWidth=s,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo((e+a)/2+r(-2,2),(n+o)/2+r(-1,3),a,o),t.stroke()},o=(e,n,r,a,o,s,c,l,u=.25)=>{let d=[],f=[],p=e,m=n,h=r;for(let e=0;e<=12;e++){let t=e/12,n=s/2*(t<u?.55+t/u*.45:((1-t)/(1-u))**.75);d.push([p+Math.cos(h)*n,m-Math.sin(h)*n]),f.unshift([p-Math.cos(h)*n,m+Math.sin(h)*n]),p+=Math.sin(h)*o/12,m+=Math.cos(h)*o/12,h+=a/12}let g=t.createLinearGradient(e,n,p,m);g.addColorStop(0,i(c)),g.addColorStop(1,i(l)),t.fillStyle=g,t.beginPath();for(let[e,n]of[...d,...f])t.lineTo(e,n);return t.fill(),[p,m]},c=(e,n,r)=>{t.save(),t.beginPath(),t.rect(e*$,n*$,$,$),t.clip(),t.translate(e*$,n*$),r(),t.restore()},u=Q?2.1:1,d=Q?.42:1;c(0,0,()=>{if(Q)for(let e=0;e<5;e++){let t=(e+r(.2,.8))*($/5),n=$*r(.72,.98);for(let e=0;e<11;e++){let i=(e+.5)/11,o=$*.13*Math.sin(Math.PI*(.15+.75*i)),s=i*n,c=t+r(-10,10);for(let e of[-512,0,$])for(let t of[-1,1])a(c+e+t*3,s,c+e+t*o*r(.7,1.25),s+o*r(.1,.42),r(9,17),r(0,.42))}}else for(let e=0;e<3;e++){let t=[9,8,7][e],n=[.06,.2,.36][e];for(let i=0;i<t;i++){let o=(i+.4*e+r(-.25,.25))*($/t),s=r(.6,.97)*$*(.86+.07*e),c=r(-46,46),l=[],f=Math.round(26*(Q?.7:1));for(let e=0;e<f;e++)for(let t of[-1,1])l.push([.05+.95*((e+r(-.4,.4))/f),t,r(.55,1.15),r(.35,1),r(-.1,.12)]);for(let e of[-512,0,$]){let t=t=>[o+e+c*t*t+6*Math.sin(t*7+i),-10+s*t];a(...t(0),...t(.9),5,n*.7);for(let[e,r,i,o,s]of l){let[c,l]=t(e),f=62*Math.sin(Math.PI*(.18+.74*e))**.6*i,p=c+r*f*.86,m=l+f*o;a(c,l,p,m,2.4*u,n+.05);let h=Math.round(f/6.5*d)+2;for(let t=0;t<=h;t++){let i=t/h,o=c+(p-c)*i,d=l+(m-l)*i,f=13*(1.15-.5*i);a(o,d,o+r*f*.55,d+f,2.7*u,n+.16*e+.2*i+s),a(o,d,o+r*f,d-f*.18,2.5*u,n+.16*e+.26*i+s)}}}}}}),c(1,0,()=>{let e=Math.round(150*(Q?.5:1));for(let t=0;t<e;t++){let n=t/e,i=Math.sqrt(1-n)*$*.37*r(.86,1.08),o=t*2.39996+r(-.1,.1),s=$/2+Math.cos(o)*i,c=$/2+Math.sin(o)*i,l=Math.round(17*(Q?.62:1));for(let e=0;e<l;e++){let t=o+(e/(l-1)-.5)*3.7+r(-.16,.16),i=r(24,54);a(s,c,s+Math.cos(t)*i,c+Math.sin(t)*i,r(2.2,3.6)*u,.2+.45*(1-n)+r(-.14,.2))}}}),c(2,0,()=>{if(Q)for(let e=0;e<15;e++)o($*(.14+.72*((e+r(.1,.9))/15)),r(0,60),r(-.12,.12),r(-.55,.55),$*r(.35,.9),r(5,12),r(0,.1),r(.2,.7),.35);else for(let e=0;e<4;e++)for(let t=0,n=[13,12,10,8][e];t<n;t++){let i=$*(.12+.76*((t+r())/n)),a=Math.abs(i/$-.5)*2,s=[.04,.1,.17,.24][e],c=[.12,.26,.48,.74][e]+r(-.07,.07),l=$*(.02+.26*a*a)+r(0,60),u=($-l)*r(.5,1)*(1-.3*a*a),d=r(-.28,.28);for(let e=0;e<8;e++){let t=(e/7-.5)*2;o(i+t*8,l+r(-14,26)+10*t*t,t*.06+r(-.05,.05),d-t*.14+r(-.16,.16),u*r(.6,1),4.6*r(.7,1.25),s+r(-.03,.05),c*(1-.38*t*t)+r(-.07,.09),.4)}}});let f=(e,t,n,i)=>{for(let i=0;i<e;i++){let a=i/e,s=$*(.5+(r()-.5)*.62),c=((s/$-.5)*1.1+r(-.22,.22))*n,l=$*t*r(.45,1)*(.8+.2*a);o(s,516,Math.PI-c*.35,-c*r(.6,1.8),l,(Q?r(5,11):6)*r(.7,1.25),.05+.1*a,.36+.34*a+r(-.12,.14),.35)}for(let e=0;e<i;e++){let e=$*r(.25,.75),t=(e/$-.5)*.9+r(-.2,.2),[n,i]=o(e,516,Math.PI-t*.3,-t,$*r(.78,.96),4.5*u,.2,.55,.1);for(let e=0;e<11;e++)a(n+r(-3,3),i+e*8,n+r(-9,9),i+e*8+9,5.5*(Q?1.3:1),r(.55,.85),1)}};c(3,0,()=>f(Q?17:92,.92,1,0)),c(3,1,()=>f(Q?15:96,.8,.8,Q?2:7)),c(0,1,()=>{let e=$/2,t=Q?15:27;for(let n=0;n<t;n++){let i=n/t,a=502-i*$*.9,s=$*.44*Math.sin(Math.PI*Math.min(1,.14+i*.9))**.75;for(let t of[-1,1]){let n=t*(1.85+.25*i),c=s*r(.92,1.06);o(e,a,n,-t*.35,c,Q?15:9,.16,.5,.3);let l=Q?0:Math.round(c/9);for(let r=1;r<l;r++){let i=r/l,s=e+Math.sin(n-t*.17*i)*c*i,u=a+Math.cos(n-t*.17*i)*c*i;for(let e of[-1,1])o(s,u,n+e*.95,0,17*(1.05-i*.7),8,.22+.25*i,.42+.3*i,.4)}}}a(e,$,e,$*.1,5,.24)}),c(1,1,()=>{let e=Math.round(560*(Q?.45:1));for(let t=0;t<e;t++){let n=t/e,i=Math.sqrt(1-n)*$*.43*r(.8,1.06),a=t*2.39996,s=$/2+Math.cos(a)*i,c=$/2+Math.sin(a)*i,l=r(0,6.28),u=.1+.4*(1-n)+r(-.08,.2);o(s,c,l,r(-.7,.7),r(24,38),r(10,16)*(Q?1.3:1),u,u+.25,.4)}}),c(2,1,()=>{let e=Q?14:150;for(let t=0;t<e;t++){let n=t/e,i=$*(.5+(r()-.5)*.72),a=Math.sqrt(Math.max(0,1-((i/$-.5)/.44)**2)),s=(i/$-.5)*1.5+r(-.3,.3);o(i,516-n*0,Math.PI-s*.4,-s*.8,$*(.3+.52*a)*r(.6,1),(Q?17:9)*r(.7,1.2),.03+.1*n,.36+.32*n+r(-.12,.14),.5)}});let p=t.getImageData(0,0,e.width,e.height),m=p.data;if(!Q){let t=v6.fur[0]*e.width,n=Math.round($*.06999999999999995),r=Math.round($*b6*.42),i=(n,r)=>(r*e.width+t+n)*4+3,a=m.slice(0,e.width*$*4);for(let e=0;e<236;e++)for(let t=0;t<$;t++){let o=Math.max(0,e-n)/r,s=a[i(511-t,Math.round(511*(1-b6*.62*o)))]/255;m[i(t,e)]*=s+(1-s)*Math.max(0,o*5-4)}}for(let e=0;e<m.length;e+=4)m[e+3]===0&&(m[e]=m[e+2]=90,m[e+1]=0);t.putImageData(p,0,0);let h=new gc(e);return h.colorSpace=``,h.wrapS=h.wrapT=Tc,h.magFilter=s,h.minFilter=l,h.anisotropy=4,h},S6=`
  uniform sampler2D leafMap;
  vec3 leaf(vec2 uv) {
    const vec2 TEXELS = vec2(${$*g6}., ${$*_6}.);
    vec2 dx = dFdx(uv) * TEXELS, dy = dFdy(uv) * TEXELS;
    float shrink = clamp(.5 * log2(max(dot(dx, dx), dot(dy, dy))), 0., 7.);
    vec4 t = texture2D(leafMap, uv);
    float a = t.a * (1. + shrink * .32);
    return vec3(t.r, t.g, clamp((a - .42) / max(fwidth(a), .04) + .5, 0., 1.));
  }
  /** Where the player is seen: middle in pixels, distance, and how wide a gap to keep open. */
  uniform vec4 hero;
  /** Lets what stands right in front of the lens dissolve, and what stands between it and the player. */
  float clearOfLens(float seen, float from, float to) {
    float open = seen < hero.z ? smoothstep(.45, 1., distance(gl_FragCoord.xy, hero.xy) / hero.w) : 1.;
    open *= smoothstep(from, to, seen);
    // a pixel can only be covered in quarters, so a little grain hides the steps
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
    return clamp(open + (grain - .5) * .22 * step(open, .99), 0., 1.) * step(.08, open);
  }`,C6=`
  #include <lights_pars_begin>
  #if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
    uniform sampler2DShadow sunShadowMap[NUM_SUN_LIGHT_SHADOWS];
    uniform mat4 sunShadowMatrix[NUM_SUN_LIGHT_SHADOWS * 2];
    uniform vec4 sunShadowCascade[NUM_SUN_LIGHT_SHADOWS * 2];
  #endif
  uniform float fogDensity;
  varying vec3 vLight; varying vec4 vHaze; varying float vSeen;
  ${l6}
  float shadeAt(vec3 p, float depth) {
    #if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
      // the fine map near the eye, the wide one beyond; see sunlight.ts
      int i = depth < sunShadowCascade[0].z ? 0 : 1;
      vec3 c = (sunShadowMatrix[i] * vec4(p, 1.)).xyz;
      float r = i == 0 ? .0011 : .0005;
      c.z -= .0005;
      if (c.z > 1.) return 1.;
      return .25 * (texture(sunShadowMap[0], c + vec3(r * .35, r, 0.)) + texture(sunShadowMap[0], c + vec3(-r * .5, r * .35, 0.))
        + texture(sunShadowMap[0], c + vec3(-r * .2, -r, 0.)) + texture(sunShadowMap[0], c + vec3(r * .5, -r * .3, 0.)));
    #else
      return 1.;
    #endif
  }
  vec3 sunlight(vec3 p, vec3 n, float depth) {
    vec3 seen = mat3(viewMatrix) * n;
    vec3 light = sunLights[0].color * max(dot(seen, sunLights[0].direction), 0.) * shadeAt(p + n * .10, depth);
    for (int i = 0; i < NUM_DIR_LIGHTS; i++) light += directionalLights[i].color * max(dot(seen, directionalLights[i].direction), 0.);
    return light * RECIPROCAL_PI;
  }
  vec3 skylight(vec3 n) { return (ambientLightColor + getHemisphereLightIrradiance(hemisphereLights[0], mat3(viewMatrix) * n)) * RECIPROCAL_PI; }
  /** The share of sunlight that shines through thin growth toward the eye. */
  float glowThrough(vec3 n, vec3 fromEye) { return pow(max(dot(fromEye, SUN_DIR), 0.), 3.) * pow(1. - abs(dot(n, fromEye)), 2.); }
  void haze(vec3 fromEye) {
    float keep = exp(-fogDensity * fogDepth(fromEye, cameraPosition.y));
    vSeen = length(fromEye);
    vHaze = vec4(airColor(fromEye / vSeen) * mix(${Q?`1.`:`.80`}, 1., smoothstep(.55, .05, keep)), keep);
  }`,w6=`
  varying vec3 vLight; varying vec4 vHaze; varying float vSeen;
  const vec3 GLOW = vec3(1., .80, .42);
  vec3 hazed(vec3 c) { return mix(vHaze.rgb, c, vHaze.a); }`,T6={value:new rr(0,0,-1,1)},E6=(e,t,n)=>{let r=e.clone().project(t),i=e.distanceTo(t.position);T6.value.set((r.x*.5+.5)*n*t.aspect,(r.y*.5+.5)*n,i-.8,1.5*n/(2*i*Math.tan(t.fov*Math.PI/360)))},eb=(e,t,n,r)=>{let i=new ol({side:2,alphaToCoverage:!0});return i.customProgramCacheKey=()=>e,i.onBeforeCompile=e=>{Object.assign(e.uniforms,t,{hero:T6}),e.vertexShader=`#include <common>
${C6}
${n}`,e.fragmentShader=`#include <common>
${w6}
${r}`},i},tb=e=>({at:new Float32Array(e*3),out:new Float32Array(e*3),own:new Float32Array(e*4),bone:new Uint8Array(e*4),weight:new Float32Array(e*4)}),nb=(e,t)=>{let n=new yu;return n.setAttribute(`position`,new K(new Float32Array(e.position),3)),n.setAttribute(`uv`,new K(new Float32Array(e.uv),2)),n.setAttribute(`normal`,new K(new Float32Array(e.normal??e.position.map((e,t)=>+(t%3==1))),3)),n.setIndex(e.index),n.setAttribute(`rootAt`,new ec(t.at,3)),n.setAttribute(`rootOut`,new ec(t.out,3)),n.setAttribute(`own`,new ec(t.own,4)),n.setAttribute(`skinIndex`,new ec(t.bone,4)),n.setAttribute(`skinWeight`,new ec(t.weight,4)),n},rb=(e,t,n,r,i,a,o=!1)=>eb(e+n+i+o,r,o?`
    attribute vec3 rootAt; attribute vec3 rootOut; attribute vec4 own;
    ${e}${t}
    void grow(out vec3 at, out vec3 n) { ${n} }
    void main() {
      vec3 transformed, n; grow(transformed, n);
      n = normalize(n);
      vec4 mv = viewMatrix * vec4(transformed, 1.);
      gl_Position = projectionMatrix * mv;
      vec3 fromEye = transformed - cameraPosition;
      haze(fromEye);
      vLight = sunlight(transformed, n, -mv.z) + skylight(n);
      ${i}
    }`:`
    #include <skinning_pars_vertex>
    attribute vec3 rootAt; attribute vec3 rootOut; attribute vec4 own;
    ${e}${t}
    void grow(out vec3 at, out vec3 n) { ${n} }
    void main() {
      #include <skinbase_vertex>
      vec3 grown, objectNormal; grow(grown, objectNormal);
      #include <skinnormal_vertex>
      vec3 root = (skinMatrix * vec4(rootAt, 1.)).xyz, away = root - cameraPosition;
      // round the far side of the beast nothing can be seen of it
      if (dot(mat3(skinMatrix) * rootOut, away) > .45 * length(away)) { gl_Position = vec4(2., 2., 2., 1.); return; }
      vec3 transformed = grown;
      #include <skinning_vertex>
      vec4 mv = viewMatrix * vec4(transformed, 1.);
      gl_Position = projectionMatrix * mv;
      vec3 n = normalize(objectNormal), fromEye = transformed - cameraPosition;
      haze(fromEye);
      vLight = sunlight(transformed, n, -mv.z) + skylight(n);
      ${i}
    }`,`${e}${a}`),ib=(e,t,n,r,i)=>{let a=new sl({depthPacking:mt,side:2});return a.customProgramCacheKey=()=>`shadow${e}${t}`,a.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec3 rootAt; attribute vec3 rootOut; attribute vec4 own;
        ${e}
        void grow(out vec3 at, out vec3 n) { ${t} }`).replace(`#include <begin_vertex>`,`vec3 grown, unused; grow(grown, unused); vec3 transformed = grown;`),a.fragmentShader=a.fragmentShader.replace(`#include <common>`,`#include <common>
${e}${r}`).replace(`#include <map_fragment>`,i)},a},ab=55,ob=`
  uniform float time; varying vec2 vLeaf; varying float vHigh; varying float vOwn; ${Q?`varying float vWorldY;`:`varying float vGlow; varying vec3 vNeedle;`}`,sb=`
  float c = cos(own.y), s = sin(own.y);
  vec3 p = position;
  float gust = sin(time * .9 + rootAt.x * .06 + rootAt.z * .04) + .5 * sin(time * 2.3 + own.y * 5.);
  p.xz += vec2(.012, .008) * gust * p.y * p.y;
  p = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c) * own.x;
  p.xz += rootOut.xz * p.y * own.w;
  at = rootAt + p - vec3(0., .4, 0.);
  n = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
  vLeaf = uv; vHigh = position.y; vOwn = own.z;`,cb=Q?`vWorldY = transformed.y;`:`
  vLight *= length(normal);
  vGlow = glowThrough(n, fromEye / vSeen);
  vNeedle = mix(${Y?`vec3(.110, .190, .060), vec3(.245, .270, .085)`:`vec3(.105, .148, .062), vec3(.190, .185, .072)`}, vOwn * vOwn);`,lb=`${S6}
  void main() {
    bool wood = vLeaf.x < 0.;
    vec3 l = leaf(vLeaf);
    if (wood) {
      // ridges of bark that part and meet again, cracked across
      float ridge = sin(vLeaf.y * 50. + 2.4 * sin(vHigh * 37. + vOwn * 40.) + 1.5 * sin(vHigh * 91. + vLeaf.y * 13.));
      l = vec3(.42 + .26 * ridge + .16 * sin(vHigh * 230. + 5. * sin(vLeaf.y * 25. + vHigh * 11.)), 0., 1.);
    }
    // nothing may stand between the eye and the climber
    l.z *= clearOfLens(vSeen, 1.2, 3.4);
    if (l.z < .02) discard;
    ${Q?`
    float dark = 1. - smoothstep(.10, .95, dot(vLight, vec3(.33)));
    float stroke = 1. - l.x;
    // dark crowns over feet lost in mist; some trees in wet ink, some in thin ink, some in malachite
    float crown = mix(.30, 1., smoothstep(.12, .75, vHigh)), wet = mix(.45, 1.15, smoothstep(.15, .85, vOwn)), green = step(.55, fract(vOwn * 5.3));
    vec4 pigment = wood ? vec4(.55 + .75 * stroke * stroke + .3 * dark, 0., .30, .10)
      : vec4(crown * wet * mix(1.15, .55, green) * (.45 + 1.10 * stroke) + .20 * dark, crown * mix(.15, .95, green), .04, .20 + .25 * dark);
    gl_FragColor = vec4(hazed(wash(PAPER, pigment * mix(.25, 1., smoothstep(0., 60., vWorldY)))), l.z * (wood ? 1. : .92));`:`
    vec3 c = wood ? mix(vec3(.040, .032, .026), vec3(.150, .125, .098), l.x) : mix(vec3(.016, .030, .017), vNeedle, l.x * (.55 + .75 * vHigh));
    gl_FragColor = vec4(hazed(toDisplay(c * vLight + GLOW * vGlow * (wood ? .02 : .34 * l.x))), l.z);`}
  }`,ub={0:()=>gb(),1:()=>vb(),2:()=>bb(),3:()=>xb(),4:()=>yb()},db=(e,t,n,r,i)=>{let a={time:i,leafMap:{value:r},noiseMap:{value:n}},o=tb(t.length);t.forEach((e,t)=>{e.at.toArray(o.at,t*3),o.out.set([Math.cos(e.turn),1,Math.sin(e.turn)],t*3),o.own.set([e.height,e.turn,e.turn*7.13%1,e.lean],t*4)});let s=new us(nb(ub[e](),o),rb(ob,``,sb,a,cb,lb,!0)),c=t.reduce((e,t)=>e.add(t.at),new H).divideScalar(t.length);return s.geometry.boundingSphere=new io(c,Math.max(...t.map(e=>e.at.distanceTo(c)+e.height*1.4))),s.customDepthMaterial=ib(ob,sb,a,S6,`if (vLeaf.x >= 0. && leaf(vLeaf).z < .5) discard;`),s.castShadow=s.receiveShadow=!0,s.renderOrder=1,s},fb=class{surface;group=new ci;time={value:0};clumps=[];constructor(e,t,n,r,i){this.surface=e;let a={time:this.time,leafMap:{value:i},noiseMap:{value:r}},o=rb(ob,``,sb,a,cb,lb),s=ib(ob,sb,a,S6,`if (vLeaf.x >= 0. && leaf(vLeaf).z < .5) discard;`),c=new Map([...new Set(t.trees.map(e=>e.kind))].map(e=>[e,ub[e]()])),l=new Map;for(let e of t.trees){let t=[e.kind,...e.at.toArray().map(e=>Math.floor(e/ab))].join();l.set(t,[...l.get(t)??[],e])}for(let t of l.values()){let r=tb(t.length),i=e.geometry.attributes.normal;t.forEach((t,n)=>{t.at.toArray(r.at,n*3),new H().fromBufferAttribute(i,t.vertex).toArray(r.out,n*3),r.own.set([t.height,t.turn,t.turn*7.13%1,t.kind===1?.3:.08],n*4);let a=e.boneWeights(t.vertex);r.bone.set(a.index,n*4),r.weight.set(a.weight,n*4)});let a=new xs(nb(c.get(t[0].kind),r),o);a.bind(n,new W),a.boundingSphere=new io,a.customDepthMaterial=s,a.castShadow=a.receiveShadow=!0,a.renderOrder=1;let l=t.reduce((e,t)=>e.add(t.at),new H).divideScalar(t.length),u=t.reduce((e,t)=>e.at.distanceTo(l)<t.at.distanceTo(l)?e:t);this.clumps.push({mesh:a,anchor:u,reach:Math.max(...t.map(e=>e.at.distanceTo(u.at)+e.height))+6}),this.group.add(a)}}update(e){this.time.value+=e;for(let{mesh:e,anchor:t,reach:n}of this.clumps)this.surface.vertexPoint(t.vertex,e.boundingSphere.center),e.boundingSphere.radius=n}},pb=()=>({position:[],uv:[],normal:[],index:[]}),mb=(e,t,n)=>{let r=e.position.length/3;t.forEach(([t,i,a,o],s)=>{for(let c=0;c<=n;c++){let l=c/n*Math.PI*2;if(e.position.push(t+Math.cos(l)*o,i,a+Math.sin(l)*o),e.normal.push(Math.cos(l),.1,Math.sin(l)),e.uv.push(-1,c/n),s&&c){let t=r+s*(n+1)+c,i=t-n-1;e.index.push(i-1,t-1,i,i,t-1,t)}}})},hb=e=>Math.abs(Math.sin(e*91.7)*43758.5453%1),gb=()=>{let e=pb();mb(e,[[0,0,0,.024],[0,.45,0,.016],[0,.98,0,.003]],6);for(let t=0;t<10;t++){let n=t/9,r=.3+.635*n**.94,i=.03+.175*(1-n)**.85,a=.055+.105*(1-n),o=Math.round(9-4*n);for(let s=0;s<o;s++){let c=e.position.length/3,l=i*(.72+.6*hb(s+t*13)),u=a*(.75+.6*hb(s+t*29)),d=.05+.02*hb(s+t*7);for(let i of[0,1]){let a=(s+.5+(i-.5)*1.35)/o*Math.PI*2+t*.9;for(let[t,o,s]of[[.004,d,1],[l*.62,-u*.15,.55],[l,-u,0]]){e.position.push(Math.cos(a)*t,r+o,Math.sin(a)*t);let c=(1.18-.86*s**1.3)*(.8+.25*n);e.normal.push(Math.cos(a)*.78*c,.62*c,Math.sin(a)*.78*c),e.uv.push(v6.bough[0]+y6[0]*(.004+.992*i),v6.bough[1]+y6[1]*(.004+.99*s))}}for(let t of[0,1])e.index.push(c+t,c+t+1,c+t+3,c+t+3,c+t+1,c+t+4)}}return e},_b=(e,t,n,r,i,a,o,s=0)=>{let c=e.position.length/3;for(let l=0;l<=3;l++)for(let u=0;u<=3;u++){let d=u/3,f=l/3,p=d*2-1,m=f*2-1,h=(1-(p*p+m*m)*.5)*a;e.position.push(t+p*i,n+h+p*s*i,r+m*i);let g=(.78+.34*Math.min(1,p*p+m*m))/Math.hypot(p*.6,.8,m*.6);if(e.normal.push(p*.6*g,.8*g,m*.6*g),e.uv.push(o[0]+y6[0]*(.008+d*.984),o[1]+y6[1]*(.008+f*.984)),u&&l){let t=c+l*4+u;e.index.push(t-3-2,t-1,t-3-1,t-3-1,t-1,t)}}},vb=()=>{let e=pb(),t=[[0,0,0,.04],[.035,.2,.01,.032],[.015,.42,.03,.027],[.085,.62,.02,.02],[.14,.82,.05,.012],[.19,.94,.05,.005]];return mb(e,t,6),[[.2,.93,.05,.17],[.02,.83,-.08,.17],[.31,.78,.14,.18],[-.1,.68,.1,.16],[.3,.61,-.12,.16],[-.17,.53,-.09,.15],[.17,.52,.21,.13]].forEach(([n,r,i,a],o)=>{let s=t[Math.min(4,2+Math.floor((r-.45)*5))];mb(e,[[s[0],Math.min(s[1],r-.05),s[2],.012],[n,r-.005,i,.004]],3),_b(e,n,r-.012,i,a,.055,v6.pad,.05*Math.cos(o*2)),_b(e,n+.01,r+.03,i-.012,a*.72,.05,v6.pad)}),e},yb=()=>{let e=pb(),t=e=>[.1*e*e,e*.8,.03*Math.sin(e*3)];mb(e,Array.from({length:6},(e,n)=>[...t(n/5),.03-.012*(n/5)**.6+(n?0:.012)]),7);let n=t(1);for(let t=0;t<17;t++){let r=e.position.length/3,i=t*2.39996,a=1-t/17,o=.36+.1*hb(t),s=-.3+1.55*a;for(let t=0;t<=5;t++){let c=t/5,l=o*c*(1-.16*c),u=n[1]+o*(s*c-(.75+.35*a)*c*c),d=.085*Math.min(1,.12+c*3.2);for(let o of[-1,1]){e.position.push(n[0]+Math.cos(i)*l-Math.sin(i)*d*o,u-.018*(1-c),n[2]+Math.sin(i)*l+Math.cos(i)*d*o);let s=.55+.55*c+.15*a;if(e.normal.push((Math.cos(i)*.45*c-Math.sin(i)*.35*o)*s,.85*s,(Math.sin(i)*.45*c+Math.cos(i)*.35*o)*s),e.uv.push(v6.frond[0]+y6[0]*(.01+.49*(o+1)),v6.frond[1]+y6[1]*(.01+.92*c)),t&&o>0){let n=r+t*2+1;e.index.push(n-3,n-2,n-1,n-1,n-2,n)}}}}return e},bb=()=>{let e=pb();return _b(e,0,.42,0,.62,.42,v6.spray),_b(e,.24,.3,.16,.5,.36,v6.spray,-.3),_b(e,-.22,.26,-.14,.54,.34,v6.spray,.3),e},xb=()=>{let e=pb();mb(e,[[0,0,0,.042],[.02,.3,.01,.03],[-.02,.62,.02,.018],[.05,.97,0,.003]],6);for(let t=0;t<8;t++){let n=.34+t*.075,r=t*2.4,i=.24*(1.15-n),a=e=>[Math.cos(r)*i*e,n+.13*e*e*(t%3?1:-.5),Math.sin(r)*i*e];mb(e,[[...a(0),.011],[...a(.55),.007],[...a(1),.0015]],3)}return e},Sb=`
  struct Lay { vec3 slope; vec2 look; };
  Lay lay(sampler2D sheet, vec3 p, vec3 w, vec3 px, vec3 py) {
    Lay l = Lay(vec3(0.), vec2(0.));
    if (w.x > .02) { vec4 t = textureGrad(sheet, p.zy, px.zy, py.zy); l.slope += w.x * vec3(0., t.yx * 2. - 1.); l.look += w.x * t.zw; }
    if (w.z > .02) { vec4 t = textureGrad(sheet, p.xy + .37, px.xy, py.xy); l.slope += w.z * vec3(t.xy * 2. - 1., 0.); l.look += w.z * t.zw; }
    if (w.y > .02) { vec4 t = textureGrad(sheet, p.xz + .71, px.xz, py.xz); vec2 s = t.xy * 2. - 1.; l.slope += w.y * vec3(s.x, 0., s.y); l.look += w.y * t.zw; }
    return l;
  }
  /** Tilts a normal by a slope measured along the bind axes. */
  vec3 tilt(vec3 n, vec3 slope) { return normalize(n - slope + n * dot(n, slope)); }`,Cb=Y?`
  vec3 mossTint(vec4 wide, vec4 mid, float lawn) {
    float t = mid.r * .6 + wide.r * .4;
    vec3 wood = mix(vec3(.046, .098, .040), vec3(.112, .172, .058), smoothstep(.30, .72, t));
    vec3 grass = mix(vec3(.215, .265, .062), vec3(.385, .345, .098), smoothstep(.30, .72, t));
    return mix(wood, grass, lawn);
  }`:`
  vec3 mossTint(vec4 wide, vec4 mid, float lawn) {
    vec3 c = mix(vec3(.118, .150, .062), vec3(.235, .238, .092), smoothstep(.30, .72, mid.r * .6 + wide.r * .4));
    return mix(c, vec3(.300, .245, .118), smoothstep(.52, .82, mid.a * .55 + wide.a * .45) * .75);
  }`,wb=e=>`vec3(${e.map(e=>e.toFixed(5)).join(`, `)})`,Tb=Y?`
  uniform sampler2D carveMap; uniform float bodyScale;
  struct Carving { float inside; vec2 at; float tile; vec3 u; vec3 v; };
  Carving carvingAt(vec3 p) { return Carving(-9., vec2(0.), 1., vec3(1., 0., 0.), vec3(0., 1., 0.)); }
  vec4 carved(Carving k, vec3 px, vec3 py) { return vec4(.5, .5, 1., 1.); }`:`
  uniform sampler2D carveMap; uniform float bodyScale;
  /** Metres in from the edge, place on the pattern, size of one repeat, and the two ways the pattern runs. */
  struct Carving { float inside; vec2 at; float tile; vec3 u; vec3 v; };
  Carving carvingAt(vec3 p) {
    float c = abs(p.x), side = p.x < 0. ? -1. : 1.;
    if (p.z > 104.) {
      const vec3 DOWN = ${wb(o1)}, OUT = ${wb(s1)};
      vec3 s = p - ${wb(a1)};
      float a = dot(s, DOWN), b = dot(s, OUT);
      float wide = 4.2 + 4.6 * (1. - smoothstep(-4., 10., a)) + 2.4 * smoothstep(24., 38., a) - 1.6 * smoothstep(38., 46., a);
      float brow = min(min(wide - c, a + 8.), min(45.5 - a, b - 5.5));
      float mid = b - 4. - (a - 26.) * .10, cheek = min(min(2.6 - abs(mid), c - 3.), min(a - 19., 41. - a));
      if (brow > cheek) return Carving(brow, vec2(c, a), 8.0, vec3(side, 0., 0.), DOWN);
      return Carving(cheek, vec2(a, mid + 1.6), 3.2, DOWN, OUT);
    }
    if (p.y > 60.) return Carving(-9., vec2(0.), 1., vec3(1., 0., 0.), vec3(0., 1., 0.));
    float foot = p.z > -16. ? 66. : -98.;
    vec2 axis = p.y > 33. ? mix(vec2(35., foot + 6.), vec2(34., foot - 1.), (p.y - 33.) / 29.) : mix(vec2(36., foot), vec2(35., foot + 6.), (p.y - 8.) / 25.);
    vec2 d = vec2(c, p.z) - axis;
    float turn = atan(d.y, d.x) / 6.2831853;
    float knee = 5.4 - abs(p.y - 45.), shin = 3.0 - abs(p.y - 19.5);
    vec3 u = normalize(vec3(-d.y * side, 0., d.x)), v = vec3(0., 1., 0.);
    if (knee > shin) return Carving(knee, vec2(turn * 13. * 8.8, p.y - 45. + 4.4), 8.8, u, v);
    return Carving(shin, vec2(turn * 23. * 4.4, p.y - 19.5 + 2.2), 4.4, u, v);
  }
  /** r, g: slope along the pattern; b: height; a: openness. The rim is left as a plain frame with one line cut in it. */
  vec4 carved(Carving k, vec3 px, vec3 py) {
    vec4 t = textureGrad(carveMap, k.at / k.tile, vec2(dot(px, k.u), dot(px, k.v)) / k.tile, vec2(dot(py, k.u), dot(py, k.v)) / k.tile);
    float line = smoothstep(.05, .13, abs(k.inside - .62)), field = smoothstep(.90, 1.0, k.inside);
    return mix(vec4(.5, .5, line, .35 + .65 * line), t, field);
  }`,Eb=`
  const mat3 TURN = mat3(.80, .36, -.48, -.60, .48, -.64, 0., .80, .60);
  vec3 p = vBind, bn = normalize(vBindNormal), px = dFdx(p), py = dFdy(p);
  float seen = length(vViewPosition);
  vec3 w = pow(abs(bn), vec3(5.)); w /= w.x + w.y + w.z;
  vec4 wide = texture(noiseMap, p / 83.), mid = texture(noiseMap, TURN * p / 23.);
  // the beds of stone are bent by the same slow folds everywhere
  vec3 q = p + vec3(0., (wide.r - .5) * 9., 0.);
  Carving carving = carvingAt(p / bodyScale);`,e8=`
  float close = smoothstep(130., 20., seen);
  Lay block = lay(stoneMap, q / 13. + .3, w, px / 13., py / 13.), cushion = lay(mossMap, p / 9., w, px / 9., py / 9.);
  Lay big = Lay(vec3(0.), vec2(.5)), chip = big, leaf = big;
  // stone and growth cover each other, so of either only as much is worked out as can show
  float rough = vGrip + (.5 - block.look.x) * .34 + (cushion.look.x - .5) * .30;
  if (close > 0.) leaf = lay(mossMap, p / 2.6 + .5, w, px / 2.6, py / 2.6);
  float hold = smoothstep(.36, .62, rough + (leaf.look.x - .5) * .16 * close);
  if (hold < .99) {
    big = lay(stoneMap, q / 47., w, px / 47., py / 47.);
    if (close > 0.) chip = lay(stoneMap, p / 3.7, w, px / 3.7, py / 3.7);
  }

  float tone = big.look.y * .40 + block.look.y * .36 + mix(.5, chip.look.y, close) * .24;
  vec3 rock = mix(vec3(.040, .043, .039), vec3(.345, .328, .275), smoothstep(.14, .92, tone));
  rock = mix(rock, rock * vec3(1.18, .98, .74), smoothstep(.45, .78, mid.r * .55 + wide.a * .45));
  // lichen keeps to the open faces of blocks
  float lichen = smoothstep(.60, .78, texture(noiseMap, p / 7.3).r + (chip.look.y - .5) * .35) * smoothstep(.35, .6, block.look.x);
  rock = mix(rock, vec3(.300, .315, .230) * (.65 + .7 * chip.look.y), lichen * .55);

  float turf = smoothstep(.40, .72, bn.y + (mid.r - .5) * .55 + (.5 - block.look.x) * .25) * (1. - smoothstep(140., 172., p.y));
  float drip = texture(noiseMap, p * vec3(.30, .035, .30) + .5).r;
  float lush = cushion.look.y * .42 + leaf.look.y * mix(.12, .34, close) + drip * .16 + mid.r * .16;
  // near the eye it lies between locks that stand on it, and has to pass for more of the same
  vec3 moss = mossTint(wide, mid, 0.) * mix(mix(.62, .10, smoothstep(10., 34., seen)), 1.45, smoothstep(.16, .86, lush));
  vec3 grass = mix(vec3(.055, .072, .030), vec3(.290, .280, .118), cushion.look.y * .5 + leaf.look.y * .3 + mid.r * .2);

  // dressed stone, broken away here and there, with dirt and moss left in the grooves
  float dressed = 0.; vec4 relief = vec4(.5, .5, 1., 1.);
  if (carving.inside > -.6) {
    float broken = texture(noiseMap, p / 27. + .2).r * .62 + block.look.y * .38;
    dressed = smoothstep(.0, .16, carving.inside + (chip.look.x - .5) * .45) * smoothstep(.36, .43, broken) * smoothstep(.30, .55, abs(dot(bn, cross(carving.u, carving.v))));
    relief = carved(carving, px, py);
    // rain has eaten into some of it
    relief = mix(relief, vec4(.5, .5, .75, .80), smoothstep(.48, .74, texture(noiseMap, p / 9.1).r * .6 + chip.look.x * .4) * .75);
    vec3 plain = mix(vec3(.066, .066, .052), vec3(.315, .296, .236), relief.a) * (.45 + .95 * chip.look.y) * (.72 + .56 * wide.r);
    rock = mix(rock, mix(plain, moss * .75, (1. - relief.b) * smoothstep(.30, .60, mid.r)), dressed);
    turf *= 1. - .92 * dressed;
  }

  vec3 body = mix(rock, grass, turf * .85);
  diffuseColor.rgb = mix(body, moss, hold * (1. - smoothstep(120., 560., seen) * .35));
  float soft = max(hold, turf * .85);
  vec3 stoneSlope = big.slope * 1.15 + block.slope * 1.05 + chip.slope * .60 * close;
  stoneSlope = mix(stoneSlope, chip.slope * .30 * close + block.slope * .18 + (relief.x * 2. - 1.) * 2.3 * carving.u + (relief.y * 2. - 1.) * 2.3 * carving.v, dressed);
  vec3 mossSlope = cushion.slope * .85 + leaf.slope * .62 * close;
  vec3 facet = tilt(bn, mix(stoneSlope, mossSlope, soft));
  float hollow = mix(mix(.42, 1., smoothstep(.05, .55, block.look.x * .6 + big.look.x * .4)), mix(mix(.62, .35, smoothstep(10., 34., seen)), 1., smoothstep(.05, .7, cushion.look.x)), soft);
  hollow = mix(hollow, .30 + .70 * relief.a, dressed * (1. - soft));
  float fuzz = soft;`,t8=`
  float close = smoothstep(130., 20., seen);
  Lay block = lay(stoneMap, p / 13. + .3, w, px / 13., py / 13.), cushion = lay(mossMap, p / 9., w, px / 9., py / 9.);
  Lay big = lay(stoneMap, p / 47., w, px / 47., py / 47.), chip = Lay(vec3(0.), vec2(.5)), leaf = chip;
  if (close > 0.) {
    leaf = lay(mossMap, p / 2.6 + .5, w, px / 2.6, py / 2.6);
    chip = lay(stoneMap, p / 3.7, w, px / 3.7, py / 3.7);
  }
  float rough = vGrip + (.5 - block.look.x) * .30 + (cushion.look.x - .5) * .30;
  float hold = smoothstep(.36, .62, rough + (leaf.look.x - .5) * .16 * close) * (1. - vBare);
  float lawn = smoothstep(.30, .70, vLawn + (mid.r - .5) * .5 + (leaf.look.y - .5) * .2);

  float tone = big.look.y * .40 + block.look.y * .30 + mix(.5, chip.look.y, close) * .30;
  float bed = texture(noiseMap, vec3(.13, (p.y + (wide.r - .5) * 6.) / 11., .31)).r;
  vec3 rock = mix(vec3(.115, .058, .034), vec3(.640, .440, .275), smoothstep(.14, .92, tone));
  rock = mix(rock, rock * vec3(1.10, .74, .56), smoothstep(.46, .62, bed) * .8);

  float drip = texture(noiseMap, p * vec3(.30, .035, .30) + .5).r;
  float lush = cushion.look.y * .42 + leaf.look.y * mix(.12, .34, close) + drip * .16 + mid.r * .16;
  vec3 moss = mossTint(wide, mid, lawn) * mix(mix(mix(.62, .10, smoothstep(10., 34., seen)), .52, lawn * .5), 1.45, smoothstep(.16, .86, lush));

  vec3 b = p / bodyScale;
  float grain = texture(noiseMap, p * vec3(.23, .034, .23)).r, fine = texture(noiseMap, p / 6.1).a;
  // growth rings on the short horns and claws, stained toward the root
  float great = step(90., b.z) * step(100., b.y), hard = max(great, step(50., b.z) * step(b.y, 98.) + step(b.y, 26.));
  // the great horn is wound like a rope, wider below
  float phase = mix(b.y * 3.1 + mid.r * 5. + fine * 1.5, b.y * 1.75 + atan(b.x, b.z - 113.) + mid.r * 2. + fine * .8, great);
  float ring = sin(phase), root = great > 0. ? smoothstep(172., 118., b.y) * .75 : b.y < 30. ? smoothstep(3., 11., b.y) : smoothstep(62., 84., b.y);
  vec3 ivory = mix(vec3(.560, .455, .300), vec3(.820, .735, .560), smoothstep(.25, .75, grain * .6 + fine * .4)) * mix(1., mix(.86, .58, great), smoothstep(-.3, -.95, ring)) * mix(vec3(1.), vec3(.50, .38, .28), root);
  // hide: dark and folded, darkest inside the ears as it was drawn
  vec3 look = vec3(${wb(hv)} * vec3(b.x < 0. ? -1. : 1., 1., 1.));
  float inner = step(97., b.y) * step(b.z, 60.) * step(-20., b.z) * smoothstep(.15, .55, dot(bn, normalize(look)));
  float vein = texture(noiseMap, p * vec3(.16, .012, .16) + .2).r;
  vec3 hide = mix(vec3(.105, .066, .046), vec3(.330, .222, .150), smoothstep(.2, .8, chip.look.y * .4 + grain * .35 + fine * .25));
  hide = mix(hide, mix(vec3(.036, .014, .013), vec3(.215, .078, .056), smoothstep(.30, .78, vein * .75 + fine * .25)), inner);
  vec3 skin = mix(hide, ivory, min(hard, 1.));

  diffuseColor.rgb = mix(mix(rock, moss, hold * (1. - smoothstep(160., 700., seen) * .20)), skin, vBare);
  float soft = hold;
  vec3 stoneSlope = big.slope * .55 + block.slope * .60 + chip.slope * .65 * close;
  vec3 skinSlope = chip.slope * mix(.45, .12, min(hard, 1.)) * close + block.slope * .12 + vec3(0., cos(phase) * mix(.10, .42, great) * min(hard, 1.), 0.);
  vec3 mossSlope = cushion.slope * .85 + leaf.slope * .62 * close;
  vec3 facet = tilt(bn, mix(mix(stoneSlope, mossSlope, soft), skinSlope, vBare));
  float hollow = mix(mix(.48, 1., smoothstep(.05, .55, block.look.x * .6 + big.look.x * .4)), mix(mix(.62, .35, smoothstep(10., 34., seen)), 1., smoothstep(.05, .7, cushion.look.x)), soft);
  hollow = mix(hollow, .85, vBare);
  float fuzz = soft;`,n8=`
  reflectedLight.indirectDiffuse *= mix(vec3(.42, .46, .52), vec3(1.), vOpen) * hollow;
  reflectedLight.directDiffuse *= mix(1., hollow, .5);
  vec3 toEye = normalize(vViewPosition);
  reflectedLight.directDiffuse += backlight(nonPerturbedNormal, toEye, .05 + .24 * fuzz);
  // wet stone catches the sky at a slant
  float slant = pow(1. - abs(dot(normalize(mix(nonPerturbedNormal, normal, .35)), toEye)), 4.);
  reflectedLight.indirectDiffuse += vec3(.085, .098, .102) * slant * (1. - soft) * vOpen * hollow;`,r8=`
  diffuseColor.rgb = vec3(1.);
  Lay big = lay(stoneMap, q / 47., w, px / 47., py / 47.), block = lay(stoneMap, q / 13. + .3, w, px / 13., py / 13.);
  float close = smoothstep(130., 20., seen);
  float hold = smoothstep(.36, .62, vGrip + (.5 - block.look.x) * .34 + (mid.r - .5) * .3);
  float dressed = 0.; vec4 relief = vec4(.5, .5, 1., 1.);
  if (carving.inside > -.6) {
    dressed = smoothstep(.0, .16, carving.inside) * smoothstep(.30, .55, abs(dot(bn, cross(carving.u, carving.v)))) * smoothstep(.36, .43, texture(noiseMap, p / 27. + .2).r * .62 + block.look.y * .38);
    relief = carved(carving, px, py);
  }
  float turf = ${Y?`0.`:`smoothstep(.40, .72, bn.y + (mid.r - .5) * .55) * (1. - smoothstep(140., 172., p.y)) * (1. - .92 * dressed)`};
  float soft = max(hold, turf * .85);
  vec3 facet = tilt(bn, (big.slope * 1.3 + block.slope * .8 * close) * mix(1., .35, soft));`,i8=`
  float lit = dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse * mix(.45, 1., vOpen), vec3(.33));
  float dark = 1. - smoothstep(.05, .80, lit);

  // strokes keep about the same size on the paper however far the rock is
  float zoom = log2(max(seen, 3.) / 5.) * .80, step0 = floor(zoom), blend = smoothstep(.25, .75, zoom - step0);
  float tile = 5.2 * exp2(step0);
  vec3 bend = p + (vec3(mid.r, wide.r, mid.a) - .5) * tile * .16;
  vec3 wv = pow(abs(bn), vec3(3.)) * vec3(1., .55, 1.); wv /= wv.x + wv.y + wv.z;
  vec4 s0 = strokes(bend / tile, wv, px / tile, py / tile), s1 = strokes(bend / tile * .5 + .21, wv, px / tile * .5, py / tile * .5);
  vec4 marks = mix(s0, s1, blend);
  float craggy = smoothstep(.42, .60, wide.a * .6 + mid.r * .4 + smoothstep(120., 170., p.y) * .4) * (1. - soft);
  float cun = mix(marks.r, marks.g, craggy);
  float need = clamp(dark * 1.05 + .10 - soft * .22, 0., 1.);
  float cut = smoothstep(1. - need - .10, 1. - need + .16, cun);

  // drawn cracks between blocks, only as many as the distance can hold
  float seam = smoothstep(.40, .16, big.look.y) * .9 + smoothstep(.36, .12, block.look.y) * close;
  float rim = pow(1. - abs(dot(nonPerturbedNormal, normalize(vViewPosition))), 5.);
  seam *= 1. - dressed;
  cut *= 1. - .7 * dressed;
  // shade is drawn, not washed: strokes gather where it is dark and the paper shows between them
  float ink = dark * dark * .20 + (1. - relief.b) * dressed * (1. - soft) * .95 + cut * (.40 + .70 * dark) * (1. - .78 * soft) + clamp(seam, 0., 1.) * .55 * (1. - soft * .8) + rim * .45;

  // malachite where it can be held, ochre on bare stone, indigo high up and in the folds
  float dots = smoothstep(.45, .72, marks.b) * soft * smoothstep(.40, .62, mid.a * .6 + dark * .5);
  float pool = marks.a * .55 + mid.r * .45;
  float green = ${Y?`mix(1., .55, vLawn) * `:``}soft * (.14 + .66 * smoothstep(.34, .78, pool)) * mix(.60, 1., dark) + dots * .30;
  float ochre = (1. - soft) * (.16 + .55 * smoothstep(.35, .8, pool)) * (1. - smoothstep(110., 190., p.y) * .7)${Y?` + soft * vLawn * .42 * pool`:``};
  float indigo = soft * dark * .20 + (1. - soft) * (.10 + .42 * smoothstep(90., 195., p.y)) * (.5 + pool) + dots * .30;
  ink += dots * .40;
  // the foot of every mass is left to the mist
  float fade = mix(.22, 1., smoothstep(0., 34., vWorldY));
  gl_FragColor = vec4(wash(PAPER, vec4(ink, green, ochre, indigo) * fade), 1.);`,a8=`
  vec4 strokes(vec3 p, vec3 w, vec3 px, vec3 py) {
    vec4 s = vec4(0.);
    if (w.x > .02) s += w.x * textureGrad(brushMap, p.zy, px.zy, py.zy);
    if (w.z > .02) s += w.z * textureGrad(brushMap, p.xy + .37, px.xy, py.xy);
    if (w.y > .02) s += w.y * textureGrad(brushMap, p.xz + .71, px.xz, py.xz);
    return s;
  }`,o8=(e,t,n,r)=>{let i=new ol;return Q&&(i.defines={...i.defines,PAINTED:``}),i.onBeforeCompile=i=>{Object.assign(i.uniforms,{noiseMap:{value:e},stoneMap:{value:t.stone},mossMap:{value:t.moss},brushMap:{value:t.brush},carveMap:{value:n},bodyScale:{value:r}}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float grip; attribute float open; ${Y?`attribute float lawn; attribute float bare; varying float vLawn; varying float vBare;`:``}
        varying vec3 vBind; varying vec3 vBindNormal; varying float vGrip; varying float vOpen; varying mat3 vTurn; varying float vWorldY;`).replace(`#include <defaultnormal_vertex>`,`#include <defaultnormal_vertex>
        vTurn = normalMatrix * mat3(skinMatrix);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vBind = position; vBindNormal = normal; vGrip = grip; vOpen = open; ${Y?`vLawn = lawn; vBare = bare;`:``}`).replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
vWorldY = transformed.y;`),i.fragmentShader=i.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,`#include <lights_lambert_pars_fragment>
        uniform sampler2D stoneMap, mossMap, brushMap;
        varying vec3 vBind; varying vec3 vBindNormal; varying float vGrip; varying float vOpen; varying mat3 vTurn; varying float vWorldY;
        ${Y?`varying float vLawn; varying float vBare;`:``}
        ${o6}${Cb}${Sb}${Tb}${a8}${d6}`).replace(`#include <color_fragment>`,Eb+(Q?r8:Y?t8:e8)).replace(`#include <normal_fragment_maps>`,`normal = normalize(vTurn * facet);`),i.fragmentShader=Q?i.fragmentShader.replace(`#include <opaque_fragment>`,i8):i.fragmentShader.replace(`#include <aomap_fragment>`,n8)},i},s8={fur:{reach:10,density:Q?5:27,size:[.26,.56],room:16e3,lawn:!0},shag:{reach:34,density:Q?.9:3.4,size:[.7,1.35],room:14e3,lawn:!0},ferns:{reach:22,density:.3,size:[.34,.72],room:1e3}},c8={density:Q?.1:.52,size:[1.4,3.2],from:30},l8={density:Q?.5:2.6,size:[2.6,5.2]},u8=[.25,.85],d8=e=>1.1+-.7400000000000001*Z(u8[0],u8[1],e),f8=`
  uniform float time; uniform vec3 focus; uniform float reach; varying vec2 vLeaf; varying vec4 vTint; varying float vHang; ${Q?`varying float vUp; varying float vWorldY;`:``}`,p8=`${o6}${Cb} float upward, luck, wall;`,m8=`
  vec3 up = rootOut, east = normalize(abs(up.y) < .9 ? vec3(up.z, 0., -up.x) : vec3(1., 0., 0.)), north = cross(up, east);
  float off = distance(rootAt, focus);
  // a negative reach means everywhere but near the player
  float size = own.z * (reach > 0. ? smoothstep(reach, reach * .70, off) : smoothstep(-reach * .72, -reach, off));
  if (reach > 0.) {
    float share = mix(1.1, 0.36, smoothstep(${u8[0]}, ${u8[1]}, off / reach));
    // pressed flat around the climber, the long ones from further off, so that nobody is lost in the moss
    size *= mix(.26, 1., smoothstep(.62, 1.5 + own.z, off)) * smoothstep(own.x - .10, own.x, share) * (1. + .35 * (1.1 - share));
  }
  float gust = sin(time * 1.7 + rootAt.x * .5 + rootAt.y * .3) + .6 * sin(time * 3.9 + own.y * 40.);
  float b = position.z, r = 6.2831 * fract(own.y + b * .382), s = position.y;
  vec3 any = east * cos(r) + north * sin(r);
  luck = fract(own.x * 7.31 + own.y + b * .618); wall = 0.; upward = s;`,h8=`${m8}
  wall = smoothstep(.12, .50, 1. - abs(up.y));
  vec3 fall = vec3(0., -1., 0.) + up * up.y;
  vec3 run = normalize(mix(any, normalize(fall + any * .001) + any * .30, wall));
  vec3 across = normalize(cross(up, run) + up * (luck - .5) * mix(.2, .7, wall));
  size *= (.75 + .5 * luck) * mix(.68, 1., wall);
  vec3 spine = up * mix(s * (1. - .20 * s), .07 + s * (.56 - .30 * s), wall) + run * mix(.10 + .26 * s * s, s * 1.18, wall);
  spine += run * gust * mix(.030, .008, wall) * s * s + any * gust * .012 * s * s;
  at = rootAt + (spine + across * position.x * mix(.44 + .10 * s, .30, wall)) * size - up * .03;
  n = normalize(up + across * position.x * .55 + vec3(0., .30, 0.) * wall + run * (s - .5) * .35);
  // moss hangs from the top of its picture, grass grows from the bottom
  vec2 cell = wall > .5 ? vec2(${v6.fur}) : luck < .62 ? vec2(${v6.grass}) : vec2(${v6.tuft});
  vLeaf = cell + vec2(.006 + ${y6[0]-.012} * (position.x * .5 + .5), .004 + ${y6[1]*b6} * (wall > .5 ? 1. - s : s));`,g8=`${m8}
  float steep = clamp(1.05 - up.y, 0., 1.4);
  vec3 lean = any, across = cross(up, lean);
  vec3 spine = up * s * (.72 - .50 * s) + lean * s * .85;
  spine.y -= steep * s * s * .55;
  spine += up * .025 * gust * s;
  at = rootAt + (spine + across * position.x * .30) * size;
  n = normalize(up + lean * .3);
  vLeaf = vec2(${v6.frond}) + vec2(.004 + ${y6[0]-.008} * (position.x * .5 + .5), .004 + ${y6[1]-.008} * s);`,_8=Q?`
  vHang = 1.3 * wall; vUp = upward; vWorldY = transformed.y; vTint = vec4(luck, texture(noiseMap, rootAt / 83.).r, wall, 0.);`:`
  vec4 wide = texture(noiseMap, rootAt / 83.), mid = texture(noiseMap, rootAt / 23.);
  // locks hanging in front of the lens give way sooner than grass standing below it
  vHang = 1.3 * wall;
  float coarse = step(reach, 0.);
  vec3 tint = mossTint(wide, mid, own.w);
  tint = mix(tint, tint * vec3(1.35, 1.10, .78), smoothstep(.55, 1., luck) * mix(.6, .22, coarse));
  // on a wall every lock lies in the shade of the one above, swells into the light and turns away at its tip
  float hang = mix(.40, 1.18, smoothstep(0., .62, upward)) - .16 * smoothstep(.66, 1., upward);
  tint *= mix(1., .72 + .56 * fract(luck * 5.3), wall);
  vTint = vec4(tint * mix(.34 + .80 * smoothstep(0., .9, upward), hang, wall), .50 * upward * glowThrough(n, normalize(fromEye)));`,v8=`${S6}
  void main() {
    vec3 l = leaf(vLeaf);
    l.z *= clearOfLens(vSeen, .5 + vHang, 1.5 + vHang);
    if (l.z < .02) discard;
    ${Q?`
    float dark = 1. - smoothstep(.10, .95, dot(vLight, vec3(.33)));
    // malachite over malachite, and now and then a stroke of wet ink; each dries toward its tip
    float wet = step(vTint.x, .15), deep = fract(vTint.x * 4.7);
    vec4 pigment = vec4(mix(.05 + .15 * deep, .70, wet) * (1.15 - .75 * l.x) + .10 * dark, mix(.42 + .34 * deep, .15, wet), .08 * vTint.y, .05 + .14 * dark);
    gl_FragColor = vec4(hazed(wash(PAPER, pigment * mix(.30, 1., smoothstep(0., 34., vWorldY)))), l.z * .92);`:`
    vec3 c = vTint.rgb * (reach > 0. ? .34 + 1.55 * l.x : .46 + 1.15 * l.x) * vLight + GLOW * vTint.a * (.4 + l.x);
    gl_FragColor = vec4(hazed(toDisplay(c)), l.z);`}
  }`,y8=class{surface;group=new ci;time={value:0};focus={value:new H(1e6,0,0)};planted=new H(1e6,0,0);beds;constructor(e,t,n,r){this.surface=e;let i=(e,i,a,o=!1)=>{let s=nb(i,e),c={time:this.time,focus:this.focus,reach:{value:a},noiseMap:{value:n},leafMap:{value:r}},l=new xs(s,rb(f8,p8,o?g8:h8,c,_8,v8));return l.bind(t,new W),l.frustumCulled=!1,l.receiveShadow=!0,l.renderOrder=a>0?-1:1,this.group.add(l),l};this.beds=Object.keys(s8).map(e=>{let t=tb(s8[e].room),n=e===`ferns`,r=i(t,n?S8(5,4):S8(2,3),s8[e].reach,n);return r.geometry.instanceCount=0,{kind:e,mesh:r,roots:t,cache:new Map}});let a=[];for(let t=0;t<e.geometry.index.count/3;t++){let e=this.sow(t,this.isBeard(t)?l8:c8);e&&a.push(e)}i(x8(a),S8(1,3),-c8.from)}update(e,t){this.time.value+=e;for(let e of this.beds)e.mesh.visible=t!==null;if(!t)this.focus.value.setScalar(1e6),this.planted.copy(this.focus.value);else if(this.surface.bindPoint(t,this.focus.value),!(this.focus.value.distanceTo(this.planted)<1.2)){this.planted.copy(this.focus.value);for(let e of this.beds)this.plant(e)}}isBeard(e){let t={tri:e,b0:1/3,b1:1/3,b2:1/3};if(this.surface.bindNormal(t,b8).y>-.35)return!1;let n=this.surface.bindPoint(t,b8).divideScalar(this.surface.scale);return n.y<72&&w2(n.x,n.y,n.z)>.6}plant({kind:e,mesh:t,roots:n,cache:r}){let{reach:i,room:a}=s8[e],o=0,s=new Map(this.surface.trianglesNear(this.planted,i+1.2).map(e=>[e,this.surface.bindPoint({tri:e,b0:1/3,b1:1/3,b2:1/3},b8).distanceToSquared(this.planted)]));for(let t of[...s.keys()].sort((e,t)=>s.get(e)-s.get(t))){let c=r.get(t);if(c===void 0&&r.set(t,c=this.sow(t,s8[e])),!c)continue;let l=d8((Math.sqrt(s.get(t))-2.7)/i)+.1,u=Math.min(Math.ceil(c.at.length/3*Math.min(1,l)),a-o);if(u<=0)break;n.at.set(c.at.subarray(0,u*3),o*3),n.out.set(c.out.subarray(0,u*3),o*3),n.own.set(c.own.subarray(0,u*4),o*4),n.bone.set(c.bone.subarray(0,u*4),o*4),n.weight.set(c.weight.subarray(0,u*4),o*4),o+=u}r.size>2e4&&r.clear();let c=t.geometry;c.instanceCount=o;for(let[e,t]of[[`rootAt`,3],[`rootOut`,3],[`own`,4],[`skinIndex`,4],[`skinWeight`,4]]){let n=c.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,o*t),n.needsUpdate=!0}}sow(e,{density:t,size:n,lawn:r}){let i=this.surface,a=(e+1)*7919,o=()=>(((a=Math.imul(a^a>>>15,739982445)+0x9e3779b9)^a>>>13)>>>0)/4294967296,s=Math.floor(i.bindArea(e)*t+o()),c=[],l=[];for(let n=0;n<s;n++){let n=o(),a=o();n+a>1&&([n,a]=[1-n,1-a]);let s={tri:e,b0:1-n-a,b1:n,b2:a},u=i.bindNormal(s,b8).y,d=r&&!Y?Z(.66,.82,u)*(1-Z(125,160,i.bindPoint(s,b8).y))*.7:0,f=Math.max(i.grip(s),d);f<.42+.22*o()||t===s8.ferns.density&&u<.6||(c.push(s),l.push(f))}if(!c.length)return null;let u=tb(c.length),d=new H;return c.forEach((e,t)=>{i.bindPoint(e,d).toArray(u.at,t*3),i.bindNormal(e,d).toArray(u.out,t*3);let r=Y&&n===c8.size?1-.55*Z(118,150,u.at[t*3+1]/i.scale):1;u.own.set([(t+o())/c.length,o(),r*(n[0]+(n[1]-n[0])*o()**1.4)*(.55+.45*l[t]),Y?i.lawn(e):l[t]],t*4),i.skinAt(e,u.bone,u.weight,t*4)}),u}},b8=new H,x8=e=>{let t=tb(e.reduce((e,t)=>e+t.at.length/3,0)),n=0;for(let r of e)t.at.set(r.at,n*3),t.out.set(r.out,n*3),t.own.set(r.own,n*4),t.bone.set(r.bone,n*4),t.weight.set(r.weight,n*4),n+=r.at.length/3;return t},S8=(e,t)=>{let n=[],r=[],i=[];for(let a=0;a<e;a++){let e=n.length/3;for(let o=0;o<=t;o++)for(let s of[-1,1])if(n.push(s,o/t,a),r.push(0,0),o&&s>0){let t=e+o*2+1;i.push(t-3,t-2,t-1,t-1,t-2,t)}}return{position:n,uv:r,index:i}},C8=new H(...T2.head),w8=new H(0,-1e6,0),T8=class{motion;group=new ci;skinMesh;bones=Array.from({length:t4},()=>new Ss);eyes;time=0;grove;undergrowth;camp;constructor(e,t,n,r,i,a){this.motion=e;let o=new Es(this.bones,this.bones.map(()=>new W)),s=e.scale;this.skinMesh=new xs(t.geometry,o8(r,i,i3(),s)),this.skinMesh.bind(o,new W),this.skinMesh.frustumCulled=!1,this.skinMesh.castShadow=this.skinMesh.receiveShadow=!0,this.grove=new fb(t,n,o,r,a),this.undergrowth=new y8(t,o,r,a),this.group.add(this.skinMesh,this.grove.group,this.undergrowth.group),this.eyes=[1,-1].map(e=>{let t=new p6(e,s,r,i.stone);return this.group.add(t.mesh),{eye:t,offset:new H(m2.at[0]*e,m2.at[1],m2.at[2]).sub(C8).multiplyScalar(s)}}),l2&&(this.camp=new l3(e,t),this.group.add(this.camp.group)),this.sync()}sync(e=0,t=null,n=w8){let r=this.motion.skin;this.bones.forEach((e,t)=>{let n=t*12;e.matrixWorld.set(r[n],r[n+1],r[n+2],r[n+3],r[n+4],r[n+5],r[n+6],r[n+7],r[n+8],r[n+9],r[n+10],r[n+11],0,0,0,1)}),this.grove.update(e),this.undergrowth.update(e,t),this.time+=e,this.camp?.update(e,n);let i=this.motion.world[n4(`head`)];for(let{eye:e,offset:t}of this.eyes)e.update(this.time),e.mesh.matrix.copy(i).multiply(new W().makeTranslation(t.x,t.y,t.z))}},E8=new URL(`beast-Cqc0_rvq.bin`,import.meta.url).href,ex=new URL(`horned-C8yuEx67.bin`,import.meta.url).href,tx=1.2,nx=(e,t)=>1-Math.exp(-e*t),rx=class{player;motion;surface;camera=new hu(52,1,.12,6e3);yaw=0;pitch=-.12;zoom=1;lag=.22;sinceLook=10;rumble=0;still=0;time=0;focus=new H;rideOrigin=new H;boom=8;aside=0;distance=8;nudge=new H;clear=null;untilSearch=0;constructor(e,t,n){this.player=e,this.motion=t,this.surface=n}look(e,t){this.yaw-=e,this.pitch=Math.min(1.35,Math.max(-1.35,this.pitch-t)),this.sinceLook=0}snap(){this.focus.copy(this.target()),this.rideOrigin.setFromMatrixPosition(this.motion.bodyFrame(this.motion.phase))}update(e){this.sinceLook+=e;let t=this.player,n=new H().setFromMatrixPosition(this.motion.bodyFrame(this.motion.phase));t.mode===`beast`&&this.focus.add(n).sub(this.rideOrigin),this.rideOrigin.copy(n);let r=this.target();if(this.focus.distanceTo(r)>60&&this.focus.copy(r),this.focus.lerp(r,nx(1/(t.mode===`air`?.06:this.lag),e)),t.anchor){let e=this.focus.clone().sub(r);t.climbing&&e.clampLength(0,1.6),e.addScaledVector(t.normal,Math.max(0,-.2-e.dot(t.normal))),this.focus.copy(r).add(e)}let i=t.climbing&&Math.abs(t.normal.y)<.9?Math.atan2(-t.normal.x,-t.normal.z):null,a=this.clear??i;if(this.sinceLook>2.5&&a!==null){let n=Math.atan2(Math.sin(a-this.yaw),Math.cos(a-this.yaw));this.yaw+=n*nx(this.clear===null?1.2:2.5,e),t.climbing&&(this.pitch+=(.12-this.pitch)*nx(.8,e))}this.time+=e,this.still=t.mode===`beast`&&!t.climbing&&!t.bracing&&t.slide.length()<.3?this.still+e:0;let o=this.still>1.2,s=(t.climbing?6.5:t.riding?12:t.gliding?10:o?13:t.mode===`beast`?8.5:6.5)*this.zoom;this.distance+=(s-this.distance)*nx(o?.8:2.5,e);let c=this.backward(this.yaw),l=this.room(this.yaw);this.untilSearch-=e,this.untilSearch<0&&(this.untilSearch=.3,this.clear=Math.min(l,i===null?l:this.room(i))<.45*this.distance?this.roomiest():null),this.boom=Math.min(l,this.boom+(l-this.boom)*nx(4,e)),this.aside+=((t.mode===`ground`?1.5:t.mode===`air`?.6:0)-this.aside)*nx(1.6,e),this.camera.position.copy(this.focus).addScaledVector(c,this.boom);let u=this.aside*Math.min(1,this.camera.aspect);this.camera.position.x-=Math.cos(this.yaw)*u,this.camera.position.z+=Math.sin(this.yaw)*u;let d=t.anchor&&this.surface.nearest(this.camera.position,tx);this.nudge.lerp(d?d.normal.multiplyScalar(tx-d.distance):new H,nx(5,e)),this.camera.position.add(this.nudge);let{x:f,z:p}=this.camera.position;this.camera.position.y=Math.max(.35+(t.land?.groundAt(f,p)??0),this.camera.position.y),this.rumble>0&&(this.camera.position.x+=Math.sin(this.time*61)*.025*this.rumble,this.camera.position.y+=Math.sin(this.time*73+1)*.025*this.rumble),this.camera.lookAt(this.camera.position.clone().sub(c))}backward(e){return new H(-Math.sin(e)*Math.cos(this.pitch),-Math.sin(this.pitch),-Math.cos(e)*Math.cos(this.pitch))}room(e){let{anchor:t}=this.player;return t?Math.max(1,this.surface.raycastNear(t,this.focus,this.backward(e),this.distance+.5)-.5):this.distance}roomiest(){let e=this.yaw,t=0;for(let n=0;n<12;n++){let r=Math.ceil(n/2)*(n%2?1:-1)*(Math.PI/6),i=this.room(this.yaw+r)*(1-.12*Math.abs(r));i>t&&([e,t]=[this.yaw+r,i])}return e}target(){let e=this.player;return e.climbing?e.position.clone().addScaledVector(e.normal,.5).add(new H(0,.2,0)):e.position.clone().add(new H(0,1.45,0))}},ix=58,ax=.14,ox=14,sx=.0062,cx=.0048,lx=document.documentElement,ux=()=>lx.classList.contains(`touch`);lx.classList.toggle(`touch`,matchMedia(`(pointer: coarse)`).matches),addEventListener(`pointerdown`,e=>lx.classList.toggle(`touch`,e.pointerType!==`mouse`),!0),addEventListener(`keydown`,()=>lx.classList.remove(`touch`),!0);var dx=class{rig;x=0;y=0;fingers=new Map;root=document.createElement(`div`);stick;knob;buttons;jumped=!1;constructor(e,t){this.rig=t,this.root.className=`pads`,this.root.innerHTML=`<div class="stick"><i></i></div>
      <div class="pad jump" role="button" aria-label="跳躍，空中按住滑翔">跳躍<small>按住滑翔</small></div>
      <div class="pad brace" role="button" aria-label="抓緊">抓緊<small>按住</small></div>`,document.body.append(this.root);let n=e=>this.root.querySelector(e);this.stick=n(`.stick`),this.knob=n(`.stick i`),this.buttons={brace:n(`.brace`),jump:n(`.jump`)},e.addEventListener(`pointerdown`,e=>{e.pointerType!==`mouse`&&(e.clientX<innerWidth*.45&&!this.held(`move`)?(this.add(e,`move`),this.stick.style.cssText=`left:${e.clientX-ix}px;top:${e.clientY-ix}px;bottom:auto`):this.held(`look`)||this.add(e,`look`))});for(let e of[`brace`,`jump`])this.buttons[e].addEventListener(`pointerdown`,t=>{t.preventDefault(),this.add(t,e),e===`jump`&&(this.jumped=!0)});addEventListener(`pointermove`,e=>this.move(e)),addEventListener(`pointerup`,e=>this.lift(e.pointerId)),addEventListener(`pointercancel`,e=>this.lift(e.pointerId)),addEventListener(`blur`,()=>[...this.fingers.keys()].forEach(e=>this.lift(e))),this.root.addEventListener(`contextmenu`,e=>e.preventDefault())}held(e){for(let t of this.fingers.values())if(t.does===e)return!0;return!1}takeJump(){let e=this.jumped;return this.jumped=!1,e}add(e,t){this.fingers.set(e.pointerId,{does:t,x:e.clientX,y:e.clientY,looking:t===`look`}),this.show()}move(e){let t=this.fingers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.does===`move`){let e=Math.hypot(n,r),t=Math.min(1,e/ix),i=Math.min(1,Math.max(0,(t-ax)/.48))/(e||1);this.x=n*i,this.y=-r*i,this.knob.style.transform=`translate(${n/(e||1)*t*ix}px, ${r/(e||1)*t*ix}px)`}else!t.looking&&Math.hypot(n,r)<ox||(t.looking&&this.rig.look(n*sx,r*cx),t.looking=!0,t.x=e.clientX,t.y=e.clientY)}lift(e){let t=this.fingers.get(e);t&&(this.fingers.delete(e),t.does===`move`&&(this.x=this.y=0,this.stick.style.cssText=this.knob.style.transform=``),this.show())}show(){this.stick.classList.toggle(`on`,this.held(`move`));for(let e of[`brace`,`jump`])this.buttons[e].classList.toggle(`on`,this.held(e))}},fx=.16,px=class{rig;keys=new Set;rightButton=!1;jumpQueued=!1;padJumpHeld=!1;touch;onRestart=()=>{};constructor(e,t){this.rig=t,this.touch=new dx(e,t),addEventListener(`keydown`,e=>{e.target.tagName!==`INPUT`&&(e.code===`Space`&&(e.preventDefault(),e.repeat||(this.jumpQueued=!0)),e.code===`KeyR`&&!e.repeat&&this.onRestart(),this.keys.add(e.code))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.rightButton=!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,t=>{t.pointerType===`mouse`&&(t.button===2?this.rightButton=!0:e.setPointerCapture(t.pointerId))}),addEventListener(`pointerup`,e=>{e.button===2&&(this.rightButton=!1)}),e.addEventListener(`dblclick`,()=>void(ux()||e.requestPointerLock())),e.addEventListener(`pointermove`,n=>{n.pointerType===`mouse`&&(document.pointerLockElement===e||n.buttons&1)&&t.look(n.movementX*.0032,n.movementY*.0028)}),e.addEventListener(`wheel`,e=>{e.preventDefault(),t.zoom=Math.min(120,Math.max(.35,t.zoom*Math.exp(e.deltaY*.0015)))},{passive:!1})}read(e){let t=(...e)=>+!!e.some(e=>this.keys.has(e)),n={x:t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),y:t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`),yaw:this.rig.yaw,brace:t(`ShiftLeft`,`ShiftRight`)>0||this.rightButton,jump:this.jumpQueued,glide:t(`Space`)>0};this.jumpQueued=!1,this.touch.held(`move`)&&(n.x=this.touch.x,n.y=this.touch.y),n.brace||=this.touch.held(`brace`),n.glide||=this.touch.held(`jump`),n.jump=this.touch.takeJump()||n.jump;let r=navigator.getGamepads?.().find(e=>e?.connected);if(r){let t=e=>Math.abs(r.axes[e]??0)>fx?r.axes[e]:0;(t(0)||t(1))&&(n.x=t(0),n.y=-t(1)),(t(2)||t(3))&&this.rig.look(t(2)*2.6*e,t(3)*1.9*e),n.brace||=r.buttons[7]?.pressed??!1;let i=r.buttons[0]?.pressed??!1;n.jump||=i&&!this.padJumpHeld,n.glide||=i,this.padJumpHeld=i}return n}},mx=240,hx=110,gx=class{sim;group=new ci;marks;seal;columns;guide;guideLight={value:1};entries;time={value:0};constructor(e,t){this.sim=e,this.marks=e.caves.list.map(()=>new _x(this.time,t,1)),this.seal=new _x(this.time,t,1.25);let n=t=>e.surface.anchorAtBind(new H(t[0],t[1],t[2]).multiplyScalar(e.motion.scale));this.entries=[e4,...p2.trails.map(e=>e.points[0])].map(n),this.guide=new us(new Sc(2,2),bx({uniforms:{light:this.guideLight},vertexShader:`varying vec2 at; void main(){ at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:a5})),this.guide.material.depthTest=!1,this.guide.renderOrder=5;let r=wx();this.columns=[...e.caves.list.map(e=>e.gust),e.caves.rescue].map(e=>{let t=new us(r,bx({uniforms:{from:{value:e.from},bend:{value:e.bend},to:{value:e.to},rate:{value:0},span:{value:0},time:this.time},vertexShader:r5,fragmentShader:i5}));return t.frustumCulled=!1,{gust:e,mesh:t}}),this.group.add(this.guide,this.seal.group,...this.marks.map(e=>e.group),...this.columns.map(e=>e.mesh))}update(e,t){this.time.value+=e,this.pointTheWay(t);let{caves:n,surface:r}=this.sim;n.list.forEach((e,t)=>{this.marks[t].lay(r.point(e.anchor),r.normal(e.anchor),e.awake?1:e.waking)}),this.seal.lay(this.sim.summit(),vx,this.sim.finished?1:this.sim.seal);for(let{gust:e,mesh:t}of this.columns){t.visible=e.open;let n=e.from.distanceTo(e.bend)+e.bend.distanceTo(e.to),{rate:r,span:i}=t.material.uniforms;r.value=e.speed/n,i.value=7/n}}pointTheWay(e){let{player:t,surface:n,caves:r}=this.sim,i=t.mode===`ground`&&!r.highest?this.entries[0]:t.mode===`beast`?this.entries.find((e,r)=>r>0&&n.point(e).y>t.position.y+(t.climbing?0:2)):void 0;if(this.guide.visible=!!i&&!r.near(t.position),!i)return;n.point(i,this.guide.position).y+=1.6+.2*Math.sin(this.time.value*2.5),this.guide.scale.setScalar(.04*Math.max(6,this.guide.position.distanceTo(e.position))),this.guide.quaternion.copy(e.quaternion);let a=this.guide.position.clone().project(e),o=t.position.clone().project(e),s=Math.min(1,Math.max(0,(Math.hypot((a.x-o.x)*1.6,a.y-o.y)-.06)/.12));this.guideLight.value=(.75+.25*Math.sin(this.time.value*2.5))*s}},_x=class{group=new ci;wake={value:0};constructor(e,t,n){let r={time:e,wake:this.wake,noiseMap:{value:t}},i=new us(new Sc(10,10),bx({uniforms:r,vertexShader:`varying vec2 at; void main(){ at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:e5}));i.position.z=.42;let a=new us(Cx(hx),bx({uniforms:r,vertexShader:t5,fragmentShader:n5}));a.frustumCulled=!1,this.group.add(i,a),this.group.scale.setScalar(n)}lay(e,t,n){this.group.position.copy(e),this.group.quaternion.setFromUnitVectors(yx,t),this.wake.value=n}},vx=new H(0,1,0),yx=new H(0,0,1),bx=e=>new il({...e,transparent:!0,depthWrite:!1,side:2,blending:Q?1:2}),xx=(e,t)=>Math.abs(Math.sin(e*12.9898+t*78.233)*43758.5453%1),Sx=(e,t,n,r)=>{let i=new yu;return i.setAttribute(`position`,new K(new Float32Array(e),3)),i.setIndex(t),i.setAttribute(`seed`,new ec(new Float32Array(Array.from({length:n},(e,t)=>r(t)).flat()),4)),i.instanceCount=n,i},Cx=e=>Sx([-1,-1,0,1,-1,0,-1,1,0,1,1,0],[0,1,2,2,1,3],e,e=>[xx(e,1),xx(e,2),xx(e,3),xx(e,4)]),wx=()=>{let e=[],t=[];for(let n=0;n<=12;n++)e.push(-1,n/12,0,1,n/12,0),n&&t.push(n*2-2,n*2-1,n*2,n*2,n*2-1,n*2+1);return Sx(e,t,mx,e=>[e*.618034%1,e*2.39996,1+5*(e*.754877%1),xx(e,4)])},Tx=Q?`vec3(.70, .36, .13)`:`vec3(1., .74, .36)`,Ex=Q?`vec3(.20, .33, .38)`:`vec3(.70, .98, .90)`,e5=`
  uniform float time, wake; varying vec2 at; ${o6}
  void main() {
    float r = length(at), a = atan(at.y, at.x), drift = texture(noiseMap, vec3(at * .09, time * .03)).r;
    float spin = a * 3. - log(r + .15) * 6.5 + time * (.9 + 1.6 * wake) + drift * 5.;
    float thread = pow(.5 + .5 * sin(spin), 26.) + .55 * pow(.5 + .5 * sin(spin * 2. + 1.7), 40.);
    float ring = smoothstep(1.1, 2.3, r) * smoothstep(4.4, 2.9, r);
    float a0 = (thread * ${Q?`.95`:`.62`} + .05) * ring * (.72 + .28 * sin(time * 2.2));
    gl_FragColor = vec4(mix(${Tx}, ${Ex}, wake), a0);
  }`,t5=`
  attribute vec4 seed; uniform float time, wake; varying vec2 at; varying float strong;
  void main() {
    float life = fract(seed.z + time * (.05 + .06 * seed.w) * (1. + 4. * wake)), a = seed.x * 6.2832 + time * (.35 + .5 * seed.y) * (1. + 1.8 * wake) + life * 2.;
    float r = 1.5 + 1.7 * seed.y + .22 * sin(time * 1.3 + seed.w * 20.);
    vec3 p = vec3(cos(a) * r, sin(a) * r, .20 + life * mix(1.5, 5., wake));
    vec4 v = modelViewMatrix * vec4(p, 1.);
    // a seed never shrinks below a pixel or two
    v.xy += position.xy * max(.030 + .035 * seed.w, -v.z * .0016);
    at = position.xy; strong = sin(3.1416 * life) * (.45 + .55 * seed.w);
    gl_Position = projectionMatrix * v;
  }`,n5=`
  uniform float wake; varying vec2 at; varying float strong;
  void main() { float r = dot(at, at); gl_FragColor = vec4(mix(${Tx}, ${Ex}, wake), exp(-r * 4.) * (1. - smoothstep(.7, 1., r)) * strong); }`,r5=`
  attribute vec4 seed; uniform vec3 from, bend, to; uniform float time, rate, span; varying vec2 at; varying float strong;
  vec3 path(float t) {
    float u = 1. - t, a = seed.y + t * 5., r = seed.z * (1. - .3 * t);
    return from * u * u + bend * 2. * u * t + to * t * t + vec3(cos(a) * r, 0., sin(a) * r);
  }
  void main() {
    float t = fract(seed.x + time * rate), s = t + position.y * span * (.5 + seed.w);
    vec3 p = path(s), way = normalize(path(s + .004) - p), eye = cameraPosition - p;
    p += normalize(cross(way, eye)) * position.x * max(.028, length(eye) * .0010);
    at = position.xy; strong = sin(3.1416 * t) * smoothstep(1.5, 5., length(eye));
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  }`,i5=`
  varying vec2 at; varying float strong;
  void main() { gl_FragColor = vec4(${Ex}, (1. - at.x * at.x) * sin(3.1416 * at.y) * strong * ${Q?`.75`:`.42`}); }`,a5=`
  uniform float light; varying vec2 at;
  void main() {
    float r = length(at), edge = 1. - smoothstep(.75, 1., r);
    float rays = exp(-abs(at.x) * 34.) * exp(-abs(at.y) * 4.2) + exp(-abs(at.y) * 34.) * exp(-abs(at.x) * 6.);
    ${Q?`float a = clamp(1. - smoothstep(.16, .20, max(abs(at.x) * 1.5, abs(at.y))) + rays * .5, 0., 1.); gl_FragColor = vec4(.76, .24, .15, a * light * edge);`:`gl_FragColor = vec4(mix(vec3(1., .70, .28), vec3(1., .96, .84), exp(-r * r * 60.)), clamp(exp(-r * r * 90.) + rays * .85 + exp(-r * 6.) * .30, 0., 1.) * light * edge);`}
  }`,o5=1.25,s5=65535,c5=2**-24,l5=Symbol(`SKIP_GENERATION`),u5={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[l5]:!1};function d5(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function f5(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function p5(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function m5(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function h5(e,t){return t[e+15]===s5}function g5(e,t){return t[e+6]}function _5(e,t){return t[e+14]}function v5(e){return e+8}function y5(e,t){return e+t[e+6]*8}function b5(e,t){return t[e+7]}function x5(e){return e}function S5(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var C5=8,w5=8,T5=new Int32Array(C5),E5=new Float32Array(48),e7=new Float32Array(48),t7=new Float32Array(6),n7=new Float32Array(6),r7=new Int32Array(w5),i7=new Float32Array(48);function a7(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function o7(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}var s7=2**32,c7=new Float32Array(6),l7=new Float32Array(6),u7=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},d7=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},f7,p7,m7=[],h7=new u7(()=>new aa);function g7(e,t,n,r,i,a){f7=h7.getPrimitive(),p7=h7.getPrimitive(),m7.push(f7,p7),d7.setBuffer(e._roots[t]);let o=_7(0,e.geometry,n,r,i,a);d7.clearBuffer(),h7.releasePrimitive(f7),h7.releasePrimitive(p7),m7.pop(),m7.pop();let s=m7.length;return s>0&&(p7=m7[s-1],f7=m7[s-2]),o}function _7(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=d7,u=e*2;if(h5(u,c)){let t=g5(e,l),n=_5(u,c);return d5(x5(e),s,f7),r(t,n,!1,o,a+e/8,f7)}{let u=v5(e),d=y5(e,l),f=u,p=d,m,h,g,_;if(i&&(g=f7,_=p7,d5(x5(f),s,g),d5(x5(p),s,_),m=i(g),(h=i(_))<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=f7,d5(x5(f),s,g));let v=h5(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&_7(f,t,n,r,i,a,o+1);if(b)return!0;_=p7,d5(x5(p),s,_);let x=h5(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&_7(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=d7,r=e*2;for(;!h5(r,t);)e=v5(e),r=e*2;return g5(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=d7,r=e*2;for(;!h5(r,t);)e=y5(e,n),r=e*2;return g5(e,n)+_5(r,t)}}}var v7=new d7.constructor,y7=new d7.constructor,b7=new u7(()=>new aa),x7=new aa,S7=new aa,C7=new aa,w7=new aa,T7=!1;function E7(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=y7,f=v7):(d=v7,f=y7);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=h5(y,h),S=h5(b,v),C=!1;if(S&&x)C=u?i(g5(t,_),_5(t*2,v),g5(e,m),_5(e*2,h),c,o+t/8,s,a+e/8):i(g5(e,m),_5(e*2,h),g5(t,_),_5(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=b7.getPrimitive();d5(x5(t),g,l),l.applyMatrix4(n);let d=v5(e),f=y5(e,m);d5(x5(d),p,x7),d5(x5(f),p,S7);let h=l.intersectsBox(x7),_=l.intersectsBox(S7);C=h&&E7(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&E7(t,f,r,n,i,o,a,c,s+1,l,!u),b7.releasePrimitive(l)}else{let d=v5(t),f=y5(t,_);d5(x5(d),g,C7),d5(x5(f),g,w7);let h=l.intersectsBox(C7),v=l.intersectsBox(w7);if(h&&v)C=E7(e,d,n,r,i,a,o,s,c+1,l,u)||E7(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=E7(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=b7.getPrimitive();t.copy(C7).applyMatrix4(n);let l=v5(e),f=y5(e,m);d5(x5(l),p,x7),d5(x5(f),p,S7);let h=t.intersectsBox(x7),g=t.intersectsBox(S7);C=h&&E7(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&E7(d,f,r,n,i,o,a,c,s+1,t,!u),b7.releasePrimitive(t)}}else if(v){if(x)C=E7(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=b7.getPrimitive();t.copy(w7).applyMatrix4(n);let l=v5(e),d=y5(e,m);d5(x5(l),p,x7),d5(x5(d),p,S7);let h=t.intersectsBox(x7),g=t.intersectsBox(S7);C=h&&E7(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&E7(f,d,r,n,i,o,a,c,s+1,t,!u),b7.releasePrimitive(t)}}}return C}var e9=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!h5(r,n);)e=v5(e),r=e*2;return g5(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!h5(r,n);)e=y5(e,t),r=e*2;return g5(e,t)+_5(r,n)};let i=(e,r,a)=>{let o=h5(r*2,n);if(!e(a,o,r)&&!o){let n=v5(r),o=y5(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=b5(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},t9=new aa,n9=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=`0.10.1`);var r9=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...u5,...e},function(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>function(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return S5(t,n,r,c7,l7),S(n,r,0),h.slice(0,y*32);function x(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=s5,function(e){d&&d((e-a.offset)/a.count)}(t+n)}function S(e,n,r){let i=y++,a=i*8;g.set(c7,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){x(a,e,n);return}let f=function(e,t,n,r,i,a){let o=-1,s=0;if(a===0)(o=f5(t))!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)(o=f5(e))!==-1&&(s=function(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}(n,r,i,o));else if(a===2){let a=m5(e),c=o5*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/C5;if(i<w5){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[r7[a-1]+2*e]>i;)r7[a]=r7[a-1],a--;r7[a]=r}for(let e=0;e<3;e++)t7[e]=1/0,t7[e+3]=-1/0,n7[e]=1/0,n7[e+3]=-1/0;for(let e=i-1;e>=0;e--)p5(r7[e],n,n7),i7.set(n7,e*6);for(let t=0;t<i-1;t++){p5(r7[t],n,t7);let r=n[r7[t+1]+2*e];if(n[r7[t]+2*e]===r)continue;let l=t+1,u=i-l,d=m5(t7)/a,f=o7(i7,l*6)/a,p=1+o5*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<C5;e++){T5[e]=0;for(let t=0;t<3;t++)E5[e*6+t]=1/0,E5[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=C5&&(i=7),T5[i]++,a7(t,n,E5,i*6)}for(let e=0;e<6;e++)e7[42+e]=E5[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)e7[t+e]=Math.min(E5[t+e],e7[n+e]),e7[t+e+3]=Math.max(E5[t+e+3],e7[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=T5[n];if(d!==0)for(let e=0;e<3;e++)t===0?(t7[e]=E5[u+e],t7[e+3]=E5[u+e+3]):(t7[e]=Math.min(t7[e],E5[u+e]),t7[e+3]=Math.max(t7[e+3],E5[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=m5(t7)/a);let m=i-t;m!==0&&(p=o7(e7,u+6)/a);let h=1+o5*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}(c7,l7,t,e,n,u),h=f.axis===-1?-1:function(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){x(a,e,n);return}f.axis=Math.max(0,f5(c7)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;S5(t,e,v,c7,l7),S(e,v,r+1);let C=y-i;if(C>s7)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=C;let w=n-v;S5(t,h,w,c7,l7),S(h,w,r+1)}}(e,o,n.offset,n.count,t,a))}(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,n9,0);let[e,t,r,u,d,f]=n9;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,n9,0);let[e,t,a,o,s,c]=n9,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*c5,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*c5,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*c5}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;(t=new Uint32Array(new e(4*t.length))).set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;h5(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){e9.setBVH(this,t),e9.traverse(e),e9.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(h5(n,i)){let e=g5(t,r),o=_5(n,i);this.writePrimitiveRangeBounds(e,o,n9,0),a.set(n9,t)}else{let e=v5(t),n=y5(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{d5(0,new Float32Array(t),t9),e.union(t9)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=g7(this,e,n,r,t,c))break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return function(e,t,n,r){if(T7)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);T7=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new W().copy(n).invert();for(let e=0,t=i.length;e<t;e++){v7.setBuffer(i[e]),c=0;let t=b7.getPrimitive();d5(x5(0),v7.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(y7.setBuffer(a[e]),o=E7(0,0,n,l,r,s,c,0,0,t),y7.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(b7.releasePrimitive(t),v7.clearBuffer(),s+=i[e].byteLength/32,o)break}return T7=!1,o}(this,e,t,r)}};function i9(e){return e.index?e.index.count:e.attributes.position.count}function a9(e){return i9(e)/3}function o9(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function s9(e,t,n){let r=function(e,t,n){let r=i9(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}(e,t,n),i=function(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=i9(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}var c9=class extends r9{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&typeof SharedArrayBuffer>`u`)throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,(t={...u5,...t})[l5]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=function(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}(s9(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else{let n=t;if(!n.index){let t=n.attributes.position.count,r=o9(t,e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);n.setIndex(new K(r,1));for(let e=0;e<t;e++)r[e]=e}}super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new aa))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:s9(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},l9=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};l9.prototype.setFromBox=(function(){let e=new H;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var u9=(function(){let e=new H,t=new H,n=new H;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),d9=(function(){let e=new V,t=new H,n=new H;return function(r,i,a,o){u9(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e,l;e=s<0?r.start:r.end,l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d)}}})(),f9=(function(){let e=new H,t=new H,n=new _o,r=new pd;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),p9=[`x`,`y`,`z`],m9=1e-15,h9=m9*m9;function g9(e){return Math.abs(e)<m9}var _9=class extends ia{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new H),this.satBounds=[,,,,].fill().map(()=>new l9),this.points=[this.a,this.b,this.c],this.plane=new _o,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new pd,this.needsUpdate=!0}intersectsSphere(e){return f9(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<m9?h<m9||g<m9?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<m9?g<m9?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<m9&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};_9.prototype.closestPointToSegment=(function(){let e=new H,t=new H,n=new pd;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),d9(n,r,e,t),(l=e.distanceToSquared(t))<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),(l=o.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),(l=s.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),_9.prototype.intersectsTriangle=(function(){let e=new _9,t=new l9,n=new l9,r=new H,i=new H,a=new H,o=new H,s=new pd,c=new pd,l=new H,u=new V,d=new V;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return g9(o)?g9(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):g9(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return g9(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<h9&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}return function(t,n=null,o=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let p=function(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(g9(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:g9(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<h9&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}(this,t,n,o);if(p!==void 0)return p;let v=this.plane,y=t.plane,b=y.distanceToPoint(this.a),x=y.distanceToPoint(this.b),S=y.distanceToPoint(this.c);g9(b)&&(b=0),g9(x)&&(x=0),g9(S)&&(S=0);let C=b*x,w=b*S;if(C>0&&w>0)return!1;let T=v.distanceToPoint(t.a),E=v.distanceToPoint(t.b),D=v.distanceToPoint(t.c);g9(T)&&(T=0),g9(E)&&(E=0),g9(D)&&(D=0);let ee=T*E,O=T*D;if(ee>0&&O>0)return!1;i.copy(v.normal),a.copy(y.normal);let k=i.cross(a),A=0,te=Math.abs(k.x),j=Math.abs(k.y);j>te&&(te=j,A=1),Math.abs(k.z)>te&&(A=2);let M=p9[A],ne=this.a[M],re=this.b[M],ie=this.c[M],N=t.a[M],ae=t.b[M],oe=t.c[M];if(m(this,ne,re,ie,C,w,b,x,S,u,s)||m(t,N,ae,oe,ee,O,T,E,D,d,c))return f(this,t,n,o);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),_9.prototype.distanceToPoint=(function(){let e=new H;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),_9.prototype.distanceToTriangle=(function(){let e=new H,t=new H,n=[`a`,`b`,`c`],r=new pd,i=new pd;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),(r=c.distanceToSquared(e))<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),(r=u.distanceToSquared(e))<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),d9(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var v9=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new H,this.max=new H,this.matrix=new W,this.invMatrix=new W,this.points=Array(8).fill().map(()=>new H),this.satAxes=[,,,].fill().map(()=>new H),this.satBounds=[,,,].fill().map(()=>new l9),this.alignedSatBounds=[,,,].fill().map(()=>new l9),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};v9.prototype.update=function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[+i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1},v9.prototype.intersectsBox=(function(){let e=new l9;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),v9.prototype.intersectsTriangle=(function(){let e=new _9,t=[,,,],n=new l9,r=new l9,i=new H;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),v9.prototype.closestPointToPoint=function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t},v9.prototype.distanceToPoint=(function(){let e=new H;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),v9.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new pd),n=Array(12).fill().map(()=>new pd),r=new H,i=new H;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){d9(a,n[e],r,i);let t=r.distanceToSquared(i);if(t<p&&(p=t,s&&s.copy(r),c&&c.copy(i),t<l))return Math.sqrt(t)}}return Math.sqrt(p)}})();var y9=new class extends u7{constructor(){super(()=>new _9)}},b9=new H,x9=new H;function S9(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(b9.copy(t).clamp(e.min,e.max),b9.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,b9);let r=t.distanceToSquared(b9);return r<s&&(x9.copy(b9),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(x9):n.point=x9.clone(),n.distance=l,n.faceIndex=c,n}var C9=!0,w9=new H,T9=new H,E9=new H,eS=new V,tS=new V,nS=new V,rS=new H,iS=new H,aS=new H,oS=new H;function sS(e,t,n,r,i,a,o,s,c,l,u){w9.fromBufferAttribute(t,a),T9.fromBufferAttribute(t,o),E9.fromBufferAttribute(t,s);let d=function(e,t,n,r,i,a,o,s){if((a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i))===null)return null;let c=e.origin.distanceTo(i);return c<o||c>s?null:{distance:c,point:i.clone()}}(e,w9,T9,E9,oS,c,l,u);if(d){if(r){eS.fromBufferAttribute(r,a),tS.fromBufferAttribute(r,o),nS.fromBufferAttribute(r,s),d.uv=new V;let e=ia.getInterpolation(oS,w9,T9,E9,eS,tS,nS,d.uv);C9||(d.uv=e)}if(i){eS.fromBufferAttribute(i,a),tS.fromBufferAttribute(i,o),nS.fromBufferAttribute(i,s),d.uv1=new V;let e=ia.getInterpolation(oS,w9,T9,E9,eS,tS,nS,d.uv1);C9||(d.uv1=e)}if(n){rS.fromBufferAttribute(n,a),iS.fromBufferAttribute(n,o),aS.fromBufferAttribute(n,s),d.normal=new H;let t=ia.getInterpolation(oS,w9,T9,E9,rS,iS,aS,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),C9||(d.normal=t)}let t={a,b:o,c:s,normal:new H,materialIndex:0};if(ia.getNormal(w9,T9,E9,t.normal),d.face=t,d.faceIndex=a,C9){let e=new H;ia.getBarycoord(oS,w9,T9,E9,e),d.barycoord=e}}return d}function cS(e){return e&&e.isMaterial?e.side:e}function lS(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=cS(t[v]),s=sS(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=cS(t),s=sS(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function uS(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function dS(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,uS(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function fS(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(h5(l,s)){let t=g5(e,o),n=_5(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=v5(e),i=y5(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function pS(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function mS(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),uS(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function hS(e,t,n,r,i,a,o){d7.setBuffer(e._roots[t]),pS(0,d7.float32Array,r,a,o)&&gS(0,e,n,r,i,a,o),d7.clearBuffer()}function gS(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=d7,u=e*2;if(h5(u,c)){let s=g5(e,l),d=_5(u,c),{geometry:f,_indirectBuffer:p}=t;for(let e=s,t=s+d;e<t;e++)lS(f,n,r,e,i,a,o)}else{let c=v5(e);pS(c,s,r,a,o)&&gS(c,t,n,r,i,a,o);let u=y5(e,l);pS(u,s,r,a,o)&&gS(u,t,n,r,i,a,o)}}var _S=[`x`,`y`,`z`];function vS(e,t,n,r,i,a){d7.setBuffer(e._roots[t]);let o=null;return pS(0,d7.float32Array,r,i,a)&&(o=yS(0,e,n,r,i,a)),d7.clearBuffer(),o}function yS(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=d7,l=e*2;if(h5(l,s))return function(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;(r=lS(s,t,n,e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}(t,n,r,g5(e,c),_5(l,s),i,a);{let s=b5(e,c),l=_S[s],u=r.direction[l]>=0,d,f;u?(d=v5(e),f=y5(e,c)):(d=y5(e,c),f=v5(e));let p=pS(d,o,r,i,a)?yS(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=pS(f,o,r,i,a)?yS(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var bS=new aa,xS=new _9,SS=new _9,CS=new W,wS=new v9,TS=new v9;function ES(e,t,n,r){d7.setBuffer(e._roots[t]);let i=eC(0,e,n,r);return d7.clearBuffer(),i}function eC(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=d7,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),wS.set(n.boundingBox.min,n.boundingBox.max,r),i=wS),h5(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=g5(e,s),m=_5(c,o);if(CS.copy(r).invert(),n.boundsTree)return d5(x5(e),a,TS),TS.matrix.copy(CS),TS.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>TS.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(uS(SS,t,l,u),SS.needsUpdate=!0,e.intersectsTriangle(SS))return!0;return!1}});{let e=a9(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){uS(xS,t,l,u),xS.a.applyMatrix4(CS),xS.b.applyMatrix4(CS),xS.c.applyMatrix4(CS),xS.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(uS(SS,t,d,f),SS.needsUpdate=!0,xS.intersectsTriangle(SS))return!0}}}else{let o=v5(e),c=y5(e,s);return d5(x5(o),a,bS),!!(i.intersectsBox(bS)&&eC(o,t,n,r,i)||(d5(x5(c),a,bS),i.intersectsBox(bS)&&eC(c,t,n,r,i)))}}var tC=new W,nC=new v9,rC=new v9,iC=new H,aC=new H,oC=new H,sC=new H;function cC(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),nC.set(t.boundingBox.min,t.boundingBox.max,n),nC.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=y9.getPrimitive(),p=y9.getPrimitive(),m=iC,h=aC,g=null,_=null;i&&(g=oC,_=sC);let v=1/0,y=null,b=null;return tC.copy(n).invert(),rC.matrix.copy(tC),e.shapecast({boundsTraverseOrder:e=>nC.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(rC.min.copy(e.min),rC.max.copy(e.max),rC.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>rC.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){uS(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){uS(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=a9(t);for(let t=0,o=i;t<o;t++){uS(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){uS(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),y9.releasePrimitive(f),y9.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(tC),h.applyMatrix4(tC),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function lC(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(h5(u,s)){let t=g5(n,o),a=_5(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=v5(n),r=y5(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function uC(e,t,n,r,i,a,o){d7.setBuffer(e._roots[t]),pS(0,d7.float32Array,r,a,o)&&dC(0,e,n,r,i,a,o),d7.clearBuffer()}function dC(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=d7,u=e*2;if(h5(u,c)){let s=g5(e,l),d=_5(u,c),{geometry:f,_indirectBuffer:p}=t;for(let e=s,t=s+d;e<t;e++)lS(f,n,r,p?p[e]:e,i,a,o)}else{let c=v5(e);pS(c,s,r,a,o)&&dC(c,t,n,r,i,a,o);let u=y5(e,l);pS(u,s,r,a,o)&&dC(u,t,n,r,i,a,o)}}var fC=[`x`,`y`,`z`];function pC(e,t,n,r,i,a){d7.setBuffer(e._roots[t]);let o=null;return pS(0,d7.float32Array,r,i,a)&&(o=mC(0,e,n,r,i,a)),d7.clearBuffer(),o}function mC(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=d7,l=e*2;if(h5(l,s))return function(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;(r=lS(s,t,n,c?c[e]:e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}(t,n,r,g5(e,c),_5(l,s),i,a);{let s=b5(e,c),l=fC[s],u=r.direction[l]>=0,d,f;u?(d=v5(e),f=y5(e,c)):(d=y5(e,c),f=v5(e));let p=pS(d,o,r,i,a)?mC(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=pS(f,o,r,i,a)?mC(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var hC=new aa,gC=new _9,_C=new _9,vC=new W,yC=new v9,bC=new v9;function xC(e,t,n,r){d7.setBuffer(e._roots[t]);let i=SC(0,e,n,r);return d7.clearBuffer(),i}function SC(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=d7,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),yC.set(n.boundingBox.min,n.boundingBox.max,r),i=yC),h5(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=g5(e,s),m=_5(c,o);if(vC.copy(r).invert(),n.boundsTree)return d5(x5(e),a,bC),bC.matrix.copy(vC),bC.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>bC.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(uS(_C,3*t.resolveTriangleIndex(n),l,u),_C.needsUpdate=!0,e.intersectsTriangle(_C))return!0;return!1}});{let e=a9(n);for(let n=p,r=m+p;n<r;n++){uS(gC,3*t.resolveTriangleIndex(n),l,u),gC.a.applyMatrix4(vC),gC.b.applyMatrix4(vC),gC.c.applyMatrix4(vC),gC.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(uS(_C,t,d,f),_C.needsUpdate=!0,gC.intersectsTriangle(_C))return!0}}}else{let o=v5(e),c=y5(e,s);return d5(x5(o),a,hC),!!(i.intersectsBox(hC)&&SC(o,t,n,r,i)||(d5(x5(c),a,hC),i.intersectsBox(hC)&&SC(c,t,n,r,i)))}}var CC=new W,wC=new v9,TC=new v9,EC=new H,ew=new H,tw=new H,nw=new H;function rw(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),wC.set(t.boundingBox.min,t.boundingBox.max,n),wC.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=y9.getPrimitive(),p=y9.getPrimitive(),m=EC,h=ew,g=null,_=null;i&&(g=tw,_=nw);let v=1/0,y=null,b=null;return CC.copy(n).invert(),TC.matrix.copy(CC),e.shapecast({boundsTraverseOrder:e=>wC.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(TC.min.copy(e.min),TC.max.copy(e.max),TC.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>TC.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);uS(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);uS(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=a9(t);for(let t=0,s=o;t<s;t++){uS(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);uS(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),y9.releasePrimitive(f),y9.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(CC),h.applyMatrix4(CC),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function iw(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var aw=new v9,ow=new e,sw=new H,cw=new W,lw=new H,uw=[`getX`,`getY`,`getZ`],dw=class e extends c9{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),function(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;h5(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}(a));let s=new e(n,{...r,[l5]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new K(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[uw[e]](c),i=a[uw[e]](l),o=a[uw[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*c5}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;cw.copy(e.matrixWorld).invert(),ow.copy(t.ray).applyMatrix4(cw),lw.setFromMatrixScale(e.matrixWorld),sw.copy(ow.direction).multiply(lw);let i=sw.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(ow,r,a,o);(i=iw(i,e,t))&&n.push(i)}else{let i=this.raycast(ow,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=iw(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?lC:fS)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?uC:hS;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?pC:vS;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?xC:ES;for(let a=0,o=r.length;a<o&&!(n=i(this,a,e,t));a++);return n}shapecast(e){let t=y9.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?mS:dS});return y9.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=y9.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=y9.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);uS(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(uS(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return aw.set(e.min,e.max,t),aw.needsUpdate=!0,this.shapecast({intersectsBounds:e=>aw.intersectsBox(e),intersectsTriangle:e=>aw.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?rw:cC)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return S9(this,e,t,n,r)}},fw=e=>({...e}),pw=class{skin;geometry;scale;triCount;neighbours;pos;nor;index;skinIndex;skinWeight;hold;bvh;boneBounds;constructor(e,t){this.skin=t;let n=n1();this.scale=e/200,this.pos=n.position.map(e=>e*this.scale),this.skinIndex=n.skinIndex,this.skinWeight=n.skinWeight,this.hold=n.grip;let r=new po;r.setAttribute(`position`,new K(this.pos,3)),r.setIndex(new K(n.index.slice(),1)),r.setAttribute(`skinIndex`,new K(this.skinIndex,4)),r.setAttribute(`skinWeight`,new K(this.skinWeight,4)),r.setAttribute(`grip`,new K(this.hold,1)),r.setAttribute(`open`,new K(n.open,1)),Y&&(r.setAttribute(`lawn`,new K(n.lawn,1,!0)),r.setAttribute(`bare`,new K(n.bare,1,!0))),r.computeVertexNormals(),this.nor=r.attributes.normal.array,this.bvh=new dw(r),this.index=r.index.array,this.triCount=this.index.length/3,this.geometry=r,this.neighbours=cT(this.index,this.pos.length/3),this.boneBounds=this.computeBoneBounds()}lawn(e){let{lawn:t}=this.geometry.attributes;return e.b0*t.getX(this.vertex(e.tri,0))+e.b1*t.getX(this.vertex(e.tri,1))+e.b2*t.getX(this.vertex(e.tri,2))}point(e,t=new H){return this.corners(e.tri),t.set(e.b0*mw.x+e.b1*hw.x+e.b2*gw.x,e.b0*mw.y+e.b1*hw.y+e.b2*gw.y,e.b0*mw.z+e.b1*hw.z+e.b2*gw.z)}normal(e,t=new H){t.set(0,0,0);let n=[e.b0,e.b1,e.b2];for(let r=0;r<3;r++){let i=this.index[e.tri*3+r],a=this.nor[i*3],o=this.nor[i*3+1],s=this.nor[i*3+2];for(let e=0;e<4;e++){let c=this.skinWeight[i*4+e]*n[r],l=this.skinIndex[i*4+e]*12;t.x+=c*(this.skin[l]*a+this.skin[l+1]*o+this.skin[l+2]*s),t.y+=c*(this.skin[l+4]*a+this.skin[l+5]*o+this.skin[l+6]*s),t.z+=c*(this.skin[l+8]*a+this.skin[l+9]*o+this.skin[l+10]*s)}}return t.normalize()}grip(e){let t=e.tri*3;return e.b0*this.hold[this.index[t]]+e.b1*this.hold[this.index[t+1]]+e.b2*this.hold[this.index[t+2]]}bindPoint(e,t=new H){let n=[e.b0,e.b1,e.b2];t.set(0,0,0);for(let r=0;r<3;r++){let i=this.index[e.tri*3+r]*3;t.x+=n[r]*this.pos[i],t.y+=n[r]*this.pos[i+1],t.z+=n[r]*this.pos[i+2]}return t}bindNormal(e,t=new H){let n=[e.b0,e.b1,e.b2];t.set(0,0,0);for(let r=0;r<3;r++){let i=this.index[e.tri*3+r]*3;t.x+=n[r]*this.nor[i],t.y+=n[r]*this.nor[i+1],t.z+=n[r]*this.nor[i+2]}return t.normalize()}bindArea(e){let t=(t,n)=>n.fromArray(this.pos,this.index[e*3+t]*3);return Ew.subVectors(t(1,hw),t(0,mw)).cross(eT.subVectors(t(2,gw),mw)).length()/2}trianglesNear(e,t){let n=new io(e,t),r=[];return this.bvh.shapecast({intersectsBounds:e=>n.intersectsBox(e),intersectsTriangle:(n,i)=>(n.closestPointToPoint(e,tT).distanceToSquared(e)<t*t&&r.push(i),!1)}),r}skinAt(e,t,n,r){let i=[e.b0,e.b1,e.b2],a=new Float32Array(t4);for(let t=0;t<3;t++){let n=this.index[e.tri*3+t]*4;for(let e=0;e<4;e++)a[this.skinIndex[n+e]]+=this.skinWeight[n+e]*i[t]}let o=0;for(let e=0;e<4;e++){let i=0;for(let e=1;e<t4;e++)a[e]>a[i]&&(i=e);t[r+e]=i,n[r+e]=a[i],o+=a[i],a[i]=-1}for(let e=0;e<4;e++)n[r+e]=Math.max(0,n[r+e])/o}anchorAtBind(e){let t=this.bvh.closestPointToPoint(e,iT);return this.anchorFromBind(t.faceIndex,t.point)}walk(e,t){let n=bw.copy(t),r=n.length(),i=r;if(r<1e-9)return 0;this.corners(e.tri),aT(_w),n.addScaledVector(_w,-n.dot(_w));let a=n.length();if(a<1e-6*i)return 0;n.multiplyScalar(1/a);for(let t=0;t<48&&r>1e-7;t++){let[t,i,a]=oT(n),o=r,s=-1;if(t<-1e-12&&e.b0/-t<o&&(o=e.b0/-t,s=0),i<-1e-12&&e.b1/-i<o&&(o=e.b1/-i,s=1),a<-1e-12&&e.b2/-a<o&&(o=e.b2/-a,s=2),o=Math.max(0,o),e.b0+=t*o,e.b1+=i*o,e.b2+=a*o,r-=o,s<0)break;let c=this.neighbours[e.tri*3+s];if(c<0)break;this.crossEdge(e,s,c,n)}return sT(e),i-r}crossEdge(e,t,n,r){let i=[e.b0,e.b1,e.b2],a=(t+1)%3,o=(t+2)%3,s=this.index[e.tri*3+a],c=this.index[e.tri*3+o],l=[mw,hw,gw];vw.copy(l[o]).sub(l[a]).normalize();let u=r.dot(vw),d=Math.sqrt(Math.max(0,1-u*u)),f=Math.max(0,i[a]),p=Math.max(0,i[o]),m=f+p||1,h=[0,0,0];for(let e=0;e<3;e++){let t=this.index[n*3+e];t===s?h[e]=f/m:t===c&&(h[e]=p/m)}e.tri=n,e.b0=h[0],e.b1=h[1],e.b2=h[2],this.corners(n),aT(_w),yw.crossVectors(_w,vw),r.copy(vw).multiplyScalar(u).addScaledVector(yw,-d).normalize()}nearest(e,t){let n=null,r=t;for(let i=0;i<t4;i++){let a=this.boneBounds[i];if(a.r<0||(this.toBind(i,e,xw),Math.hypot(xw.x-a.x,xw.y-a.y,xw.z-a.z)>a.r+t*1.5))continue;let o=null,s=1/0;for(let n=0;n<4;n++){let n=this.bvh.closestPointToPoint(xw,iT,0,t*2+4);if(!n)break;let r=this.anchorFromBind(n.faceIndex,n.point),i=this.point(r,Sw).distanceTo(e);if(i>=s-1e-4)break;s=i,o=r,this.blendedToBind(r,e,xw)}!o||s>r+2||(s=this.closeIn(o,e))<r&&(r=s,n=o)}if(!n)return null;let i=this.point(n),a=this.normal(n),o=Sw.copy(e).sub(i).dot(this.outward(n,Cw))>=0;return{anchor:n,point:i,normal:a,distance:o?r:-r}}closeIn(e,t){let n=[e.tri],r=new Set(n),i=1/0;for(;n.length&&r.size<90;){let a=n.pop();this.corners(a),Tw.set(mw,hw,gw).closestPointToPoint(t,ww);let o=ww.distanceTo(t);if(o<i&&(i=o,Object.assign(e,this.anchorAmongCorners(a,ww))),!(o>i+.6))for(let e=0;e<3;e++){let t=this.neighbours[a*3+e];t<0||r.has(t)||(r.add(t),n.push(t))}}return i}outward(e,t){let n=[e.b0,e.b1,e.b2].map(e=>e<.001),r=n.filter(Boolean).length;if(r<2){this.corners(e.tri),aT(t);let i=r?this.neighbours[e.tri*3+n.indexOf(!0)]:-1;return i>=0&&(this.corners(i),t.add(aT(_w))),t}t.set(0,0,0);let i=e.tri,a=n.indexOf(!1),o=this.vertex(i,a);for(let n=0;n<32;n++){this.corners(i);let n=[mw,hw,gw];if(vw.subVectors(n[(a+1)%3],n[a]),yw.subVectors(n[(a+2)%3],n[a]),t.addScaledVector(aT(_w),vw.angleTo(yw)),(i=this.neighbours[i*3+(a+1)%3])<0||i===e.tri)break;a=[0,1,2].findIndex(e=>this.vertex(i,e)===o)}return t}raycastNear(e,t,n,r){this.blend(e,nT);let i=nT.invert();rT.origin.copy(t).applyMatrix4(i),rT.direction.copy(n).transformDirection(i);let a=this.bvh.raycastFirst(rT,2,0,r);return a?a.distance:r}boneWeights(e){let t=e*4;return{index:[...this.skinIndex.subarray(t,t+4)],weight:[...this.skinWeight.subarray(t,t+4)]}}vertexPoint(e,t=new H){return this.skinVertex(e,t),t}vertex(e,t){return this.index[e*3+t]}corners(e){this.skinVertex(this.index[e*3],mw),this.skinVertex(this.index[e*3+1],hw),this.skinVertex(this.index[e*3+2],gw)}skinVertex(e,t){let n=this.pos[e*3],r=this.pos[e*3+1],i=this.pos[e*3+2],a=0,o=0,s=0;for(let t=0;t<4;t++){let c=this.skinWeight[e*4+t];if(c===0)continue;let l=this.skinIndex[e*4+t]*12;a+=c*(this.skin[l]*n+this.skin[l+1]*r+this.skin[l+2]*i+this.skin[l+3]),o+=c*(this.skin[l+4]*n+this.skin[l+5]*r+this.skin[l+6]*i+this.skin[l+7]),s+=c*(this.skin[l+8]*n+this.skin[l+9]*r+this.skin[l+10]*i+this.skin[l+11])}t.set(a,o,s)}toBind(e,t,n){let r=this.skin,i=e*12,a=t.x-r[i+3],o=t.y-r[i+7],s=t.z-r[i+11];n.set(r[i]*a+r[i+4]*o+r[i+8]*s,r[i+1]*a+r[i+5]*o+r[i+9]*s,r[i+2]*a+r[i+6]*o+r[i+10]*s)}blend(e,t){let n=Array(12).fill(0),r=[e.b0,e.b1,e.b2];for(let t=0;t<3;t++){let i=this.index[e.tri*3+t];for(let e=0;e<4;e++){let a=this.skinWeight[i*4+e]*r[t],o=this.skinIndex[i*4+e]*12;for(let e=0;e<12;e++)n[e]+=a*this.skin[o+e]}}return t.set(n[0],n[1],n[2],n[3],n[4],n[5],n[6],n[7],n[8],n[9],n[10],n[11],0,0,0,1)}blendedToBind(e,t,n){n.copy(t).applyMatrix4(this.blend(e,nT).invert())}anchorFromBind(e,t){let n=(t,n)=>n.fromArray(this.pos,this.index[e*3+t]*3);return n(0,mw),n(1,hw),n(2,gw),this.anchorAmongCorners(e,t)}anchorAmongCorners(e,t){let n=Ew.subVectors(hw,mw),r=eT.subVectors(gw,mw),i=tT.subVectors(t,mw),a=n.dot(n),o=n.dot(r),s=r.dot(r),c=i.dot(n),l=i.dot(r),u=a*s-o*o||1,d=(s*c-o*l)/u,f=(a*l-o*c)/u;return sT({tri:e,b0:1-d-f,b1:d,b2:f})}computeBoneBounds(){return Array.from({length:t4},(e,t)=>{let n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let e=0;e<this.pos.length/3;e++)if(this.skinIndex[e*4]===t)for(let t=0;t<3;t++)n[t]=Math.min(n[t],this.pos[e*3+t]),r[t]=Math.max(r[t],this.pos[e*3+t]);return n[0]===1/0?{x:0,y:0,z:0,r:-1}:{x:(n[0]+r[0])/2,y:(n[1]+r[1])/2,z:(n[2]+r[2])/2,r:Math.hypot(r[0]-n[0],r[1]-n[1],r[2]-n[2])/2}})}},mw=new H,hw=new H,gw=new H,_w=new H,vw=new H,yw=new H,bw=new H,xw=new H,Sw=new H,Cw=new H,ww=new H,Tw=new ia,Ew=new H,eT=new H,tT=new H,nT=new W,rT=new e,iT={point:new H,distance:0,faceIndex:0},aT=e=>e.crossVectors(Ew.subVectors(hw,mw),eT.subVectors(gw,mw)).normalize(),oT=e=>{let t=Ew.subVectors(hw,mw),n=eT.subVectors(gw,mw),r=t.dot(t),i=t.dot(n),a=n.dot(n),o=e.dot(t),s=e.dot(n),c=r*a-i*i||1e-12,l=(a*o-i*s)/c,u=(r*s-i*o)/c;return[-l-u,l,u]},sT=e=>{e.b0=Math.max(0,e.b0),e.b1=Math.max(0,e.b1),e.b2=Math.max(0,e.b2);let t=e.b0+e.b1+e.b2||1;return e.b0/=t,e.b1/=t,e.b2/=t,e},cT=(e,t)=>{let n=new Map;for(let r=0;r<e.length/3;r++)for(let i=0;i<3;i++){let a=e[r*3+(i+1)%3],o=e[r*3+(i+2)%3],s=a*t+o;if(n.has(s))throw Error(`beast mesh is not edge-manifold`);n.set(s,r)}let r=new Int32Array(e.length).fill(-1);for(let i=0;i<e.length/3;i++)for(let a=0;a<3;a++){let o=e[i*3+(a+1)%3],s=e[i*3+(a+2)%3];r[i*3+a]=n.get(s*t+o)??-1}return r},lT=.29,uT=.28,dT=.43,fT=.43,pT=.42,mT=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],hT=[.8,-.6,0],gT=[.0995,-.995,0],_T=[0,.85,0],vT=[0,1.27,0],yT=[.19,vT[1]+.08,0],bT=[.1,_T[1]-.04,0],xT={pelvis:_T,chest:vT,head:[0,vT[1]+.3,-.03],shoulder:yT,elbow:mT(yT,hT,lT),wrist:mT(yT,hT,.5700000000000001),hip:bT,knee:mT(bT,gT,dT),ankle:mT(bT,gT,.86)},ST=[[`position`,Float32Array],[`index`,Uint32Array],[`skinIndex`,Uint8Array],[`skinWeight`,Uint8Array],[`tint`,Uint8Array],[`open`,Uint8Array]],CT=.125,wT=.215,TT=e=>.062+e/8*.062,ET=class{now=Array.from({length:63},()=>new H);velocity=this.now.map(()=>new H);open=0;previous=this.now.map(()=>new H);reset(e,t,n,r){this.now.forEach((i,a)=>{let o=Math.floor(a/7),s=a%7-3;i.copy(e).addScaledVector(t,.17-o*CT).addScaledVector(n,s*TT(o)).addScaledVector(r,-.17),this.velocity[a].set(0,0,0)})}step(e,t){let n=new H,r=new H().subVectors(t.pelvis,t.chest),i=r.lengthSq()||1;this.open+=(t.spread-this.open)*(1-Math.exp(-8*e));let a=e=>TT(e)*(1+1.5*this.open),o=new H;this.now.forEach((r,i)=>{this.previous[i].copy(r);let s=this.velocity[i];if(s.y-=9.8*e,s.addScaledVector(n.subVectors(t.wind,s),1-Math.exp(-2.6*e)),r.addScaledVector(s,e),this.open<.02)return;let c=Math.floor(i/7),l=i%7-3;o.copy(t.chest).addScaledVector(t.up,.42-.035*l*l).addScaledVector(t.right,l*a(c)).addScaledVector(t.back,.1+c*CT),r.lerp(o,.35*this.open)});for(let e=0;e<6;e++){for(let e=0;e<7;e++){let n=(e-3)*a(0);this.now[e].copy(t.chest).addScaledVector(t.up,.17-Math.abs(n)*.2).addScaledVector(t.right,n).addScaledVector(t.back,.12)}for(let e=0;e<9;e++)for(let t=0;t<7;t++){let n=e*7+t;t+1<7&&this.hold(n,n+1,a(e)),e+1<9&&this.hold(n,n+7,CT),e+2<9&&this.hold(n,n+14,CT*2,.15)}for(let e=7;e<this.now.length;e++){let a=this.now[e],o=n.subVectors(a,t.chest).dot(t.back);o<.16&&a.addScaledVector(t.back,.16-o);let s=Math.min(1.6,Math.max(0,n.subVectors(a,t.chest).dot(r)/i));n.copy(t.chest).addScaledVector(r,s).sub(a).negate();let c=n.length();c<wT&&a.addScaledVector(c>1e-4?n.divideScalar(c):t.back,wT-c);let l=n.subVectors(a,t.floor.point).dot(t.floor.normal);l<.05&&a.addScaledVector(t.floor.normal,.05-l)}}this.now.forEach((t,n)=>{this.velocity[n].subVectors(t,this.previous[n]).divideScalar(e).clampLength(0,60)})}hold(e,t,n,r=1){let i=this.now[e],a=this.now[t],o=a.x-i.x,s=a.y-i.y,c=a.z-i.z,l=Math.hypot(o,s,c)||1e-6,u=e<7?0:1,d=t<7?0:1;if(u+d===0)return;let f=(l-n)/l/(u+d)*r;i.x+=o*f*u,i.y+=s*f*u,i.z+=c*f*u,a.x-=o*f*d,a.y-=s*f*d,a.z-=c*f*d}},eE=1.2,tE=14,nE=1,rE=.72,iE=.6,aE={hang:-2,climb:-6,brace:-6,glide:-15,rest:25,plains:40},oE=10,sE=25,cE=.6,lE=160,uE=.5,dE=9,fE=new H(0,1,0),pE=(e,t)=>1-Math.exp(-e*t),mE=class{motion;surface;mode=`ground`;position=new H;velocity=new H;anchor=null;climbing=!1;bracing=!1;normal=new H(0,1,0);facing=new H(0,0,1);slide=new H;surfaceAcceleration=new H;surfaceVelocity=new H;speedScale=1;rules=!0;stamina=100;exhausted=!1;gliding=!1;riding=!1;loose=0;falls=0;shaking=!1;wind=null;forest=null;land=null;before=new H;fresh=!0;regrab=0;scramble=0;constructor(e,t){this.motion=e,this.surface=t}place(e){this.release(),this.mode=`air`,this.position.copy(e),this.velocity.set(0,0,0),this.surfaceAcceleration.set(0,0,0),this.regrab=0,this.stamina=100,this.exhausted=!1,this.loose=0}beforeBeast(){this.anchor&&this.surface.point(this.anchor,this.before)}step(e,t){this.regrab-=e,this.bracing=t.brace&&this.mode===`beast`,this.mode!==`air`&&(this.gliding=this.riding=!1),this.mode===`beast`?this.stepBeast(e,t):this.mode===`air`?this.stepAir(e,t):this.stepGround(e,t),this.rules&&this.tire(e)}tire(e){let t=0;if(t=this.mode===`ground`?aE.plains:this.mode===`air`?this.gliding&&!this.riding?aE.glide:0:this.climbing?this.bracing?aE.brace/Math.sqrt(this.motion.scale):(aE.hang+(aE.climb-aE.hang)*Math.min(1,this.slide.length()/eE))/this.motion.scale:this.shaking?0:aE.rest,this.stamina=Math.min(100,Math.max(0,this.stamina+t*e)),this.stamina<=0?this.exhausted=!0:this.stamina>=sE&&(this.exhausted=!1),this.mode!==`beast`){this.loose=0;return}let n=this.surfaceAcceleration.length()/r4,r=this.position.y>lE*this.motion.scale,i=this.climbing?this.shaking&&n>.12||n>.75:r&&this.shaking&&n>.85;this.loose=Math.max(0,this.loose+(i&&!this.bracing?e/cE:-2*e)),(this.loose>=1||this.climbing&&this.exhausted)&&this.fall()}fall(){let e=this.normal.clone();this.velocity.copy(this.surfaceVelocity).addScaledVector(e,3.5).addScaledVector(fE,this.climbing?.5:3),this.climbing&&(this.position.addScaledVector(e,.4).y-=nE),this.release(),this.loose=0,this.mode=`air`,this.regrab=.9,this.falls++}cannotHold(e,t){return this.rules&&t<iE&&(this.exhausted||this.surface.grip(e)<uE)}travel(e,t){let n=fw(e),r=this.cannotHold(n,this.surface.normal(n).y);if(this.surface.walk(e,t),this.climbing||this.forest?.pushOut(e),!r&&this.cannotHold(e,this.surface.normal(e).y)){for(let r of[fE,new H().crossVectors(fE,this.normal).normalize()]){let i=r.clone().addScaledVector(this.normal,-r.dot(this.normal));if(!(i.lengthSq()<.01)&&(i.normalize(),Object.assign(e,n),this.surface.walk(e,i.multiplyScalar(t.dot(i))),!this.cannotHold(e,this.surface.normal(e).y)))return}Object.assign(e,n),this.slide.set(0,0,0)}}totalVelocity(e=new H){return this.mode===`beast`?e.copy(this.surfaceVelocity).add(this.slide):e.copy(this.velocity)}wish(e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=new H(t*e.y-n*e.x,0,n*e.y+t*e.x);return r.lengthSq()>1?r.normalize():r}stepGround(e,t){let n=this.wish(t),r=n.clone().multiplyScalar(6*this.speedScale);if(this.velocity.lerp(r.setY(0),pE(12,e)),this.position.addScaledVector(this.velocity,e),this.land?.keepClear(this.position),this.position.y=this.floor(),this.turn(this.velocity,e),this.normal.lerp(fE,pE(12,e)).normalize(),this.surfaceAcceleration.multiplyScalar(1-pE(6,e)),t.jump){this.velocity.y=5.6,this.mode=`air`,this.regrab=0;return}let i=this.surface.nearest(this.chest(),2.5);i&&(i.normal.y<-.45?i.distance<.3&&this.escapeSole():(i.distance<.3||i.distance<.6&&n.dot(i.normal)<-.25)&&(this.cannotHold(i.anchor,i.normal.y)?this.bounce(i):this.grab(i),this.position.y=Math.max(this.floor(),this.position.y)))}stepAir(e,t){let n=t.glide?this.wind?.(this.chest())??null:null;if(this.riding=!!n,this.gliding=this.riding||!!t.glide&&this.velocity.y<1&&this.rules&&this.stamina>0&&!this.exhausted,n)this.velocity.lerp(n.addScaledVector(this.wish(t),2.5),pE(3.5,e));else if(this.gliding){this.velocity.y+=(-2.6-this.velocity.y)*pE(4,e);let n=this.wish(t).multiplyScalar(dE);this.velocity.x+=(n.x-this.velocity.x)*pE(1.6,e),this.velocity.z+=(n.z-this.velocity.z)*pE(1.6,e)}else this.velocity.y=Math.max(-50,this.velocity.y-tE*e),this.velocity.addScaledVector(this.wish(t),5*e);this.position.addScaledVector(this.velocity,e),this.turn(this.velocity,e),this.normal.lerp(fE,pE(4,e)).normalize(),this.surfaceAcceleration.multiplyScalar(1-pE(6,e));let r=this.surface.nearest(this.chest(),4);if(r&&(r.distance<.6&&this.regrab<=0||r.distance<0)){let e=r.normal.y<iE;if(this.position.y<1&&r.normal.y<-.45?this.escapeSole():this.cannotHold(r.anchor,r.normal.y)||this.riding&&e?this.bounce(r):this.grab(r),this.mode!==`air`)return}let i=this.floor();this.position.y<=i&&(this.position.y=i,this.velocity.y=0,this.mode=`ground`)}stepBeast(e,t){let n=this.anchor,r=this.surface;r.point(n,this.position);let i=this.position.clone().sub(this.before).divideScalar(e);if(this.fresh)this.fresh=!1,this.surfaceAcceleration.set(0,0,0);else{let t=i.clone().sub(this.surfaceVelocity).divideScalar(e);this.surfaceAcceleration.lerp(t,pE(12,e))}this.surfaceVelocity.copy(i);let a=r.normal(n);if(this.normal.lerp(a,pE(14,e)).normalize(),this.climbing&&a.y>rE?this.climbing=!1:!this.climbing&&a.y<iE&&(this.climbing=!0,this.slide.y>.05&&(this.scramble=nE)),t.jump)return this.leap(t);let{up:o,right:s}=this.tangent(t),c=o.clone().multiplyScalar(t.y).addScaledVector(s,t.x);c.lengthSq()>1&&c.normalize();let l=this.rules&&this.shaking&&!this.climbing?.4:1,u=(this.climbing?eE:4)*this.speedScale*l;if(this.slide.lerp(c.multiplyScalar(this.bracing?0:u),pE(10,e)),this.slide.addScaledVector(a,-this.slide.dot(a)),this.climbing&&this.scramble>0){let t=Math.min(this.scramble,3.5*e);this.scramble-=t,r.walk(n,o.clone().multiplyScalar(t))}this.travel(n,this.slide.clone().multiplyScalar(e)),this.climbing&&this.scramble<=0&&this.slide.y<-.1&&this.stepDownOntoLedge(o),r.point(n,this.position),this.climbing?this.facing.copy(this.normal).negate():this.turn(this.slide,e),this.touchGround(e,o)}tangent(e){let t=this.normal,n=new H(Math.sin(e.yaw),0,Math.cos(e.yaw)),r=new H(-n.z,0,n.x),i=fE.clone().addScaledVector(t,-t.y);if(!this.climbing||i.length()<.3)return i.copy(n).addScaledVector(t,-n.dot(t)).normalize(),{up:i,right:r.addScaledVector(t,-r.dot(t)).normalize()};i.normalize();let a=new H().crossVectors(i,t);return a.dot(r)<-.3&&a.negate(),{up:i,right:a}}stepDownOntoLedge(e){let t=fw(this.anchor);this.surface.walk(t,e.clone().multiplyScalar(-1)),this.surface.normal(t).y<rE||this.surface.point(t).y>this.position.y-nE*.5||(this.anchor=t,this.climbing=!1)}touchGround(e,t){let n=this.position.y;this.climbing?n>nE||(this.slide.y<-.1||this.normal.y<-.45?this.dropToGround():n<nE*.8&&this.surface.walk(this.anchor,t.clone().multiplyScalar(2.5*e))):n<.15&&this.dropToGround()}dropToGround(){let e=this.normal.clone().setY(0);e.lengthSq()<.01&&e.copy(this.facing).negate().setY(0),this.release(),this.position.addScaledVector(e.normalize(),.7).setY(0),this.velocity.set(0,0,0),this.mode=`ground`,this.normal.y<-.45&&this.escapeSole()}escapeSole(){let e=new H,t=1/0;for(let n of d2){let r=new H().setFromMatrixPosition(this.motion.world[n4(`foot${n.id}`)]),i=Math.hypot(r.x-this.position.x,r.z-this.position.z);i<t&&(t=i,e=r)}let n=this.position.clone().sub(e).setY(0);n.lengthSq()<.01&&n.set(1,0,0),n.normalize(),this.position.setY(0);for(let e=0;e<80;e++){let e=this.surface.nearest(this.chest(),2.5);if(!e||e.distance>.7)break;this.position.addScaledVector(n,.5)}this.velocity.set(0,0,0),this.mode=`ground`}leap(e){this.climbing&&this.rules&&e.y>-.3&&(this.stamina=Math.max(0,this.stamina-oE));let{up:t,right:n}=this.tangent(e),r=t.multiplyScalar(e.y).addScaledVector(n,e.x),i=this.climbing&&e.y<-.3,a=this.normal.clone();this.velocity.copy(this.surfaceVelocity).addScaledVector(a,i?3:2),i||this.velocity.addScaledVector(r,this.climbing?3.5:4).addScaledVector(fE,this.climbing?4:5.6),this.climbing&&(this.position.addScaledVector(a,.4).y-=nE),this.release(),this.mode=`air`,this.regrab=i?.7:.35}bounce(e){this.position.addScaledVector(e.normal,Math.min(1,Math.max(0,.35-e.distance)));let t=this.velocity.dot(e.normal);t<.5&&this.velocity.addScaledVector(e.normal,.5-t)}grab(e){this.anchor=e.anchor,this.mode=`beast`,this.position.copy(e.point),this.normal.copy(e.normal),this.climbing=e.normal.y<.6599999999999999,this.slide.set(0,0,0),this.scramble=0,this.surface.point(e.anchor,this.before),this.fresh=!0,this.surfaceVelocity.set(0,0,0)}release(){this.anchor=null,this.climbing=!1,this.bracing=!1,this.slide.set(0,0,0)}floor(){return this.land?.groundAt(this.position.x,this.position.z)??0}chest(){return this.position.clone().addScaledVector(fE,nE)}turn(e,t){let n=e.clone().setY(0);n.lengthSq()<.04?(this.facing.setY(0),this.facing.lengthSq()<1e-4&&this.facing.set(0,0,1),this.facing.normalize()):(n.normalize(),n.dot(this.facing)<-.95&&n.add(new H(-n.z,0,n.x).multiplyScalar(.3)),this.facing.setY(0).lerp(n,pE(10,t)).normalize())}},hE=new H(0,1,0),gE=.95,_E=(e,t)=>1-Math.exp(-e*t),vE=()=>new H,yE=class{player;surface;chest=vE();pelvis=vE();swing=0;chestVelocity=vE();pelvisVelocity=vE();head=vE();limbs=[[1,!0],[-1,!0],[1,!1],[-1,!1]].map(([e,t])=>({side:e,hand:t,hold:null,from:vE(),progress:1,tip:vE(),root:vE(),joint:vE(),pole:vE(),bend:vE()}));cape=new ET;up=new H(0,1,0);forward=new H(0,0,1);right=new H(-1,0,0);stride=0;time=0;kneel=0;ready=!1;constructor(e,t){this.player=e,this.surface=t}step(e){let t=this.player;this.time+=e,this.updateFrame(e);let n=t.surfaceAcceleration.length()/r4,r=Math.min(1,Math.max(0,(n-.22)/.55))*(t.bracing?.35:1);this.swing+=((t.climbing?r:0)-this.swing)*_E(t.climbing&&r>this.swing?9:3,e),this.kneel+=((t.bracing&&!t.climbing?1:0)-this.kneel)*_E(9,e);for(let t of this.limbs)t.bend.lerp(this.bendOf(t),this.ready?_E(14,e):1);let i=t.totalVelocity();this.ready||=(this.settle(i),!0),t.climbing?this.stepClimb(e,i):this.stepStand(e,i),this.head.copy(this.chest).addScaledVector(this.up,.3).addScaledVector(this.forward,t.climbing?-.02:.03);let a=.7+.5*Math.sin(this.time*1.7)*Math.sin(this.time*.63),o=Math.min(1,Math.max(0,t.position.y)/200),s=vE().set(-2.2,.15*a,1.4).multiplyScalar(a*(.8+o*2.2));this.cape.step(e,{chest:this.chest,pelvis:this.pelvis,up:this.up,right:this.right,back:this.forward.clone().negate(),wind:s,spread:+!!t.gliding,floor:t.mode===`beast`?{point:t.position,normal:t.normal}:{point:vE().set(t.position.x,t.land?.groundAt(t.position.x,t.position.z)??0,t.position.z),normal:hE}})}solve(){for(let e of this.limbs){let t=e.hand?this.chest:this.pelvis;if(e.root.copy(t).addScaledVector(this.right,e.side*(e.hand?.19:.1)).addScaledVector(this.up,e.hand?.08:-.04),e.hand&&this.player.climbing){let t=vE().subVectors(e.tip,this.chest).dot(this.up)-.42;e.root.addScaledVector(this.up,Math.min(.07,Math.max(-.04,t*.4)))}else e.hand&&e.side>0&&e.root.addScaledVector(this.up,-.07*this.kneel);let{bend:n,pole:r}=e;r.copy(this.right).multiplyScalar(n.x*e.side).addScaledVector(this.up,n.y).addScaledVector(this.forward,n.z);let[i,a]=e.hand?[lT,uT]:[dT,fT];xE(e.root,e.tip,i,a,r,e.joint)}}bendOf({hand:e}){let{climbing:t,mode:n}=this.player;return e?t?vE().set(.55,-1,-.35):n===`air`?vE().set(1,-.9,-.4):vE().set(.3,-.1,-1):t?vE().set(1,0,.25):vE().set(.1,0,1)}reset(){this.ready=!1,this.limbs.forEach(e=>e.hold=null)}updateFrame(e){let t=this.player,n=vE();t.climbing?(n.copy(hE).addScaledVector(t.normal,-t.normal.y),n.length()<.25&&n.copy(this.up).addScaledVector(t.normal,-this.up.dot(t.normal))):n.copy(hE).multiplyScalar(r4).addScaledVector(t.surfaceAcceleration,.8),this.up.lerp(n.normalize(),_E(12,e)).normalize();let r=t.facing.clone();r.dot(this.forward)<-.9&&r.addScaledVector(this.right,.4),this.forward.lerp(r,_E(12,e)),this.forward.addScaledVector(this.up,-this.forward.dot(this.up)).normalize(),this.right.crossVectors(this.forward,this.up).normalize()}settle(e){let t=this.player.position;this.pelvis.copy(t).addScaledVector(this.up,gE),this.chest.copy(this.pelvis).addScaledVector(this.up,pT),this.pelvisVelocity.copy(e),this.chestVelocity.copy(e),this.cape.reset(this.chest,this.up,this.right,this.forward)}stepClimb(e,t){let n=this.player,r=n.normal;this.moveHolds(e);let i=this.limbs[0].tip.clone().add(this.limbs[1].tip).multiplyScalar(.5),a=n.position.clone().addScaledVector(r,n.bracing?.22:.33).addScaledVector(this.up,.06),o=n.position.clone().addScaledVector(r,n.bracing?.25:.27).addScaledVector(this.up,.06-pT),s=this.swing;this.spring(this.chest,this.chestVelocity,a,t,22-15.5*s,s*.4,e),this.spring(this.pelvis,this.pelvisVelocity,o,t,20-16*s,s*.8,e);for(let n=0;n<3;n++)bE(this.chest,this.chestVelocity,i,.6,e),this.keepSpine(e),this.keepOutside(this.chest,this.chestVelocity,.19,t),this.keepOutside(this.pelvis,this.pelvisVelocity,.19,t)}stepStand(e,t){let n=this.player,r=n.mode===`beast`?n.slide.length():Math.hypot(n.velocity.x,n.velocity.z),i=Math.min(1,r/6),a=n.mode===`air`,o=this.kneel,s=Math.min(.28,n.surfaceAcceleration.length()/r4*.22)*(1-o);this.stride+=r*e/(.9+1.5*i);let c=a?0:Math.abs(Math.sin(this.stride*Math.PI*2))*.06*i,l=n.position.clone().addScaledVector(this.up,gE-s-.47*o+c-.08*i).addScaledVector(this.forward,-.06*o),u=.012+.14*i+s*.5+.35*o,d=l.clone().addScaledVector(this.up,Math.sqrt(pT*pT-Math.min(.15,u*u))).addScaledVector(this.forward,u);this.spring(this.chest,this.chestVelocity,d,t,26,0,e),this.spring(this.pelvis,this.pelvisVelocity,l,t,30,0,e),this.keepSpine(e);for(let r of this.limbs){r.hold=null;let s=(this.stride+(r.side>0?0:.5)+(r.hand?.5:0))*Math.PI*2,c=vE();if(a){let e=Math.sin(this.time*9+r.side)*.05;c.copy(r.hand?this.chest:this.pelvis),r.hand?c.addScaledVector(this.right,r.side*.5).addScaledVector(this.up,.16+e):c.addScaledVector(this.up,-.72+.12*r.side).addScaledVector(this.forward,-.18+.16*r.side)}else if(r.hand){let e=Math.sin(s)*i;c.copy(this.chest).addScaledVector(this.right,r.side*(.255-.05*Math.max(0,e))).addScaledVector(this.up,-.455+.15*i+.12*Math.max(0,e)).addScaledVector(this.forward,.03+.07*i+e*.34);let t=n.position.clone().addScaledVector(this.right,r.side*.15).addScaledVector(this.up,r.side>0?.13:.5).addScaledVector(this.forward,r.side>0?.42:.36);c.lerp(t,o)}else{let e=Math.sin(s)*.42*i-r.side*.045*(1-i)-(r.side>0?.36:-.2)*o,t=Math.max(0,Math.cos(s))*.24*i+(r.side>0?.06:0)*o,a=this.forward.clone().multiplyScalar(e).addScaledVector(this.right,r.side*(.115+.03*o));if(n.anchor){let e=fw(n.anchor);this.surface.walk(e,a),this.surface.point(e,c)}else c.copy(n.position).add(a);c.addScaledVector(n.normal,t+.06)}if(r.tip.lerp(c,r.tip.distanceTo(c)>3?1:_E(a?14:40,e)),!a)r.tip.addScaledVector(t,e*(1-_E(40,e)));else{let e=r.tip.distanceTo(c);e>.6&&r.tip.lerp(c,1-.6/e)}}}moveHolds(e){let t=this.player,n=t.anchor,r=t.slide.length(),i=this.limbs.filter(e=>e.progress<1).length;this.limbs.forEach((a,o)=>{let s=(a.hand?t.bracing?.4:.52:t.bracing?-.74:-.9)+a.side*(a.hand?.075:-.12),c=this.right.clone().multiplyScalar(a.side*(a.hand?.24:.2)).addScaledVector(this.up,s);r>.1&&c.addScaledVector(t.slide,.16/r);let l=fw(n);this.surface.walk(l,c);let u=this.surface.point(l);a.hold||(a.hold=l,a.from.copy(a.tip),a.progress=0);let d=this.surface.point(a.hold),f=this.limbs[o^3].progress<1;a.progress>=1&&d.distanceTo(u)>(r>.1?.3:.13)&&(i===0||i===1&&f)&&(a.hold=l,a.from.copy(d),a.progress=0);let p=this.surface.point(a.hold);if(a.progress<1){a.progress=Math.min(1,a.progress+e*(5+r*2.5)),a.from.addScaledVector(t.surfaceVelocity,e);let n=a.progress*a.progress*(3-2*a.progress);p.lerpVectors(a.from,p,n).addScaledVector(t.normal,Math.sin(Math.PI*n)*.1)}if(p.addScaledVector(t.normal,.05),!a.hand&&this.swing>.02){let e=this.pelvis.clone().addScaledVector(hE,-.74).addScaledVector(this.right,a.side*.13).addScaledVector(this.pelvisVelocity.clone().sub(t.surfaceVelocity),-.1),n=e.clone().sub(t.position).dot(t.normal);n<.08&&e.addScaledVector(t.normal,.08-n),p.lerp(e,Math.min(1,this.swing*1.6))}a.tip.copy(p)})}spring(e,t,n,r,i,a,o){let s=i*(1.7-.9*this.swing);t.addScaledVector(vE().subVectors(n,e),i*i*o),t.y-=a*r4*o,t.sub(r).multiplyScalar(1/(1+s*o)).add(r),e.addScaledVector(t,o),e.distanceTo(n)>4&&(e.copy(n),t.copy(r))}keepSpine(e){let t=vE().subVectors(this.pelvis,this.chest),n=t.length()-pT;t.normalize().multiplyScalar(n*.5),this.chest.add(t),this.pelvis.sub(t),this.chestVelocity.addScaledVector(t,.3/e),this.pelvisVelocity.addScaledVector(t,-.3/e)}keepOutside(e,t,n,r){let i=this.player.normal,a=n-vE().subVectors(e,this.player.position).dot(i);if(a<=0)return;e.addScaledVector(i,a);let o=vE().subVectors(t,r).dot(i);o<0&&t.addScaledVector(i,-o)}},bE=(e,t,n,r,i)=>{let a=vE().subVectors(e,n),o=a.length()-r;o<=0||(a.normalize(),e.addScaledVector(a,-o),t.addScaledVector(a,-o*.5/i))},xE=(e,t,n,r,i,a)=>{let o=vE().subVectors(t,e),s=Math.min(Math.max(o.length(),.05),n+r-.002);o.normalize(),t.copy(e).addScaledVector(o,s);let c=(n*n-r*r+s*s)/(2*s),l=Math.sqrt(Math.max(0,n*n-c*c)),u=i.addScaledVector(o,-i.dot(o)).normalize();a.copy(e).addScaledVector(o,c).addScaledVector(u,l)},SE=(e=0,t=0,n=0)=>new H(e,t,n),CE=5,wE=6*CE+1,TE=8*CE+1,EE=(e,t,n,r=new W)=>{let i=t.clone().normalize(),a=n.clone().addScaledVector(i,-n.dot(i)).normalize();return r.makeBasis(a,i,SE().crossVectors(a,i)).setPosition(e)},eD=class{avatar;group=new ci;bones=Array.from({length:15},()=>new Ss);rest;glow={value:1};unfold={value:1};cloth;points=new Float32Array(wE*TE*3);constructor(e,t,n){this.avatar=e;let r=E_(ST,t),i=new po;i.setAttribute(`position`,new K(r.position,3)),i.setAttribute(`skinIndex`,new K(r.skinIndex,4)),i.setAttribute(`skinWeight`,new K(r.skinWeight,4,!0)),i.setAttribute(`tint`,new K(r.tint,4,!0)),i.setAttribute(`open`,new K(r.open,1,!0)),i.setIndex(new K(r.index,1)),i.computeVertexNormals();let a={noiseMap:{value:n},glow:this.glow,unfold:this.unfold};for(let e of this.bones)e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1;this.rest=this.restFrames().map(e=>e.invert());let o=new xs(i,uD(a,rD,aD,`body`));o.bind(new Es(this.bones,this.bones.map(()=>new W)),new W),this.cloth=new us(nD(this.points),uD(a,iD,sD,`cape`)),this.cloth.customDepthMaterial=dD(a);for(let e of[o,this.cloth])e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,this.group.add(e)}draw(){let e=this.avatar;e.solve(),this.pose(e),this.drape(e);let t=e.player,n=t.stamina<25?.5+.5*Math.sin(e.time*14):1;this.unfold.value=1+1.5*e.cape.open,this.glow.value=(.05+t.stamina/100*(t.bracing?1.7:.9))*n}pose(e){let{player:t,up:n,right:r,forward:i}=e,a=t.climbing,o=SE().subVectors(e.chest,e.pelvis),s=(e,t)=>this.bones[e].matrixWorld.multiplyMatrices(t,this.rest[e]);s(0,EE(e.pelvis,o,r)),s(1,EE(e.chest,o.clone().normalize().add(n),r));let c=n.clone().addScaledVector(i,a?-.42:t.gliding?-.25:.05);s(2,EE(e.head,c,r)),e.limbs.forEach((n,r)=>{let i=3+r*3,{tip:o,joint:c}=n;if(!n.hand){let r=a?o.clone().addScaledVector(t.normal,.085*(1-e.swing)):o.clone();c=SE(),xE(n.root,r,dT,fT,n.pole.clone(),c),o=r}let l=SE().subVectors(c,n.root),u=SE().subVectors(o,c);s(i,EE(n.root,l,n.pole)),s(i+1,EE(c,u,n.pole)),s(i+2,n.hand?this.hand(e,n,u,o):this.foot(e,u,o))})}hand(e,t,n,r){let{player:i,up:a,right:o}=e;return i.climbing?EE(r,a.clone().addScaledVector(o,t.side*.22),i.normal.clone().negate()):EE(r,n,o.clone().multiplyScalar(-t.side).addScaledVector(a,i.gliding?-2:0))}foot(e,t,n){let{player:r,up:i,right:a,forward:o}=e,s=t.clone().normalize().negate();return EE(n,r.mode===`air`?s.addScaledVector(o,.75):r.climbing?i.clone().addScaledVector(r.normal,-.25).lerp(s,e.swing):r.normal.clone().lerp(s,.35),a)}restFrames(){let e=(e,t=1)=>SE(e[0]*t,e[1],e[2]),t=SE(1),n=SE(0,1),r=[EE(e(xT.pelvis),n,t),EE(e(xT.chest),n,t),EE(e(xT.head),SE(0,1,-.05),t)];for(let t of[1,-1]){let n=e(hT,t),i=SE(t,-.9,.4);r.push(EE(e(xT.shoulder,t),n,i),EE(e(xT.elbow,t),n,i),EE(e(xT.wrist,t),n,SE(-.6*t,-.8)))}for(let i of[1,-1]){let a=e(gT,i),o=SE(i*.1,0,-1);r.push(EE(e(xT.hip,i),a,o),EE(e(xT.knee,i),a,o),EE(e(xT.ankle,i),n,t))}return r}drape(e){let{now:t,open:n}=e.cape,r=t[0],i=this.points,a=new Float64Array(9*wE*3);for(let e=0;e<9;e++)for(let n=0;n<wE;n++){let i=Math.min(5,Math.floor(n/CE)),o=tD(n/CE-i),s=[Math.max(0,i-1),i,i+1,Math.min(6,i+2)].map(n=>t[e*7+n]),c=(e*wE+n)*3;a[c]=o[0]*s[0].x+o[1]*s[1].x+o[2]*s[2].x+o[3]*s[3].x-r.x,a[c+1]=o[0]*s[0].y+o[1]*s[1].y+o[2]*s[2].y+o[3]*s[3].y-r.y,a[c+2]=o[0]*s[0].z+o[1]*s[1].z+o[2]*s[2].z+o[3]*s[3].z-r.z}for(let e=0;e<TE;e++){let t=Math.min(7,Math.floor(e/CE)),n=tD(e/CE-t),r=[Math.max(0,t-1),t,t+1,Math.min(8,t+2)].map(e=>e*wE*3);for(let t=0;t<wE*3;t++)i[e*wE*3+t]=n[0]*a[r[0]+t]+n[1]*a[r[1]+t]+n[2]*a[r[2]+t]+n[3]*a[r[3]+t]}let o=this.cloth.geometry;this.cloth.position.copy(r),o.computeVertexNormals();let s=o.attributes.normal,c=.03*(1-.85*n);for(let e=0;e<TE;e++)for(let t=0;t<wE;t++){let n=t/(wE-1)-.5,r=e/(TE-1),a=e*wE+t,o=c*(.12+.88*r)*(Math.sin(n*34+1.4*Math.sin(r*4+n*5))+.45*Math.sin(n*61+2+r*3));i[a*3]+=s.getX(a)*o,i[a*3+1]+=s.getY(a)*o,i[a*3+2]+=s.getZ(a)*o}o.computeVertexNormals(),o.attributes.position.needsUpdate=!0}},tD=e=>[.5*(-e+2*e*e-e*e*e),.5*(2-5*e*e+3*e*e*e),.5*(e+4*e*e-3*e*e*e),.5*(e*e*e-e*e)],nD=e=>{let t=new po,n=new Float32Array(wE*TE*2),r=[];for(let e=0;e<TE;e++)for(let t=0;t<wE;t++)if(n.set([t/(wE-1),e/(TE-1)],(e*wE+t)*2),t&&e){let n=e*wE+t;r.push(n-wE-1,n-1,n-wE,n-wE,n-1,n)}return t.setAttribute(`position`,new K(e,3)),t.setAttribute(`uv`,new K(n,2)),t.setIndex(r),t},rD={declare:`attribute vec4 tint; attribute float open; varying vec4 vTint; varying float vOpen; varying vec3 vCloth;`,set:`vTint = tint * tint; vOpen = open; vCloth = position;`},iD={declare:`varying vec2 vWeave;`,set:`vWeave = uv;`},aD=`
  vec3 local = vTint.rgb; float shine = vTint.a, sheer = 0.;
  vec4 worn = texture(noiseMap, vCloth * 2.3), thread = texture(noiseMap, vCloth * vec3(26., 9., 26.));
  local *= (.78 + .44 * worn.r) * (.90 + .20 * thread.a);
  float sky = vOpen;`,oD=`
  float tine(vec2 p, vec2 a, vec2 b, float ra, float rb) {
    vec2 e = b - a;
    float t = clamp(dot(p - a, e) / dot(e, e), 0., 1.);
    return length(p - a - e * t) - mix(ra, rb, t);
  }
  // metres from the middle, y down
  float crest(vec2 p) {
    float r = length(p), d = min(abs(r - .140) - .0062, abs(r - .124) - .0022);
    d = min(d, length(p - vec2(0., -.038)) - .023);
    p.x = abs(p.x);
    d = min(d, tine(p, vec2(.008, .072), vec2(.040, .050), .0090, .0085));
    d = min(d, tine(p, vec2(.040, .050), vec2(.066, .010), .0085, .0074));
    d = min(d, tine(p, vec2(.066, .010), vec2(.073, -.038), .0074, .0058));
    d = min(d, tine(p, vec2(.073, -.038), vec2(.050, -.088), .0058, .0020));
    d = min(d, tine(p, vec2(.050, .038), vec2(.094, .042), .0062, .0020));
    d = min(d, tine(p, vec2(.066, .008), vec2(.030, .004), .0060, .0020));
    d = min(d, tine(p, vec2(.071, -.022), vec2(.103, -.040), .0054, .0018));
    return min(d, (p.x * 1.7 + abs(p.y - .084) - .031) * .5);
  }
  float hem(vec2 w) { return .985 - .018 * texture(noiseMap, vec3(w.x * 3.1, .2, .4)).r - .020 * pow(texture(noiseMap, vec3(w.x * 13., .7, .1)).g, 2.); }`,sD=`
  vec2 w = vWeave;
  if (w.y > hem(w)) discard;
  float sheer = .85, sky = 1., shine = 0.;
  vec4 worn = texture(noiseMap, vec3(w * vec2(1.3, 2.1), .3)), thread = texture(noiseMap, vec3(w * vec2(38., 9.), .6));
  vec3 local = mix(vec3(.400, .046, .026), vec3(.250, .030, .022), smoothstep(.35, .75, worn.r * .7 + w.y * .35));
  local *= .90 + .20 * thread.a;
  local = mix(local, vec3(.115, .070, .045), smoothstep(.80, 1.02, w.y + (worn.g - .5) * .16) * .55);
  // trim: two lines with a running fret between them
  float cellAt = w.x * 17., inCell = fract(cellAt), tall = (w.y - .845) / .058;
  float line = step(abs(tall + .14), .07) + step(abs(tall - 1.14), .07);
  float fret = step(abs(tall - .5), .5) * max(max(step(abs(inCell - .14), .10), step(abs(tall - .92), .13) * step(inCell, .84)), max(step(abs(inCell - .74), .10) * step(.34, tall), step(abs(tall - .40), .12) * step(.42, inCell) * step(inCell, .84)));
  // in metres, so the ring stays round on a cape that widens downward and opens in flight
  float away = crest(vec2((w.x - .5) * mix(.372, .744, w.y) * unfold, w.y - .37)) + (thread.r - .5) * .003;
  float soft = max(fwidth(away), .0012), mark = 1. - smoothstep(-soft, soft, away);
  float thin = smoothstep(.10, .45, worn.b * .6 + thread.a * .4);
  local = mix(local, vec3(.560, .400, .190), clamp(line + fret + mark, 0., 1.) * (.55 + .45 * thin) * .92);`,cD=`
  reflectedLight.indirectDiffuse *= mix(vec3(.24, .28, .34), vec3(1.), sky);
  reflectedLight.directDiffuse += backlight(normal, normalize(vViewPosition), .35) * mix(vec3(1.), local * 3., .6);
  totalEmissiveRadiance += vec3(1., .52, .14) * shine * shine * glow * .62;`,lD=`
  float lit = dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse * mix(.4, 1., sky), vec3(.33)) / max(dot(local, vec3(.33)), .02);
  float dark = 1. - smoothstep(.12, .95, lit);
  vec3 hue = clamp(pow(local, vec3(.45)), .05, .93);
  vec3 painted = PAPER * exp(log(hue / PAPER) * mix(.55, 1.45, dark));
  painted = mix(painted, vec3(.96, .72, .28), shine * clamp(glow, 0., 1.) * .75);
  gl_FragColor = vec4(painted, 1.);`,uD=(e,t,n,r)=>{let i=new ol({side:2});return Q&&(i.defines={PAINTED:``}),i.customProgramCacheKey=()=>r,i.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
${t.declare}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.set}`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
${t.declare.replace(/attribute[^;]*;/g,``)} uniform float glow, unfold; ${o6}${r===`cape`?oD:``}`).replace(`#include <lights_lambert_pars_fragment>`,`#include <lights_lambert_pars_fragment>
        ${d6}
        float sheerCloth;
        void RE_Direct_Cloth(const in IncidentLight light, const in vec3 at, const in vec3 n, const in vec3 view, const in vec3 coat, const in LambertMaterial m, inout ReflectedLight r) {
          float d = dot(n, light.direction);
          r.directDiffuse += (saturate(d) * m.diffuseColor + saturate(-d) * sheerCloth * m.diffuseColor * vec3(1.5, 1.1, .9)) * light.color * RECIPROCAL_PI;
        }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Cloth`).replace(`#include <color_fragment>`,`${n}
diffuseColor.rgb = local; sheerCloth = sheer;`).replace(Q?`#include <opaque_fragment>`:`#include <aomap_fragment>`,Q?lD:cD)},i},dD=e=>{let t=new sl({depthPacking:mt,side:2});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${iD.declare}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${iD.set}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
${iD.declare}${o6}${oD}`).replace(`#include <map_fragment>`,`if (vWeave.y > hem(vWeave)) discard;`)},t},fD=new URL(`traveller-B9oeO12D.bin`,import.meta.url).href,pD=class{random;jumps;timer=0;held={x:0,y:1,yaw:0,brace:!1,jump:!1};constructor(e=Math.random,t=!1){this.random=e,this.jumps=t}next(e){if(this.timer-=e,this.held.jump=!1,this.timer<=0){this.timer=.5+this.random()*2.5;let e=this.random()*Math.PI*2;this.held.x=Math.sin(e),this.held.y=Math.cos(e),this.held.yaw=this.random()*Math.PI*2,this.held.brace=this.random()<.12,this.held.jump=this.jumps&&this.random()<.3}return{...this.held}}},mD={x:0,y:0,yaw:0,brace:!1,jump:!1,glide:!1},hD=class{sim;log=[];tightest=p2.trails.map(()=>100).concat(100);stops;foot;next=0;wasOn=!1;stuck=0;closest=1/0;constructor(e){this.sim=e;let t=e.motion.scale,n=n=>e.surface.anchorAtBind(new H(n[0],n[1],n[2]).multiplyScalar(t));this.foot=n(e4),this.stops=p2.trails.flatMap((e,t)=>{let r=e.pad?e.points.slice(0,1):e.points;return r.map((e,i)=>({trail:t,anchor:n(e),last:i===r.length-1}))})}step(e){let{player:t,tremors:n,caves:r}=this.sim;if(t.mode===`ground`)return this.onPlains();if(t.mode===`air`){this.wasOn=!1;let e=t.riding?this.target():this.nearestStop();return{...mD,y:1,yaw:this.toward(e),glide:t.riding||t.velocity.y<0}}if(this.wasOn||this.resume(),this.wasOn=!0,t.climbing&&(this.tightest[this.trail]=Math.min(this.tightest[this.trail],t.stamina)),(n.state!==`calm`||t.loose>.1)&&(t.climbing||t.position.y>150))return{...mD,brace:!0,yaw:this.toward(this.target())};let i=this.target(),a=t.position.distanceTo(i);if(this.stuck=a<this.closest-.3?0:this.stuck+e,this.closest=this.stuck?this.closest:a,!t.climbing){if(this.next<this.stops.length&&a<2.6)return this.next++,this.stuck=0,this.closest=1/0,{...mD,yaw:this.toward(i)};let e=this.stops[this.next-1];if(e?.last&&this.sim.surface.point(e.anchor).distanceTo(t.position)<7){let a=r.near(t.position);if(p2.trails[e.trail].cave&&a)return{...mD,brace:!0,yaw:this.toward(i)};if(t.stamina<99.5||n.state!==`calm`)return{...mD,yaw:this.toward(i)};if(this.next<this.stops.length&&p2.trails[e.trail+1].link===`wind`)return{...mD,y:0,yaw:this.toward(i),jump:!0,glide:!0}}if(this.next>=this.stops.length&&this.sim.atSeal&&a<3)return{...mD,brace:!0}}return this.stuck>20?(this.log.push(`stuck near ${t.position.y.toFixed(0)} m heading for stop ${this.next}`),this.stuck=0,{...mD,y:-1,jump:!0}):t.climbing?this.climb(i):{...mD,y:1,yaw:this.toward(i)}}get trail(){return this.stops[this.next]?.trail??p2.trails.length}target(){let e=this.stops[this.next];return e?this.sim.surface.point(e.anchor):this.sim.summit()}toward(e){let t=this.sim.player.position;return Math.atan2(e.x-t.x,e.z-t.z)}climb(e){let t=this.sim.player,n=t.normal,r=e.clone().sub(t.position),i=new H(0,1,0).addScaledVector(n,-n.y).normalize(),a=new H().crossVectors(i,n),o=r.dot(a),s=r.dot(i),c=Math.max(Math.hypot(o,s),.01);return{...mD,x:o/c,y:s/c,yaw:Math.atan2(-n.x,-n.z)}}nearestStop(){let e=this.sim.player.position,t=this.sim.surface.point(this.stops[0].anchor),n=1/0;for(let r of this.stops){let i=this.sim.surface.point(r.anchor),a=e.y-i.y,o=Math.hypot(i.x-e.x,i.z-e.z);a<2||o>a*2.5||o+a>n||(n=o+a,t=i)}return t}resume(){let e=this.sim.player.position,t=1/0;this.stops.forEach((n,r)=>{let i=this.sim.surface.point(n.anchor).distanceTo(e);i<t&&(t=i,this.next=r)}),e.y<14*this.sim.motion.scale&&(this.next=0),this.stuck=0,this.closest=1/0}onPlains(){let{player:e,caves:t,surface:n}=this.sim;if(this.wasOn&&=!1,e.exhausted||e.stamina<95&&this.sim.surface.nearest(e.position,6))return mD;if(t.highest){let n=t.rescue.from,r=Math.hypot(n.x-e.position.x,n.z-e.position.z)<4;return{...mD,y:1,yaw:this.toward(n),jump:r&&e.stamina>60,glide:r}}return{...mD,y:1,yaw:this.toward(n.point(this.foot))}}},gD=[-600,0],_D=600,vD=130,yD=[{x:165,z:330,radius:34,seed:1},{x:250,z:-210,radius:26,seed:2},{x:-230,z:830,radius:30,seed:3},{x:-420,z:60,radius:38,seed:4},{x:-760,z:-930,radius:34,seed:5},{x:-1420,z:260,radius:30,seed:6}],bD=(e,t,n)=>{let r=Math.atan2(n-e.z,t-e.x);return Math.hypot(t-e.x,n-e.z)-e.radius*(1+.2*Math.sin(2*r+e.seed)+.1*Math.sin(3*r+e.seed*2.3)+.04*Math.sin(7*r+e.seed))},xD={cell:8,across:320,x:gD[0]-1280,z:gD[1]-1280},SD=(e,t)=>{let n=Math.hypot(e-gD[0],t-gD[1]),r=Z(vD,300,Math.abs(n-_D))*(1-Z(1080,1240,n));for(let n of yD)r*=Z(n.radius*1.35,n.radius*1.35+95,Math.hypot(e-n.x,t-n.z));if(!r)return 0;let i=e*.0118+t*.0056+1.1*Math.sin(t*.0071+.7)+.5*Math.sin(e*.0051-t*.0027),a=Math.sin(i+.35*Math.sin(i)),o=Math.max(0,1-Math.sqrt(a*a+.006)),s=1-Math.abs(Math.sin(e*.031-t*.043+1.4*Math.sin(t*.013)));return r*(19*o**1.5*(.7+.3*Math.sin(e*.0043+t*.0061))+2.2*s*s)},CD,wD=()=>{if(CD)return CD;let e=xD.across+1;CD=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++)CD[t*e+n]=SD(xD.x+n*xD.cell,xD.z+t*xD.cell);return CD},TD=(e,t)=>{let n=wD(),r=xD.across+1,i=(e-xD.x)/xD.cell,a=(t-xD.z)/xD.cell,o=Math.floor(i),s=Math.floor(a);if(o<0||s<0||o>=xD.across||s>=xD.across)return 0;let c=i-o,l=a-s,u=s*r+o,d=n[u],f=n[u+1],p=n[u+r],m=n[u+r+1];return c+l<1?d+(f-d)*c+(p-d)*l:m+(p-m)*(1-c)+(f-m)*(1-l)},ED=new Map,eO=(e,t)=>{let n=`${e},${t}`,r=ED.get(n);return r===void 0&&(r=tO(e,t),ED.set(n,r)),r},tO=(e,t)=>{let n=C_(e,t,11),r=(e+.15+.7*C_(e,t,12))*21,i=(t+.15+.7*C_(e,t,13))*21,a=Math.hypot(r-gD[0],i-gD[1]);if(n>.22+.62*(.5+.5*Math.sin(r*.021+2*Math.sin(i*.016))*Math.sin(i*.019+1.3))||Math.abs(a-_D)<64||a>1300||yD.some(e=>bD(e,r,i)<14))return null;let o=C_(e,t,14),s=C_(e,t,15),c=s<.46?`pillar`:s<.66?`barrel`:s<.84?`paddle`:`rock`,l={pillar:5+5.5*o*o,barrel:.8+.7*o,paddle:1.5+1.3*o,rock:.7+1.9*o*o}[c],u={pillar:.42,barrel:.62,paddle:.55,rock:.85}[c]*(c===`pillar`?.55+l*.055:l)+.3;return{x:r,y:TD(r,i),z:i,size:l,turn:C_(e,t,16)*6.283,kind:c,radius:u}},nO=e=>{let t=[];for(let n=0;t.length<e.radius*.95&&n<400;n++){let r=C_(n,e.seed,21)*6.283,i=e.radius*(.85+.95*C_(n,e.seed,22)**1.5),a=e.x+Math.cos(r)*i,o=e.z+Math.sin(r)*i,s=bD(e,a,o);s<1.6||s>18||t.some(e=>Math.hypot(e.x-a,e.z-o)<3.4)||t.push({x:a,z:o,height:7.5+6.5*C_(n,e.seed,23),turn:C_(n,e.seed,24)*6.283})}return t},rO=yD.map(nO),iO=e=>{let t=(t,n,r)=>{let i=e.x-t,a=e.z-n,o=Math.hypot(i,a);o>=r||(e.x=t+(o>1e-4?i/o:1)*r,e.z=n+(o>1e-4?a/o:0)*r)},n=Math.floor(e.x/21),r=Math.floor(e.z/21);for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=eO(n+i,r+a);o&&e.y<o.y+o.size&&t(o.x,o.z,o.radius)}yD.forEach((n,r)=>{if(Math.hypot(e.x-n.x,e.z-n.z)<n.radius*2.2)for(let e of rO[r])t(e.x,e.z,.6)})},aO=e=>e.toFixed(4),oO=`
  const vec4 OASES[${yD.length}] = vec4[${yD.length}](${yD.map(e=>`vec4(${[e.x,e.z,e.radius,e.seed].map(aO).join(`, `)})`).join(`, `)});
  float shoreAt(vec2 p) {
    float best = 1e4;
    for (int i = 0; i < ${yD.length}; i++) {
      vec4 o = OASES[i]; vec2 d = p - o.xy; float r = length(d);
      if (r > o.z * 3.) { best = min(best, r - o.z); continue; }
      float a = atan(d.y, d.x);
      best = min(best, r - o.z * (1. + .20 * sin(2. * a + o.w) + .10 * sin(3. * a + o.w * 2.3) + .04 * sin(7. * a + o.w)));
    }
    return best;
  }`,sO=()=>l2?[{at:l2.hut,wide:2.75},{at:l2.keeper,wide:.95}]:[],cO=8,lO=(e,t,n)=>`${Math.floor(e/cO)},${Math.floor(t/cO)},${Math.floor(n/cO)}`,uO=class{surface;trees=[];cells=new Map;constructor(e){this.surface=e;let{trees:t}=n1(),n=e.geometry.attributes.position;for(let e=0;e<t.length;e+=4){let r={vertex:t[e],at:new H().fromBufferAttribute(n,t[e]),height:t[e+1],turn:t[e+2],kind:t[e+3]};this.trees.push(r),r.kind!==2&&this.keep(r)}for(let{at:t,wide:r}of sO()){let i=e.anchorAtBind(new H(t[0],t[1],t[2]).multiplyScalar(e.scale)),a=e.vertex(i.tri,i.b0>i.b1&&i.b0>i.b2?0:i.b1>i.b2?1:2);this.keep({vertex:a,at:new H().fromBufferAttribute(n,a),height:0,turn:0,kind:3,wide:r})}}keep(e){let t=lO(e.at.x,e.at.y,e.at.z);this.cells.set(t,[...this.cells.get(t)??[],e])}pushOut(e,t=.65){let n=this.surface.bindPoint(e),r=this.surface.point(e);for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)for(let s of this.cells.get(lO(n.x+i*cO,n.y+a*cO,n.z+o*cO))??[]){let i=s.wide??t;if(s.at.distanceToSquared(n)>i*i)continue;let a=r.clone().sub(this.surface.vertexPoint(s.vertex));a.lengthSq()<1e-6&&a.set(1,0,0),this.surface.walk(e,a.setLength(i-s.at.distanceTo(n)))}}},dO=1.2,fO=19,pO=43.5,mO=class{motion;random;state=`calm`;kind=`shoulders`;enabled=!0;calmScale=1;left=fO*.6;count=0;constructor(e,t=Math.random){this.motion=e,this.random=t}step(e,t){if(this.left-=e,this.state===`shaking`){if(this.motion.shaking)return;this.state=`calm`,this.left=this.calm(t??0)}else if(this.state===`warning`){if(this.left>0)return;this.motion.startShake(this.kind),this.state=`shaking`}else this.enabled&&this.left<=0&&t!==null&&t>pO&&this.warn(this.pick(t))}warn(e){this.state===`calm`&&(this.kind=e,this.state=`warning`,this.left=dO)}get calmLeft(){return this.state===`calm`?Math.max(0,this.left):0}reset(){this.left=fO*.6,this.count=0}calm(e){let t=Math.min(1,Math.max(0,e/200));return Math.max(8,(fO+-10*t)*(.9+.3*this.random())*this.calmScale)}pick(e){if(this.count++===0)return`shoulders`;let t=e<65?[`stomp`,`shoulders`]:e<120?[`spine`,`stomp`,`shoulders`]:[`spine`,`head`,`shoulders`];return t[Math.floor(this.random()*t.length)]}},hO=7,gO=24,_O=class{speed;place;open=!1;from=new H;bend=new H;to=new H;carry=new H;fresh=!0;constructor(e,t){this.speed=e,this.place=t}update(e){let t=this.from.clone();this.place(this),this.fresh?this.fresh=!1:this.carry.lerp(t.subVectors(this.from,t).divideScalar(e),1-Math.exp(-4*e))}at(e,t=new H){let n=1-e;return t.set(0,0,0).addScaledVector(this.from,n*n).addScaledVector(this.bend,2*n*e).addScaledVector(this.to,e*e)}flow(e){if(!this.open)return null;let t=-1,n=hO,r=new H;for(let i=0;i<=gO;i++){let a=this.at(i/gO,r).distanceTo(e);a<n&&(n=a,t=i/gO)}if(t<0||t>.97)return null;let i=this.at(Math.min(1,t+.06),new H);return i.clone().sub(this.at(t,r)).normalize().multiplyScalar(this.speed).addScaledVector(i.sub(e),.5).add(this.carry)}},vO=7,yO=1,bO=class{motion;surface;list;rescue;constructor(e,t){this.motion=e,this.surface=t;let n=e.scale,r=new W,i=(e,t,n=new H)=>n.set(e[0]-t[0],0,e[2]-t[1]).normalize().transformDirection(r);this.list=p2.trails.flatMap((a,o)=>{if(!a.cave)return[];let s=a.points.at(-1),c=p2.trails[o+1].points[0],l=e=>t.anchorAtBind(new H(e[0],e[1],e[2]).multiplyScalar(n)),u=l(s),d=l(c),f=new _O(8,o=>{e.bodyFrame(e.phase,r),t.point(u,o.from).y+=1.5,t.point(d,o.to).y+=3.5;let l=i([(s[0]+c[0])/2,0,(s[2]+c[2])/2],a.hub??[0,s[2]*.6]);o.bend.addVectors(o.from,o.to).multiplyScalar(.5).addScaledVector(l,a.arch*n)});return[{name:a.name,anchor:u,waking:0,awake:!1,gust:f}]}),this.rescue=new _O(17,i=>{let a=this.highest??this.list[0],o=t.bindPoint(a.anchor).divideScalar(n);e.bodyFrame(e.phase,r),t.point(a.anchor,i.to).y+=3.5;let s=new H(Math.sign(o.x)*88,0,o.z);i.from.copy(s).multiplyScalar(n).applyMatrix4(r).setY(0),i.bend.copy(i.from).setY(i.to.y*.95)}),this.update(1/60)}get highest(){return this.list.filter(e=>e.awake).at(-1)}update(e){for(let t of this.list)t.gust.update(e);this.rescue.update(e)}near(e){return this.list.find(t=>!t.awake&&this.surface.point(t.anchor).distanceTo(e)<vO*this.motion.scale)}touch(e,t,n){let r=this.near(t);for(let t of this.list)t.awake||(t.waking=Math.min(1,Math.max(0,t.waking+(t===r&&n?e/yO:-e))));if(!(!r||r.waking<1))return r.awake=r.gust.open=this.rescue.open=!0,r}flow(e){for(let t of this.list){let n=t.gust.flow(e);if(n)return n}return this.rescue.flow(e)}reset(){for(let e of this.list)e.awake=e.gust.open=!1,e.waking=0;this.rescue.open=!1}},xO=5,SO=9,CO=.15,wO=class{motion;surface;player;tremors;caves;forest;seal=0;finished=!1;seconds=0;onWake=()=>{};sealShaken=!1;summitAnchor;constructor(e,t=Math.random){this.motion=new b4(e),this.surface=new pw(e.height,this.motion.skin),this.player=new mE(this.motion,this.surface),this.tremors=new mO(this.motion,t),this.caves=new bO(this.motion,this.surface),this.forest=new uO(this.surface),this.player.wind=e=>this.caves.flow(e),this.player.forest=this.forest,Y&&(this.player.land={groundAt:TD,keepClear:iO}),this.summitAnchor=this.surface.anchorAtBind(new H(...E2).multiplyScalar(this.motion.scale))}summit(){return this.surface.point(this.summitAnchor)}get atSeal(){return this.player.mode===`beast`&&this.player.position.distanceTo(this.summit())<xO*this.motion.scale}step(e,t){let n=this.player;this.finished||(this.seconds+=e),this.tremors.step(e,n.mode===`beast`&&!this.finished?n.position.y/this.motion.scale:null),this.finished&&(this.motion.lift+=(1-this.motion.lift)*(1-Math.exp(-.35*e))),n.beforeBeast(),this.motion.advance(e),this.caves.update(e),n.shaking=this.motion.shaking,n.step(e,t);let r=this.caves.touch(e,n.position,n.bracing);r&&this.onWake(r),this.press(e)}restart(){this.caves.reset(),this.tremors.reset(),this.motion.lift=0,this.seal=this.seconds=this.player.falls=0,this.finished=this.sealShaken=!1}bodyPoint(e,t,n){return new H(e,t,n).multiplyScalar(this.motion.scale).applyMatrix4(this.motion.bodyFrame(this.motion.phase))}press(e){this.finished||(this.atSeal?(this.seal=Math.max(0,this.seal+(this.player.bracing?e/SO:-.08*e)),this.seal>CO&&!this.sealShaken&&this.tremors.state===`calm`&&(this.sealShaken=!0,this.tremors.warn(`shoulders`)),this.seal>=1&&this.tremors.state===`calm`&&this.sealShaken&&(this.finished=!0),this.seal=Math.min(1,this.seal)):(this.seal=Math.max(0,this.seal-.2*e),this.seal===0&&(this.sealShaken=!1)))}},TO={1:new URL(`1-5qut9CY-.jpg`,import.meta.url).href,2:new URL(`2-CA6cO6XB.jpg`,import.meta.url).href},EO=[1,2],ek=e=>{let t=new URL(location.href);t.searchParams.set(`level`,String(e)),t.searchParams.delete(`h`),location.href=t.href},tk=e=>new Promise(t=>{let n=document.createElement(`div`);n.className=`levels`,n.innerHTML=`<h1>選一隻巨獸</h1><div class="cards">${EO.map(e=>`
    <button type="button" data-level="${e}"><img src="${TO[e]}" alt="" width="640" height="360"><small>${c_[e].place}</small><b>${c_[e].title}</b><span>${c_[e].blurb}</span></button>`).join(``)}
  </div>${e?`<button type="button" class="back">回到遊戲</button>`:``}
  <p>${ux()?`點一張卡片開始，手機橫拿看得更廣`:`按 1 或 2，也可以用滑鼠點選${e?`　Esc 回到遊戲`:``}`}</p>`;let r=()=>{removeEventListener(`keydown`,a,!0),n.remove(),t()},i=t=>t===s_&&!e?r():ek(t),a=t=>{t.code!==`Tab`&&t.code!==`Enter`&&t.stopImmediatePropagation(),t.code===`Escape`&&e&&r();let n=EO.find(e=>t.code===`Digit${e}`||t.code===`Numpad${e}`);n&&i(n)};addEventListener(`keydown`,a,!0),n.querySelector(`.back`)?.addEventListener(`click`,r),n.querySelectorAll(`.cards button`).forEach(e=>e.addEventListener(`click`,()=>i(Number(e.dataset.level)))),document.body.append(n),n.querySelector(`[data-level="${s_}"]`).focus({preventScroll:!0})}),nk=2*Math.PI*26,rk=class{root=document.createElement(`div`);parts=new Map;notice=``;noticeLeft=0;constructor(e,t){this.root.className=Q?`hud ink`:`hud`,this.root.innerHTML=`
      <div class="alarm" data-id="alarm"></div>
      <div class="climb">
        <div class="track"><i data-id="mark"></i></div>
        <b data-id="height"></b>
      </div>
      <svg class="stamina" data-id="stamina" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26"/><circle data-id="ring" cx="32" cy="32" r="26"/></svg>
      <div class="center" data-id="center"></div>
      <div class="notice" data-id="notice"></div>
      <div class="hint" data-id="hint"></div>
      <div class="keys fingers"><span>左側滑動：移動</span> <span>右側滑動：看四周</span> <span>掛著時搖桿往下＋跳躍：放手</span></div>
      <div class="keys">WASD 移動　Shift／右鍵 抓緊　Space 跳躍，空中按住滑翔　S＋Space 放手　拖曳或雙擊看四周　R 重來</div>
      <button type="button" class="menu">選關</button>
      <div class="end" data-id="end"><h1>${l_.ending}</h1><p data-id="result"></p><div><button type="button" class="again">再爬一次</button>${Y?``:`<button type="button" class="next">下一關：${c_[2].title}</button>`}</div></div>`,this.root.querySelectorAll(`[data-id]`).forEach(e=>this.parts.set(e.dataset.id,e));let n=this.root.querySelector(`.track`);for(let e of p2.trails.filter(e=>e.cave)){let t=document.createElement(`em`);t.style.bottom=`${e.points.at(-1)[1]/2}%`,n.append(t)}let r=(e,t)=>this.root.querySelector(e)?.addEventListener(`click`,e=>{e.currentTarget.blur(),t()});r(`.again`,e),r(`.menu`,t),r(`.next`,()=>ek(2)),document.body.append(this.root)}announce(e,t=3.5){this.notice=e,this.noticeLeft=t}update(e,t){let{sim:n}=e,{player:r,tremors:i,caves:a,motion:o}=n,s=Math.max(0,r.position.y);this.text(`height`,`${s.toFixed(0)} m`),this.parts.get(`mark`).style.bottom=`${Math.min(100,s/o.scale/2)}%`,this.root.querySelectorAll(`.track em`).forEach((e,t)=>e.classList.toggle(`on`,a.list[t].awake));let c=this.parts.get(`ring`);c.style.strokeDasharray=`${nk*r.stamina/100} ${nk}`,this.flag(`stamina`,`low`,r.stamina<25||r.exhausted),this.flag(`stamina`,`full`,r.stamina>99.5&&r.mode!==`beast`);let l=r.mode===`beast`&&(i.state===`warning`||i.state===`shaking`||r.loose>.15);this.flag(`alarm`,`on`,l&&!r.bracing),this.flag(`alarm`,`held`,l&&r.bracing);let u=i.state===`warning`&&r.mode===`beast`?`牠要動了，抓緊！`:r.climbing&&r.loose>.15&&!r.bracing?`抓緊！`:r.exhausted&&r.mode===`beast`?`手沒力了`:``;if(this.text(`center`,u),this.noticeLeft-=t,this.text(`notice`,this.noticeLeft>0?this.notice:``),this.text(`hint`,n.finished?``:(e=>ux()?e.replace(/ ?(Shift|Space) ?/g,(e,t)=>t===`Shift`?`「抓緊」`:`「跳躍」`):e)(this.hint(e))),this.root.classList.toggle(`afoot`,ux()&&r.mode===`ground`),this.flag(`end`,`on`,n.finished),n.finished){let e=Math.floor(n.seconds);this.text(`result`,`${Math.floor(e/60)} 分 ${e%60} 秒　滑落 ${r.falls} 次`)}}hint({sim:e,view:t}){let{player:n,caves:r}=e;return e.atSeal?e.seal>0&&n.bracing?`別放手　${Math.round(e.seal*100)}%`:l_.seal:r.near(n.position)&&n.mode===`beast`?`按住 Shift，用手套喚醒風穴`:n.riding?`按住 Space 乘風而上`:n.mode===`air`?n.gliding?`披風展開中，會消耗體力`:`按住 Space 張開披風`:r.flow(n.position.clone().setY(n.position.y+1))?`跳起來並按住 Space，乘風而上`:n.mode===`ground`?r.highest?`走進地面的上升氣流，跳起並按住 Space，回到風穴`:l_.start:n.climbing?n.stamina<45?`找平台休息，站穩才會恢復體力`:l_.rule:t.camp&&n.position.distanceTo(t.camp.keeperAt)<9?`守護者指向巨角：沿著背往前走，爬上角尖`:n.stamina<95?`站著休息，等體力補滿再爬`:`光點是下一個可以休息的平台`}text(e,t){let n=this.parts.get(e);n.textContent!==t&&(n.textContent=t)}flag(e,t,n){this.parts.get(e).classList.toggle(t,n)}},ik=class e{constructor(t,n,r,i,a=`div`){this.parent=t,this.object=n,this.property=r,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(`div`),this.domElement.classList.add(`controller`),this.domElement.classList.add(i),this.$name=document.createElement(`div`),this.$name.classList.add(`name`),e.nextNameID=e.nextNameID||0,this.$name.id=`lil-gui-name-`+ ++e.nextNameID,this.$widget=document.createElement(a),this.$widget.classList.add(`widget`),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(r)}name(e){return this._name=e,this.$name.innerHTML=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle(`disabled`,e),this.$disable.toggleAttribute(`disabled`,e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.object[this.property]=e,this._callOnChange(),this.updateDisplay(),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},ak=class extends ik{constructor(e,t,n){super(e,t,n,`boolean`,`label`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`checkbox`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener(`change`,()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function ok(e){let t,n;return(t=e.match(/(#|0x)?([a-f0-9]{6})/i))?n=t[2]:(t=e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),!!n&&`#`+n}var sk={isPrimitive:!0,match:e=>typeof e==`string`,fromHexString:ok,toHexString:ok},ck={isPrimitive:!0,match:e=>typeof e==`number`,fromHexString:e=>parseInt(e.substring(1),16),toHexString:e=>`#`+e.toString(16).padStart(6,0)},lk=[sk,ck,{isPrimitive:!1,match:Array.isArray,fromHexString(e,t,n=1){let r=ck.fromHexString(e);t[0]=(r>>16&255)/255*n,t[1]=(r>>8&255)/255*n,t[2]=(255&r)/255*n},toHexString:([e,t,n],r=1)=>ck.toHexString(e*(r=255/r)<<16^t*r<<8^n*r)},{isPrimitive:!1,match:e=>Object(e)===e,fromHexString(e,t,n=1){let r=ck.fromHexString(e);t.r=(r>>16&255)/255*n,t.g=(r>>8&255)/255*n,t.b=(255&r)/255*n},toHexString:({r:e,g:t,b:n},r=1)=>ck.toHexString(e*(r=255/r)<<16^t*r<<8^n*r)}],uk=class extends ik{constructor(e,t,n,r){var i;super(e,t,n,`color`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`color`),this.$input.setAttribute(`tabindex`,-1),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$text=document.createElement(`input`),this.$text.setAttribute(`type`,`text`),this.$text.setAttribute(`spellcheck`,`false`),this.$text.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`display`),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=(i=this.initialValue,lk.find(e=>e.match(i))),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener(`input`,()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$text.addEventListener(`input`,()=>{let e=ok(this.$text.value);e&&this._setValueFromHexString(e)}),this.$text.addEventListener(`focus`,()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener(`blur`,()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},dk=class extends ik{constructor(e,t,n){super(e,t,n,`function`),this.$button=document.createElement(`button`),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener(`click`,e=>{e.preventDefault(),this.getValue().call(this.object)}),this.$button.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$disable=this.$button}},fk=class extends ik{constructor(e,t,n,r,i,a){super(e,t,n,`number`),this._initInput(),this.min(r),this.max(i);let o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=100*t+`%`}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`number`),this.$input.setAttribute(`step`,`any`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=e=>{let t=parseFloat(this.$input.value);isNaN(t)||(this._snapClampSetValue(t+e),this.$input.value=this.getValue())},t,n,r,i,a,o=!1,s=e=>{if(o){let r=e.clientX-t,i=e.clientY-n;Math.abs(i)>5?(e.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,`vertical`)):Math.abs(r)>5&&c()}if(!o){let t=e.clientY-r;a-=t*this._step*this._arrowKeyMultiplier(e),i+a>this._max?a=this._max-i:i+a<this._min&&(a=this._min-i),this._snapClampSetValue(i+a)}r=e.clientY},c=()=>{this._setDraggingStyle(!1,`vertical`),this._callOnFinishChange(),window.removeEventListener(`mousemove`,s),window.removeEventListener(`mouseup`,c)};this.$input.addEventListener(`input`,()=>{let e=parseFloat(this.$input.value);isNaN(e)||(this._stepExplicit&&(e=this._snap(e)),this.setValue(this._clamp(e)))}),this.$input.addEventListener(`keydown`,t=>{t.code===`Enter`&&this.$input.blur(),t.code===`ArrowUp`&&(t.preventDefault(),e(this._step*this._arrowKeyMultiplier(t))),t.code===`ArrowDown`&&(t.preventDefault(),e(this._step*this._arrowKeyMultiplier(t)*-1))}),this.$input.addEventListener(`wheel`,t=>{this._inputFocused&&(t.preventDefault(),e(this._step*this._normalizeMouseWheel(t)))},{passive:!1}),this.$input.addEventListener(`mousedown`,e=>{t=e.clientX,n=r=e.clientY,o=!0,i=this.getValue(),a=0,window.addEventListener(`mousemove`,s),window.addEventListener(`mouseup`,c)}),this.$input.addEventListener(`focus`,()=>{this._inputFocused=!0}),this.$input.addEventListener(`blur`,()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement(`div`),this.$slider.classList.add(`slider`),this.$fill=document.createElement(`div`),this.$fill.classList.add(`fill`),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add(`hasSlider`);let e=e=>{let t=this.$slider.getBoundingClientRect(),n=(r=e,i=t.left,a=t.right,o=this._min,s=this._max,(r-i)/(a-i)*(s-o)+o);var r,i,a,o,s;this._snapClampSetValue(n)},t=t=>{e(t.clientX)},n=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`mousemove`,t),window.removeEventListener(`mouseup`,n)},r,i,a=!1,o=t=>{t.preventDefault(),this._setDraggingStyle(!0),e(t.touches[0].clientX),a=!1},s=t=>{if(a){let e=t.touches[0].clientX-r,n=t.touches[0].clientY-i;Math.abs(e)>Math.abs(n)?o(t):(window.removeEventListener(`touchmove`,s),window.removeEventListener(`touchend`,c))}else t.preventDefault(),e(t.touches[0].clientX)},c=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`touchmove`,s),window.removeEventListener(`touchend`,c)},l=this._callOnFinishChange.bind(this),u;this.$slider.addEventListener(`mousedown`,r=>{this._setDraggingStyle(!0),e(r.clientX),window.addEventListener(`mousemove`,t),window.addEventListener(`mouseup`,n)}),this.$slider.addEventListener(`touchstart`,e=>{e.touches.length>1||(this._hasScrollBar?(r=e.touches[0].clientX,i=e.touches[0].clientY,a=!0):o(e),window.addEventListener(`touchmove`,s,{passive:!1}),window.addEventListener(`touchend`,c))},{passive:!1}),this.$slider.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&this._hasScrollBar)return;e.preventDefault();let t=this._normalizeMouseWheel(e)*this._step;this._snapClampSetValue(this.getValue()+t),this.$input.value=this.getValue(),clearTimeout(u),u=setTimeout(l,400)},{passive:!1})}_setDraggingStyle(e,t=`horizontal`){this.$slider&&this.$slider.classList.toggle(`active`,e),document.body.classList.toggle(`lil-gui-dragging`,e),document.body.classList.toggle(`lil-gui-`+t,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=Math.round(e/this._step)*this._step;return parseFloat(t.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},pk=class extends ik{constructor(e,t,n,r){super(e,t,n,`option`),this.$select=document.createElement(`select`),this.$select.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`display`),this._values=Array.isArray(r)?r:Object.values(r),this._names=Array.isArray(r)?r:Object.keys(r),this._names.forEach(e=>{let t=document.createElement(`option`);t.innerHTML=e,this.$select.appendChild(t)}),this.$select.addEventListener(`change`,()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener(`focus`,()=>{this.$display.classList.add(`focus`)}),this.$select.addEventListener(`blur`,()=>{this.$display.classList.remove(`focus`)}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.updateDisplay()}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.innerHTML=t===-1?e:this._names[t],this}},mk=class extends ik{constructor(e,t,n){super(e,t,n,`string`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$input.addEventListener(`input`,()=>{this.setValue(this.$input.value)}),this.$input.addEventListener(`keydown`,e=>{e.code===`Enter`&&this.$input.blur()}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},hk=!1,gk=class e{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i=`Controls`,injectStyles:a=!0,touchStyles:o=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement(`div`),this.domElement.classList.add(`lil-gui`),this.$title=document.createElement(`div`),this.$title.classList.add(`title`),this.$title.setAttribute(`role`,`button`),this.$title.setAttribute(`aria-expanded`,!0),this.$title.setAttribute(`tabindex`,0),this.$title.addEventListener(`click`,()=>this.openAnimated(this._closed)),this.$title.addEventListener(`keydown`,e=>{e.code!==`Enter`&&e.code!==`Space`||(e.preventDefault(),this.$title.click())}),this.$title.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$children=document.createElement(`div`),this.$children.classList.add(`children`),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),o&&this.domElement.classList.add(`allow-touch-styles`),this.parent)return this.parent.children.push(this),this.parent.folders.push(this),void this.parent.$children.appendChild(this.domElement);this.domElement.classList.add(`root`),!hk&&a&&(function(e){let t=document.createElement(`style`);t.innerHTML=e;let n=document.querySelector(`head link[rel=stylesheet], head style`);n?document.head.insertBefore(t,n):document.head.appendChild(t)}(`.lil-gui{--background-color:#1f1f1f;--text-color:#ebebeb;--title-background-color:#111;--title-text-color:#ebebeb;--widget-color:#424242;--hover-color:#4f4f4f;--focus-color:#595959;--number-color:#2cc9ff;--string-color:#a2db3c;--font-size:11px;--input-font-size:11px;--font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;--font-family-mono:Menlo,Monaco,Consolas,"Droid Sans Mono",monospace;--padding:4px;--spacing:4px;--widget-height:20px;--name-width:45%;--slider-knob-width:2px;--slider-input-width:27%;--color-input-width:27%;--slider-input-min-width:45px;--color-input-min-width:45px;--folder-indent:7px;--widget-padding:0 0 0 3px;--widget-border-radius:2px;--checkbox-size:calc(var(--widget-height)*0.75);--scrollbar-width:5px;background-color:var(--background-color);color:var(--text-color);font-family:var(--font-family);font-size:var(--font-size);font-style:normal;font-weight:400;line-height:1;text-align:left;touch-action:manipulation;user-select:none;-webkit-user-select:none}.lil-gui,.lil-gui *{box-sizing:border-box;margin:0;padding:0}.lil-gui.root{display:flex;flex-direction:column;width:var(--width,245px)}.lil-gui.root>.title{background:var(--title-background-color);color:var(--title-text-color)}.lil-gui.root>.children{overflow-x:hidden;overflow-y:auto}.lil-gui.root>.children::-webkit-scrollbar{background:var(--background-color);height:var(--scrollbar-width);width:var(--scrollbar-width)}.lil-gui.root>.children::-webkit-scrollbar-thumb{background:var(--focus-color);border-radius:var(--scrollbar-width)}.lil-gui.force-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}.lil-gui.autoPlace{max-height:100%;position:fixed;right:15px;top:0;z-index:1001}.lil-gui .controller{align-items:center;display:flex;margin:var(--spacing) 0;padding:0 var(--padding)}.lil-gui .controller.disabled{opacity:.5}.lil-gui .controller.disabled,.lil-gui .controller.disabled *{pointer-events:none!important}.lil-gui .controller>.name{flex-shrink:0;line-height:var(--widget-height);min-width:var(--name-width);padding-right:var(--spacing);white-space:pre}.lil-gui .controller .widget{align-items:center;display:flex;min-height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.string input{color:var(--string-color)}.lil-gui .controller.boolean .widget{cursor:pointer}.lil-gui .controller.color .display{border-radius:var(--widget-border-radius);height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.color input[type=color]{cursor:pointer;height:100%;opacity:0;width:100%}.lil-gui .controller.color input[type=text]{flex-shrink:0;font-family:var(--font-family-mono);margin-left:var(--spacing);min-width:var(--color-input-min-width);width:var(--color-input-width)}.lil-gui .controller.option select{max-width:100%;opacity:0;position:absolute;width:100%}.lil-gui .controller.option .display{background:var(--widget-color);border-radius:var(--widget-border-radius);height:var(--widget-height);line-height:var(--widget-height);max-width:100%;overflow:hidden;padding-left:.55em;padding-right:1.75em;pointer-events:none;position:relative;word-break:break-all}.lil-gui .controller.option .display.active{background:var(--focus-color)}.lil-gui .controller.option .display:after{bottom:0;content:"↕";font-family:lil-gui;padding-right:.375em;position:absolute;right:0;top:0}.lil-gui .controller.option .widget,.lil-gui .controller.option select{cursor:pointer}.lil-gui .controller.number input{color:var(--number-color)}.lil-gui .controller.number.hasSlider input{flex-shrink:0;margin-left:var(--spacing);min-width:var(--slider-input-min-width);width:var(--slider-input-width)}.lil-gui .controller.number .slider{background-color:var(--widget-color);border-radius:var(--widget-border-radius);cursor:ew-resize;height:var(--widget-height);overflow:hidden;padding-right:var(--slider-knob-width);touch-action:pan-y;width:100%}.lil-gui .controller.number .slider.active{background-color:var(--focus-color)}.lil-gui .controller.number .slider.active .fill{opacity:.95}.lil-gui .controller.number .fill{border-right:var(--slider-knob-width) solid var(--number-color);box-sizing:content-box;height:100%}.lil-gui-dragging .lil-gui{--hover-color:var(--widget-color)}.lil-gui-dragging *{cursor:ew-resize!important}.lil-gui-dragging.lil-gui-vertical *{cursor:ns-resize!important}.lil-gui .title{--title-height:calc(var(--widget-height) + var(--spacing)*1.25);-webkit-tap-highlight-color:transparent;text-decoration-skip:objects;cursor:pointer;font-weight:600;height:var(--title-height);line-height:calc(var(--title-height) - 4px);outline:none;padding:0 var(--padding)}.lil-gui .title:before{content:"▾";display:inline-block;font-family:lil-gui;padding-right:2px}.lil-gui .title:active{background:var(--title-background-color);opacity:.75}.lil-gui.root>.title:focus{text-decoration:none!important}.lil-gui.closed>.title:before{content:"▸"}.lil-gui.closed>.children{opacity:0;transform:translateY(-7px)}.lil-gui.closed:not(.transition)>.children{display:none}.lil-gui.transition>.children{overflow:hidden;pointer-events:none;transition-duration:.3s;transition-property:height,opacity,transform;transition-timing-function:cubic-bezier(.2,.6,.35,1)}.lil-gui .children:empty:before{content:"Empty";display:block;font-style:italic;height:var(--widget-height);line-height:var(--widget-height);margin:var(--spacing) 0;opacity:.5;padding:0 var(--padding)}.lil-gui.root>.children>.lil-gui>.title{border-width:0;border-bottom:1px solid var(--widget-color);border-left:0 solid var(--widget-color);border-right:0 solid var(--widget-color);border-top:1px solid var(--widget-color);transition:border-color .3s}.lil-gui.root>.children>.lil-gui.closed>.title{border-bottom-color:transparent}.lil-gui+.controller{border-top:1px solid var(--widget-color);margin-top:0;padding-top:var(--spacing)}.lil-gui .lil-gui .lil-gui>.title{border:none}.lil-gui .lil-gui .lil-gui>.children{border:none;border-left:2px solid var(--widget-color);margin-left:var(--folder-indent)}.lil-gui .lil-gui .controller{border:none}.lil-gui input{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:0;border-radius:var(--widget-border-radius);color:var(--text-color);font-family:var(--font-family);font-size:var(--input-font-size);height:var(--widget-height);outline:none;width:100%}.lil-gui input:disabled{opacity:1}.lil-gui input[type=number],.lil-gui input[type=text]{padding:var(--widget-padding)}.lil-gui input[type=number]:focus,.lil-gui input[type=text]:focus{background:var(--focus-color)}.lil-gui input::-webkit-inner-spin-button,.lil-gui input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.lil-gui input[type=number]{-moz-appearance:textfield}.lil-gui input[type=checkbox]{appearance:none;-webkit-appearance:none;border-radius:var(--widget-border-radius);cursor:pointer;height:var(--checkbox-size);text-align:center;width:var(--checkbox-size)}.lil-gui input[type=checkbox]:checked:before{content:"✓";font-family:lil-gui;font-size:var(--checkbox-size);line-height:var(--checkbox-size)}.lil-gui button{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:1px solid var(--widget-color);border-radius:var(--widget-border-radius);color:var(--text-color);cursor:pointer;font-family:var(--font-family);font-size:var(--font-size);height:var(--widget-height);line-height:calc(var(--widget-height) - 4px);outline:none;text-align:center;text-transform:none;width:100%}.lil-gui button:active{background:var(--focus-color)}@font-face{font-family:lil-gui;src:url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff")}@media (pointer:coarse){.lil-gui.allow-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}}@media (hover:hover){.lil-gui .controller.color .display:hover:before{border:1px solid #fff9;border-radius:var(--widget-border-radius);bottom:0;content:" ";display:block;left:0;position:absolute;right:0;top:0}.lil-gui .controller.option .display.focus{background:var(--focus-color)}.lil-gui .controller.option .widget:hover .display{background:var(--hover-color)}.lil-gui .controller.number .slider:hover{background-color:var(--hover-color)}body:not(.lil-gui-dragging) .lil-gui .title:hover{background:var(--title-background-color);opacity:.85}.lil-gui .title:focus{text-decoration:underline var(--focus-color)}.lil-gui input:hover{background:var(--hover-color)}.lil-gui input:active{background:var(--focus-color)}.lil-gui input[type=checkbox]:focus{box-shadow:inset 0 0 0 1px var(--focus-color)}.lil-gui button:hover{background:var(--hover-color);border-color:var(--hover-color)}.lil-gui button:focus{border-color:var(--focus-color)}}`),hk=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add(`autoPlace`),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty(`--width`,r+`px`),this.domElement.addEventListener(`keydown`,e=>e.stopPropagation()),this.domElement.addEventListener(`keyup`,e=>e.stopPropagation())}add(e,t,n,r,i){if(Object(n)===n)return new pk(this,e,t,n);let a=e[t];switch(typeof a){case`number`:return new fk(this,e,t,n,r,i);case`boolean`:return new ak(this,e,t);case`string`:return new mk(this,e,t);case`function`:return new dk(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new uk(this,e,t,n)}addFolder(t){return new e({parent:this,title:t})}load(e,t=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof dk||t._name in e.controllers&&t.load(e.controllers[t._name])}),t&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(e=>{if(!(e instanceof dk)){if(e._name in t.controllers)throw Error(`Cannot save GUI with duplicate property "${e._name}"`);t.controllers[e._name]=e.save()}}),e&&this.folders.forEach(e=>{if(e._title in t.folders)throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);t.folders[e._title]=e.save()}),t}open(e=!0){return this._closed=!e,this.$title.setAttribute(`aria-expanded`,!this._closed),this.domElement.classList.toggle(`closed`,this._closed),this}close(){return this.open(!1)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}openAnimated(e=!0){return this._closed=!e,this.$title.setAttribute(`aria-expanded`,!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+`px`,this.domElement.classList.add(`transition`);let n=e=>{e.target===this.$children&&(this.$children.style.height=``,this.domElement.classList.remove(`transition`),this.$children.removeEventListener(`transitionend`,n))};this.$children.addEventListener(`transitionend`,n);let r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle(`closed`,!e),requestAnimationFrame(()=>{this.$children.style.height=r+`px`})}),this}title(e){return this._title=e,this.$title.innerHTML=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}},_k=e=>{let{sim:t,rig:n}=e,r=new gk({title:`M1 調整面板`,width:290}),i=r.addFolder(`巨獸`);i.add({height:t.motion.tuning.height},`height`,80,400,10).name(`身高 m（會重新產生）`).onFinishChange(e=>{let t=new URL(location.href);t.searchParams.set(`h`,String(e)),location.href=t.href}),i.add(t.motion.tuning,`pace`,0,3,.05).name(`步行速度倍率`),i.add(t.motion.tuning,`shakeDeg`,.5,6,.1).name(`抖動角度 °`),i.add(t.motion.tuning,`shakeLoad`,.4,3,.05).name(`山頂抖動強度 g`),i.add(t.tremors,`enabled`).name(`會自己抖動`),i.add(t.tremors,`calmScale`,.5,3,.1).name(`平靜時間倍率`);for(let[e,n]of[[`聳肩`,`shoulders`],[`甩身`,`spine`],[`跺腳`,`stomp`],[`甩頭`,`head`]])i.add({go:()=>t.tremors.warn(n)},`go`).name(`立刻${e}`);let a=r.addFolder(`主角`);a.add(t.player,`rules`).name(`體力與滑落規則`),a.add(t.player,`speedScale`,1,8,.5).name(`移動速度倍率`),a.add(n,`lag`,.02,.8,.02).name(`鏡頭延遲 秒`),a.add(e,`autopilot`,{手動:`off`,自動亂爬:`wander`,自動通關:`summit`}).name(`自動駕駛`).listen(),a.add(e,`fps`).name(`每秒幀數`).decimals(0).listen().disable();let o=r.addFolder(`傳送`),s=(e,t)=>o.add({go:t},`go`).name(e);return s(Y?`沙漠起點`:`草原起點`,()=>e.goToPlains()),Y?(s(`後腿旁`,()=>e.goTo(70,0,-20)),s(`背上小屋`,()=>e.goTo(5,137,-30)),s(`巨角根部`,()=>e.goTo(0,106,84))):s(`前腿旁`,()=>e.goTo(70,0,88)),t.caves.list.forEach(t=>s(t.name,()=>e.goToCave(t))),s(Y?`角尖`:`山頂`,()=>e.goTo(E2[0],E2[1]+6,E2[2])),Y||s(`頭頂`,()=>e.goTo(0,110,135)),r.close(),r},vk=(e,t)=>{let{sim:n,view:r,renderer:a}=e;r.sync();let o=new il({vertexShader:`
      ${q.skinning_pars_vertex}
      varying float depth;
      void main() {
        vec3 transformed = position;
        ${q.skinbase_vertex}
        ${q.skinning_vertex}
        vec4 seen = modelViewMatrix * vec4(transformed, 1.);
        depth = -seen.z;
        gl_Position = projectionMatrix * seen;
      }`,fragmentShader:`varying float depth; void main(){ gl_FragColor = vec4(depth, 0., 0., 1.); }`}),s=new xs(n.surface.geometry,o);s.bind(r.skinMesh.skeleton,r.skinMesh.bindMatrix),s.frustumCulled=!1;let c=new _i;c.add(s);let l=new ar(1,1,{type:g,minFilter:i,magFilter:i}),u=new gu(-5e-4,5e-4,5e-4,-5e-4,.001,1),d=new Float32Array(4),f=a.getRenderTarget(),p=0,m=0;for(let e=0;e<t;e++){let e=Math.random()*.5,t=Math.random()*.5,r={tri:Math.floor(Math.random()*n.surface.triCount),b0:1-e-t,b1:e,b2:t},i=n.surface.point(r),o=n.surface.normal(r);u.position.copy(i).addScaledVector(o,.1),u.up.copy(Math.abs(o.y)>.9?new H(1,0,0):new H(0,1,0)),u.lookAt(i),a.setRenderTarget(l),a.clear(),a.render(c,u),a.readRenderTargetPixels(l,0,0,1,1,d);let s=Math.abs(d[0]-.1);p+=s,m=Math.max(m,s)}return a.setRenderTarget(f),l.dispose(),o.dispose(),{samples:t,meanMm:p/t*1e3,worstMm:m*1e3}},yk=`
  uniform sampler2D skyMap;
  vec3 sky(vec3 d) {
    vec3 c = airColor(d);
    float s = max(dot(d, SUN_DIR), 0.);
    // the sun is only ever a brighter place in the veil
    c += vec3(1., .90, .68) * (pow(s, 90.) * .14 + pow(s, 700.) * .30);

    vec4 torn = texture(noiseMap, d * vec3(5., 9., 5.) + time * .0006);
    vec2 uv = vec2(atan(d.x, d.z) / 6.2831853 + .5 + time * .00003, pow(max(asin(clamp(d.y, -1., 1.)) - .004, 0.) / 1.5708, .625));
    // finer edges than the picture holds
    uv += (torn.ra - .5) * vec2(.0011, .0034);
    vec3 cloud = textureLod(skyMap, uv, 0.).rgb;
    cloud *= smoothstep(0., .03, d.y) * mix(.50, 1., smoothstep(.02, .34, d.y));
    vec3 veil = airColor(normalize(vec3(d.x, max(d.y, 0.) * .35, d.z)));
    ${Y?`// dry air holds only high thin cloud, lit through and through
    c = mix(c, mix(veil, vec3(1., .955, .86), .55 + .45 * smoothstep(.05, .6, cloud.r)), smoothstep(.15, 1., cloud.b) * .46);`:`c = c * (1. - cloud.b) + cloud.r * mix(vec3(.96, .93, .86), vec3(1.06, .96, .78), s * s) * .80 + cloud.g * veil * vec3(.80, .85, .90);`}

    vec2 ring = normalize(d.xz);
    ${Y?`
    if (d.y < .16) for (int i = 0; i < 4; i++) {
      float f = float(i);
      float block = texture(noiseMap, vec3(ring * (.62 + f * .23), .2 + f * .29)).r + (texture(noiseMap, vec3(ring * (5.1 + f), .7)).r - .5) * .05;
      float table = smoothstep(.560, .572, block) * .62 + smoothstep(.635, .643, block) * .38;
      float h = (.092 - f * .020) * table + (.030 - f * .006) * texture(noiseMap, vec3(ring * (1.1 + f), .4)).r - .006;
      float beds = texture(noiseMap, vec3(ring * .8, d.y * 5.5 + f * .3)).r;
      vec3 rock = mix(vec3(.560, .375, .300), vec3(.720, .520, .395), smoothstep(.40, .60, beds));
      vec3 hill = mix(airColor(normalize(vec3(d.x, 0., d.z))), rock, .20 + f * .14);
      c = mix(c, hill, smoothstep(.0008, -.0008, d.y - h) * mix(.10, 1., smoothstep(-.002, h * .8 + .002, d.y)));
    }`:`if (d.y < .12) for (int i = 0; i < 4; i++) {
      float f = float(i);
      float ridge = texture(noiseMap, vec3(ring * (.42 + f * .33), .2 + f * .29)).r * .62 + texture(noiseMap, vec3(ring * (1.9 + f), .7)).r * .27 + texture(noiseMap, vec3(ring * (6.1 + f), .4)).a * .11;
      float h = (.115 - f * .026) * ridge - .014;
      vec3 hill = mix(airColor(normalize(vec3(d.x, 0., d.z))), vec3(.310, .385, .385), .10 + f * .085);
      // mist lies in the valleys between them
      c = mix(c, hill, smoothstep(.0009, -.0009, d.y - h) * mix(.55, 1., smoothstep(-.010, h, d.y)));
    }`}
    return c;
  }`,bk=`
  float peaks(vec2 ring, float seed, float scale) {
    float a = texture(noiseMap, vec3(ring * scale, seed)).r, b = texture(noiseMap, vec3(ring * scale * 2.7, seed + .3)).r;
    float c = texture(noiseMap, vec3(ring * scale * 7.9, seed + .6)).a, e = texture(noiseMap, vec3(ring * scale * 23., seed + .1)).a;
    float crest = 1. - abs(b * 2. - 1.);
    return smoothstep(.30, .85, a) * (.50 + .50 * crest) + (c - .5) * .16 + (e - .5) * .05;
  }
  vec3 sky(vec3 d) {
    vec3 c = airColor(d);
    vec2 ring = normalize(d.xz);
    // a cinnabar sun, printed flat and half drunk by the paper
    float s = acos(clamp(dot(d, SUN_DIR), -1., 1.));
    float grain = softNoise(d * 6.).a;
    c = mix(c, c * vec3(.93, .47, .33), smoothstep(.0405, .0375, s + (grain - .5) * .0016) * (.70 + .20 * texture(noiseMap, d * 6.).a));
    // ranges from far to near; each is darkest along its crest and dissolves before the next begins
    for (int i = 0; i < 5; i++) {
      float f = float(i);
      float h = mix(.335, .060, f / 4.) * peaks(ring, .11 + f * .173, .36 + f * .17) + mix(.045, -.010, f / 4.);
      float below = h - d.y;
      float body = smoothstep(-.0006, .0014, below) * exp(-max(below, 0.) * mix(11., 26., f / 4.));
      float strokes = texture(noiseMap, vec3(ring * 9., d.y * 7. + f * .3)).a;
      float drift = smoothstep(.36, .66, texture(noiseMap, vec3(ring * .9 + time * .0006, d.y * 3.2 + f * .21)).r);
      float tone = body * (.62 + .60 * strokes) * mix(1., .12, drift) * mix(.15, .30, f / 4.);
      c = wash(c, vec4(tone * .72, tone * .12 * f, 0., tone * 1.15));
    }
    return c;
  }`,xk=class{mesh;time={value:0};constructor(e,t){this.mesh=new us(new Cc(5e3,32,24),new il({side:1,depthWrite:!1,uniforms:{noiseMap:{value:e},skyMap:{value:t},time:this.time},vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform float time; varying vec3 vDir;
${u6}
${o6}
${Q?bk:yk}
        void main() { gl_FragColor = vec4(sky(normalize(vDir)), 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}update(e,t){this.time.value+=e,this.mesh.position.copy(t)}},Sk=460,Ck=95,wk=class{group=new ci;time={value:0};walker={value:new H};beds=[];planted=new H(1e6,0,0);constructor(e,t){let n=new il({transparent:!0,side:2,uniforms:{noiseMap:{value:e},time:this.time,walker:this.walker},vertexShader:`attribute float deep; varying float vDeep; varying vec3 vWorld; void main(){ vDeep = deep; vWorld = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.); }`,fragmentShader:`${u6}
${o6}
${l6}
${Ek}`});for(let r of yD){let i=new us(Tk(r),n);i.renderOrder=4,this.group.add(i),this.group.add(db(4,nO(r).map(e=>({at:new H(e.x,0,e.z),height:e.height,turn:e.turn,lean:.1})),e,t,this.time))}let r=new ol({vertexColors:!0});for(let e of[!0,!1])for(let t of[`pillar`,`barrel`,`paddle`,`rock`])for(let n=0;n<(t===`pillar`?3:1);n++){let i=new cc(cA[t](e,n),r,e?90:420);i.castShadow=e,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,this.beds.push({kind:t,variant:n,near:e,mesh:i}),this.group.add(i)}}update(e,t,n){if(this.time.value+=e,this.walker.value.copy(n),Math.hypot(t.x-this.planted.x,t.z-this.planted.z)<12)return;this.planted.copy(t);let r=[],i=Math.floor(t.x/21),a=Math.floor(t.z/21),o=Math.ceil(Sk/21);for(let e=i-o;e<=i+o;e++)for(let n=a-o;n<=a+o;n++){let i=eO(e,n),a=i?Math.hypot(i.x-t.x,i.z-t.z):1/0;i&&a<Sk&&r.push({c:i,far:a})}let s=new W,c=new pn,l=new H(0,1,0),u=new H,d=new H;for(let{kind:e,variant:t,near:n,mesh:i}of this.beds){i.count=0;for(let{c:a,far:o}of r){if(a.kind!==e||o<Ck!==n||e===`pillar`&&Math.floor(a.turn*10)%3!==t||i.count>=i.instanceMatrix.count)continue;let r=Math.min(1,(Sk-o)/60);i.setMatrixAt(i.count++,s.compose(u.set(a.x,a.y-.15,a.z),c.setFromAxisAngle(l,a.turn),d.setScalar(a.size*r)))}i.instanceMatrix.needsUpdate=!0}}},Tk=e=>{let t=[],n=[],r=[];for(let i=0;i<=7;i++)for(let a=0;a<=112;a++){let o=a/112*Math.PI*2,s=Math.cos(o),c=Math.sin(o),l=e.radius-bD(e,e.x+s*e.radius,e.z+c*e.radius),u=l*(1-(1-i/7)**1.6);if(t.push(e.x+s*u,.07,e.z+c*u),n.push(l-u),a&&i){let e=i*113+a;r.push(e-112-2,e-112-1,e-1,e-1,e-112-1,e)}}let i=new po;return i.setAttribute(`position`,new K(new Float32Array(t),3)),i.setAttribute(`deep`,new K(new Float32Array(n),1)),i.setIndex(r),i},Ek=`
  uniform float time; uniform vec3 walker; varying float vDeep; varying vec3 vWorld;
  void main() {
    vec3 toEye = cameraPosition - vWorld; float seen = length(toEye); vec3 V = toEye / seen;
    vec2 p = vWorld.xz;
    float calm = exp(-seen / 90.);
    vec2 a = texture(noiseMap, vec3(p / 5.3 + time * vec2(.012, .017), time * .021)).rg - .5, b = texture(noiseMap, vec3(p / 1.7 - time * vec2(.021, .013), time * .034)).ba - .5;
    vec2 slope = a * .16 + b * .10 * calm;
    // rings from wading feet
    vec2 off = p - walker.xz; float r = length(off);
    slope += off / max(r, .1) * cos(r * 9. - time * 7.) * exp(-r * .9) * .22 * step(walker.y, 1.);
    vec3 N = normalize(vec3(slope.x, 1., slope.y)), R = reflect(-V, N);
    float slant = .04 + .96 * pow(1. - max(dot(N, V), 0.), 5.);
    float deep = smoothstep(0., 9., vDeep), sun = max(dot(R, SUN_DIR), 0.);
    ${Q?`
    float wave = smoothstep(.55, .75, texture(noiseMap, vec3(p.x / 3., p.y / 14., time * .02)).r);
    vec3 c = wash(PAPER, vec4(.06 + .14 * wave, .30 * (1. - deep), 0., .22 + .50 * deep + .16 * wave));`:`
    vec3 c = mix(mix(vec3(.46, .56, .42), vec3(.16, .46, .46), smoothstep(0., .30, deep)), vec3(.045, .245, .300), deep);
    c = mix(c, airColor(normalize(vec3(R.x, abs(R.y) + .02, R.z))), clamp(slant * 1.15, 0., .92));
    c += vec3(1., .93, .75) * (pow(sun, 420.) * .9 + pow(sun, 40.) * .10);`}
    float keep = exp(-fogDepth(-toEye, cameraPosition.y));
    gl_FragColor = vec4(mix(airColor(-V), c, keep), smoothstep(.02, .9, vDeep) * .94);
  }`,eA=(e,t,n)=>new G(e,t,n),tA=eA(.03,.085,.045),nA=eA(.19,.3,.13),rA=eA(.33,.39,.19),iA=eA(.72,.12,.2),aA=eA(.85,.52,.1),oA=eA(.85,.78,.62),sA=e=>Math.abs(Math.sin(e*57.3+4.1)*43758.5453%1),cA={pillar:(e,t)=>{let n=new o3,r=e?22:8,i=e?9:5,a=Array.from({length:i+1},(e,n)=>{let r=n/i;return[.012*Math.sin(r*4+t),r<.5?r*1.7-.02:.83+(r-.5)*.34,0,.062*(.88+.22*Math.sin(r*2.6))*Math.sqrt(Math.max(.02,1-Math.max(0,(r-.62)/.38)**2.2))]});n.tube(a,r,tA,nA,e);let o=[[2,.4],[3,.55],[1,.33]][t][0];for(let r=0;r<o;r++){let i=r*2.5+t*1.1,a=.34+.13*r+.05*t,o=.26+.12*sA(r+t*5),s=.135+.03*sA(r+9),c=Math.cos(i),l=Math.sin(i),u=[[.02,0,.032],[.08,.004,.04],[s*.92,.03,.043],[s,.09,.044],[s*1.01,.09+o*.55,.045],[s,.09+o*.88,.034],[s,.09+o,.006]];if(n.tube(u.map(([e,t,n])=>[c*e,a+t,l*e,n]),e?16:6,tA,nA,e),e)for(let e=0;e<4;e++)n.ball(c*s+.016*Math.cos(e*1.6),a+.09+o,l*s+.016*Math.sin(e*1.6),.01,.013,.01,0,oA,oA,5,3)}if(e)for(let e=0;e<7;e++)n.ball(a.at(-1)[0]+.024*Math.cos(e*.9),.995,.024*Math.sin(e*.9),.012,.016,.012,0,oA,oA,5,3);return n.build()},barrel:e=>{let t=new o3;for(let[n,r,i]of[[0,0,.52],[.68,.16,.36],[-.34,.62,.3],[.22,-.66,.26]]){let a=e?8:4;if(t.tube(Array.from({length:a+1},(e,t)=>{let o=-.35+t/a*1.92;return[n,i*.95*(Math.sin(o)+.34),r,Math.max(.01,i*Math.cos(o))]}),e?26:8,tA,rA,e,.86),e)for(let e=0;e<9;e++)t.ball(n+i*.27*Math.cos(e*.7),i*1.26,r+i*.27*Math.sin(e*.7),i*.075,i*.11,i*.075,0,aA,aA,5,3)}return t.build()},paddle:e=>{let t=new o3,n=e?10:6,r=e?7:4;return[[0,.22,0,.17,.24,.3],[.13,.5,.05,.13,.18,.9],[-.15,.47,-.04,.14,.19,-.3],[.23,.74,.12,.1,.14,1.6],[.03,.78,-.02,.11,.15,.2],[-.27,.7,-.1,.1,.14,-.9],[-.1,.76,.08,.09,.13,1.2],[.4,.18,.16,.15,.2,1.3],[.5,.42,.12,.11,.15,.4],[-.36,.16,.22,.13,.18,2.2]].forEach(([i,a,o,s,c,l],u)=>{if(t.ball(i,a,o,s,c,.036,l,nA,rA,n,r,.12*Math.sin(u*2)),e&&u>2&&u!==7)for(let e=-1;e<=1;e++)t.ball(i+Math.cos(l)*e*s*.6,a+c*(1-.18*e*e),o-Math.sin(l)*e*s*.6,.02,.032,.02,0,iA,iA,5,4)}),t.build()},rock:e=>{let t=new o3,n=eA(.23,.115,.06),r=eA(.56,.36,.215);t.ball(0,.22,0,.74,.62,.58,.4,n,r,e?9:6,e?6:4).ball(.58,.06,.34,.4,.36,.34,1.2,n,r,7,4).ball(-.52,.04,.46,.27,.24,.3,2.1,n,r,6,4);let i=t.build(),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e),r=a.getZ(e),i=1+.16*Math.sin(t*7.1+n*3.3)*Math.sin(r*6.3-n*4.7);a.setXYZ(e,t*i,Math.round(n*9)/9*.6+n*.4,r*i)}let o=i.toNonIndexed();return o.computeVertexNormals(),o}},lA=Q?[{area:44,count:3600,height:[.26,.6],leaf:`grass`,from:16},{area:150,count:2600,height:[.45,.85],leaf:`meadow`,from:16}]:[{area:25,count:12100,height:[.17,.38],leaf:`grass`,from:16},{area:110,count:14400,height:[.3,.56],leaf:Y?`grass`:`meadow`,from:16},{area:460,count:12100,height:[.6,1],leaf:Y?`grass`:`meadow`,from:16}],uA=`
  uniform sampler2D duneMap;
  float rise(vec2 p) { return texture2D(duneMap, ((p - vec2(${xD.x}., ${xD.z}.)) / ${xD.cell}. + .5) / ${xD.across+1}.).r; }
  float lushAt(vec2 p, float dry) { return smoothstep(40., 7., dry + (texture(noiseMap, vec3(p / 47., .6)).r - .5) * 46.); }
  vec3 meadow(vec2 p) {
    vec4 wide = texture(noiseMap, vec3(p / 420., .1)), patchy = texture(noiseMap, vec3(p / 47., .6));
    vec3 c = mix(vec3(.430, .262, .130), vec3(.610, .420, .235), smoothstep(.25, .8, wide.r * .6 + patchy.r * .4));
    c = mix(c, vec3(.400, .205, .100), smoothstep(.55, .85, wide.a * .7 + patchy.g * .3) * .42);
    float dry = shoreAt(p);
    vec3 turf = mix(vec3(.098, .142, .045), vec3(.215, .235, .080), smoothstep(.3, .7, patchy.a));
    c = mix(c, turf, lushAt(p, dry) * .88);
    return c * mix(.42, 1., smoothstep(-.4, 3.2, dry));
  }`,dA=`
  uniform float time;
  float gustAt(vec2 p) {
    return texture(noiseMap, vec3(p.x / 190. + time * .012, p.y / 120. + time * .021, .35)).r;
  }
  ${Y?oO+uA:`vec3 meadow(vec2 p) {
    vec4 wide = texture(noiseMap, vec3(p / 420., .1)), patchy = texture(noiseMap, vec3(p / 47., .6));
    vec3 c = mix(vec3(.104, .138, .066), vec3(.212, .214, .108), smoothstep(.25, .8, wide.r * .6 + patchy.r * .4));
    c = mix(c, vec3(.092, .124, .062), smoothstep(.50, .8, patchy.a) * .6);
    c = mix(c, vec3(.268, .212, .120), smoothstep(.62, .9, wide.a * .7 + patchy.g * .3) * .7);
    return c * (.86 + .5 * smoothstep(.45, .85, gustAt(p)));
  }`}`,fA=`varying float vTip; varying vec3 vTone; varying float vLuck; varying vec2 vLeaf;`,pA=`
  attribute vec4 tuft; uniform vec3 centre, eye, walker; uniform float area, above; uniform vec2 tall, from; ${fA}${o6}${dA}
  void main() {
    // the same few thousand tufts are laid out again around the viewer wherever they go
    vec2 off = mod(tuft.xy - centre.xz, area) - area * .5, at = centre.xz + off;
    float edge = max(abs(off.x), abs(off.y)) / (area * .5), seen = distance(at, eye.xz);
    float size = smoothstep(1., .80, edge) * smoothstep(from.x, from.y, seen) ${Q?`* smoothstep(62., 24., seen)`:``}
      // looked down on from high up a tuft is only a dot, so the painted ground takes over
      * smoothstep(above, above * .36, eye.y);
    // seen at a slant the far ones stand behind each other, so fewer and broader ones do
    float share = mix(1.1, ${Q?`1.1`:`.36`}, smoothstep(from.y * .5 + area * .06, area * .52, seen)), crowd = fract(tuft.w * 13.7 + tuft.z * 3.1);
    size *= smoothstep(crowd - .10, crowd, share) * (1. + .35 * (1.1 - share));
    ${Y?`// thick by the water, elsewhere a dry tuft here and there
    float dry = shoreAt(at), lush = lushAt(at, dry), straw = step(fract(tuft.w * 91.7 + tuft.z), .035 * smoothstep(.42, .60, texture(noiseMap, vec3(at / 61., .8)).r));
    straw *= smoothstep(120., 70., seen);
    size *= smoothstep(.0, .6, dry) * max((1. + .5 * smoothstep(20., 60., seen)) * smoothstep(fract(tuft.w * 37.1), fract(tuft.w * 37.1) + .1, lush) * (1. + .9 * smoothstep(5., .5, dry)), straw * .9);`:``}
    if (size < .02) { gl_Position = vec4(2., 2., 2., 1.); return; }
    float patchy = texture(noiseMap, vec3(at / 47., .6)).r;
    size *= mix(tall.x, tall.y, tuft.w * tuft.w * .6 + patchy * .5) * mix(.60, 1.20, smoothstep(.30, .70, texture(noiseMap, vec3(at / 8.5, .3)).r));
    float c = cos(tuft.z), s = sin(tuft.z);
    vec3 p = vec3(position.x * c - position.z * s, position.y, position.x * s + position.z * c) * size;
    float gust = gustAt(at), up = position.y * position.y * .8;
    p.xz += vec2(.42, .72) * up * (.06 + .85 * gust * gust + .05 * sin(time * 3.1 + tuft.z * 9. + at.x * .7)) * size;
    // feet part the grass
    vec2 aside = at - walker.xz;
    float pressed = smoothstep(1.05, .15, length(aside)) * step(walker.y, 1.);
    p.xz += normalize(aside + 1e-4) * pressed * position.y * .30;
    p.y *= 1. - .55 * pressed;
    p.y -= .04 * size;
    p.xz += at;
    ${Y?`p.y += rise(at);`:``}
    vec4 mv = viewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    vTip = position.y; vLuck = tuft.w; vLeaf = uv;
    vec3 fromEye = p - cameraPosition;
    haze(fromEye);
    // a blade is lit like the ground it grows from, and shines when the sun is behind it
    const vec3 UP = vec3(0., 1., 0.);
    float through = pow(max(dot(fromEye / vSeen, SUN_DIR), 0.), 4.);
    vLight = sunlight(p, UP, -mv.z) * (1. + ${Q?`0.`:`1.5`} * through * smoothstep(.1, .9, vTip)) + skylight(UP);
    vTone = ${Q?`vec3(1.)`:`meadow(at) * mix(vec3(.88, .98, .86), vec3(1.18, 1.05, .92), tuft.w) * (.30 + .92 * smoothstep(0., .9, vTip))`};
    ${Y&&!Q?`vTone = mix(vTone, vec3(.40, .31, .15) * (.5 + .6 * vTip), straw * (1. - lush)); vTone = mix(meadow(at), vTone, smoothstep(.0, .55, vTip));`:``}
  }`,mA=`${fA}${S6}
  void main() {
    vec3 l = leaf(vLeaf);
    if (l.z < .02) discard;
    ${Q?`
    float lit = dot(vLight, vec3(.33));
    // a few wet strokes among many dry ones, all of them giving way to blank paper
    float wet = step(.78, fract(vLuck * 7.3)), thin = fract(vLuck * 3.7), far = exp(-vSeen / 34.);
    vec4 pigment = vec4(mix(.10 + .30 * thin, .95, wet) * (1.15 - .65 * vTip), mix(.75 - .35 * thin, .10, wet), .14 * thin, .10 + .2 * (1. - smoothstep(.1, .9, lit)));
    gl_FragColor = vec4(hazed(wash(PAPER, pigment * far * smoothstep(-.02, .28, vTip))), l.z * .92);`:`
    vec3 c = mix(vTone * (.42 + 1.30 * l.x), vec3(.42, .36, .22), l.y * .75 * exp(-vSeen / 70.));
    gl_FragColor = vec4(hazed(toDisplay(c * vLight)), l.z);`}
  }`,hA=`
  float seen = length(vViewPosition);
  vec4 fine = texture2D(mossMap, vGround / 2.9), tufty = texture2D(mossMap, vGround / 11.), broad = texture2D(mossMap, vGround / 53. + .4);
  float near = smoothstep(70., 12., seen), mid = smoothstep(420., 60., seen);
  float thatch = .5 + (fine.a - .5) * .9 * near + (tufty.a - .5) * .9 * mid + (broad.a - .5) * .7;
  // in the shade of the blades that stand on it, as long as they are drawn
  float under = smoothstep(26., 7., seen) * smoothstep(${lA[0].from.toFixed(1)}, ${(lA[0].from*.36).toFixed(1)}, eye.y);
  diffuseColor.rgb = meadow(vGround) * (.34 + 1.05 * thatch) * (1. - .52 * under);
  vec2 lie = (fine.xy - .5) * near * 1.1 + (tufty.xy - .5) * mid * .9 + (broad.xy - .5) * .8;`,gA=`
  float seen = length(vViewPosition);
  vec4 fine = texture2D(mossMap, vGround / 1.7), broad = texture2D(mossMap, vGround / 53. + .4);
  float dry = shoreAt(vGround), lush = lushAt(vGround, dry), bare = 1. - lush;
  vec4 bend = texture(noiseMap, vec3(vGround / 31., .2)), sway = texture(noiseMap, vec3(vGround / 7., .5));
  const vec2 WIND = vec2(.903, .430);
  float along = dot(vGround, WIND), small = along * 13. + bend.r * 34. + sway.r * 7., large = along * 1.55 + bend.a * 17. + sway.a * 2.;
  float near = smoothstep(48., 8., seen) * bare, mid = smoothstep(260., 40., seen) * bare;
  float calm = smoothstep(.34, .62, bend.a);
  diffuseColor.rgb = meadow(vGround) * (1. + (fine.a - .5) * .34 * smoothstep(30., 6., seen)) * (.90 + .24 * broad.a)
    * (1. + near * calm * .16 * sin(small + 1.2) + mid * .07 * sin(large + 1.2));
  vec2 lie = WIND * (cos(small) * .42 * near * calm + cos(large) * .17 * mid) + (fine.xy - .5) * .30 * smoothstep(20., 4., seen) - vDune.xz / vDune.y;`,_A=`
  float seen = length(vViewPosition);
  diffuseColor.rgb = vec3(1.);`,vA=`
  float lit = dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3(.33));
  float shade = 1. - smoothstep(.35, .95, lit);
  vec4 wide = texture(noiseMap, vec3(vGround / 310., .1)), mid = texture(noiseMap, vec3(vGround / 61., .6));
  ${Y?`float lush = lushAt(vGround, shoreAt(vGround));`:``}
  float level = texture2D(brushMap, vGround * vec2(.011, .034)).a, stroke = texture2D(brushMap, vGround / vec2(17., 9.)).a;
  // a shadow is laid in with the side of a dry brush, so the sheet shows through in level streaks
  shade *= mix(1., mix(.12, .80, smoothstep(.38, .66, level * .65 + mid.a * .35)), smoothstep(5., 30., seen));
  float pool = smoothstep(.42, .80, wide.r * .55 + mid.r * .45), dry = smoothstep(.55, .85, level * .6 + wide.a * .4);
  gl_FragColor = vec4(wash(PAPER, vec4(.05 * dry + .10 * pool * stroke + shade * .26, ${Y?`lush * (.35 + .5 * stroke) + shade * .06, .20 + .34 * pool * level + .10 * stroke`:`.10 * pool + .30 * pool * stroke + shade * .10, .10 * (1. - pool) * level`}, .05 * pool + shade * .34)
    * mix(.35, 1., smoothstep(420., 30., seen))), 1.);`,yA=class{group=new ci;fixed=new ci;ground;time={value:0};eye={value:new H};walker={value:new H};centres=[];constructor(e,t,n){let r={noiseMap:{value:e},mossMap:{value:t.moss},brushMap:{value:t.brush},leafMap:{value:n},time:this.time,eye:this.eye,walker:this.walker};Y&&(r.duneMap={value:xA()});let i=bA(r);if(this.ground=new us(new Sc(9e3,9e3).rotateX(-Math.PI/2),i),this.ground.receiveShadow=!0,this.ground.renderOrder=2,this.group.add(this.ground),Y){this.ground.geometry.translate(0,-.3,0);let e=new ci;for(let t of SA()){let n=new us(t,i);n.receiveShadow=!0,n.renderOrder=2,e.add(n)}this.fixed.add(e)}lA.forEach((e,t)=>{let n={value:new H,ahead:e.area*.32},i=t?lA[t-1].area*.44:1.3;this.centres.push(n);let a=new us(CA(e),eb(`grass`,{...r,centre:n,area:{value:e.area},tall:{value:e.height},from:{value:[i*.5,i]},above:{value:e.from}},pA,mA));a.frustumCulled=!1,a.receiveShadow=!0,a.renderOrder=t-lA.length,this.group.add(a)})}update(e,t,n,r){this.time.value+=e,this.eye.value.copy(t),this.walker.value.copy(r),Y&&(this.eye.value.y-=TD(t.x,t.z),this.walker.value.y-=TD(r.x,r.z));let i=Math.hypot(n.x,n.z)||1;for(let e of this.centres)e.value.set(t.x+n.x/i*e.ahead,0,t.z+n.z/i*e.ahead);this.ground.position.set(t.x,0,t.z),this.group.children.forEach((e,t)=>e.visible=t===0||this.eye.value.y<lA[t-1].from)}},bA=e=>{let t=new ol;return Q&&(t.defines={PAINTED:``}),t.customProgramCacheKey=()=>`ground`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vGround; varying vec3 vDune;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGround = (modelMatrix * vec4(position, 1.)).xz; vDune = normal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vGround; varying vec3 vDune; uniform sampler2D mossMap, brushMap; uniform vec3 eye;${o6}${dA}`).replace(`#include <color_fragment>`,Q?_A:Y?gA:hA),t.fragmentShader=Q?t.fragmentShader.replace(`#include <opaque_fragment>`,vA):t.fragmentShader.replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(normalize(vec3(-lie.x, 1., -lie.y)), 0.)).xyz);`)},t},xA=()=>{let e=xD.across+1,t=new Cs(Uint16Array.from(wD(),e=>xa.toHalfFloat(e)),e,e,ee,_);return t.minFilter=t.magFilter=s,t.needsUpdate=!0,t},SA=()=>{let e=wD(),t=xD.across+1,n=[],r=(n,r)=>e[Math.min(t-1,Math.max(0,r))*t+Math.min(t-1,Math.max(0,n))];for(let e=0;e<xD.across;e+=40)for(let t=0;t<xD.across;t+=40){let i=[],a=[],o=[];for(let n=0;n<=40;n++)for(let s=0;s<=40;s++){let c=t+s,l=e+n,u=new H(r(c-1,l)-r(c+1,l),2*xD.cell,r(c,l-1)-r(c,l+1)).normalize();if(i.push(xD.x+c*xD.cell,r(c,l),xD.z+l*xD.cell),a.push(u.x,u.y,u.z),s===40||n===40)continue;let d=n*41+s,f=d+40+1;o.push(d,f,d+1,d+1,f,f+1)}let s=new po;s.setAttribute(`position`,new K(new Float32Array(i),3)),s.setAttribute(`normal`,new K(new Float32Array(a),3)),s.setIndex(o),n.push(s)}return n},CA=({area:e,count:t,leaf:n})=>{let r=[],i=[],a=[];for(let e=0;e<2;e++){let t=e*1.75,o=r.length/3;for(let e=0;e<=3;e++)for(let s of[0,1]){let c=e/3,l=(s-.5)*1.5;if(r.push(Math.cos(t)*l,c*1.05,Math.sin(t)*l),i.push(v6[n][0]+y6[0]*(.006+.988*s),v6[n][1]+y6[1]*(.004+b6*c)),e&&s){let t=o+e*2+1;a.push(t-3,t-2,t-1,t-1,t-2,t)}}}let o=new yu;o.setAttribute(`position`,new K(new Float32Array(r),3)),o.setAttribute(`uv`,new K(new Float32Array(i),2)),o.setAttribute(`normal`,new K(new Float32Array(r.map((e,t)=>+(t%3==1))),3)),o.setIndex(a);let s=12345,c=()=>(((s=Math.imul(s^s>>>15,739982445)+0x9e3779b9)^s>>>13)>>>0)/4294967296,l=Math.floor(Math.sqrt(t)),u=new Float32Array(l*l*4);for(let t=0;t<l*l;t++)u.set([(t%l+c()*1.6-.3)*(e/l),(Math.floor(t/l)+c()*1.6-.3)*(e/l),c()*Math.PI*2,c()],t*4);return o.setAttribute(`tuft`,new ec(u,4)),o.instanceCount=l*l,o},wA=new W,TA=new W,EA=new H,ej=new H,tj=new H,nj=[new H,new H,new H,new H],rj=[new H,new H,new H,new H],ij=[new H,new H,new H,new H,new H,new H,new H,new H],aj=2,oj=.1,sj=class extends su{constructor(){super(new gu(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=[,,,].fill(0),this._cascadeData=[],this._viewportCount=aj,this._frameExtents.set(2,1);for(let e=0;e<aj;e++)this._cameras.push(new gu),this._matrices.push(new W),this._frustums.push(new fc),this._cascadeData.push(new rr);for(;this._viewports.length<aj;)this._viewports.push(new rr)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),r=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let e=0;e<aj;e++)this._viewports[e].set(e+n,r,1-2*n,1-2*r);let i=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*r),o=Math.min(i,a),s=this.camera,c=t.near,l=Math.max(c+1e-6,Math.min(s.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let e=1;e<aj;e++){let t=e/aj,n=c+(l-c)*t,r=c>0?c*(l/c)**+t:n;u[e]=(n+r)*.5}u[aj]=l,EA.setFromMatrixPosition(e.matrixWorld).negate().normalize(),ej.set(0,1,0),Math.abs(ej.dot(EA))>.99&&ej.set(0,0,1),wA.lookAt(tj.set(0,0,0),EA,ej),TA.copy(wA).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===2001?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let e=0;e<4;e++){let n=e===0||e===1?1:-1,r=e===0||e===3?1:-1,i=nj[e].set(n,r,d).applyMatrix4(f),a=rj[e];t.isPerspectiveCamera===!0?a.copy(i).multiplyScalar(l/c):a.set(i.x,i.y,-l),i.applyMatrix4(TA),a.applyMatrix4(TA),p=Math.max(p,i.z,a.z)}p+=l;let m=s.near;for(let e=0;e<aj;e++){let t=e===0?u[0]:this._cascadeData[e-1].z,n=u[e+1],r=n-oj*(n-u[e]);this._cascadeData[e].set(e===0?-1e10:t,n,r,0);let d=(t-c)/(l-c),f=(n-c)/(l-c);tj.set(0,0,0);for(let e=0;e<4;e++)ij[e*2].lerpVectors(nj[e],rj[e],d),ij[e*2+1].lerpVectors(nj[e],rj[e],f),tj.add(ij[e*2]).add(ij[e*2+1]);tj.multiplyScalar(1/8);let h=0,g=1/0;for(let e=0;e<8;e++)h=Math.max(h,ij[e].distanceToSquared(tj)),g=Math.min(g,ij[e].z);let _=Math.sqrt(h);if(o>1){_/=1-1/o;let e=2*_/i,t=2*_/a;tj.x=Math.round(tj.x/e)*e,tj.y=Math.round(tj.y/t)*t}tj.z=p+m,tj.applyMatrix4(wA);let v=this._cameras[e];v.position.copy(tj),v.quaternion.setFromRotationMatrix(wA),v.left=-_,v.right=_,v.top=_,v.bottom=-_,v.near=m,v.far=p-g+2*m,v.coordinateSystem=s.coordinateSystem,v._reversedDepth=s.reversedDepth,v.updateProjectionMatrix(),v.updateMatrixWorld(),this._updateMatrix(v,this._matrices[e],this._frustums[e],this._viewports[e])}}},cj=class extends nu{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.shadow=new sj}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}},lj=24,uj=700,dj=class extends sj{beast=new H;reach=215;updateMatrices(e,t){if(!t)return;let n=this,r=3/this.mapSize.x;n._viewports.slice(0,2).forEach((e,t)=>e.set(t+r,r,1-2*r,1-2*r));let i=new H().setFromMatrixPosition(e.matrixWorld).normalize(),a=new W().lookAt(i,new H,new H(0,1,0)),o=Math.tan(t.fov*Math.PI/360),s=Math.hypot(o,o*t.aspect),c=lj*.62,l=Math.hypot(9.120000000000001,lj*s);this.aim(n,0,a,t.getWorldDirection(new H).multiplyScalar(c).add(t.position),l,uj,l),this.aim(n,1,a,this.beast,this.reach,this.reach*2,this.reach*4),n._cascadeData[0].set(-1e10,lj,lj*.8,0),n._cascadeData[1].set(lj*.8,1e10,9e9,0)}aim(e,t,n,r,i,a,o){let s=2*i/this.mapSize.x,c=r.clone().applyMatrix4(n.clone().transpose());c.x=Math.round(c.x/s)*s,c.y=Math.round(c.y/s)*s,c.z+=a;let l=e._cameras[t];l.position.copy(c.applyMatrix4(n)),l.quaternion.setFromRotationMatrix(n),l.left=l.bottom=-i,l.right=l.top=i,l.near=0,l.far=a+o,l.updateProjectionMatrix(),l.updateMatrixWorld(),e._updateMatrix(l,e._matrices[t],e._frustums[t],e._viewports[t])}},fj=class extends cj{shadow=new dj},pj=matchMedia(`(pointer: coarse)`).matches?2048:3072,mj=class{sun=Y?new fj(0xffdfb2,4.9):new fj(0xffd9a0,4.6);sky;meadow;oases;constructor(e,t,n,r){e.fog=new gi(0xffffff,1),e.add(Y?new ru(0xc2d8e4,0xc08a52,2.5):new ru(0xc6d2d2,9668704,2.55));let i=new vu(0xa9bfc9,.85);Y?i.position.set(-.8,.35,.5):i.position.set(.75,.45,.6),e.add(i),this.sun.position.copy(i6),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(pj,pj),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,this.sky=new xk(t,n.sky),this.meadow=new yA(t,n,r),e.add(this.sun,this.sky.mesh,this.meadow.group,this.meadow.fixed),Y&&(this.oases=new wk(t,r),e.add(this.oases.group))}follow(e,t,n,r,i){this.sky.update(e,t.position),this.meadow.update(e,t.position,t.getWorldDirection(new H),n),this.oases?.update(e,t.position,n),this.sun.shadow.beast.set(r.x,i*.4,r.z),this.sun.shadow.reach=i}},hj=()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,2,32,32,32);return n.addColorStop(0,`rgba(20,28,20,.55)`),n.addColorStop(1,`rgba(20,28,20,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new us(new xc(.55,24),new ol({map:new gc(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}))},gj=64,_j=()=>{let e=new Uint8Array(gj**3*4),t=[bj(4,1),bj(8,2),bj(16,3)],n=[bj(16,4),bj(32,5)],r=Array.from({length:4},(e,t)=>yj(512,10+t)),i=0;for(let a=0;a<gj;a++)for(let o=0;o<gj;o++)for(let s=0;s<gj;s++){let c=s/gj,l=o/gj,u=a/gj,d=t[0](c,l,u)*.57+t[1](c,l,u)*.29+t[2](c,l,u)*.14,f=n[0](c,l,u)*.6+n[1](c,l,u)*.4,p=c*8,m=l*8,h=u*8,g=Math.floor(p),_=Math.floor(m),v=Math.floor(h),y=9,b=9,x=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let i=(g+n+8)%8+(_+t+8)%8*8+(v+e+8)%8*8*8,a=g+n+r[0][i]-p,o=_+t+r[1][i]-m,s=v+e+r[2][i]-h,c=a*a+o*o+s*s;c<y?(b=y,y=c,x=r[3][i]):c<b&&(b=c)}e[i++]=vj(d)*255,e[i++]=x*255,e[i++]=Math.min(1,Math.sqrt(b)-Math.sqrt(y))*255,e[i++]=vj(f)*255}let a=new sr(e,gj,gj,gj);return a.format=T,a.wrapS=a.wrapT=a.wrapR=Tc,a.magFilter=s,a.minFilter=l,a.generateMipmaps=!0,a.needsUpdate=!0,a},vj=e=>Math.min(1,Math.max(0,(e-.5)*1.7+.5)),yj=(e,t)=>{let n=new Float32Array(e),r=t*7919+1;for(let t=0;t<e;t++)r=Math.imul(r^r>>>15,739982445)+0x9e3779b9,n[t]=((r^r>>>13)>>>0)/4294967296;return n},bj=(e,t)=>{let n=yj(e**3,t),r=(t,r,i)=>n[t%e+r%e*e+i%e*e*e],i=e=>e*e*(3-2*e);return(t,n,a)=>{let o=t*e,s=n*e,c=a*e,l=Math.floor(o),u=Math.floor(s),d=Math.floor(c),f=i(o-l),p=i(s-u),m=i(c-d),h=(e,t)=>r(l,e,t)*(1-f)+r(l+1,e,t)*f,g=e=>h(u,e)*(1-p)+h(u+1,e)*p;return g(d)*(1-m)+g(d+1)*m}},xj=`
  uniform sampler2D colour, depth, soft; uniform vec2 size, lens; uniform vec3 sun; uniform float time; varying vec2 at;
  float eyeDepth(vec2 p) { float d = texture2D(depth, p).r; return lens.x * lens.y / (lens.y - d * (lens.y - lens.x)); }
  float hash(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
  /** A small picture read through a cubic filter: plain filtering shows its squares as edges in the sky. */
  vec4 blurred(sampler2D picture, vec2 p, int level) {
    vec2 s = vec2(textureSize(picture, level)), q = p * s - .5, f = fract(q), b = q - f, g = 1. - f;
    vec2 w0 = g * g * g / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6., w3 = f * f * f / 6., w2 = 1. - w0 - w1 - w3;
    vec2 m = w0 + w1, n = w2 + w3, lo = (b - .5 + w1 / m) / s, hi = (b + 1.5 + w3 / n) / s;
    float l = float(level);
    return (textureLod(picture, lo, l) * m.x + textureLod(picture, vec2(hi.x, lo.y), l) * n.x) * m.y
      + (textureLod(picture, vec2(lo.x, hi.y), l) * m.x + textureLod(picture, hi, l) * n.x) * n.y;
  }`,Sj=`
  void main() {
    float shafts = 0.;
    if (sun.z > 0.) {
      const int STEPS = 22;
      vec2 stride = (sun.xy - at) * (.92 / float(STEPS)), p = at + stride * hash(gl_FragCoord.xy);
      float weight = 1., total = 0.;
      for (int i = 0; i < STEPS; i++) {
        vec2 q = clamp(p, 0., 1.);
        float s = dot(textureLod(colour, q, 3.).rgb, vec3(.3, .59, .11));
        shafts += s * smoothstep(.62, .98, s) * step(.99999, texture2D(depth, q).r) * weight;
        total += weight; weight *= .94; p += stride;
      }
      shafts *= sun.z / total;
    }
    gl_FragColor = vec4(blurred(colour, at, 4).rgb * .5 + blurred(colour, at, 6).rgb * .5, shafts);
  }`,Cj=`
  void main() {
    vec3 c = texture2D(colour, at).rgb;
    vec4 light = blurred(soft, at, 0);
    vec3 near = textureLod(colour, at, 2.5).rgb, wide = light.rgb;
    c += (c - near) * .22;
    c = mix(c, wide, .06) + wide * smoothstep(.52, 1.05, wide) * vec3(.27, .245, .20);
    c = 1. - (1. - c) * (1. - light.a * vec3(.52, .44, .31));
    // the eye opens up in the shade of the beast
    float level = dot(textureLod(colour, vec2(.5), 20.).rgb, vec3(.3, .59, .11));
    c = pow(c, vec3(mix(.73, 1., smoothstep(.22, .50, level))));
    // a printed look: firm middle, quiet colour, corners falling away
    c = mix(c, c * c * (3. - 2. * c), .32);
    c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, .94);
    vec2 v = (at - .5) * vec2(size.x / size.y, 1.);
    c *= 1. - .27 * smoothstep(.40, 1.10, length(v));
    c += (hash(gl_FragCoord.xy + fract(time) * 61.) - .5) * .018;
    gl_FragColor = vec4(c, 1.);
  }`,wj=`
  void main() {
    vec2 px = 1. / size;
    float scale = size.y / 900.;
    vec3 sheet = vec3(gl_FragCoord.xy / (scale * 900.), .37);
    vec4 fibre = texture(noiseMap, sheet * vec3(2.1, 2.1, 1.)), pressure = texture(noiseMap, sheet * 5.3 + .2);
    // the brush never follows an edge exactly
    vec2 p = at + (vec2(fibre.a, pressure.a) - .5) * px * scale * 3.2;
    vec3 c = texture2D(colour, p).rgb;

    // contour lines where one form passes in front of another, swelling and running dry
    float z = eyeDepth(p), reach = scale * mix(.7, 2.1, pressure.r);
    float jump = 0., solid = texture2D(colour, p).a;
    for (int i = 0; i < 4; i++) {
      float a = float(i) * .7854;
      vec2 o = vec2(cos(a), sin(a)) * px * reach;
      jump = max(jump, abs(1. / eyeDepth(p + o) + 1. / eyeDepth(p - o) - 2. / z) * z * z);
      solid = min(solid, min(texture2D(colour, p + o * 1.5).a, texture2D(colour, p - o * 1.5).a));
    }
    float line = smoothstep(.55 + z * .012, 1.6 + z * .045, jump) * smoothstep(.22, .50, pressure.r + .12) * exp(-z * .0021) * step(z, 2500.)
      // leaves and blades are strokes already and need no line round them
      * smoothstep(.975, .995, min(solid, textureLod(colour, p, 1.4).a));
    c *= 1. - line * vec3(.74, .72, .66);

    // pigment gathers at the rim of a wash
    vec3 soft = textureLod(colour, p, 2.2).rgb, wide = textureLod(colour, p, 4.).rgb;
    float gather = clamp(dot(soft - c, vec3(.4)), 0., 1.) + .5 * clamp(dot(wide - c, vec3(.33)), 0., 1.);
    c *= 1. - gather * .42;

    // the sheet itself
    float hair = texture(noiseMap, vec3(sheet.x * 9., sheet.y * 34., .5)).a * .5 + texture(noiseMap, vec3(sheet.x * 31., sheet.y * 8., .8)).a * .5;
    c *= .972 + .050 * hair + .018 * (fibre.r - .5);
    vec2 v = (at - .5) * vec2(size.x / size.y, 1.);
    c *= mix(vec3(1.), vec3(.955, .930, .875), smoothstep(.45, 1.05, length(v) + (fibre.r - .5) * .16));
    gl_FragColor = vec4(c, 1.);
  }`,Tj=5,Ej=class{renderer;target;soft=Q?null:new ar(4,4,{depthBuffer:!1});material;softMaterial;sheet;scene=new _i;camera=new gu(-1,1,1,-1,0,1);constructor(e,t){this.renderer=e,this.target=new ar(4,4,{samples:4,generateMipmaps:!0,minFilter:l,magFilter:s,depthTexture:new _c(4,4)});let n={colour:{value:this.target.texture},depth:{value:this.target.depthTexture},soft:{value:this.soft?.texture??null},noiseMap:{value:t},size:{value:new V},lens:{value:new V},sun:{value:new H},time:{value:0}},r=e=>new il({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:`varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`${u6}
${o6}
${xj}
${e}`});this.material=r(Q?wj:Cj),this.softMaterial=r(Sj),this.sheet=new us(new Sc(2,2),this.material),this.sheet.frustumCulled=!1,this.scene.add(this.sheet)}get tall(){return this.target.height}resize(e){let t=this.renderer.getDrawingBufferSize(this.material.uniforms.size.value);this.target.setSize(Math.round(t.x*e),Math.round(t.y*e)),this.soft?.setSize(Math.ceil(t.x/Tj),Math.ceil(t.y/Tj))}render(e,t,n){let{sun:r,lens:i,time:a}=this.material.uniforms;a.value+=n,i.value.set(t.near,t.far),t.updateMatrixWorld();let o=t.getWorldDirection(new H).dot(i6);r.value.copy(t.position).addScaledVector(i6,1e3).project(t),r.value.set(r.value.x*.5+.5,r.value.y*.5+.5,Math.max(0,Math.min(1,(o-.15)*2))),this.renderer.setRenderTarget(this.target),this.renderer.render(e,t),this.soft&&(this.sheet.material=this.softMaterial,this.renderer.setRenderTarget(this.soft),this.renderer.render(this.scene,this.camera),this.sheet.material=this.material),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)}},eM=.85,tM=.5,nM=class{share=1;mean=1/60;since=0;patience=8;before=0;stuck=!1;watch(e){return e>.25||(this.mean+=(e-this.mean)*.05,this.since+=e,this.since<1||this.stuck)?!1:this.mean>.02&&this.share>tM?this.before&&this.mean>this.before*.95?(this.stuck=!0,this.to(1)):(this.since<4&&(this.patience=Math.min(this.patience*2,240)),this.before=this.share<.8?this.mean:0,this.to(Math.max(tM,this.share*eM))):this.mean<1/56&&this.share<1&&this.since>this.patience&&(this.before=0,this.to(Math.min(1,this.share/eM)))}to(e){return this.share=e,this.since=0,this.mean=1/60,!0}},rM=new URL(`brush-CHmk2adD.webp`,import.meta.url).href,iM=new URL(`moss-CjRDA76V.webp`,import.meta.url).href,aM=new URL(`sky-DF1LmYi1.webp`,import.meta.url).href,oM=new URL(`stone-BnyJ8b0J.webp`,import.meta.url).href,sM=async()=>{let[e,t,n,r]=await Promise.all([cM(oM),cM(iM),cM(rM),cM(aM,1,3)]);return r.wrapT=Sl,{stone:e,moss:t,brush:n,sky:r}},cM=async(e,t=2,n=2)=>{let r=new Image;r.src=URL.createObjectURL(await t3(e)),await r.decode(),URL.revokeObjectURL(r.src);let i=document.createElement(`canvas`);i.width=r.width,i.height=r.height;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(r,0,0);let o=a.getImageData(0,0,r.width,r.height).data,c=r.width/t,u=r.height/n,d=new Uint8Array(c*u*4);for(let e=0;e<t*n;e++){let n=e%t*c,i=Math.floor(e/t)*u;for(let t=0;t<u;t++)for(let a=0;a<c;a++)d[((u-1-t)*c+a)*4+e]=o[((i+t)*r.width+n+a)*4]}let f=new Cs(d,c,u,T);return f.wrapS=f.wrapT=Tc,f.magFilter=s,f.minFilter=l,f.generateMipmaps=!0,f.anisotropy=8,f.needsUpdate=!0,f},lM=1/60,uM=1.5,dM=class{autopilot=`off`;paused=!1;renderer=new o_({powerPreference:`high-performance`});scene=new _i;sim;rig;view;avatar;traveller;noise=_j();world;post=new Ej(this.renderer,this.noise);pace=new nM;input;hud=new rk(()=>this.restart(),()=>void this.chooseLevel());gusts;sound;shadow=hj();wander=new pD;climber;last=performance.now();skin=null;skinAge=0;fps=60;constructor(e,t){let n=x6();this.world=new mj(this.scene,this.noise,e,n);let r=new URLSearchParams(location.search),i=Math.min(400,Math.max(80,Number(r.get(`h`))||i4.height));this.sim=new wO({...i4,height:i}),this.view=new T8(this.sim.motion,this.sim.surface,this.sim.forest,this.noise,e,n),this.avatar=new yE(this.sim.player,this.sim.surface),this.traveller=new eD(this.avatar,t,this.noise),this.rig=new rx(this.sim.player,this.sim.motion,this.sim.surface),this.input=new px(this.renderer.domElement,this.rig),this.climber=new hD(this.sim),this.gusts=new gx(this.sim,this.noise),this.sound=new E4(this.sim),this.input.onRestart=()=>this.restart(),this.sim.onWake=e=>{this.hud.announce(`${e.name}的風醒了`),this.sound.chime([392,523,659])},this.scene.add(this.view.group,this.traveller.group,this.shadow,this.gusts.group),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.setPixelRatio(Math.min(devicePixelRatio,uM)),document.body.prepend(this.renderer.domElement),addEventListener(`resize`,()=>this.resize()),this.resize(),this.goToPlains(),r.has(`panel`)&&_k(this),this.renderer.setAnimationLoop(()=>this.frame())}restart(){this.sim.restart(),this.goToPlains()}async chooseLevel(){this.paused||=(this.paused=!0,await tk(!0),!1)}goToPlains(){let e=this.sim.motion.scale;this.sim.player.place(this.sim.bodyPoint(260/e,0,560/e).setY(0));let t=this.sim.bodyPoint(0,0,0).sub(this.sim.player.position);this.arrive(Math.atan2(t.x,t.z),.16)}goTo(e,t,n){this.sim.player.place(this.sim.bodyPoint(e,t,n));let r=this.sim.bodyPoint(0,0,n).sub(this.sim.player.position);this.arrive(Math.atan2(r.x,r.z),0)}goToCave(e){this.sim.player.place(this.sim.surface.point(e.anchor).add(new H(0,1.5,0))),this.arrive(this.rig.yaw,0)}advance(e,t){for(let n=0;n<e;n+=lM)this.tick(lM,{x:0,y:0,yaw:this.rig.yaw,brace:!1,jump:!1,...t})}autoplay(e){this.tick(e,this.climber.step(e)),this.rig.update(e)}show(e){this.gusts.update(e,this.rig.camera),this.sound.update(e),this.render(e),this.hud.update(this,e)}render(e=0){let t=this.sim.player;this.view.sync(e,this.nearestSkin(),t.position),this.traveller.draw(),this.shadow.visible=t.mode!==`air`&&!t.climbing,this.shadow.position.copy(t.position).addScaledVector(t.normal,.03),this.shadow.quaternion.setFromUnitVectors(new H(0,0,1),t.normal);let n=this.sim.motion.scale;this.world.follow(e,this.rig.camera,t.position,this.sim.bodyPoint(0,0,0),215*n),this.rig.camera.updateMatrixWorld(),E6(this.avatar.chest,this.rig.camera,this.post.tall),this.post.render(this.scene,this.rig.camera,e)}nearestSkin(){let e=this.sim.player;return e.anchor?this.skin=e.anchor:(this.skinAge++%20==0&&(this.skin=this.sim.surface.nearest(e.position,24)?.anchor??null),this.skin)}verify=(e=400)=>vk(this,e);arrive(e,t){this.rig.yaw=e,this.rig.pitch=t,this.rig.snap(),this.avatar.reset()}tick(e,t){let n=this.sim.finished;this.sim.step(e,t),this.sim.finished&&!n&&this.sound.chime([262,392,523,659,784]);let{state:r}=this.sim.tremors,i=this.sim.player.mode===`beast`?r===`warning`?1:r===`shaking`?.5:0:0;this.rig.rumble+=(i-this.rig.rumble)*(1-Math.exp(-6*e)),this.avatar.step(e)}frame(){let e=performance.now(),t=(e-this.last)/1e3,n=Math.min(.1,t);if(this.last=e,this.paused||n<=0)return;this.fps+=(1/n-this.fps)*.05,this.pace.watch(t)&&this.post.resize(this.pace.share);let r=Math.ceil(n/lM-.01),i=n/r;for(let e=0;e<r;e++){let e=this.input.read(i);this.tick(i,this.autopilot===`wander`?this.wander.next(i):this.autopilot===`summit`?this.climber.step(i):e),this.rig.update(i)}this.show(n)}resize(){this.renderer.setSize(innerWidth,innerHeight),this.post.resize(this.pace.share);let e=innerWidth/innerHeight;this.rig.camera.aspect=e,this.rig.camera.fov=Math.max(52,Math.atan(.34/e)*360/Math.PI),this.rig.camera.updateProjectionMatrix()}};document.title=l_.title,document.getElementById(`loading`).textContent=l_.loading;var fM=e=>t3(e).then(e=>e.arrayBuffer()),pM=new URLSearchParams(location.search).has(`level`)?null:tk(!1),[mM,hM,gM]=await Promise.all([sM(),fM(fD),fM(Y?ex:E8),pM]).catch(e=>{throw document.getElementById(`loading`).textContent=`載入失敗，點一下重試`,addEventListener(`click`,()=>location.reload()),e});t1(gM),window.game=new dM(mM,hM),document.getElementById(`loading`)?.remove();