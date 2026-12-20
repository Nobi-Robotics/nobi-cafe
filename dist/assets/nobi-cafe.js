(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const al="170",Au=0,$l=1,Cu=2,ol=1,Ru=2,Vn=3,fi=0,qe=1,hn=2,ci=0,fs=1,jl=2,Zl=3,Jl=4,Pu=5,Pi=100,Iu=101,Lu=102,Du=103,Uu=104,Nu=200,Fu=201,ku=202,Ou=203,so=204,ro=205,zu=206,Bu=207,Gu=208,Hu=209,Vu=210,Wu=211,Xu=212,qu=213,Yu=214,ao=0,oo=1,lo=2,ys=3,co=4,ho=5,uo=6,fo=7,ll=0,$u=1,ju=2,Yn=0,Zu=1,Ju=2,Ku=3,Qu=4,tf=5,ef=6,nf=7,Th=300,Ms=301,bs=302,po=303,mo=304,ua=306,sa=1e3,Di=1001,go=1002,sn=1003,sf=1004,gr=1005,yn=1006,xa=1007,Xn=1008,Un=1009,Ah=1010,Ch=1011,rr=1012,cl=1013,Ui=1014,Rn=1015,Ts=1016,hl=1017,ul=1018,Ss=1020,Rh=35902,Ph=1021,Ih=1022,Mn=1023,Lh=1024,Dh=1025,ds=1026,ws=1027,fl=1028,dl=1029,Uh=1030,pl=1031,ml=1033,$r=33776,jr=33777,Zr=33778,Jr=33779,vo=35840,_o=35841,xo=35842,yo=35843,Mo=36196,bo=37492,So=37496,wo=37808,Eo=37809,To=37810,Ao=37811,Co=37812,Ro=37813,Po=37814,Io=37815,Lo=37816,Do=37817,Uo=37818,No=37819,Fo=37820,ko=37821,Kr=36492,Oo=36494,zo=36495,Nh=36283,Bo=36284,Go=36285,Ho=36286,rf=3200,af=3201,Fh=0,of=1,ri="",Be="srgb",As="srgb-linear",fa="linear",de="srgb",Bi=7680,Kl=519,lf=512,cf=513,hf=514,kh=515,uf=516,ff=517,df=518,pf=519,Vo=35044,Ql="300 es",qn=2e3,ra=2001;class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tc=1234567;const er=Math.PI/180,ar=180/Math.PI;function In(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function gl(i,t){return(i%t+t)%t}function mf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gf(i,t,e){return i!==t?(e-i)/(t-i):0}function nr(i,t,e){return(1-e)*i+e*t}function vf(i,t,e,n){return nr(i,t,1-Math.exp(-e*n))}function _f(i,t=1){return t-Math.abs(gl(i,t*2)-t)}function xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function bf(i,t){return i+Math.random()*(t-i)}function Sf(i){return i*(.5-Math.random())}function wf(i){i!==void 0&&(tc=i);let t=tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ef(i){return i*er}function Tf(i){return i*ar}function Af(i){return(i&i-1)===0&&i!==0}function Cf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Cn={DEG2RAD:er,RAD2DEG:ar,generateUUID:In,clamp:Ne,euclideanModulo:gl,mapLinear:mf,inverseLerp:gf,lerp:nr,damp:vf,pingpong:_f,smoothstep:xf,smootherstep:yf,randInt:Mf,randFloat:bf,randFloatSpread:Sf,seededRandom:wf,degToRad:Ef,radToDeg:Tf,isPowerOfTwo:Af,ceilPowerOfTwo:Cf,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Pf,normalize:fe,denormalize:_n};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,r,a,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],M=s[0],g=s[3],p=s[6],b=s[1],S=s[4],y=s[7],L=s[2],R=s[5],P=s[8];return r[0]=a*M+o*b+l*L,r[3]=a*g+o*S+l*R,r[6]=a*p+o*y+l*P,r[1]=c*M+h*b+u*L,r[4]=c*g+h*S+u*R,r[7]=c*p+h*y+u*P,r[2]=f*M+d*b+m*L,r[5]=f*g+d*S+m*R,r[8]=f*p+d*y+m*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=d*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new Zt;function Oh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){const i=aa("canvas");return i.style.display="block",i}const ec={};function Zs(i){i in ec||(ec[i]=!0,console.warn(i))}function Lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Df(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Uf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:As,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const nc=[.64,.33,.3,.6,.15,.06],ic=[.2126,.7152,.0722],sc=[.3127,.329],rc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[As]:{primaries:nc,whitePoint:sc,transfer:fa,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:ic,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:nc,whitePoint:sc,transfer:de,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:ic,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let Gi;class Nf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=aa("canvas")),Gi.width=t.width,Gi.height=t.height;const n=Gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=aa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ff=0;class zh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ma(s[a].image)):r.push(Ma(s[a]))}else r=Ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kf=0;class He extends Cs{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Di,s=Di,r=yn,a=Xn,o=Mn,l=Un,c=He.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=In(),this.name="",this.source=new zh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Th;He.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,y=(d+1)/2,L=(p+1)/2,R=(h+f)/4,P=(u+M)/4,U=(m+g)/4;return S>y&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=P/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=U/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=P/r,s=U/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-M)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Of extends Cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new zh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Of{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bh extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zf extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],m=r[a+2],M=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=M;return}if(u!==M||l!==f||c!==d||h!==m){let g=1-o;const p=l*f+c*d+h*m+u*M,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const L=Math.sqrt(S),R=Math.atan2(L,p*b);g=Math.sin(g*R)/L,o=Math.sin(o*R)/L}const y=o*b;if(l=l*g+f*y,c=c*g+d*y,h=h*g+m*y,u=u*g+M*y,g===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new D,oc=new mi;class ki{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),_r.subVectors(this.max,Ds),Hi.subVectors(t.a,Ds),Vi.subVectors(t.b,Ds),Wi.subVectors(t.c,Ds),Kn.subVectors(Vi,Hi),Qn.subVectors(Wi,Vi),_i.subVectors(Hi,Wi);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-_i.z,_i.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,_i.z,0,-_i.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-_i.y,_i.x,0];return!Sa(e,Hi,Vi,Wi,_r)||(e=[1,0,0,0,1,0,0,0,1],!Sa(e,Hi,Vi,Wi,_r))?!1:(xr.crossVectors(Kn,Qn),e=[xr.x,xr.y,xr.z],Sa(e,Hi,Vi,Wi,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new D,new D,new D,new D,new D,new D,new D,new D],mn=new D,vr=new ki,Hi=new D,Vi=new D,Wi=new D,Kn=new D,Qn=new D,_i=new D,Ds=new D,_r=new D,xr=new D,xi=new D;function Sa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bf=new ki,Us=new D,wa=new D;class ur{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(wa)),this.expandByPoint(Us.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new D,Ea=new D,yr=new D,ti=new D,Ta=new D,Mr=new D,Aa=new D;class Gh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ea.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(Ea);const r=t.distanceTo(e)*.5,a=-this.direction.dot(yr),o=ti.dot(this.direction),l=-ti.dot(yr),c=ti.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){const M=1/h;u*=M,f*=M,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ea).addScaledVector(yr,f),d}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Ta.subVectors(e,t),Mr.subVectors(n,t),Aa.crossVectors(Ta,Mr);let a=this.direction.dot(Aa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,t);const l=o*this.direction.dot(Mr.crossVectors(ti,Mr));if(l<0)return null;const c=o*this.direction.dot(Ta.cross(ti));if(c<0||l+c>a)return null;const h=-o*ti.dot(Aa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,M,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,M,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,M,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),a=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,m=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-M*c,e[9]=-o*l,e[2]=M-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,M=c*u;e[0]=f+M*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=M+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,M=c*u;e[0]=f-M*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=M-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,m=o*h,M=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+M,e[1]=l*u,e[5]=M*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=M-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-M*u}else if(t.order==="XZY"){const f=a*l,d=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+M,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gf,t,Hf)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ei.crossVectors(n,tn),ei.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ei.crossVectors(n,tn)),ei.normalize(),br.crossVectors(tn,ei),s[0]=ei.x,s[4]=br.x,s[8]=tn.x,s[1]=ei.y,s[5]=br.y,s[9]=tn.y,s[2]=ei.z,s[6]=br.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],M=n[6],g=n[10],p=n[14],b=n[3],S=n[7],y=n[11],L=n[15],R=s[0],P=s[4],U=s[8],A=s[12],w=s[1],F=s[5],G=s[9],B=s[13],W=s[2],j=s[6],$=s[10],nt=s[14],q=s[3],ft=s[7],xt=s[11],Et=s[15];return r[0]=a*R+o*w+l*W+c*q,r[4]=a*P+o*F+l*j+c*ft,r[8]=a*U+o*G+l*$+c*xt,r[12]=a*A+o*B+l*nt+c*Et,r[1]=h*R+u*w+f*W+d*q,r[5]=h*P+u*F+f*j+d*ft,r[9]=h*U+u*G+f*$+d*xt,r[13]=h*A+u*B+f*nt+d*Et,r[2]=m*R+M*w+g*W+p*q,r[6]=m*P+M*F+g*j+p*ft,r[10]=m*U+M*G+g*$+p*xt,r[14]=m*A+M*B+g*nt+p*Et,r[3]=b*R+S*w+y*W+L*q,r[7]=b*P+S*F+y*j+L*ft,r[11]=b*U+S*G+y*$+L*xt,r[15]=b*A+S*B+y*nt+L*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],M=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+M*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],M=t[13],g=t[14],p=t[15],b=u*g*c-M*f*c+M*l*d-o*g*d-u*l*p+o*f*p,S=m*f*c-h*g*c-m*l*d+a*g*d+h*l*p-a*f*p,y=h*M*c-m*u*c+m*o*d-a*M*d-h*o*p+a*u*p,L=m*u*l-h*M*l-m*o*f+a*M*f+h*o*g-a*u*g,R=e*b+n*S+s*y+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return t[0]=b*P,t[1]=(M*f*r-u*g*r-M*s*d+n*g*d+u*s*p-n*f*p)*P,t[2]=(o*g*r-M*l*r+M*s*c-n*g*c-o*s*p+n*l*p)*P,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*P,t[4]=S*P,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*P,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*P,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*P,t[8]=y*P,t[9]=(m*u*r-h*M*r-m*n*d+e*M*d+h*n*p-e*u*p)*P,t[10]=(a*M*r-m*o*r+m*n*c-e*M*c-a*n*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*P,t[12]=L*P,t[13]=(h*M*s-m*u*s+m*n*f-e*M*f-h*n*g+e*u*g)*P,t[14]=(m*o*s-a*M*s-m*n*l+e*M*l+a*n*g-e*o*g)*P,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,M=a*h,g=a*u,p=o*u,b=l*c,S=l*h,y=l*u,L=n.x,R=n.y,P=n.z;return s[0]=(1-(M+p))*L,s[1]=(d+y)*L,s[2]=(m-S)*L,s[3]=0,s[4]=(d-y)*R,s[5]=(1-(f+p))*R,s[6]=(g+b)*R,s[7]=0,s[8]=(m+S)*P,s[9]=(g-b)*P,s[10]=(1-(f+M))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Xi.set(s[0],s[1],s[2]).length();const a=Xi.set(s[4],s[5],s[6]).length(),o=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gn.copy(this);const c=1/r,h=1/a,u=1/o;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=qn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,m;if(o===qn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ra)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h;let m,M;if(o===qn)m=(a+r)*u,M=-2*u;else if(o===ra)m=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=M,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xi=new D,gn=new ce,Gf=new D(0,0,0),Hf=new D(1,1,1),ei=new D,br=new D,tn=new D,lc=new ce,cc=new mi;class Sn{constructor(t=0,e=0,n=0,s=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vf=0;const hc=new D,qi=new mi,Bn=new ce,Sr=new D,Ns=new D,Wf=new D,Xf=new mi,uc=new D(1,0,0),fc=new D(0,1,0),dc=new D(0,0,1),pc={type:"added"},qf={type:"removed"},Yi={type:"childadded",child:null},Ca={type:"childremoved",child:null};class Ie extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new D,e=new Sn,n=new mi,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Zt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(fc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(fc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ns,Sr,this.up):Bn.lookAt(Sr,Ns,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Bn),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qf),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ie.DEFAULT_UP=new D(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new D,Gn=new D,Ra=new D,Hn=new D,$i=new D,ji=new D,mc=new D,Pa=new D,Ia=new D,La=new D,Da=new ge,Ua=new ge,Na=new ge;class un{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Gn.subVectors(n,e),Ra.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(Gn),l=vn.dot(Ra),c=Gn.dot(Gn),h=Gn.dot(Ra),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Da.setScalar(0),Ua.setScalar(0),Na.setScalar(0),Da.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,n),Na.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Da,r.x),a.addScaledVector(Ua,r.y),a.addScaledVector(Na,r.z),a}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Gn.subVectors(t,e),vn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),vn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;$i.subVectors(s,n),ji.subVectors(r,n),Pa.subVectors(t,n);const l=$i.dot(Pa),c=ji.dot(Pa);if(l<=0&&c<=0)return e.copy(n);Ia.subVectors(t,s);const h=$i.dot(Ia),u=ji.dot(Ia);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector($i,a);La.subVectors(t,r);const d=$i.dot(La),m=ji.dot(La);if(m>=0&&d<=m)return e.copy(r);const M=d*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ji,o);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return mc.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(mc,o);const p=1/(g+M+f);return a=M*p,o=f*p,e.copy(n).addScaledVector($i,a).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Fa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=gl(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fa(a,r,t+1/3),this.g=Fa(a,r,t),this.b=Fa(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=Hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return se.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ne(ze.r*255,0,255))*65536+Math.round(Ne(ze.g*255,0,255))*256+Math.round(Ne(ze.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Be){se.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(wr);const n=nr(ni.h,wr.h,e),s=nr(ni.s,wr.s,e),r=nr(ni.l,wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new qt;qt.NAMES=Hh;let Yf=0;class Rs extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=In(),this.name="",this.blending=fs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ro,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==so&&(n.blendSrc=this.blendSrc),this.blendDst!==ro&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ce extends Rs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new D,Er=new st;class rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vo,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vo&&(t.usage=this.usage),t}}class Vh extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wh extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let $f=0;const on=new ce,ka=new Ie,Zi=new D,en=new ki,Fs=new ki,Ue=new D;class Ee extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oh(t)?Wh:Vh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return ka.lookAt(t),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(en.min,Fs.min),en.expandByPoint(Ue),Ue.addVectors(en.max,Fs.max),en.expandByPoint(Ue)):(en.expandByPoint(Fs.min),en.expandByPoint(Fs.max))}en.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),Ue.add(Zi)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new D,l[U]=new D;const c=new D,h=new D,u=new D,f=new st,d=new st,m=new st,M=new D,g=new D;function p(U,A,w){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(M.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(F),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(F),o[U].add(M),o[A].add(M),o[w].add(M),l[U].add(g),l[A].add(g),l[w].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let U=0,A=b.length;U<A;++U){const w=b[U],F=w.start,G=w.count;for(let B=F,W=F+G;B<W;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new D,y=new D,L=new D,R=new D;function P(U){L.fromBufferAttribute(s,U),R.copy(L);const A=o[U];S.copy(A),S.sub(L.multiplyScalar(L.dot(A))).normalize(),y.crossVectors(R,A);const F=y.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,F)}for(let U=0,A=b.length;U<A;++U){const w=b[U],F=w.start,G=w.count;for(let B=F,W=F+G;B<W;B+=3)P(t.getX(B+0)),P(t.getX(B+1)),P(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new rn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gc=new ce,yi=new Gh,Tr=new ur,vc=new D,Ar=new D,Cr=new D,Rr=new D,Oa=new D,Pr=new D,_c=new D,Ir=new D;class Vt extends Ie{constructor(t=new Ee,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Oa.fromBufferAttribute(u,t),a?Pr.addScaledVector(Oa,h):Pr.addScaledVector(Oa.sub(e),h))}e.add(Pr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(Tr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Tr,vc)===null||yi.origin.distanceToSquared(vc)>(t.far-t.near)**2))&&(gc.copy(r).invert(),yi.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=f.length;m<M;m++){const g=f[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,L=S;y<L;y+=3){const R=o.getX(y),P=o.getX(y+1),U=o.getX(y+2);s=Lr(this,p,t,n,c,h,u,R,P,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){const b=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=Lr(this,a,t,n,c,h,u,b,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=f.length;m<M;m++){const g=f[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,L=S;y<L;y+=3){const R=y,P=y+1,U=y+2;s=Lr(this,p,t,n,c,h,u,R,P,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){const b=g,S=g+1,y=g+2;s=Lr(this,a,t,n,c,h,u,b,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function jf(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ir);return c<e.near||c>e.far?null:{distance:c,point:Ir.clone(),object:i}}function Lr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ar),i.getVertexPosition(l,Cr),i.getVertexPosition(c,Rr);const h=jf(i,t,e,n,Ar,Cr,Rr,_c);if(h){const u=new D;un.getBarycoord(_c,Ar,Cr,Rr,u),s&&(h.uv=un.getInterpolatedAttribute(s,o,l,c,u,new st)),r&&(h.uv1=un.getInterpolatedAttribute(r,o,l,c,u,new st)),a&&(h.normal=un.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};un.getNormal(Ar,Cr,Rr,f.normal),h.face=f,h.barycoord=u}return h}class Pn extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function m(M,g,p,b,S,y,L,R,P,U,A){const w=y/P,F=L/U,G=y/2,B=L/2,W=R/2,j=P+1,$=U+1;let nt=0,q=0;const ft=new D;for(let xt=0;xt<$;xt++){const Et=xt*F-B;for(let Yt=0;Yt<j;Yt++){const ae=Yt*w-G;ft[M]=ae*b,ft[g]=Et*S,ft[p]=W,c.push(ft.x,ft.y,ft.z),ft[M]=0,ft[g]=0,ft[p]=R>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(Yt/P),u.push(1-xt/U),nt+=1}}for(let xt=0;xt<U;xt++)for(let Et=0;Et<P;Et++){const Yt=f+Et+j*xt,ae=f+Et+j*(xt+1),K=f+(Et+1)+j*(xt+1),lt=f+(Et+1)+j*xt;l.push(Yt,ae,lt),l.push(ae,K,lt),q+=6}o.addGroup(d,q,A),d+=q,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=Es(i[e]);for(const s in n)t[s]=n[s]}return t}function Zf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Jf={clone:Es,merge:We};var Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends Rs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qh extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new D,xc=new st,yc=new st;class nn extends qh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,xc,yc),e.subVectors(yc,xc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ji=-90,Ki=1;class t0 extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(Ji,Ki,t,e);s.layers=this.layers,this.add(s);const r=new nn(Ji,Ki,t,e);r.layers=this.layers,this.add(r);const a=new nn(Ji,Ki,t,e);a.layers=this.layers,this.add(a);const o=new nn(Ji,Ki,t,e);o.layers=this.layers,this.add(o);const l=new nn(Ji,Ki,t,e);l.layers=this.layers,this.add(l);const c=new nn(Ji,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Yh extends He{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class e0 extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ci});r.uniforms.tEquirect.value=e;const a=new Vt(s,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=yn),new t0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const za=new D,n0=new D,i0=new Zt;class Ai{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=za.subVectors(n,e).cross(n0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||i0.getNormalMatrix(t),s=this.coplanarPoint(za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new ur,Dr=new D;class _l{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],M=s[10],g=s[11],p=s[12],b=s[13],S=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,g-d,y-p).normalize(),n[1].setComponents(l+r,f+c,g+d,y+p).normalize(),n[2].setComponents(l+a,f+h,g+m,y+b).normalize(),n[3].setComponents(l-a,f-h,g-m,y-b).normalize(),n[4].setComponents(l-o,f-u,g-M,y-S).normalize(),e===qn)n[5].setComponents(l+o,f+u,g+M,y+S).normalize();else if(e===ra)n[5].setComponents(o,u,M,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $h(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function s0(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],M=u[d];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,u[f]=M)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const M=u[d];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Pe extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],M=[],g=[];for(let p=0;p<h;p++){const b=p*f-a;for(let S=0;S<c;S++){const y=S*u-r;m.push(y,-b,0),M.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const S=b+c*p,y=b+c*(p+1),L=b+1+c*(p+1),R=b+1+c*p;d.push(S,y,R),d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(M,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.widthSegments,t.heightSegments)}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,o0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,R0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,td=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nd=`PhysicalMaterial material;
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
#endif`,id=`struct PhysicalMaterial {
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
}`,sd=`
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
#endif`,rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,od=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ld=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pd=`#if defined( USE_POINTS_UV )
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
#endif`,md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_d=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`#ifdef USE_MORPHTARGETS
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
#endif`,Md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,Cd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Id=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ld=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Gd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vd=`float getShadowMask() {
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,$d=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`uniform float scale;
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
}`,vp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,yp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,wp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Pp=`#define TOON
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
}`,Ip=`#define TOON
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
}`,Lp=`uniform float size;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:r0,alphahash_pars_fragment:a0,alphamap_fragment:o0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:f0,batching_pars_vertex:d0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:v0,iridescence_fragment:_0,bumpmap_pars_fragment:x0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:S0,color_fragment:w0,color_pars_fragment:E0,color_pars_vertex:T0,color_vertex:A0,common:C0,cube_uv_reflection_fragment:R0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:U0,colorspace_fragment:N0,colorspace_pars_fragment:F0,envmap_fragment:k0,envmap_common_pars_fragment:O0,envmap_pars_fragment:z0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:J0,envmap_vertex:G0,fog_vertex:H0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:j0,lights_pars_begin:Z0,lights_toon_fragment:K0,lights_toon_pars_fragment:Q0,lights_phong_fragment:td,lights_phong_pars_fragment:ed,lights_physical_fragment:nd,lights_physical_pars_fragment:id,lights_fragment_begin:sd,lights_fragment_maps:rd,lights_fragment_end:ad,logdepthbuf_fragment:od,logdepthbuf_pars_fragment:ld,logdepthbuf_pars_vertex:cd,logdepthbuf_vertex:hd,map_fragment:ud,map_pars_fragment:fd,map_particle_fragment:dd,map_particle_pars_fragment:pd,metalnessmap_fragment:md,metalnessmap_pars_fragment:gd,morphinstance_vertex:vd,morphcolor_vertex:_d,morphnormal_vertex:xd,morphtarget_pars_vertex:yd,morphtarget_vertex:Md,normal_fragment_begin:bd,normal_fragment_maps:Sd,normal_pars_fragment:wd,normal_pars_vertex:Ed,normal_vertex:Td,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:Cd,clearcoat_normal_fragment_maps:Rd,clearcoat_pars_fragment:Pd,iridescence_pars_fragment:Id,opaque_fragment:Ld,packing:Dd,premultiplied_alpha_fragment:Ud,project_vertex:Nd,dithering_fragment:Fd,dithering_pars_fragment:kd,roughnessmap_fragment:Od,roughnessmap_pars_fragment:zd,shadowmap_pars_fragment:Bd,shadowmap_pars_vertex:Gd,shadowmap_vertex:Hd,shadowmask_pars_fragment:Vd,skinbase_vertex:Wd,skinning_pars_vertex:Xd,skinning_vertex:qd,skinnormal_vertex:Yd,specularmap_fragment:$d,specularmap_pars_fragment:jd,tonemapping_fragment:Zd,tonemapping_pars_fragment:Jd,transmission_fragment:Kd,transmission_pars_fragment:Qd,uv_pars_fragment:tp,uv_pars_vertex:ep,uv_vertex:np,worldpos_vertex:ip,background_vert:sp,background_frag:rp,backgroundCube_vert:ap,backgroundCube_frag:op,cube_vert:lp,cube_frag:cp,depth_vert:hp,depth_frag:up,distanceRGBA_vert:fp,distanceRGBA_frag:dp,equirect_vert:pp,equirect_frag:mp,linedashed_vert:gp,linedashed_frag:vp,meshbasic_vert:_p,meshbasic_frag:xp,meshlambert_vert:yp,meshlambert_frag:Mp,meshmatcap_vert:bp,meshmatcap_frag:Sp,meshnormal_vert:wp,meshnormal_frag:Ep,meshphong_vert:Tp,meshphong_frag:Ap,meshphysical_vert:Cp,meshphysical_frag:Rp,meshtoon_vert:Pp,meshtoon_frag:Ip,points_vert:Lp,points_frag:Dp,shadow_vert:Up,shadow_frag:Np,sprite_vert:Fp,sprite_frag:kp},dt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},An={basic:{uniforms:We([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:We([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:We([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:We([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:We([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:We([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:We([dt.points,dt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:We([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:We([dt.common,dt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:We([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:We([dt.sprite,dt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:We([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:We([dt.lights,dt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};An.physical={uniforms:We([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Ur={r:0,b:0,g:0},bi=new Sn,Op=new ce;function zp(i,t,e,n,s,r,a){const o=new qt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function M(b){let S=!1;const y=m(b);y===null?p(o,l):y&&y.isColor&&(p(y,1),S=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,S){const y=m(S);y&&(y.isCubeTexture||y.mapping===ua)?(h===void 0&&(h=new Vt(new Pn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Es(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(S.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(bi)),h.material.toneMapped=se.getTransfer(y.colorSpace)!==de,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Vt(new Pe(2,2),new wn({name:"BackgroundMaterial",uniforms:Es(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=se.getTransfer(y.colorSpace)!==de,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,S){b.getRGB(Ur,Xh(i)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:M,addToRenderList:g}}function Bp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(w,F,G,B,W){let j=!1;const $=u(B,G,F);r!==$&&(r=$,c(r.object)),j=d(w,B,G,W),j&&m(w,B,G,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(w,F,G,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,F,G){const B=G.wireframe===!0;let W=n[w.id];W===void 0&&(W={},n[w.id]=W);let j=W[F.id];j===void 0&&(j={},W[F.id]=j);let $=j[B];return $===void 0&&($=f(l()),j[B]=$),$}function f(w){const F=[],G=[],B=[];for(let W=0;W<e;W++)F[W]=0,G[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:B,object:w,attributes:{},index:null}}function d(w,F,G,B){const W=r.attributes,j=F.attributes;let $=0;const nt=G.getAttributes();for(const q in nt)if(nt[q].location>=0){const xt=W[q];let Et=j[q];if(Et===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(Et=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(Et=w.instanceColor)),xt===void 0||xt.attribute!==Et||Et&&xt.data!==Et.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function m(w,F,G,B){const W={},j=F.attributes;let $=0;const nt=G.getAttributes();for(const q in nt)if(nt[q].location>=0){let xt=j[q];xt===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor));const Et={};Et.attribute=xt,xt&&xt.data&&(Et.data=xt.data),W[q]=Et,$++}r.attributes=W,r.attributesNum=$,r.index=B}function M(){const w=r.newAttributes;for(let F=0,G=w.length;F<G;F++)w[F]=0}function g(w){p(w,0)}function p(w,F){const G=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;G[w]=1,B[w]===0&&(i.enableVertexAttribArray(w),B[w]=1),W[w]!==F&&(i.vertexAttribDivisor(w,F),W[w]=F)}function b(){const w=r.newAttributes,F=r.enabledAttributes;for(let G=0,B=F.length;G<B;G++)F[G]!==w[G]&&(i.disableVertexAttribArray(G),F[G]=0)}function S(w,F,G,B,W,j,$){$===!0?i.vertexAttribIPointer(w,F,G,W,j):i.vertexAttribPointer(w,F,G,B,W,j)}function y(w,F,G,B){M();const W=B.attributes,j=G.getAttributes(),$=F.defaultAttributeValues;for(const nt in j){const q=j[nt];if(q.location>=0){let ft=W[nt];if(ft===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor)),ft!==void 0){const xt=ft.normalized,Et=ft.itemSize,Yt=t.get(ft);if(Yt===void 0)continue;const ae=Yt.buffer,K=Yt.type,lt=Yt.bytesPerElement,Tt=K===i.INT||K===i.UNSIGNED_INT||ft.gpuType===cl;if(ft.isInterleavedBufferAttribute){const ht=ft.data,Ut=ht.stride,Wt=ft.offset;if(ht.isInstancedInterleavedBuffer){for(let Ot=0;Ot<q.locationSize;Ot++)p(q.location+Ot,ht.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)g(q.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Ot=0;Ot<q.locationSize;Ot++)S(q.location+Ot,Et/q.locationSize,K,xt,Ut*lt,(Wt+Et/q.locationSize*Ot)*lt,Tt)}else{if(ft.isInstancedBufferAttribute){for(let ht=0;ht<q.locationSize;ht++)p(q.location+ht,ft.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let ht=0;ht<q.locationSize;ht++)g(q.location+ht);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ht=0;ht<q.locationSize;ht++)S(q.location+ht,Et/q.locationSize,K,xt,Et*lt,Et/q.locationSize*ht*lt,Tt)}}else if($!==void 0){const xt=$[nt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(q.location,xt);break;case 3:i.vertexAttrib3fv(q.location,xt);break;case 4:i.vertexAttrib4fv(q.location,xt);break;default:i.vertexAttrib1fv(q.location,xt)}}}}b()}function L(){U();for(const w in n){const F=n[w];for(const G in F){const B=F[G];for(const W in B)h(B[W].object),delete B[W];delete F[G]}delete n[w]}}function R(w){if(n[w.id]===void 0)return;const F=n[w.id];for(const G in F){const B=F[G];for(const W in B)h(B[W].object),delete B[W];delete F[G]}delete n[w.id]}function P(w){for(const F in n){const G=n[F];if(G[w.id]===void 0)continue;const B=G[w.id];for(const W in B)h(B[W].object),delete B[W];delete G[w.id]}}function U(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:g,disableUnusedAttributes:b}}function Gp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let M=0;M<u;M++)m+=h[M]*f[M];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Mn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const U=P===Ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Un&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Rn&&!U)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:L,maxSamples:R}}function Vp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ai,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,M=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const b=r?0:n,S=b*4;let y=p.clippingState||null;l.value=y,y=h(m,f,S,d);for(let L=0;L!==S;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const M=u!==null?u.length:0;let g=null;if(M!==0){if(g=l.value,m!==!0||g===null){const p=d+M*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,y=d;S!==M;++S,y+=4)a.copy(u[S]).applyMatrix4(b,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function Wp(i){let t=new WeakMap;function e(a,o){return o===po?a.mapping=Ms:o===mo&&(a.mapping=bs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===po||o===mo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new e0(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class xl extends qh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const hs=4,Mc=[.125,.215,.35,.446,.526,.582],Ii=20,Ba=new xl,bc=new qt;let Ga=null,Ha=0,Va=0,Wa=!1;const Ci=(1+Math.sqrt(5))/2,Qi=1/Ci,Sc=[new D(-Ci,Qi,0),new D(Ci,Qi,0),new D(-Qi,0,Ci),new D(Qi,0,Ci),new D(0,Ci,-Qi),new D(0,Ci,Qi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class wc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ga=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,Ha,Va),this._renderer.xr.enabled=Wa,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Ts,format:Mn,colorSpace:As,depthBuffer:!1},s=Ec(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ec(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(r)),this._blurMaterial=qp(r,t,e)}return s}_compileMaterial(t){const e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,n,s){const o=new nn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(bc),h.toneMapping=Yn,h.autoClear=!1;const d=new Ce({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new Vt(new Pn,d);let M=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,M=!0):(d.color.copy(bc),M=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const S=this._cubeSize;Nr(s,b*S,p>2?S:0,S,S),h.setRenderTarget(s),M&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ms||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sc[(s-r-1)%Sc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Vt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ii-1),M=r/m,g=isFinite(r)?1+Math.floor(h*M):Ii;g>Ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ii}`);const p=[];let b=0;for(let P=0;P<Ii;++P){const U=P/M,A=Math.exp(-U*U/2);p.push(A),P===0?b+=A:P<g&&(b+=2*A)}for(let P=0;P<p.length;P++)p[P]=p[P]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;const y=this._sizeLods[s],L=3*y*(s>S-hs?s-S+hs:0),R=4*(this._cubeSize-y);Nr(e,L,R,3*y,2*y),l.setRenderTarget(e),l.render(u,Ba)}}function Xp(i){const t=[],e=[],n=[];let s=i;const r=i-hs+1+Mc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-hs?l=Mc[a-i+hs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,M=3,g=2,p=1,b=new Float32Array(M*m*d),S=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let R=0;R<d;R++){const P=R%3*2/3-1,U=R>2?0:-1,A=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];b.set(A,M*m*R),S.set(f,g*m*R);const w=[R,R,R,R,R,R];y.set(w,p*m*R)}const L=new Ee;L.setAttribute("position",new rn(b,M)),L.setAttribute("uv",new rn(S,g)),L.setAttribute("faceIndex",new rn(y,p)),t.push(L),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ec(i,t,e){const n=new di(i,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function qp(i,t,e){const n=new Float32Array(Ii),s=new D(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Tc(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Ac(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function Yp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===po||l===mo,h=l===Ms||l===bs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new wc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new wc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function $p(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jp(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const M=f.morphAttributes[m];for(let g=0,p=M.length;g<p;g++)t.remove(M[g])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const M=d[m];for(let g=0,p=M.length;g<p;g++)t.update(M[g],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let M=0;if(d!==null){const b=d.array;M=d.version;for(let S=0,y=b.length;S<y;S+=3){const L=b[S+0],R=b[S+1],P=b[S+2];f.push(L,R,R,P,P,L)}}else if(m!==void 0){const b=m.array;M=m.version;for(let S=0,y=b.length/3-1;S<y;S+=3){const L=S+0,R=S+1,P=S+2;f.push(L,R,R,P,P,L)}}else return;const g=new(Oh(f)?Wh:Vh)(f,1);g.version=M;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Zp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,M){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,M,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*M[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kp(i,t,e){const n=new WeakMap,s=new ge;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),M===!0&&(y=2),g===!0&&(y=3);let L=o.attributes.position.count*y,R=1;L>t.maxTextureSize&&(R=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const P=new Float32Array(L*R*4*u),U=new Bh(P,L,R,u);U.type=Rn,U.needsUpdate=!0;const A=y*4;for(let F=0;F<u;F++){const G=p[F],B=b[F],W=S[F],j=L*R*4*F;for(let $=0;$<G.count;$++){const nt=$*A;m===!0&&(s.fromBufferAttribute(G,$),P[j+nt+0]=s.x,P[j+nt+1]=s.y,P[j+nt+2]=s.z,P[j+nt+3]=0),M===!0&&(s.fromBufferAttribute(B,$),P[j+nt+4]=s.x,P[j+nt+5]=s.y,P[j+nt+6]=s.z,P[j+nt+7]=0),g===!0&&(s.fromBufferAttribute(W,$),P[j+nt+8]=s.x,P[j+nt+9]=s.y,P[j+nt+10]=s.z,P[j+nt+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new st(L,R)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const M=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Ml extends He{constructor(t,e,n,s,r,a,o,l,c,h=ds){if(h!==ds&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=Ui),n===void 0&&h===ws&&(n=Ss),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const jh=new He,Cc=new Ml(1,1),Zh=new Bh,Jh=new zf,Kh=new Yh,Rc=[],Pc=[],Ic=new Float32Array(16),Lc=new Float32Array(9),Dc=new Float32Array(4);function Ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Rc[s];if(r===void 0&&(r=new Float32Array(s),Rc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=Pc[t];e===void 0&&(e=new Int32Array(t),Pc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function sm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Dc.set(n),i.uniformMatrix2fv(this.addr,!1,Dc),De(e,n)}}function rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Lc.set(n),i.uniformMatrix3fv(this.addr,!1,Lc),De(e,n)}}function am(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Ic.set(n),i.uniformMatrix4fv(this.addr,!1,Ic),De(e,n)}}function om(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cc.compareFunction=kh,r=Cc):r=jh,e.setTexture2D(t||r,s)}function gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jh,s)}function vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kh,s)}function _m(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zh,s)}function xm(i){switch(i){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return fm;case 36295:return dm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return _m}}function ym(i,t){i.uniform1fv(this.addr,t)}function Mm(i,t){const e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function bm(i,t){const e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function Sm(i,t){const e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function wm(i,t){const e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Em(i,t){const e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tm(i,t){const e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Am(i,t){i.uniform1iv(this.addr,t)}function Cm(i,t){i.uniform2iv(this.addr,t)}function Rm(i,t){i.uniform3iv(this.addr,t)}function Pm(i,t){i.uniform4iv(this.addr,t)}function Im(i,t){i.uniform1uiv(this.addr,t)}function Lm(i,t){i.uniform2uiv(this.addr,t)}function Dm(i,t){i.uniform3uiv(this.addr,t)}function Um(i,t){i.uniform4uiv(this.addr,t)}function Nm(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||jh,r[a])}function Fm(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jh,r[a])}function km(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Kh,r[a])}function Om(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zh,r[a])}function zm(i){switch(i){case 5126:return ym;case 35664:return Mm;case 35665:return bm;case 35666:return Sm;case 35674:return wm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Cm;case 35668:case 35672:return Rm;case 35669:case 35673:return Pm;case 5125:return Im;case 36294:return Lm;case 36295:return Dm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Om}}class Bm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xm(e.type)}}class Gm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zm(e.type)}}class Hm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function Uc(i,t){i.seq.push(t),i.map[t.id]=t}function Vm(i,t,e){const n=i.name,s=n.length;for(Xa.lastIndex=0;;){const r=Xa.exec(n),a=Xa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uc(e,c===void 0?new Bm(o,i,t):new Gm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Hm(o),Uc(e,u)),e=u}}}class Qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Vm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Nc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Wm=37297;let Xm=0;function qm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Fc=new Zt;function Ym(i){se._getMatrix(Fc,se.workingColorSpace,i);const t=`mat3( ${Fc.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+qm(i.getShaderSource(t),a)}else return s}function $m(i,t){const e=Ym(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jm(i,t){let e;switch(t){case Zu:e="Linear";break;case Ju:e="Reinhard";break;case Ku:e="Cineon";break;case Qu:e="ACESFilmic";break;case ef:e="AgX";break;case nf:e="Neutral";break;case tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fr=new D;function Zm(){se.getLuminanceCoefficients(Fr);const i=Fr.x.toFixed(4),t=Fr.y.toFixed(4),e=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function Km(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Js(i){return i!==""}function Oc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(i){return i.replace(t1,n1)}const e1=new Map;function n1(i,t){let e=Kt[t];if(e===void 0){const n=e1.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wo(e)}const i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bc(i){return i.replace(i1,s1)}function s1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function r1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ol?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function a1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case bs:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function o1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function l1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ll:t="ENVMAP_BLENDING_MULTIPLY";break;case $u:t="ENVMAP_BLENDING_MIX";break;case ju:t="ENVMAP_BLENDING_ADD";break}return t}function c1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function h1(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=r1(e),c=a1(e),h=o1(e),u=l1(e),f=c1(e),d=Jm(e),m=Km(r),M=s.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Js).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(g=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,$m("linearToOutputTexel",e.outputColorSpace),Zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),a=Wo(a),a=Oc(a,e),a=zc(a,e),o=Wo(o),o=Oc(o,e),o=zc(o,e),a=Bc(a),o=Bc(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=b+g+a,y=b+p+o,L=Nc(s,s.VERTEX_SHADER,S),R=Nc(s,s.FRAGMENT_SHADER,y);s.attachShader(M,L),s.attachShader(M,R),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function P(F){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(M).trim(),B=s.getShaderInfoLog(L).trim(),W=s.getShaderInfoLog(R).trim();let j=!0,$=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,L,R);else{const nt=kc(s,L,"vertex"),q=kc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+G+`
`+nt+`
`+q)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||W==="")&&($=!1);$&&(F.diagnostics={runnable:j,programLog:G,vertexShader:{log:B,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(L),s.deleteShader(R),U=new Qr(s,M),A=Qm(s,M)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(M,Wm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xm++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=R,this}let u1=0;class f1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new d1(t),e.set(t,n)),n}}class d1{constructor(t){this.id=u1++,this.code=t,this.usedTimes=0}}function p1(i,t,e,n,s,r,a){const o=new vl,l=new f1,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,w,F,G,B){const W=G.fog,j=B.geometry,$=A.isMeshStandardMaterial?G.environment:null,nt=(A.isMeshStandardMaterial?e:t).get(A.envMap||$),q=nt&&nt.mapping===ua?nt.image.height:null,ft=m[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));const xt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Et=xt!==void 0?xt.length:0;let Yt=0;j.morphAttributes.position!==void 0&&(Yt=1),j.morphAttributes.normal!==void 0&&(Yt=2),j.morphAttributes.color!==void 0&&(Yt=3);let ae,K,lt,Tt;if(ft){const he=An[ft];ae=he.vertexShader,K=he.fragmentShader}else ae=A.vertexShader,K=A.fragmentShader,l.update(A),lt=l.getVertexShaderID(A),Tt=l.getFragmentShaderID(A);const ht=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Wt=B.isInstancedMesh===!0,Ot=B.isBatchedMesh===!0,ie=!!A.map,tt=!!A.matcap,ot=!!nt,N=!!A.aoMap,It=!!A.lightMap,rt=!!A.bumpMap,bt=!!A.normalMap,ut=!!A.displacementMap,Ft=!!A.emissiveMap,yt=!!A.metalnessMap,I=!!A.roughnessMap,E=A.anisotropy>0,H=A.clearcoat>0,Z=A.dispersion>0,it=A.iridescence>0,J=A.sheen>0,At=A.transmission>0,pt=E&&!!A.anisotropyMap,Mt=H&&!!A.clearcoatMap,te=H&&!!A.clearcoatNormalMap,at=H&&!!A.clearcoatRoughnessMap,St=it&&!!A.iridescenceMap,kt=it&&!!A.iridescenceThicknessMap,Ht=J&&!!A.sheenColorMap,wt=J&&!!A.sheenRoughnessMap,ee=!!A.specularMap,Jt=!!A.specularColorMap,_e=!!A.specularIntensityMap,k=At&&!!A.transmissionMap,mt=At&&!!A.thicknessMap,Y=!!A.gradientMap,Q=!!A.alphaMap,_t=A.alphaTest>0,gt=!!A.alphaHash,$t=!!A.extensions;let we=Yn;A.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(we=i.toneMapping);const ke={shaderID:ft,shaderType:A.type,shaderName:A.name,vertexShader:ae,fragmentShader:K,defines:A.defines,customVertexShaderID:lt,customFragmentShaderID:Tt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&B._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&B.instanceColor!==null,instancingMorph:Wt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:As,alphaToCoverage:!!A.alphaToCoverage,map:ie,matcap:tt,envMap:ot,envMapMode:ot&&nt.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:It,bumpMap:rt,normalMap:bt,displacementMap:f&&ut,emissiveMap:Ft,normalMapObjectSpace:bt&&A.normalMapType===of,normalMapTangentSpace:bt&&A.normalMapType===Fh,metalnessMap:yt,roughnessMap:I,anisotropy:E,anisotropyMap:pt,clearcoat:H,clearcoatMap:Mt,clearcoatNormalMap:te,clearcoatRoughnessMap:at,dispersion:Z,iridescence:it,iridescenceMap:St,iridescenceThicknessMap:kt,sheen:J,sheenColorMap:Ht,sheenRoughnessMap:wt,specularMap:ee,specularColorMap:Jt,specularIntensityMap:_e,transmission:At,transmissionMap:k,thicknessMap:mt,gradientMap:Y,opaque:A.transparent===!1&&A.blending===fs&&A.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:gt,combine:A.combine,mapUv:ie&&M(A.map.channel),aoMapUv:N&&M(A.aoMap.channel),lightMapUv:It&&M(A.lightMap.channel),bumpMapUv:rt&&M(A.bumpMap.channel),normalMapUv:bt&&M(A.normalMap.channel),displacementMapUv:ut&&M(A.displacementMap.channel),emissiveMapUv:Ft&&M(A.emissiveMap.channel),metalnessMapUv:yt&&M(A.metalnessMap.channel),roughnessMapUv:I&&M(A.roughnessMap.channel),anisotropyMapUv:pt&&M(A.anisotropyMap.channel),clearcoatMapUv:Mt&&M(A.clearcoatMap.channel),clearcoatNormalMapUv:te&&M(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&M(A.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&M(A.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&M(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&M(A.sheenColorMap.channel),sheenRoughnessMapUv:wt&&M(A.sheenRoughnessMap.channel),specularMapUv:ee&&M(A.specularMap.channel),specularColorMapUv:Jt&&M(A.specularColorMap.channel),specularIntensityMapUv:_e&&M(A.specularIntensityMap.channel),transmissionMapUv:k&&M(A.transmissionMap.channel),thicknessMapUv:mt&&M(A.thicknessMap.channel),alphaMapUv:Q&&M(A.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(bt||E),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(ie||Q),fog:!!W,useFog:A.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Yt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:ie&&A.map.isVideoTexture===!0&&se.getTransfer(A.map.colorSpace)===de,decodeVideoTextureEmissive:Ft&&A.emissiveMap.isVideoTexture===!0&&se.getTransfer(A.emissiveMap.colorSpace)===de,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===hn,flipSided:A.side===qe,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:$t&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&A.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function p(A){const w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(const F in A.defines)w.push(F),w.push(A.defines[F]);return A.isRawShaderMaterial===!1&&(b(w,A),S(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function b(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function S(A,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),A.push(o.mask)}function y(A){const w=m[A.type];let F;if(w){const G=An[w];F=Jf.clone(G.uniforms)}else F=A.uniforms;return F}function L(A,w){let F;for(let G=0,B=h.length;G<B;G++){const W=h[G];if(W.cacheKey===w){F=W,++F.usedTimes;break}}return F===void 0&&(F=new h1(i,w,A,r),h.push(F)),F}function R(A){if(--A.usedTimes===0){const w=h.indexOf(A);h[w]=h[h.length-1],h.pop(),A.destroy()}}function P(A){l.remove(A)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:U}}function m1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,m,M,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:M,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=M,p.group=g),t++,p}function o(u,f,d,m,M,g){const p=a(u,f,d,m,M,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,M,g){const p=a(u,f,d,m,M,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||g1),n.length>1&&n.sort(f||Hc),s.length>1&&s.sort(f||Hc)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function v1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Vc,i.set(n,[a])):s>=r.length?(a=new Vc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function _1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new qt};break;case"SpotLight":e={position:new D,direction:new D,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function x1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let y1=0;function M1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b1(i){const t=new _1,e=x1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new ce,a=new ce;function o(c){let h=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,m=0,M=0,g=0,p=0,b=0,S=0,y=0,L=0,R=0,P=0;c.sort(M1);for(let A=0,w=c.length;A<w;A++){const F=c[A],G=F.color,B=F.intensity,W=F.distance,j=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=G.r*B,u+=G.g*B,f+=G.b*B;else if(F.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(F.sh.coefficients[$],B);P++}else if(F.isDirectionalLight){const $=t.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const nt=F.shadow,q=e.get(F);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=F.shadow.matrix,b++}n.directional[d]=$,d++}else if(F.isSpotLight){const $=t.get(F);$.position.setFromMatrixPosition(F.matrixWorld),$.color.copy(G).multiplyScalar(B),$.distance=W,$.coneCos=Math.cos(F.angle),$.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),$.decay=F.decay,n.spot[M]=$;const nt=F.shadow;if(F.map&&(n.spotLightMap[L]=F.map,L++,nt.updateMatrices(F),F.castShadow&&R++),n.spotLightMatrix[M]=nt.matrix,F.castShadow){const q=e.get(F);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=j,y++}M++}else if(F.isRectAreaLight){const $=t.get(F);$.color.copy(G).multiplyScalar(B),$.halfWidth.set(F.width*.5,0,0),$.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=$,g++}else if(F.isPointLight){const $=t.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),$.distance=F.distance,$.decay=F.decay,F.castShadow){const nt=F.shadow,q=e.get(F);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,q.shadowCameraNear=nt.camera.near,q.shadowCameraFar=nt.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=F.shadow.matrix,S++}n.point[m]=$,m++}else if(F.isHemisphereLight){const $=t.get(F);$.skyColor.copy(F.color).multiplyScalar(B),$.groundColor.copy(F.groundColor).multiplyScalar(B),n.hemi[p]=$,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==m||U.spotLength!==M||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==b||U.numPointShadows!==S||U.numSpotShadows!==y||U.numSpotMaps!==L||U.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,U.directionalLength=d,U.pointLength=m,U.spotLength=M,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=b,U.numPointShadows=S,U.numSpotShadows=y,U.numSpotMaps=L,U.numLightProbes=P,n.version=y1++)}function l(c,h){let u=0,f=0,d=0,m=0,M=0;const g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const S=c[p];if(S.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const y=n.hemi[M];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:n}}function Wc(i){const t=new b1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function S1(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Wc(i),t.set(s,[o])):r>=a.length?(o=new Wc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class w1 extends Rs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class E1 extends Rs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A1=`uniform sampler2D shadow_pass;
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
}`;function C1(i,t,e){let n=new _l;const s=new st,r=new st,a=new ge,o=new w1({depthPacking:af}),l=new E1,c={},h=e.maxTextureSize,u={[fi]:qe,[qe]:fi,[hn]:hn},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:T1,fragmentShader:A1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ee;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Vt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let p=this.type;this.render=function(R,P,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const A=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ci),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const B=p!==Vn&&this.type===Vn,W=p===Vn&&this.type!==Vn;for(let j=0,$=R.length;j<$;j++){const nt=R[j],q=nt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const ft=q.getFrameExtents();if(s.multiply(ft),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,q.mapSize.y=r.y)),q.map===null||B===!0||W===!0){const Et=this.type!==Vn?{minFilter:sn,magFilter:sn}:{};q.map!==null&&q.map.dispose(),q.map=new di(s.x,s.y,Et),q.map.texture.name=nt.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const xt=q.getViewportCount();for(let Et=0;Et<xt;Et++){const Yt=q.getViewport(Et);a.set(r.x*Yt.x,r.y*Yt.y,r.x*Yt.z,r.y*Yt.w),G.viewport(a),q.updateMatrices(nt,Et),n=q.getFrustum(),y(P,U,q.camera,nt,this.type)}q.isPointLightShadow!==!0&&this.type===Vn&&b(q,U),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(A,w,F)};function b(R,P){const U=t.update(M);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new di(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,U,f,M,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,U,d,M,null)}function S(R,P,U,A){let w=null;const F=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)w=F;else if(w=U.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const G=w.uuid,B=P.uuid;let W=c[G];W===void 0&&(W={},c[G]=W);let j=W[B];j===void 0&&(j=w.clone(),W[B]=j,P.addEventListener("dispose",L)),w=j}if(w.visible=P.visible,w.wireframe=P.wireframe,A===Vn?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:u[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const G=i.properties.get(w);G.light=U}return w}function y(R,P,U,A,w){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Vn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const B=t.update(R),W=R.material;if(Array.isArray(W)){const j=B.groups;for(let $=0,nt=j.length;$<nt;$++){const q=j[$],ft=W[q.materialIndex];if(ft&&ft.visible){const xt=S(R,ft,A,w);R.onBeforeShadow(i,R,P,U,B,xt,q),i.renderBufferDirect(U,null,B,xt,R,q),R.onAfterShadow(i,R,P,U,B,xt,q)}}}else if(W.visible){const j=S(R,W,A,w);R.onBeforeShadow(i,R,P,U,B,j,null),i.renderBufferDirect(U,null,B,j,R,null),R.onAfterShadow(i,R,P,U,B,j,null)}}const G=R.children;for(let B=0,W=G.length;B<W;B++)y(G[B],P,U,A,w)}function L(R){R.target.removeEventListener("dispose",L);for(const U in c){const A=c[U],w=R.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}const R1={[ao]:oo,[lo]:uo,[co]:fo,[ys]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:ys};function P1(i,t){function e(){let k=!1;const mt=new ge;let Y=null;const Q=new ge(0,0,0,0);return{setMask:function(_t){Y!==_t&&!k&&(i.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){k=_t},setClear:function(_t,gt,$t,we,ke){ke===!0&&(_t*=we,gt*=we,$t*=we),mt.set(_t,gt,$t,we),Q.equals(mt)===!1&&(i.clearColor(_t,gt,$t,we),Q.copy(mt))},reset:function(){k=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let k=!1,mt=!1,Y=null,Q=null,_t=null;return{setReversed:function(gt){if(mt!==gt){const $t=t.get("EXT_clip_control");mt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const we=_t;_t=null,this.setClear(we)}mt=gt},getReversed:function(){return mt},setTest:function(gt){gt?ht(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(gt){Y!==gt&&!k&&(i.depthMask(gt),Y=gt)},setFunc:function(gt){if(mt&&(gt=R1[gt]),Q!==gt){switch(gt){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=gt}},setLocked:function(gt){k=gt},setClear:function(gt){_t!==gt&&(mt&&(gt=1-gt),i.clearDepth(gt),_t=gt)},reset:function(){k=!1,Y=null,Q=null,_t=null,mt=!1}}}function s(){let k=!1,mt=null,Y=null,Q=null,_t=null,gt=null,$t=null,we=null,ke=null;return{setTest:function(he){k||(he?ht(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(he){mt!==he&&!k&&(i.stencilMask(he),mt=he)},setFunc:function(he,dn,Fn){(Y!==he||Q!==dn||_t!==Fn)&&(i.stencilFunc(he,dn,Fn),Y=he,Q=dn,_t=Fn)},setOp:function(he,dn,Fn){(gt!==he||$t!==dn||we!==Fn)&&(i.stencilOp(he,dn,Fn),gt=he,$t=dn,we=Fn)},setLocked:function(he){k=he},setClear:function(he){ke!==he&&(i.clearStencil(he),ke=he)},reset:function(){k=!1,mt=null,Y=null,Q=null,_t=null,gt=null,$t=null,we=null,ke=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,M=!1,g=null,p=null,b=null,S=null,y=null,L=null,R=null,P=new qt(0,0,0),U=0,A=!1,w=null,F=null,G=null,B=null,W=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,nt=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=nt>=1):q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=nt>=2);let ft=null,xt={};const Et=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),ae=new ge().fromArray(Et),K=new ge().fromArray(Yt);function lt(k,mt,Y,Q){const _t=new Uint8Array(4),gt=i.createTexture();i.bindTexture(k,gt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<Y;$t++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(mt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return gt}const Tt={};Tt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(ys),rt(!1),bt($l),ht(i.CULL_FACE),N(ci);function ht(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ut(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Wt(k,mt){return u[k]!==mt?(i.bindFramebuffer(k,mt),u[k]=mt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ot(k,mt){let Y=d,Q=!1;if(k){Y=f.get(mt),Y===void 0&&(Y=[],f.set(mt,Y));const _t=k.textures;if(Y.length!==_t.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,$t=_t.length;gt<$t;gt++)Y[gt]=i.COLOR_ATTACHMENT0+gt;Y.length=_t.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function ie(k){return m!==k?(i.useProgram(k),m=k,!0):!1}const tt={[Pi]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Lu]:i.FUNC_REVERSE_SUBTRACT};tt[Du]=i.MIN,tt[Uu]=i.MAX;const ot={[Nu]:i.ZERO,[Fu]:i.ONE,[ku]:i.SRC_COLOR,[so]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[ro]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function N(k,mt,Y,Q,_t,gt,$t,we,ke,he){if(k===ci){M===!0&&(Ut(i.BLEND),M=!1);return}if(M===!1&&(ht(i.BLEND),M=!0),k!==Pu){if(k!==g||he!==A){if((p!==Pi||y!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,y=Pi),he)switch(k){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,S=null,L=null,R=null,P.set(0,0,0),U=0,g=k,A=he}return}_t=_t||mt,gt=gt||Y,$t=$t||Q,(mt!==p||_t!==y)&&(i.blendEquationSeparate(tt[mt],tt[_t]),p=mt,y=_t),(Y!==b||Q!==S||gt!==L||$t!==R)&&(i.blendFuncSeparate(ot[Y],ot[Q],ot[gt],ot[$t]),b=Y,S=Q,L=gt,R=$t),(we.equals(P)===!1||ke!==U)&&(i.blendColor(we.r,we.g,we.b,ke),P.copy(we),U=ke),g=k,A=!1}function It(k,mt){k.side===hn?Ut(i.CULL_FACE):ht(i.CULL_FACE);let Y=k.side===qe;mt&&(Y=!Y),rt(Y),k.blending===fs&&k.transparent===!1?N(ci):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const Q=k.stencilWrite;o.setTest(Q),Q&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function bt(k){k!==Au?(ht(i.CULL_FACE),k!==F&&(k===$l?i.cullFace(i.BACK):k===Cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),F=k}function ut(k){k!==G&&($&&i.lineWidth(k),G=k)}function Ft(k,mt,Y){k?(ht(i.POLYGON_OFFSET_FILL),(B!==mt||W!==Y)&&(i.polygonOffset(mt,Y),B=mt,W=Y)):Ut(i.POLYGON_OFFSET_FILL)}function yt(k){k?ht(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function I(k){k===void 0&&(k=i.TEXTURE0+j-1),ft!==k&&(i.activeTexture(k),ft=k)}function E(k,mt,Y){Y===void 0&&(ft===null?Y=i.TEXTURE0+j-1:Y=ft);let Q=xt[Y];Q===void 0&&(Q={type:void 0,texture:void 0},xt[Y]=Q),(Q.type!==k||Q.texture!==mt)&&(ft!==Y&&(i.activeTexture(Y),ft=Y),i.bindTexture(k,mt||Tt[k]),Q.type=k,Q.texture=mt)}function H(){const k=xt[ft];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(k){ae.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ae.copy(k))}function wt(k){K.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function ee(k,mt){let Y=c.get(mt);Y===void 0&&(Y=new WeakMap,c.set(mt,Y));let Q=Y.get(k);Q===void 0&&(Q=i.getUniformBlockIndex(mt,k.name),Y.set(k,Q))}function Jt(k,mt){const Q=c.get(mt).get(k);l.get(mt)!==Q&&(i.uniformBlockBinding(mt,Q,k.__bindingPointIndex),l.set(mt,Q))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ft=null,xt={},u={},f=new WeakMap,d=[],m=null,M=!1,g=null,p=null,b=null,S=null,y=null,L=null,R=null,P=new qt(0,0,0),U=0,A=!1,w=null,F=null,G=null,B=null,W=null,ae.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Ut,bindFramebuffer:Wt,drawBuffers:Ot,useProgram:ie,setBlending:N,setMaterial:It,setFlipSided:rt,setCullFace:bt,setLineWidth:ut,setPolygonOffset:Ft,setScissorTest:yt,activeTexture:I,bindTexture:E,unbindTexture:H,compressedTexImage2D:Z,compressedTexImage3D:it,texImage2D:St,texImage3D:kt,updateUBOMapping:ee,uniformBlockBinding:Jt,texStorage2D:te,texStorage3D:at,texSubImage2D:J,texSubImage3D:At,compressedTexSubImage2D:pt,compressedTexSubImage3D:Mt,scissor:Ht,viewport:wt,reset:_e}}function Xc(i,t,e,n){const s=I1(n);switch(e){case Ph:return i*t;case Lh:return i*t;case Dh:return i*t*2;case fl:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case Uh:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case Ih:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case $r:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:case yo:return Math.max(i,16)*Math.max(t,8)/4;case vo:case xo:return Math.max(i,8)*Math.max(t,8)/2;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kr:case Oo:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nh:case Bo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I1(i){switch(i){case Un:case Ah:return{byteLength:1,components:1};case rr:case Ch:case Ts:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Ui:case cl:case Rn:return{byteLength:4,components:1};case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function L1(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return d?new OffscreenCanvas(I,E):aa("canvas")}function M(I,E,H){let Z=1;const it=yt(I);if((it.width>H||it.height>H)&&(Z=H/Math.max(it.width,it.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const J=Math.floor(Z*it.width),At=Math.floor(Z*it.height);u===void 0&&(u=m(J,At));const pt=E?m(J,At):u;return pt.width=J,pt.height=At,pt.getContext("2d").drawImage(I,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+At+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,E,H,Z,it=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=E;if(E===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),E===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),E===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),E===i.RGBA){const At=it?fa:se.getTransfer(Z);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=At===de?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(I,E){let H;return I?E===null||E===Ui||E===Ss?H=i.DEPTH24_STENCIL8:E===Rn?H=i.DEPTH32F_STENCIL8:E===rr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ui||E===Ss?H=i.DEPTH_COMPONENT24:E===Rn?H=i.DEPTH_COMPONENT32F:E===rr&&(H=i.DEPTH_COMPONENT16),H}function L(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==sn&&I.minFilter!==yn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){const E=I.target;E.removeEventListener("dispose",R),U(E),E.isVideoTexture&&h.delete(E)}function P(I){const E=I.target;E.removeEventListener("dispose",P),w(E)}function U(I){const E=n.get(I);if(E.__webglInit===void 0)return;const H=I.source,Z=f.get(H);if(Z){const it=Z[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&A(I),Object.keys(Z).length===0&&f.delete(H)}n.remove(I)}function A(I){const E=n.get(I);i.deleteTexture(E.__webglTexture);const H=I.source,Z=f.get(H);delete Z[E.__cacheKey],a.memory.textures--}function w(I){const E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let it=0;it<E.__webglFramebuffer[Z].length;it++)i.deleteFramebuffer(E.__webglFramebuffer[Z][it]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=I.textures;for(let Z=0,it=H.length;Z<it;Z++){const J=n.get(H[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(H[Z])}n.remove(I)}let F=0;function G(){F=0}function B(){const I=F;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function W(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function j(I,E){const H=n.get(I);if(I.isVideoTexture&&ut(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){const Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,I,E);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function $(I,E){const H=n.get(I);if(I.version>0&&H.__version!==I.version){K(H,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function nt(I,E){const H=n.get(I);if(I.version>0&&H.__version!==I.version){K(H,I,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function q(I,E){const H=n.get(I);if(I.version>0&&H.__version!==I.version){lt(H,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}const ft={[sa]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},xt={[sn]:i.NEAREST,[sf]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},Et={[lf]:i.NEVER,[pf]:i.ALWAYS,[cf]:i.LESS,[kh]:i.LEQUAL,[hf]:i.EQUAL,[df]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function Yt(I,E){if(E.type===Rn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===yn||E.magFilter===xa||E.magFilter===gr||E.magFilter===Xn||E.minFilter===yn||E.minFilter===xa||E.minFilter===gr||E.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ft[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ft[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ft[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,xt[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,xt[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Et[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===sn||E.minFilter!==gr&&E.minFilter!==Xn||E.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ae(I,E){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",R));const Z=E.source;let it=f.get(Z);it===void 0&&(it={},f.set(Z,it));const J=W(E);if(J!==I.__cacheKey){it[J]===void 0&&(it[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[J].usedTimes++;const At=it[I.__cacheKey];At!==void 0&&(it[I.__cacheKey].usedTimes--,At.usedTimes===0&&A(E)),I.__cacheKey=J,I.__webglTexture=it[J].texture}return H}function K(I,E,H){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);const it=ae(I,E),J=E.source;e.bindTexture(Z,I.__webglTexture,i.TEXTURE0+H);const At=n.get(J);if(J.version!==At.__version||it===!0){e.activeTexture(i.TEXTURE0+H);const pt=se.getPrimaries(se.workingColorSpace),Mt=E.colorSpace===ri?null:se.getPrimaries(E.colorSpace),te=E.colorSpace===ri||pt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=M(E.image,!1,s.maxTextureSize);at=Ft(E,at);const St=r.convert(E.format,E.colorSpace),kt=r.convert(E.type);let Ht=S(E.internalFormat,St,kt,E.colorSpace,E.isVideoTexture);Yt(Z,E);let wt;const ee=E.mipmaps,Jt=E.isVideoTexture!==!0,_e=At.__version===void 0||it===!0,k=J.dataReady,mt=L(E,at);if(E.isDepthTexture)Ht=y(E.format===ws,E.type),_e&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,Ht,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,St,kt,null));else if(E.isDataTexture)if(ee.length>0){Jt&&_e&&e.texStorage2D(i.TEXTURE_2D,mt,Ht,ee[0].width,ee[0].height);for(let Y=0,Q=ee.length;Y<Q;Y++)wt=ee[Y],Jt?k&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,St,kt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,wt.width,wt.height,0,St,kt,wt.data);E.generateMipmaps=!1}else Jt?(_e&&e.texStorage2D(i.TEXTURE_2D,mt,Ht,at.width,at.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,St,kt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,St,kt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Jt&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Ht,ee[0].width,ee[0].height,at.depth);for(let Y=0,Q=ee.length;Y<Q;Y++)if(wt=ee[Y],E.format!==Mn)if(St!==null)if(Jt){if(k)if(E.layerUpdates.size>0){const _t=Xc(wt.width,wt.height,E.format,E.type);for(const gt of E.layerUpdates){const $t=wt.data.subarray(gt*_t/wt.data.BYTES_PER_ELEMENT,(gt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,gt,wt.width,wt.height,1,St,$t)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,at.depth,St,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,wt.width,wt.height,at.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,at.depth,St,kt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,wt.width,wt.height,at.depth,0,St,kt,wt.data)}else{Jt&&_e&&e.texStorage2D(i.TEXTURE_2D,mt,Ht,ee[0].width,ee[0].height);for(let Y=0,Q=ee.length;Y<Q;Y++)wt=ee[Y],E.format!==Mn?St!==null?Jt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,St,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ht,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?k&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,St,kt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,wt.width,wt.height,0,St,kt,wt.data)}else if(E.isDataArrayTexture)if(Jt){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Ht,at.width,at.height,at.depth),k)if(E.layerUpdates.size>0){const Y=Xc(at.width,at.height,E.format,E.type);for(const Q of E.layerUpdates){const _t=at.data.subarray(Q*Y/at.data.BYTES_PER_ELEMENT,(Q+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,St,kt,_t)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,kt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,at.width,at.height,at.depth,0,St,kt,at.data);else if(E.isData3DTexture)Jt?(_e&&e.texStorage3D(i.TEXTURE_3D,mt,Ht,at.width,at.height,at.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,kt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,at.width,at.height,at.depth,0,St,kt,at.data);else if(E.isFramebufferTexture){if(_e)if(Jt)e.texStorage2D(i.TEXTURE_2D,mt,Ht,at.width,at.height);else{let Y=at.width,Q=at.height;for(let _t=0;_t<mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ht,Y,Q,0,St,kt,null),Y>>=1,Q>>=1}}else if(ee.length>0){if(Jt&&_e){const Y=yt(ee[0]);e.texStorage2D(i.TEXTURE_2D,mt,Ht,Y.width,Y.height)}for(let Y=0,Q=ee.length;Y<Q;Y++)wt=ee[Y],Jt?k&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St,kt,wt):e.texImage2D(i.TEXTURE_2D,Y,Ht,St,kt,wt);E.generateMipmaps=!1}else if(Jt){if(_e){const Y=yt(at);e.texStorage2D(i.TEXTURE_2D,mt,Ht,Y.width,Y.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,kt,at)}else e.texImage2D(i.TEXTURE_2D,0,Ht,St,kt,at);g(E)&&p(Z),At.__version=J.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function lt(I,E,H){if(E.image.length!==6)return;const Z=ae(I,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);const J=n.get(it);if(it.version!==J.__version||Z===!0){e.activeTexture(i.TEXTURE0+H);const At=se.getPrimaries(se.workingColorSpace),pt=E.colorSpace===ri?null:se.getPrimaries(E.colorSpace),Mt=E.colorSpace===ri||At===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const te=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,St=[];for(let Q=0;Q<6;Q++)!te&&!at?St[Q]=M(E.image[Q],!0,s.maxCubemapSize):St[Q]=at?E.image[Q].image:E.image[Q],St[Q]=Ft(E,St[Q]);const kt=St[0],Ht=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),ee=S(E.internalFormat,Ht,wt,E.colorSpace),Jt=E.isVideoTexture!==!0,_e=J.__version===void 0||Z===!0,k=it.dataReady;let mt=L(E,kt);Yt(i.TEXTURE_CUBE_MAP,E);let Y;if(te){Jt&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,ee,kt.width,kt.height);for(let Q=0;Q<6;Q++){Y=St[Q].mipmaps;for(let _t=0;_t<Y.length;_t++){const gt=Y[_t];E.format!==Mn?Ht!==null?Jt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,gt.width,gt.height,Ht,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,ee,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,gt.width,gt.height,Ht,wt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,ee,gt.width,gt.height,0,Ht,wt,gt.data)}}}else{if(Y=E.mipmaps,Jt&&_e){Y.length>0&&mt++;const Q=yt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){Jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,St[Q].width,St[Q].height,Ht,wt,St[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,St[Q].width,St[Q].height,0,Ht,wt,St[Q].data);for(let _t=0;_t<Y.length;_t++){const $t=Y[_t].image[Q].image;Jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,$t.width,$t.height,Ht,wt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,ee,$t.width,$t.height,0,Ht,wt,$t.data)}}else{Jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ht,wt,St[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Ht,wt,St[Q]);for(let _t=0;_t<Y.length;_t++){const gt=Y[_t];Jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Ht,wt,gt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,ee,Ht,wt,gt.image[Q])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),J.__version=it.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Tt(I,E,H,Z,it,J){const At=r.convert(H.format,H.colorSpace),pt=r.convert(H.type),Mt=S(H.internalFormat,At,pt,H.colorSpace),te=n.get(E),at=n.get(H);if(at.__renderTarget=E,!te.__hasExternalTextures){const St=Math.max(1,E.width>>J),kt=Math.max(1,E.height>>J);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,J,Mt,St,kt,E.depth,0,At,pt,null):e.texImage2D(it,J,Mt,St,kt,0,At,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),bt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,it,at.__webglTexture,0,rt(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,it,at.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){const Z=E.depthTexture,it=Z&&Z.isDepthTexture?Z.type:null,J=y(E.stencilBuffer,it),At=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=rt(E);bt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,J,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{const Z=E.textures;for(let it=0;it<Z.length;it++){const J=Z[it],At=r.convert(J.format,J.colorSpace),pt=r.convert(J.type),Mt=S(J.internalFormat,At,pt,J.colorSpace),te=rt(E);H&&bt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Mt,E.width,E.height):bt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),j(E.depthTexture,0);const it=Z.__webglTexture,J=rt(E);if(E.depthTexture.format===ds)bt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(E.depthTexture.format===ws)bt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Wt(I){const E=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const Z=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",it)};Z.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=Z}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ut(E.__webglFramebuffer,I)}else if(H){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),ht(E.__webglDepthbuffer[Z],I,!1);else{const it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ht(E.__webglDepthbuffer,I,!1);else{const Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(I,E,H){const Z=n.get(I);E!==void 0&&Tt(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Wt(I)}function ie(I){const E=I.texture,H=n.get(I),Z=n.get(E);I.addEventListener("dispose",P);const it=I.textures,J=I.isWebGLCubeRenderTarget===!0,At=it.length>1;if(At||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,a.memory.textures++),J){H.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[pt]=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)H.__webglFramebuffer[pt][Mt]=i.createFramebuffer()}else H.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)H.__webglFramebuffer[pt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(At)for(let pt=0,Mt=it.length;pt<Mt;pt++){const te=n.get(it[pt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&bt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){const Mt=it[pt];H.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[pt]);const te=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),St=S(Mt.internalFormat,te,at,Mt.colorSpace,I.isXRRenderTarget===!0),kt=rt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,St,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,H.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)Tt(H.__webglFramebuffer[pt][Mt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Mt);else Tt(H.__webglFramebuffer[pt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let pt=0,Mt=it.length;pt<Mt;pt++){const te=it[pt],at=n.get(te);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Yt(i.TEXTURE_2D,te),Tt(H.__webglFramebuffer,I,te,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),g(te)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Z.__webglTexture),Yt(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)Tt(H.__webglFramebuffer[Mt],I,E,i.COLOR_ATTACHMENT0,pt,Mt);else Tt(H.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,pt,0);g(E)&&p(pt),e.unbindTexture()}I.depthBuffer&&Wt(I)}function tt(I){const E=I.textures;for(let H=0,Z=E.length;H<Z;H++){const it=E[H];if(g(it)){const J=b(I),At=n.get(it).__webglTexture;e.bindTexture(J,At),p(J),e.unbindTexture()}}}const ot=[],N=[];function It(I){if(I.samples>0){if(bt(I)===!1){const E=I.textures,H=I.width,Z=I.height;let it=i.COLOR_BUFFER_BIT;const J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),pt=E.length>1;if(pt)for(let Mt=0;Mt<E.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Mt=0;Mt<E.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);const te=n.get(E[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,H,Z,0,0,H,Z,it,i.NEAREST),l===!0&&(ot.length=0,N.length=0,ot.push(i.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ot.push(J),N.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Mt=0;Mt<E.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);const te=n.get(E[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function rt(I){return Math.min(s.maxSamples,I.samples)}function bt(I){const E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ut(I){const E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ft(I,E){const H=I.colorSpace,Z=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==As&&H!==ri&&(se.getTransfer(H)===de?(Z!==Mn||it!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=nt,this.setTextureCube=q,this.rebindTextures=Ot,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=bt}function D1(i,t){function e(n,s=ri){let r;const a=se.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.BYTE;if(n===Ch)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Ih)return i.RGB;if(n===Mn)return i.RGBA;if(n===Lh)return i.LUMINANCE;if(n===Dh)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===Uh)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===$r||n===jr||n===Zr||n===Jr)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===_o||n===xo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===bo||n===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===bo)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ao)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===Oo||n===zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kr)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nh||n===Bo||n===Go||n===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class U1 extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class et extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const N1={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const M of t.hand.values()){const g=e.getJointPose(M,n),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(N1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`;class O1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new wn({vertexShader:F1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z1 extends Cs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const M=new O1,g=e.getContextAttributes();let p=null,b=null;const S=[],y=[],L=new st;let R=null;const P=new nn;P.viewport=new ge;const U=new nn;U.viewport=new ge;const A=[P,U],w=new U1;let F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=S[K];return lt===void 0&&(lt=new qa,S[K]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=S[K];return lt===void 0&&(lt=new qa,S[K]=lt),lt.getGripSpace()},this.getHand=function(K){let lt=S[K];return lt===void 0&&(lt=new qa,S[K]=lt),lt.getHandSpace()};function B(K){const lt=y.indexOf(K.inputSource);if(lt===-1)return;const Tt=S[lt];Tt!==void 0&&(Tt.update(K.inputSource,K.frame,c||a),Tt.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let K=0;K<S.length;K++){const lt=y[K];lt!==null&&(y[K]=null,S[K].disconnect(lt))}F=null,G=null,M.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const lt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new di(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let lt=null,Tt=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=g.stencil?ws:ds,Tt=g.stencil?Ss:Ui);const Ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new di(f.textureWidth,f.textureHeight,{format:Mn,type:Un,depthTexture:new Ml(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function j(K){for(let lt=0;lt<K.removed.length;lt++){const Tt=K.removed[lt],ht=y.indexOf(Tt);ht>=0&&(y[ht]=null,S[ht].disconnect(Tt))}for(let lt=0;lt<K.added.length;lt++){const Tt=K.added[lt];let ht=y.indexOf(Tt);if(ht===-1){for(let Wt=0;Wt<S.length;Wt++)if(Wt>=y.length){y.push(Tt),ht=Wt;break}else if(y[Wt]===null){y[Wt]=Tt,ht=Wt;break}if(ht===-1)break}const Ut=S[ht];Ut&&Ut.connect(Tt)}}const $=new D,nt=new D;function q(K,lt,Tt){$.setFromMatrixPosition(lt.matrixWorld),nt.setFromMatrixPosition(Tt.matrixWorld);const ht=$.distanceTo(nt),Ut=lt.projectionMatrix.elements,Wt=Tt.projectionMatrix.elements,Ot=Ut[14]/(Ut[10]-1),ie=Ut[14]/(Ut[10]+1),tt=(Ut[9]+1)/Ut[5],ot=(Ut[9]-1)/Ut[5],N=(Ut[8]-1)/Ut[0],It=(Wt[8]+1)/Wt[0],rt=Ot*N,bt=Ot*It,ut=ht/(-N+It),Ft=ut*-N;if(lt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ft),K.translateZ(ut),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ut[10]===-1)K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const yt=Ot+ut,I=ie+ut,E=rt-Ft,H=bt+(ht-Ft),Z=tt*ie/I*yt,it=ot*ie/I*yt;K.projectionMatrix.makePerspective(E,H,Z,it,yt,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ft(K,lt){lt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let lt=K.near,Tt=K.far;M.texture!==null&&(M.depthNear>0&&(lt=M.depthNear),M.depthFar>0&&(Tt=M.depthFar)),w.near=U.near=P.near=lt,w.far=U.far=P.far=Tt,(F!==w.near||G!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),F=w.near,G=w.far),P.layers.mask=K.layers.mask|2,U.layers.mask=K.layers.mask|4,w.layers.mask=P.layers.mask|U.layers.mask;const ht=K.parent,Ut=w.cameras;ft(w,ht);for(let Wt=0;Wt<Ut.length;Wt++)ft(Ut[Wt],ht);Ut.length===2?q(w,P,U):w.projectionMatrix.copy(P.projectionMatrix),xt(K,w,ht)};function xt(K,lt,Tt){Tt===null?K.matrix.copy(lt.matrixWorld):(K.matrix.copy(Tt.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ar*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(w)};let Et=null;function Yt(K,lt){if(h=lt.getViewerPose(c||a),m=lt,h!==null){const Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let ht=!1;Tt.length!==w.cameras.length&&(w.cameras.length=0,ht=!0);for(let Wt=0;Wt<Tt.length;Wt++){const Ot=Tt[Wt];let ie=null;if(d!==null)ie=d.getViewport(Ot);else{const ot=u.getViewSubImage(f,Ot);ie=ot.viewport,Wt===0&&(t.setRenderTargetTextures(b,ot.colorTexture,f.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(b))}let tt=A[Wt];tt===void 0&&(tt=new nn,tt.layers.enable(Wt),tt.viewport=new ge,A[Wt]=tt),tt.matrix.fromArray(Ot.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ot.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ie.x,ie.y,ie.width,ie.height),Wt===0&&(w.matrix.copy(tt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ht===!0&&w.cameras.push(tt)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const Wt=u.getDepthInformation(Tt[0]);Wt&&Wt.isValid&&Wt.texture&&M.init(t,Wt,s.renderState)}}for(let Tt=0;Tt<S.length;Tt++){const ht=y[Tt],Ut=S[Tt];ht!==null&&Ut!==void 0&&Ut.update(ht,lt,c||a)}Et&&Et(K,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}const ae=new $h;ae.setAnimationLoop(Yt),this.setAnimationLoop=function(K){Et=K},this.dispose=function(){}}}const Si=new Sn,B1=new ce;function G1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Xh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,b,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),S=b.envMap,y=b.envMapRotation;S&&(g.envMap.value=S,Si.copy(y),Si.x*=-1,Si.y*=-1,Si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),g.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(Si)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H1(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){const y=S.program;n.uniformBlockBinding(b,y)}function c(b,S){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));const L=S.program;n.updateUBOMapping(b,L);const R=t.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function h(b){const S=u();b.__bindingPointIndex=S;const y=i.createBuffer(),L=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const S=s[b.id],y=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,P=y.length;R<P;R++){const U=Array.isArray(y[R])?y[R]:[y[R]];for(let A=0,w=U.length;A<w;A++){const F=U[A];if(d(F,R,A,L)===!0){const G=F.__offset,B=Array.isArray(F.value)?F.value:[F.value];let W=0;for(let j=0;j<B.length;j++){const $=B[j],nt=M($);typeof $=="number"||typeof $=="boolean"?(F.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,G+W,F.__data)):$.isMatrix3?(F.__data[0]=$.elements[0],F.__data[1]=$.elements[1],F.__data[2]=$.elements[2],F.__data[3]=0,F.__data[4]=$.elements[3],F.__data[5]=$.elements[4],F.__data[6]=$.elements[5],F.__data[7]=0,F.__data[8]=$.elements[6],F.__data[9]=$.elements[7],F.__data[10]=$.elements[8],F.__data[11]=0):($.toArray(F.__data,W),W+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,S,y,L){const R=b.value,P=S+"_"+y;if(L[P]===void 0)return typeof R=="number"||typeof R=="boolean"?L[P]=R:L[P]=R.clone(),!0;{const U=L[P];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return L[P]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function m(b){const S=b.uniforms;let y=0;const L=16;for(let P=0,U=S.length;P<U;P++){const A=Array.isArray(S[P])?S[P]:[S[P]];for(let w=0,F=A.length;w<F;w++){const G=A[w],B=Array.isArray(G.value)?G.value:[G.value];for(let W=0,j=B.length;W<j;W++){const $=B[W],nt=M($),q=y%L,ft=q%nt.boundary,xt=q+ft;y+=ft,xt!==0&&L-xt<nt.storage&&(y+=L-xt),G.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=nt.storage}}}const R=y%L;return R>0&&(y+=L-R),b.__size=y,b.__cache={},this}function M(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){const S=b.target;S.removeEventListener("dispose",g);const y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class V1{constructor(t={}){const{canvas:e=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),M=new Int32Array(4);let g=null,p=null;const b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Yn,this.toneMappingExposure=1;const y=this;let L=!1,R=0,P=0,U=null,A=-1,w=null;const F=new ge,G=new ge;let B=null;const W=new qt(0);let j=0,$=e.width,nt=e.height,q=1,ft=null,xt=null;const Et=new ge(0,0,$,nt),Yt=new ge(0,0,$,nt);let ae=!1;const K=new _l;let lt=!1,Tt=!1;const ht=new ce,Ut=new ce,Wt=new D,Ot=new ge,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function ot(){return U===null?q:1}let N=n;function It(C,O){return e.getContext(C,O)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${al}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){const O="webgl2";if(N=It(O,C),N===null)throw It(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let rt,bt,ut,Ft,yt,I,E,H,Z,it,J,At,pt,Mt,te,at,St,kt,Ht,wt,ee,Jt,_e,k;function mt(){rt=new $p(N),rt.init(),Jt=new D1(N,rt),bt=new Hp(N,rt,t,Jt),ut=new P1(N,rt),bt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Ft=new Jp(N),yt=new m1,I=new L1(N,rt,ut,yt,bt,Jt,Ft),E=new Wp(y),H=new Yp(y),Z=new s0(N),_e=new Bp(N,Z),it=new jp(N,Z,Ft,_e),J=new Qp(N,it,Z,Ft),Ht=new Kp(N,bt,I),at=new Vp(yt),At=new p1(y,E,H,rt,bt,_e,at),pt=new G1(y,yt),Mt=new v1,te=new S1(rt),kt=new zp(y,E,H,ut,J,d,l),St=new C1(y,J,bt),k=new H1(N,Ft,bt,ut),wt=new Gp(N,rt,Ft),ee=new Zp(N,rt,Ft),Ft.programs=At.programs,y.capabilities=bt,y.extensions=rt,y.properties=yt,y.renderLists=Mt,y.shadowMap=St,y.state=ut,y.info=Ft}mt();const Y=new z1(y,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=rt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=rt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize($,nt,!1))},this.getSize=function(C){return C.set($,nt)},this.setSize=function(C,O,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=C,nt=O,e.width=Math.floor(C*q),e.height=Math.floor(O*q),V===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set($*q,nt*q).floor()},this.setDrawingBufferSize=function(C,O,V){$=C,nt=O,q=V,e.width=Math.floor(C*V),e.height=Math.floor(O*V),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(Et)},this.setViewport=function(C,O,V,X){C.isVector4?Et.set(C.x,C.y,C.z,C.w):Et.set(C,O,V,X),ut.viewport(F.copy(Et).multiplyScalar(q).round())},this.getScissor=function(C){return C.copy(Yt)},this.setScissor=function(C,O,V,X){C.isVector4?Yt.set(C.x,C.y,C.z,C.w):Yt.set(C,O,V,X),ut.scissor(G.copy(Yt).multiplyScalar(q).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(C){ut.setScissorTest(ae=C)},this.setOpaqueSort=function(C){ft=C},this.setTransparentSort=function(C){xt=C},this.getClearColor=function(C){return C.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(C=!0,O=!0,V=!0){let X=0;if(C){let z=!1;if(U!==null){const ct=U.texture.format;z=ct===ml||ct===pl||ct===dl}if(z){const ct=U.texture.type,vt=ct===Un||ct===Ui||ct===rr||ct===Ss||ct===hl||ct===ul,Ct=kt.getClearColor(),Rt=kt.getClearAlpha(),Xt=Ct.r,jt=Ct.g,Pt=Ct.b;vt?(m[0]=Xt,m[1]=jt,m[2]=Pt,m[3]=Rt,N.clearBufferuiv(N.COLOR,0,m)):(M[0]=Xt,M[1]=jt,M[2]=Pt,M[3]=Rt,N.clearBufferiv(N.COLOR,0,M))}else X|=N.COLOR_BUFFER_BIT}O&&(X|=N.DEPTH_BUFFER_BIT),V&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Mt.dispose(),te.dispose(),yt.dispose(),E.dispose(),H.dispose(),J.dispose(),_e.dispose(),k.dispose(),At.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Bl),Y.removeEventListener("sessionend",Gl),vi.stop()};function Q(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const C=Ft.autoReset,O=St.enabled,V=St.autoUpdate,X=St.needsUpdate,z=St.type;mt(),Ft.autoReset=C,St.enabled=O,St.autoUpdate=V,St.needsUpdate=X,St.type=z}function gt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){const O=C.target;O.removeEventListener("dispose",$t),we(O)}function we(C){ke(C),yt.remove(C)}function ke(C){const O=yt.get(C).programs;O!==void 0&&(O.forEach(function(V){At.releaseProgram(V)}),C.isShaderMaterial&&At.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,V,X,z,ct){O===null&&(O=ie);const vt=z.isMesh&&z.matrixWorld.determinant()<0,Ct=wu(C,O,V,X,z);ut.setMaterial(X,vt);let Rt=V.index,Xt=1;if(X.wireframe===!0){if(Rt=it.getWireframeAttribute(V),Rt===void 0)return;Xt=2}const jt=V.drawRange,Pt=V.attributes.position;let re=jt.start*Xt,xe=(jt.start+jt.count)*Xt;ct!==null&&(re=Math.max(re,ct.start*Xt),xe=Math.min(xe,(ct.start+ct.count)*Xt)),Rt!==null?(re=Math.max(re,0),xe=Math.min(xe,Rt.count)):Pt!=null&&(re=Math.max(re,0),xe=Math.min(xe,Pt.count));const ye=xe-re;if(ye<0||ye===1/0)return;_e.setup(z,X,Ct,V,Rt);let je,oe=wt;if(Rt!==null&&(je=Z.get(Rt),oe=ee,oe.setIndex(je)),z.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*ot()),oe.setMode(N.LINES)):oe.setMode(N.TRIANGLES);else if(z.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),ut.setLineWidth(Lt*ot()),z.isLineSegments?oe.setMode(N.LINES):z.isLineLoop?oe.setMode(N.LINE_LOOP):oe.setMode(N.LINE_STRIP)}else z.isPoints?oe.setMode(N.POINTS):z.isSprite&&oe.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Lt=z._multiDrawStarts,kn=z._multiDrawCounts,le=z._multiDrawCount,pn=Rt?Z.get(Rt).bytesPerElement:1,zi=yt.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<le;Qe++)zi.setValue(N,"_gl_DrawID",Qe),oe.render(Lt[Qe]/pn,kn[Qe])}else if(z.isInstancedMesh)oe.renderInstances(re,ye,z.count);else if(V.isInstancedBufferGeometry){const Lt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,kn=Math.min(V.instanceCount,Lt);oe.renderInstances(re,ye,kn)}else oe.render(re,ye)};function he(C,O,V){C.transparent===!0&&C.side===hn&&C.forceSinglePass===!1?(C.side=qe,C.needsUpdate=!0,mr(C,O,V),C.side=fi,C.needsUpdate=!0,mr(C,O,V),C.side=hn):mr(C,O,V)}this.compile=function(C,O,V=null){V===null&&(V=C),p=te.get(V),p.init(O),S.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),C!==V&&C.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ct=z.material;if(ct)if(Array.isArray(ct))for(let vt=0;vt<ct.length;vt++){const Ct=ct[vt];he(Ct,V,z),X.add(Ct)}else he(ct,V,z),X.add(ct)}),S.pop(),p=null,X},this.compileAsync=function(C,O,V=null){const X=this.compile(C,O,V);return new Promise(z=>{function ct(){if(X.forEach(function(vt){yt.get(vt).currentProgram.isReady()&&X.delete(vt)}),X.size===0){z(C);return}setTimeout(ct,10)}rt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let dn=null;function Fn(C){dn&&dn(C)}function Bl(){vi.stop()}function Gl(){vi.start()}const vi=new $h;vi.setAnimationLoop(Fn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(C){dn=C,Y.setAnimationLoop(C),C===null?vi.stop():vi.start()},Y.addEventListener("sessionstart",Bl),Y.addEventListener("sessionend",Gl),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,O,U),p=te.get(C,S.length),p.init(O),S.push(p),Ut.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(Ut),Tt=this.localClippingEnabled,lt=at.init(this.clippingPlanes,Tt),g=Mt.get(C,b.length),g.init(),b.push(g),Y.enabled===!0&&Y.isPresenting===!0){const ct=y.xr.getDepthSensingMesh();ct!==null&&_a(ct,O,-1/0,y.sortObjects)}_a(C,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ft,xt),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&kt.addToRenderList(g,C),this.info.render.frame++,lt===!0&&at.beginShadows();const V=p.state.shadowsArray;St.render(V,C,O),lt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,z=g.transmissive;if(p.setupLights(),O.isArrayCamera){const ct=O.cameras;if(z.length>0)for(let vt=0,Ct=ct.length;vt<Ct;vt++){const Rt=ct[vt];Vl(X,z,C,Rt)}tt&&kt.render(C);for(let vt=0,Ct=ct.length;vt<Ct;vt++){const Rt=ct[vt];Hl(g,C,Rt,Rt.viewport)}}else z.length>0&&Vl(X,z,C,O),tt&&kt.render(C),Hl(g,C,O);U!==null&&(I.updateMultisampleRenderTarget(U),I.updateRenderTargetMipmap(U)),C.isScene===!0&&C.onAfterRender(y,C,O),_e.resetDefaultState(),A=-1,w=null,S.pop(),S.length>0?(p=S[S.length-1],lt===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function _a(C,O,V,X){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)V=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){X&&Ot.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ut);const vt=J.update(C),Ct=C.material;Ct.visible&&g.push(C,vt,Ct,V,Ot.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const vt=J.update(C),Ct=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ot.copy(C.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ot.copy(vt.boundingSphere.center)),Ot.applyMatrix4(C.matrixWorld).applyMatrix4(Ut)),Array.isArray(Ct)){const Rt=vt.groups;for(let Xt=0,jt=Rt.length;Xt<jt;Xt++){const Pt=Rt[Xt],re=Ct[Pt.materialIndex];re&&re.visible&&g.push(C,vt,re,V,Ot.z,Pt)}}else Ct.visible&&g.push(C,vt,Ct,V,Ot.z,null)}}const ct=C.children;for(let vt=0,Ct=ct.length;vt<Ct;vt++)_a(ct[vt],O,V,X)}function Hl(C,O,V,X){const z=C.opaque,ct=C.transmissive,vt=C.transparent;p.setupLightsView(V),lt===!0&&at.setGlobalState(y.clippingPlanes,V),X&&ut.viewport(F.copy(X)),z.length>0&&pr(z,O,V),ct.length>0&&pr(ct,O,V),vt.length>0&&pr(vt,O,V),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Vl(C,O,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new di(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ts:Un,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ct=p.state.transmissionRenderTarget[X.id],vt=X.viewport||F;ct.setSize(vt.z,vt.w);const Ct=y.getRenderTarget();y.setRenderTarget(ct),y.getClearColor(W),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),tt&&kt.render(V);const Rt=y.toneMapping;y.toneMapping=Yn;const Xt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),lt===!0&&at.setGlobalState(y.clippingPlanes,X),pr(C,V,X),I.updateMultisampleRenderTarget(ct),I.updateRenderTargetMipmap(ct),rt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Pt=0,re=O.length;Pt<re;Pt++){const xe=O[Pt],ye=xe.object,je=xe.geometry,oe=xe.material,Lt=xe.group;if(oe.side===hn&&ye.layers.test(X.layers)){const kn=oe.side;oe.side=qe,oe.needsUpdate=!0,Wl(ye,V,X,je,oe,Lt),oe.side=kn,oe.needsUpdate=!0,jt=!0}}jt===!0&&(I.updateMultisampleRenderTarget(ct),I.updateRenderTargetMipmap(ct))}y.setRenderTarget(Ct),y.setClearColor(W,j),Xt!==void 0&&(X.viewport=Xt),y.toneMapping=Rt}function pr(C,O,V){const X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ct=C.length;z<ct;z++){const vt=C[z],Ct=vt.object,Rt=vt.geometry,Xt=X===null?vt.material:X,jt=vt.group;Ct.layers.test(V.layers)&&Wl(Ct,O,V,Rt,Xt,jt)}}function Wl(C,O,V,X,z,ct){C.onBeforeRender(y,O,V,X,z,ct),C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(y,O,V,X,C,ct),z.transparent===!0&&z.side===hn&&z.forceSinglePass===!1?(z.side=qe,z.needsUpdate=!0,y.renderBufferDirect(V,O,X,z,C,ct),z.side=fi,z.needsUpdate=!0,y.renderBufferDirect(V,O,X,z,C,ct),z.side=hn):y.renderBufferDirect(V,O,X,z,C,ct),C.onAfterRender(y,O,V,X,z,ct)}function mr(C,O,V){O.isScene!==!0&&(O=ie);const X=yt.get(C),z=p.state.lights,ct=p.state.shadowsArray,vt=z.state.version,Ct=At.getParameters(C,z.state,ct,O,V),Rt=At.getProgramCacheKey(Ct);let Xt=X.programs;X.environment=C.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(C.isMeshStandardMaterial?H:E).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",$t),Xt=new Map,X.programs=Xt);let jt=Xt.get(Rt);if(jt!==void 0){if(X.currentProgram===jt&&X.lightsStateVersion===vt)return ql(C,Ct),jt}else Ct.uniforms=At.getUniforms(C),C.onBeforeCompile(Ct,y),jt=At.acquireProgram(Ct,Rt),Xt.set(Rt,jt),X.uniforms=Ct.uniforms;const Pt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pt.clippingPlanes=at.uniform),ql(C,Ct),X.needsLights=Tu(C),X.lightsStateVersion=vt,X.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.directionalShadowMap.value=z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotShadowMap.value=z.state.spotShadowMap,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMap.value=z.state.pointShadowMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=jt,X.uniformsList=null,jt}function Xl(C){if(C.uniformsList===null){const O=C.currentProgram.getUniforms();C.uniformsList=Qr.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function ql(C,O){const V=yt.get(C);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function wu(C,O,V,X,z){O.isScene!==!0&&(O=ie),I.resetTextureUnits();const ct=O.fog,vt=X.isMeshStandardMaterial?O.environment:null,Ct=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:As,Rt=(X.isMeshStandardMaterial?H:E).get(X.envMap||vt),Xt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,jt=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!V.morphAttributes.position,re=!!V.morphAttributes.normal,xe=!!V.morphAttributes.color;let ye=Yn;X.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ye=y.toneMapping);const je=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,oe=je!==void 0?je.length:0,Lt=yt.get(X),kn=p.state.lights;if(lt===!0&&(Tt===!0||C!==w)){const an=C===w&&X.id===A;at.setState(X,C,an)}let le=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==kn.state.version||Lt.outputColorSpace!==Ct||z.isBatchedMesh&&Lt.batching===!1||!z.isBatchedMesh&&Lt.batching===!0||z.isBatchedMesh&&Lt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Lt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Lt.instancing===!1||!z.isInstancedMesh&&Lt.instancing===!0||z.isSkinnedMesh&&Lt.skinning===!1||!z.isSkinnedMesh&&Lt.skinning===!0||z.isInstancedMesh&&Lt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Lt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Lt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Lt.instancingMorph===!1&&z.morphTexture!==null||Lt.envMap!==Rt||X.fog===!0&&Lt.fog!==ct||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==at.numPlanes||Lt.numIntersection!==at.numIntersection)||Lt.vertexAlphas!==Xt||Lt.vertexTangents!==jt||Lt.morphTargets!==Pt||Lt.morphNormals!==re||Lt.morphColors!==xe||Lt.toneMapping!==ye||Lt.morphTargetsCount!==oe)&&(le=!0):(le=!0,Lt.__version=X.version);let pn=Lt.currentProgram;le===!0&&(pn=mr(X,O,z));let zi=!1,Qe=!1,Is=!1;const Me=pn.getUniforms(),En=Lt.uniforms;if(ut.useProgram(pn.program)&&(zi=!0,Qe=!0,Is=!0),X.id!==A&&(A=X.id,Qe=!0),zi||w!==C){ut.buffers.depth.getReversed()?(ht.copy(C.projectionMatrix),Df(ht),Uf(ht),Me.setValue(N,"projectionMatrix",ht)):Me.setValue(N,"projectionMatrix",C.projectionMatrix),Me.setValue(N,"viewMatrix",C.matrixWorldInverse);const Zn=Me.map.cameraPosition;Zn!==void 0&&Zn.setValue(N,Wt.setFromMatrixPosition(C.matrixWorld)),bt.logarithmicDepthBuffer&&Me.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Me.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Qe=!0,Is=!0)}if(z.isSkinnedMesh){Me.setOptional(N,z,"bindMatrix"),Me.setOptional(N,z,"bindMatrixInverse");const an=z.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Me.setValue(N,"boneTexture",an.boneTexture,I))}z.isBatchedMesh&&(Me.setOptional(N,z,"batchingTexture"),Me.setValue(N,"batchingTexture",z._matricesTexture,I),Me.setOptional(N,z,"batchingIdTexture"),Me.setValue(N,"batchingIdTexture",z._indirectTexture,I),Me.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Me.setValue(N,"batchingColorTexture",z._colorsTexture,I));const Ls=V.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&Ht.update(z,V,pn),(Qe||Lt.receiveShadow!==z.receiveShadow)&&(Lt.receiveShadow=z.receiveShadow,Me.setValue(N,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(En.envMap.value=Rt,En.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(En.envMapIntensity.value=O.environmentIntensity),Qe&&(Me.setValue(N,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights&&Eu(En,Is),ct&&X.fog===!0&&pt.refreshFogUniforms(En,ct),pt.refreshMaterialUniforms(En,X,q,nt,p.state.transmissionRenderTarget[C.id]),Qr.upload(N,Xl(Lt),En,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Qr.upload(N,Xl(Lt),En,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Me.setValue(N,"center",z.center),Me.setValue(N,"modelViewMatrix",z.modelViewMatrix),Me.setValue(N,"normalMatrix",z.normalMatrix),Me.setValue(N,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const an=X.uniformsGroups;for(let Zn=0,Jn=an.length;Zn<Jn;Zn++){const Yl=an[Zn];k.update(Yl,pn),k.bind(Yl,pn)}}return pn}function Eu(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Tu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,O,V){yt.get(C.texture).__webglTexture=O,yt.get(C.depthTexture).__webglTexture=V;const X=yt.get(C);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,O){const V=yt.get(C);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,V=0){U=C,R=O,P=V;let X=!0,z=null,ct=!1,vt=!1;if(C){const Rt=yt.get(C);if(Rt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(Rt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Rt.__hasExternalTextures)I.rebindTextures(C,yt.get(C.texture).__webglTexture,yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Pt=C.depthTexture;if(Rt.__boundDepthTexture!==Pt){if(Pt!==null&&yt.has(Pt)&&(C.width!==Pt.image.width||C.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}const Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(vt=!0);const jt=yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(jt[O])?z=jt[O][V]:z=jt[O],ct=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?z=yt.get(C).__webglMultisampledFramebuffer:Array.isArray(jt)?z=jt[V]:z=jt,F.copy(C.viewport),G.copy(C.scissor),B=C.scissorTest}else F.copy(Et).multiplyScalar(q).floor(),G.copy(Yt).multiplyScalar(q).floor(),B=ae;if(ut.bindFramebuffer(N.FRAMEBUFFER,z)&&X&&ut.drawBuffers(C,z),ut.viewport(F),ut.scissor(G),ut.setScissorTest(B),ct){const Rt=yt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,Rt.__webglTexture,V)}else if(vt){const Rt=yt.get(C.texture),Xt=O||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.__webglTexture,V||0,Xt)}A=-1},this.readRenderTargetPixels=function(C,O,V,X,z,ct,vt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&vt!==void 0&&(Ct=Ct[vt]),Ct){ut.bindFramebuffer(N.FRAMEBUFFER,Ct);try{const Rt=C.texture,Xt=Rt.format,jt=Rt.type;if(!bt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-X&&V>=0&&V<=C.height-z&&N.readPixels(O,V,X,z,Jt.convert(Xt),Jt.convert(jt),ct)}finally{const Rt=U!==null?yt.get(U).__webglFramebuffer:null;ut.bindFramebuffer(N.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(C,O,V,X,z,ct,vt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&vt!==void 0&&(Ct=Ct[vt]),Ct){const Rt=C.texture,Xt=Rt.format,jt=Rt.type;if(!bt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=C.width-X&&V>=0&&V<=C.height-z){ut.bindFramebuffer(N.FRAMEBUFFER,Ct);const Pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Pt),N.bufferData(N.PIXEL_PACK_BUFFER,ct.byteLength,N.STREAM_READ),N.readPixels(O,V,X,z,Jt.convert(Xt),Jt.convert(jt),0);const re=U!==null?yt.get(U).__webglFramebuffer:null;ut.bindFramebuffer(N.FRAMEBUFFER,re);const xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Lf(N,xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ct),N.deleteBuffer(Pt),N.deleteSync(xe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,O=null,V=0){C.isTexture!==!0&&(Zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,C=arguments[1]);const X=Math.pow(2,-V),z=Math.floor(C.image.width*X),ct=Math.floor(C.image.height*X),vt=O!==null?O.x:0,Ct=O!==null?O.y:0;I.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,vt,Ct,z,ct),ut.unbindTexture()},this.copyTextureToTexture=function(C,O,V=null,X=null,z=0){C.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1],O=arguments[2],z=arguments[3]||0,V=null);let ct,vt,Ct,Rt,Xt,jt,Pt,re,xe;const ye=C.isCompressedTexture?C.mipmaps[z]:C.image;V!==null?(ct=V.max.x-V.min.x,vt=V.max.y-V.min.y,Ct=V.isBox3?V.max.z-V.min.z:1,Rt=V.min.x,Xt=V.min.y,jt=V.isBox3?V.min.z:0):(ct=ye.width,vt=ye.height,Ct=ye.depth||1,Rt=0,Xt=0,jt=0),X!==null?(Pt=X.x,re=X.y,xe=X.z):(Pt=0,re=0,xe=0);const je=Jt.convert(O.format),oe=Jt.convert(O.type);let Lt;O.isData3DTexture?(I.setTexture3D(O,0),Lt=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Lt=N.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Lt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);const kn=N.getParameter(N.UNPACK_ROW_LENGTH),le=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pn=N.getParameter(N.UNPACK_SKIP_PIXELS),zi=N.getParameter(N.UNPACK_SKIP_ROWS),Qe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ye.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Rt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,jt);const Is=C.isDataArrayTexture||C.isData3DTexture,Me=O.isDataArrayTexture||O.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const En=yt.get(C),Ls=yt.get(O),an=yt.get(En.__renderTarget),Zn=yt.get(Ls.__renderTarget);ut.bindFramebuffer(N.READ_FRAMEBUFFER,an.__webglFramebuffer),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Jn=0;Jn<Ct;Jn++)Is&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.get(C).__webglTexture,z,jt+Jn),C.isDepthTexture?(Me&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.get(O).__webglTexture,z,xe+Jn),N.blitFramebuffer(Rt,Xt,ct,vt,Pt,re,ct,vt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Me?N.copyTexSubImage3D(Lt,z,Pt,re,xe+Jn,Rt,Xt,ct,vt):N.copyTexSubImage2D(Lt,z,Pt,re,xe+Jn,Rt,Xt,ct,vt);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Me?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Lt,z,Pt,re,xe,ct,vt,Ct,je,oe,ye.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(Lt,z,Pt,re,xe,ct,vt,Ct,je,ye.data):N.texSubImage3D(Lt,z,Pt,re,xe,ct,vt,Ct,je,oe,ye):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,Pt,re,ct,vt,je,oe,ye.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,Pt,re,ye.width,ye.height,je,ye.data):N.texSubImage2D(N.TEXTURE_2D,z,Pt,re,ct,vt,je,oe,ye);N.pixelStorei(N.UNPACK_ROW_LENGTH,kn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pn),N.pixelStorei(N.UNPACK_SKIP_ROWS,zi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe),z===0&&O.generateMipmaps&&N.generateMipmap(Lt),ut.unbindTexture()},this.copyTextureToTexture3D=function(C,O,V=null,X=null,z=0){return C.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,C=arguments[2],O=arguments[3],z=arguments[4]||0),Zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,O,V,X,z)},this.initRenderTarget=function(C){yt.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),ut.unbindTexture()},this.resetState=function(){R=0,P=0,U=null,ut.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class bl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new bl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class W1 extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class X1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vo,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new D;class oa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qh extends Rs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ts;const ks=new D,es=new D,ns=new D,is=new st,Os=new st,tu=new ce,kr=new D,zs=new D,Or=new D,qc=new st,Ya=new st,Yc=new st;class q1 extends Ie{constructor(t=new Qh){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new X1(e,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new oa(n,3,0,!1)),ts.setAttribute("uv",new oa(n,2,3,!1))}this.geometry=ts,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;zr(kr.set(-.5,-.5,0),ns,a,es,s,r),zr(zs.set(.5,-.5,0),ns,a,es,s,r),zr(Or.set(.5,.5,0),ns,a,es,s,r),qc.set(0,0),Ya.set(1,0),Yc.set(1,1);let o=t.ray.intersectTriangle(kr,zs,Or,!1,ks);if(o===null&&(zr(zs.set(-.5,.5,0),ns,a,es,s,r),Ya.set(0,1),o=t.ray.intersectTriangle(kr,Or,zs,!1,ks),o===null))return;const l=t.ray.origin.distanceTo(ks);l<t.near||l>t.far||e.push({distance:l,point:ks.clone(),uv:un.getInterpolation(ks,kr,zs,Or,qc,Ya,Yc,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function zr(i,t,e,n,s,r){is.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Os.x=r*is.x-s*is.y,Os.y=s*is.x+r*is.y):Os.copy(is),i.copy(t),i.x+=Os.x,i.y+=Os.y,i.applyMatrix4(tu)}class Y1 extends He{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sn,h=sn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $c extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new ce,jc=new ce,Br=[],Zc=new ki,$1=new ce,Bs=new Vt,Gs=new ur;class ms extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Zc.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Zc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Gs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),jc.multiplyMatrices(n,ss),Bs.matrixWorld=jc,Bs.raycast(t,Br);for(let a=0,o=Br.length;a<o;a++){const l=Br[a];l.instanceId=r,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Y1(new Float32Array(s*this.count),s,this.count,fl,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Sl extends He{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,l=new ce;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wl extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class j1 extends wl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function El(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Gr=new D,$a=new El,ja=new El,Za=new El;class Oi extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gr.subVectors(s[0],s[1]).add(s[0]),c=Gr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),$a.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,M,g),ja.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,M,g),Za.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,M,g)}else this.curveType==="catmullrom"&&($a.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ja.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Za.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set($a.calc(l),ja.calc(l),Za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Z1(i,t){const e=1-i;return e*e*t}function J1(i,t){return 2*(1-i)*i*t}function K1(i,t){return i*i*t}function ir(i,t,e,n){return Z1(i,t)+J1(i,e)+K1(i,n)}function Q1(i,t){const e=1-i;return e*e*e*t}function tg(i,t){const e=1-i;return 3*e*e*i*t}function eg(i,t){return 3*(1-i)*i*i*t}function ng(i,t){return i*i*i*t}function sr(i,t,e,n,s){return Q1(i,t)+tg(i,e)+eg(i,n)+ng(i,s)}class eu extends Nn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(t,s.x,r.x,a.x,o.x),sr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ig extends Nn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(t,s.x,r.x,a.x,o.x),sr(t,s.y,r.y,a.y,o.y),sr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nu extends Nn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sg extends Nn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class iu extends Nn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(t,s.x,r.x,a.x),ir(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class su extends Nn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(t,s.x,r.x,a.x),ir(t,s.y,r.y,a.y),ir(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Jc(o,l.x,c.x,h.x,u.x),Jc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var la=Object.freeze({__proto__:null,ArcCurve:j1,CatmullRomCurve3:Oi,CubicBezierCurve:eu,CubicBezierCurve3:ig,EllipseCurve:wl,LineCurve:nu,LineCurve3:sg,QuadraticBezierCurve:iu,QuadraticBezierCurve3:su,SplineCurve:ru});class rg extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new la[s.type]().fromJSON(s))}return this}}class Xo extends rg{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new nu(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new iu(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new eu(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ru(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new wl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fr extends Ee{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,f=new st,d=new D,m=new D,M=new D;let g=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(m)}for(let b=0;b<=e;b++){const S=n+b*h*s,y=Math.sin(S),L=Math.cos(S);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*y,u.y=t[R].y,u.z=t[R].x*L,a.push(u.x,u.y,u.z),f.x=b/e,f.y=R/(t.length-1),o.push(f.x,f.y);const P=l[3*R+0]*y,U=l[3*R+1],A=l[3*R+0]*L;c.push(P,U,A)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){const y=S+b*t.length,L=y,R=y+t.length,P=y+t.length+1,U=y+1;r.push(L,R,U),r.push(P,U,R)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.points,t.segments,t.phiStart,t.phiLength)}}class Tl extends fr{constructor(t=1,e=1,n=4,s=8){const r=new Xo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Tl(t.radius,t.length,t.capSegments,t.radialSegments)}}class jn extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new D,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class hi extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const M=[],g=n/2;let p=0;b(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function b(){const y=new D,L=new D;let R=0;const P=(e-t)/n;for(let U=0;U<=r;U++){const A=[],w=U/r,F=w*(e-t)+t;for(let G=0;G<=s;G++){const B=G/s,W=B*l+o,j=Math.sin(W),$=Math.cos(W);L.x=F*j,L.y=-w*n+g,L.z=F*$,u.push(L.x,L.y,L.z),y.set(j,P,$).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-w),A.push(m++)}M.push(A)}for(let U=0;U<s;U++)for(let A=0;A<r;A++){const w=M[A][U],F=M[A+1][U],G=M[A+1][U+1],B=M[A][U+1];(t>0||A!==0)&&(h.push(w,F,B),R+=3),(e>0||A!==r-1)&&(h.push(F,G,B),R+=3)}c.addGroup(p,R,0),p+=R}function S(y){const L=m,R=new st,P=new D;let U=0;const A=y===!0?t:e,w=y===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;const F=m;for(let G=0;G<=s;G++){const W=G/s*l+o,j=Math.cos(W),$=Math.sin(W);P.x=A*$,P.y=g*w,P.z=A*j,u.push(P.x,P.y,P.z),f.push(0,w,0),R.x=j*.5+.5,R.y=$*.5*w+.5,d.push(R.x,R.y),m++}for(let G=0;G<s;G++){const B=L+G,W=F+G;y===!0?h.push(W,W+1,B):h.push(W+1,W,B),U+=3}c.addGroup(p,U,y===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Al extends hi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Al(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cl extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const S=new D,y=new D,L=new D;for(let R=0;R<e.length;R+=3)d(e[R+0],S),d(e[R+1],y),d(e[R+2],L),l(S,y,L,b)}function l(b,S,y,L){const R=L+1,P=[];for(let U=0;U<=R;U++){P[U]=[];const A=b.clone().lerp(y,U/R),w=S.clone().lerp(y,U/R),F=R-U;for(let G=0;G<=F;G++)G===0&&U===R?P[U][G]=A:P[U][G]=A.clone().lerp(w,G/F)}for(let U=0;U<R;U++)for(let A=0;A<2*(R-U)-1;A++){const w=Math.floor(A/2);A%2===0?(f(P[U][w+1]),f(P[U+1][w]),f(P[U][w])):(f(P[U][w+1]),f(P[U+1][w+1]),f(P[U+1][w]))}}function c(b){const S=new D;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(b),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){const b=new D;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];const y=g(b)/2/Math.PI+.5,L=p(b)/Math.PI+.5;a.push(y,1-L)}m(),u()}function u(){for(let b=0;b<a.length;b+=6){const S=a[b+0],y=a[b+2],L=a[b+4],R=Math.max(S,y,L),P=Math.min(S,y,L);R>.9&&P<.1&&(S<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),L<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,S){const y=b*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function m(){const b=new D,S=new D,y=new D,L=new D,R=new st,P=new st,U=new st;for(let A=0,w=0;A<r.length;A+=9,w+=6){b.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),R.set(a[w+0],a[w+1]),P.set(a[w+2],a[w+3]),U.set(a[w+4],a[w+5]),L.copy(b).add(S).add(y).divideScalar(3);const F=g(L);M(R,w+0,b,F),M(P,w+2,S,F),M(U,w+4,y,F)}}function M(b,S,y,L){L<0&&b.x===1&&(a[S]=b.x-1),y.x===0&&y.z===0&&(a[S]=L/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.vertices,t.indices,t.radius,t.details)}}class or extends Xo{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Xo().fromJSON(s))}return this}}const ag={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=au(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=ug(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return lr(r,a,e,o,l,d,0),a}};function au(i,t,e,n,s){let r,a;if(s===bg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Kc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Kc(r,i[r],i[r+1],a);return a&&pa(a,a.next)&&(hr(a),a=a.next),a}function Ni(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pa(e,e.next)||Se(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&gg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?lg(i,n,s,r):og(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=cg(Ni(i),t,e),lr(i,t,e,n,s,r,2)):a===2&&hg(i,t,e,n,s,r):lr(Ni(i),t,e,n,s,r,1);break}}}function og(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&us(s,o,r,l,a,c,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function lg(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,M=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=qo(d,m,t,e,n),b=qo(M,g,t,e,n);let S=i.prevZ,y=i.nextZ;for(;S&&S.z>=p&&y&&y.z<=b;){if(S.x>=d&&S.x<=M&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&us(o,h,l,u,c,f,S.x,S.y)&&Se(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=M&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&us(o,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=M&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&us(o,h,l,u,c,f,S.x,S.y)&&Se(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=M&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&us(o,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!pa(s,r)&&ou(s,n,n.next,r)&&cr(s,r)&&cr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),hr(n),hr(n.next),n=i=r),n=n.next}while(n!==i);return Ni(n)}function hg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xg(a,o)){let l=lu(a,o);a=Ni(a,a.next),l=Ni(l,l.next),lr(a,t,e,n,s,r,0),lr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ug(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=au(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(_g(c));for(s.sort(fg),r=0;r<s.length;r++)e=dg(s[r],e);return e}function fg(i,t){return i.x-t.x}function dg(i,t){const e=pg(i,t);if(!e)return t;const n=lu(e,i);return Ni(n,n.next),Ni(e,e.next)}function pg(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&us(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),cr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&mg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function mg(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function gg(i,t,e,n){let s=i;do s.z===0&&(s.z=qo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vg(s)}function vg(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function qo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function us(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function xg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yg(i,t)&&(cr(i,t)&&cr(t,i)&&Mg(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||pa(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pa(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){const s=Vr(Se(i,t,e)),r=Vr(Se(i,t,n)),a=Vr(Se(e,n,i)),o=Vr(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&Hr(i,e,t)||r===0&&Hr(i,n,t)||a===0&&Hr(e,i,n)||o===0&&Hr(e,t,n))}function Hr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vr(i){return i>0?1:i<0?-1:0}function yg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Mg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lu(i,t){const e=new Yo(i.i,i.x,i.y),n=new Yo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kc(i,t,e,n){const s=new Yo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ui{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ui.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Qc(t),th(n,t);let a=t.length;e.forEach(Qc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,th(n,e[l]);const o=ag.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Qc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function th(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Rl extends Ee{constructor(t=new or([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Sg;let S,y=!1,L,R,P,U;p&&(S=p.getSpacedPoints(h),y=!0,f=!1,L=p.computeFrenetFrames(h,!1),R=new D,P=new D,U=new D),f||(g=0,d=0,m=0,M=0);const A=o.extractPoints(c);let w=A.shape;const F=A.holes;if(!ui.isClockWise(w)){w=w.reverse();for(let tt=0,ot=F.length;tt<ot;tt++){const N=F[tt];ui.isClockWise(N)&&(F[tt]=N.reverse())}}const B=ui.triangulateShape(w,F),W=w;for(let tt=0,ot=F.length;tt<ot;tt++){const N=F[tt];w=w.concat(N)}function j(tt,ot,N){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ot,N)}const $=w.length,nt=B.length;function q(tt,ot,N){let It,rt,bt;const ut=tt.x-ot.x,Ft=tt.y-ot.y,yt=N.x-tt.x,I=N.y-tt.y,E=ut*ut+Ft*Ft,H=ut*I-Ft*yt;if(Math.abs(H)>Number.EPSILON){const Z=Math.sqrt(E),it=Math.sqrt(yt*yt+I*I),J=ot.x-Ft/Z,At=ot.y+ut/Z,pt=N.x-I/it,Mt=N.y+yt/it,te=((pt-J)*I-(Mt-At)*yt)/(ut*I-Ft*yt);It=J+ut*te-tt.x,rt=At+Ft*te-tt.y;const at=It*It+rt*rt;if(at<=2)return new st(It,rt);bt=Math.sqrt(at/2)}else{let Z=!1;ut>Number.EPSILON?yt>Number.EPSILON&&(Z=!0):ut<-Number.EPSILON?yt<-Number.EPSILON&&(Z=!0):Math.sign(Ft)===Math.sign(I)&&(Z=!0),Z?(It=-Ft,rt=ut,bt=Math.sqrt(E)):(It=ut,rt=Ft,bt=Math.sqrt(E/2))}return new st(It/bt,rt/bt)}const ft=[];for(let tt=0,ot=W.length,N=ot-1,It=tt+1;tt<ot;tt++,N++,It++)N===ot&&(N=0),It===ot&&(It=0),ft[tt]=q(W[tt],W[N],W[It]);const xt=[];let Et,Yt=ft.concat();for(let tt=0,ot=F.length;tt<ot;tt++){const N=F[tt];Et=[];for(let It=0,rt=N.length,bt=rt-1,ut=It+1;It<rt;It++,bt++,ut++)bt===rt&&(bt=0),ut===rt&&(ut=0),Et[It]=q(N[It],N[bt],N[ut]);xt.push(Et),Yt=Yt.concat(Et)}for(let tt=0;tt<g;tt++){const ot=tt/g,N=d*Math.cos(ot*Math.PI/2),It=m*Math.sin(ot*Math.PI/2)+M;for(let rt=0,bt=W.length;rt<bt;rt++){const ut=j(W[rt],ft[rt],It);ht(ut.x,ut.y,-N)}for(let rt=0,bt=F.length;rt<bt;rt++){const ut=F[rt];Et=xt[rt];for(let Ft=0,yt=ut.length;Ft<yt;Ft++){const I=j(ut[Ft],Et[Ft],It);ht(I.x,I.y,-N)}}}const ae=m+M;for(let tt=0;tt<$;tt++){const ot=f?j(w[tt],Yt[tt],ae):w[tt];y?(P.copy(L.normals[0]).multiplyScalar(ot.x),R.copy(L.binormals[0]).multiplyScalar(ot.y),U.copy(S[0]).add(P).add(R),ht(U.x,U.y,U.z)):ht(ot.x,ot.y,0)}for(let tt=1;tt<=h;tt++)for(let ot=0;ot<$;ot++){const N=f?j(w[ot],Yt[ot],ae):w[ot];y?(P.copy(L.normals[tt]).multiplyScalar(N.x),R.copy(L.binormals[tt]).multiplyScalar(N.y),U.copy(S[tt]).add(P).add(R),ht(U.x,U.y,U.z)):ht(N.x,N.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){const ot=tt/g,N=d*Math.cos(ot*Math.PI/2),It=m*Math.sin(ot*Math.PI/2)+M;for(let rt=0,bt=W.length;rt<bt;rt++){const ut=j(W[rt],ft[rt],It);ht(ut.x,ut.y,u+N)}for(let rt=0,bt=F.length;rt<bt;rt++){const ut=F[rt];Et=xt[rt];for(let Ft=0,yt=ut.length;Ft<yt;Ft++){const I=j(ut[Ft],Et[Ft],It);y?ht(I.x,I.y+S[h-1].y,S[h-1].x+N):ht(I.x,I.y,u+N)}}}K(),lt();function K(){const tt=s.length/3;if(f){let ot=0,N=$*ot;for(let It=0;It<nt;It++){const rt=B[It];Ut(rt[2]+N,rt[1]+N,rt[0]+N)}ot=h+g*2,N=$*ot;for(let It=0;It<nt;It++){const rt=B[It];Ut(rt[0]+N,rt[1]+N,rt[2]+N)}}else{for(let ot=0;ot<nt;ot++){const N=B[ot];Ut(N[2],N[1],N[0])}for(let ot=0;ot<nt;ot++){const N=B[ot];Ut(N[0]+$*h,N[1]+$*h,N[2]+$*h)}}n.addGroup(tt,s.length/3-tt,0)}function lt(){const tt=s.length/3;let ot=0;Tt(W,ot),ot+=W.length;for(let N=0,It=F.length;N<It;N++){const rt=F[N];Tt(rt,ot),ot+=rt.length}n.addGroup(tt,s.length/3-tt,1)}function Tt(tt,ot){let N=tt.length;for(;--N>=0;){const It=N;let rt=N-1;rt<0&&(rt=tt.length-1);for(let bt=0,ut=h+g*2;bt<ut;bt++){const Ft=$*bt,yt=$*(bt+1),I=ot+It+Ft,E=ot+rt+Ft,H=ot+rt+yt,Z=ot+It+yt;Wt(I,E,H,Z)}}}function ht(tt,ot,N){l.push(tt),l.push(ot),l.push(N)}function Ut(tt,ot,N){Ot(tt),Ot(ot),Ot(N);const It=s.length/3,rt=b.generateTopUV(n,s,It-3,It-2,It-1);ie(rt[0]),ie(rt[1]),ie(rt[2])}function Wt(tt,ot,N,It){Ot(tt),Ot(ot),Ot(It),Ot(ot),Ot(N),Ot(It);const rt=s.length/3,bt=b.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);ie(bt[0]),ie(bt[1]),ie(bt[3]),ie(bt[1]),ie(bt[2]),ie(bt[3])}function Ot(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ie(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new la[s.type]().fromJSON(s)),new Rl(n,t.options)}}const Sg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],M=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(f,1-m),new st(M,1-p)]:[new st(o,1-l),new st(h,1-u),new st(d,1-m),new st(g,1-p)]}};function wg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Pl extends Cl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pl(t.radius,t.detail)}}class Il extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new D,m=new st;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let M=0;M<s;M++){const g=M*(n+1);for(let p=0;p<n;p++){const b=p+g,S=b,y=b+n+1,L=b+n+2,R=b+1;o.push(S,y,R),o.push(y,L,R)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Il(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ca extends Ee{constructor(t=new or([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;ui.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const b=m[g];ui.isClockWise(b)===!0&&(m[g]=b.reverse())}const M=ui.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const b=m[g];d=d.concat(b)}for(let g=0,p=d.length;g<p;g++){const b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,p=M.length;g<p;g++){const b=M[g],S=b[0]+u,y=b[1]+u,L=b[2]+u;n.push(S,y,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Eg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new ca(n,t.curveSegments)}}function Eg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class gs extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],m=[],M=[],g=[];for(let p=0;p<=n;p++){const b=[],S=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const R=L/e;u.x=-t*Math.cos(s+R*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+R*r)*Math.sin(a+S*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),g.push(R+y,1-S),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const S=h[p][b+1],y=h[p][b],L=h[p+1][b],R=h[p+1][b+1];(p!==0||a>0)&&d.push(S,y,R),(p!==n-1||l<Math.PI)&&d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(M,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ll extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const M=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const M=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;a.push(M,g,b),a.push(g,p,b)}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ll(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class gi extends Ee{constructor(t=new su(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new st;let h=new D;const u=[],f=[],d=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function M(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),b(),p()}function g(S){h=t.getPointAt(S/e,h);const y=a.normals[S],L=a.binormals[S];for(let R=0;R<=s;R++){const P=R/s*Math.PI*2,U=Math.sin(P),A=-Math.cos(P);l.x=A*y.x+U*L.x,l.y=A*y.y+U*L.y,l.z=A*y.z+U*L.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){const L=(s+1)*(S-1)+(y-1),R=(s+1)*S+(y-1),P=(s+1)*S+y,U=(s+1)*(S-1)+y;m.push(L,R,U),m.push(R,P,U)}}function b(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new gi(new la[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class me extends Rs{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new qt(16777215),this.specular=new qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dl extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Tg extends Dl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ja=new ce,eh=new D,nh=new D;class cu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _l,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ih=new ce,Hs=new D,Ka=new D;class Ag extends cu{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hs),Ka.copy(n.position),Ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ka),n.updateMatrixWorld(),s.makeTranslation(-Hs.x,-Hs.y,-Hs.z),ih.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih)}}class Cg extends Dl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ag}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Rg extends cu{constructor(){super(new xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $o extends Dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Rg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const sh=new ce;class Pg{constructor(t,e,n=0,s=1/0){this.ray=new Gh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sh),this}intersectObject(t,e=!0,n=[]){return jo(t,this,n,e),n.sort(rh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)jo(t[s],this,n,e);return n.sort(rh),n}}function rh(i,t){return i.distance-t.distance}function jo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)jo(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=al);const Vs=new D;function ln(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Vs.copy(t),Vs[n]=0,Vs.normalize();const c=.5*a/(a+o),h=1-Vs.angleTo(i)/l;return Math.sign(Vs[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Ig extends Pn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new D,l=new D,c=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new D,M=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*M,l.y-=Math.sign(l.y)*M,l.z-=Math.sign(l.z)*M,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=ln(m,l,"z","y",r,n),f[p+1]=1-ln(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-ln(m,l,"z","y",r,n),f[p+1]=1-ln(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-ln(m,l,"x","z",r,t),f[p+1]=ln(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),f[p+0]=1-ln(m,l,"x","z",r,t),f[p+1]=1-ln(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),f[p+0]=1-ln(m,l,"x","y",r,t),f[p+1]=1-ln(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=ln(m,l,"x","y",r,t),f[p+1]=1-ln(m,l,"y","x",r,e);break}}}const Dt={beige2:16773590,dark:4867395,dark2:3420206,sakura:16173520,sakura2:15638448,mint:12575696,butter:16508833,sky:12573170,wood:12944212,wood2:9589555,woodDark:6437421,cyan:5108454,red:14169386,white:16775923,grass:10013053,path:15392719,sea:9424352},vs=new Map;function T(i,t={}){const e=t.key??`${i}-${t.emissive??0}-${t.ei??0}-${t.opacity??1}`;if(!t.key&&vs.has(e))return vs.get(e);const n=new me({color:i,specular:1971473,shininess:22});return t.emissive!==void 0&&(n.emissive=new qt(t.emissive),n.emissiveIntensity=t.ei??1),t.transparent&&(n.transparent=!0,n.opacity=t.opacity??.6,n.depthWrite=!1),t.key||vs.set(e,n),n}function Ln(i,t={}){const e=`b-${i}-${t.opacity??1}`;if(vs.has(e))return vs.get(e);const n=new Ce({color:i,transparent:!!t.transparent,opacity:t.opacity??1});return t.transparent&&(n.depthWrite=!1),vs.set(e,n),n}function _(i,t,e={}){const n=new Vt(i,t);return n.castShadow=e.cast??!0,n.receiveShadow=e.recv??!0,n}const x={rbox:(i,t,e,n=.04,s=2)=>new Ig(i,t,e,s,Math.min(n,i/2-1e-4,t/2-1e-4,e/2-1e-4)),sphere:(i,t=24,e=16)=>new gs(i,t,e),cyl:(i,t,e,n=24)=>new hi(i,t,e,n),cap:(i,t,e=12)=>new Tl(i,t,6,e),torus:(i,t,e=10,n=32,s=Math.PI*2)=>new Ll(i,t,e,n,s),cone:(i,t,e=16)=>new Al(i,t,e),lathe:(i,t=32)=>new fr(i.map(([e,n])=>new st(e,n)),t)};function v(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1){return t.position.set(e,n,s),t.rotation.set(r,a,o),Array.isArray(l)?t.scale.set(l[0],l[1],l[2]):t.scale.setScalar(l),i.add(t),t}function ta(i,t=6){const e=[],n=[i[0],...i,i[i.length-1]];for(let s=1;s<n.length-2;s++){const[r,a,o,l]=[n[s-1],n[s],n[s+1],n[s+2]];for(let c=0;c<t;c++){const h=c/t,u=h*h,f=u*h,d=(m,M,g,p)=>.5*(2*M+(-m+g)*h+(2*m-5*M+4*g-p)*u+(-m+3*M-3*g+p)*f);e.push([Math.max(0,d(r[0],a[0],o[0],l[0])),d(r[1],a[1],o[1],l[1])])}}return e.push(i[i.length-1]),e}function Ae(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t;const s=n.getContext("2d");e(s);const r=new Sl(n);return r.colorSpace=Be,r.anisotropy=4,r}function hu(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function ma(i=!1){const t=hu(32),e=Ae(1024,768,n=>{n.fillStyle="#bd8057",n.fillRect(0,0,1024,768);const s=i?16:1,r=768/s;for(let a=0;a<s;a++){const o=i?318:1024,l=i?a*137%o:0;for(let c=-l;c<1024;c+=o){n.save(),n.translate(c,a*r),n.fillStyle=["#eabe91","#eab78a","#e2ac80","#f0c594","#e7b787"][Math.floor(t()*5)],n.fillRect(0,0,o-1.4,r-1.8),n.fillStyle="#fff5cd80",n.fillRect(0,0,o-2,1.6),n.beginPath(),n.rect(0,0,o-2,r-2),n.clip();const h=t()*o,u=t()*r;for(let f=1;f<r;f+=t()*3+1){n.strokeStyle=t()<.45?"#96422221":"#fff4c634",n.lineWidth=t()*1.8+.5,n.beginPath();for(let d=0;d<=o;d+=5){const m=Math.exp(-(((d-h)/35)**2+((f-u)/10)**2));n.lineTo(d,f+1.7*Math.sin(d*.023+a+f*.06)+(f-u)*1.4*m+t()*.6)}n.stroke()}t()<.55&&(n.fillStyle="#91462432",n.beginPath(),n.ellipse(h,u,10,2.8,0,0,7),n.fill()),n.restore()}}});return new me({map:e,shininess:30,specular:3482909})}function Lg(){const i=Ae(1024,768,t=>{t.fillStyle="#bd7d61",t.fillRect(0,0,1024,768);for(let e=0;e<16;e++)for(let n=0;n<12;n++){t.save(),t.translate(e*64+32,n*64+32);const s=(e+n)%2;t.fillStyle=s?"#ffdbb7":"#f1ae8d",t.beginPath(),t.roundRect(-31.3,-31.3,62.6,62.6,3),t.fill();for(let r=0;r<4;r++)t.rotate(Math.PI/2),t.fillStyle=s?"#e39371":"#ffdfb4",t.beginPath(),t.arc(32,32,13,Math.PI,Math.PI*1.5),t.lineTo(32,32),t.fill(),t.fillStyle="#588c84",t.beginPath(),t.arc(32,32,6,Math.PI,Math.PI*1.5),t.lineTo(32,32),t.fill(),s||(t.fillStyle="#fde3bc",t.beginPath(),t.ellipse(0,-10,4,8,0,0,7),t.fill());t.restore()}});return new me({map:i,shininess:48,specular:4798257})}function uu(i){const t=Ae(256,256,e=>{e.fillStyle="#fff2d6",e.fillRect(0,0,256,256),e.fillStyle=i?"#157d7799":"#ea556c80";for(let n=0;n<256;n+=32)e.fillRect(n,0,16,256),e.fillRect(0,n,256,16);e.strokeStyle="#fff5df",e.setLineDash([5,4]),e.lineWidth=2,e.strokeRect(7,7,242,242)});return new me({map:t,specular:788488})}let ah;function pi(i,t,e,n,s,r=s){return ah??(ah=new Ce({transparent:!0,depthWrite:!1,map:Ae(96,96,a=>{const o=a.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,"#481c19aa"),o.addColorStop(.48,"#61291352"),o.addColorStop(1,"#75372600"),a.fillStyle=o,a.fillRect(0,0,96,96)})})),v(i,new Vt(new Pe(s,r),ah),t,e,n,-Math.PI/2)}class Fi{constructor(t,e){this.parent=t,this.india=e,this.matrices=[],this.colors=[],this.dummy=new Ie}oval(t,e,n,s,r,a,o,l=0,c=0,h=0){const u=this.dummy;u.position.set(t,e,n),u.scale.set(s,r,a),u.rotation.set(l,c,h,"YXZ"),u.updateMatrix(),this.matrices.push(u.matrix.clone()),this.colors.push(new qt(o))}foliage(t,e,n,s,r=0){const a=[4425058,8172633,9553256,5216607,11586918];for(let o=0;o<10;o++){const l=o*2.4+r,c=s*(.38+.23*Math.sin(o*1.7));this.oval(t+Math.sin(l)*c,e+s*.34+(.56-c/s)*s,n+Math.cos(l)*c,s*.29,s*.14,s*.56,a[o%5],-.22-(.6-c/s)*1.8,l,.25*Math.sin(o))}}flower(t,e,n,s,r=0){const a=(this.india?[16757021,16740414,16764485,15746161]:[16748972,16775920,16278149,16762583])[r%4],o=this.india?8:5;for(let l=0;l<o;l++){const c=l*Math.PI*2/o+r;this.oval(t+Math.sin(c)*s*.56,e+Math.cos(c)*s*.39,n-Math.cos(c)*s*.4,s*.44,s*.42,s*.43,a)}this.oval(t,e+s*.18,n+s*.2,s*.37,s*.32,s*.32,this.india?16767575:16758830)}planter(t,e,n,s,r=0){const a=T(this.india?12409921:r%2?16035741:16772560);v(this.parent,_(x.cyl(s,s*.74,s*1.3,20),a),t,e+s*.65,n),v(this.parent,_(x.cyl(s*1.07,s*1.07,s*.26,20),a),t,e+s*1.19,n),this.foliage(t,e+1.2*s,n,s*1.6,r);for(let o=0;o<3;o++)this.flower(t+Math.cos(o*2.1)*s*.67,e+s*(2.36+o*.3),n+Math.sin(o*2.1)*s*.68,s*.54,o+r)}finish(){if(!this.matrices.length)return;const t=new ms(x.sphere(1,9,6),T(16777215),this.matrices.length);this.matrices.forEach((e,n)=>{t.setMatrixAt(n,e),t.setColorAt(n,this.colors[n])}),t.receiveShadow=t.castShadow=!0,this.parent.add(t)}}function Dg(i){const{world:t,cubby:e}=i,n=t.IN,s=new et;s.position.set(1.53,.524,.5),t.scene.add(s);for(const y of t.tables.slice(2))y.group.visible=!1;i.pos.set(s.position.x,s.position.z),i.yaw=-.13,e.setStyle(i.save.style.length?i.save.style:["beret"]),v(s,_(x.rbox(5,.096,1.28,.028),ma()),-.68,-.048,.932);const r=uu(n);r.map.wrapS=sa,r.map.repeat.x=2;const a=v(s,new Vt(new Pe(1.34,.61),r),-.036,.002,.637,-Math.PI/2,0,-.042);a.receiveShadow=!0;const o=new me({color:16775392,specular:7762033,shininess:65}),l=T(9521201),c=T(16774623),h=T(15546182),u=(y,L,R)=>(pi(s,y,.004,L,R*2.95,R*2.95),v(s,_(x.lathe([[0,.006],[R*.82,.006],[R,.024],[R,.033],[R*.86,.023],[0,.022]],48),o),y,0,L),v(s,_(x.torus(R*.951,.003,6,48),T(15511380)),y,.031,L,Math.PI/2),v(s,new et,y,.023,L)),f=u(-.328,.578,.227);if(n){v(f,_(x.cyl(.163,.14,.064,32),l),0,.033,0);const y=new me({color:10894613,specular:9001787,shininess:24});v(f,_(x.torus(.163,.009,8,32),T(16696418)),0,.065,0,Math.PI/2);for(let L=0;L<4;L++){const R=L*2.1,P=v(f,_(x.sphere(.075),y),L===3?0:Math.cos(R)*.082,L===3?.176:.074,L===3?0:Math.sin(R)*.082);for(let U=0;U<5;U++)v(P,_(x.sphere(.007,8,6),T(U%2?12958546:16772537)),Math.sin(U*4)*.027,.065,Math.cos(U*4)*.03,.3,U,.33,[.66,.54,2.2])}}else{for(let y=0;y<5;y++)v(f,_(x.cyl(.153,.153,.034,48),y%2?y===3?T(16756139):c:T(16038768)),0,.017+y*.034,0);v(f,_(x.cyl(.157,.157,.031,48),c),0,.182,0);for(let y=0;y<12;y++){const L=y*Math.PI/6;v(f,_(x.sphere(.037,16,12),c),Math.cos(L)*.118,.203,Math.sin(L)*.118,0,L,.23,[1,1.16,1])}for(let y=0;y<3;y++){const L=y*2.094,R=v(f,_(x.sphere(.048,24,18),h),Math.cos(L)*.06,.243,Math.sin(L)*.06,-.15,L,-.32,[1,1.35,1]);for(let P=0;P<5;P++)v(R,_(x.sphere(.014,12,8),T(P%2?7057226:8830296)),Math.sin(P*1.257)*.014,.048,Math.cos(P*1.257)*.014,-.11,P*1.257,0,[.72,.32,1.72]);for(let P=0;P<9;P++){const U=(P%3-1)*.47,A=P*2.4,w=.048*Math.sqrt(1-U*U);v(R,_(x.sphere(.0027,7,5),T(16764805),{cast:!1}),Math.sin(A)*w,U*.048,Math.cos(A)*w)}}}const d=u(.178,.52,.187),m=new me({color:n?15174487:8441266,specular:7755844,shininess:51});v(d,_(x.lathe([[0,0],[.079,0],[.089,.006],[.091,.023],[.11,.036],[.123,.068],[.128,.173],[.126,.182],[.118,.182],[.116,.12],[0,.12]],48),m)),v(d,_(x.torus(.063,.016,12,40),m),.13,.096,0),v(d,_(x.torus(.122,.006,10,48),o),0,.18,0,Math.PI/2);const M=Ae(256,256,y=>{y.fillStyle=n?"#c37937":"#80a348",y.fillRect(0,0,256,256),y.lineWidth=8,y.strokeStyle="#fff1ba",y.beginPath(),y.arc(128,128,116,0,7),y.stroke(),y.fillStyle="#ffffdd",y.beginPath(),y.moveTo(128,205),y.bezierCurveTo(-60,60,112,36,128,91),y.bezierCurveTo(150,36,316,60,128,205),y.fill()});v(d,_(new jn(.118,48),new me({map:M})),0,.168,0,-Math.PI/2);for(const y of[-1,1])v(d,_(x.sphere(.01,12,10),T(5188648)),y*.044,.103,.119,0,0,0,[1,1.35,.7]),v(d,_(x.sphere(.011,12,10),T(16749716)),y*.064,.083,.109,0,y*.5,0,[1.4,.65,.6]);v(d,_(x.torus(.014,.0036,6,16,Math.PI),T(5450785)),0,.094,.128,0,0,Math.PI);const g=Array.from({length:3},(y,L)=>{const R=Array.from({length:10},(U,A)=>new D(.009*Math.sin(A*.87+L),A*.016,0)),P=new gi(new Oi(R),20,.004,6);return v(d,new Vt(P,new Ce({color:16775131,transparent:!0,depthWrite:!1})),(L-1)*.047,.207,0)}),p=new Fi(s,n);p.planter(.625,.002,.479,.145),p.planter(-1.54,.002,.5,.182,1),p.finish();const b=new Fi(s,n);for(let y=0;y<22;y++)b.oval(-1.44+y*.104,.012,.82+Math.sin(y*37)*.118,.026,.005,.014,n?16757558:16748457,0,y);b.finish();const S=new $o(16773084,.96);return S.position.set(-3,2,5),s.add(S),{update(y){const L=e;L.headPivot.rotation.x=-.13+Math.sin(y*2)*.023,L.headPivot.rotation.z=.087+Math.sin(y*1.75)*.042,L.setArm(1,2.82,.24,0,.424+Math.sin(y*5)*.145),L.setArm(0,.74,1.06,0,.25),Math.sin(y*.95)<.28&&L.face.mode!=="happy"&&L.face.draw("happy"),g.forEach((R,P)=>{const U=(y*.54+P/3)%1;R.position.y=.18+U*.128,R.rotation.z=.13*Math.sin(y*2+P),R.material.opacity=.42*Math.sin(Math.PI*U)})},close(){t.scene.remove(s);for(const L of t.tables.slice(2))L.group.visible=L.enabled;e.setStyle(i.save.style);const y=new Set([o,m,...g.map(L=>L.material)]);s.traverse(L=>{L instanceof Vt&&(L.geometry.dispose(),L instanceof ms&&L.dispose(),L.material.map&&!L.material.transparent&&y.add(L.material))}),y.forEach(L=>{var R;(R=L.map)==null||R.dispose(),L.dispose()})}}}const Ug=new xl(-1,1,1,-1,0,1);class Ng extends Ee{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}}const Fg=new Ng;class kg{constructor(t){this._mesh=new Vt(Fg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ug)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}function Og(i,t,e){const n=i.extensions.has("EXT_color_buffer_float"),s=new di(1,1,{type:n?Ts:Un,depthTexture:new Ml(1,1),generateMipmaps:!0,minFilter:Xn}),r={picture:{value:s.texture},depthMap:{value:s.depthTexture},pixel:{value:new st},clip:{value:new st(t.near,t.far)},focus:{value:0},fancy:{value:!0}},a=new kg(new wn({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D picture, depthMap;
      uniform vec2 pixel, clip;
      uniform float focus;
      uniform bool fancy;
      float depth(vec2 uv) {
        return clip.x * clip.y / mix(clip.y, clip.x, texture2D(depthMap, uv).r);
      }
      // Sample opposing directions so that contributions cancel on a slope.
      float horizon(float delta, float radius) {
        return delta * inversesqrt(delta * delta + radius * radius)
             * (1. - smoothstep(.09, .57, abs(delta)));
      }
      float contact(float z) {
        float sum = 0.;
        vec2 ray = vec2(.96, .28);
        for (int i=0; i<7; i++) {
          float r = .022 + .022 * float(i);
          vec2 d = ray * pixel * (2. * r / (z * pixel.y));
          float a = horizon(z - depth(vUv + d), r);
          float b = horizon(z - depth(vUv - d), r);
          sum += max(0., a + b - .08);
          ray = mat2(-.737,.676,-.676,-.737) * ray;
        }
        return min(.60, sum * .092);
      }
      void main() {
        float level = 0.;
        float occlusion = 0.;
        vec3 glow = vec3(0.);
        if (fancy) {
          float z = depth(vUv);
          float scale = log2(max(1., .001 / pixel.y));
          if (focus > 0.) {
            level = (3.5 + scale) * smoothstep(.16, .65, abs(z - focus) / z);
          } else {
            level = (1.35 + scale) * smoothstep(.31, .54, abs(vUv.y - .48));
          }
          if (level < 2.) occlusion = contact(z) * (1. - smoothstep(.3, 2., level));
          glow = max(vec3(0.), textureLod(picture,vUv,4. + scale).rgb - .62) * .19;
        }
        vec3 c = textureLod(picture, vUv, level).rgb;
        c *= 1. - occlusion * vec3(.85, 1., 1.);
        c += glow * vec3(1.,.82,.66);
        float edge = dot(vUv-.5,vUv-.5);
        c *= 1.04 - .46 * edge;
        // Soft highlight shoulder, preserve the pinks and warm white ceramics.
        vec3 h = max(c - .64, 0.);
        c = min(c, vec3(.64)) + h / (1. + 2.55 * h);
        c = mix(vec3(dot(c,vec3(.24,.68,.08))), c, 1.09);
        gl_FragColor = vec4(max(c,vec3(0.)) + vec3(.009,.004,.006),1.);
        #include <colorspace_fragment>
      }`}));return{resize(o){const l=i.getDrawingBufferSize(new st),c=o&&i.getPixelRatio()<1.6&&l.x*l.y<24e5?Math.min(i.capabilities.maxSamples,4):0;(c!==s.samples||o!==r.fancy.value)&&s.dispose(),s.samples=c,s.texture.generateMipmaps=o,s.texture.minFilter=o?Xn:yn,s.setSize(l.x,l.y),r.pixel.value.set(1/l.x,1/l.y),r.fancy.value=o},render(o=0){r.focus.value=o,i.setRenderTarget(s),i.render(e,t),i.setRenderTarget(null),a.render(i)}}}function zg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ee;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=oh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let M=0;M<a[h].length;++M)d.push(a[h][M][f]);const m=oh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function oh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new rn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const M=h.getComponent(f,m);o.setComponent(f+u,m,M)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const ea=Math.PI*2;function Bg(i,t,e){const n=new et;i.add(n);const s=T(t?11425344:10049079),r=T(16103252),a=T(t?2721668:7842453),o=T(t?15233091:15630988),l=T(16773073),c=new Fi(n,t),h=ma(),u=(g,p,b,S,y,L,R,P,U=.018)=>v(g,_(x.rbox(L,R,P,U,1),p),b,S,y);function f(g,p,b,S,y){const L=v(n,new et,g,0,p,0,b),R=new Fi(L,t);u(L,a,0,.49,.092,S,.86,.055),u(L,s,0,.16,.13,S,.18,.1),u(L,h,0,.94,.135,S,.085,.17),u(L,s,0,2.67,.1,S,.14,.12);for(let P=0;P<=Math.round(S/.25);P++)u(L,a,-S/2+P*.25,.54,.125,.023,.68,.025);for(const P of[-1,1])u(L,s,P*(S/2-.05),1.38,.12,.145,2.68,.16);for(const P of y){const U=b?2.4:2.2;for(const A of[-1,1])u(L,s,P+A*U/2,1.52,.085,.11,1.17,.12),u(L,s,P+A*U/4,1.52,.075,.038,1.08,.06);if(u(L,s,P,1.72,.085,U,.045,.07),u(L,s,P,1.52,.088,.052,1.06,.068),u(L,h,P,.966,.15,U+.22,.085,.32),u(L,s,P,2.08,.1,U+.22,.08,.18),P>=0||b){for(let G=0;G<3;G++)R.planter(P-U*.4+G*.26,1.01,.18,.09+G%2*.02,G);R.planter(P+U*.4,1.01,.18,.135,1);const A=11,w=(U+.22)/A;for(let G=0;G<A;G++){const B=P+(G-A/2+.5)*w,W=G%2?l:o,j=u(L,W,B,2.24,.22,w+.002,.048,.4);j.rotation.x=.46,u(L,W,B,2.09,.394,w,.126,.05),v(L,_(x.cyl(w*.5,w*.5,.05,18),W),B,2.04,.394,Math.PI/2)}const F=P+.42;v(L,_(x.cyl(.011,.011,.71,8),s),F,2.4,.52),u(L,s,F,2.675,.34,.06,.06,.52),v(L,_(x.cyl(.064,.067,.13,14),r),F,2.09,.52),v(L,_(x.cyl(.08,.206,.13,24),a),F,1.99,.52),v(L,_(x.torus(.201,.012,6,28),r),F,1.926,.52,Math.PI/2),v(L,_(x.sphere(.089,16,12),T(16773565,{emissive:16763241,ei:1.2}),{cast:!1}),F,1.91,.52)}}R.finish()}f(0,-3.02,0,8.16,[-1.9,1.65]),f(-4.02,0,Math.PI/2,6.16,[-.3]);const d=v(n,new et,-4.02,0,0,0,Math.PI/2),m=Ae(384,464,g=>{g.fillStyle=t?"#ffe2af":"#ffe1d7",g.fillRect(0,0,384,464),g.fillStyle="#f18372",g.beginPath(),g.arc(268,127,76,0,ea),g.fill();for(let p=0;p<3;p++)g.fillStyle=["#649f97","#8ac4b1","#498380"][p],g.beginPath(),g.moveTo(-30,430),g.lineTo(-30,250+p*50),g.quadraticCurveTo(120,74+p*100,400,320-p%2*125),g.lineTo(400,430),g.fill();g.fillStyle="#fff3d7",g.fillRect(0,370,384,94),g.textAlign="center",g.font="bold 40px sans-serif",g.fillStyle="#884a35",g.fillText(t?"GULABI GALI":"HOSHIZORA",192,433)});u(n,s,3.48,1.71,-2.883,.77,.95,.1),v(n,new Vt(new Pe(.67,.83),new Ce({map:m})),3.48,1.71,-2.827);const M=v(d,new et,-2.25,2,.155);v(M,_(x.cyl(.33,.33,.12,36),s),0,0,0,Math.PI/2),v(M,_(x.cyl(.28,.28,.024,36),l),0,0,.06,Math.PI/2);for(let g=0;g<12;g++)v(M,_(x.sphere(.015,8,6),s),Math.sin(g*ea/12)*.23,Math.cos(g*ea/12)*.23,.074);for(const[g,p]of[[1,.09],[-1.05,.065]])u(M,s,Math.sin(g)*p,Math.cos(g)*p,.088,.023,p*2,.025).rotation.z=-g;u(n,s,0,.086,3.13,8.2,.13,.14),u(n,a,0,.215,3.135,8.2,.15,.05),u(n,h,0,.349,3.075,8.26,.068,.228);for(const g of[.15,1.45])u(n,s,4.05,.224,g,.22,.32,.22),u(n,r,4.05,.388,g,.226,.04,.226),u(e,r,4.05,1.967,g,.181,.063,.181);u(e,o,4.05,2.22,.8,.41,.11,1.88,.044);for(const g of[-2.96,-1,.97,2.94]){u(n,a,g,.19,3.28,1.8,.265,.27,.032),u(n,h,g,.307,3.28,1.88,.063,.32);for(let p=0;p<8;p++){const b=g-.784+p*.222;c.foliage(b,.335,3.28,.174,p),c.flower(b,.483+.043*Math.cos(p*4+g),3.31,.084,p)}}for(let g=0;g<8;g++){const p=-2.73+g*.363;c.foliage(4.24,.21,p,.26,g),c.flower(4.29,.44+.065*Math.sin(g),p,.128,g)}c.planter(4.33,.05,1.68,.21),c.planter(4.34,.05,-.1,.17,1),c.finish(),ga(n)}function Gg(i,t){pi(i,0,.084,0,2.65,1.47);for(const a of[-.62,0,.62])pi(i,a,.085,0,.86,.79);const e=new Vt(new Pe(.32,.66),uu(t));e.receiveShadow=!0,v(i,e,0,.71,0,-Math.PI/2);const n=v(i,new et,0,.711,-.226),s=T(t?15248976:7190954);v(n,_(x.lathe([[0,0],[.05,0],[.065,.045],[.06,.08],[.036,.105],[.037,.14],[.025,.14]],18),s)),v(n,_(x.cyl(.043,.043,.015,16),T(16768928)),0,.14,0);const r=new Fi(i,t);for(const a of[-1,0,1])v(n,_(x.cyl(.005,.005,.13,6),T(6462803)),.026*a,.19,0,0,0,-a*.42),r.flower(.059*a,.937+.044*(1-Math.abs(a)),-.22,.058,a+1);r.finish()}function Hg(i,t){const e=hu(846),n=new Fi(i,t);for(const[s,r,a]of[[-6.33,.23,1.03],[-5.3,-3.98,1.19],[4.16,-5.04,.92],[-1.2,-4.88,.8]]){const o=v(i,new et,s,0,r,0,0,0,a);v(o,_(x.cyl(.097,.22,2.9,10),T(9987400)),0,1.34,0,0,0,.09),pi(i,s,.01,r,3.5,2.6);for(let l=0;l<42;l++){const c=l*2.4,h=Math.sqrt(e())*1.29,u=.39+e()*.38,f=s+Math.sin(c)*h*a,d=(3.24-h*.62+e()*.58)*a,m=r+Math.cos(c)*h*a,M=t?[5478240,10075472,8566880,12307810]:[15896490,16759241,16767714,16752822];n.oval(f,d,m,u*a,.84*u*a,u*a,M[l%4]),l%2&&n.flower(f+.32*a,d+.34*a,m+.21*a,.126*a,l)}}for(let s=0;s<48;s++){const r=-7+s*.26,a=-3.52-e()*.52;n.foliage(r,.22,a,.41,s),n.flower(r,.59+e()*.21,a,.115,s)}for(let s=0;s<240;s++){const r=e()*14-7,a=e()*9-5;r>-4.13&&r<4.13&&a<3.22&&a>-3.18||n.oval(r,.067,a,.023,.008,.052,t?16757042:s%2?16772063:16748974,0,e()*ea)}n.finish()}function ga(i){const t=new Map;i.updateMatrixWorld(!0),i.traverse(e=>{if(!(e instanceof Vt)||e instanceof ms||!e.castShadow||!e.receiveShadow||e.material.transparent)return;const n=t.get(e.material)??[];n.push(e),t.set(e.material,n)});for(const[e,n]of t){if(n.length<3)continue;const s=n.map(a=>(a.geometry.index?a.geometry.toNonIndexed():a.geometry).applyMatrix4(a.matrixWorld)),r=zg(s);i.add(_(r,e));for(const a of n)a.removeFromParent()}}const os=2.04,Re=os;let lh;function Zo(i){lh??(lh=new Qh({depthWrite:!1,transparent:!0,map:Ae(64,64,t=>{const e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fffbe5ba"),e.addColorStop(1,"#fffbe500"),t.fillStyle=e,t.fillRect(0,0,64,64)})}));for(const t of[0,.33,.67]){const e=new q1(lh);e.scale.setScalar(0),e.userData.steam=t,i.add(e)}}function Qa(i,t,e={}){const n=new et,s={g:n,fill:1};e.saucer!==!1&&Ri(n),Zo(n),v(n,_(x.torus(.041,.0024,8,32),T(16774362)),0,.061,0,Math.PI/2);for(const o of[-1,1])v(n,_(x.sphere(.0038,10,8),T(5716270)),o*.014,.04,.036);v(n,_(x.torus(.005,.0014,5,12,Math.PI),T(5716270)),0,.038,.039,0,0,Math.PI),v(n,_(x.lathe([[.001,.008],[.026,.008],[.036,.02],[.042,.06],[.04,.062],[.034,.022],[.001,.022]],28),T(i)),0,0,0),e.handle!==!1&&v(n,_(x.torus(.014,.004,6,14,Math.PI*1.3),T(i)),.046,.04,0,0,0,-Math.PI*.65);let r=T(t);if(e.art){const o=document.createElement("canvas");o.width=o.height=128;const l=o.getContext("2d");l.fillStyle="#"+t.toString(16).padStart(6,"0"),l.fillRect(0,0,128,128),l.strokeStyle="#ffedcd",l.lineWidth=5,l.beginPath(),l.arc(64,64,59,0,7),l.stroke();const c=new Sl(o);c.colorSpace=Be,s.art=c,s.artCanvas=o,r=new me({map:c,color:16777215})}const a=new Vt(new jn(.038,28),r);if(a.rotation.x=-Math.PI/2,a.position.y=.055,n.add(a),s.liquid=a,e.mallow)for(const[o,l]of[[-.012,.006],[.01,-.008]])v(a,_(x.rbox(.014,.014,.01,.003),T(16775923)),o,-l,.004);return n.scale.setScalar(Re),s}function Ws(i,t,e=.09){const n=new et,s={g:n,fill:1},r=new Vt(x.lathe([[.001,0],[.028,0],[.034,e],[.032,e],[.026,.006],[.001,.006]],24),new me({color:15267583,transparent:!0,opacity:.45,depthWrite:!1}));n.add(r);const a=_(x.lathe([[.001,.006],[.025,.006],[.03,e*.8],[.001,e*.8]],24),T(i));return n.add(a),s.liquid=a,t==null||t(n),n.scale.setScalar(Re),s}function ls(i){switch(i){case"matcha":return Qa(8966063,10275210,{art:!0});case"cocoa":return Qa(Dt.sakura,9132604,{mallow:!0});case"strawberry":return Ws(16234438,t=>{v(t,_(x.cyl(.031,.03,.009,24),T(16774628)),0,.076,0),v(t,_(x.cyl(.003,.003,.097,8),T(16278649)),-.013,.083,0,0,0,.16),v(t,_(x.sphere(.014,16,10),T(15610952)),.022,.089,.014,0,0,-.32,[1,1.26,1]),v(t,_(x.sphere(.008,10,8),T(8630097)),.027,.104,.014,0,0,-.32,[1.34,.46,1])});case"icedcoffee":return Ws(11040077,t=>{v(t,_(x.rbox(.016,.016,.016,.004),Ln(16777215,{transparent:!0,opacity:.8})),-.008,.06,.006),v(t,_(x.cyl(.003,.003,.1,6),T(16173520)),.012,.08,0,0,0,.2)});case"ramune":{const t=new et;return v(t,_(x.lathe([[.001,0],[.024,0],[.026,.06],[.016,.085],[.012,.11],[.001,.11]],20),new me({color:11132143,transparent:!0,opacity:.75})),0,0,0),v(t,_(x.sphere(.009,10,8),T(14217722)),0,.085,0),v(t,_(x.cyl(.027,.027,.022,20),T(6269144)),0,.03,0),t.scale.setScalar(Re),{g:t,fill:1}}case"shortcake":{const t=new et;Ri(t);const e=new et;t.add(e),e.position.y=.008;const n=new hi(.05,.05,.045,16,1,!1,0,Math.PI/3);return v(e,_(n,T(16774114)),0,.0225,0),v(e,_(new hi(.051,.051,.008,16,1,!1,0,Math.PI/3),T(16775923)),0,.048,0),v(e,_(new hi(.0505,.0505,.006,16,1,!1,0,Math.PI/3),T(16234438)),0,.022,0),v(e,_(x.sphere(.011,10,8),T(15226478)),.02,.06,.012,0,0,0,[1,1.2,1]),e.rotation.y=-Math.PI/6,t.scale.setScalar(Re),{g:t,fill:1}}case"purin":{const t=new et;return Ri(t),v(t,_(x.cyl(.026,.034,.04,20),T(16504682)),0,.028,0),v(t,_(x.cyl(.026,.026,.008,20),T(10510382)),0,.049,0),v(t,_(x.sphere(.014,10,8),T(16775923)),0,.058,0),v(t,_(x.sphere(.008,8,6),T(15226478)),0,.072,0),t.scale.setScalar(Re),{g:t,fill:1}}case"taiyaki":{const t=new et,e=v(t,_(x.sphere(.035,16,12),T(14721626)),0,.03,0,0,0,0,[1.3,.9,.45]);return v(e,_(x.cone(.03,.035,4),T(14721626)),.045,0,0,0,0,-Math.PI/2,[1,1,.4]),v(t,_(x.sphere(.004,6,4),T(3811874)),-.03,.036,.015),t.scale.setScalar(Re),{g:t,fill:1}}case"dango":{const t=new et;return v(t,_(x.cyl(.002,.002,.12,6),T(Dt.wood)),0,.06,0),[16167875,16775923,10474122].forEach((e,n)=>v(t,_(x.sphere(.016,12,10),T(e)),0,.03+n*.03,0)),t.scale.setScalar(Re),{g:t,fill:1}}case"onigiri":{const t=new et;return v(t,_(x.cyl(.01,.036,.06,3),T(16775923)),0,.03,0,Math.PI/2,0,0,[1,.5,1]),v(t,_(x.rbox(.04,.03,.033,.004),T(3099194)),0,.016,0),t.scale.setScalar(Re),{g:t,fill:1}}case"melonpan":{const t=new et;return v(t,_(x.sphere(.04,18,10),T(15979130)),0,.012,0,0,0,0,[1,.6,1]),t.scale.setScalar(Re),{g:t,fill:1}}case"pancake":{const t=new et;Ri(t);for(let e=0;e<3;e++)v(t,_(x.cyl(.036,.038,.024,22),T(15976842)),0,.02+e*.025,0);return v(t,_(x.rbox(.018,.008,.018,.003),T(16508833)),0,.088,0),t.scale.setScalar(Re),{g:t,fill:1}}case"parfait":return Ws(12575656,e=>{v(e,_(x.sphere(.03,16,12),T(16775923)),0,.1,0);for(const n of[-1,1])v(e,_(x.sphere(.01,8,6),T(2762278)),n*.018,.124,0);v(e,_(x.cyl(.003,.003,.05,6),T(8040554)),.02,.12,0,0,0,-.4)},.1);case"chai":{const t=new et;Zo(t);const e={g:t,fill:1};v(t,_(x.lathe([[.001,0],[.024,0],[.036,.06],[.034,.062],[.022,.006],[.001,.006]],24),T(13137738)),0,0,0);const n=new Vt(new jn(.032,24),T(14197363));return n.rotation.x=-Math.PI/2,n.position.y=.054,t.add(n),e.liquid=n,v(t,_(x.torus(.03,.002,4,24),T(15255976)),0,.03,0,Math.PI/2,0,0,[1.02,1.02,1]),t.scale.setScalar(Re),e}case"lassi":return Ws(16502623,t=>{v(t,_(x.cyl(.031,.031,.012,20),T(16774102)),0,.076,0),v(t,_(x.sphere(.004,6,4),T(15234604)),.01,.083,.005),v(t,_(x.cyl(.003,.003,.1,6),T(8040554)),-.012,.09,0,0,0,.25)});case"nimbu":return Ws(15332809,t=>{v(t,_(x.cyl(.018,.018,.004,16),T(15983466)),.022,.085,0,0,0,Math.PI/2);for(let e=0;e<3;e++)v(t,_(x.sphere(.003,6,4),Ln(16777215)),-.01+e*.008,.03+e*.015,.012)});case"filtercoffee":{const t=new et;Zo(t);const e={g:t,fill:1},n=T(14081508);v(t,_(x.lathe([[.001,0],[.05,0],[.056,.03],[.053,.03],[.046,.004],[.001,.004]],24),n),0,0,0),v(t,_(x.lathe([[.001,.004],[.024,.004],[.03,.08],[.028,.08],[.022,.01],[.001,.01]],24),T(15265266)),0,0,0);const s=new Vt(new jn(.027,20),T(13212267));return s.rotation.x=-Math.PI/2,s.position.y=.074,t.add(s),e.liquid=s,t.scale.setScalar(Re),e}case"samosa":{const t=new et;Ri(t);for(const[e,n]of[[-.016,.3],[.018,-.4]])v(t,_(x.cone(.03,.05,3),T(14919247)),e,.032,0,0,n,0);return v(t,_(x.sphere(.01,8,6),T(8040554)),.035,.012,.02,0,0,0,[1.4,.5,1]),t.scale.setScalar(Re),{g:t,fill:1}}case"jalebi":{const t=new et;Ri(t);const e=[];for(let n=0;n<13;n+=.25){const s=.034*(1-n/15);e.push(new D(Math.cos(n)*s,.016+Math.sin(n*3)*.002,Math.sin(n)*s))}return v(t,_(new gi(new Oi(e),80,.006,6),T(15763996)),0,0,0),t.scale.setScalar(Re),{g:t,fill:1}}case"vadapav":{const t=new et;return v(t,_(x.sphere(.036,16,10),T(15976842)),0,.012,0,0,0,0,[1,.45,1]),v(t,_(x.cyl(.032,.032,.014,16),T(13207866)),0,.026,0),v(t,_(x.sphere(.036,16,10),T(16175770)),0,.034,0,0,0,0,[1,.55,1]),v(t,_(x.cap(.004,.03,6),T(4164154)),.04,.03,0,0,0,.9),t.scale.setScalar(Re),{g:t,fill:1}}case"gulabjamun":{const t=new et;v(t,_(x.lathe([[.001,0],[.026,0],[.046,.03],[.044,.031],[.024,.004],[.001,.004]],24),T(13226972)),0,0,0),v(t,_(x.cyl(.04,.04,.002,20),T(15118938)),0,.024,0);for(const[e,n]of[[-.013,.006],[.014,.004],[0,-.014]])v(t,_(x.sphere(.013,12,10),T(9124386)),e,.03,n);return t.scale.setScalar(Re),{g:t,fill:1}}case"kulfi":{const t=new et;v(t,_(x.cyl(.003,.003,.05,6),T(Dt.wood)),0,.025,0),v(t,_(x.cyl(.018,.012,.06,14),T(16508856)),0,.075,0);for(let e=0;e<4;e++)v(t,_(x.rbox(.008,.004,.004,.001),T(8040554)),Math.cos(e*1.6)*.016,.07+e*.008,Math.sin(e*1.6)*.016);return t.scale.setScalar(Re),{g:t,fill:1}}case"thali":{const t=new et;return v(t,_(x.cyl(.06,.056,.008,28),T(14081508)),0,.004,0),[[15975242,-.03,-.02],[13194282,0,-.035],[8040554,.03,-.02]].forEach(([e,n,s])=>{v(t,_(x.cyl(.014,.012,.012,14),T(15265266)),n,.014,s),v(t,_(x.cyl(.012,.012,.002,14),T(e)),n,.02,s)}),v(t,_(x.sphere(.022,12,8),T(16775923)),-.01,.012,.022,0,0,0,[1.2,.5,.9]),v(t,_(x.sphere(.014,10,8),T(15118938)),.03,.012,.022,0,0,0,[1,.4,1]),t.scale.setScalar(Re),{g:t,fill:1}}case"dishes":{const t=new et;return Ri(t),v(t,_(x.lathe([[.001,.008],[.026,.008],[.036,.02],[.04,.05],[.038,.052],[.032,.022],[.001,.022]],20),T(15920354)),.01,0,.005,.25),v(t,_(x.cyl(.002,.002,.07,6),T(13222576)),-.02,.012,.01,Math.PI/2,.3),t.scale.setScalar(Re),{g:t,fill:1}}}return Qa(Dt.white,10275210)}function Ri(i){v(i,_(x.lathe([[0,0],[.044,0],[.058,.008],[.058,.012],[.044,.008],[0,.008]],32),T(Dt.white))),v(i,_(x.torus(.055,.0016,6,28),T(15050064)),0,.011,0,Math.PI/2)}function Vg(i,t,e="#9cc98a"){if(!i.artCanvas)return;const n=i.artCanvas.getContext("2d");n.fillStyle=e,n.fillRect(0,0,128,128),n.strokeStyle="#fffaf3",n.lineWidth=9,n.lineCap="round",n.lineJoin="round";for(const s of t)n.beginPath(),s.forEach((r,a)=>a?n.lineTo(r.x*128,r.y*128):n.moveTo(r.x*128,r.y*128)),n.stroke();i.art.needsUpdate=!0}const fn=Math.PI,Ge=T(8668721),Ke=T(16774104),to=T(4796202),Xe=new me({color:15377481,specular:8414267,shininess:38}),fu=new me({color:12774646,specular:16777215,shininess:60,transparent:!0,opacity:.13,depthWrite:!1}),Wg=T(16770989,{emissive:16758872,ei:1.25}),Jo=.945;function ne(i,t,e,n,s,r,a,o,l=.018){return v(i,_(x.rbox(r,a,o,l,2),t),e,n,s)}function Xg(i,t,e,n,s,r,a){return v(i,new Vt(new Pe(r,a),new Ce({map:t})),e,n,s)}function qg(i,t,e){const n=v(i,new et,-3.26,0,-1.836);ne(n,Ge,0,.495,-.375,1.29,.786,.428),ne(n,T(16764296,{emissive:16749890,ei:.21}),0,.49,-.153,1.25,.671,.021);for(const s of[-1,1])ne(n,e,.609*s,.5,-.064,.079,.75,.262);for(const[s,r]of[.193,.514].entries()){ne(n,Ke,0,r,-.016,1.17,.044,.27),ne(n,Xe,0,r,.116,1.17,.024,.022),ne(n,Wg,0,r+.263,-.078,1.137,.026,.058);for(let a=0;a<4;a++){if(!t&&!s){const c=(a-1.5)*.277;v(n,_(x.cyl(.12,.105,.018,24),Ke),c,r+.034,-.019);for(let h=0;h<4;h++){const u=[16302723,16159120,16434311,16775400][h];v(n,_(x.cyl(.09,.09,.034,24),T(u)),c,r+.059+h*.034,-.019)}v(n,_(x.sphere(.034,14,10),T(15220044)),c,r+.201,.003);continue}const l=ls(t?s?"gulabjamun":"jalebi":"purin").g;v(n,l,(a-1.5)*.277,r+.021,-.02,0,-.35,0,2.19)}}ne(n,e,0,.141,0,1.3,.103,.215),ne(n,e,0,.829,0,1.3,.068,.22),v(n,new Vt(new Pe(1.15,.63),fu),0,.499,.122)}function Yg(i,t){const e=v(i,new et,-3.605,Jo,-2.105);v(e,_(x.cyl(.128,.169,.035,32),Ge),0,.021,0),v(e,_(x.cyl(.062,.09,.076,24),Xe),0,.067,0),v(e,_(x.cyl(.252,.207,.045,40),Ke),0,.123,0),v(e,_(x.torus(.242,.009,8,40),Xe),0,.14,0,fn/2);for(let a=0;a<4;a++){const o=a<3?.107*Math.sin(a*2*fn/3):0,l=a<3?.107*Math.cos(a*2*fn/3):0,c=a<3?.206:.311;if(t)v(e,_(x.sphere(.076,18,12),T(a%2?15966502:16761161)),o,c,l),v(e,_(x.sphere(.022,10,6),T(8099388)),o,c+.07,l,0,a,.2,[1.2,.38,.64]);else{const h=T([16746649,10141552,16435823,15179194][a]);v(e,_(x.cyl(.081,.081,.029,24),Ke),o,c,l);for(const u of[-1,1])v(e,_(x.sphere(.087,24,12),h),o,c+u*.025,l,0,0,0,[1,.35,1])}}const n=x.lathe([[.239,.141],[.239,.265],[.225,.325],[.182,.396],[.105,.436],[0,.45]],40);v(e,new Vt(n,fu)),v(e,_(x.sphere(.041,16,12),Xe),0,.477,0);const s=new Ce({color:16777215,transparent:!0,opacity:.49,depthWrite:!1}),r=new Oi([new D(-.163,.225,.18),new D(-.153,.322,.174),new D(-.113,.39,.153)]);v(e,new Vt(new gi(r,12,.009,6),s))}function $g(i,t){const e=v(i,new et,-.835,Jo,-2.314),n=T(t?2327416:13586762);if(ne(e,Ge,0,.032,.047,.599,.065,.37,.024),ne(e,Xe,0,.067,.047,.586,.023,.352),t){v(e,_(x.cyl(.195,.222,.095,32),n),0,.115,0),v(e,_(x.lathe([[0,0],[.173,0],[.199,.053],[.167,.18],[.177,.227],[.155,.229],[.15,.05],[0,.047]],36),Xe),0,.158,0),v(e,_(x.cyl(.156,.156,.015,28),T(11623473)),0,.368,0);for(const r of[-1,1])v(e,_(x.torus(.059,.013,8,16),Ge),r*.197,.328,0),v(e,_(x.cyl(.056,.042,.114,16),T(12610371)),r*.227,.134,.155)}else{ne(e,n,0,.278,-.027,.563,.46,.222,.05),ne(e,to,0,.227,.09,.465,.269,.056),ne(e,n,0,.423,.06,.602,.216,.297,.048),ne(e,Xe,0,.327,.101,.582,.023,.217);for(const r of[-1,1])v(e,_(x.cyl(.038,.038,.036,20),Xe),r*.187,.42,.209,fn/2),v(e,_(x.cyl(.04,.032,.061,16),to),r*.108,.293,.159),v(e,_(x.cyl(.065,.05,.094,24),Ke),r*.108,.131,.166),v(e,_(x.torus(.033,.008,6,14),Ke),r*.172,.135,.166),v(e,_(x.cyl(.057,.057,.009,24),Ge),r*.108,.177,.166);v(e,_(x.cyl(.081,.081,.032,32),Xe),0,.427,.21,fn/2),v(e,_(x.cyl(.061,.061,.008,32),Ke),0,.427,.23,fn/2),ne(e,to,.012,.442,.24,.012,.057,.012).rotation.z=-.65;for(let r=0;r<3;r++)v(e,_(x.cyl(.06,.071,.076,18),Ke),(r-1)*.149,.566,0)}const s=v(i,new et,-.756,Jo,-1.986);ne(s,T(7055045),0,.066,0,.433,.145,.246,.034),ne(s,T(11525620),0,.138,0,.467,.048,.275,.022),ne(s,T(4621482),0,.159,0,.381,.012,.192);for(let r=0;r<3;r++)v(s,_(x.cyl(.077,.071,.017,24),Ke),.058,.17+r*.019,.003);ne(s,T(4159387),0,.078,.126,.14,.043,.012)}function jg(i,t){const e=T(6859146);for(const s of[1.468,2.017]){ne(i,Ge,-3.427,s,-2.77,.915,.058,.334),ne(i,Xe,-3.427,s,-2.599,.908,.017,.015);for(const r of[-3.8,-3.075])ne(i,Ge,r,s-.088,-2.854,.052,.168,.111)}for(let s=0;s<3;s++){const r=-3.71+s*.285,a=[e,Ke,T(15106419)][s];v(i,_(x.cyl(.108,.108,.251,24),a),r,1.623,-2.762),v(i,_(x.cyl(.117,.117,.044,24),Ge),r,1.765,-2.762),v(i,_(x.sphere(.028,14,8),Xe),r,1.802,-2.762),v(i,_(x.cyl(.064,.064,.021,24),Ke),r,1.63,-2.658,fn/2),v(i,_(x.sphere(.034,12,8),s===0?e:Ge),r,1.63,-2.643,0,0,.55,[.61,1,.24])}const n=new Fi(i,t);n.planter(-3.618,2.047,-2.749,.132,0),n.finish();for(let s=0;s<3;s++){const a=2.124+s*.107;v(i,_(x.cyl(.096,.078,.144,24),s%2?e:Ke),-3.259,a,-2.758),v(i,_(x.torus(.047,.012,8,18),s%2?e:Ke),-3.259+.099,a,-2.758),v(i,_(x.cyl(.081,.081,.011,20),Ge),-3.259,a+.07,-2.758)}for(let s=0;s<8;s++){const r=-2.917+s*.165,a=s%2?Ke:T(t?15832131:15305344);ne(i,a,r,2.341,-2.853,.166,.225,.094),v(i,_(x.cyl(.083,.083,.095,18),a),r,2.239,-2.853,fn/2)}ne(i,Ge,-2.335,2.477,-2.856,1.43,.07,.169)}function Zg(i,t,e){const n=new et;i.add(n);const s=T(t?2326136:5805442);ne(n,Ge,-2.21,.362,-2.67,3.41,.666,.41),ne(n,s,-1.552,.48,-2.135,2.218,.852,.594,.042),ne(n,Ge,-2.197,.139,-1.851,3.487,.117,.125),ne(n,ma(),-2.19,.897,-2.123,3.6,.096,.661,.046),ne(n,Xe,-2.19,.841,-1.827,3.56,.027,.042),pi(n,-2.16,.067,-1.915,5.3,.7),qg(n,t,s);for(let c=0;c<2;c++){const h=-1.337+.571*c;ne(n,s,h,.499,-1.822,.553,.652,.06),ne(n,T(t?3577483:7777944),h,.485,-1.791,.452,.52,.034),v(n,_(x.sphere(.037,14,8),Xe),h,.688,-1.749)}for(let c=0;c<13;c++)ne(n,Ge,-2.575+c*.075,.502,-1.826,.055,.644,.062);const r=Ae(384,384,c=>{c.fillStyle="#fff1cf",c.fillRect(0,0,384,384);function h(u,f,d,m,M=0){c.beginPath(),c.ellipse(u,f,d,m,M,0,fn*2),c.fill()}c.fillStyle="#4a302c";for(const u of[-1,1])h(192+u*99,115,49,49);h(192,197,135,113),c.fillStyle="#fffdf3",h(192,197,124,102);for(const u of[-1,1])c.fillStyle="#4a302c",h(192+u*54,191,32,38,u*.53),c.fillStyle="#fffef3",h(187+u*54,181,9,9),c.fillStyle="#f5908d",h(192+u*85,227,16,9);c.fillStyle="#4a302c",h(192,221,14,10),c.strokeStyle="#4a302c",c.lineWidth=8,c.lineCap="round",c.beginPath(),c.moveTo(175,240),c.quadraticCurveTo(192,259,209,240),c.stroke()});v(n,_(x.cyl(.254,.254,.061,48),Xe),-2.122,.499,-1.761,fn/2),v(n,new Vt(new jn(.225,48),new Ce({map:r})),-2.122,.499,-1.728),Yg(n,t),$g(n,t),jg(n,t);for(const[c,h]of e.entries()){const u=Ae(192,192,f=>{f.fillStyle="#ffefcf",f.fillRect(0,0,192,192),f.strokeStyle=t?"#147979":"#c76358",f.lineWidth=6,f.setLineDash([10,8]),f.beginPath(),f.arc(96,96,82,0,2*fn),f.stroke(),f.fillStyle=f.strokeStyle,f.textAlign="center",f.textBaseline="middle",f.font='bold 89px "Arial Rounded MT Bold",sans-serif',f.fillText(String(c+1),96,103)});v(n,_(x.cyl(.157,.159,.013,36),Ge),h,.95,-1.98),v(n,new Vt(new jn(.147,36),new me({map:u})),h,.958,-1.98,-fn/2)}const a=v(n,new et,-1.036,2.305,-2.811,-.12);ne(a,Ge,0,0,0,1.474,.78,.124,.054),ne(a,Xe,0,0,.061,1.378,.696,.023);const o=Ae(768,384,()=>{}),l=o.image.getContext("2d");return l.scale(1.5,1.5),Xg(a,o,0,0,.077,1.337,.659),ga(n),{tex:o,c:l}}const xn=Math.PI,ch=T(2894128),Je=T(3747897),na=T(7749428),wi=T(1608023),hh=T(1204298),rs=T(16760626),Ko=T(15042587),du=T(16772542),Li=new me({color:12833488,specular:9343632,shininess:48}),uh=new me({color:4613749,specular:7903910,shininess:32}),Qo=.168;function ve(i,t,e,n,s,r,a,o,l=.018){return v(i,_(x.rbox(r,a,o,l,1),t),e,n,s)}function _s(i,t,e,n,s){const r=_(x.cyl(e,e,n.distanceTo(s),10),t);r.position.lerpVectors(n,s,.5),r.quaternion.setFromUnitVectors(new D(0,1,0),s.clone().sub(n).normalize()),i.add(r)}function Wr(i,t,e){const n=[],s=[],r=[],o=h=>Math.sign(h)*Math.sqrt(Math.abs(h));e.forEach(([h,u,f,d],m)=>{for(let M=0;M<40;M++){const g=M*2*xn/40;if(n.push(u*o(Math.sin(g)),h,(d+f+(d-f)*o(Math.cos(g)))*.5),s.push(M/40,m/(e.length-1)),m){const p=(m-1)*40+M,b=(m-1)*40+(M+1)%40;r.push(p,b,p+40,b,b+40,p+40)}}});const l=(e.length-1)*40;for(let h=1;h<39;h++)r.push(0,h+1,h,l,l+h,l+h+1);const c=new Ee;c.setAttribute("position",new Qt(n,3)),c.setAttribute("uv",new Qt(s,2)),c.setIndex(r),c.computeVertexNormals(),i.add(_(c,t))}function Jg(){const i=new et;v(i,_(x.torus(Qo-.045,.045,10,28),ch),0,0,0,0,xn/2),v(i,_(x.cyl(.114,.114,.078,24),ch),0,0,0,0,0,xn/2),v(i,_(x.cyl(.087,.087,.086,24),Li),0,0,0,0,0,xn/2);for(const t of[-1,1]){v(i,_(x.sphere(.041,12,8),Ko),t*.044,0,0,0,0,0,[.48,1,1]);for(let e=0;e<5;e++){const n=e*2*xn/5;v(i,_(x.sphere(.012,8,6),Je),t*.043,.061*Math.cos(n),.061*Math.sin(n))}}return ga(i),i}function Kg(i){const t=T(15181669),e=T(14991242),n=D;v(i,_(x.sphere(.143,16,12),e),0,.612,.18,0,0,0,[1,1.31,.9]),v(i,_(x.sphere(.16,20,14),t),0,.865,.212,0,0,0,[1.05,.94,.97]),v(i,_(x.sphere(.075,14,10),du),0,.826,.34,0,0,0,[1.16,.72,.71]),v(i,_(x.sphere(.027,12,8),Je),0,.847,.391),_s(i,Je,.017,new n(-.215,.654,.413),new n(.215,.654,.413)),_s(i,Li,.024,new n(0,.654,.413),new n(0,.432,.522));for(const s of[-1,1])v(i,_(x.sphere(.064,14,10),na),s*.146,.874,.186,0,0,s*.28,[.75,1.38,1.02]),v(i,_(x.sphere(.018,10,8),Je),s*.094,.888,.335),_s(i,e,.044,new n(s*.11,.65,.181),new n(s*.166,.66,.402)),v(i,_(x.sphere(.047,12,8),t),s*.166,.66,.408)}function Qg(i){const t=new et,e=D;ve(t,hh,0,.252,-.137,.63,.114,1.36,.046),ve(t,Je,0,.323,-.136,.78,.045,1.39),ve(t,wi,0,.478,-.583,.836,.324,.558,.074),ve(t,wi,0,.371,.002,.796,.147,.17,.05),ve(t,na,0,.488,.096,.42,.09,.247,.04),ve(t,na,0,.546,-.506,.746,.118,.361,.053),ve(t,na,0,.716,-.706,.743,.331,.123,.052).rotation.x=-.105,Kg(t),Wr(t,wi,[[.252,.256,.384,.558],[.299,.323,.367,.61],[.438,.384,.394,.755],[.555,.392,.428,.776],[.675,.382,.451,.721],[.716,.361,.476,.685]]),Wr(t,rs,[[.665,.382,.45,.729],[.707,.387,.447,.72],[.75,.369,.46,.693]]);const n=v(t,new et,0,.918,.576,-.363);ve(n,rs,0,0,0,.73,.474,.125,.062),ve(n,Je,0,0,.056,.667,.39,.066,.033),ve(n,uh,0,0,.087,.617,.343,.034,.017);const s=T(9550278);for(const r of[-.224,-.157])ve(n,s,r,.054,.106,r<-.2?.036:.014,.177,.006).rotation.z=-.49;ve(n,Je,.074,-.091,.111,.332,.017,.016).rotation.z=.26,v(t,_(x.cyl(.112,.101,.071,24),Je),0,.546,.778,xn/2),v(t,_(x.torus(.092,.015,8,24),Li),0,.546,.813),v(t,_(x.sphere(.088,20,12),i),0,.546,.817,0,0,0,[1,1,.44]),ve(t,rs,0,.865,-.801,.83,.557,.145,.07),ve(t,Je,0,.897,-.874,.572,.288,.048,.022),ve(t,uh,0,.898,-.9,.516,.237,.02);for(const r of[.479,.526,.573])ve(t,hh,0,r,-.865,.4,.022,.016);ve(t,rs,0,.399,-.866,.242,.096,.023),ve(t,Li,0,.296,-.854,.794,.046,.083);for(const r of[-1,1])ve(t,wi,r*.373,.279,-.003,.104,.088,.675,.032),ve(t,Li,r*.415,.295,-.002,.026,.027,.65),ve(t,wi,r*.404,.478,-.575,.039,.232,.472),ve(t,du,r*.425,.547,-.579,.012,.023,.44),ve(t,rs,r*.384,.868,-.698,.065,.51,.266,.03),ve(t,Je,r*.385,.879,-.567,.037,.491,.034),_s(t,Je,.019,new e(r*.367,.337,.019),new e(r*.392,1.139,.019)),_s(t,Li,.014,new e(r*.32,.755,.627),new e(r*.434,.853,.604)),v(t,_(x.sphere(.061,12,10),Je),r*.435,.866,.602,0,0,0,[.79,1.1,.55]),v(t,_(x.sphere(.041,12,8),Ko),r*.295,.569,.738),ve(t,Je,r*.304,.496,-.858,.103,.188,.045),ve(t,T(14104881),r*.304,.462,-.882,.079,.097,.024),ve(t,Ko,r*.304,.547,-.882,.079,.051,.024),v(t,_(x.torus(.186,.031,8,24,xn),wi),r*.402,.168,-.548,0,xn/2,0,[1,1,1.56]),_s(t,Li,.018,new e(r*.063,.168,.744),new e(r*.063,.425,.616));return v(t,_(x.torus(.196,.031,10,28,xn),wi),0,.168,.744,0,xn/2,0,[1,1,2.45]),Wr(t,Je,[[1.071,.421,-.847,.526],[1.103,.453,-.89,.572],[1.131,.456,-.896,.579]]),Wr(t,rs,[[1.114,.451,-.895,.58],[1.146,.457,-.9,.584],[1.197,.436,-.879,.558],[1.242,.377,-.821,.5],[1.269,.277,-.712,.389],[1.278,.175,-.57,.251]]),ga(t),t}function tv(i,t){const e=T(16773827,{emissive:16768137,ei:.2,key:"rickshaw-lamp"});t.push(e);const n=Qg(e),s=Jg();return[1,-1].map(r=>{const a=new et;a.position.set(r===1?-12:30,.03,r===1?4.45:5.48),a.rotation.y=r*xn/2,i.add(a),pi(a,0,.004,-.045,1.27,2.36);const o=n.clone();a.add(o);const l=[[0,.744],[-.38,-.548],[.38,-.548]].map(([c,h])=>v(a,s.clone(),c,Qo,h));return(c,h)=>{const u=c*2.4;a.position.x+=r*u,a.position.x>18&&r===1&&(a.position.x-=58),a.position.x<-16&&r===-1&&(a.position.x+=58);for(const f of l)f.rotation.x+=u/Qo;o.position.y=.005*Math.sin(h*9+r),o.rotation.x=.004*Math.sin(h*6+r)}})}class fh{constructor(t,e,n,s,r=.2){this.x0=t,this.z0=e,this.x1=n,this.z1=s,this.cell=r,this.w=Math.ceil((n-t)/r),this.h=Math.ceil((s-e)/r),this.blocked=new Uint8Array(this.w*this.h)}idx(t,e){return e*this.w+t}toCell(t,e){return[Math.floor((t-this.x0)/this.cell),Math.floor((e-this.z0)/this.cell)]}center(t,e){return[this.x0+(t+.5)*this.cell,this.z0+(e+.5)*this.cell]}inside(t,e){return t>=0&&e>=0&&t<this.w&&e<this.h}isFree(t,e){return this.inside(t,e)&&!this.blocked[this.idx(t,e)]}freeAt(t,e){const[n,s]=this.toCell(t,e);return this.isFree(n,s)}clear(){this.blocked.fill(0)}blockRect(t,e,n,s,r=0){for(let a=0;a<this.h;a++)for(let o=0;o<this.w;o++){const[l,c]=this.center(o,a);l>t-r&&l<n+r&&c>e-r&&c<s+r&&(this.blocked[this.idx(o,a)]=1)}}blockCircle(t,e,n){for(let s=0;s<this.h;s++)for(let r=0;r<this.w;r++){const[a,o]=this.center(r,s);(a-t)**2+(o-e)**2<n*n&&(this.blocked[this.idx(r,s)]=1)}}nearestFree(t,e){let[n,s]=this.toCell(t,e);if(n=Math.max(0,Math.min(this.w-1,n)),s=Math.max(0,Math.min(this.h-1,s)),this.isFree(n,s))return[n,s];for(let r=1;r<30;r++){let a=null,o=1e9;for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(c),Math.abs(l))!==r)continue;const h=n+c,u=s+l;if(!this.isFree(h,u))continue;const[f,d]=this.center(h,u),m=(f-t)**2+(d-e)**2;m<o&&(o=m,a=[h,u])}if(a)return a}return[n,s]}los(t,e,n,s){const r=Math.hypot(n-t,s-e),a=Math.ceil(r/(this.cell*.4));for(let o=0;o<=a;o++){const l=o/Math.max(1,a);if(!this.freeAt(t+(n-t)*l,e+(s-e)*l))return!1}return!0}find(t,e,n,s){const[r,a]=this.nearestFree(t,e),[o,l]=this.nearestFree(n,s),c=this.w*this.h,h=new Float32Array(c).fill(1e9),u=new Int32Array(c).fill(-1),f=[],d=new Uint8Array(c),m=this.idx(r,a),M=this.idx(o,l);h[m]=0,f.push(m);const g=R=>{const P=R%this.w,U=R/this.w|0;return Math.hypot(P-o,U-l)},p=new Float32Array(c).fill(1e9);for(p[m]=g(m);f.length;){let R=0;for(let w=1;w<f.length;w++)p[f[w]]<p[f[R]]&&(R=w);const P=f.splice(R,1)[0];if(P===M)break;d[P]=1;const U=P%this.w,A=P/this.w|0;for(let w=-1;w<=1;w++)for(let F=-1;F<=1;F++){if(!F&&!w)continue;const G=U+F,B=A+w;if(!this.isFree(G,B)||F&&w&&(!this.isFree(U+F,A)||!this.isFree(U,A+w)))continue;const W=this.idx(G,B);if(d[W])continue;const j=h[P]+(F&&w?1.414:1);j<h[W]&&(h[W]=j,u[W]=P,p[W]=j+g(W),f.includes(W)||f.push(W))}}const b=[];let S=M;if(u[S]===-1&&S!==m)return[[n,s]];for(;S!==-1;){const R=S%this.w,P=S/this.w|0;b.push(this.center(R,P)),S=u[S]}b.reverse(),b[0]=[t,e],this.freeAt(n,s)&&b.push([n,s]);const y=[b[0]];let L=0;for(;L<b.length-1;){let R=b.length-1;for(;R>L+1&&!this.los(b[L][0],b[L][1],b[R][0],b[R][1]);)R--;y.push(b[R]),L=R}return y}}const ev=new D(0,1,0),Ks=T(16775401),Ei=T(3353909),tl=T(14174276),el=T(16759890);function nv(){const i=Ae(768,768,s=>{s.fillStyle="#fff9ed",s.fillRect(0,0,768,768),s.translate(384,384);for(const r of[-1,1]){s.save(),s.scale(r,1),s.fillStyle="#372e35",s.beginPath(),s.moveTo(73,34),s.bezierCurveTo(46,-53,134,-122,213,-57),s.bezierCurveTo(277,1,269,122,187,128),s.bezierCurveTo(137,130,93,91,73,34),s.fill();const a=s.createRadialGradient(245,157,4,245,157,63);a.addColorStop(0,"#ff9a9c"),a.addColorStop(.54,"#ffacaa"),a.addColorStop(1,"#ff958500"),s.scale(1,.66),s.translate(0,68),s.fillStyle=a,s.fillRect(176,89,138,136),s.restore()}}),t=x.sphere(1,64,44),{position:e,uv:n}=t.attributes;for(let s=0;s<e.count;s++){const r=e.getX(s),a=e.getY(s),o=e.getZ(s);n.setXY(s,(1+r)*.5,o<0?1:(1+a)*.5),e.setXYZ(s,.367*r*(1-.105*a),.306*a,.264*o)}return t.computeVertexNormals(),_(t,new me({map:i,specular:1314829}))}function iv(i){const t=v(i,new et,-.022,.246,-.014,0,0,.105),e=T(16776953);v(t,_(x.cyl(.164,.155,.114,40),e),0,.053,0),v(t,_(x.cyl(.161,.16,.021,40),tl),0,.032,0),v(t,_(x.torus(.157,.008,8,40),Ks),0,.011,0,Math.PI/2);const n=x.sphere(1,80,32),s=n.attributes.position;for(let r=0;r<s.count;r++){const a=s.getX(r),o=s.getZ(r),l=s.getY(r),c=1+.092*Math.cos(8*Math.atan2(o,a))*(1-l*l);s.setXYZ(r,a*.216*c,.121*l+.02*(c-1),o*.191*c)}n.computeVertexNormals(),v(t,_(n,e),0,.166,0),v(t,_(x.sphere(.019,14,10),el),0,.032,.164,0,0,0,[1.2,.82,.5]);for(const r of[-1,0,1])v(t,_(x.sphere(.008,10,8),el),r*.018,.058-.006*Math.abs(r),.164)}class sv{constructor(){this.root=new et,this.body=new et,this.head=new et,this.hand=new et,this.eyes=[],this.paws=[],this.sleeves=[],this.bowl=new et,this.spoon=new et,this.pitcher=new et,this.mixingBowl=new et,this.mix=0,this.gaze=.3,this.shoulder=new D,this.reach=new D,this.root.add(this.body,this.hand,this.bowl),this.body.add(this.head),this.head.position.set(0,.598,.014),this.head.rotation.order="YXZ",this.head.add(nv());for(const s of[-1,1]){v(this.head,_(x.sphere(.111,28,20),Ei),s*.276,.2,-.029,0,s*.22,-s*.28,[1,1.06,.68]),v(this.head,_(x.sphere(.065,20,12),T(6705242)),s*.286,.204,.021,0,s*.22,0,[1,1,.47]);const r=new et;v(this.head,r,s*.138,-.01,.245,0,s*.28),this.eyes.push(r),v(r,_(x.sphere(.045,24,16),T(9462865),{cast:!1}),0,0,0,0,0,0,[.95,1.05,.43]),v(r,_(x.sphere(.041,24,16),T(1380890),{cast:!1}),-s*.002,.002,.01,0,0,0,[.96,1.075,.62]);for(const[a,o,l]of[[-.014,.018,.0145],[.016,-.009,.0065]])v(r,_(x.sphere(l,12,8),Ln(16776954),{cast:!1}),a,o,.035)}v(this.head,_(x.sphere(.089,32,20),Ks),0,-.084,.246,0,0,0,[1.12,.74,.51]),v(this.head,_(x.sphere(.029,20,14),Ei,{cast:!1}),0,-.058,.288,0,0,0,[1.22,.78,.57]);for(const s of[-1,1]){const r=new Oi([new D(0,-.071,.292),new D(0,-.093,.292),new D(s*.025,-.109,.288),new D(s*.047,-.094,.287)]);v(this.head,_(new gi(r,16,.0065,7),Ei,{cast:!1}))}iv(this.head),v(this.body,_(x.sphere(.26,32,24),Ks),0,.078,0,0,0,0,[1,1.12,.75]);const t=T(3704700);v(this.body,_(x.sphere(.254,32,22),t),0,.035,.018,0,0,0,[1,1.05,.775]);for(const s of[-1,1]){v(this.body,_(x.rbox(.053,.182,.034,.017),t),s*.136,.19,.135,-.52,0,-s*.35),v(this.body,_(x.sphere(.018,14,10),el),s*.12,.139,.179),v(this.body,_(x.sphere(.1,20,12),Ei),s*.12,-.167,.045,0,0,0,[1,.75,1.1]);const r=_(x.sphere(1,24,16),Ei),a=new et;this.root.add(r,a),this.sleeves.push(r),this.paws.push(a),v(a,_(x.sphere(.091,22,16),Ei),0,0,0,0,0,0,[1,.87,.99]),v(a,_(x.sphere(.039,14,10),Ei),-s*.069,.022,.023)}v(this.body,_(x.torus(.172,.043,12,44),tl),0,.324,.018,Math.PI/2+.21,0,0,[1.14,.94,1]);for(const s of[-1,1])v(this.body,_(x.sphere(.047,18,12),tl),s*.056,.201,.2,0,0,s*.61,[.83,1.59,.56]);v(this.body,_(x.sphere(.054,22,14),T(15554896)),0,.25,.209,0,0,0,[1.09,.87,.84]),this.hand.position.set(0,.172,.43),this.bowl.position.set(0,0,.318),this.bowl.add(this.pitcher,this.mixingBowl);const e=new me({color:10407881,specular:7505538,shininess:32});v(this.pitcher,_(x.cyl(.127,.098,.185,32),e),0,.093,0),v(this.pitcher,_(x.torus(.122,.009,8,32),Ks),0,.185,0,Math.PI/2),v(this.pitcher,_(x.cyl(.115,.115,.012,32),T(15186561)),0,.185,0),v(this.pitcher,_(x.torus(.052,.012,8,20),e),-.129,.099,0);const n=ta([[0,0],[.109,0],[.154,.048],[.177,.142],[.161,.142],[.123,.049],[0,.027]],4);v(this.mixingBowl,_(x.lathe(n),T(16094312))),v(this.mixingBowl,_(x.torus(.17,.012,8,36),Ks),0,.14,0,Math.PI/2),v(this.mixingBowl,_(x.cyl(.153,.14,.02,32),T(16768153)),0,.108,0),this.bowl.add(this.spoon),v(this.spoon,_(x.cyl(.017,.015,.33,12),T(8999219)),0,.153,0),v(this.spoon,_(x.sphere(.039,14,10),T(13273940)),0,.026,0,0,0,0,[1,1.5,.53]),this.animate(0,0,!1,!1)}animate(t,e,n,s,r=!1,a=0){const o=1-Math.exp(-e*10);this.mix+=(Number(n)-this.mix)*o,this.gaze+=((n||s?.125+a:.32+.1*Math.sin(t*1.13))-this.gaze)*o;const l=t*8,c=.009*Math.sin(t*2.6)+.011*this.mix*Math.sin(l);this.body.position.y=c,this.head.rotation.set(-.36+.25*this.mix+.022*Math.sin(t*2.2),this.gaze,.049*Math.sin(t*1.9),"YXZ");const h=Math.min(1,Math.abs((t+1.2)%4.15-2.075)*10);for(const u of this.eyes)u.scale.y=.03+.97*h;this.bowl.visible=n,this.pitcher.visible=r,this.mixingBowl.visible=!r,this.hand.position.set(a,.172,.43),this.spoon.position.set(.053*Math.cos(l),r?.144:.084,.055*Math.sin(l)),this.spoon.rotation.z=-.61+.115*Math.sin(l);for(let u=0;u<2;u++){const f=u*2-1,d=this.paws[u];s?d.position.set(a+f*.106,.124,.424):n&&u===1?d.position.set(0,.214,0).applyQuaternion(this.spoon.quaternion).add(this.spoon.position).add(this.bowl.position):d.position.set(f*(.236-.032*this.mix),.081+.019*this.mix,.322+.022*this.mix),this.shoulder.set(f*.214,.201+c,.012),this.reach.subVectors(d.position,this.shoulder);const m=this.sleeves[u];m.position.lerpVectors(this.shoulder,d.position,.5),m.scale.set(.09,this.reach.length()*.5+.069,.09),m.quaternion.setFromUnitVectors(ev,this.reach.normalize())}}}const oi=(i,t,e)=>new D(i,t,e);class Ul{constructor(t=256,e=176,n="#ffffff",s="oval"){this.shape=s,this.mode="open",this.cv=document.createElement("canvas"),this.cv.width=t,this.cv.height=e,this.c=this.cv.getContext("2d"),this.tex=new Sl(this.cv),this.tex.colorSpace=Be,this.color=n,this.draw("open")}draw(t,e=0,n=0){this.mode=t;const s=this.c,r=this.cv.width,a=this.cv.height;s.clearRect(0,0,r,a);const o=this.color;s.fillStyle=o,s.strokeStyle=o,s.lineCap="round",s.lineJoin="round";const l=r*.27,c=a*.5+n*a*.12,h=e*r*.06;for(const u of[-1,1]){const f=r/2+u*l+h;s.lineWidth=r*.056;const d=this.shape==="square";switch(t){case"open":case"up":case"focus":{const m=t==="focus"?a*.12:a*.2,M=r*.075;s.beginPath(),d?s.roundRect(f-M,c-m*.8-(t==="up"?a*.08:0),M*2,m*1.6,8):s.ellipse(f,c-(t==="up"?a*.08:0),M,m,0,0,7),s.fill();break}case"blink":s.beginPath(),s.moveTo(f-r*.07,c),s.lineTo(f+r*.07,c),s.stroke();break;case"sleepy":s.beginPath(),s.moveTo(f-r*.07,c+4),s.quadraticCurveTo(f,c+a*.1,f+r*.07,c+4),s.stroke();break;case"happy":s.beginPath(),s.moveTo(f-r*.075,c+a*.06),s.quadraticCurveTo(f,c-a*.2,f+r*.075,c+a*.06),s.stroke();break;case"sad":s.beginPath(),s.ellipse(f,c+6,r*.06,a*.14,0,0,7),s.fill(),s.beginPath(),s.moveTo(f-u*r*.09,c-a*.24),s.lineTo(f+u*r*.02,c-a*.3),s.stroke();break;case"wow":s.beginPath(),s.arc(f,c,a*.22,0,7),s.fill(),s.fillStyle="#20262b",s.beginPath(),s.arc(f+6,c-8,a*.06,0,7),s.fill(),s.fillStyle=o;break;case"heart":{s.fillStyle="#ff9fb4";const m=a*.13;s.beginPath(),s.moveTo(f,c+m*1.5),s.bezierCurveTo(f-m*2.4,c,f-m*1.2,c-m*1.9,f,c-m*.6),s.bezierCurveTo(f+m*1.2,c-m*1.9,f+m*2.4,c,f,c+m*1.5),s.fill(),s.fillStyle=o;break}case"shy":s.beginPath(),s.ellipse(f,c,r*.06,a*.16,0,0,7),s.fill(),s.fillStyle="rgba(255,140,170,.75)",s.beginPath(),s.ellipse(f+u*r*.06,c+a*.27,r*.06,a*.05,0,0,7),s.fill(),s.fillStyle=o;break}}if(this.color==="#ffffff"){s.fillStyle="#ff8da2";for(const f of[-1,1]){const d=r*.5+f*r*.332+h;s.beginPath(),s.ellipse(d,a*.719,r*.067,a*.052,0,0,7),s.fill()}s.strokeStyle=o,s.lineWidth=r*.026;const u=r*.5+h;s.beginPath(),t==="wow"?s.ellipse(u,a*.67,r*.034,a*.07,0,0,7):(s.moveTo(u-r*.068,a*.63),s.quadraticCurveTo(u,a*(t==="sad"?.51:.78),u+r*.068,a*.63)),s.stroke()}this.tex.needsUpdate=!0}}function pu(i){const t=new et;return v(t,_(x.sphere(i,16,12),T(2761248),{cast:!1}),0,0,0,0,0,0,[1,1.15,.6]),v(t,_(x.sphere(i*.38,10,8),Ln(16777215),{cast:!1}),-i*.28,i*.42,i*.59),t}class rv{constructor(){this.root=new et,this.tilt=new et,this.headPivot=new et,this.head=new et,this.face=new Ul(512,352,"#ffffff"),this.arms=[],this.pocketAnchor=new et,this.wheels=[],this.acc={},pi(this.root,0,.023,0,.76);const t=new me({color:16769713,specular:5850419,shininess:42}),e=T(Dt.beige2),n=T(Dt.dark),s=T(Dt.dark2);this.root.add(this.tilt);const r=this.tilt;v(r,_(x.cyl(.172,.168,.13,32),n),0,.095,0),v(r,_(x.cyl(.16,.172,.012,32),s),0,.156,0);for(const f of[-1,1]){const d=v(r,_(x.cyl(.07,.07,.045,20),T(2829101)),f*.168,.07,0,0,0,Math.PI/2);v(d,_(x.cyl(.042,.042,.05,16),s),0,0,0),this.wheels.push(d)}for(const f of[-.128,.128])v(r,_(x.sphere(.018,10,8),T(2829101)),0,.018,f);const a=ta([[0,.16],[.164,.16],[.178,.17],[.188,.2],[.192,.25],[.188,.31],[.174,.37],[.152,.42],[.124,.458],[.09,.482],[.058,.49],[0,.491]]);v(r,_(x.lathe(a,40),t),0,0,0);const o=v(r,_(x.rbox(.245,.17,.11,.05),e),0,.265,.16);v(o,_(x.rbox(.215,.02,.075,.01),T(9075300)),0,.077,-.005),r.add(this.pocketAnchor),this.pocketAnchor.position.set(0,.3,.165);for(const f of[-1,1])v(o,_(x.sphere(.022,16,10),T(15291488)),f*.013,0,.056,0,0,-f*.64,[.89,1.4,.36]);v(r,_(x.torus(.111,.024,10,32),T(15095639)),0,.468,0,Math.PI/2),v(r,_(x.rbox(.06,.018,.01,.006),T(1447446)),0,.405,.15,-.5),v(r,_(x.cyl(.06,.06,.014,24),n),0,.49,0),v(r,_(x.cyl(.032,.034,.06,16),n),0,.52,0),r.add(this.headPivot),this.headPivot.position.set(0,.545,0),v(this.headPivot,_(x.rbox(.07,.035,.06,.01),n),0,.005,0),this.headPivot.add(this.head),this.head.position.set(0,.14,0);const l=this.head;l.scale.setScalar(1.28),v(l,_(x.rbox(.33,.27,.25,.1,4),t),0,0,0);function c(f,d,m,M,g){const p=new or,b=f/2,S=d/2;p.moveTo(-b+m,-S),p.lineTo(b-m,-S),p.quadraticCurveTo(b,-S,b,-S+m),p.lineTo(b,S-m),p.quadraticCurveTo(b,S,b-m,S),p.lineTo(-b+m,S),p.quadraticCurveTo(-b,S,-b,S-m),p.lineTo(-b,-S+m),p.quadraticCurveTo(-b,-S,-b+m,-S);const y=new Rl(p,{depth:.012,bevelSize:.005,bevelThickness:.004,bevelSegments:4,curveSegments:10});v(l,_(y,new me({color:M,specular:4405578,shininess:56})),0,0,g)}c(.27,.194,.058,14064232,.11),c(.259,.183,.053,2235686,.122);const h=new Vt(new Pe(.237,.163),new Ce({map:this.face.tex,transparent:!0,depthWrite:!1}));h.position.set(0,0,.1386),l.add(h);const u=Ln(16775147,{transparent:!0,opacity:.25});v(l,_(x.sphere(.012,20,10),u,{cast:!1}),-.083,.067,.139,0,0,.27,[1.65,.42,.12]),v(l,_(x.sphere(.004,12,8),u,{cast:!1}),-.055,.073,.139,0,0,0,[1,1,.3]),this.earMat=T(15976134,{emissive:Dt.cyan,ei:0,key:"cubbyEar"});for(const f of[-1,1]){const d=v(l,_(x.sphere(.06,24,18),t),f*.132,.133,0,0,0,-f*.35,[1,.95,.5]);v(d,_(x.sphere(.039,20,14),this.earMat),0,.006,.05,0,0,0,[1,1,.5])}for(const f of[-1,1]){const d=new et;d.position.set(f*.235,.42,0),r.add(d),v(r,_(x.cyl(.022,.022,.08,12),n),f*.18,.42,0,0,0,Math.PI/2),v(d,_(x.sphere(.04,18,14),t),0,0,0),v(d,_(x.cap(.031,.05,10),t),0,-.06,0);const m=new et;m.position.set(0,-.105,0),d.add(m),v(m,_(x.sphere(.028,14,10),n),0,0,0),v(m,_(x.cap(.03,.045,10),t),0,-.05,0);const M=new et;M.position.set(0,-.1,0),m.add(M),v(M,_(x.cyl(.027,.027,.012,16),n),0,-.004,0),v(M,_(x.cyl(.03,.03,.026,16),t),0,-.02,0),v(M,_(x.rbox(.108,.048,.064,.015),t),0,-.055,0),v(M,_(x.rbox(.104,.012,.06,.012),n),0,-.083,0);const g=v(M,_(x.rbox(.014,.062,.034,.004),n),.046,-.12,0),p=v(M,_(x.rbox(.014,.062,.034,.004),n),-.046,-.12,0),b=new et;b.position.set(0,-.13,0),M.add(b),this.arms.push({sh:d,el:m,wr:M,fa:g,fb:p,hand:b})}this.phone=_(x.rbox(.072,.15,.009,.01),T(2829360)),this.phone.visible=!1,this.arms[1].hand.add(this.phone),this.phone.position.set(0,-.04,0),this.kairo=mu(),this.kairo.visible=!1,r.add(this.kairo),this.kairo.position.set(.1,.34,.22),this.buildAccessories(),this.root.traverse(f=>{f.userData.isCubby=!0}),this.setArms(0,0,0,0),this.grip(0,0),this.grip(1,0)}buildAccessories(){const t=this.tilt,e=this.head,n=new et;t.add(n);const s=_(x.lathe(ta([[.195,.19],[.197,.25],[.192,.31],[.178,.37],[.15,.42]]),32),T(Dt.sakura));s.geometry.dispose(),s.geometry=new fr(ta([[.196,.19],[.198,.25],[.193,.31],[.18,.37],[.155,.415]]).map(([h,u])=>new st(h,u)),24,-.9,1.8),s.material.side=hn,n.add(s),s.rotation.y=0,this.acc.apron=n,n.visible=!1;const r=new et;e.add(r),r.position.set(.04,.14,0),r.rotation.z=-.2,v(r,_(x.sphere(.12,20,12),T(14177599)),0,0,0,0,0,0,[1,.32,.95]),v(r,_(x.cyl(.008,.01,.03,8),T(14177599)),0,.045,0),this.acc.beret=r,r.visible=!1;const a=new et;t.add(a),v(a,_(x.torus(.075,.032,10,28),T(14263354)),0,.5,0,Math.PI/2),v(a,_(x.rbox(.05,.13,.02,.01),T(14263354)),.05,.43,.1,.2,0,.15),this.acc.scarf=a,a.visible=!1;const o=new et;e.add(o),o.position.set(0,.14,0);for(let h=0;h<9;h++){const u=h/9*Math.PI*2;v(o,_(x.sphere(.022,10,8),T(h%2?Dt.sakura:16777215)),Math.cos(u)*.1,0,Math.sin(u)*.08)}this.acc.flowers=o,o.visible=!1;const l=new et;e.add(l),l.position.set(-.13,.15,.02),l.rotation.z=.4;for(const h of[-1,1])v(l,_(x.sphere(.025,12,8),T(Dt.red)),h*.025,0,0,0,0,h*.4,[1.2,.7,.5]);v(l,_(x.sphere(.012,8,6),T(Dt.red)),0,0,.004),this.acc.bow=l,l.visible=!1;const c=new et;t.add(c),c.position.set(0,.47,.02),c.rotation.x=.55;for(let h=0;h<22;h++){const u=h/22*Math.PI*2;v(c,_(x.sphere(.022,10,8),T(h%3===0?15975242:15763996)),Math.cos(u)*.1,0,Math.sin(u)*.12)}this.acc.mala=c,c.visible=!1}setStyle(t){for(const e in this.acc)this.acc[e].visible=t.includes(e)}setArm(t,e,n,s=0,r=0){const a=this.arms[t];a.sh.rotation.set(-e,0,(t===0?-1:1)*r),a.el.rotation.x=-n,a.wr.rotation.y=s}setArms(t,e,n,s){this.setArm(0,t,e),this.setArm(1,n,s)}grip(t,e){const n=this.arms[t],s=.046-e*.03;n.fa.position.x=s,n.fb.position.x=-s}setListen(t){this.earMat.emissiveIntensity=t*1.6}}function mu(){const i=new et;v(i,_(x.torus(.012,.003,6,16),T(13222576)),0,.03,0);const t=v(i,_(x.sphere(.035,16,12),T(16775923)),0,0,0);for(const e of[-1,1])v(t,_(x.sphere(.014,10,8),T(2236962)),e*.026,.026,0),v(t,_(x.sphere(.011,10,8),T(2236962)),e*.013,.004,.028,0,0,0,[1,1.2,.5]),v(t,_(x.sphere(.004,8,6),Ln(Dt.cyan)),e*.012,.006,.034);return i}class dh{constructor(){this.root=new et,this.body=new et,this.face=new Ul(160,110,"#4df2e6"),this.root.add(this.body),v(this.body,_(x.sphere(.13,24,18),T(Dt.red)),0,.12,0,0,0,0,[1.1,.95,.9]),v(this.body,_(x.rbox(.16,.1,.03,.035),T(1185048)),0,.14,.1);const t=new Vt(new Pe(.14,.09),new Ce({map:this.face.tex,transparent:!0,toneMapped:!1}));t.position.set(0,.14,.1165),this.body.add(t);const e=new Oi([oi(0,.24,0),oi(.02,.3,0),oi(-.01,.35,.01),oi(.02,.39,0)]);v(this.body,_(new gi(e,16,.006,6),T(2762278)),0,0,0),this.petal=v(this.body,_(x.sphere(.03,12,8),T(Dt.sakura2)),.02,.405,0,0,0,.5,[1,.6,.35])}}class ph{constructor(){this.root=new et,this.body=new et,this.head=new et,this.face=new Ul(160,100,"#4df2e6","square"),this.wheels=[],this.root.add(this.body);const t=T(16041008),e=T(2829101);v(this.body,_(x.rbox(.3,.14,.36,.05),e),0,.13,0);for(const s of[-.16,.16])for(const r of[-.12,.12])this.wheels.push(v(this.body,_(x.cyl(.06,.06,.04,16),T(1973790)),s,.06,r,0,0,Math.PI/2));v(this.body,_(x.cyl(.018,.018,.2,10),T(10132122)),0,.3,-.05),this.body.add(this.head),this.head.position.set(0,.44,-.05),v(this.head,_(x.rbox(.22,.15,.14,.04),t),0,0,0),v(this.head,_(x.rbox(.16,.09,.02,.02),T(1185048)),0,0,.065);const n=new Vt(new Pe(.15,.085),new Ce({map:this.face.tex,transparent:!0,toneMapped:!1}));n.position.set(0,0,.0765),this.head.add(n),this.tray=new et,this.tray.position.set(0,.215,.06),this.body.add(this.tray),v(this.tray,_(x.cyl(.13,.13,.012,24),T(Dt.wood)),0,0,0)}}class av{constructor(){this.root=new et,this.body=new et,this.head=new et;const t=T(16182489),e=T(15764028),n=T(2762278);this.root.add(this.body);for(const r of[-1,1])v(this.body,_(x.cap(.035,.08,8),t),r*.06,.09,0),v(this.body,_(x.sphere(.022,10,8),n),r*.06,.1,.03),v(this.body,_(x.rbox(.07,.05,.1,.02),e),r*.06,.025,.02);v(this.body,_(x.cap(.12,.1,14),e),0,.3,0,0,0,0,[1,1,.85]);for(const r of[.32,.26])v(this.body,_(x.cap(.008,.02,6),n),.03,r,.11,0,0,Math.PI/2);const s=r=>{const a=new et;return a.position.set(r*.13,.36,0),this.body.add(a),v(a,_(x.cap(.035,.1,8),t),0,-.07,0),v(a,_(x.sphere(.045,12,10),t),0,-.15,.01),a};this.armL=s(-1),this.armR=s(1),v(this.body,_(x.torus(.1,.035,8,24),e),0,.43,0,Math.PI/2),this.body.add(this.head),this.head.position.set(0,.56,0),v(this.head,_(x.sphere(.17,24,18),t),0,0,0,0,0,0,[1.35,.85,1]);for(const r of[-1,1])v(this.head,_(x.torus(.035,.012,8,20),t),r*.12,0,.14),v(this.head,pu(.03),r*.12,0,.14);v(this.head,_(x.cone(.05,.11,16),e),-.17,.12,0,0,0,.5),v(this.head,_(x.sphere(.05,14,10),n),.17,.11,0,0,0,0,[1,.8,1]),v(this.head,_(x.torus(.2,.012,6,24,Math.PI),n),0,.02,0,0,0,0)}}class gu{constructor(t,e=1){this.scale=e,this.root=new et,this.body=new et,this.head=new et,this.eyes=[],this.arms=[],this.feet=[],this.look=t;const n=T(t.fur);T(t.fur2??16775923);const s=T(t.outfit),r=t.kind;this.root.add(this.body),this.body.scale.setScalar(e),pi(this.root,0,.026,0,.68,.57);for(const f of[-1,1])this.feet.push(v(this.body,_(x.sphere(.05,12,10),r==="penguin"?T(15901242):n),f*.07,.03,.03,0,0,0,[1,.7,1.3]));r==="penguin"?(v(this.body,_(x.sphere(.15,20,16),n),0,.2,0,0,0,0,[1,1.1,.95]),v(this.body,_(x.sphere(.12,18,14),T(16775923)),0,.19,.05,0,0,0,[.9,1,.8])):(v(this.body,_(x.sphere(.14,20,16),s),0,.18,0,0,0,0,[1,1.05,.92]),v(this.body,_(x.sphere(.06,12,10),n),0,.33,0,0,0,0,[1.2,.5,1.2]));for(const f of[-1,1])this.arms.push(v(this.body,_(x.cap(.035,.06,8),r==="penguin"?n:s),f*.145,.2,.02,0,0,f*.5));if(r==="fox"||r==="cat"||r==="shiba"||r==="tanuki"){const f=v(this.body,_(x.sphere(.06,12,10),n),0,.12,-.14,.6,0,0,[.8,.8,1.6]);r==="fox"&&v(f,_(x.sphere(.03,10,8),T(16775923)),0,0,-.08)}this.body.add(this.head),this.head.position.set(0,.49,0),this.head.scale.setScalar(1.12);const a=r==="pixo"?.2:.185;if(v(this.head,_(r==="pixo"?ov(a):x.sphere(a,28,20),n),0,0,0,0,0,0,[1.1,.95,1]),(r==="shiba"||r==="fox"||r==="hamster"||r==="cat")&&v(this.head,_(x.sphere(.1,16,12),T(r==="cat"?16774888:16774114)),0,-.06,.12,0,0,0,[1.25,.75,.7]),r==="tanuki")for(const f of[-1,1])v(this.head,_(x.sphere(.06,14,10),T(4864819)),f*.075,0,.14,0,0,f*.6,[1.1,.8,.5]);r==="penguin"&&v(this.head,_(x.sphere(.15,18,14),T(16775923)),0,-.02,.07,0,0,0,[1,.8,.8]),r==="bear"&&v(this.head,_(x.sphere(.07,14,10),T(15257520)),0,-.06,.15,0,0,0,[1.2,.8,.6]);const o=(f,d=.09,m=16173520,M)=>{const g=v(this.head,_(x.cone(.06,d,4),n),f*.11,.17,-.01,0,Math.PI/4,-f*.35);v(g,_(x.cone(.035,d*.6,4),T(m)),0,-.01,.022),M&&v(g,_(x.cone(.03,d*.3,4),T(M)),0,d*.36,0)},l=(f,d=.05,m=t.fur)=>v(this.head,_(x.sphere(d,14,10),T(m)),f*.13,.15,-.02,0,0,0,[1,1,.6]);for(const f of[-1,1]){if((r==="shiba"||r==="cat")&&o(f),r==="fox"&&o(f,.13,16774114,3811874),(r==="bear"||r==="hamster")&&l(f,r==="hamster"?.04:.055),r==="tanuki"&&l(f,.045,4864819),r==="bunny"){const d=v(this.head,_(x.cap(.04,.16,10),n),f*.07,.27,-.02,0,0,-f*.15,[1,1,.6]);v(d,_(x.cap(.022,.12,8),T(16173520)),0,0,.02,0,0,0,[1,1,.5])}if(r==="frog"&&v(this.head,_(x.sphere(.06,14,10),n),f*.09,.14,.04),r==="elephant"){const d=v(this.head,_(x.sphere(.13,18,14),n),f*.2,.02,-.03,0,f*.35,0,[.35,1,.9]);v(d,_(x.sphere(.1,14,10),T(15976147)),f*-.3,0,.02,0,0,0,[.3,.85,.8])}}const c=r==="frog"?.15:.01,h=r==="frog"?.095:.17,u=r==="frog"?.09:.075;for(const f of[-1,1])this.eyes.push(v(this.head,pu(r==="pixo"?.036:.03),f*u,c,h)),r!=="penguin"&&v(this.head,_(x.sphere(.03,12,8),Ln(16163765,{transparent:!0,opacity:.6}),{cast:!1}),f*.12,-.048,.151,0,0,0,[1,.55,.3]);if(r==="elephant"){const f=new Oi([oi(0,-.02,.15),oi(0,-.08,.22),oi(0,-.14,.24),oi(0,-.17,.28)]);v(this.head,_(new gi(f,16,.035,10),n),0,0,0),v(this.head,_(x.sphere(.036,10,8),n),0,-.17,.28)}r==="penguin"?v(this.head,_(x.cone(.03,.06,10),T(15901242)),0,-.04,.18,Math.PI/2):r!=="frog"&&r!=="pixo"&&r!=="elephant"&&v(this.head,_(x.sphere(.016,10,8),T(3811874)),0,-.035,.195,0,0,0,[1.3,.9,.8]),v(this.head,_(x.torus(.018,.005,6,12,Math.PI),T(3811874)),0,-.065,r==="frog"?.177:.193,0,0,Math.PI);for(const f of t.acc??[]){if(f==="tie"&&(v(this.body,_(x.cone(.025,.1,4),T(14169386)),0,.22,.125,Math.PI,0,0),v(this.body,_(x.cone(.05,.06,3),T(16775923)),0,.29,.105,.3,0,Math.PI)),f==="glasses")for(const d of[-1,1])v(this.head,_(x.torus(.035,.006,6,20),T(3811874)),d*.075,.01,.18);if(f==="sailor"&&(v(this.body,_(x.rbox(.22,.04,.12,.02),T(5073562)),0,.3,.03),v(this.body,_(x.cone(.03,.06,3),T(14169386)),0,.27,.13,Math.PI)),f==="beret"&&v(this.head,_(x.sphere(.13,18,10),T(5073562)),.03,.15,0,0,0,-.25,[1,.3,1]),f==="shawl"&&v(this.body,_(x.torus(.12,.045,8,24),T(14272752)),0,.3,0,Math.PI/2+.2),f==="scarf"&&v(this.body,_(x.torus(.09,.03,8,24),T(t.outfit)),0,.33,0,Math.PI/2),f==="kurta"&&(v(this.body,_(x.cyl(.13,.16,.12,20),s),0,.07,0),v(this.body,_(x.cyl(.07,.07,.03,16),T(16775923)),0,.31,0),v(this.body,_(x.rbox(.02,.12,.02,.008),T(16775923)),0,.24,.13)),f==="dupatta"&&v(this.body,_(x.torus(.15,.025,8,28),T(t.outfit2??15979370)),0,.22,0,Math.PI/2-.1,.55,0,[1,.8,1]),f==="topi"&&v(this.head,_(x.rbox(.2,.07,.13,.03),T(16775923)),0,.17,0,0,0,.1),f==="turban"){const d=T(t.outfit2??15902298);v(this.head,_(x.torus(.15,.055,10,28),d),0,.12,0,Math.PI/2+.15),v(this.head,_(x.sphere(.15,18,12),d),0,.15,-.01,0,0,0,[1.05,.6,1.05]),v(this.head,_(x.sphere(.022,10,8),T(15226478)),0,.16,.16)}f==="bindi"&&v(this.head,_(x.sphere(.012,8,6),T(14169386)),0,.075,.18),f==="beanie"&&(v(this.head,_(x.sphere(.2,20,12),T(15764028)),0,.07,-.01,0,0,0,[1.08,.75,1.02]),v(this.head,_(x.torus(.19,.03,8,28),T(15764028)),0,.08,0,Math.PI/2),v(this.head,_(x.cyl(.035,.035,.01,16),T(16508833)),.06,.12,.17,1.2))}}}function ov(i){const t=new Pl(i,4),e=t.attributes.position,n=new D;for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s);const r=1+.06*Math.sin(n.x*70)*Math.sin(n.y*60)*Math.sin(n.z*65);n.multiplyScalar(r),e.setXYZ(s,n.x,n.y,n.z)}return t.computeVertexNormals(),t}function lv(){const i=new gu({kind:"cat",fur:15980968,outfit:15980968},.95);i.body.rotation.x=0;for(const t of i.feet)t.visible=!1;for(const t of i.arms)t.visible=!1;return i.head.position.y=.36,i.head.position.z=.06,i}const Xr=(i,t,e)=>new D(i,t,e);class cv{constructor(t="japan"){this.theme=t,this.scene=new W1,this.grid=new fh(-4,-3,4,3,.2),this.custGrid=new fh(-4,-3,4,3,.2),this.tables=[],this.slots=[],this.dishBin=Xr(-.75,.92,-2.15),this.hits=[],this.panda=new sv,this.dot=new dh,this.aura=new ph,this.vibe=new av,this.neko=lv(),this.lamps=[],this.glowMats=[],this.decor={},this.train=new et,this.trainT=-30,this.weather="none",this.entry=new et,this.wetStreet=new et,this.puddles=[[-3.3,4.36,.87],[-1.25,5.4,1.16],[1.88,4.46,.69],[4.95,5.04,.93],[5.29,.77,.48],[6.04,2.57,.44]],this.door={out:Xr(6.5,0,4.6),gate:Xr(4.6,0,.8),inside:Xr(3.5,0,.8)},this.autos=[],this.kites=[],this.diyaMats=[],this.build()}get IN(){return this.theme==="india"}build(){const t=this.scene;this.skyMat=new wn({side:qe,depthWrite:!1,uniforms:{top:{value:new qt(10473717)},bot:{value:new qt(16638954)}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 top; uniform vec3 bot; varying vec3 vP; void main(){ float t = smoothstep(-0.05,0.6,vP.y); gl_FragColor = vec4(mix(bot, top, t),1.); }"});const e=new Vt(new gs(90,32,16),this.skyMat);t.add(e),t.fog=new bl(16638954,40,85),this.hemi=new Tg(16775423,16170660,1.25),t.add(this.hemi),this.sun=new $o(16773596,2.1),this.sun.position.set(8,16,9),this.sun.castShadow=!0;const n=this.sun.shadow.camera;n.left=-11,n.right=13,n.top=10,n.bottom=-10,n.near=1,n.far=50,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.012,this.sun.shadow.radius=4,t.add(this.sun),t.add(this.sun.target);const s=new $o(16770504,.94);s.position.set(3,4,-5),t.add(s),this.island(),this.cafe(),this.exterior(),this.staff(),this.fx(),Bg(t,this.IN,this.entry),Hg(t,this.IN),this.rebuildGrid()}island(){const t=this.scene;v(t,_(x.rbox(24,.5,18,.25,4),T(this.IN?15324836:Dt.grass),{cast:!1}),2,-.25,-1.5),v(t,_(x.rbox(23.6,1.4,17.6,.4,4),T(14928294),{cast:!1}),2,-1,-1.5),v(t,_(x.rbox(24,.04,2.2,.02),T(12170941),{cast:!1}),2,.01,4.9),v(t,_(x.rbox(24,.06,1,.03),T(Dt.path),{cast:!1}),2,.03,3.45);for(let e=0;e<6;e++)v(t,_(x.rbox(.35,.045,1.8,.02),T(16775923),{cast:!1}),7.2+e*.55,.02,4.9);for(let e=-9;e<14;e+=2)v(t,_(x.rbox(.9,.045,.08,.02),T(16508833),{cast:!1}),e,.02,4.9);v(t,_(x.rbox(2.4,.05,1.2,.04),T(Dt.path),{cast:!1}),5.3,.025,.8),v(t,_(x.rbox(1.2,.05,3,.04),T(Dt.path),{cast:!1}),6,.025,2.4),this.floor=v(t,_(x.rbox(8.2,.12,6.2,.04),this.IN?Lg():ma(!0),{cast:!1}),0,0,0),this.floor.userData.kind="floor",this.hits.push(this.floor)}cafe(){const t=this.scene,e=this.IN,n=T(e?16171438:16445924),s=T(e?16643047:Dt.wood2),r=T(e?15179914:Dt.wood),a=new et;t.add(a),v(a,_(x.rbox(8.2,.9,.16,.03),n),0,.5,-3.02),v(a,_(x.rbox(8.2,.6,.16,.03),n),0,2.4,-3.02);for(const[d,m]of[[-3.55,1.1],[-.125,1.37],[3.42,1.36]])v(a,_(x.rbox(m,1.1,.16,.02),n),d,1.5,-3.02);for(const d of[-1.9,1.65])v(a,_(x.rbox(2.2,.08,.22,.02),s),d,.95,-3),v(a,_(x.rbox(2.2,.08,.22,.02),s),d,2.06,-3),v(a,_(x.rbox(.06,1.1,.2,.01),s),d,1.5,-3),v(a,new Vt(new Pe(2.2,1.1),Ln(13625846,{transparent:!0,opacity:.25})),d,1.5,-3.04);if(v(a,_(x.rbox(8.4,.12,.3,.04),s),0,2.72,-3),e){for(const d of[1.65])v(a,_(x.torus(1.08,.05,8,40,Math.PI),s),d,2.06,-2.93,0,0,0,[1,.45,1]);v(t,_(x.torus(1.18,.05,8,40,Math.PI),s),-3.93,2.06,.3,0,Math.PI/2,0,[1,.45,1]);for(let d=0;d<17;d++)v(a,_(x.sphere(.12,10,6),s),-4+d*.5,2.8,-3,0,0,0,[1,.8,.4])}const o=Ae(1024,256,d=>{d.fillStyle=e?"#147f7a":"#b95154",d.fillRect(0,0,1024,256),d.strokeStyle="#ffdd98",d.lineWidth=6,d.beginPath(),d.roundRect(14,14,996,228,34),d.stroke(),d.fillStyle="#fff5d8",d.textAlign="center",d.textBaseline="middle",d.font='bold 116px "Arial Rounded MT Bold",sans-serif',d.fillText(e?"Nobi Chai Café":"Nobi Café",512,96,788),d.font='bold 54px "Hiragino Maru Gothic ProN","Kohinoor Devanagari",sans-serif',d.fillText(e?"नोबी चाय कैफ़े":"ノビカフェ",512,191);for(const m of[92,932]){d.fillStyle="#fff9dc";for(let M=0;M<5;M++){const g=M*Math.PI*2/5;d.beginPath(),d.arc(m+31*Math.sin(g),128+31*Math.cos(g),23,0,7),d.fill()}d.fillStyle="#ffc446",d.beginPath(),d.arc(m,128,16,0,7),d.fill()}}),l=v(t,_(x.rbox(3.46,.9,.185,.088,4),T(Dt.woodDark)),-.2,3.165,-3,-.22);for(const d of[-1,1])v(l,new Vt(new Pe(3.28,.76),new Ce({map:o})),0,0,d*.094,0,d>0?0:Math.PI);v(t,_(x.rbox(.16,.9,6.2,.03),n),-4.02,.5,0),v(t,_(x.rbox(.16,.6,6.2,.03),n),-4.02,2.4,0),v(t,_(x.rbox(.16,1.1,2.2,.02),n),-4.02,1.5,-2),v(t,_(x.rbox(.16,1.1,1.6,.02),n),-4.02,1.5,2.3),v(t,_(x.rbox(.22,.08,2.4,.02),s),-4,.95,.3),v(t,_(x.rbox(.22,.08,2.4,.02),s),-4,2.06,.3),v(t,new Vt(new Pe(2.4,1.1),Ln(13625846,{transparent:!0,opacity:.25})),-4.04,1.5,.3,0,Math.PI/2),v(t,_(x.rbox(.3,.12,6.4,.04),s),-4,2.72,0),v(t,_(x.rbox(8.2,.32,.14,.05),r),0,.2,3.05),v(t,_(x.rbox(.14,.32,3.2,.05),r),4.05,.2,-1.4),v(t,_(x.rbox(.14,.32,1.6,.05),r),4.05,.2,2.25),t.add(this.entry);for(const d of[.15,1.45])v(this.entry,_(x.rbox(.14,2.1,.14,.04),s),4.05,1.05,d);if(v(this.entry,_(x.rbox(.2,.14,1.6,.04),s),4.05,2.12,.8),e){for(let M=0;M<16;M++){const g=M/15,p=.22+g*1.16,b=2.02-Math.sin(g*Math.PI)*.12;if(v(this.entry,_(x.sphere(.045,10,8),T(M%2?15975242:15763996)),4.14,b,p),M%3===1){v(this.entry,_(x.cyl(.004,.004,.22,4),T(4867395)),4.14,b-.13,p);for(let S=0;S<3;S++)v(this.entry,_(x.sphere(.035,8,6),T(S%2?15975242:15763996)),4.14,b-.06-S*.07,p)}else M%3===2&&v(this.entry,_(x.cone(.03,.12,4),T(6269008)),4.14,b-.1,p,Math.PI,0,0,[1,1,.4])}const d=Ae(256,256,M=>{const g=["#e8566e","#f08a1c","#f3c34a","#5fb3a0","#8a7fd9"];for(let p=5;p>0;p--){M.fillStyle=g[p%5],M.beginPath();for(let b=0;b<=64;b++){const S=b/64*Math.PI*2,y=p*22+Math.sin(S*8)*8;M.lineTo(128+Math.cos(S)*y,128+Math.sin(S)*y)}M.fill()}M.fillStyle="#fffaf3",M.beginPath(),M.arc(128,128,12,0,7),M.fill()}),m=new Vt(new jn(.55,40),new me({map:d,color:16777215,transparent:!0}));m.rotation.x=-Math.PI/2,m.position.set(4.9,.055,.8),m.receiveShadow=!0,t.add(m);for(let M=0;M<12;M++){const g=-3.7+M*.68;v(t,_(x.cyl(.05,.03,.035,10),T(13137738)),g,.385,3.05);const p=T(16765802,{emissive:16753978,ei:.2,key:"diya"+M});this.diyaMats.push(p),v(t,_(x.sphere(.018,8,6),p,{cast:!1}),g,.42,3.05,0,0,0,[1,1.6,1])}}const c=Ae(256,128,d=>{d.fillStyle="#e88aa0",d.fillRect(0,0,256,128),d.fillStyle="#fffaf3",d.font='bold 54px "Hiragino Maru Gothic ProN",sans-serif',d.textAlign="center",d.fillText("ノビ",64,80),d.fillText("カフェ",190,80),d.fillStyle="#d8352a",d.beginPath(),d.arc(128,22,10,0,7),d.fill()});for(let d=0;d<(e?0:2);d++){const m=new Vt(new Pe(.62,.55),new me({map:c,color:16777215,side:hn}));m.position.set(4.12,1.75,.48+d*.64),m.rotation.y=Math.PI/2,m.material.map=c.clone(),m.material.map.offset.x=(1-d)*.5,m.material.map.repeat.x=.5,m.material.map.needsUpdate=!0,this.entry.add(m)}v(this.entry,_(x.sphere(.06,12,8),T(16041008)),4.05,1.98,1.32);const h=[-3.04,-2.48,-1.92,-1.36];this.mona=Zg(t,e,h);for(const d of h){this.slots.push({x:d,z:-1.98,item:null});const m=new Vt(new Pn(.55,.6,.7),new Ce({visible:!1}));m.position.set(d,1.05,-2),m.userData.kind="slot",m.userData.slot=this.slots.length-1,t.add(m),this.hits.push(m)}{const d=new Vt(new Pn(.5,.6,.7),new Ce({visible:!1}));d.position.set(-.75,1.05,-2.1),d.userData.kind="bin",t.add(d),this.hits.push(d)}[[.5,-.7],[2.55,-.7],[.5,1.6],[2.55,1.6]].forEach(([d,m],M)=>this.tables.push(this.makeTable(M,d,m))),this.tables.push(this.makeWindowSeat(4));const f=e?Ae(256,384,d=>{d.fillStyle="#3c4a44",d.fillRect(0,0,256,384),d.strokeStyle="#d9a845",d.lineWidth=18,d.strokeRect(0,0,256,384),d.fillStyle="#fffaf3",d.font="bold 34px sans-serif",d.textAlign="center",d.fillText("MENU",128,60),d.font='26px "Kohinoor Devanagari","Noto Sans Devanagari",sans-serif',["मसाला चाय","आम लस्सी","समोसा","जलेबी","कुल्फ़ी"].forEach((m,M)=>d.fillText(m,128,120+M*48)),d.fillStyle="#f08a1c",d.beginPath(),d.arc(200,340,16,0,7),d.fill()}):Ae(256,384,d=>{d.fillStyle="#3c4a44",d.fillRect(0,0,256,384),d.strokeStyle="#c99a6b",d.lineWidth=18,d.strokeRect(0,0,256,384),d.fillStyle="#fffaf3",d.font='bold 34px "Hiragino Maru Gothic ProN",sans-serif',d.textAlign="center",d.fillText("MENU",128,60),d.font='24px "Hiragino Maru Gothic ProN",sans-serif',["抹茶ラテ","いちごミルク","ショートケーキ","プリン","たい焼き"].forEach((m,M)=>d.fillText(m,128,120+M*48)),d.fillStyle="#f6c9d0",d.beginPath(),d.arc(200,340,16,0,7),d.fill()});v(t,_(x.rbox(.05,1.1,.75,.02),new me({map:f,color:16777215})),-3.9,1.75,-1.95,0,0,0,[1,1,1]),this.cafeDecor()}makeTable(t,e,n){const s=this.scene,r=new et;r.position.set(e,0,n),s.add(r);const a=this.IN;v(r,_(x.cyl(.393,.396,.05,40),T(a?15253610:16775923)),0,.68,0),v(r,_(x.cyl(.404,.39,.046,40),T(a?13212218:Dt.wood)),0,.638,0),v(r,_(x.cyl(.04,.05,.64,10),T(Dt.wood2)),0,.33,0),v(r,_(x.cyl(.2,.22,.04,20),T(Dt.wood2)),0,.02,0),Gg(r,a),v(r,_(x.torus(.386,.008,6,40),T(15382896)),0,.705,0,Math.PI/2);const o=[];for(const c of[-1,1]){const h=v(r,new et,c*.62,0,0);if(a){v(h,_(x.lathe([[.001,0],[.19,0],[.12,.22],[.19,.42],[.001,.42]],20),T(14267002)),0,0,0);for(const f of[.08,.34])v(h,_(x.torus((f<.2,.165),.012,6,24),T(11567167)),0,f,0,Math.PI/2)}else{v(h,_(x.rbox(.42,.08,.42,.06),T(Dt.wood)),0,.4,0);for(const f of[-.163,.163])v(h,_(x.cyl(.025,.031,.43,10),T(Dt.wood2)),c*.19,.621,f,0,0,-c*.1);v(h,_(x.rbox(.083,.236,.482,.042),T(Dt.wood)),c*.214,.777,0,0,0,-c*.12),v(h,_(x.rbox(.099,.152,.388,.042),T(t%2?8633249:16026505)),c*.213,.777,0,0,0,-c*.12);for(const f of[-.174,.174])v(h,_(x.sphere(.021,10,8),T(15841634)),c*.259,.777,f);for(const f of[-.15,.15])for(const d of[-.15,.15])v(h,_(x.cyl(.025,.025,.38,8),T(Dt.wood2)),f,.19,d)}const u=v(h,_(x.rbox(.36,.06,.36,.05),T(a?15231626:Dt.sakura)),0,.46,0);u.visible=!1,u.userData.cushion=!0,o.push({x:e+c*.62,z:n,face:c>0?-Math.PI/2:Math.PI/2,taken:null})}const l=new Vt(new hi(1,1,1.4,12),new Ce({visible:!1}));return l.position.set(0,.7,0),r.add(l),l.userData.kind="table",l.userData.table=t,this.hits.push(l),{id:t,x:e,z:n,seats:o,group:r,dirty:null,enabled:!0,hit:l}}makeWindowSeat(t){const e=this.scene,n=new et,s=-3.35,r=.3;if(n.position.set(s,0,r),e.add(n),v(n,_(x.rbox(.5,.42,1.9,.08),T(Dt.wood)),-.15,.21,0),v(n,_(x.rbox(.46,.1,1.84,.05),T(this.IN?15231626:Dt.mint)),-.15,.47,0),this.IN)for(const l of[-.85,.85])v(n,_(x.cap(.08,.3,10),T(15975242)),-.25,.6,l*.98,Math.PI/2,0,0,[1,1,1]);v(n,_(x.rbox(.55,.05,.7,.05),T(16775923)),.55,.62,0),v(n,_(x.cyl(.04,.05,.6,10),T(Dt.wood2)),.55,.3,0);const a=[{x:s-.12,z:r-.6,face:Math.PI/2,taken:null},{x:s-.12,z:r+.6,face:Math.PI/2,taken:null}],o=new Vt(new Pn(1.4,1.4,2),new Ce({visible:!1}));return o.position.set(.1,.7,0),n.add(o),o.userData.kind="table",o.userData.table=t,this.hits.push(o),{id:t,x:s+.55,z:r,seats:a,group:n,dirty:null,enabled:!1,window:!0,hit:o}}cafeDecor(){const t=this.scene,e=this.decor,n=this.IN,s=p=>{const b=new et;return t.add(b),e[p]=b,b.visible=!1,b},r=s("plants");for(const[p,b]of[[3.6,-2.6],[-3.6,2.65],[1.5,2.7]]){v(r,_(x.cyl(.18,.14,.3,16),T(n?13137738:16775923)),p,.2,b);for(let S=0;S<7;S++){const y=S*.9;v(r,_(x.sphere(.12,10,8),T(S%2?9225338:8040554)),p+Math.cos(y)*.12,.5+S%3*.1,b+Math.sin(y)*.12,0,y,0,[1,.6,1.4])}}const a=s("garland");for(let p=0;p<26;p++){const b=p/25;v(a,_(x.sphere(.06,10,6),T(n?p%2?15975242:15763996:p%3?Dt.sakura:16777215)),-3.9+b*7.8,2.55-Math.sin(b*Math.PI*4)**2*.12,-2.9,0,0,0,[1,1,.5])}for(let p=0;p<18;p++){const b=p/17;v(a,_(x.sphere(.06,10,6),T(n?p%2?15975242:15763996:p%3?Dt.sakura:16777215)),-3.9,2.55-Math.sin(b*Math.PI*3)**2*.12,-2.9+b*5.8,0,0,0,[.5,1,1])}const o=s("lanterns");for(const[p,b]of[[.5,-.7],[2.55,-.7],[.5,1.6],[2.55,1.6]]){v(o,_(x.cyl(.004,.004,.35,4),T(4867395)),p,2.62,b);const S=T(n?16763274:16769968,{emissive:n?16747066:16757611,ei:.2,key:"lantern"+p+b});this.glowMats.push(S),n?(v(o,_(x.cyl(.11,.08,.26,8),S),p,2.22,b),v(o,_(x.cone(.12,.14,8),T(14264389)),p,2.42,b),v(o,_(x.cyl(.09,.06,.04,8),T(14264389)),p,2.07,b),v(o,_(x.sphere(.025,8,6),T(14264389)),p,2.02,b)):(v(o,_(x.sphere(.17,16,12),S),p,2.25,b,0,0,0,[1,1.25,1]),v(o,_(x.cyl(.07,.07,.04,12),T(Dt.red)),p,2.47,b),v(o,_(x.cyl(.07,.07,.04,12),T(Dt.red)),p,2.03,b))}const l=s("rug");if(n){const p=Ae(256,256,b=>{const S=["#5fb3a0","#f3c34a","#e86a8a","#f6e7d2","#8a7fd9","#f08a1c"];for(let y=0;y<16;y++)b.fillStyle=S[y%S.length],b.fillRect(0,y*16,256,16);b.fillStyle="rgba(255,255,255,.5)";for(let y=0;y<16;y++)for(let L=0;L<8;L++)b.beginPath(),b.moveTo(L*32+16,y*16+3),b.lineTo(L*32+22,y*16+8),b.lineTo(L*32+16,y*16+13),b.lineTo(L*32+10,y*16+8),b.fill()});v(l,_(x.rbox(4,.02,3.2,.1,2),new me({map:p,color:16777215}),{cast:!1}),1.5,.068,.45)}else v(l,_(x.rbox(4.2,.02,3.4,.6,4),T(15914720),{cast:!1}),1.5,.065,.45),v(l,_(x.rbox(3.8,.022,3,.5,4),T(16312044),{cast:!1}),1.5,.068,.45);const c=s("plushies");v(c,_(x.rbox(.3,.05,1.3,.02),T(Dt.wood)),-3.82,1.25,2);const h=mu();h.scale.setScalar(2.2),h.position.set(-3.8,1.35,1.5),h.rotation.y=Math.PI/2,c.add(h);const u=new dh;u.root.scale.setScalar(.6),u.root.position.set(-3.8,1.28,2),u.root.rotation.y=Math.PI/2,c.add(u.root);const f=new ph;f.root.scale.setScalar(.45),f.root.position.set(-3.8,1.28,2.45),f.root.rotation.y=Math.PI/2,c.add(f.root);const d=s("record");v(d,_(x.rbox(.6,.55,.45,.05),T(Dt.wood)),3.55,.28,-2.65),v(d,_(x.rbox(.5,.1,.4,.03),T(16173520)),3.55,.6,-2.65);const m=v(d,_(x.cyl(.16,.16,.015,24),T(2762278)),3.5,.66,-2.65);m.userData.spin=!0,v(d,_(x.cyl(.05,.05,.018,12),T(Dt.red)),3.5,.66,-2.65);const M=s("fairy");for(let p=0;p<40;p++){const b=p/39,S=T(16774338,{emissive:16769162,ei:.6,key:"fairy"+p%3});p<3&&this.glowMats.push(S),v(M,_(x.sphere(.03,8,6),S),-3.9+b*7.8,2.15-Math.sin(b*Math.PI*7)**2*.1,-2.88)}v(t,_(x.cyl(.24,.26,.22,20),T(Dt.butter)),-3.5,.11,-1),this.neko.root.position.set(-3.5,.22,-1),this.neko.root.rotation.y=.8,t.add(this.neko.root);const g=new Vt(new gs(.45,8,6),new Ce({visible:!1}));g.position.set(-3.5,.4,-1),g.userData.kind="neko",t.add(g),this.hits.push(g)}exterior(){const t=this.scene;if(this.IN){this.exteriorIndia();return}const e=(l,c,h=1)=>{const u=new et;return u.position.set(l,0,c),u.scale.setScalar(h),t.add(u),v(u,_(x.cyl(.14,.22,2,10),T(9069640)),0,1,0,0,0,.05),v(u,_(x.cyl(.07,.1,1,8),T(9069640)),.35,1.9,.1,0,0,-.7),[[0,2.6,0,1],[.8,2.3,.3,.75],[-.7,2.35,-.2,.8],[.2,3.1,-.3,.7],[-.3,2.2,.6,.65],[.5,2.8,-.6,.6]].forEach(([d,m,M,g],p)=>v(u,_(x.sphere(g,18,14),T(p%2?Dt.sakura:16374753)),d,m,M)),u};e(7.6,-1.2,1.1),e(-6.8,3.2,.8),e(11,1.5,.9);const n=new et;n.position.set(5,0,-2.3),t.add(n),v(n,_(x.rbox(.9,1.8,.7,.06),T(16173520)),0,.9,0);const s=T(15398911,{emissive:12577023,ei:.5,key:"vending"});this.glowMats.push(s),v(n,_(x.rbox(.7,.8,.04,.02),s),0,1.25,.34);for(let l=0;l<2;l++)for(let c=0;c<4;c++)v(n,_(x.cyl(.04,.04,.16,10),T([Dt.sky,Dt.mint,Dt.butter,Dt.red][(c+l)%4])),-.24+c*.16,1.05+l*.35,.33);v(n,_(x.rbox(.5,.14,.06,.02),T(4867395)),0,.35,.34),n.rotation.y=-.3;for(const l of[-7,9.5]){v(t,_(x.cyl(.05,.06,2.6,8),T(4867395)),l,1.3,6.1);const c=T(16774358,{emissive:16763274,ei:.1,key:"lamp"+l});this.glowMats.push(c),v(t,_(x.sphere(.2,14,10),c),l,2.7,6.1)}v(t,_(x.rbox(1.4,.1,.45,.04),T(Dt.sky)),9.5,.45,3.4),v(t,_(x.rbox(1.4,.4,.08,.04),T(Dt.sky)),9.5,.75,3.2),v(t,_(x.cyl(.04,.04,2.2,8),T(4867395)),10.4,1.1,3.6),v(t,_(x.cyl(.3,.3,.06,20),T(Dt.butter)),10.4,2.2,3.6,Math.PI/2);for(let l=0;l<9;l++)v(t,_(x.sphere(.35,12,10),T(10474122)),-9+l*1.4,.25,-4.6+l%2*.1,0,0,0,[1.2,.8,1]);for(let l=0;l<14;l++)v(t,_(x.sphere(.07,8,6),T([Dt.sakura,16777215,Dt.butter,14272752][l%4])),-9+l*1,.5,-4.35);for(let l=0;l<5;l++)v(t,_(x.sphere(.22,12,10),T([12175602,14272752,12573170][l%3])),4.5+l%2*.3,.25,-.4+l*.12-.6);v(t,_(x.rbox(24,.08,1.6,.04),T(13616829),{cast:!1}),2,.04,-6.4);for(const l of[-6.75,-6.05])v(t,_(x.rbox(24,.06,.06,.02),T(9211028)),2,.12,l);for(let l=-10;l<14;l+=.6)v(t,_(x.rbox(.14,.04,1.1,.01),T(10255194),{cast:!1}),l,.09,-6.4);v(t,_(x.rbox(5,.4,1.4,.05),T(15656668)),8,.2,-4.9);const r=Ae(512,160,l=>{l.fillStyle="#fffaf3",l.fillRect(0,0,512,160),l.fillStyle="#5fa8d8",l.fillRect(0,118,512,42),l.fillStyle="#3a3433",l.textAlign="center",l.font='bold 64px "Hiragino Maru Gothic ProN",sans-serif',l.fillText("星空町",256,72),l.fillStyle="#fff",l.font="bold 30px sans-serif",l.fillText("HOSHIZORA",256,150)});v(t,_(x.rbox(1.6,.5,.06,.03),new me({map:r,color:16777215})),8,1.4,-4.4);for(const l of[7.3,8.7])v(t,_(x.cyl(.04,.04,1.2,8),T(4867395)),l,.9,-4.42);t.add(this.train),this.train.position.set(-30,0,-6.4);for(let l=0;l<2;l++){const c=new et;c.position.x=l*3.1,this.train.add(c),v(c,_(x.rbox(3,1.2,1.25,.3,4),T(l?16775923:12575696)),0,.9,0),v(c,_(x.rbox(3.02,.2,1.27,.08),T(6269144)),0,.55,0);for(let h=0;h<4;h++)v(c,_(x.rbox(.45,.35,1.28,.06),T(13625846,{emissive:16777215,ei:.1})),-1.05+h*.7,1.15,0);for(const h of[-1,1])for(const u of[-.5,.5])v(c,_(x.cyl(.14,.14,.1,12),T(4867395)),h,.22,u,Math.PI/2)}v(t,_(x.cyl(1.6,2.2,.8,24),T(Dt.grass)),-8,.4,-6.5);const a=new et;a.position.set(-8,.8,-6.3),t.add(a);const o=T(14701887);for(const l of[-.6,.6])v(a,_(x.cyl(.07,.08,1.4,10),o),l,.7,0);v(a,_(x.rbox(1.7,.12,.16,.04),o),0,1.45,0),v(a,_(x.rbox(1.4,.08,.12,.03),o),0,1.2,0),v(a,_(x.rbox(1.9,.08,.2,.03),T(3814451)),0,1.55,0);for(let l=0;l<4;l++)v(t,_(x.rbox(1,.1,.35,.02),T(14209738)),-8,.05+l*.2,-4.6-l*.3);this.seaMat=T(Dt.sea,{key:"sea"}),v(t,_(new Pe(220,120),this.seaMat,{cast:!1}),2,-1.2,-70,-Math.PI/2);for(let l=0;l<4;l++)v(t,_(x.sphere(1.5+l*.3,14,10),T(16775923),{cast:!1}),-14+l*9,14+l%2*2,-48,0,0,0,[2.2,.8,1])}exteriorIndia(){const t=this.scene,e=(m,M,g=1,p=!1)=>{const b=new et;if(b.position.set(m,0,M),b.scale.setScalar(g),t.add(b),v(b,_(x.cyl(p?.3:.15,p?.4:.22,2,10),T(9069640)),0,1,0),[[0,2.5,0,1],[.9,2.3,.2,.8],[-.9,2.3,-.2,.85],[.2,3,-.3,.75],[-.3,2.2,.7,.7],[.6,2.7,-.7,.65]].forEach(([y,L,R,P],U)=>v(b,_(x.sphere(P,18,14),T(U%2?8042602:10275962)),y*(p?1.3:1),L,R*(p?1.3:1))),p)for(let y=0;y<7;y++)v(b,_(x.cyl(.02,.02,1.7,5),T(9069640)),Math.cos(y)*1.1,1,Math.sin(y)*.9)};e(7.6,-1.2,1),e(-6.8,3.2,.85,!0),e(11,1.5,.9);for(let m=0;m<22;m++)v(t,_(x.sphere(.16+m%3*.04,10,8),T([15222154,15887016,14235002][m%3])),4.2+m%2*.15,.6+m%5*.4,-2.9+m/22*2.6);for(let m=0;m<14;m++)v(t,_(x.sphere(.18,10,8),T([15222154,15887016,8042602][m%3])),2.2+m*.13,2.85+Math.sin(m)*.08,-3.1);const n=new et;n.position.set(5.3,0,-2.2),n.rotation.y=-.4,t.add(n),v(n,_(x.rbox(1.3,.12,.7,.03),T(Dt.wood)),0,.75,0),v(n,_(x.rbox(1.25,.4,.66,.04),T(6271904)),0,.52,0);for(const m of[-.45,.45])v(n,_(x.torus(.25,.04,8,20),T(4867395)),m,.25,.36);v(n,_(x.cyl(.025,.025,1.4,6),T(4867395)),0,1.45,0);const s=Ae(256,64,m=>{for(let M=0;M<8;M++)m.fillStyle=M%2?"#f08a1c":"#fffaf3",m.fillRect(M*32,0,32,64)});v(n,_(x.cone(.85,.35,16),new me({map:s,color:16777215})),0,2.2,0),v(n,_(x.lathe([[.001,0],[.12,0],[.13,.12],[.07,.2],[.001,.22]],16),T(14264389)),-.3,.81,0);for(let m=0;m<6;m++)v(n,_(x.cyl(.04,.03,.07,8),T(13137738)),.2+m%3*.1,.85+Math.floor(m/3)*.07,.05);for(const m of[-7,9.5]){v(t,_(x.cyl(.05,.06,2.6,8),T(4867395)),m,1.3,6.1);const M=T(16774358,{emissive:16763274,ei:.1,key:"lamp"+m});this.glowMats.push(M),v(t,_(x.sphere(.2,14,10),M),m,2.7,6.1)}const r=Ae(512,200,m=>{m.fillStyle="#7fb3d1",m.fillRect(0,0,512,200),m.strokeStyle="#fffaf3",m.lineWidth=10,m.strokeRect(10,10,492,180),m.fillStyle="#fffaf3",m.textAlign="center",m.font='bold 64px "Kohinoor Devanagari","Noto Sans Devanagari",sans-serif',m.fillText("गुलाबी गली",256,92),m.font="bold 40px sans-serif",m.fillText("GULABI GALI",256,160)});v(t,_(x.rbox(1.5,.6,.06,.03),new me({map:r,color:16777215,alphaTest:.5})),10.4,2.1,3.6,0,-.2,0),v(t,_(x.cyl(.04,.04,2,8),T(4867395)),10.4,1,3.62),v(t,_(x.rbox(2.2,.35,1.4,.06),T(15179914)),8.6,.17,1.9);const a=new et;a.position.set(8.5,.35,1.9),a.rotation.y=-.6,t.add(a);const o=T(16775923);v(a,_(x.sphere(.4,18,12),o),0,.22,0,0,0,0,[1.5,.7,.9]),v(a,_(x.sphere(.14,12,8),T(14274500)),-.2,.42,.05,0,0,0,[1,.7,1]);for(const[m,M]of[[.25,.25],[-.2,-.2],[.35,-.15]])v(a,_(x.sphere(.1,8,6),T(10124130)),m,.4,M,0,0,0,[1.4,.3,1]);const l=v(a,new et,.62,.42,.05);v(l,_(x.sphere(.2,14,10),o),0,0,0,0,0,0,[1.2,1,1]),v(l,_(x.sphere(.12,12,8),T(15976147)),.18,-.06,0,0,0,0,[.7,.8,1]);for(const m of[-1,1])v(l,_(x.cone(.035,.16,8),T(15259323)),-.02,.2,m*.1,m*-.5,0,0),v(l,_(x.sphere(.07,10,8),o),-.06,.08,m*.2,0,0,0,[.5,.6,1]),v(l,_(x.sphere(.022,8,6),T(2761248)),.15,.06,m*.08);v(l,_(x.torus(.13,.025,6,20),T(15763996)),-.12,-.12,0,0,0,.3);for(let m=0;m<9;m++)v(t,_(x.sphere(.35,12,10),T(10474122)),-9+m*1.4,.25,-4.6+m%2*.1,0,0,0,[1.2,.8,1]);for(let m=0;m<14;m++)v(t,_(x.sphere(.08,8,6),T([15763996,15975242,15222154,16775923][m%4])),-9+m*1,.5,-4.35);for(let m=0;m<3;m++){const g=-.9+m*.32;v(t,_(x.cyl(.15,.11,.24,12),T(13137738)),4.55,.12,g);for(let p=0;p<5;p++)v(t,_(x.sphere(.07,8,6),T(p%2?15975242:15763996)),4.55+Math.cos(p*1.3)*.07,.3+p%2*.05,g+Math.sin(p*1.3)*.07)}v(t,_(x.cyl(1.6,2.2,.8,24),T(15324836)),-8,.4,-6.5);const c=new et;c.position.set(-8,.8,-6.4),t.add(c);const h=T(15774876);v(c,_(x.rbox(1.6,.2,1.6,.04),h),0,.1,0);for(const[m,M]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])v(c,_(x.cyl(.07,.08,1.1,10),h),m,.75,M);v(c,_(x.rbox(1.7,.14,1.7,.04),h),0,1.35,0),v(c,_(x.sphere(.62,20,12),T(16643047)),0,1.42,0,0,0,0,[1,.85,1]),v(c,_(x.cone(.08,.3,10),T(14264389)),0,2.05,0),this.seaMat=T(15782056,{key:"sea"}),v(t,_(new Pe(220,120),this.seaMat,{cast:!1}),2,-1.2,-70,-Math.PI/2);for(const[m,M,g]of[[-12,-34,9],[6,-40,12],[22,-36,8]])v(t,_(x.sphere(g,20,12),T(15189146),{cast:!1}),m,-2,M,0,0,0,[1.6,.55,1]);const u=new et;u.position.set(6,3.6,-38),t.add(u);const f=T(15310986);v(u,_(x.rbox(12,1.6,1.2,.1),f),0,0,0);for(let m=0;m<12;m++)v(u,_(x.rbox(.5,.5,1.2,.05),f),-5.6+m*1.02,1,0);for(const m of[-6,0,6])v(u,_(x.cyl(1,1.1,3,14),f),m,.6,.2),v(u,_(x.sphere(.9,14,8),T(16643047)),m,2.3,.2,0,0,0,[1,.8,1]);[[15222154,15975242],[6271904,15763996],[9076697,16775923],[15763996,6271904]].forEach(([m,M],g)=>{const p=new et;p.position.set(-6+g*5,9+g%2*2.5,-9-g*2),t.add(p),this.kites.push(p),v(p,_(x.rbox(.9,.9,.03,.02),T(m),{cast:!1}),0,0,0,0,0,Math.PI/4),v(p,_(x.rbox(.45,.45,.035,.01),T(M),{cast:!1}),0,.2,.01,0,0,Math.PI/4),v(p,_(x.cone(.14,.3,3),T(M),{cast:!1}),0,-.75,0,Math.PI,0,0),p.userData.ph=g*1.7});for(let m=0;m<3;m++)v(t,_(x.sphere(1.5+m*.3,14,10),T(16775923),{cast:!1}),-14+m*12,15+m%2*2,-48,0,0,0,[2.2,.8,1]);this.autos=tv(t,this.glowMats)}staff(){const t=this.scene;this.panda.root.position.set(-2.2,.945,-2.597),t.add(this.panda.root),this.dot.root.position.set(3.3,.07,1.8),this.dot.body.scale.setScalar(1),this.dot.root.scale.setScalar(1.35),t.add(this.dot.root),this.aura.root.position.set(-.3,.07,2.55),this.aura.root.scale.setScalar(1.3),this.aura.root.visible=!1,t.add(this.aura.root),this.vibe.root.position.set(-.675,.902,-2.639),this.vibe.root.scale.setScalar(1.23),this.vibe.root.visible=!1,t.add(this.vibe.root);const e=new Vt(new gs(.3,8,6),new Ce({visible:!1}));e.userData.kind="dot",this.dot.root.add(e),e.position.y=.15,this.hits.push(e)}fx(){const t=this.scene,e=new or;e.moveTo(0,-.042),e.bezierCurveTo(-.065,.004,-.021,.063,0,.031),e.bezierCurveTo(.021,.063,.065,.004,0,-.042);const n=new ca(e,5);this.petals=new ms(n,new Ce({color:this.IN?16228922:16755132,depthWrite:!1,side:hn,transparent:!0,opacity:.95}),160),this.petals.userData.p=Array.from({length:160},()=>({x:Math.random()*20-8,y:Math.random()*6,z:Math.random()*14-8,s:Math.random()*6,v:.3+Math.random()*.4})),this.petals.frustumCulled=!1,t.add(this.petals);const s=new wn({transparent:!0,depthWrite:!1,vertexShader:`
        varying float strength;
        void main() {
          vec4 world = modelMatrix * instanceMatrix * vec4(position,1.);
          vec3 ray = world.xyz - cameraPosition;
          strength = .5;
          if (ray.y < -.01) {
            vec2 floorPoint = abs(cameraPosition.xz - ray.xz * (cameraPosition.y / ray.y));
            strength *= smoothstep(-.05,.55,max(floorPoint.x-4.,floorPoint.y-3.));
          }
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,fragmentShader:`
        varying float strength;
        void main() { gl_FragColor = vec4(.61,.82,1.,strength); }`});this.rain=new ms(new Pn(.009,.24,.009),s,500),this.rain.userData.p=Array.from({length:500},()=>{let o,l;do o=Math.random()*24-10,l=Math.random()*18-10;while(Math.abs(o)<4.35&&Math.abs(l)<3.43);return{x:o,y:Math.random()*10,z:l}}),this.rain.frustumCulled=!1,this.wetStreet.add(this.rain);const r=new me({color:9026522,shininess:64,specular:16777215,transparent:!0,opacity:.49,depthWrite:!1});for(const[o,l,c]of this.puddles){const h=new or;for(let u=0;u<=48;u++){const f=u*Math.PI/24,d=c*(1+.16*Math.cos(3*f)+.07*Math.sin(5*f));h.lineTo(Math.cos(f)*d,Math.sin(f)*d*.45)}v(this.wetStreet,_(new ca(h),r,{cast:!1}),o,.064,l,-Math.PI/2)}const a=new Il(.925,1,32).rotateX(-Math.PI/2);this.ripples=new ms(a,Ln(15005439,{transparent:!0,opacity:.46}),this.puddles.length*3),this.ripples.frustumCulled=!1,this.wetStreet.add(this.ripples),this.wetStreet.visible=!1,t.add(this.wetStreet);for(const[o,l]of[[1.5,.4],[-2.2,-1.6]]){const c=new Cg(16761994,0,6,1.5);c.position.set(o,2.1,l),t.add(c),this.lamps.push(c)}}rebuildGrid(){var t,e;for(const[n,s]of[[this.grid,.3],[this.custGrid,.18]]){if(n.clear(),n.blockRect(-4.2,-3.2,4.2,-2.85,s),n.blockRect(-4.2,-3.2,-3.85,3.2,s),n.blockRect(-4.2,2.9,4.2,3.2,s),n.blockRect(3.95,-3.2,4.2,.15,s),n.blockRect(3.95,1.45,4.2,3.2,s),n.blockRect(-4.2,-3.2,-.42,-1.9,s),n.blockCircle(-3.5,-1,.26+s),(t=this.decor.plants)!=null&&t.visible)for(const[r,a]of[[3.6,-2.6],[-3.6,2.65],[1.5,2.7]])n.blockCircle(r,a,.2+s);(e=this.decor.record)!=null&&e.visible&&n.blockRect(3.25,-2.9,3.85,-2.4,s);for(const r of this.tables)if(r.enabled){if(r.window){n.blockRect(-3.9,-.7,-3.1,1.3,s),n.blockRect(-3.1,0,-2.55,.6,s);continue}n.blockCircle(r.x,r.z,.38+s);for(const a of r.seats)n.blockRect(a.x-.2,a.z-.2,a.x+.2,a.z+.2,s)}}}setTablesEnabled(t,e){this.tables[3].enabled=t,this.tables[3].group.visible=t,this.tables[3].hit.visible=t,this.tables[4].enabled=e,this.tables[4].group.visible=e,this.rebuildGrid()}setDecor(t,e){for(const n in this.decor)this.decor[n].visible=t.includes(n);for(const n of this.tables)n.group.traverse(s=>{s.userData.cushion&&(s.visible=e)});this.rebuildGrid()}setWeather(t){this.weather=t,this.wetStreet.visible=t==="rain",this.petals.visible=t!=="rain"}setTime(t){var f;const e=[{t:0,top:11130615,bot:16639964,sun:16773596,si:2,hi:1.25,sea:10475240},{t:.45,top:9227251,bot:15398139,sun:16777215,si:2.3,hi:1.3,sea:9424352},{t:.75,top:16234948,bot:16769464,sun:16763296,si:1.8,hi:1.1,sea:15316676},{t:1,top:7307204,bot:14264008,sun:12167423,si:.9,hi:.8,sea:9408456}];let n=e[0],s=e[1];for(let d=0;d<e.length-1;d++)t>=e[d].t&&t<=e[d+1].t&&(n=e[d],s=e[d+1]);const r=(t-n.t)/(s.t-n.t||1),a=(d,m)=>new qt(d).lerp(new qt(m),r),o=this.weather==="rain",l=a(n.top,s.top),c=a(n.bot,s.bot);o&&(l.lerp(new qt(10990532),.6),c.lerp(new qt(13949410),.6)),this.skyMat.uniforms.top.value.copy(l),this.skyMat.uniforms.bot.value.copy(c),this.scene.fog.color.copy(c),this.sun.color.copy(a(n.sun,s.sun)),this.sun.intensity=(n.si+(s.si-n.si)*r)*(o?.55:1),this.hemi.intensity=1.16*(n.hi+(s.hi-n.hi)*r),this.IN||this.seaMat.color.copy(a(n.sea,s.sea));const h=-.79+t*2.05;this.sun.position.set(Math.sin(h)*14,12-t*5,9+Math.cos(h)*2);const u=Cn.smoothstep(t,.7,.95)+(o?.35:0);for(const d of this.glowMats)d.emissiveIntensity=.15+Math.min(1,u)*1.1;for(const d of this.diyaMats)d.emissiveIntensity=.35+Math.min(1,u)*1.6;for(const d of this.lamps)d.intensity=.72+Math.min(1,u)*5.5*((f=this.decor.lanterns)!=null&&f.visible?1.4:1)}update(t,e){var h;if(this.IN){for(const u of this.autos)u(t,e);this.kites.forEach(u=>{u.position.y+=Math.sin(e*.9+u.userData.ph)*t*.5,u.rotation.z=Math.sin(e*1.3+u.userData.ph)*.25,u.position.x+=Math.sin(e*.3+u.userData.ph)*t*.4}),this.diyaMats.forEach((u,f)=>u.emissiveIntensity*=.92+.08*Math.sin(e*13+f*2.1))}else this.trainT+=t*6,this.trainT>30&&(this.trainT=-60),this.train.position.x=this.trainT;const n=new ce,s=new mi,r=new Sn,a=new D(1,1,1),o=new D,l=this.petals.userData.p,c=this.weather==="petals";this.petals.count=c?160:82;for(let u=0;u<this.petals.count;u++){const f=l[u];f.y-=t*f.v*.5,f.x+=t*(.25+Math.sin(e+f.s)*.2),f.z+=t*.08,f.y<0&&(f.y=5+Math.random()*2,f.x=Math.random()*20-8,f.z=Math.random()*14-8),r.set(e*1.3+f.s,e*.9+f.s*2,f.s),s.setFromEuler(r),o.set(f.x,f.y,f.z),n.compose(o,s,a),this.petals.setMatrixAt(u,n)}if(this.petals.instanceMatrix.needsUpdate=!0,this.wetStreet.visible){const u=this.rain.userData.p;s.identity(),a.setScalar(1);for(let f=0;f<u.length;f++){const d=u[f];d.y-=t*9,d.y<0&&(d.y+=10),o.set(d.x,d.y,d.z),n.compose(o,s,a),this.rain.setMatrixAt(f,n)}this.rain.instanceMatrix.needsUpdate=!0;for(let f=0;f<this.ripples.count;f++){const[d,m,M]=this.puddles[Math.floor(f/3)],g=(e*1.22+f*.369)%1,p=f*2.4+Math.floor(e*1.22+f*.369),b=g<.82?M*.25*g:0;n.makeScale(b,1,b).setPosition(d+M*.5*Math.sin(p),.071,m+M*.19*Math.cos(p)),this.ripples.setMatrixAt(f,n)}this.ripples.instanceMatrix.needsUpdate=!0}this.scene.traverseVisible(u=>{if(u.userData.spin&&(u.rotation.y+=t*3),u.userData.steam!==void 0){const f=(e*.82+u.userData.steam)%1;u.position.y=.076+f*.068,u.position.x=.014*Math.sin(f*5+u.userData.steam*12),u.scale.setScalar(.058*Math.sin(f*Math.PI))}}),(h=this.seaMat.emissive)==null||h.setScalar(0)}drawMona(t,e="open"){const n=this.mona.c;n.fillStyle="#24433e",n.fillRect(0,0,512,256),n.fillStyle="#ffe298",n.font="bold 31px Nunito,sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText(this.IN?"ORDERS   ऑर्डर":"ORDERS   ちゅうもん",19,32),n.strokeStyle="#83b7a4",n.lineWidth=2,n.beginPath(),n.moveTo(18,57),n.lineTo(494,57),n.stroke(),n.fillStyle=n.strokeStyle="#aee9ca",n.lineCap="round",n.lineWidth=5;for(const s of[426,470])n.beginPath(),e==="happy"||!t.length?(n.arc(s,33,9,Math.PI,2*Math.PI),n.stroke()):(n.ellipse(s,27,6,10,0,0,7),n.fill());n.beginPath(),n.arc(448,33,7,0,Math.PI),n.stroke(),t.length?(n.font="bold 28px Nunito,sans-serif",t.slice(0,5).forEach((s,r)=>{n.fillStyle=s.ready?"#bcf89f":"#fff8e0",n.fillText((s.ready?"✓  ":"•  ")+s.label,19,81+r*37,475)})):(n.textAlign="center",n.fillStyle="#fff6dc",n.font="bold 49px Nunito,sans-serif",n.fillText("Panda’s Kitchen",256,132),n.fillStyle="#ffbf9a",n.font="bold 28px Nunito,sans-serif",n.fillText("•   Ready for orders   •",256,194)),this.mona.tex.needsUpdate=!0}}const si=3,Qs=15,Ti={japan:{name:"Nobi Café",local:"ノビカフェ",place:"Hoshizora, Japan",blurb:"a tiny robot café at the end of the seaside line"},india:{name:"Nobi Chai Café",local:"नोबी चाय कैफ़े",place:"Gulabi Gali, India",blurb:"a pink little chai corner in the old city lanes"}},Nl=[{id:"matcha",name:"Matcha Latte",jp:"抹茶ラテ",price:12,prep:4.5,kind:"drink",grip:[.22,.58],day:1,cost:0,art:!0,spill:1,station:"drink"},{id:"strawberry",name:"Strawberry Milk",jp:"いちごミルク",price:10,prep:3.5,kind:"drink",grip:[.42,.8],day:1,cost:0,spill:.8,station:"drink"},{id:"shortcake",name:"Strawberry Shortcake",jp:"ショートケーキ",price:16,prep:3,kind:"food",grip:[.18,.42],day:2,cost:0,station:"food"},{id:"icedcoffee",name:"Iced Coffee",jp:"アイスコーヒー",price:10,prep:3.5,kind:"drink",grip:[.42,.8],day:2,cost:90,spill:.7,station:"drink"},{id:"dango",name:"Hanami Dango",jp:"花見だんご",price:9,prep:3,kind:"food",small:!0,grip:[.3,.72],day:2,cost:100,station:"food"},{id:"taiyaki",name:"Taiyaki",jp:"たい焼き",price:11,prep:5,kind:"food",small:!0,grip:[.32,.75],day:3,cost:140,station:"food"},{id:"ramune",name:"Ramune",jp:"ラムネ",price:8,prep:2,kind:"drink",grip:[.45,.85],day:3,cost:90,spill:.25,station:"drink"},{id:"purin",name:"Custard Purin",jp:"プリン",price:14,prep:3,kind:"food",grip:[.22,.48],day:4,cost:120,station:"food"},{id:"onigiri",name:"Onigiri",jp:"おにぎり",price:9,prep:3.5,kind:"food",small:!0,grip:[.35,.8],day:4,cost:110,station:"food"},{id:"cocoa",name:"Hot Cocoa",jp:"ココア",price:11,prep:4,kind:"drink",grip:[.24,.6],day:5,cost:130,spill:1,station:"drink"},{id:"melonpan",name:"Melon Pan",jp:"メロンパン",price:10,prep:4,kind:"food",small:!0,grip:[.3,.66],day:5,cost:130,station:"food"},{id:"pancake",name:"Soufflé Pancakes",jp:"スフレパンケーキ",price:22,prep:8,kind:"food",grip:[.14,.34],day:6,cost:220,station:"food"},{id:"parfait",name:"Panda Parfait",jp:"パンダパフェ",price:26,prep:6,kind:"food",grip:[.34,.6],day:7,cost:300,station:"food"},{id:"chai",name:"Masala Chai",jp:"मसाला चाय",price:8,prep:4,kind:"drink",grip:[.24,.6],day:1,cost:0,spill:1,station:"drink",map:"india"},{id:"lassi",name:"Mango Lassi",jp:"आम लस्सी",price:11,prep:3.5,kind:"drink",grip:[.42,.8],day:1,cost:0,spill:.8,station:"drink",map:"india"},{id:"samosa",name:"Samosa",jp:"समोसा",price:9,prep:3.5,kind:"food",small:!0,grip:[.3,.72],day:2,cost:0,station:"food",map:"india"},{id:"filtercoffee",name:"Filter Coffee",jp:"फ़िल्टर कॉफ़ी",price:10,prep:3.5,kind:"drink",grip:[.42,.82],day:2,cost:90,spill:.7,station:"drink",map:"india"},{id:"jalebi",name:"Jalebi",jp:"जलेबी",price:10,prep:3.5,kind:"food",grip:[.18,.42],day:3,cost:110,station:"food",map:"india"},{id:"nimbu",name:"Nimbu Soda",jp:"नींबू सोडा",price:8,prep:2,kind:"drink",grip:[.45,.85],day:3,cost:90,spill:.3,station:"drink",map:"india"},{id:"vadapav",name:"Vada Pav",jp:"वड़ा पाव",price:12,prep:4,kind:"food",small:!0,grip:[.32,.76],day:4,cost:130,station:"food",map:"india"},{id:"gulabjamun",name:"Gulab Jamun",jp:"गुलाब जामुन",price:14,prep:3,kind:"food",grip:[.22,.5],day:5,cost:140,station:"food",map:"india"},{id:"kulfi",name:"Kulfi",jp:"कुल्फ़ी",price:12,prep:3,kind:"food",small:!0,grip:[.26,.6],day:6,cost:160,station:"food",map:"india"},{id:"thali",name:"Mini Thali",jp:"मिनी थाली",price:26,prep:7,kind:"food",grip:[.34,.62],day:7,cost:300,station:"food",map:"india"}],nl=i=>{var t;return((t=ue[i])==null?void 0:t.map)??"japan"},hv={japan:["matcha","strawberry"],india:["chai","lassi"]},Xs={japan:"shortcake",india:"samosa"},ue=Object.fromEntries(Nl.map(i=>[i.id,i])),uv=["bear","fox","frog","hamster","cat","bunny","shiba","penguin"],mh={shiba:[15246947,16774114],bunny:[16644082,16173520],tanuki:[10124130,4864819],penguin:[4147802,16775923],cat:[15980968,16774888],bear:[11567200,15257520],fox:[15768149,16774114],frog:[10474122,15988696],hamster:[15910810,16774890],pixo:[10190801,13220078],elephant:[12433612,15976147]},fv=["elephant","bear","cat","bunny","shiba","hamster","fox","tanuki"],gh=[15902298,15231626,6271904,15979370,9076697,15895658,6990048,14248616],dv=[[],["kurta"],["dupatta"],["topi"],["turban"],["bindi","dupatta"],["kurta","topi"]],pv=[12573170,16173520,12575696,16508833,14272752,16766648,13166320,15913190],il=[{map:"japan",id:"mochi",name:"Mochi",jp:"もち",look:{kind:"shiba",fur:15246947,outfit:5070464,acc:["tie","glasses"]},favs:["icedcoffee","matcha","onigiri"],day:2,patience:.8,blurb:"A sleepy shiba office worker who always runs late."},{map:"japan",id:"usagi",name:"Usagi-chan",jp:"うさぎちゃん",look:{kind:"bunny",fur:16644082,outfit:12573170,acc:["sailor","beret"]},favs:["strawberry","shortcake","purin"],day:3,patience:1.4,blurb:"A bunny student who studies at the window seat."},{map:"japan",id:"tanuki",name:"Grandma Tanuki",jp:"たぬきおばあちゃん",look:{kind:"tanuki",fur:10124130,outfit:13219556,acc:["shawl","glasses"]},favs:["cocoa","matcha","dango"],day:5,patience:1.8,blurb:"Knits by the window. Always brings sweets for the staff."},{map:"japan",id:"pengwin",name:"Pen & Gwin",jp:"ペンとグウィン",look:{kind:"penguin",fur:4147802,outfit:16173520,acc:["scarf"]},favs:["strawberry","ramune","pancake"],day:6,patience:1.2,party:2,blurb:"A penguin couple who always share one dessert."},{map:"india",id:"bholu",name:"Bholu",jp:"भोलू",look:{kind:"elephant",fur:12433612,outfit:15902298,acc:["topi","kurta"]},favs:["chai","samosa","jalebi"],day:2,patience:1,blurb:"A gentle elephant postman who never misses his evening chai."},{map:"india",id:"chikki",name:"Chikki",jp:"चिक्की",look:{kind:"bunny",fur:16644082,outfit:12573170,acc:["tie"]},favs:["lassi","kulfi","vadapav"],day:3,patience:1.3,blurb:"A bunny schoolgirl who does her homework over mango lassi."},{map:"india",id:"dadi",name:"Dadi",jp:"दादी",look:{kind:"tanuki",fur:10124130,outfit:15044528,acc:["dupatta","glasses","bindi"]},favs:["filtercoffee","gulabjamun","chai"],day:5,patience:1.8,blurb:"Everyone's grandmother. Tells the best stories in the gali."},{map:"india",id:"mithu",name:"Mithu & Meena",jp:"मिठू और मीना",look:{kind:"cat",fur:15980968,outfit:6271904,acc:["turban"]},look2:{kind:"cat",fur:16774888,outfit:15231626,acc:["dupatta","bindi"]},favs:["nimbu","jalebi","kulfi"],day:6,patience:1.2,party:2,blurb:"Newlyweds who share one plate of jalebi every Sunday."},{id:"pixo",name:"Pixo",jp:"ピクソ",look:{kind:"pixo",fur:10190801,outfit:15764028,acc:["beanie"]},favs:["parfait","taiyaki","ramune","melonpan"],day:7,patience:1.2,blurb:"A fuzzy purple dreamer with an IDEAS notebook."}],mv={bholu:[`Dear Cubby,
I deliver letters all day, so it is nice to finally receive one! Oh wait, I am writing this. Anyway, your chai is the best in Gulabi Gali.
— Bholu 🐘`,`Dear Cubby,
I got you a tulsi plant for the café. My amma says it brings good luck. Also, please save me one samosa tomorrow. Or two.
— Bholu`],chikki:[`Dear Cubby,
I came first in the science fair! My project was about you (a robot who serves lassi). The judges loved it.
— Chikki 🐰`,`Dear Cubby,
I made a cushion for the diwan with my nani. It has little mangoes on it. Please put it where the sun comes in.
— Chikki`],dadi:[`Beta Cubby,
When I was young, this lane had a chai stall run by a man with a big moustache. Your chai tastes just like his. Do not tell anyone I cried a little.
— Dadi 🧶`,`Beta,
I made you a marigold mala. Wear it on festival days, and on ordinary days too. Every day is special if you make it.
— Dadi`],mithu:[`Dear Cubby,
We met at this very corner, fighting over the last jalebi. Now we share every one. Thank you for the extra plate.
— Mithu & Meena 🐱🐱`,`Dear Cubby,
For Diwali we bought fairy lights for the whole lane, and some for your café too. Shine bright, little robot!
— Mithu & Meena`],mochi:[`Dear Cubby,
Thank you for my iced coffee this morning. I was late again, but you rolled over so fast! My boss says I look happier lately. I think it is the café.
— Mochi 🐕`,`Dear Cubby,
I got promoted!! I told everyone at work about the little robot who never spills. Please accept this small plant for the café. It is very low maintenance, like me.
— Mochi`],usagi:[`Dear Cubby,
I passed my maths test! I studied every day at the window seat with strawberry milk. You always know when I need a refill.
— Usagi 🐰`,`Dear Cubby,
I drew you in my sketchbook (you are on the cover now). Here is a little cushion I sewed for the window seat. Neko already likes it.
— Usagi-chan`],tanuki:[`Dear Cubby,
Your hands are so gentle, like my late husband's. He made the best cocoa in Hoshizora. Yours is a close second.
— Grandma Tanuki 🧶`,`Dear little Cubby,
I knitted you a scarf. Mustard yellow, to match the sunsets. Wear it when the evenings get cold.
— Grandma`],pengwin:[`Dear Cubby,
We had our first date at this café one year ago. Thank you for bringing two spoons without asking.
— Pen & Gwin 🐧🐧`,`Dear Cubby,
We are getting married in the spring! Will you serve the cake? Please hold it gently (Gwin says very gently).
— Pen & Gwin`],pixo:[`Dear Cubby,
IDEA #482: a café where robots serve sweets. Oh wait. It exists. And it is the best idea I never had!
— Pixo ✏️`,`Dear Cubby,
IDEA #483: a paper lantern that glows when someone is happy. I made one for you. It has been glowing all day.
— Pixo`]},gv=[{title:"Opening Day",jp:"オープン",brief:"Welcome to Nobi Café! Tap the ! to take your first order. Follow the green button for each step. Three happy guests earn a bonus.",spawn:13,tables:3},{title:"A Regular Appears",jp:"常連さん",brief:"Shortcake is on the menu today! Cakes are fragile: squeeze gently.",spawn:11.5,tables:3},{title:"Aura Joins!",jp:"アウラ参上",brief:"Aura will clear the dirty tables for you now. Ready, set, roll!",spawn:10.5,tables:3},{title:"Kairo the Charm",jp:"カイロ",brief:"Kairo is clipped to your pocket! Serve quickly in a row to build a combo.",spawn:10,tables:3},{title:"Rainy Season",jp:"梅雨",brief:"It is raining. Fewer customers, but warm drinks bring extra tips ☔",spawn:12,weather:"rain",tables:3},{title:"VibeBot's First Shift",jp:"バイブボット",brief:"VibeBot is the new barista: drinks are made faster, and he plays the music!",spawn:9,tables:3},{title:"Hanami Festival",jp:"花見祭り",brief:"The sakura are in full bloom and the whole town is coming. Busy day!",spawn:7.5,weather:"petals",tables:3,rush:!0}],vv=[{title:"Grand Opening",jp:"उद्घाटन",brief:"Welcome to Gulabi Gali! Tap the ! to take your first order. Follow the green button for each step. Three happy guests earn a bonus.",spawn:13,tables:3},{title:"Chai Pe Charcha",jp:"चाय पे चर्चा",brief:"Hot samosas are on the menu today! Bholu the postman might stop by.",spawn:11.5,tables:3},{title:"Aura Joins!",jp:"आउरा आई",brief:"Aura will clear the dirty tables for you now. Chalo, let's roll!",spawn:10.5,tables:3},{title:"Kairo the Charm",jp:"काइरो",brief:"Kairo is clipped to your pocket! Serve quickly in a row to build a combo.",spawn:10,tables:3},{title:"Monsoon Masti",jp:"बारिश",brief:"The monsoon is here! Fewer guests, but hot chai brings extra tips ☔",spawn:12,weather:"rain",tables:3},{title:"VibeBot's First Shift",jp:"वाइबबॉट",brief:"VibeBot is the new chai-wala: drinks are made faster, and he plays the music!",spawn:9,tables:3},{title:"Diwali Night",jp:"दिवाली",brief:"Diyas, rangoli and sweets: the whole gali is celebrating. Busy day!",spawn:7.5,weather:"petals",tables:3,rush:!0}];function eo(i,t="japan"){const e=t==="india"?vv:gv;if(i<=e.length)return e[i-1];if(t==="india"){const s=["rain","petals",void 0,void 0][i%4];return{title:`Gulabi Gali Day ${i}`,jp:"गुलाबी गली",brief:"Another cozy day of chai and chatter.",spawn:Math.max(7,9.5-i*.08),weather:s,tables:3,rush:i%3===0}}const n=["rain","petals",void 0,void 0][i%4];return{title:`Spring Day ${i}`,jp:"春の日",brief:"Another cozy day at Nobi Café.",spawn:Math.max(7,9.5-i*.08),weather:n,tables:3,rush:i%3===0}}const cs=[{id:"table4",cat:"upgrade",name:"Fourth Table",jp:"テーブル",cost:180,desc:"Seat more customers at once."},{id:"window",cat:"upgrade",name:"Window Seat",jp:"窓際席",cost:260,desc:"A cozy window seat. Customers love it.",day:3},{id:"wheels",cat:"upgrade",name:"Zippy Wheels",jp:"タイヤ",cost:160,desc:"Cubby rolls 25% faster."},{id:"pocket",cat:"upgrade",name:"Bigger Pocket",jp:"ポケット",cost:140,desc:"Pocket holds 4 small treats instead of 2."},{id:"assist",cat:"upgrade",name:"Grip Assist",jp:"グリップ",cost:120,desc:'Wider "just right" squeeze zone.'},{id:"kitchen",cat:"upgrade",name:"Panda's Big Oven",jp:"オーブン",cost:220,desc:"Food is prepared 30% faster.",day:3},{id:"cushions",cat:"upgrade",name:"Fluffy Cushions",jp:"クッション",cost:150,desc:"Customers wait 25% longer happily."},{id:"plants",cat:"decor",name:"Potted Plants",jp:"観葉植物",cost:60,desc:"A little green. +cozy",cozy:1},{id:"garland",cat:"decor",name:"Sakura Garland",jp:"桜ガーランド",cost:90,desc:"Paper sakura along the walls. +cozy",cozy:1},{id:"lanterns",cat:"decor",name:"Paper Lanterns",jp:"提灯",cost:120,desc:"Warm glow at dusk. +cozy",cozy:2},{id:"rug",cat:"decor",name:"Pastel Rug",jp:"ラグ",cost:80,desc:"Soft under-paw. +cozy",cozy:1},{id:"plushies",cat:"decor",name:"Plushie Shelf",jp:"ぬいぐるみ",cost:140,desc:"Tiny Nobi plushies on a shelf. +cozy",cozy:2},{id:"record",cat:"decor",name:"Record Player",jp:"レコード",cost:160,desc:"Lofi on vinyl. +cozy",cozy:2},{id:"fairy",cat:"decor",name:"Fairy Lights",jp:"ライト",cost:110,desc:"Twinkly string lights. +cozy",cozy:1},{id:"apron",cat:"style",name:"Sakura Apron",jp:"エプロン",cost:70,desc:"A pink apron for Cubby."},{id:"beret",cat:"style",name:"Café Beret",jp:"ベレー帽",cost:80,desc:"Very artistic."},{id:"scarf",cat:"style",name:"Mustard Scarf",jp:"マフラー",cost:90,desc:"Knitted with love."},{id:"flowers",cat:"style",name:"Flower Crown",jp:"花冠",cost:110,desc:"Sakura blossoms between the ears."},{id:"bow",cat:"style",name:"Ribbon Bow",jp:"リボン",cost:60,desc:"A red ribbon on one ear."},{id:"mala",cat:"style",name:"Marigold Mala",jp:"गेंदे की माला",cost:90,desc:"A bright marigold garland for Cubby."}],_v={mochi:"plants",usagi:"cushions",tanuki:"scarf",pengwin:"fairy",pixo:"lanterns",bholu:"plants",chikki:"cushions",dadi:"mala",mithu:"fairy"};class xv{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.raga=!1,this.step=0,this.nextT=0,this.mood="day",this.dj=!1}start(){if(this.ctx){this.ctx.resume();return}const t=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.gain.value=.8,this.master.connect(t.destination),this.music=t.createGain(),this.music.gain.value=this.musicOn?.32:0,this.music.connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=this.sfxOn?.7:0,this.sfx.connect(this.master);const e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),n=e.getChannelData(0);for(let u=0;u<n.length;u++)n[u]=Math.random()<8e-4?(Math.random()-.5)*.8:(Math.random()-.5)*.02;const s=t.createBufferSource();s.buffer=e,s.loop=!0;const r=t.createGain();r.gain.value=.25,s.connect(r).connect(this.music),s.start();const a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);let l=0;for(let u=0;u<o.length;u++)l=l*.97+(Math.random()-.5)*.3,o[u]=l;const c=t.createBufferSource();c.buffer=a,c.loop=!0,this.rainGain=t.createGain(),this.rainGain.gain.value=0;const h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=1800,c.connect(h).connect(this.rainGain).connect(this.master),c.start(),this.nextT=t.currentTime+.1,this.timer=setInterval(()=>this.schedule(),50)}setMusic(t){this.musicOn=t,this.music&&(this.music.gain.value=t?.32:0)}setSfx(t){this.sfxOn=t,this.sfx&&(this.sfx.gain.value=t?.7:0)}setRain(t){this.rainGain&&this.rainGain.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.8)}schedule(){const t=this.ctx,e=60/(this.dj?84:76)/2;for(;this.nextT<t.currentTime+.25;)this.tick(this.step,this.nextT,e),this.nextT+=e,this.step++}tick(t,e,n){if(this.raga)return this.tickRaga(t,e,n);const s=this.mood==="evening"?[[65,69,72,76],[64,67,71,74],[62,65,69,72],[60,64,67,71]]:[[65,69,72,76],[67,71,74,77],[64,67,71,74],[69,72,76,79]],r=Math.floor(t/8)%4,a=t%8,o=s[r];a===0&&o.forEach((c,h)=>this.ep(c-12,e+h*.012,n*7.5,.05)),a===5&&Math.random()<.5&&o.slice(1).forEach(c=>this.ep(c-12,e,n*2,.025)),(a===0||a===3||a===6&&Math.random()<.6)&&this.bass(o[0]-24,e,n*2.2),(a===0||a===4)&&this.kick(e),a===4&&this.snare(e),a%2===1&&this.hat(e,a===7?.05:.03);const l=[72,74,76,79,81,84];a%2===0&&Math.random()<(this.mood==="rain"?.25:.38)&&this.bell(l[Math.floor(Math.random()*l.length)],e+(Math.random()<.3?n*.5:0),.045)}tickRaga(t,e,n){const s=t%8,r=Math.floor(t/8);s===0&&[48,55,60,48].forEach((c,h)=>this.tanpura(c,e+h*n*2,n*9));const o=["dha","ge","na","ti","na","ka","dhi","na"][s];o==="dha"||o==="dhi"?(this.bayan(e),this.dayan(e,.07)):o==="ge"?this.bayan(e,.6):o==="na"||o==="ti"?this.dayan(e,s===4?.06:.045):o==="ka"&&this.noise(e,.03,.03,3e3,this.music);const l=[60,62,64,67,69,72,74,76,79];if(s%2===0&&Math.random()<(this.mood==="rain"?.3:.45)){const c=l[Math.floor(Math.random()*l.length)];this.santoor(c,e,.05),Math.random()<.35&&this.santoor(c,e+n*.25,.03)}s===0&&r%4===3&&[72,69,67,64].forEach((c,h)=>this.santoor(c,e+h*n*.5,.04))}tanpura(t,e,n){const s=this.ctx,r=s.createGain(),a=s.createBiquadFilter();a.type="lowpass",a.frequency.value=1400,r.connect(a).connect(this.music);for(const[o,l]of[[1,1],[2,.5],[3,.35],[4,.2],[5,.12]]){const c=s.createOscillator();c.type="sine",c.frequency.value=this.f(t)*o*(1+(Math.random()-.5)*.002);const h=s.createGain();h.gain.value=l,c.connect(h).connect(r),c.start(e),c.stop(e+n+.2)}r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.03,e+.08),r.gain.exponentialRampToValueAtTime(1e-4,e+n)}bayan(t,e=1){const n=this.ctx,s=n.createOscillator(),r=n.createGain();s.frequency.setValueAtTime(70,t),s.frequency.linearRampToValueAtTime(105,t+.12),s.frequency.exponentialRampToValueAtTime(80,t+.35),s.connect(r).connect(this.music),this.env(r,t,.004,.2*e,.4),s.start(t),s.stop(t+.5)}dayan(t,e){const n=this.ctx;for(const[s,r]of[[520,1],[1040,.4],[1560,.2]]){const a=n.createOscillator(),o=n.createGain();a.frequency.value=s,a.connect(o).connect(this.music),this.env(o,t,.002,e*r,.18),a.start(t),a.stop(t+.25)}this.noise(t,.02,e*.4,2500,this.music)}santoor(t,e,n){const s=this.ctx;for(const[r,a]of[[1,1],[2.01,.35],[3.02,.15]]){const o=s.createOscillator(),l=s.createGain();o.type="triangle",o.frequency.value=this.f(t)*r,o.connect(l).connect(this.music),this.env(l,e,.002,n*a,.7),o.start(e),o.stop(e+.8)}}f(t){return 440*Math.pow(2,(t-69)/12)}env(t,e,n,s,r){t.gain.setValueAtTime(0,e),t.gain.linearRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}ep(t,e,n,s){const r=this.ctx,a=r.createOscillator(),o=r.createOscillator(),l=r.createGain(),c=r.createBiquadFilter();a.type="sine",o.type="triangle",a.frequency.value=this.f(t),o.frequency.value=this.f(t)*2.001,c.type="lowpass",c.frequency.value=1600;const h=r.createGain();h.gain.value=.25,a.connect(l),o.connect(h).connect(l),l.connect(c).connect(this.music),this.env(l,e,.015,s,n),a.start(e),o.start(e),a.stop(e+n+.1),o.stop(e+n+.1)}bass(t,e,n){const s=this.ctx,r=s.createOscillator(),a=s.createGain();r.type="sine",r.frequency.value=this.f(t),r.connect(a).connect(this.music),this.env(a,e,.02,.13,n),r.start(e),r.stop(e+n+.1)}kick(t){const e=this.ctx,n=e.createOscillator(),s=e.createGain();n.frequency.setValueAtTime(110,t),n.frequency.exponentialRampToValueAtTime(42,t+.18),n.connect(s).connect(this.music),this.env(s,t,.005,.22,.22),n.start(t),n.stop(t+.3)}noise(t,e,n,s,r){const a=this.ctx,o=a.createBuffer(1,a.sampleRate*e,a.sampleRate),l=o.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=Math.random()*2-1;const c=a.createBufferSource();c.buffer=o;const h=a.createBiquadFilter();h.type="highpass",h.frequency.value=s;const u=a.createGain();c.connect(h).connect(u).connect(r),this.env(u,t,.003,n,e),c.start(t)}snare(t){this.noise(t,.16,.06,1800,this.music)}hat(t,e){this.noise(t,.04,e,7e3,this.music)}bell(t,e,n){const s=this.ctx,r=s.createOscillator(),a=s.createGain();r.type="sine",r.frequency.value=this.f(t);const o=s.createOscillator();o.frequency.value=this.f(t)*4;const l=s.createGain();l.gain.value=.15,o.connect(l).connect(a),r.connect(a).connect(this.music),this.env(a,e,.005,n,.9),r.start(e),o.start(e),r.stop(e+1),o.stop(e+1)}tone(t,e,n=.3,s="sine",r=1,a=0){if(!this.ctx)return;const o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=s,c.frequency.setValueAtTime(t,l),r!==1&&c.frequency.exponentialRampToValueAtTime(t*r,l+e),c.connect(h).connect(this.sfx),this.env(h,l,.006,n,e),c.start(l),c.stop(l+e+.05)}chirin(){[2093,2637,3136].forEach((t,e)=>this.tone(t,.9,.12,"sine",1,e*.07))}pon(){this.tone(620,.16,.35,"sine",.55)}pop(){this.tone(880,.08,.25,"triangle",1.6)}coin(){this.tone(1318,.08,.18,"square",1),this.tone(1760,.18,.16,"square",1,.07)}heart(){[784,988,1175].forEach((t,e)=>this.tone(t,.22,.18,"sine",1,e*.06))}beep(t="cubby"){({cubby:[880,1175],dot:[1568,1976,1568],aura:[660,990],panda:[392,330],vibe:[523,784,1046]})[t].forEach((n,s)=>this.tone(n,.09,.16,t==="panda"?"triangle":"sine",1,s*.08))}slip(){this.tone(500,.35,.25,"sine",.3)}squish(){this.tone(180,.2,.3,"sawtooth",.6)}ding(){this.tone(1568,.5,.2,"sine"),this.tone(2093,.6,.12,"sine",1,.05)}purr(){if(this.ctx)for(let t=0;t<6;t++)this.tone(60+Math.random()*10,.12,.2,"sawtooth",1,t*.13)}shutter(){this.ctx&&(this.noise(this.ctx.currentTime,.08,.3,2e3,this.sfx),this.tone(1200,.05,.1,"square",1,.09))}fanfare(){[523,659,784,1046,1318].forEach((t,e)=>this.tone(t,.3,.16,"triangle",1,e*.1))}click(){this.tone(1e3,.04,.12,"sine")}sad(){this.tone(440,.3,.16,"sine",.8),this.tone(392,.4,.14,"sine",.8,.18)}}const Nt=new xv,Fl="nobi-cafe-save-v1",vu="nobi-cafe-album-v1";function kl(){return{v:1,day:1,coins:40,heartsTotal:0,menu:["matcha","strawberry"],owned:[],style:[],friends:{},letters:[],lettersRead:[],stars:{},settings:{music:!0,sfx:!0,autoGrip:!1,fx:!0},tutorial:!1,served:0,map:"japan"}}function sl(){try{const i=localStorage.getItem(Fl);return i?{...kl(),...JSON.parse(i)}:null}catch{return null}}function ai(i){try{localStorage.setItem(Fl,JSON.stringify(i))}catch{}}function yv(){try{localStorage.removeItem(Fl)}catch{}}function _u(){try{return JSON.parse(localStorage.getItem(vu)||"[]")}catch{return[]}}function Mv(i){try{const t=_u();for(t.unshift(i);t.length>18;)t.pop();return localStorage.setItem(vu,JSON.stringify(t)),!0}catch{return!1}}const qs=1.3,vh=210;new D;const _h=new mi,xh=new mi,as=(i,t)=>i+Math.random()*(t-i),Tn=i=>i[Math.floor(Math.random()*i.length)],qr=(i,t)=>{let e=t-i;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e};class xu{constructor(t,e,n){this.world=t,this.save=e,this.ui=n,this.cubby=new rv,this.pos=new st(3,.2),this.yaw=Math.PI*.75,this.speed=0,this.yawRate=0,this.path=[],this.action=null,this.hands=[null,null],this.pocket=[],this.dash=!1,this.slosh=0,this.busy=0,this.busyLabel="",this.reach=[0,0],this.custs=[],this.tickets=[],this.slotItems=[null,null,null,null],this.panda={x:-2.2,task:null,carry:null},this.vibe={task:null,carry:null,on:!1},this.aura={on:!1,x:-.3,z:2.55,yaw:0,path:[],task:null,load:[]},this.dot={x:3.3,z:1.8,hop:0,busy:0,target:null,home:{x:3.3,z:1.8}},this.clock=0,this.running=!1,this.closing=!1,this.spawnT=3,this.nextUid=1,this.regularsToday=[],this.stats={served:0,sales:0,tips:0,bonus:0,hearts:0,happy:0,grumpy:0,spills:0,perfect:0,arts:0,bestCombo:0,customers:0},this.combo=0,this.comboT=0,this.time=0,this.blinkT=2,this.eyesOverride=null,this.gripCtx=null,this.selfie=!1,this.latte=!1,this.dropped=null,this.faceYaw=null,this.onMove=()=>{},this.timers=[],this.listenT=0,this.linAcc=0,this.spillWarned=!1,this.lastLook=0,this.auraClaim=new Set,this.monaT=0,t.scene.add(this.cubby.root),this.cubby.root.scale.setScalar(qs),this.applySave()}get day(){return this.save.day}get map(){return this.save.map??"japan"}regs(){return il.filter(t=>!t.map||t.map===this.map)}applySave(){const t=this.save,e=this.world;for(const n of hv[this.map])t.menu.includes(n)||t.menu.push(n);t.day>=2&&!t.menu.includes(Xs[this.map])&&t.menu.push(Xs[this.map]),e.setTablesEnabled(t.owned.includes("table4"),t.owned.includes("window")),e.setDecor(t.owned.filter(n=>{var s;return((s=cs.find(r=>r.id===n))==null?void 0:s.cat)==="decor"}),t.owned.includes("cushions")),this.cubby.setStyle(t.style),this.aura.on=t.day>=3,e.aura.root.visible=this.aura.on,this.cubby.kairo.visible=t.day>=4,this.vibe.on=t.day>=6,e.vibe.root.visible=this.vibe.on,Nt.dj=this.vibe.on,Nt.raga=this.map==="india"}cozy(){return this.save.owned.reduce((t,e)=>{var n;return t+(((n=cs.find(s=>s.id===e))==null?void 0:n.cozy)??0)},0)}maxSpeed(){return(this.save.owned.includes("wheels")?1.15:.92)*(this.dash?1.55:1)}pocketCap(){return this.save.owned.includes("pocket")?4:2}startDay(){const t=eo(this.day,this.map);this.clock=0,this.running=!0,this.closing=!1,this.spawnT=2.5,this.stats={served:0,sales:0,tips:0,bonus:0,hearts:0,happy:0,grumpy:0,spills:0,perfect:0,arts:0,bestCombo:0,customers:0},this.world.setWeather(t.weather??"none"),Nt.setRain(t.weather==="rain"),Nt.mood=t.weather==="rain"?"rain":"day",this.regularsToday=this.regs().filter(e=>e.day<=this.day).map(e=>({reg:e,at:as(.08,.7),done:!1})),this.applySave(),this.pos.set(3,.2),this.yaw=.55,this.ui.hud(!0),this.updateHud(),this.spawn(void 0,!0),this.monaT=0,this.ui.stamps(0),this.guide(),Nt.chirin(),this.say("happy",1.5)}endDay(){this.running=!1,this.ui.hud(!1),this.cancelGrip(),this.timers=[],this.reach=[0,0],this.auraClaim.clear(),this.combo=this.comboT=this.listenT=0;const t=this.stats,e=t.happy/Math.max(1,t.happy+t.grumpy);let n=Math.max(1,Math.round(1+4*e*Math.min(1,t.served/6)));t.served===0&&(n=1),this.save.stars[this.day]=Math.max(this.save.stars[this.day]??0,n);for(const r of this.custs)this.removeCust(r);this.custs=[],this.tickets=[],this.slotItems.forEach((r,a)=>{r&&this.clearSlot(a)}),this.hands.forEach((r,a)=>{r&&this.dropHeld(a)}),this.pocket.forEach(r=>this.cubby.pocketAnchor.remove(r.it.g)),this.pocket=[];for(const r of this.world.tables)this.clearDirty(r);this.panda.carry&&(this.panda.carry.it.g.removeFromParent(),this.panda.carry=null),this.panda.task=null,this.vibe.carry&&(this.vibe.carry.it.g.removeFromParent(),this.vibe.carry=null),this.vibe.task=null,this.aura.task=null,this.aura.load.forEach(r=>r.it.g.removeFromParent()),this.aura.load=[],this.path=[],this.action=null,this.busy=0;const s=this.day;this.save.day++,this.save.served+=t.served,ai(this.save),this.ui.summary(s,t,n,()=>this.night())}night(){const t=this.save.letters.filter(n=>!this.save.lettersRead.includes(n)),e=()=>{var l;const n=t.shift();if(!n){this.ui.shop(this.save,this,()=>this.morning(),c=>this.onMove(c));return}const[s,r]=n.split(":"),a=il.find(c=>c.id===s),o=+r==1?_v[s]:void 0;o&&!this.save.owned.includes(o)&&(this.save.owned.push(o),((l=cs.find(c=>c.id===o))==null?void 0:l.cat)==="style"&&!this.save.style.includes(o)&&this.save.style.push(o)),this.save.lettersRead.push(n),ai(this.save),this.applySave(),this.ui.letter(a,mv[s][+r],o?cs.find(c=>c.id===o).name:void 0,e)};e()}morning(){const t=this.day,e=[];t>=2&&!this.save.menu.includes(Xs[this.map])&&(this.save.menu.push(Xs[this.map]),e.push("New menu: "+ue[Xs[this.map]].name)),t===3&&e.push("Aura joined the staff! She clears the dirty tables."),t===4&&e.push("Kairo is now clipped to Cubby's pocket: serve in a row for combos!"),t===6&&e.push("VibeBot joined as barista and DJ: drinks are made in parallel.");for(const s of this.regs())s.day===t&&e.push(`New regular: ${s.name} (${s.jp})`);const n=Nl.filter(s=>s.day===t&&s.cost>0&&nl(s.id)===this.map).map(s=>s.name);n.length&&e.push("In the shop: "+n.join(", ")),ai(this.save),this.applySave(),this.ui.morning(t,eo(t,this.map),e,()=>this.startDay(),this.map)}tap(t,e,n){if(!(!this.running||this.gripCtx||this.selfie||this.latte)){if(Nt.click(),t==="table"){const s=this.world.tables[e];s.enabled&&this.setAction({type:"table",t:s})}else if(t==="slot")this.slotItems[e]?this.setAction({type:"slot",i:e}):this.hands.some(s=>s==null?void 0:s.dishes)?this.setAction({type:"bin"}):this.ui.toast("This coaster is empty");else if(t==="bin")this.setAction({type:"bin"});else if(t==="neko")this.setAction({type:"neko"});else if(t==="dot")this.setAction({type:"dot"});else if(t==="floor"&&n){if(n.z<-1.6&&n.x<-.3&&this.hands.some(s=>s==null?void 0:s.dishes))return this.setAction({type:"bin"});this.setAction({type:"move",x:n.x,z:n.z})}}}setAction(t){this.action=t,this.faceYaw=null;let e=0,n=0;t.type==="move"?(e=t.x,n=t.z):t.type==="table"?[e,n]=this.servicePoint(t.t):t.type==="slot"?(e=this.world.slots[t.i].x,n=-1.42):t.type==="bin"?(e=-.75,n=-1.42):t.type==="neko"?(e=-2.85,n=-.75):t.type==="dot"&&(e=this.dot.x-.5,n=this.dot.z);const s=this.world.grid.find(this.pos.x,this.pos.y,e,n);if(this.path=s.slice(1),!this.path.length){const[r,a]=this.world.grid.nearestFree(e,n),[o,l]=this.world.grid.center(r,a);if(Math.hypot(o-this.pos.x,l-this.pos.y)>this.world.grid.cell){this.action=null,this.ui.toast("No clear path here");return}}this.ui.marker(e,n)}servicePoint(t){if(t.window)return[-2.1,t.z];let e=[t.x,t.z+.85],n=1e9;for(let s=0;s<12;s++){const r=s/12*Math.PI*2,a=t.x+Math.sin(r)*.82,o=t.z+Math.cos(r)*.82;if(!this.world.grid.freeAt(a,o))continue;const l=Math.hypot(a-this.pos.x,o-this.pos.y)+(Math.abs(Math.sin(r))>.8?.6:0);l<n&&(n=l,e=[a,o])}return e}arrive(){const t=this.action;this.action=null;const e=(n,s)=>this.faceYaw=Math.atan2(n-this.pos.x,s-this.pos.y);t.type==="table"?(e(t.t.x,t.t.z),this.atTable(t.t)):t.type==="slot"?(this.faceYaw=Math.PI,this.atSlot(t.i)):t.type==="bin"?(this.faceYaw=Math.PI,this.atBin()):t.type==="neko"?(e(-3.5,-1),this.setBusy(1,"boop"),this.reach[0]=1,this.later(()=>{this.reach[0]=0},600),Nt.purr(),this.say("heart",1.5),this.ui.popupWorld(new D(-3.5,.9,-1),"♥","pop-heart"),this.world.neko.body.scale.set(1.15,.85,1.15)):t.type==="dot"&&(e(this.dot.x,this.dot.z),this.dot.hop=1,Nt.beep("dot"),this.say("happy",1.2))}later(t,e){this.timers.push({t:e/1e3,fn:t})}atTable(t){const e=this.custs.filter(s=>s.table===t&&s.state!=="leave"&&s.state!=="gone"&&s.state!=="arrive"&&s.state!=="toSeat");let n=!1;for(const s of e)if(s.state==="waitFood")for(const r of[...s.order]){const a=this.hands.findIndex(l=>l&&l.id===r);let o=null;if(a>=0)o=this.hands[a],this.hands[a]=null,this.reach[a]=1;else{const l=this.pocket.findIndex(c=>c.id===r);l>=0&&(o=this.pocket.splice(l,1)[0],this.reach[1]=1)}o&&(s.order.splice(s.order.indexOf(r),1),this.giveTo(s,o),n=!0)}if(n&&(this.later(()=>{this.reach=[0,0]},650),this.layoutPocket(),this.updateHud()),e.some(s=>s.state==="want")){this.setBusy(1.25,"listen"),this.listenT=1.25,Nt.beep("cubby"),this.later(()=>{for(const s of e)s.state==="want"&&this.takeOrder(s)},1100);return}if(n){this.setBusy(.7,"serve");return}if(t.dirty&&!e.length){const s=this.hands.findIndex(o=>!o);if(s<0){this.ui.toast("Hands full! Free a hand to clear dishes.");return}const r=ls("dishes"),a={id:"dishes",it:r,q:1,dishes:!0};this.hands[s]=a,this.cubby.arms[s].hand.add(r.g),r.g.scale.setScalar(os/qs),this.clearDirty(t),this.reach[s]=1,this.later(()=>this.reach[s]=0,500),this.setBusy(.6,"bus"),Nt.pop(),this.updateHud();return}e.some(s=>s.state==="waitFood")&&(this.say("focus",1),this.ui.toast("Bring their order from the counter!"))}takeOrder(t){var l;const e=this.save.menu.filter(c=>ue[c]&&nl(c)===this.map),n=this.day>=2&&Math.random()<.42?2:1,s=[],r=t.reg?t.reg.favs.filter(c=>e.includes(c)):[],a=e.filter(c=>ue[c].kind==="drink"),o=e.filter(c=>ue[c].kind==="food");for(let c=0;c<n;c++){let h;r.length&&Math.random()<.7?h=Tn(r):c===0&&a.length?h=Tn(a):h=Tn(o.length?o:a),c===1&&s[0]===h&&(h=Tn(e)),s.push(h)}if(((l=t.reg)==null?void 0:l.id)==="pixo"&&e.length>=3){s.length=0;for(let c=0;c<3;c++)s.push(Tn(e))}t.order=s,t.state="waitFood",t.patience=Math.min(1,t.patience+.35),t.rate*=.75,Nt.ding();for(const c of s)this.tickets.push({id:c,station:ue[c].station??"food"});this.monaT=0}giveTo(t,e){const n=t.table;e.it.g.removeFromParent(),this.world.scene.add(e.it.g);const s=t.got.length,r=t.seat?1:-1,a=n.window?n.x+.48+s%2*.18:n.x+r*(s===2?.015:.17),o=n.window?n.z+r*(s===2?.05:.183):n.z+(s===0?-.077:s===1?.165:.043);e.it.g.position.set(a,n.window?.65:.714,o),e.it.g.rotation.set(0,.22,0),e.it.g.scale.setScalar(os),t.got.push(e),Nt.pon();const l=ue[e.id],c=e.q,h=this.cubby.kairo.visible?this.bumpCombo():0;let u=Math.round((2+t.patience*4)*c*(1+h*.1)+(e.art?e.art*4:0)+this.cozy()*.3);["cocoa","matcha","chai","filtercoffee"].includes(l.id)&&this.world.weather==="rain"&&(u+=3),t.tip+=u,t.mood+=c,this.stats.sales+=l.price,this.stats.served++,this.save.coins+=l.price,this.updateHud(),this.ui.popupWorld(new D(t.x,1.3,t.z),c>.95?e.art?"So cute!! ✨":"Yay! ✨":c>.7?"Thank you!":"Hmm… it's okay","pop-say"),t.order.length===0&&(t.state="eating",t.t=0),this.say(c>.9?"happy":"shy",1.2)}bumpCombo(){return this.combo=this.comboT>0?this.combo+1:1,this.comboT=11,this.stats.bestCombo=Math.max(this.stats.bestCombo,this.combo),this.combo>=2&&(Nt.heart(),this.ui.toast(`Combo ×${this.combo}! Kairo cheers ♪`)),this.combo-1}atSlot(t){const e=this.slotItems[t];if(!e){this.ui.toast("Nothing ready here yet.");return}const n=ue[e.held.id],s=this.hands.findIndex(o=>!o),r=s<0&&n.small&&this.pocket.length<this.pocketCap();if(s<0&&!r){this.ui.toast(n.small?"Hands and pocket are full!":"Both hands are full!"),this.say("sad",1);return}if(this.save.settings.autoGrip){this.finishGrip(t,(n.grip[0]+n.grip[1])/2);return}const a=[n.grip[0],n.grip[1]];this.save.owned.includes("assist")&&(a[0]=Math.max(.05,a[0]-.07),a[1]=Math.min(.98,a[1]+.07)),this.gripCtx={slot:t,p:0,holding:!1,band:a},this.ui.showGrip(e.held.id,a)}cancelGrip(){this.gripCtx=null,this.ui.hideGrip()}squeeze(t){const e=this.gripCtx;!e||e.holding===t||(e.holding=t,t?this.ui.setGrip(0,"Hold…"):this.finishGrip(e.slot,e.p))}finishGrip(t,e){var c;const n=this.slotItems[t];if(!n)return this.cancelGrip();const s=ue[n.held.id],r=((c=this.gripCtx)==null?void 0:c.band)??s.grip;if(this.gripCtx&&e<r[0]&&!this.save.settings.autoGrip){this.gripCtx.p=0,this.ui.setGrip(0,"Too soft · Hold a little longer"),Nt.slip(),this.say("wow",.6);return}this.cancelGrip();const a=this.hands.findIndex(h=>!h),o=a>=0?a:1;this.reach[o]=1,this.later(()=>this.reach[o]=0,500);const l=n.held;this.clearSlot(t,!1),e>r[1]&&!this.save.settings.autoGrip?(Nt.squish(),l.q=Math.min(l.q,s.kind==="drink"?.75:.65),s.kind==="drink"?(l.it.fill=.7,this.setFill(l)):l.it.g.scale.y*=.8,this.stats.spills++,this.ui.popupWorld(new D(this.world.slots[t].x,1.3,-1.98),"Squish! Too hard","pop-bad"),this.say("shy",1)):(Nt.pop(),this.stats.perfect++,this.ui.popupWorld(new D(this.world.slots[t].x,1.3,-1.98),"Just right ✨","pop-good")),a>=0?(this.hands[a]=l,this.cubby.arms[a].hand.add(l.it.g),l.it.g.position.set(0,-.005,0),l.it.g.scale.setScalar(os/qs*(l.it.g.scale.y<os*.9?.8:1))):(this.pocket.push(l),this.cubby.pocketAnchor.add(l.it.g),this.layoutPocket()),this.setBusy(.45,"pick"),this.updateHud()}layoutPocket(){this.pocket.forEach((t,e)=>{t.it.g.position.set(-.07+e*.05,-.04,e%2*.02),t.it.g.rotation.set(0,0,0),t.it.g.scale.setScalar(os/qs*.75)})}atBin(){let t=!1;this.hands.forEach((e,n)=>{e!=null&&e.dishes&&(e.it.g.removeFromParent(),this.hands[n]=null,this.reach[n]=1,t=!0)}),t&&(Nt.pop(),this.setBusy(.5,"drop"),this.later(()=>this.reach=[0,0],450),this.ui.popupWorld(new D(-.75,1.3,-2.1),"Clean! ✨","pop-good"),this.updateHud())}dropHeld(t){const e=this.hands[t];e&&(e.it.g.removeFromParent(),this.hands[t]=null)}setBusy(t,e){this.busy=t,this.busyLabel=e}clearSlot(t,e=!0){var s;const n=this.slotItems[t];n&&(e&&n.held.it.g.removeFromParent(),(s=n.artBtn)==null||s.remove(),this.slotItems[t]=null,this.monaT=0)}setFill(t){const e=t.it.liquid;if(!e)return;const n=Math.max(.15,t.it.fill);e.geometry.type==="CircleGeometry"?e.position.y=.022+.033*n:e.scale.y=n}async doLatte(t){var s;const e=this.slotItems[t];if(!e||this.latte||this.gripCtx||this.selfie||!this.running)return;this.latte=!0;const n=await this.ui.latteArt();this.latte=!1,n&&(Vg(e.held.it,n.strokes),e.held.art=n.score,(s=e.artBtn)==null||s.remove(),e.artBtn=void 0,this.stats.arts++,n.score>.6&&(Nt.heart(),this.stats.hearts++,this.save.heartsTotal++))}spawn(t,e=!1){const n=this.world.tables.filter(o=>o.enabled&&!o.dirty&&o.seats.every(l=>!l.taken));if(!n.length)return!1;const s=e?n[0]:Tn(n),r=e?1:t?t.party??1:Math.random()<.3?2:1;let a=null;for(let o=0;o<r;o++){const l=this.map==="india",c=t?o&&t.look2?t.look2:{...t.look,acc:t.id==="pengwin"?["scarf"]:t.look.acc,outfit:t.id==="pengwin"?o?12573170:16173520:t.look.outfit}:(()=>{const f=Tn(l?fv:uv);return{kind:f,fur:mh[f][0],fur2:mh[f][1],outfit:Tn(l?gh:pv),outfit2:l?Tn(gh):void 0,acc:l?Tn(dv):void 0}})(),h=new gu(c,(t?1.05:as(.92,1.02))*qs);this.world.scene.add(h.root);const u={uid:this.nextUid++,look:c,reg:t,a:h,state:"arrive",table:s,seat:o,x:13+o*.6,z:l?3.18:4.9,yaw:-Math.PI/2,path:[[6.2,l?3.28:4.4],[6,.8],[4.6,.8],[3.4,.8+o*.2]],patience:1,rate:1/(55*((t==null?void 0:t.patience)??as(.85,1.25))*(this.save.owned.includes("cushions")?1.25:1)*(this.vibe.on?1.1:1)*(1+this.cozy()*.03)),order:[],got:[],t:0,bubble:this.ui.bubble(),mood:0,tip:0};if(e){const f=s.seats[o];u.state="want",u.x=f.x,u.z=f.z,u.yaw=f.face,u.path=[],h.root.position.set(u.x,.42,u.z),h.root.rotation.y=u.yaw}u.bubble.onclick=()=>this.guestTap(u),s.seats[o].taken=u,a?(u.party=a,a.party=u):a=u,this.custs.push(u),this.stats.customers++}return!0}removeCust(t){t.a.root.removeFromParent(),t.bubble.remove(),t.got.forEach(e=>e.it.g.removeFromParent()),t.table.seats[t.seat].taken===t&&(t.table.seats[t.seat].taken=null),t.state="gone"}makeDirty(t){if(t.dirty)return;const e=new et;this.world.scene.add(e);for(const n of t.seats){const s=ls("dishes");s.g.position.set(t.window?t.x:t.x+(n.x-t.x)*.45,t.window?.66:.71,t.window?n.z*.4+t.z*.6:t.z),e.add(s.g)}t.dirty=e}clearDirty(t){t.dirty&&(t.dirty.removeFromParent(),t.dirty=null)}leave(t,e){t.state="leave",t.got.forEach(l=>l.it.g.removeFromParent()),t.got=[],t.bubble.style.display="none";const n=t.table.seats[t.seat];n.taken=null,t.table.seats.every(l=>!l.taken)&&this.makeDirty(t.table),t.order.length&&this.cancelUnserved(t);const[s,r]=this.approach(t.table,t.seat);t.x=s,t.z=r;const a=this.map==="india";t.path=[...this.world.custGrid.find(s,r,3.4,.8).slice(1),[4.6,.8],[6,.8],[6.2,a?3.28:4.4],[14,a?3.18:4.9]];const o=new D(t.x,1.3,t.z);if(e){const l=Math.round(t.tip);this.stats.tips+=l,this.stats.happy++,this.stats.hearts++,this.save.heartsTotal++;const c=this.stats.happy%si===0?Qs:0;if(this.stats.bonus+=c,this.save.coins+=l+c,this.ui.stamps(this.stats.happy),c&&(Nt.chirin(),this.ui.toast(`Stamp card full! +¥${c}`)),Nt.coin(),this.ui.popupWorld(o,`+¥${l} tip`,"pop-coin"),this.later(()=>{Nt.heart(),this.ui.popupWorld(o.clone().setY(1.6),"♥","pop-heart")},350),t.reg){const h=(this.save.friends[t.reg.id]??0)+1;if(this.save.friends[t.reg.id]=h,h===3||h===6){const u=`${t.reg.id}:${h===3?0:1}`;this.save.letters.includes(u)||(this.save.letters.push(u),this.ui.toast(`💌 ${t.reg.name} will write you a letter tonight!`))}}}else this.stats.grumpy++,Nt.sad(),this.ui.popupWorld(o,"Too slow… 💧","pop-bad");this.updateHud()}approach(t,e){const n=t.seats[e];return t.window?[-2.65,n.z]:[n.x,n.z+.5]}update(t){if(this.latte)return;if(this.gripCtx){const n=this.gripCtx;if(this.save.settings.autoGrip)return this.finishGrip(n.slot,(n.band[0]+n.band[1])/2);n.holding&&(n.p=Math.min(1,n.p+t*.78),this.ui.setGrip(n.p,n.p<n.band[0]?"Hold…":n.p<=n.band[1]?"Release now!":"Too tight!"),this.cubby.grip(Math.max(0,this.hands.findIndex(s=>!s)),n.p));return}this.time+=t;const e=this.world;if(this.timers.length){for(const s of this.timers)s.t-=t;const n=this.timers.filter(s=>s.t<=0);this.timers=this.timers.filter(s=>s.t>0),n.forEach(s=>s.fn())}if(this.running){this.closing||(this.clock+=t,this.clock>=vh&&(this.closing=!0,this.ui.toast("Closing time ~ the last customers are finishing up 🌙")));const n=eo(this.day,this.map),s=Math.min(1,this.clock/vh);if(e.setTime(s*.92+(this.closing?.08:0)),Nt.mood=n.weather==="rain"?"rain":s>.7?"evening":"day",!this.closing&&s<.9){this.spawnT-=t*(n.rush&&s>.35&&s<.6?1.8:1)*(n.weather==="rain"?.8:1);for(const r of this.regularsToday)!r.done&&s>r.at&&this.spawn(r.reg)&&(r.done=!0,Nt.chirin(),this.ui.toast(`${r.reg.name} is here! ♪`));this.spawnT<=0&&(this.spawnT=n.spawn*as(.7,1.3)*(this.day===1&&this.clock<30?.6:1),this.spawn()&&Nt.chirin())}if(this.closing&&this.custs.every(r=>r.state==="gone"||r.state==="leave"))return this.endDay();this.updateCusts(t),this.updateKitchen(t),this.updateAura(t),this.updateDot(t),this.comboT>0&&(this.comboT-=t,this.comboT<=0&&(this.combo=0)),this.ui.setClock(this.day,s,n.weather),this.ui.setCombo(this.cubby.kairo.visible?this.combo:0,this.comboT/11),this.updateMona()}this.updateCubby(t),this.animStaff(t),this.running&&this.guide()}updateCubby(t){var u;const e=this.cubby;if(this.busy>0)this.busy-=t,this.speed=Math.max(0,this.speed-t*4);else if(this.action&&!this.path.length)this.speed=0,this.arrive();else if(this.path.length){const[f,d]=this.path[0],m=f-this.pos.x,M=d-this.pos.y,g=Math.hypot(m,M),p=this.path.length===1;if(g<(p?.07:.18))this.path.shift(),this.path.length||(this.speed=0,this.action&&this.arrive());else{const b=Math.atan2(m,M),S=qr(this.yaw,b),y=Math.sign(S)*Math.min(Math.abs(S),t*5.2);this.yawRate=y/t,this.yaw+=y;const L=this.dash?3.4:2;let R=Math.abs(S)>.7?0:this.maxSpeed()*Math.max(0,Math.cos(S));p&&(R=Math.min(R,Math.max(.25,g*2.2)));const P=this.speed;this.speed+=Math.sign(R-this.speed)*Math.min(Math.abs(R-this.speed),L*t),this.linAcc=(this.speed-P)/t,this.pos.x+=Math.sin(this.yaw)*this.speed*t,this.pos.y+=Math.cos(this.yaw)*this.speed*t}}else if(this.speed=Math.max(0,this.speed-t*3),this.yawRate=0,this.linAcc=0,this.faceYaw!==null){const f=qr(this.yaw,this.faceYaw);this.yaw+=Math.sign(f)*Math.min(Math.abs(f),t*5),Math.abs(f)<.01&&(this.faceYaw=null)}const n=this.hands.some(f=>{var d;return f&&((d=ue[f.id])==null?void 0:d.kind)==="drink"}),s=Math.abs(this.linAcc??0)*.17+Math.abs(this.yawRate)*this.speed*.14;if(this.slosh+=(s-this.slosh)*Math.min(1,t*5),n&&this.slosh>.42){for(const f of this.hands)if(f&&((u=ue[f.id])==null?void 0:u.kind)==="drink"){const d=(ue[f.id].spill??1)*(this.slosh-.42)*.9*t;f.it.fill-=d,f.q=Math.max(.3,Math.min(f.q,.4+f.it.fill*.6)),this.setFill(f),Math.random()<t*8&&this.ui.drip(this.handWorld(this.hands.indexOf(f)))}this.spillWarned||(this.spillWarned=!0,this.stats.spills++,this.ui.toast("Careful! Drinks slosh when you rush or turn sharply."),this.say("wow",.8))}else this.slosh<.2&&(this.spillWarned=!1);this.ui.setWobble(n?Math.min(1,this.slosh/.6):null),e.root.position.set(this.pos.x,.06,this.pos.y),e.root.rotation.y=this.yaw;const r=Cn.clamp(-(this.linAcc??0)*.035,-.12,.12);e.tilt.rotation.x+=(r+Math.sin(this.time*9)*this.slosh*.03-e.tilt.rotation.x)*Math.min(1,t*8),e.tilt.rotation.z+=(-this.yawRate*this.speed*.03-e.tilt.rotation.z)*Math.min(1,t*6),e.tilt.position.y=this.speed>.05?Math.abs(Math.sin(this.time*14))*.006:Math.sin(this.time*2)*.003;for(const f of e.wheels)f.rotation.x+=this.speed*t/.07;for(let f=0;f<2;f++){const d=this.hands[f],m=this.reach[f];let M=d?.75:.12,g=d?1.15:.55;this.selfie&&f===1&&(M=2,g=1.2),m&&(M=1.25,g=.35);const p=e.arms[f],b=-p.sh.rotation.x,S=-p.el.rotation.x;e.setArm(f,b+(M-b)*Math.min(1,t*10),S+(g-S)*Math.min(1,t*10),0,d||this.selfie?.06:.12),this.gripCtx||e.grip(f,d?.75:.1),d&&(p.hand.getWorldQuaternion(_h),xh.setFromAxisAngle(new D(0,1,0),this.yaw),d.it.g.quaternion.copy(_h.invert().multiply(xh)),d.it.g.position.set(0,-.005,0))}this.listenT>0&&(this.listenT-=t);const a=this.listenT>0?1:0;e.setListen(a*(.6+.4*Math.sin(this.time*12)));const o=a?.28:this.selfie?-.12:Math.sin(this.time*.7)*.04;e.headPivot.rotation.z+=(o-e.headPivot.rotation.z)*Math.min(1,t*6);const l=this.selfie?-.12:a?-.23:-.31;e.headPivot.rotation.x+=(l-e.headPivot.rotation.x)*Math.min(1,t*6);let c="open";this.eyesOverride?(this.eyesOverride.t-=t,c=this.eyesOverride.e,this.eyesOverride.t<=0&&(this.eyesOverride=null)):a?c="up":this.selfie?c="happy":this.gripCtx?c="focus":n&&this.slosh>.42&&(c="wow"),this.blinkT-=t,this.blinkT<0&&(c==="open"&&(c="blink"),this.blinkT<-.12&&(this.blinkT=as(2.5,5)));const h=this.path.length?0:Math.sin(this.time*.5)*.6;(e.face.mode!==c||this.lastLook!==Math.round(h*4))&&(e.face.draw(c,h,0),this.lastLook=Math.round(h*4)),e.phone.visible=this.selfie}say(t,e){this.eyesOverride={e:t,t:e}}handWorld(t){const e=new D;return this.cubby.arms[t].hand.getWorldPosition(e),e}updateCusts(t){var e;for(const n of this.custs){if(n.state==="gone")continue;n.t+=t;const s=n.a;if(n.state==="arrive"||n.state==="toSeat"||n.state==="leave"){if(s.head.rotation.y=0,s.head.rotation.x=-.16,n.path.length){const[a,o]=n.path[0],l=a-n.x,c=o-n.z,h=Math.hypot(l,c),u=1.05*t;h<.06?n.path.shift():(n.x+=l/h*Math.min(u,h),n.z+=c/h*Math.min(u,h),n.yaw=Math.atan2(l,c))}else if(n.state==="arrive"){n.state="toSeat";const[a,o]=this.approach(n.table,n.seat);n.path=[...this.world.custGrid.find(n.x,n.z,a,o).slice(1),[a,o]],n.seat===0&&(this.dot.target={x:a+.4,z:o+.3},this.dot.busy=4,Nt.beep("dot"))}else if(n.state==="toSeat"){const a=n.table.seats[n.seat];n.x=a.x,n.z=a.z,n.yaw=a.face,n.state="browse",n.t=0}else if(n.state==="leave"){this.removeCust(n);continue}s.root.position.set(n.x,.06+Math.abs(Math.sin(n.t*9))*.05,n.z),s.root.rotation.y=n.yaw,s.feet[0].position.z=.03+Math.sin(n.t*9)*.03,s.feet[1].position.z=.03-Math.sin(n.t*9)*.03,s.body.rotation.z=Math.sin(n.t*9)*.06}else{const a=n.table.seats[n.seat];if(s.root.position.set(a.x,n.table.window?.46:.42,a.z),s.root.rotation.y=a.face,s.body.rotation.z=0,n.state!=="eating"&&(s.head.rotation.x=-.26+.038*Math.sin(n.t*2.6),s.head.rotation.y=(n.seat?1:-1)*(.49+.11*Math.sin(n.t*1.4))),n.state==="browse")n.t>as(2.2,2.6)+n.seat*.4&&(n.state="want",n.t=0,Nt.pop());else if(n.state==="want"||n.state==="waitFood"){if(n.patience-=n.rate*t*(this.closing?.6:1),n.patience<=0){this.leave(n,!1),n.party&&n.party.state!=="leave"&&n.party.state!=="gone"&&this.leave(n.party,!1);continue}}else if(n.state==="eating"){s.head.rotation.x=Math.sin(n.t*6)*.08;for(const o of s.arms)o.rotation.x=-.6+Math.sin(n.t*6)*.2;if(n.t>(((e=n.reg)==null?void 0:e.id)==="usagi"?10:7)){s.head.rotation.x=0;for(const o of s.arms)o.rotation.x=0;n.mood/=Math.max(1,n.got.length),this.leave(n,!0);continue}}s.body.position.y=Math.sin(n.t*2+n.uid)*.01}this.updateBubble(n)}this.custs=this.custs.filter(n=>n.state!=="gone")}updateBubble(t){const e=t.bubble;let n="",s="",r="";if(t.state==="browse")n='<span class="b-emoji">📖</span>',s="soft";else if(t.state==="want")n='<span class="b-bang">!</span>',s="want",r="Take order";else if(t.state==="waitFood"){const l=this.matchingItem(t),c=this.readySlot(t);n=t.order.map(h=>`<img alt="" src="${this.ui.icon(h)}">`).join(""),l?(s="deliver",r="Serve "+ue[l].name,n+="<strong>✓</strong>"):c>=0?(s="ready",r="Pick up from coaster "+(c+1),n+=`<strong>${c+1}</strong>`):r="Preparing "+t.order.map(h=>ue[h].name).join(" and ")}else t.state==="eating"&&(n='<span class="b-emoji">♪</span>',s="soft");t.reg&&(t.state==="want"||t.state==="browse")&&(n=`<span class="b-name">${t.reg.name}</span>`+n);const a=t.state+r+t.order.join(",");e.dataset.k!==a&&(e.dataset.k=a,e.innerHTML=n+(r?'<i class="pat"><b></b></i>':""),e.className="bubble "+s,e.disabled=!r,e.title=r,e.setAttribute("aria-label",r+" · Table "+(t.table.id+1)));const o=e.querySelector(".pat b");o&&(o.style.width=Math.max(0,t.patience*100)+"%",o.style.background=t.patience>.5?"#9fd28a":t.patience>.25?"#f5c86a":"#f2899e"),e.style.display=n?"":"none",n&&this.ui.place(e,new D(t.x,t.state==="arrive"||t.state==="toSeat"||t.state==="leave"?1.2:1.55,t.z))}updateKitchen(t){const e=c=>(c==="food"&&this.save.owned.includes("kitchen")?.7:1)*(this.day===1?.85:1),n=()=>this.slotItems.findIndex(c=>!c),s=c=>{const h=n();if(h<0)return!1;const u=c.it.g.parent===this.world.panda.hand?c.it.g.getWorldPosition(new D):void 0,f=this.world.slots[h];this.world.scene.add(c.it.g),c.it.g.position.set(f.x,.96,f.z),c.it.g.quaternion.identity();const d={held:c,slot:h,from:u,placedAt:this.time};return ue[c.id].art&&(d.artBtn=this.ui.artButton(()=>this.doLatte(h))),this.slotItems[h]=d,this.monaT=0,Nt.ding(),this.ui.popupWorld(new D(f.x,1.25,f.z),"Ready!","pop-good"),!0},r=this.panda;if(!r.task&&!r.carry){const c=this.tickets.findIndex(h=>h.station==="food"||!this.vibe.on);if(c>=0){const h=this.tickets.splice(c,1)[0],u=h.station==="drink"?-1.4:h.id==="shortcake"?-3.4:-3.1;r.task={tk:h,t:0,dur:ue[h.id].prep*e(h.station),phase:"go",x:u}}}if(r.task){const c=r.task;if(c.phase==="go"){const h=c.x-r.x;r.x+=Math.sign(h)*Math.min(Math.abs(h),t*1.4),Math.abs(h)<.02&&(c.phase="cook",Nt.beep("panda"))}else if(c.phase==="cook"&&(c.t+=t,c.t>=c.dur)){const h=ls(c.tk.id);r.carry={id:c.tk.id,it:h,q:1},this.world.panda.hand.add(h.g),h.g.position.set(0,0,0),r.task=null}}if(r.carry&&n()<0){const c=new Set(this.custs.filter(u=>u.state==="waitFood").flatMap(u=>u.order)),h=this.slotItems.findIndex(u=>u&&!c.has(u.held.id));h>=0&&(this.clearSlot(h),this.ui.popupWorld(new D(this.world.slots[h].x,1.3,-1.98),"Panda ate it 🐼","pop-say"))}if(r.carry){const c=n(),u=(c>=0?this.world.slots[c].x:-2.2)-r.x;r.x+=Math.sign(u)*Math.min(Math.abs(u),t*1.4),Math.abs(u)<.03&&c>=0&&s(r.carry)&&(r.carry=null)}const a=this.vibe;if(a.on){if(!a.task&&!a.carry){const c=this.tickets.findIndex(h=>h.station==="drink");if(c>=0){const h=this.tickets.splice(c,1)[0];a.task={tk:h,t:0,dur:ue[h.id].prep*.8,phase:"cook"},Nt.beep("vibe")}}if(a.task&&(a.task.t+=t,a.task.t>=a.task.dur)){const c=ls(a.task.tk.id);a.carry={id:a.task.tk.id,it:c,q:1},a.task=null}a.carry&&s(a.carry)&&(a.carry=null)}const o=this.world.panda,l=r.task||r.carry?Cn.clamp(r.x,-2.63,-1.72):-2.2;o.root.position.x=Cn.damp(o.root.position.x,l,11,t);for(const c of this.slotItems){if(!(c!=null&&c.from))continue;const h=Cn.smoothstep(this.time-c.placedAt,0,.27),u=this.world.slots[c.slot],f=c.held.it.g.position.set(u.x,.96,u.z).lerp(c.from,1-h);f.y+=.064*Math.sin(Math.PI*h),h===1&&(c.from=void 0)}this.slotItems.forEach(c=>{c!=null&&c.artBtn&&this.ui.place(c.artBtn,new D(this.world.slots[c.slot].x,1.32,-1.98))})}updateAura(t){const e=this.aura,n=this.world;if(!e.on)return;if(!e.task){const r=n.tables.find(a=>a.dirty&&!a.seats.some(o=>o.taken)&&!this.auraClaim.has(a.id));if(r){this.auraClaim.add(r.id);const[a,o]=this.servicePoint(r);e.path=n.grid.find(e.x,e.z,a,o).slice(1),e.task={t:r,phase:"go",time:0},Nt.beep("aura")}}const s=()=>{if(!e.path.length)return!0;const[r,a]=e.path[0],o=r-e.x,l=a-e.z,c=Math.hypot(o,l);if(c<.08)return e.path.shift(),!e.path.length;e.yaw=Math.atan2(o,l);const h=.8*t;return e.x+=o/c*Math.min(h,c),e.z+=l/c*Math.min(h,c),!1};if(e.task){const r=e.task;if(r.time+=t,r.phase==="go"&&s())r.phase="collect",r.time=0;else if(r.phase==="collect"&&r.time>.8){if(r.t&&r.t.dirty){const a=ls("dishes");n.aura.tray.add(a.g),a.g.position.set(0,.01,0),e.load.push({id:"dishes",it:a,q:1}),this.clearDirty(r.t),Nt.pop()}r.t&&this.auraClaim.delete(r.t.id),r.t=null,r.phase="bin",e.path=n.grid.find(e.x,e.z,-.75,-1.42).slice(1)}else r.phase==="bin"&&s()?(r.phase="drop",r.time=0):r.phase==="drop"&&r.time>.6?(e.load.forEach(a=>a.it.g.removeFromParent()),e.load=[],r.phase="home",e.path=n.grid.find(e.x,e.z,-.3,2.55).slice(1)):r.phase==="home"&&s()&&(e.task=null);r.t&&!r.t.dirty&&r.phase==="go"&&(this.auraClaim.delete(r.t.id),e.task=null,e.path=n.grid.find(e.x,e.z,-.3,2.55).slice(1))}else s();n.aura.root.position.set(e.x,.07,e.z),n.aura.root.rotation.y+=qr(n.aura.root.rotation.y,e.yaw)*Math.min(1,t*6),n.aura.head.position.y=.44+Math.sin(this.time*2)*.02;for(const r of n.aura.wheels)r.rotation.x+=t*(e.path.length?8:0)}updateDot(t){const e=this.dot,n=this.world;if(e.busy>0){e.busy-=t;const o=e.target;if(o){const l=o.x-e.x,c=o.z-e.z,h=Math.hypot(l,c);h>.05&&(e.x+=l/h*Math.min(t*1.6,h),e.z+=c/h*Math.min(t*1.6,h),n.dot.root.rotation.y=Math.atan2(l,c))}e.busy<=0&&(e.target=null)}else{const o=e.home.x-e.x,l=e.home.z-e.z,c=Math.hypot(o,l);c>.05?(e.x+=o/c*Math.min(t*1.2,c),e.z+=l/c*Math.min(t*1.2,c),n.dot.root.rotation.y=Math.atan2(o,l)):n.dot.root.rotation.y+=qr(n.dot.root.rotation.y,-.6)*t*3}const s=e.busy>0||Math.hypot(e.home.x-e.x,e.home.z-e.z)>.06;e.hop>0&&(e.hop-=t*1.5);const r=s?Math.abs(Math.sin(this.time*9))*.12:e.hop>0?Math.sin(e.hop*Math.PI)*.3:Math.abs(Math.sin(this.time*1.5))*.02;n.dot.root.position.set(e.x,.07+r,e.z),n.dot.body.scale.set(1+(r<.02&&s?.1:0),1-(r<.02&&s?.1:0),1),n.dot.petal.rotation.z=.5+Math.sin(this.time*4)*.3;const a=e.hop>0?"happy":s?"open":Math.floor(this.time*.5)%7===0?"blink":"open";n.dot.face.mode!==a&&n.dot.face.draw(a)}animStaff(t){var o,l;const e=this.world,n=e.panda,s=((o=this.panda.task)==null?void 0:o.phase)==="cook",r=Cn.clamp(this.panda.x-n.root.position.x,-.21,.21);if(n.animate(this.time,t,s,!!this.panda.carry,((l=this.panda.task)==null?void 0:l.tk.station)==="drink",r),this.vibe.on){const c=e.vibe;c.head.rotation.z=Math.sin(this.time*4.4)*.12,c.body.position.y=Math.abs(Math.sin(this.time*4.4))*.02,c.armR.rotation.x=this.vibe.task?-1.2+Math.sin(this.time*9)*.3:-.2,c.armL.rotation.x=this.vibe.task?-1:-.1}const a=e.neko;a.body.scale.x+=(1-a.body.scale.x)*t*4,a.body.scale.y+=(1-a.body.scale.y)*t*4,a.body.scale.z+=(1-a.body.scale.z)*t*4,a.head.rotation.z=Math.sin(this.time*.8)*.1;for(const c of a.eyes)c.scale.y=Math.floor(this.time*.4)%3===0?.15:1}updateMona(){var n,s;if((this.monaT=(this.monaT??0)-1)>0)return;this.monaT=20;const t=[];this.slotItems.forEach(r=>{r&&t.push({icon:r.held.id,label:r.slot+1+"   "+ue[r.held.id].jp+"  "+ue[r.held.id].name,ready:!0})});const e=[(n=this.panda.task)==null?void 0:n.tk,(s=this.vibe.task)==null?void 0:s.tk].filter(Boolean);for(const r of[...e,...this.tickets])t.push({icon:r.id,label:ue[r.id].jp+"  "+ue[r.id].name,ready:!1});this.world.drawMona(t,this.combo>=2?"happy":"open")}cancelUnserved(t){for(const e of t.order){const n=this.tickets.findIndex(c=>c.id===e);if(n>=0){this.tickets.splice(n,1);continue}const s=[this.panda,this.vibe].find(c=>{var h;return((h=c.task)==null?void 0:h.tk.id)===e});if(s){s.task=null;continue}const r=[this.panda,this.vibe].find(c=>{var h;return((h=c.carry)==null?void 0:h.id)===e});if(r){r.carry.it.g.removeFromParent(),r.carry=null;continue}const a=this.slotItems.findIndex(c=>(c==null?void 0:c.held.id)===e);if(a>=0){this.clearSlot(a);continue}const o=this.pocket.findIndex(c=>c.id===e);if(o>=0){this.pocket.splice(o,1)[0].it.g.removeFromParent(),this.layoutPocket();continue}const l=this.hands.findIndex(c=>(c==null?void 0:c.id)===e);l>=0&&this.dropHeld(l)}this.monaT=0}matchingItem(t){if(t.state==="waitFood")return t.order.find(e=>this.hands.some(n=>(n==null?void 0:n.id)===e)||this.pocket.some(n=>n.id===e))}readySlot(t){return t.state!=="waitFood"?-1:this.slotItems.findIndex(e=>e&&t.order.includes(e.held.id)&&(this.hands.includes(null)||ue[e.held.id].small&&this.pocket.length<this.pocketCap()))}guestTap(t){if(!this.running||this.gripCtx||this.latte||this.selfie)return;if(t.state==="want"||this.matchingItem(t))return this.tap("table",t.table.id);if(t.state!=="waitFood")return;const e=this.readySlot(t);if(e>=0)return this.tap("slot",e);this.ui.toast(this.hands.includes(null)?"In the kitchen · "+t.order.map(n=>ue[n].name).join(" + "):"Free a hand first")}suggestion(){var r,a,o,l,c;const t=this.custs.filter(h=>h.state==="want"||h.state==="waitFood").sort((h,u)=>h.patience-u.patience);for(const h of t){const u=this.matchingItem(h);if(u)return{label:"Serve table "+(h.table.id+1),detail:ue[u].name,icon:u,action:{type:"table",t:h.table}}}if(this.hands.some(h=>h==null?void 0:h.dishes))return{label:"Drop off dishes",detail:"Blue bin by the counter",icon:"dishes",action:{type:"bin"}};for(const h of t){const u=this.readySlot(h);if(u>=0){const f=this.slotItems[u].held.id;return{label:"Pick up "+ue[f].name,detail:"Coaster "+(u+1)+" · Table "+(h.table.id+1),icon:f,action:{type:"slot",i:u}}}}const e=t.find(h=>h.state==="want");if(e)return{label:"Take order",detail:((r=e.reg)==null?void 0:r.name)??"Table "+(e.table.id+1),icon:"!",action:{type:"table",t:e.table}};const n=this.world.tables.find(h=>h.enabled&&h.dirty);if(n&&!this.aura.on&&this.hands.includes(null))return{label:"Clear table "+(n.id+1),detail:"Collect the dishes",icon:"dishes",action:{type:"table",t:n}};const s=((a=this.panda.task)==null?void 0:a.tk.id)??((o=this.vibe.task)==null?void 0:o.tk.id)??((l=this.panda.carry)==null?void 0:l.id)??((c=t[0])==null?void 0:c.order[0]);if(s){const h=Math.hypot(this.pos.x+2.2,this.pos.y+1.42)>1;return{label:h?"Head to counter":"In the kitchen",detail:ue[s].name,icon:s,action:h?{type:"move",x:-2.2,z:-1.42}:void 0}}return{label:"",detail:""}}guide(){var n;if(this.gripCtx||this.latte||this.selfie||this.busy>0){this.ui.nextStep("","");return}const t=this.action;if(t){const s=t.type==="slot"?(n=this.slotItems[t.i])==null?void 0:n.held:null;t.type==="table"?this.ui.nextStep("On the way","Table "+(t.t.id+1),t.t.dirty?"dishes":void 0):s?this.ui.nextStep("Picking up",ue[s.id].name,s.id):t.type==="bin"?this.ui.nextStep("Returning dishes","Blue bin","dishes"):this.ui.nextStep("","");return}const e=this.suggestion();this.ui.nextStep(e.label,e.detail,e.icon,!!e.action)}followSuggestion(){if(!this.running||this.gripCtx||this.latte||this.selfie||this.action||this.busy>0)return;const t=this.suggestion();t.action&&(Nt.click(),this.setAction(t.action),this.guide())}updateHud(){this.ui.setMoney(this.save.coins,this.save.heartsTotal),this.ui.setHands(this.hands,this.pocket,this.pocketCap())}buy(t){const e=ue[t],n=cs.find(r=>r.id===t),s=e?e.cost:(n==null?void 0:n.cost)??0;return this.save.coins<s?!1:(this.save.coins-=s,e?this.save.menu.push(t):(this.save.owned.push(t),(n==null?void 0:n.cat)==="style"&&this.save.style.push(t)),Nt.coin(),ai(this.save),this.applySave(),!0)}toggleStyle(t){const e=this.save.style,n=e.indexOf(t);n>=0?e.splice(n,1):e.push(t),ai(this.save),this.applySave()}}const bv={play:'<path fill="currentColor" stroke="none" d="M5 4.6Q5 1 8.4 2.8l12 7.3q3 1.9 0 3.8l-12 7.3Q5 23 5 19.4Z"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.75"/>',camera:'<path fill="#ffadb3" d="M2 9q0-3 3-3h2l2-3h6l2 3h2q3 0 3 3v9q0 3-3 3H5q-3 0-3-3z"/><circle cx="12" cy="13" r="4.6" fill="#fff8df"/><path d="M18.8 9h.1"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16" stroke-width="3"/>',dash:'<path fill="#ffca54" d="m14.3 2-11 12h7L9 22 21 9h-8z"/>'},Ys=i=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${bv[i]}</svg>`;function Sv(i,t){const e=`<svg class="sakura" viewBox="-42 -42 84 84" aria-hidden="true">
    ${[0,1,2,3,4].map(n=>`<path transform="rotate(${72*n})" d="M0 2Q-26-14-11-35Q-5-41 0-31Q6-41 12-34Q25-16 0 2" fill="${i?"#ffa831":"#ff9eaf"}"/>`).join("")}
    <circle r="9" fill="#ffcf56"/><circle r="5" fill="#ffe99e"/>
    </svg>`;return`<div class="logo ${i?"india":"japan"}">
      <h1 aria-label="${i?"Nobi Chai Café":"Nobi Café"}">
        <span>Nobi</span><span>${i?"Chai ":""}Café</span>
      </h1>
      ${e}
      <svg class="spark" viewBox="-6 -6 84 94" stroke="#fff8df" stroke-width="7" stroke-linejoin="round" aria-hidden="true" fill="#ffc450">
        <path d="M23 1 Q26 26 44 28 Q26 31 23 56 Q19 31 2 28 Q19 26 23 1"/>
        <path d="M51 44 Q53 60 65 62 Q53 64 51 80 Q48 64 37 62 Q48 60 51 44"/>
      </svg>
      <svg class="steam" viewBox="0 0 90 74" aria-hidden="true" stroke="#fff9e8" fill="none" stroke-width="8" stroke-linecap="round">
        <path d="M16 67Q-2 52 17 35 Q31 23 17 10 M44 59Q33 45 48 31 Q62 18 52 6 M69 63Q60 52 76 37"/>
      </svg>
      <h2>${t}</h2>
    </div>`}function wv(i){const t=i?"#ffce9e":"#aedfeb",e=i?"#699760":"#f586a2",n=i?"#99bf5f":"#ffb6c7";return`<svg viewBox="0 0 200 105" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
    <rect width="200" height="105" fill="${t}"/>
    <circle cx="147" cy="29" r="19" fill="#fff3c4"/>
    <path d="M51 23h36q0-6-9-6c-3-12-20-11-21 0q-7 0-6 6M137 42h58q-2-10-17-10c-5-13-17-11-21 0q-14 0-20 10" fill="#fffae5"/>
    ${i?`<path d="M0 78V46h65V26h15v15h10V24h23v17h18V30h15v24h54v30" fill="#d37d61"/>
      <path d="M90 24q0-7 12-14 11 7 11 14M65 26q0-7 8-12 7 5 7 12M131 30q1-7 8-12 7 6 7 12" fill="#bb6254"/>
      ${[70,91,103,134].map(s=>`<path d="M${s} 44v-9q4-5 7 0v9" fill="#924e46"/>`).join("")}
      <path d="M0 70h200v35H0" fill="#f4ae74"/>
      <path d="M57 88V53h57l22 27v8z" fill="#388875" stroke="#714030" stroke-width="3"/>
      <path d="M57 69V55q0-7 9-7h43q8 0 12 7l10 15z" fill="#ffc13f" stroke="#714030" stroke-width="3"/>
      <path d="M68 55h19v13H68zm25 0h17l9 13H93z" fill="#554d4c"/>
      <g fill="#564039" stroke="#fff1bc" stroke-width="3"><circle cx="72" cy="89" r="8"/><circle cx="122" cy="89" r="8"/></g>`:`<path d="M34 78 100 18h12l66 60" fill="#8099cb"/><path d="M77 39 100 18h12l23 21-17-4-6 6-9-8-10 5-4-4z" fill="#fffdf4"/>
      <path d="M0 60Q48 36 128 64T200 52v53H0" fill="#82b694"/><path d="M0 84h200v21H0" fill="#96d5d6"/>
      <path d="M0 82h200" stroke="#826059" stroke-width="6"/>
      <rect x="43" y="49" width="110" height="31" rx="8" fill="#fff8df" stroke="#764a37" stroke-width="3"/>
      <path d="M45 70h106v5H45z" fill="#ed7787"/>
      ${Array.from({length:7},(s,r)=>`<rect x="${49+r*14.5}" y="55" rx="2" width="11" height="10" fill="#538190"/>`).join("")}`}
    ${[0,200].map((s,r)=>`<g transform="translate(${s} ${r?24:0}) scale(${r?-.78:1} 1)">
      <path d="M0 98 23 56V24M20 58l19-25" stroke="#804837" stroke-width="9"/>
      <g fill="${e}"><circle cx="24" cy="34" r="22"/><circle cx="45" cy="28" r="15"/><circle cx="5" cy="46" r="24"/></g>
      <g fill="${n}"><circle cx="5" cy="27" r="25"/><circle cx="27" cy="12" r="18"/><circle cx="43" cy="23" r="14"/></g>
      <g fill="#fff3bd"><circle cx="17" cy="24" r="3"/><circle cx="25" cy="20" r="2"/><circle cx="47" cy="30" r="3"/></g>
      <path d="M0 76q18-8 25 9 22-9 32 20H0" fill="#659555"/>
    </g>`).join("")}
  </svg>`}const Wn="#5a3d2b";function Ze(i,t,e,n,s,r){i.beginPath(),i.roundRect(t,e,n,s,r)}function Gt(i,t,e=5){i.fillStyle=t,i.fill(),i.lineWidth=e,i.strokeStyle=Wn,i.stroke()}function zt(i,t,e,n,s,r=0){i.beginPath(),i.ellipse(t,e,n,s,r,0,Math.PI*2)}function yh(i,t,e,n=!0){zt(i,64,104,46,11),Gt(i,"#fffaf3"),i.beginPath(),i.moveTo(28,50),i.lineTo(36,100),i.quadraticCurveTo(64,110,92,100),i.lineTo(100,50),i.closePath(),Gt(i,t),n&&(i.beginPath(),i.arc(104,70,13,-1.2,1.4),i.lineWidth=6,i.strokeStyle=Wn,i.stroke()),zt(i,64,50,36,10),Gt(i,e)}function $s(i,t,e){i.beginPath(),i.moveTo(36,24),i.lineTo(42,108),i.quadraticCurveTo(64,116,86,108),i.lineTo(92,24),i.closePath(),i.fillStyle="rgba(230,245,255,0.9)",i.fill(),i.beginPath(),i.moveTo(39,46),i.lineTo(43,106),i.quadraticCurveTo(64,113,85,106),i.lineTo(89,46),i.closePath(),i.fillStyle=t,i.fill(),e==null||e(i),i.beginPath(),i.moveTo(36,24),i.lineTo(42,108),i.quadraticCurveTo(64,116,86,108),i.lineTo(92,24),i.lineWidth=5,i.strokeStyle=Wn,i.stroke(),zt(i,64,24,28,6),i.lineWidth=4,i.stroke()}const Mh={matcha:i=>{yh(i,"#fffaf3","#9cc98a"),i.beginPath(),i.moveTo(64,56),i.bezierCurveTo(50,46,50,40,58,42),i.bezierCurveTo(62,43,64,46,64,48),i.bezierCurveTo(64,46,66,43,70,42),i.bezierCurveTo(78,40,78,46,64,56),i.fillStyle="#fffaf3",i.fill()},strawberry:i=>$s(i,"#f7b7c6",t=>{t.fillStyle="#e8566e",zt(t,64,92,9,7),t.fill()}),icedcoffee:i=>$s(i,"#a8754d",t=>{t.fillStyle="rgba(255,255,255,.85)",Ze(t,50,52,14,12,3),t.fill(),Ze(t,66,64,13,12,3),t.fill(),t.fillStyle="#efe2cc",t.fillRect(40,46,48,7)}),cocoa:i=>{yh(i,"#f6c9d0","#8b5a3c"),i.fillStyle="#fffaf3",Ze(i,50,42,10,9,3),i.fill(),Ze(i,64,44,10,9,3),i.fill(),i.strokeStyle=Wn,i.lineWidth=3,Ze(i,50,42,10,9,3),i.stroke(),Ze(i,64,44,10,9,3),i.stroke()},ramune:i=>{i.beginPath(),i.moveTo(52,14),i.lineTo(76,14),i.lineTo(76,34),i.quadraticCurveTo(92,46,90,64),i.lineTo(90,108),i.quadraticCurveTo(64,116,38,108),i.lineTo(38,64),i.quadraticCurveTo(36,46,52,34),i.closePath(),Gt(i,"#a9dcef"),i.fillStyle="#d8f1fa",zt(i,64,40,9,9),i.fill(),i.lineWidth=3,i.stroke(),i.fillStyle="#5fa8d8",Ze(i,42,70,44,18,4),i.fill()},shortcake:i=>{i.beginPath(),i.moveTo(18,78),i.lineTo(100,56),i.lineTo(110,76),i.lineTo(110,100),i.lineTo(18,104),i.closePath(),Gt(i,"#fff3e2"),i.fillStyle="#f7b7c6",i.fillRect(20,86,88,6),i.beginPath(),i.moveTo(18,78),i.lineTo(100,56),i.lineTo(110,76),i.lineTo(20,80),i.closePath(),Gt(i,"#fffaf3",4),i.beginPath(),i.moveTo(62,40),i.quadraticCurveTo(48,58,62,66),i.quadraticCurveTo(78,58,62,40),Gt(i,"#e8566e",4),i.fillStyle="#7ab06a",Ze(i,58,34,8,8,2),i.fill()},purin:i=>{zt(i,64,104,46,10),Gt(i,"#fffaf3"),i.beginPath(),i.moveTo(34,100),i.lineTo(42,50),i.quadraticCurveTo(64,40,86,50),i.lineTo(94,100),i.quadraticCurveTo(64,108,34,100),Gt(i,"#fbd76a"),i.beginPath(),i.moveTo(42,50),i.quadraticCurveTo(64,40,86,50),i.lineTo(84,60),i.quadraticCurveTo(64,52,44,60),i.closePath(),Gt(i,"#a0602e",4),zt(i,64,40,12,9),Gt(i,"#fffaf3",4),zt(i,64,28,7,7),Gt(i,"#e8566e",4)},taiyaki:i=>{i.beginPath(),i.moveTo(18,64),i.quadraticCurveTo(30,30,76,40),i.lineTo(104,24),i.lineTo(98,64),i.lineTo(104,104),i.lineTo(76,88),i.quadraticCurveTo(30,98,18,64),Gt(i,"#e0a25a"),i.fillStyle=Wn,zt(i,36,58,4,4),i.fill(),i.lineWidth=3,i.strokeStyle="#b5773a";for(let t=0;t<4;t++)i.beginPath(),i.arc(58+t*9,64,7,-1,1),i.stroke()},dango:i=>{i.lineWidth=6,i.strokeStyle="#c99a6b",i.beginPath(),i.moveTo(24,112),i.lineTo(104,16),i.stroke(),i.lineWidth=5,i.strokeStyle=Wn,[["#f6b3c3",44,86],["#fffaf3",64,62],["#9fd28a",84,38]].forEach(([t,e,n])=>{zt(i,e,n,17,17),Gt(i,t)})},onigiri:i=>{i.beginPath(),i.moveTo(64,18),i.quadraticCurveTo(76,20,104,84),i.quadraticCurveTo(108,106,86,106),i.lineTo(42,106),i.quadraticCurveTo(20,106,24,84),i.quadraticCurveTo(52,20,64,18),Gt(i,"#fffaf3"),Ze(i,44,74,40,32,4),Gt(i,"#2f4a3a",4),i.fillStyle=Wn,zt(i,54,62,3.5,3.5),i.fill(),zt(i,74,62,3.5,3.5),i.fill(),i.fillStyle="#f6b3c3",zt(i,46,68,5,3),i.fill(),zt(i,82,68,5,3),i.fill()},melonpan:i=>{i.beginPath(),i.arc(64,74,44,Math.PI,0),i.quadraticCurveTo(108,98,64,98),i.quadraticCurveTo(20,98,20,74),Gt(i,"#f3d27a"),i.save(),i.beginPath(),i.arc(64,74,42,Math.PI,0),i.clip(),i.strokeStyle="#d9a94a",i.lineWidth=3;for(let t=-4;t<5;t++)i.beginPath(),i.moveTo(64+t*14-30,30),i.lineTo(64+t*14+30,100),i.stroke(),i.beginPath(),i.moveTo(64+t*14+30,30),i.lineTo(64+t*14-30,100),i.stroke();i.restore()},pancake:i=>{zt(i,64,106,48,10),Gt(i,"#fffaf3");for(let t=0;t<3;t++)Ze(i,26,76-t*22,76,26,13),Gt(i,"#f3c98a");Ze(i,52,26,24,12,3),Gt(i,"#fbe7a1",4),i.fillStyle="#c98a3a",i.beginPath(),i.moveTo(30,40),i.quadraticCurveTo(40,60,34,72),i.lineTo(40,72),i.quadraticCurveTo(46,56,38,40),i.fill()},parfait:i=>{$s(i,"#bfe3a8",t=>{t.fillStyle="#fffaf3",t.fillRect(40,70,48,12),t.fillStyle="#9cc98a",t.fillRect(42,84,44,12)}),zt(i,64,18,22,16),Gt(i,"#fffaf3",4),i.fillStyle=Wn,zt(i,48,6,7,7),i.fill(),zt(i,80,6,7,7),i.fill(),zt(i,56,18,4,5),i.fill(),zt(i,72,18,4,5),i.fill()},chai:i=>{i.beginPath(),i.moveTo(34,50),i.lineTo(44,106),i.quadraticCurveTo(64,114,84,106),i.lineTo(94,50),i.closePath(),Gt(i,"#c8774a"),zt(i,64,50,30,9),Gt(i,"#d8a273"),i.strokeStyle="#e8c9a8",i.lineWidth=4,i.beginPath(),i.moveTo(42,70),i.lineTo(86,70),i.stroke(),i.strokeStyle="#c9b8a8",i.lineWidth=4;for(const t of[54,70])i.beginPath(),i.moveTo(t,36),i.bezierCurveTo(t-8,26,t+8,20,t,10),i.stroke()},lassi:i=>$s(i,"#fbcf5f",t=>{t.fillStyle="#fff3d6",t.fillRect(40,46,48,10),t.fillStyle="#e8762c",zt(t,56,50,3,3),t.fill(),zt(t,70,48,3,3),t.fill(),t.fillStyle="#7ab06a",zt(t,62,52,4,2.5),t.fill()}),samosa:i=>{zt(i,64,104,46,10),Gt(i,"#fffaf3"),i.beginPath(),i.moveTo(64,22),i.quadraticCurveTo(70,22,104,96),i.quadraticCurveTo(64,108,24,96),i.quadraticCurveTo(58,22,64,22),Gt(i,"#e3a64f"),i.strokeStyle="#c4843a",i.lineWidth=3,i.beginPath(),i.moveTo(64,30),i.lineTo(64,98),i.stroke(),i.fillStyle="#7ab06a",zt(i,92,104,10,5),i.fill()},filtercoffee:i=>{i.beginPath(),i.moveTo(22,92),i.lineTo(28,112),i.lineTo(100,112),i.lineTo(106,92),i.closePath(),Gt(i,"#d6dde4"),i.beginPath(),i.moveTo(42,30),i.lineTo(48,98),i.lineTo(80,98),i.lineTo(86,30),i.closePath(),Gt(i,"#e8edf2"),zt(i,64,30,22,6),Gt(i,"#c99a6b",4),i.fillStyle="#fff3e2",zt(i,64,29,14,3),i.fill(),i.strokeStyle="#b7c2cc",i.lineWidth=3,i.beginPath(),i.moveTo(46,50),i.lineTo(82,50),i.stroke()},jalebi:i=>{zt(i,64,102,48,12),Gt(i,"#fffaf3"),i.strokeStyle="#f08a1c",i.lineWidth=9,i.lineCap="round";for(const[t,e,n]of[[46,74,22],[82,70,20]]){i.beginPath();for(let s=0;s<14;s+=.2){const r=n*(1-s/16),a=t+Math.cos(s)*r,o=e+Math.sin(s)*r*.75;s?i.lineTo(a,o):i.moveTo(a,o)}i.stroke()}},nimbu:i=>$s(i,"#e9f5c9",t=>{zt(t,66,32,14,14),t.fillStyle="#f3e36a",t.fill(),t.lineWidth=3,t.strokeStyle=Wn,t.stroke(),t.fillStyle="rgba(255,255,255,.9)";for(const[e,n]of[[54,70],[70,84],[62,96]])zt(t,e,n,3,3),t.fill()}),vadapav:i=>{zt(i,64,84,44,26),Gt(i,"#f3c98a"),Ze(i,22,66,84,16,8),Gt(i,"#c9893a",4),i.fillStyle="#7ab06a",Ze(i,26,62,76,6,3),i.fill(),i.beginPath(),i.arc(64,66,42,Math.PI,0),i.quadraticCurveTo(106,70,64,70),i.quadraticCurveTo(22,70,22,66),Gt(i,"#f6d29a"),i.fillStyle="#3f8a3a",i.beginPath(),i.moveTo(96,40),i.quadraticCurveTo(112,30,108,16),i.lineTo(104,18),i.quadraticCurveTo(104,30,92,38),i.fill()},gulabjamun:i=>{i.beginPath(),i.moveTo(18,62),i.quadraticCurveTo(64,132,110,62),i.closePath(),Gt(i,"#c9d3dc"),zt(i,64,62,46,12),Gt(i,"#e6b25a");for(const[t,e]of[[48,58],[76,58],[62,50]])zt(i,t,e,15,13),Gt(i,"#8b3a22",4),i.fillStyle="rgba(255,255,255,.6)",zt(i,t-4,e-5,4,3),i.fill()},kulfi:i=>{i.lineWidth=6,i.strokeStyle="#c99a6b",i.beginPath(),i.moveTo(64,112),i.lineTo(64,84),i.stroke(),i.beginPath(),i.moveTo(44,20),i.quadraticCurveTo(64,12,84,20),i.lineTo(76,88),i.quadraticCurveTo(64,94,52,88),i.closePath(),Gt(i,"#fbe7b8"),i.fillStyle="#7ab06a";for(const[t,e]of[[56,30],[68,40],[60,54],[72,64]])Ze(i,t,e,7,4,2),i.fill();i.fillStyle="#e8762c",zt(i,66,26,3,2),i.fill()},thali:i=>{zt(i,64,70,56,40),Gt(i,"#d6dde4"),zt(i,64,70,48,32),i.lineWidth=3,i.strokeStyle="#b7c2cc",i.stroke(),[["#f3c34a",40,52],["#c9542a",64,44],["#7ab06a",88,52]].forEach(([t,e,n])=>{zt(i,e,n,12,9),Gt(i,t,3)}),zt(i,56,82,22,12),Gt(i,"#fffaf3",3),zt(i,86,82,12,10),Gt(i,"#e6b25a",3)},dishes:i=>{zt(i,64,92,46,14),Gt(i,"#fffaf3"),zt(i,64,80,36,11),Gt(i,"#efe6d8"),i.beginPath(),i.moveTo(44,46),i.lineTo(48,76),i.quadraticCurveTo(64,82,80,76),i.lineTo(84,46),i.closePath(),Gt(i,"#fffaf3"),zt(i,64,46,20,6),Gt(i,"#e6d9c4",4)},heart:i=>{i.beginPath(),i.moveTo(64,108),i.bezierCurveTo(10,70,14,24,46,24),i.bezierCurveTo(56,24,62,32,64,40),i.bezierCurveTo(66,32,72,24,82,24),i.bezierCurveTo(114,24,118,70,64,108),Gt(i,"#f2899e"),i.fillStyle="rgba(255,255,255,.7)",zt(i,40,44,8,6,-.6),i.fill()},coin:i=>{zt(i,64,64,44,44),Gt(i,"#f7d46a"),zt(i,64,64,30,30),i.lineWidth=4,i.strokeStyle="#d9a83a",i.stroke(),i.fillStyle="#c98a2a",i.font="bold 44px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("¥",64,66)}},no={};function js(i,t=128){const e=i+t;if(no[e])return no[e];const n=document.createElement("canvas");n.width=n.height=t;const s=n.getContext("2d");return s.scale(t/128,t/128),s.lineJoin="round",s.lineCap="round",(Mh[i]??Mh.heart)(s),no[e]=n.toDataURL()}const cn=(i,t="",e="")=>{const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n};class Ev{constructor(t){this.W=1,this.H=1,this.els={},this.onSqueeze=()=>{},this.onStep=()=>{},this.onCancelGrip=()=>{},this.onSelfie=()=>{},this.onDash=()=>{},this.onMenu=()=>{},this.root=t,this.layer=cn("div","layer"),t.appendChild(this.layer),this.hudEl=cn("div","hud hidden"),t.appendChild(this.hudEl),this.hudEl.innerHTML=`
      <div class="top"><div class="pill day"><span class="ring"><i></i></span><span class="dtxt"></span></div>
        <div class="combo hidden"><span class="kairo">🐼</span><b>×1</b><i><u></u></i></div>
        <div class="pill money"><img src="${js("coin",64)}"><b class="coins">0</b><img src="${js("heart",64)}"><b class="hearts">0</b></div></div>
      <div class="bottom"><div class="carry"><div class="slot hand" data-i="0"></div><div class="slot hand" data-i="1"></div><div class="pocket"></div>
        <div class="wobble hidden"><i></i><span>slosh</span></div></div>
        <div class="btns"><button class="rb dash" title="Dash" aria-label="Dash">${Ys("dash")}</button><button class="rb snap" title="Selfie" aria-label="Selfie">${Ys("camera")}</button><button class="rb menu" title="Menu" aria-label="Menu">${Ys("menu")}</button></div></div>
      <div class="stamps" title="Every ${si} happy guests earn ¥${Qs} today"></div>
      <button class="step hidden" aria-live="polite" aria-keyshortcuts="E"></button>`;const e=s=>this.hudEl.querySelector(s);this.els={dtxt:e(".dtxt"),ring:e(".ring i"),coins:e(".coins"),hearts:e(".hearts"),carry:e(".carry"),pocket:e(".pocket"),wobble:e(".wobble"),combo:e(".combo"),step:e(".step"),stamps:e(".stamps")},e(".step").onclick=()=>this.onStep(),e(".dash").onclick=()=>{const s=!e(".dash").classList.contains("on");e(".dash").classList.toggle("on",s),this.onDash(s),Nt.click()},e(".snap").onclick=()=>this.onSelfie(),e(".menu").onclick=()=>this.onMenu(),this.gripEl=cn("div","grip hidden",`
      <img class="gi" alt=""><strong class="item-name"></strong><button class="cancel-grip" aria-label="Leave on counter">×</button>
      <div class="meter"><div class="band"></div><div class="needle"></div></div>
      <button class="squeeze">Hold to squeeze</button>
      <div class="gtip">Release in the green zone <kbd>Space</kbd></div>`),t.appendChild(this.gripEl);const n=this.gripEl.querySelector(".squeeze");this.gripEl.querySelector(".cancel-grip").onclick=()=>this.onCancelGrip(),n.onpointerdown=s=>{!s.isPrimary||s.button!==0||(s.preventDefault(),n.setPointerCapture(s.pointerId),this.onSqueeze(!0))},n.onpointerup=s=>{n.hasPointerCapture(s.pointerId)&&this.onSqueeze(!1)},n.onpointercancel=()=>this.onCancelGrip()}setCamera(t,e,n){this.cam=t,this.W=e,this.H=n}project(t){const e=t.clone().project(this.cam);return{x:(e.x*.5+.5)*this.W,y:(-e.y*.5+.5)*this.H,vis:e.z<1}}place(t,e){const n=this.project(e);t.style.transform=`translate(${n.x}px, ${n.y}px)`}icon(t){return js(t,96)}bubble(){const t=cn("button","bubble");return this.layer.appendChild(t),t}hud(t){this.hudEl.classList.toggle("hidden",!t)}setMoney(t,e){this.els.coins.textContent=String(t),this.els.hearts.textContent=String(e)}setClock(t,e,n){const s=540+Math.floor(e*9*60),r=Math.floor(s/60),a=s%60,o=n==="rain"?"☔":n==="petals"?"🌸":e>.75?"🌙":"☀️",l=`Day ${t} · ${r}:${String(a).padStart(2,"0")} ${o}`;this.els.dtxt.textContent!==l&&(this.els.dtxt.textContent=l),this.els.ring.style.setProperty("--p",String(e))}setCombo(t,e){const n=this.els.combo;n.classList.toggle("hidden",t<2),t>=2&&(n.querySelector("b").textContent="×"+t,n.querySelector("u").style.width=Math.max(0,e*100)+"%")}setHands(t,e,n){this.hudEl.querySelectorAll(".slot.hand").forEach((s,r)=>{const a=t[r];s.innerHTML=a?`<img src="${this.icon(a.id)}">${a.q<.95&&!a.dishes?"<em>"+Math.round(a.q*100)+"%</em>":""}`:`<span>${r?"R":"L"}</span>`,s.classList.toggle("full",!!a)}),this.els.pocket.innerHTML=Array.from({length:n},(s,r)=>e[r]?`<i><img src="${this.icon(e[r].id)}"></i>`:"<i></i>").join("")}setWobble(t){const e=this.els.wobble;if(e.classList.toggle("hidden",t===null),t!==null){const n=e.querySelector("i");n.style.width=Math.round(t*100)+"%",n.style.background=t<.6?"#9fd28a":t<.85?"#f5c86a":"#f2899e"}}toast(t){var n;(n=this.root.querySelector(".toast"))==null||n.remove();const e=cn("div","toast",t);this.root.appendChild(e),setTimeout(()=>e.classList.add("out"),2600),setTimeout(()=>e.remove(),3200)}nextStep(t,e,n,s=!1){const r=this.els.step,a=[t,e,n,s].join("|");if(r.dataset.key===a||(r.dataset.key=a,r.classList.toggle("hidden",!t),r.disabled=!s,!t))return;const o=n==="!"?"<b>!</b>":n?`<img alt="" src="${this.icon(n)}">`:"";r.innerHTML=`${o}<span>${t}<small>${e}</small></span>${s?"<kbd>E</kbd><i>›</i>":""}`}stamps(t){clearTimeout(this.stampTimer);const e=t>0&&t%si===0,n=e?si:t%si,s=this.els.stamps;s.classList.toggle("complete",e),s.setAttribute("aria-label",`${n} of ${si} happy guests for ¥${Qs}`),s.innerHTML=Array.from({length:si},(r,a)=>`<span class="${a<n?"filled":""}">${a<n?`<img alt="" src="${this.icon("heart")}">`:"♡"}</span>`).join("")+`<b>+¥${Qs}</b>`,e&&(this.stampTimer=window.setTimeout(()=>this.stamps(0),1800))}popupWorld(t,e,n=""){const s=this.project(t),r=cn("div","popup "+n,e);r.style.left=s.x+"px",r.style.top=s.y+"px",this.layer.appendChild(r),setTimeout(()=>r.remove(),1600)}drip(t){const e=this.project(t),n=cn("div","drip");n.style.left=e.x+"px",n.style.top=e.y+"px",this.layer.appendChild(n),setTimeout(()=>n.remove(),700)}marker(t,e){const n=this.project(new D(t,.08,e)),s=cn("div","marker");s.style.left=n.x+"px",s.style.top=n.y+"px",this.layer.appendChild(s),setTimeout(()=>s.remove(),700)}showGrip(t,e){const n=this.gripEl;n.querySelector(".gi").src=this.icon(t),n.querySelector(".item-name").textContent=ue[t].name;const s=n.querySelector(".band");s.style.left=e[0]*100+"%",s.style.width=(e[1]-e[0])*100+"%",this.setGrip(0,"Hold to squeeze"),n.classList.remove("hidden"),this.nextStep("","")}setGrip(t,e){this.gripEl.querySelector(".needle").style.left=t*100+"%";const n=this.gripEl.querySelector(".squeeze");n.textContent!==e&&(n.textContent=e,n.classList.toggle("release",e==="Release now!"))}hideGrip(){this.gripEl.classList.add("hidden")}artButton(t){const e=cn("button","artbtn","✍️");return e.title="Latte art",e.onclick=n=>{n.stopPropagation(),t()},this.layer.appendChild(e),e}modal(t,e){const n=cn("div","modal "+t,`<div class="card">${e}</div>`);return this.root.appendChild(n),requestAnimationFrame(()=>n.classList.add("in")),n}close(t){t.classList.remove("in"),setTimeout(()=>t.remove(),250)}mapPicker(t,e,n="Where is your café?"){const s=a=>`<button class="mapcard ${a} ${a===t?"on":""}" data-m="${a}"><span class="mart">${wv(a==="india")}</span><b>${Ti[a].name}</b><small>${Ti[a].local} · ${Ti[a].place}</small><i>${Ti[a].blurb}</i></button>`,r=this.modal("maps",`<h2>${n}</h2><div class="mapgrid">${s("japan")}${s("india")}</div><p class="soft">Coins, upgrades, decor and Cubby's outfits come with you. Each place has its own menu, regulars and story.</p><button class="ghost close">Back</button>`);r.querySelectorAll(".mapcard").forEach(a=>a.onclick=()=>{Nt.click(),this.close(r),e(a.dataset.m)}),r.querySelector(".close").onclick=()=>this.close(r)}title(t,e,n="japan",s){var l,c;const r=Ti[n],a=cn("div","title-screen",`
      <div class="welcome">
        ${Sv(n==="india",r.local)}
        <div class="tbtns">
          <button class="big ${t?"go":"new"}">${Ys("play")}${t?"Continue":"Open the café"}</button>
          ${t?`<div class="secondary"><button class="ghost where">${Ys("pin")}${r.place}</button><button class="ghost new">New café</button></div>`:""}
        </div>
      </div>
      <p class="credit">Nobi Robotics</p>`);this.root.appendChild(a);const o=(h,u)=>{Nt.start(),Nt.chirin(),a.classList.add("out"),setTimeout(()=>a.remove(),600),e(h,u)};(l=a.querySelector(".where"))==null||l.addEventListener("click",()=>this.mapPicker(n,h=>{h!==n&&(s==null||s(h))},"Move the café?")),(c=a.querySelector(".go"))==null||c.addEventListener("click",()=>o(!1)),a.querySelector(".new").addEventListener("click",()=>{if(!t)return this.mapPicker(n,u=>o(!0,u));const h=this.modal("confirm",'<h2>Start a new café?</h2><p>Your current café, coins and letters will be erased.</p><div class="row"><button class="ghost no">Keep playing</button><button class="big yes">Start fresh</button></div>');h.querySelector(".no").onclick=()=>this.close(h),h.querySelector(".yes").onclick=()=>{this.close(h),this.mapPicker(n,u=>o(!0,u))}})}morning(t,e,n,s,r="japan"){const a=e.weather==="rain"?"☔ Rainy":e.weather==="petals"?r==="india"?"🪔 Festival":"🌸 Petal storm":"☀️ Sunny",o=this.modal("morning",`<div class="kicker">Day ${t} · ${a}</div><div class="place">📍 ${Ti[r].place}</div><h2>${e.title}</h2><div class="jp">${e.jp}</div><p>${e.brief}</p>
      ${n.length?'<ul class="unl">'+n.map(l=>`<li>✨ ${l}</li>`).join("")+"</ul>":""}<button class="big">Flip the sign to OPEN</button>`);o.querySelector("button").onclick=()=>{Nt.start(),Nt.click(),this.close(o),s()}}summary(t,e,n,s){const r="★".repeat(n)+'<span class="off">'+"★".repeat(5-n)+"</span>",a=this.modal("summary",`<div class="kicker">Day ${t} · closing time 🌙</div><h2>Thanks for today!</h2><div class="stars">${r}</div>
      <div class="grid"><div><b>${e.served}</b>served</div><div><b>¥${e.sales+e.tips+e.bonus}</b>earned</div><div><b>${e.happy}</b>happy guests</div>
      <div><b>${e.perfect}</b>perfect grips</div><div><b>${e.arts}</b>latte arts</div><div><b>${e.bestCombo||"-"}</b>best combo</div></div>
      ${e.bonus?`<p class="stamp-pay">♥ Stamp cards earned ¥${e.bonus} of your total</p>`:""}
      ${e.grumpy?`<p class="soft">${e.grumpy} guest${e.grumpy>1?"s":""} left waiting too long.</p>`:'<p class="soft">Nobody left grumpy. Perfect service ♡</p>'}
      <button class="big">Good night ~</button>`);Nt.fanfare(),a.querySelector("button").onclick=()=>{Nt.click(),this.close(a),s()}}letter(t,e,n,s){const r=this.modal("letter",`<div class="env">💌</div><div class="paper">${e.replace(/\n/g,"<br>")}</div>${n?`<div class="gift">🎁 Gift: <b>${n}</b></div>`:""}<button class="big">Keep it ♡</button>`);Nt.heart(),r.querySelector("button").onclick=()=>{this.close(r),s()}}shop(t,e,n,s){const r=t.map??"japan";let a="menu";const o=this.modal("shop",`<div class="shophead"><h2>Night shop</h2><div class="pill money"><img src="${js("coin",64)}"><b class="sc"></b></div></div>
      <div class="tabs">${[["menu","Menu"],["upgrade","Upgrades"],["decor","Decor"],["style","Cubby"],["friends","Regulars"]].map(([h,u])=>`<button data-t="${h}">${u}</button>`).join("")}</div>
      <div class="items"></div><div class="row"><button class="ghost alb">📷 Album</button><button class="ghost mv">📍 ${Ti[r].place}</button><button class="big next">Open Day ${t.day} →</button></div>`),l=o.querySelector(".items"),c=()=>{o.querySelector(".sc").textContent=String(t.coins),o.querySelectorAll(".tabs button").forEach(u=>u.classList.toggle("on",u.dataset.t===a));let h=[];a==="menu"?h=Nl.filter(u=>nl(u.id)===r).map(u=>{const f=t.menu.includes(u.id),d=u.day>t.day,m=u.cost===0;return`<div class="it ${f?"have":""} ${d?"locked":""}"><img src="${js(u.id,96)}"><div><b>${u.name}</b><small>${u.jp} · sells ¥${u.price}</small></div>${f?'<span class="tagok">on menu</span>':d?`<span class="tagl">Day ${u.day}</span>`:m?`<span class="tagl">Day ${u.day}</span>`:`<button data-buy="${u.id}">¥${u.cost}</button>`}</div>`}):a==="friends"?h=il.filter(u=>!u.map||u.map===r).map(u=>{const f=t.friends[u.id]??0,d=u.day<=t.day;return`<div class="it ${d?"":"locked"}"><span class="face">${{shiba:"🐕",bunny:"🐰",tanuki:"🦝",penguin:"🐧",pixo:"👾",elephant:"🐘",cat:"🐱"}[u.look.kind]??"🐾"}</span><div><b>${d?u.name:"???"}</b><small>${d?u.blurb:"Arrives on day "+u.day}</small></div><span class="hearts">${"♥".repeat(Math.min(6,f))}<span class="off">${"♥".repeat(Math.max(0,6-f))}</span></span></div>`}):h=cs.filter(u=>u.cat===a).map(u=>{const f=t.owned.includes(u.id),d=(u.day??1)>t.day,m=f?u.cat==="style"?`<button class="ghost" data-style="${u.id}">${t.style.includes(u.id)?"Wearing":"Wear"}</button>`:'<span class="tagok">owned</span>':d?`<span class="tagl">Day ${u.day}</span>`:`<button data-buy="${u.id}">¥${u.cost}</button>`;return`<div class="it ${f?"have":""} ${d?"locked":""}"><span class="face">${{upgrade:"🛠️",decor:"🪴",style:"🎀"}[u.cat]}</span><div><b>${u.name}</b><small>${u.jp} · ${u.desc}</small></div>${m}</div>`}),l.innerHTML=h.join(""),l.querySelectorAll("[data-buy]").forEach(u=>u.onclick=()=>{const f=u.dataset.buy;e.buy(f)?(this.toast("Bought! ✨"),c()):(Nt.sad(),this.toast("Not enough coins yet ~"))}),l.querySelectorAll("[data-style]").forEach(u=>u.onclick=()=>{e.toggleStyle(u.dataset.style),c()})};o.querySelectorAll(".tabs button").forEach(h=>h.onclick=()=>{a=h.dataset.t,Nt.click(),c()}),o.querySelector(".next").onclick=()=>{Nt.click(),this.close(o),n()},o.querySelector(".alb").onclick=()=>this.albumView(),o.querySelector(".mv").onclick=()=>this.mapPicker(r,h=>{h!==r&&(this.close(o),s==null||s(h))},"Move the café?"),c()}albumView(){const t=_u(),e=this.modal("album",`<h2>Café scrapbook</h2>${t.length?`<div class="photos">${t.map((n,s)=>`<img src="${n}" data-i="${s}">`).join("")}</div>`:'<p class="soft">No photos yet. Tap 📸 during the day to take a selfie with your guests!</p>'}<button class="big">Close</button>`);e.querySelectorAll(".photos img").forEach(n=>n.onclick=()=>this.photo(n.src,!1)),e.querySelector(".big").onclick=()=>this.close(e)}photo(t,e){var r;const n=window.self!==window.top,s=this.modal("photo",`<img src="${t}"><p class="soft">${e?"Saved to your scrapbook ♡":""}${n?" Long-press the photo to save it.":""}</p><div class="row">${n?"":`<a class="ghost dl" download="nobi-cafe-${Date.now()}.jpg" href="${t}">Download</a>${navigator.share?'<button class="ghost sh">Share</button>':""}`}<button class="big">Close</button></div>`);s.querySelector(".big").onclick=()=>this.close(s),(r=s.querySelector(".sh"))==null||r.addEventListener("click",async()=>{try{const a=await(await fetch(t)).blob();await navigator.share({files:[new File([a],"nobi-cafe.jpg",{type:"image/jpeg"})],title:"Nobi Café"})}catch{}})}pause(t,e,n){const s=t.settings,r=this.modal("pause",`<h2>Paused</h2><div class="opts">
      <label><input type="checkbox" data-k="music" ${s.music?"checked":""}> Music</label><label><input type="checkbox" data-k="sfx" ${s.sfx?"checked":""}> Sound effects</label>
      <label><input type="checkbox" data-k="autoGrip" ${s.autoGrip?"checked":""}> Easy grip (auto squeeze)</label><label><input type="checkbox" data-k="fx" ${s.fx?"checked":""}> Soft focus and lighting</label></div>
      <div class="how"><b>How to play</b><br>Tap the suggested action or press <b>E</b>. You can also tap a guest’s bubble. <b>!</b> takes an order, a number picks up from that coaster and <b>✓</b> serves the guest.<br>Hold and release in green to pick up. Clear dirty tables and bring dishes to the blue bin. Dash with <b>F</b> when your hands are empty.<br>Every ${si} happy guests in a day earn ¥${Qs} extra.</div>
      <div class="row"><button class="ghost alb">📷 Album</button><button class="ghost quit">Title</button><button class="big">Resume</button></div>`);return r.querySelectorAll("input").forEach(a=>a.onchange=()=>{s[a.dataset.k]=a.checked,e()}),r.querySelector(".big").onclick=()=>this.close(r),r.querySelector(".alb").onclick=()=>this.albumView(),r.querySelector(".quit").onclick=()=>{this.close(r),n()},r}selfieUI(t,e){const n=cn("div","selfie",'<div class="frame"><span>Nobi Café ♡</span></div><div class="row"><button class="ghost x">Cancel</button><button class="shutter"></button><span class="sp"></span></div>');return this.root.appendChild(n),n.querySelector(".shutter").onclick=t,n.querySelector(".x").onclick=e,n}latteArt(){return new Promise(t=>{const e=["heart","cubby","leaf","star"],n=e[Math.floor(Math.random()*e.length)],s={heart:"a heart",cubby:"Cubby's face",leaf:"a leaf",star:"a star"},r=this.modal("latte",`<div class="kicker">Latte art ✍️</div><h2>Draw ${s[n]}!</h2><canvas width="320" height="320"></canvas><div class="row"><button class="ghost skip">Skip</button><button class="big done">Done</button></div><div class="soft timer">8</div>`),a=r.querySelector("canvas"),o=a.getContext("2d"),l=document.createElement("canvas");l.width=l.height=320;const c=l.getContext("2d");Tv(c,n,320);const h=[];let u=null;const f=()=>{o.clearRect(0,0,320,320),o.fillStyle="#d9c3a3",o.beginPath(),o.arc(160,160,158,0,7),o.fill(),o.fillStyle="#9cc98a",o.beginPath(),o.arc(160,160,140,0,7),o.fill(),o.globalAlpha=.22,o.drawImage(l,0,0),o.globalAlpha=1,o.strokeStyle="#fffaf3",o.lineWidth=20,o.lineCap="round",o.lineJoin="round";for(const p of h)o.beginPath(),p.forEach((b,S)=>S?o.lineTo(b.x*320,b.y*320):o.moveTo(b.x*320,b.y*320)),o.stroke()},d=p=>{const b=a.getBoundingClientRect();return{x:(p.clientX-b.left)/b.width,y:(p.clientY-b.top)/b.height}};a.addEventListener("pointerdown",p=>{p.preventDefault(),a.setPointerCapture(p.pointerId),u=[d(p)],h.push(u),f()}),a.addEventListener("pointermove",p=>{u&&(u.push(d(p)),f())}),a.addEventListener("pointerup",()=>{u=null}),f();let m=8;const M=setInterval(()=>{m--,r.querySelector(".timer").textContent=String(m),m<=0&&g()},1e3),g=()=>{if(clearInterval(M),!r.isConnected)return;const p=document.createElement("canvas");p.width=p.height=64;const b=p.getContext("2d");b.strokeStyle="#fff",b.lineWidth=4,b.lineCap="round";for(const G of h)b.beginPath(),G.forEach((B,W)=>W?b.lineTo(B.x*64,B.y*64):b.moveTo(B.x*64,B.y*64)),b.stroke();const S=document.createElement("canvas");S.width=S.height=64;const y=S.getContext("2d");y.drawImage(l,0,0,64,64);const L=b.getImageData(0,0,64,64).data,R=y.getImageData(0,0,64,64).data;let P=0,U=0,A=0;for(let G=3;G<L.length;G+=4){const B=L[G]>60,W=R[G]>60;B&&U++,W&&A++,B&&W&&P++}const w=U?Math.min(1,P/A*1.3)*Math.min(1,P/U*1.4):0,F=w>.6?"So cute!! ♡":w>.3?"Nice and swirly ~":h.length?"Abstract art!":"";F&&this.toast(F+(w>.6?" +♥":"")),this.close(r),t(h.length?{strokes:h.map(G=>G.map(B=>({x:.06+B.x*.88,y:.06+B.y*.88}))),score:w}:null)};r.querySelector(".done").onclick=g,r.querySelector(".skip").onclick=()=>{clearInterval(M),this.close(r),t(null)}})}}function Tv(i,t,e){i.strokeStyle="#fffaf3",i.lineWidth=e*.06,i.lineCap="round",i.lineJoin="round",i.fillStyle="rgba(0,0,0,0)";const n=e/320;if(i.save(),i.scale(n,n),i.beginPath(),t==="heart"&&(i.moveTo(160,240),i.bezierCurveTo(60,170,80,90,130,95),i.bezierCurveTo(150,97,158,112,160,125),i.bezierCurveTo(162,112,170,97,190,95),i.bezierCurveTo(240,90,260,170,160,240)),t==="cubby"&&(i.roundRect(90,110,140,110,34),i.moveTo(118,110),i.arc(104,100,18,.3,Math.PI*1.9),i.moveTo(220,100),i.arc(216,100,18,Math.PI*1.1,Math.PI*2.7),i.moveTo(138,150),i.lineTo(138,172),i.moveTo(182,150),i.lineTo(182,172)),t==="leaf"){i.moveTo(160,70),i.quadraticCurveTo(250,150,160,250),i.quadraticCurveTo(70,150,160,70),i.moveTo(160,80),i.lineTo(160,250);for(let s=0;s<4;s++)i.moveTo(160,110+s*32),i.lineTo(125,95+s*32),i.moveTo(160,110+s*32),i.lineTo(195,95+s*32)}if(t==="star")for(let s=0;s<=10;s++){const r=-Math.PI/2+s*Math.PI/5,a=s%2?45:100,o=160+Math.cos(r)*a,l=165+Math.sin(r)*a;s?i.lineTo(o,l):i.moveTo(o,l)}i.stroke(),i.restore()}const dr=document.getElementById("app"),$e=new V1({antialias:!1,powerPreference:"high-performance"});$e.shadowMap.enabled=!0;$e.shadowMap.type=ol;$e.outputColorSpace=Be;$e.toneMapping=Yn;$e.domElement.className="gl";dr.appendChild($e.domElement);let be=sl()??kl();be.map||(be.map="japan");const bn=new cv(be.map),Fe=new nn(28,1,.5,200),Ye=new Ev(dr);let Bt=new xu(bn,be,Ye);function ha(i,t=!0){be.map=i,ai(be);try{t&&sessionStorage.setItem("nobi-auto","1")}catch{}location.reload()}Bt.onMove=i=>ha(i);const Ol=Og($e,Fe,bn.scene),pe={target:new D(0,.68,.05),dist:20,az:.52,el:.69,wantDist:20,title:!0};function Av(){const i=Fe.aspect;return i<.8?Math.min(48,21.2/i):Math.max(17.5,22.2/i)}const tr=()=>Fe.aspect<.8;function va(){const i=window.innerWidth,t=window.innerHeight;$e.setPixelRatio(Math.min(window.devicePixelRatio,be.settings.fx?2:1.25,Math.sqrt(36e5/(i*t)))),$e.setSize(i,t),Ol.resize(be.settings.fx),Fe.aspect=i/t,Fe.updateProjectionMatrix(),pe.wantDist=Av(),Ye.setCamera(Fe,i,t)}window.addEventListener("resize",va);va();pe.dist=pe.wantDist;const ia=new D,Cv=new D;function Rv(i,t){let e=tr()?1.08:pe.az,n=tr()?.81:pe.el,s=pe.dist,r=pe.target.clone();if(tr()&&!pe.title&&r.lerp(new D(Bt.pos.x,.3,Bt.pos.y),.12),pe.title){const o=Fe.aspect<.91;s=o?Math.max(3.35,2.19/Fe.aspect):Math.max(2.77,4.12/Fe.aspect),e=.025*Math.sin(t*.5),n=.235,r.set(1.53-(o?0:.097*s*Fe.aspect),o?.96:.767,.5)}bn.entry.visible=Bt.selfie||!tr();const a=new D(r.x+Math.sin(e)*Math.cos(n)*s,r.y+Math.sin(n)*s,r.z+Math.cos(e)*Math.cos(n)*s);if(Bt.selfie){const o=Bt.pos,l=Bt.yaw,c=new D(Math.sin(l),0,Math.cos(l)),h=new D(Math.cos(l),0,-Math.sin(l));a.set(o.x,0,o.y).addScaledVector(c,3.4).addScaledVector(h,-.7).setY(1.35),r.set(o.x,.75,o.y).addScaledVector(h,.25)}pe.title&&(ia.copy(a),io.copy(r)),ia.lerp(a,Math.min(1,i*(Bt.selfie?4:2.5))),Fe.position.copy(ia),io.lerp(r,Math.min(1,i*4)),Fe.lookAt(io),Fe.fov+=((Bt.selfie?38:28)-Fe.fov)*Math.min(1,i*4),Fe.updateProjectionMatrix(),pe.dist+=(pe.wantDist-pe.dist)*Math.min(1,i*3)}const io=new D(0,.68,.05);ia.set(14,12,16);const bh=new Pg,Dn=new Map;let yu=0,Mu=0;$e.domElement.addEventListener("pointerdown",i=>{if(Dn.set(i.pointerId,{x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY,t:performance.now()}),Dn.size===2){const[t,e]=[...Dn.values()];yu=Math.hypot(t.x-e.x,t.y-e.y),Mu=pe.wantDist}});$e.domElement.addEventListener("pointermove",i=>{const t=Dn.get(i.pointerId);if(!t)return;const e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,Dn.size===2){const[s,r]=[...Dn.values()],a=Math.hypot(s.x-r.x,s.y-r.y);pe.wantDist=Cn.clamp(Mu*yu/Math.max(1,a),9,48);return}if(Math.hypot(i.clientX-t.sx,i.clientY-t.sy)>10&&!pe.title&&!Bt.selfie){const s=pe.dist*.0016,r=tr()?1.08:pe.az,a=new D(Math.cos(r),0,-Math.sin(r)),o=new D(Math.sin(r),0,Math.cos(r));pe.target.addScaledVector(a,-e*s).addScaledVector(o,-n*s),pe.target.x=Cn.clamp(pe.target.x,-5,7),pe.target.z=Cn.clamp(pe.target.z,-4,4)}});const Pv=i=>{const t=Dn.get(i.pointerId);if(Dn.delete(i.pointerId),!t||Dn.size||Math.hypot(i.clientX-t.sx,i.clientY-t.sy)>10||performance.now()-t.t>600)return;const e=new st(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1);bh.setFromCamera(e,Fe);const n=bh.intersectObjects(bn.hits.filter(s=>{var r;return s.visible&&(((r=s.parent)==null?void 0:r.visible)??!0)}),!1)[0];if(n){const s=n.object.userData.kind;Bt.tap(s,s==="table"?n.object.userData.table:s==="slot"?n.object.userData.slot:null,n.point)}};$e.domElement.addEventListener("pointerup",Pv);$e.domElement.addEventListener("pointercancel",i=>Dn.delete(i.pointerId));$e.domElement.addEventListener("wheel",i=>{i.preventDefault(),pe.wantDist=Cn.clamp(pe.wantDist*(1+i.deltaY*.001),9,48)},{passive:!1});window.addEventListener("keydown",i=>{var t;xs||!Bt.running||Bt.selfie||Bt.latte||i.altKey||i.metaKey||i.ctrlKey||dr.querySelector(".modal")||(i.code==="Space"&&Bt.gripCtx&&(i.preventDefault(),i.repeat||Bt.squeeze(!0)),!i.repeat&&(i.code==="Escape"&&Bt.cancelGrip(),i.code==="KeyE"&&Bt.followSuggestion(),i.code==="KeyF"&&!Bt.gripCtx&&((t=Ye.hudEl.querySelector(".rb.dash"))==null||t.click())))});window.addEventListener("keyup",i=>{i.code==="Space"&&!xs&&Bt.squeeze(!1)});window.addEventListener("blur",()=>{var i;(i=Bt.gripCtx)!=null&&i.holding&&Bt.cancelGrip()});Ye.onStep=()=>Bt.followSuggestion();Ye.onCancelGrip=()=>Bt.cancelGrip();Ye.onSqueeze=i=>Bt.squeeze(i);Ye.onDash=i=>Bt.dash=i;Ye.onMenu=()=>{var e;(e=Bt.gripCtx)!=null&&e.holding&&Bt.cancelGrip(),xs=!0;const i=Ye.pause(be,zl,()=>{xs=!1,Lv()}),t=new MutationObserver(()=>{i.isConnected||(xs=!1,t.disconnect())});t.observe(dr,{childList:!0})};Ye.onSelfie=()=>{if(Bt.selfie||Bt.gripCtx)return;Bt.selfie=!0,Nt.beep("cubby");const i=Ye.selfieUI(()=>{Nt.shutter();const t=Iv(),e=document.createElement("div");e.className="flash",dr.appendChild(e),setTimeout(()=>e.remove(),500),i.remove(),Bt.selfie=!1;const n=Mv(t);Ye.photo(t,n)},()=>{i.remove(),Bt.selfie=!1})};let rl=be.settings.fx;function zl(){rl!==be.settings.fx&&(va(),rl=be.settings.fx),Nt.setMusic(be.settings.music),Nt.setSfx(be.settings.sfx),ai(be)}let xs=!1;function Iv(){Ol.render(3.45);const i=$e.domElement,t=i.width,e=i.height,n=Math.min(t,e)*.86,s=document.createElement("canvas");s.width=560,s.height=640;const r=s.getContext("2d");return r.fillStyle="#fffaf3",r.fillRect(0,0,560,640),r.drawImage(i,(t-n)/2,(e-n)/2,n,n,24,24,512,512),r.fillStyle="#5a3d2b",r.font='bold 30px "Hiragino Maru Gothic ProN","Arial Rounded MT Bold",sans-serif',r.textAlign="center",r.fillText(`Nobi Café · Day ${be.day}`,280,590),r.fillStyle="#d8352a",r.beginPath(),r.arc(60,588,12,0,7),r.fill(),s.toDataURL("image/jpeg",.86)}function Lv(){Bt.running&&(Bt.running=!1),location.reload()}function Dv(i,t){if(li==null||li.close(),li=void 0,i){if(yv(),be=kl(),be.map=t??"japan",be.map!==bn.theme){ha(be.map);return}bn.scene.remove(Bt.cubby.root),Bt=new xu(bn,be,Ye),Bt.onMove=e=>ha(e)}pe.title=!1,zl(),ai(be),Bt.updateHud(),setTimeout(()=>Bt.morning(),500)}let li;bn.drawMona([],"happy");bn.setTime(.2);let bu=!1;try{bu=sessionStorage.getItem("nobi-auto")==="1",sessionStorage.removeItem("nobi-auto")}catch{}bu&&sl()?(pe.title=!1,zl(),Bt.updateHud(),setTimeout(()=>Bt.morning(),400)):(li=Dg(Bt),Ye.title(!!sl(),Dv,be.map,i=>ha(i,!1)));let Sh=performance.now(),Yr=0,wh=0,Eh=0;function Su(i){requestAnimationFrame(Su);const t=Math.min(.05,(i-Sh)/1e3);if(Sh=i,Yr+=t,!xs){const e=window.__steps||1;for(let n=0;n<e;n++)Bt.update(t),bn.update(t,Yr)}li==null||li.update(Yr),Rv(t,Yr),Ol.render(pe.title?Fe.position.distanceTo(Cv.copy(Bt.cubby.root.position).setY(.92))-.16:Bt.selfie?3.45:0),wh++,t>1/32&&Eh++,wh===240&&Eh>120&&be.settings.fx&&(be.settings.fx=rl=!1,va(),Ye.toast("Switched to lighter graphics for smoother play"))}requestAnimationFrame(Su);window.__game=()=>Bt;window.__world=bn;
