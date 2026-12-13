(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ca="166",Ai={ROTATE:0,DOLLY:1,PAN:2},wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fu=0,rc=1,Bu=2,wl=1,Rl=2,Cn=3,$n=0,We=1,cn=2,Kn=0,Ji=1,vi=2,sc=3,oc=4,zu=5,hi=100,ku=101,Hu=102,Vu=103,Gu=104,Wu=200,Xu=201,Yu=202,qu=203,Ho=204,Vo=205,ju=206,Zu=207,Ku=208,Ju=209,$u=210,Qu=211,th=212,eh=213,nh=214,ih=0,rh=1,sh=2,Us=3,oh=4,ah=5,ch=6,lh=7,Xs=0,uh=1,hh=2,Jn=0,fh=1,dh=2,ph=3,mh=4,gh=5,_h=6,vh=7,Cl=300,er=301,nr=302,Go=303,Wo=304,Ys=306,Xo=1e3,di=1001,Yo=1002,ln=1003,xh=1004,qr=1005,pn=1006,so=1007,pi=1008,Dn=1009,Pl=1010,Ll=1011,Lr=1012,Pa=1013,xi=1014,Ln=1015,Wr=1016,La=1017,Ia=1018,ir=1020,Il=35902,Dl=1021,Ul=1022,_n=1023,Nl=1024,Ol=1025,$i=1026,rr=1027,Fl=1028,Da=1029,Bl=1030,Ua=1031,Na=1033,As=33776,ws=33777,Rs=33778,Cs=33779,qo=35840,jo=35841,Zo=35842,Ko=35843,Jo=36196,$o=37492,Qo=37496,ta=37808,ea=37809,na=37810,ia=37811,ra=37812,sa=37813,oa=37814,aa=37815,ca=37816,la=37817,ua=37818,ha=37819,fa=37820,da=37821,Ps=36492,pa=36494,ma=36495,zl=36283,ga=36284,_a=36285,va=36286,Mh=3200,yh=3201,Oa=0,Sh=1,qn="",Je="srgb",ti="srgb-linear",Fa="display-p3",qs="display-p3-linear",Ns="linear",ve="srgb",Os="rec709",Fs="p3",Ri=7680,ac=519,Eh=512,bh=513,Th=514,kl=515,Ah=516,wh=517,Rh=518,Ch=519,xa=35044,Hl=35048,cc="300 es",In=2e3,Bs=2001;class bi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lc=1234567;const br=Math.PI/180,Ir=180/Math.PI;function yn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Ba(i,t){return(i%t+t)%t}function Ph(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Lh(i,t,e){return i!==t?(e-i)/(t-i):0}function Tr(i,t,e){return(1-e)*i+e*t}function Ih(i,t,e,n){return Tr(i,t,1-Math.exp(-e*n))}function Dh(i,t=1){return t-Math.abs(Ba(i,t*2)-t)}function Uh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Oh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fh(i,t){return i+Math.random()*(t-i)}function Bh(i){return i*(.5-Math.random())}function zh(i){i!==void 0&&(lc=i);let t=lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kh(i){return i*br}function Hh(i){return i*Ir}function Vh(i){return(i&i-1)===0&&i!==0}function Gh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xh(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),h=o((t-n)/2),p=s((n-t)/2),v=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*v,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*v,a*l);break;case"ZYZ":i.set(c*v,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ge={DEG2RAD:br,RAD2DEG:Ir,generateUUID:yn,clamp:Te,euclideanModulo:Ba,mapLinear:Ph,inverseLerp:Lh,lerp:Tr,damp:Ih,pingpong:Dh,smoothstep:Uh,smootherstep:Nh,randInt:Oh,randFloat:Fh,randFloatSpread:Bh,seededRandom:zh,degToRad:kh,radToDeg:Hh,isPowerOfTwo:Vh,ceilPowerOfTwo:Gh,floorPowerOfTwo:Wh,setQuaternionFromProperEuler:Xh,normalize:fe,denormalize:mn};class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,n,r,s,o,a,c,l){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],v=n[8],M=r[0],g=r[3],d=r[6],b=r[1],x=r[4],y=r[7],F=r[2],L=r[5],R=r[8];return s[0]=o*M+a*b+c*F,s[3]=o*g+a*x+c*L,s[6]=o*d+a*y+c*R,s[1]=l*M+u*b+f*F,s[4]=l*g+u*x+f*L,s[7]=l*d+u*y+f*R,s[2]=h*M+p*b+v*F,s[5]=h*g+p*x+v*L,s[8]=h*d+p*y+v*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*s,p=l*s-o*c,v=e*f+n*h+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/v;return t[0]=f*M,t[1]=(r*l-u*n)*M,t[2]=(a*n-r*o)*M,t[3]=h*M,t[4]=(u*e-r*c)*M,t[5]=(r*s-a*e)*M,t[6]=p*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*s)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oo.makeScale(t,e)),this}rotate(t){return this.premultiply(oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new ie;function Vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){const i=Dr("canvas");return i.style.display="block",i}const uc={};function za(i){i in uc||(uc[i]=!0,console.warn(i))}function qh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const hc=new ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fc=new ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),jr={[ti]:{transfer:Ns,primaries:Os,toReference:i=>i,fromReference:i=>i},[Je]:{transfer:ve,primaries:Os,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[qs]:{transfer:Ns,primaries:Fs,toReference:i=>i.applyMatrix3(fc),fromReference:i=>i.applyMatrix3(hc)},[Fa]:{transfer:ve,primaries:Fs,toReference:i=>i.convertSRGBToLinear().applyMatrix3(fc),fromReference:i=>i.applyMatrix3(hc).convertLinearToSRGB()}},jh=new Set([ti,qs]),de={enabled:!0,_workingColorSpace:ti,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!jh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=jr[t].toReference,r=jr[e].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return jr[i].primaries},getTransfer:function(i){return i===qn?Ns:jr[i].transfer}};function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ci;class Zh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=Dr("canvas")),Ci.width=t.width,Ci.height=t.height;const n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Qi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kh=0;class Gl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(co(r[o].image)):s.push(co(r[o]))}else s=co(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jh=0;class Fe extends bi{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=di,r=di,s=pn,o=pi,a=_n,c=Dn,l=Fe.DEFAULT_ANISOTROPY,u=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=yn(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xo:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xo:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Cl;Fe.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,r=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],v=c[9],M=c[2],g=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(v+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(p+1)/2,F=(d+1)/2,L=(u+h)/4,R=(f+M)/4,C=(v+g)/4;return x>y&&x>F?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=L/n,s=R/n):y>F?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=L/r,s=C/r):F<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(F),n=R/s,r=C/s),this.set(n,r,s,e),this}let b=Math.sqrt((g-v)*(g-v)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(g-v)/b,this.y=(f-M)/b,this.z=(h-u)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $h extends bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Fe(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends $h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wl extends Fe{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qh extends Fe{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yi{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3];const h=s[o+0],p=s[o+1],v=s[o+2],M=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=v,t[e+3]=M;return}if(f!==M||c!==h||l!==p||u!==v){let g=1-a;const d=c*h+l*p+u*v+f*M,b=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const F=Math.sqrt(x),L=Math.atan2(F,d*b);g=Math.sin(g*L)/F,a=Math.sin(a*L)/F}const y=a*b;if(c=c*g+h*y,l=l*g+p*y,u=u*g+v*y,f=f*g+M*y,g===1-a){const F=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=F,l*=F,u*=F,f*=F}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],p=s[o+2],v=s[o+3];return t[e]=a*v+u*f+c*p-l*h,t[e+1]=c*v+u*h+l*f-a*p,t[e+2]=l*v+u*p+a*h-c*f,t[e+3]=u*v-a*f-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),h=c(n/2),p=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*p*v,this._y=l*p*f-h*u*v,this._z=l*u*v+h*p*f,this._w=l*u*f-h*p*v;break;case"YXZ":this._x=h*u*f+l*p*v,this._y=l*p*f-h*u*v,this._z=l*u*v-h*p*f,this._w=l*u*f+h*p*v;break;case"ZXY":this._x=h*u*f-l*p*v,this._y=l*p*f+h*u*v,this._z=l*u*v+h*p*f,this._w=l*u*f-h*p*v;break;case"ZYX":this._x=h*u*f-l*p*v,this._y=l*p*f+h*u*v,this._z=l*u*v-h*p*f,this._w=l*u*f+h*p*v;break;case"YZX":this._x=h*u*f+l*p*v,this._y=l*p*f+h*u*v,this._z=l*u*v-h*p*f,this._w=l*u*f-h*p*v;break;case"XZY":this._x=h*u*f-l*p*v,this._y=l*p*f-h*u*v,this._z=l*u*v+h*p*f,this._w=l*u*f+h*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lo.copy(this).projectOnVector(t),this.sub(lo)}reflect(t){return this.sub(lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new O,dc=new yi;class Xr{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(s,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),Kr.subVectors(this.max,hr),Pi.subVectors(t.a,hr),Li.subVectors(t.b,hr),Ii.subVectors(t.c,hr),Fn.subVectors(Li,Pi),Bn.subVectors(Ii,Li),ri.subVectors(Pi,Ii);let e=[0,-Fn.z,Fn.y,0,-Bn.z,Bn.y,0,-ri.z,ri.y,Fn.z,0,-Fn.x,Bn.z,0,-Bn.x,ri.z,0,-ri.x,-Fn.y,Fn.x,0,-Bn.y,Bn.x,0,-ri.y,ri.x,0];return!uo(e,Pi,Li,Ii,Kr)||(e=[1,0,0,0,1,0,0,0,1],!uo(e,Pi,Li,Ii,Kr))?!1:(Jr.crossVectors(Fn,Bn),e=[Jr.x,Jr.y,Jr.z],uo(e,Pi,Li,Ii,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new O,new O,new O,new O,new O,new O,new O,new O],hn=new O,Zr=new Xr,Pi=new O,Li=new O,Ii=new O,Fn=new O,Bn=new O,ri=new O,hr=new O,Kr=new O,Jr=new O,si=new O;function uo(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){si.fromArray(i,s);const a=r.x*Math.abs(si.x)+r.y*Math.abs(si.y)+r.z*Math.abs(si.z),c=t.dot(si),l=e.dot(si),u=n.dot(si);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const tf=new Xr,fr=new O,ho=new O;class js{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);const e=fr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(fr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(ho)),this.expandByPoint(fr.copy(t.center).sub(ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new O,fo=new O,$r=new O,zn=new O,po=new O,Qr=new O,mo=new O;class Zs{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){fo.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(fo);const s=t.distanceTo(e)*.5,o=-this.direction.dot($r),a=zn.dot(this.direction),c=-zn.dot($r),l=zn.lengthSq(),u=Math.abs(1-o*o);let f,h,p,v;if(u>0)if(f=o*c-a,h=o*a-c,v=s*u,f>=0)if(h>=-v)if(h<=v){const M=1/u;f*=M,h*=M,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-v?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l):h<=v?(f=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(fo).addScaledVector($r,h),p}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),r=bn.dot(bn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,r,s){po.subVectors(e,t),Qr.subVectors(n,t),mo.crossVectors(po,Qr);let o=this.direction.dot(mo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zn.subVectors(this.origin,t);const c=a*this.direction.dot(Qr.crossVectors(zn,Qr));if(c<0)return null;const l=a*this.direction.dot(po.cross(zn));if(l<0||c+l>o)return null;const u=-a*zn.dot(mo);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,r,s,o,a,c,l,u,f,h,p,v,M,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,f,h,p,v,M,g)}set(t,e,n,r,s,o,a,c,l,u,f,h,p,v,M,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=v,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Di.setFromMatrixColumn(t,0).length(),s=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const h=o*u,p=o*f,v=a*u,M=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+v*l,e[5]=h-M*l,e[9]=-a*c,e[2]=M-h*l,e[6]=v+p*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*u,p=c*f,v=l*u,M=l*f;e[0]=h+M*a,e[4]=v*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-v,e[6]=M+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*u,p=c*f,v=l*u,M=l*f;e[0]=h-M*a,e[4]=-o*f,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*u,e[9]=M-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*u,p=o*f,v=a*u,M=a*f;e[0]=c*u,e[4]=v*l-p,e[8]=h*l+M,e[1]=c*f,e[5]=M*l+h,e[9]=p*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,p=o*l,v=a*c,M=a*l;e[0]=c*u,e[4]=M-h*f,e[8]=v*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+v,e[10]=h-M*f}else if(t.order==="XZY"){const h=o*c,p=o*l,v=a*c,M=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+M,e[5]=o*u,e[9]=p*f-v,e[2]=v*f-p,e[6]=a*u,e[10]=M*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ef,t,nf)}lookAt(t,e,n){const r=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),kn.crossVectors(n,Ze),kn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),kn.crossVectors(n,Ze)),kn.normalize(),ts.crossVectors(Ze,kn),r[0]=kn.x,r[4]=ts.x,r[8]=Ze.x,r[1]=kn.y,r[5]=ts.y,r[9]=Ze.y,r[2]=kn.z,r[6]=ts.z,r[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],v=n[2],M=n[6],g=n[10],d=n[14],b=n[3],x=n[7],y=n[11],F=n[15],L=r[0],R=r[4],C=r[8],E=r[12],_=r[1],A=r[5],B=r[9],k=r[13],W=r[2],q=r[6],$=r[10],lt=r[14],K=r[3],ft=r[7],pt=r[11],vt=r[15];return s[0]=o*L+a*_+c*W+l*K,s[4]=o*R+a*A+c*q+l*ft,s[8]=o*C+a*B+c*$+l*pt,s[12]=o*E+a*k+c*lt+l*vt,s[1]=u*L+f*_+h*W+p*K,s[5]=u*R+f*A+h*q+p*ft,s[9]=u*C+f*B+h*$+p*pt,s[13]=u*E+f*k+h*lt+p*vt,s[2]=v*L+M*_+g*W+d*K,s[6]=v*R+M*A+g*q+d*ft,s[10]=v*C+M*B+g*$+d*pt,s[14]=v*E+M*k+g*lt+d*vt,s[3]=b*L+x*_+y*W+F*K,s[7]=b*R+x*A+y*q+F*ft,s[11]=b*C+x*B+y*$+F*pt,s[15]=b*E+x*k+y*lt+F*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],p=t[14],v=t[3],M=t[7],g=t[11],d=t[15];return v*(+s*c*f-r*l*f-s*a*h+n*l*h+r*a*p-n*c*p)+M*(+e*c*p-e*l*h+s*o*h-r*o*p+r*l*u-s*c*u)+g*(+e*l*f-e*a*p-s*o*f+n*o*p+s*a*u-n*l*u)+d*(-r*a*u-e*c*f+e*a*h+r*o*f-n*o*h+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],p=t[11],v=t[12],M=t[13],g=t[14],d=t[15],b=f*g*l-M*h*l+M*c*p-a*g*p-f*c*d+a*h*d,x=v*h*l-u*g*l-v*c*p+o*g*p+u*c*d-o*h*d,y=u*M*l-v*f*l+v*a*p-o*M*p-u*a*d+o*f*d,F=v*f*c-u*M*c-v*a*h+o*M*h+u*a*g-o*f*g,L=e*b+n*x+r*y+s*F;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/L;return t[0]=b*R,t[1]=(M*h*s-f*g*s-M*r*p+n*g*p+f*r*d-n*h*d)*R,t[2]=(a*g*s-M*c*s+M*r*l-n*g*l-a*r*d+n*c*d)*R,t[3]=(f*c*s-a*h*s-f*r*l+n*h*l+a*r*p-n*c*p)*R,t[4]=x*R,t[5]=(u*g*s-v*h*s+v*r*p-e*g*p-u*r*d+e*h*d)*R,t[6]=(v*c*s-o*g*s-v*r*l+e*g*l+o*r*d-e*c*d)*R,t[7]=(o*h*s-u*c*s+u*r*l-e*h*l-o*r*p+e*c*p)*R,t[8]=y*R,t[9]=(v*f*s-u*M*s-v*n*p+e*M*p+u*n*d-e*f*d)*R,t[10]=(o*M*s-v*a*s+v*n*l-e*M*l-o*n*d+e*a*d)*R,t[11]=(u*a*s-o*f*s-u*n*l+e*f*l+o*n*p-e*a*p)*R,t[12]=F*R,t[13]=(u*M*r-v*f*r+v*n*h-e*M*h-u*n*g+e*f*g)*R,t[14]=(v*a*r-o*M*r-v*n*c+e*M*c+o*n*g-e*a*g)*R,t[15]=(o*f*r-u*a*r+u*n*c-e*f*c-o*n*h+e*a*h)*R,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,f=a+a,h=s*l,p=s*u,v=s*f,M=o*u,g=o*f,d=a*f,b=c*l,x=c*u,y=c*f,F=n.x,L=n.y,R=n.z;return r[0]=(1-(M+d))*F,r[1]=(p+y)*F,r[2]=(v-x)*F,r[3]=0,r[4]=(p-y)*L,r[5]=(1-(h+d))*L,r[6]=(g+b)*L,r[7]=0,r[8]=(v+x)*R,r[9]=(g-b)*R,r[10]=(1-(h+M))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Di.set(r[0],r[1],r[2]).length();const o=Di.set(r[4],r[5],r[6]).length(),a=Di.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],fn.copy(this);const l=1/s,u=1/o,f=1/a;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=f,fn.elements[9]*=f,fn.elements[10]*=f,e.setFromRotationMatrix(fn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=In){const c=this.elements,l=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),h=(n+r)/(n-r);let p,v;if(a===In)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Bs)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=In){const c=this.elements,l=1/(e-t),u=1/(n-r),f=1/(o-s),h=(e+t)*l,p=(n+r)*u;let v,M;if(a===In)v=(o+s)*f,M=-2*f;else if(a===Bs)v=s*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=M,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new O,fn=new pe,ef=new O(0,0,0),nf=new O(1,1,1),kn=new O,ts=new O,Ze=new O,pc=new pe,mc=new yi;class xn{constructor(t=0,e=0,n=0,r=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class ka{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rf=0;const gc=new O,Ui=new yi,Tn=new pe,es=new O,dr=new O,sf=new O,of=new yi,_c=new O(1,0,0),vc=new O(0,1,0),xc=new O(0,0,1),Mc={type:"added"},af={type:"removed"},Ni={type:"childadded",child:null},go={type:"childremoved",child:null};class we extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new O,e=new xn,n=new yi,r=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pe},normalMatrix:{value:new ie}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?es.copy(t):es.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(dr,es,this.up):Tn.lookAt(es,dr,this.up),this.quaternion.setFromRotationMatrix(Tn),r&&(Tn.extractRotation(r.matrixWorld),Ui.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}we.DEFAULT_UP=new O(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new O,An=new O,_o=new O,wn=new O,Oi=new O,Fi=new O,yc=new O,vo=new O,xo=new O,Mo=new O;class gn{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),dn.subVectors(t,e),r.cross(dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){dn.subVectors(r,e),An.subVectors(n,e),_o.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(An),c=dn.dot(_o),l=An.dot(An),u=An.dot(_o),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(l*c-a*u)*h,v=(o*u-a*c)*h;return s.set(1-p-v,v,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wn.x),c.addScaledVector(o,wn.y),c.addScaledVector(a,wn.z),c)}static isFrontFacing(t,e,n,r){return dn.subVectors(n,e),An.subVectors(t,e),dn.cross(An).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),dn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Oi.subVectors(r,n),Fi.subVectors(s,n),vo.subVectors(t,n);const c=Oi.dot(vo),l=Fi.dot(vo);if(c<=0&&l<=0)return e.copy(n);xo.subVectors(t,r);const u=Oi.dot(xo),f=Fi.dot(xo);if(u>=0&&f<=u)return e.copy(r);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Oi,o);Mo.subVectors(t,s);const p=Oi.dot(Mo),v=Fi.dot(Mo);if(v>=0&&p<=v)return e.copy(s);const M=p*l-c*v;if(M<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(Fi,a);const g=u*v-p*f;if(g<=0&&f-u>=0&&p-v>=0)return yc.subVectors(s,r),a=(f-u)/(f-u+(p-v)),e.copy(r).addScaledVector(yc,a);const d=1/(g+M+h);return o=M*d,a=h*d,e.copy(n).addScaledVector(Oi,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function yo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=de.workingColorSpace){if(t=Ba(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=yo(o,s,t+1/3),this.g=yo(o,s,t),this.b=yo(o,s,t-1/3)}return de.toWorkingColorSpace(this,r),this}setStyle(t,e=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=Xl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=ao(t.r),this.g=ao(t.g),this.b=ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return de.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Te(Ue.r*255,0,255))*65536+Math.round(Te(Ue.g*255,0,255))*256+Math.round(Te(Ue.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,r=Ue.g,s=Ue.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Je){de.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,r=Ue.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ns);const n=Tr(Hn.h,ns.h,e),r=Tr(Hn.s,ns.s,e),s=Tr(Hn.l,ns.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new $t;$t.NAMES=Xl;let cf=0;class ei extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=Ji,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Vo,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}}class Si extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new O,is=new xt;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return za("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)is.fromBufferAttribute(this,e),is.applyMatrix3(t),this.setXY(e,is.x,is.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}}class Yl extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ql extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let lf=0;const en=new pe,So=new we,Bi=new O,Ke=new Xr,pr=new Xr,Pe=new O;class ge extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vl(t)?ql:Yl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){const e=[];for(let n=0,r=t.length;n<r;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new re(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Ke.setFromBufferAttribute(s),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Ke.min,pr.min),Ke.expandByPoint(Pe),Pe.addVectors(Ke.max,pr.max),Ke.expandByPoint(Pe)):(Ke.expandByPoint(pr.min),Ke.expandByPoint(pr.max))}Ke.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Pe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Pe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pe.fromBufferAttribute(a,l),c&&(Bi.fromBufferAttribute(t,l),Pe.add(Bi)),r=Math.max(r,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new O,c[C]=new O;const l=new O,u=new O,f=new O,h=new xt,p=new xt,v=new xt,M=new O,g=new O;function d(C,E,_){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,_),h.fromBufferAttribute(s,C),p.fromBufferAttribute(s,E),v.fromBufferAttribute(s,_),u.sub(l),f.sub(l),p.sub(h),v.sub(h);const A=1/(p.x*v.y-v.x*p.y);isFinite(A)&&(M.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(A),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(A),a[C].add(M),a[E].add(M),a[_].add(M),c[C].add(g),c[E].add(g),c[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,E=b.length;C<E;++C){const _=b[C],A=_.start,B=_.count;for(let k=A,W=A+B;k<W;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new O,y=new O,F=new O,L=new O;function R(C){F.fromBufferAttribute(r,C),L.copy(F);const E=a[C];x.copy(E),x.sub(F.multiplyScalar(F.dot(E))).normalize(),y.crossVectors(L,E);const A=y.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,A)}for(let C=0,E=b.length;C<E;++C){const _=b[C],A=_.start,B=_.count;for(let k=A,W=A+B;k<W;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,u=new O,f=new O;if(t)for(let h=0,p=t.count;h<p;h+=3){const v=t.getX(h+0),M=t.getX(h+1),g=t.getX(h+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,M),o.fromBufferAttribute(e,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let p=0,v=0;for(let M=0,g=c.length;M<g;M++){a.isInterleavedBufferAttribute?p=c[M]*a.data.stride+a.offset:p=c[M]*u;for(let d=0;d<u;d++)h[v++]=l[p++]}return new Be(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sc=new pe,oi=new Zs,rs=new js,Ec=new O,zi=new O,ki=new O,Hi=new O,Eo=new O,ss=new O,os=new xt,as=new xt,cs=new xt,bc=new O,Tc=new O,Ac=new O,ls=new O,us=new O;class Ae extends we{constructor(t=new ge,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){ss.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(Eo.fromBufferAttribute(f,t),o?ss.addScaledVector(Eo,u):ss.addScaledVector(Eo.sub(e),u))}e.add(ss)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere),rs.applyMatrix4(s),oi.copy(t.ray).recast(t.near),!(rs.containsPoint(oi.origin)===!1&&(oi.intersectSphere(rs,Ec)===null||oi.origin.distanceToSquared(Ec)>(t.far-t.near)**2))&&(Sc.copy(s).invert(),oi.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=h.length;v<M;v++){const g=h[v],d=o[g.materialIndex],b=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,F=x;y<F;y+=3){const L=a.getX(y),R=a.getX(y+1),C=a.getX(y+2);r=hs(this,d,t,n,l,u,f,L,R,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const v=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=v,d=M;g<d;g+=3){const b=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);r=hs(this,o,t,n,l,u,f,b,x,y),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,M=h.length;v<M;v++){const g=h[v],d=o[g.materialIndex],b=Math.max(g.start,p.start),x=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,F=x;y<F;y+=3){const L=y,R=y+1,C=y+2;r=hs(this,d,t,n,l,u,f,L,R,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const v=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let g=v,d=M;g<d;g+=3){const b=g,x=g+1,y=g+2;r=hs(this,o,t,n,l,u,f,b,x,y),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}}function uf(i,t,e,n,r,s,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===$n,a),c===null)return null;us.copy(a),us.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(us);return l<e.near||l>e.far?null:{distance:l,point:us.clone(),object:i}}function hs(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,zi),i.getVertexPosition(c,ki),i.getVertexPosition(l,Hi);const u=uf(i,t,e,n,zi,ki,Hi,ls);if(u){r&&(os.fromBufferAttribute(r,a),as.fromBufferAttribute(r,c),cs.fromBufferAttribute(r,l),u.uv=gn.getInterpolation(ls,zi,ki,Hi,os,as,cs,new xt)),s&&(os.fromBufferAttribute(s,a),as.fromBufferAttribute(s,c),cs.fromBufferAttribute(s,l),u.uv1=gn.getInterpolation(ls,zi,ki,Hi,os,as,cs,new xt)),o&&(bc.fromBufferAttribute(o,a),Tc.fromBufferAttribute(o,c),Ac.fromBufferAttribute(o,l),u.normal=gn.getInterpolation(ls,zi,ki,Hi,bc,Tc,Ac,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new O,materialIndex:0};gn.getNormal(zi,ki,Hi,f.normal),u.face=f}return u}class ni extends ge{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,p=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function v(M,g,d,b,x,y,F,L,R,C,E){const _=y/R,A=F/C,B=y/2,k=F/2,W=L/2,q=R+1,$=C+1;let lt=0,K=0;const ft=new O;for(let pt=0;pt<$;pt++){const vt=pt*A-k;for(let Lt=0;Lt<q;Lt++){const Zt=Lt*_-B;ft[M]=Zt*b,ft[g]=vt*x,ft[d]=W,l.push(ft.x,ft.y,ft.z),ft[M]=0,ft[g]=0,ft[d]=L>0?1:-1,u.push(ft.x,ft.y,ft.z),f.push(Lt/R),f.push(1-pt/C),lt+=1}}for(let pt=0;pt<C;pt++)for(let vt=0;vt<R;vt++){const Lt=h+vt+q*pt,Zt=h+vt+q*(pt+1),ot=h+(vt+1)+q*(pt+1),ut=h+(vt+1)+q*pt;c.push(Lt,Zt,ut),c.push(Zt,ot,ut),K+=6}a.addGroup(p,K,E),p+=K,h+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function sr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=sr(i[e]);for(const r in n)t[r]=n[r]}return t}function hf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const ff={clone:sr,merge:Ve};var df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zl extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new O,wc=new xt,Rc=new xt;class $e extends Zl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,wc,Rc),e.subVectors(Rc,wc)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(br*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Gi=1;class mf extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $e(Vi,Gi,t,e);r.layers=this.layers,this.add(r);const s=new $e(Vi,Gi,t,e);s.layers=this.layers,this.add(s);const o=new $e(Vi,Gi,t,e);o.layers=this.layers,this.add(o);const a=new $e(Vi,Gi,t,e);a.layers=this.layers,this.add(a);const c=new $e(Vi,Gi,t,e);c.layers=this.layers,this.add(c);const l=new $e(Vi,Gi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Kl extends Fe{constructor(t,e,n,r,s,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gf extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Kl(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ni(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Kn});s.uniforms.tEquirect.value=e;const o=new Ae(r,s),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=pn),new mf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}const bo=new O,_f=new O,vf=new ie;class Yn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=bo.subVectors(n,e).cross(_f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(bo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vf.getNormalMatrix(t),r=this.coplanarPoint(bo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new js,fs=new O;class Ha{constructor(t=new Yn,e=new Yn,n=new Yn,r=new Yn,s=new Yn,o=new Yn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){const n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],f=r[6],h=r[7],p=r[8],v=r[9],M=r[10],g=r[11],d=r[12],b=r[13],x=r[14],y=r[15];if(n[0].setComponents(c-s,h-l,g-p,y-d).normalize(),n[1].setComponents(c+s,h+l,g+p,y+d).normalize(),n[2].setComponents(c+o,h+u,g+v,y+b).normalize(),n[3].setComponents(c-o,h-u,g-v,y-b).normalize(),n[4].setComponents(c-a,h-f,g-M,y-x).normalize(),e===In)n[5].setComponents(c+a,h+f,g+M,y+x).normalize();else if(e===Bs)n[5].setComponents(a,f,M,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(fs.x=r.normal.x>0?t.max.x:t.min.x,fs.y=r.normal.y>0?t.max.y:t.min.y,fs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(fs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jl(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function xf(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c._updateRange,h=c.updateRanges;if(i.bindBuffer(l,a),f.count===-1&&h.length===0&&i.bufferSubData(l,0,u),h.length!==0){for(let p=0,v=h.length;p<v;p++){const M=h[p];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}f.count!==-1&&(i.bufferSubData(l,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count),f.count=-1),c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}class or extends ge{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=t/a,h=e/c,p=[],v=[],M=[],g=[];for(let d=0;d<u;d++){const b=d*h-o;for(let x=0;x<l;x++){const y=x*f-s;v.push(y,-b,0),M.push(0,0,1),g.push(x/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){const x=b+l*d,y=b+l*(d+1),F=b+1+l*(d+1),L=b+1+l*d;p.push(x,y,L),p.push(y,F,L)}this.setIndex(p),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(M,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.width,t.height,t.widthSegments,t.heightSegments)}}var Mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Df=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gf=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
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
}`,cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hd=`uniform bool receiveShadow;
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
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_d=`PhysicalMaterial material;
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
#endif`,vd=`struct PhysicalMaterial {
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
}`,xd=`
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ed=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ad=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cd=`#if defined( USE_POINTS_UV )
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
#endif`,Pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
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
#endif`,Od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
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
#endif`,Gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rp=`float getShadowMask() {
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
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mp=`uniform sampler2D t2D;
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`#include <common>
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
}`,Ap=`#if DEPTH_PACKING == 3200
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
	#endif
}`,wp=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Up=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Op=`#define LAMBERT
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
}`,Fp=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,zp=`#define NORMAL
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
}`,kp=`#define NORMAL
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
}`,Hp=`#define PHONG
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
}`,Vp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define TOON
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
}`,Yp=`#define TOON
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
}`,qp=`uniform float size;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Kp=`uniform vec3 color;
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
}`,Jp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,$p=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Mf,alphahash_pars_fragment:yf,alphamap_fragment:Sf,alphamap_pars_fragment:Ef,alphatest_fragment:bf,alphatest_pars_fragment:Tf,aomap_fragment:Af,aomap_pars_fragment:wf,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:Pf,beginnormal_vertex:Lf,bsdfs:If,iridescence_fragment:Df,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Hf,color_vertex:Vf,common:Gf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:Yf,displacementmap_vertex:qf,emissivemap_fragment:jf,emissivemap_pars_fragment:Zf,colorspace_fragment:Kf,colorspace_pars_fragment:Jf,envmap_fragment:$f,envmap_common_pars_fragment:Qf,envmap_pars_fragment:td,envmap_pars_vertex:ed,envmap_physical_pars_fragment:fd,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:rd,fog_fragment:sd,fog_pars_fragment:od,gradientmap_pars_fragment:ad,lightmap_pars_fragment:cd,lights_lambert_fragment:ld,lights_lambert_pars_fragment:ud,lights_pars_begin:hd,lights_toon_fragment:dd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:_d,lights_physical_pars_fragment:vd,lights_fragment_begin:xd,lights_fragment_maps:Md,lights_fragment_end:yd,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:Ed,logdepthbuf_pars_vertex:bd,logdepthbuf_vertex:Td,map_fragment:Ad,map_pars_fragment:wd,map_particle_fragment:Rd,map_particle_pars_fragment:Cd,metalnessmap_fragment:Pd,metalnessmap_pars_fragment:Ld,morphinstance_vertex:Id,morphcolor_vertex:Dd,morphnormal_vertex:Ud,morphtarget_pars_vertex:Nd,morphtarget_vertex:Od,normal_fragment_begin:Fd,normal_fragment_maps:Bd,normal_pars_fragment:zd,normal_pars_vertex:kd,normal_vertex:Hd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Gd,clearcoat_normal_fragment_maps:Wd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:Yd,opaque_fragment:qd,packing:jd,premultiplied_alpha_fragment:Zd,project_vertex:Kd,dithering_fragment:Jd,dithering_pars_fragment:$d,roughnessmap_fragment:Qd,roughnessmap_pars_fragment:tp,shadowmap_pars_fragment:ep,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:rp,skinbase_vertex:sp,skinning_pars_vertex:op,skinning_vertex:ap,skinnormal_vertex:cp,specularmap_fragment:lp,specularmap_pars_fragment:up,tonemapping_fragment:hp,tonemapping_pars_fragment:fp,transmission_fragment:dp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:_p,worldpos_vertex:vp,background_vert:xp,background_frag:Mp,backgroundCube_vert:yp,backgroundCube_frag:Sp,cube_vert:Ep,cube_frag:bp,depth_vert:Tp,depth_frag:Ap,distanceRGBA_vert:wp,distanceRGBA_frag:Rp,equirect_vert:Cp,equirect_frag:Pp,linedashed_vert:Lp,linedashed_frag:Ip,meshbasic_vert:Dp,meshbasic_frag:Up,meshlambert_vert:Np,meshlambert_frag:Op,meshmatcap_vert:Fp,meshmatcap_frag:Bp,meshnormal_vert:zp,meshnormal_frag:kp,meshphong_vert:Hp,meshphong_frag:Vp,meshphysical_vert:Gp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:Yp,points_vert:qp,points_frag:jp,shadow_vert:Zp,shadow_frag:Kp,sprite_vert:Jp,sprite_frag:$p},Nt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Mn={basic:{uniforms:Ve([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ve([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ve([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ve([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ve([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ve([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ve([Nt.points,Nt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ve([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ve([Nt.common,Nt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ve([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ve([Nt.sprite,Nt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Ve([Nt.common,Nt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Ve([Nt.lights,Nt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Mn.physical={uniforms:Ve([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const ds={r:0,b:0,g:0},ci=new xn,Qp=new pe;function tm(i,t,e,n,r,s,o){const a=new $t(0);let c=s===!0?0:1,l,u,f=null,h=0,p=null;function v(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?e:t).get(x)),x}function M(b){let x=!1;const y=v(b);y===null?d(a,c):y&&y.isColor&&(d(y,1),x=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,x){const y=v(x);y&&(y.isCubeTexture||y.mapping===Ys)?(u===void 0&&(u=new Ae(new ni(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:sr(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ci.copy(x.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(ci)),u.material.toneMapped=de.getTransfer(y.colorSpace)!==ve,(f!==y||h!==y.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,p=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ae(new or(2,2),new Un({name:"BackgroundMaterial",uniforms:sr(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=de.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,x){b.getRGB(ds,jl(i)),n.buffers.color.setClear(ds.r,ds.g,ds.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:M,addToRenderList:g}}function em(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(_,A,B,k,W){let q=!1;const $=f(k,B,A);s!==$&&(s=$,l(s.object)),q=p(_,k,B,W),q&&v(_,k,B,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(_,A,B,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function f(_,A,B){const k=B.wireframe===!0;let W=n[_.id];W===void 0&&(W={},n[_.id]=W);let q=W[A.id];q===void 0&&(q={},W[A.id]=q);let $=q[k];return $===void 0&&($=h(c()),q[k]=$),$}function h(_){const A=[],B=[],k=[];for(let W=0;W<e;W++)A[W]=0,B[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:B,attributeDivisors:k,object:_,attributes:{},index:null}}function p(_,A,B,k){const W=s.attributes,q=A.attributes;let $=0;const lt=B.getAttributes();for(const K in lt)if(lt[K].location>=0){const pt=W[K];let vt=q[K];if(vt===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(vt=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(vt=_.instanceColor)),pt===void 0||pt.attribute!==vt||vt&&pt.data!==vt.data)return!0;$++}return s.attributesNum!==$||s.index!==k}function v(_,A,B,k){const W={},q=A.attributes;let $=0;const lt=B.getAttributes();for(const K in lt)if(lt[K].location>=0){let pt=q[K];pt===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor));const vt={};vt.attribute=pt,pt&&pt.data&&(vt.data=pt.data),W[K]=vt,$++}s.attributes=W,s.attributesNum=$,s.index=k}function M(){const _=s.newAttributes;for(let A=0,B=_.length;A<B;A++)_[A]=0}function g(_){d(_,0)}function d(_,A){const B=s.newAttributes,k=s.enabledAttributes,W=s.attributeDivisors;B[_]=1,k[_]===0&&(i.enableVertexAttribArray(_),k[_]=1),W[_]!==A&&(i.vertexAttribDivisor(_,A),W[_]=A)}function b(){const _=s.newAttributes,A=s.enabledAttributes;for(let B=0,k=A.length;B<k;B++)A[B]!==_[B]&&(i.disableVertexAttribArray(B),A[B]=0)}function x(_,A,B,k,W,q,$){$===!0?i.vertexAttribIPointer(_,A,B,W,q):i.vertexAttribPointer(_,A,B,k,W,q)}function y(_,A,B,k){M();const W=k.attributes,q=B.getAttributes(),$=A.defaultAttributeValues;for(const lt in q){const K=q[lt];if(K.location>=0){let ft=W[lt];if(ft===void 0&&(lt==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),lt==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor)),ft!==void 0){const pt=ft.normalized,vt=ft.itemSize,Lt=t.get(ft);if(Lt===void 0)continue;const Zt=Lt.buffer,ot=Lt.type,ut=Lt.bytesPerElement,It=ot===i.INT||ot===i.UNSIGNED_INT||ft.gpuType===Pa;if(ft.isInterleavedBufferAttribute){const Et=ft.data,Rt=Et.stride,Xt=ft.offset;if(Et.isInstancedInterleavedBuffer){for(let Ot=0;Ot<K.locationSize;Ot++)d(K.location+Ot,Et.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Ot=0;Ot<K.locationSize;Ot++)g(K.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Ot=0;Ot<K.locationSize;Ot++)x(K.location+Ot,vt/K.locationSize,ot,pt,Rt*ut,(Xt+vt/K.locationSize*Ot)*ut,It)}else{if(ft.isInstancedBufferAttribute){for(let Et=0;Et<K.locationSize;Et++)d(K.location+Et,ft.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Et=0;Et<K.locationSize;Et++)g(K.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Et=0;Et<K.locationSize;Et++)x(K.location+Et,vt/K.locationSize,ot,pt,vt*ut,vt/K.locationSize*Et*ut,It)}}else if($!==void 0){const pt=$[lt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(K.location,pt);break;case 3:i.vertexAttrib3fv(K.location,pt);break;case 4:i.vertexAttrib4fv(K.location,pt);break;default:i.vertexAttrib1fv(K.location,pt)}}}}b()}function F(){C();for(const _ in n){const A=n[_];for(const B in A){const k=A[B];for(const W in k)u(k[W].object),delete k[W];delete A[B]}delete n[_]}}function L(_){if(n[_.id]===void 0)return;const A=n[_.id];for(const B in A){const k=A[B];for(const W in k)u(k[W].object),delete k[W];delete A[B]}delete n[_.id]}function R(_){for(const A in n){const B=n[A];if(B[_.id]===void 0)continue;const k=B[_.id];for(const W in k)u(k[W].object),delete k[W];delete B[_.id]}}function C(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:g,disableUnusedAttributes:b}}function nm(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v];e.update(p,n,1)}function c(l,u,f,h){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)o(l[v],u[v],h[v]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let v=0;for(let M=0;M<f;M++)v+=u[M];for(let M=0;M<h.length;M++)e.update(v,n,h[M])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function im(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==_n&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const R=L===Wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Dn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ln&&!R)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,F=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:M,maxAttributes:g,maxVertexUniforms:d,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:y,maxSamples:F}}function rm(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Yn,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){const v=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!r||v===null||v.length===0||s&&!g)s?u(null):l();else{const b=s?0:n,x=b*4;let y=d.clippingState||null;c.value=y,y=u(v,h,x,p);for(let F=0;F!==x;++F)y[F]=e[F];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,v){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=c.value,v!==!0||g===null){const d=p+M*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<d)&&(g=new Float32Array(d));for(let x=0,y=p;x!==M;++x,y+=4)o.copy(f[x]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function sm(i){let t=new WeakMap;function e(o,a){return a===Go?o.mapping=er:a===Wo&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Go||a===Wo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new gf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class $l extends Zl{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Zi=4,Cc=[.125,.215,.35,.446,.526,.582],fi=20,To=new $l,Pc=new $t;let Ao=null,wo=0,Ro=0,Co=!1;const ui=(1+Math.sqrt(5))/2,Wi=1/ui,Lc=[new O(-ui,Wi,0),new O(ui,Wi,0),new O(-Wi,0,ui),new O(Wi,0,ui),new O(0,ui,-Wi),new O(0,ui,Wi),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Ao=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ao,wo,Ro),this._renderer.xr.enabled=Co,t.scissorTest=!1,ps(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ao=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Wr,format:_n,colorSpace:ti,depthBuffer:!1},r=Dc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=om(s)),this._blurMaterial=am(s,t,e)}return r}_compileMaterial(t){const e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,To)}_sceneToCubeUV(t,e,n,r){const a=new $e(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Pc),u.toneMapping=Jn,u.autoClear=!1;const p=new Si({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),v=new Ae(new ni,p);let M=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,M=!0):(p.color.copy(Pc),M=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):b===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const x=this._cubeSize;ps(r,b*x,d>2?x:0,x,x),u.setRenderTarget(r),M&&u.render(v,a),u.render(t,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===er||t.mapping===nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;ps(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,To)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lc[(r-s-1)%Lc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Ae(this._lodPlanes[r],l),h=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*fi-1),M=s/v,g=isFinite(s)?1+Math.floor(u*M):fi;g>fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fi}`);const d=[];let b=0;for(let R=0;R<fi;++R){const C=R/M,E=Math.exp(-C*C/2);d.push(E),R===0?b+=E:R<g&&(b+=2*E)}for(let R=0;R<d.length;R++)d[R]=d[R]/b;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=v,h.mipInt.value=x-n;const y=this._sizeLods[r],F=3*y*(r>x-Zi?r-x+Zi:0),L=4*(this._cubeSize-y);ps(e,F,L,3*y,2*y),c.setRenderTarget(e),c.render(f,To)}}function om(i){const t=[],e=[],n=[];let r=i;const s=i-Zi+1+Cc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Zi?c=Cc[o-i+Zi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,v=6,M=3,g=2,d=1,b=new Float32Array(M*v*p),x=new Float32Array(g*v*p),y=new Float32Array(d*v*p);for(let L=0;L<p;L++){const R=L%3*2/3-1,C=L>2?0:-1,E=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];b.set(E,M*v*L),x.set(h,g*v*L);const _=[L,L,L,L,L,L];y.set(_,d*v*L)}const F=new ge;F.setAttribute("position",new Be(b,M)),F.setAttribute("uv",new Be(x,g)),F.setAttribute("faceIndex",new Be(y,d)),t.push(F),r>Zi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dc(i,t,e){const n=new Mi(i,t,e);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ps(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function am(i,t,e){const n=new Float32Array(fi),r=new O(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Va(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Uc(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Va(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Nc(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Va(){return`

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
	`}function cm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Go||c===Wo,u=c===er||c===nr;if(l||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Ic(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(e===null&&(e=new Ic(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&za("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function um(i,t,e,n){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const v in h.attributes)t.remove(h.attributes[v]);for(const v in h.morphAttributes){const M=h.morphAttributes[v];for(let g=0,d=M.length;g<d;g++)t.remove(M[g])}h.removeEventListener("dispose",o),delete r[h.id];const p=s.get(h);p&&(t.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const v in h)t.update(h[v],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const v in p){const M=p[v];for(let g=0,d=M.length;g<d;g++)t.update(M[g],i.ARRAY_BUFFER)}}function l(f){const h=[],p=f.index,v=f.attributes.position;let M=0;if(p!==null){const b=p.array;M=p.version;for(let x=0,y=b.length;x<y;x+=3){const F=b[x+0],L=b[x+1],R=b[x+2];h.push(F,L,L,R,R,F)}}else if(v!==void 0){const b=v.array;M=v.version;for(let x=0,y=b.length/3-1;x<y;x+=3){const F=x+0,L=x+1,R=x+2;h.push(F,L,L,R,R,F)}}else return;const g=new(Vl(h)?ql:Yl)(h,1);g.version=M;const d=s.get(f);d&&t.remove(d),s.set(f,g)}function u(f){const h=s.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function hm(i,t,e){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,p){i.drawElements(n,p,s,h*o),e.update(p,n,1)}function l(h,p,v){v!==0&&(i.drawElementsInstanced(n,p,s,h*o,v),e.update(p,n,v))}function u(h,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,v);let g=0;for(let d=0;d<v;d++)g+=p[d];e.update(g,n,1)}function f(h,p,v,M){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],M[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,M,0,v);let d=0;for(let b=0;b<v;b++)d+=p[b];for(let b=0;b<M.length;b++)e.update(d,n,M[b])}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function fm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function dm(i,t,e){const n=new WeakMap,r=new xe;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var p=_;h!==void 0&&h.texture.dispose();const v=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),M===!0&&(y=2),g===!0&&(y=3);let F=a.attributes.position.count*y,L=1;F>t.maxTextureSize&&(L=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const R=new Float32Array(F*L*4*f),C=new Wl(R,F,L,f);C.type=Ln,C.needsUpdate=!0;const E=y*4;for(let A=0;A<f;A++){const B=d[A],k=b[A],W=x[A],q=F*L*4*A;for(let $=0;$<B.count;$++){const lt=$*E;v===!0&&(r.fromBufferAttribute(B,$),R[q+lt+0]=r.x,R[q+lt+1]=r.y,R[q+lt+2]=r.z,R[q+lt+3]=0),M===!0&&(r.fromBufferAttribute(k,$),R[q+lt+4]=r.x,R[q+lt+5]=r.y,R[q+lt+6]=r.z,R[q+lt+7]=0),g===!0&&(r.fromBufferAttribute(W,$),R[q+lt+8]=r.x,R[q+lt+9]=r.y,R[q+lt+10]=r.z,R[q+lt+11]=W.itemSize===4?r.w:1)}}h={count:f,texture:C,size:new xt(F,L)},n.set(a,h),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let v=0;for(let g=0;g<l.length;g++)v+=l[g];const M=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",M),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function pm(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}class Ql extends Fe{constructor(t,e,n,r,s,o,a,c,l,u=$i){if(u!==$i&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===$i&&(n=xi),n===void 0&&u===rr&&(n=ir),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const tu=new Fe,Oc=new Ql(1,1),eu=new Wl,nu=new Qh,iu=new Kl,Fc=[],Bc=[],zc=new Float32Array(16),kc=new Float32Array(9),Hc=new Float32Array(4);function ur(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Fc[r];if(s===void 0&&(s=new Float32Array(r),Fc[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ks(i,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function xm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Hc.set(n),i.uniformMatrix2fv(this.addr,!1,Hc),Ce(e,n)}}function Mm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),Ce(e,n)}}function ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;zc.set(n),i.uniformMatrix4fv(this.addr,!1,zc),Ce(e,n)}}function Sm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Am(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Pm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Oc.compareFunction=kl,s=Oc):s=tu,e.setTexture2D(t||s,r)}function Lm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||nu,r)}function Im(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||iu,r)}function Dm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||eu,r)}function Um(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return vm;case 35674:return xm;case 35675:return Mm;case 35676:return ym;case 5124:case 35670:return Sm;case 35667:case 35671:return Em;case 35668:case 35672:return bm;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return wm;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Dm}}function Nm(i,t){i.uniform1fv(this.addr,t)}function Om(i,t){const e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Fm(i,t){const e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function Bm(i,t){const e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function zm(i,t){const e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function km(i,t){const e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hm(i,t){const e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vm(i,t){i.uniform1iv(this.addr,t)}function Gm(i,t){i.uniform2iv(this.addr,t)}function Wm(i,t){i.uniform3iv(this.addr,t)}function Xm(i,t){i.uniform4iv(this.addr,t)}function Ym(i,t){i.uniform1uiv(this.addr,t)}function qm(i,t){i.uniform2uiv(this.addr,t)}function jm(i,t){i.uniform3uiv(this.addr,t)}function Zm(i,t){i.uniform4uiv(this.addr,t)}function Km(i,t,e){const n=this.cache,r=t.length,s=Ks(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||tu,s[o])}function Jm(i,t,e){const n=this.cache,r=t.length,s=Ks(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||nu,s[o])}function $m(i,t,e){const n=this.cache,r=t.length,s=Ks(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||iu,s[o])}function Qm(i,t,e){const n=this.cache,r=t.length,s=Ks(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||eu,s[o])}function t0(i){switch(i){case 5126:return Nm;case 35664:return Om;case 35665:return Fm;case 35666:return Bm;case 35674:return zm;case 35675:return km;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return Ym;case 36294:return qm;case 36295:return jm;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Qm}}class e0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Um(e.type)}}class n0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t0(e.type)}}class i0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Po=/(\w+)(\])?(\[|\.)?/g;function Vc(i,t){i.seq.push(t),i.map[t.id]=t}function r0(i,t,e){const n=i.name,r=n.length;for(Po.lastIndex=0;;){const s=Po.exec(n),o=Po.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Vc(e,l===void 0?new e0(a,i,t):new n0(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new i0(a),Vc(e,f)),e=f}}}class Ls{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);r0(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Gc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const s0=37297;let o0=0;function a0(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function c0(i){const t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(i);let n;switch(t===e?n="":t===Fs&&e===Os?n="LinearDisplayP3ToLinearSRGB":t===Os&&e===Fs&&(n="LinearSRGBToLinearDisplayP3"),i){case ti:case qs:return[n,"LinearTransferOETF"];case Je:case Fa:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Wc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+a0(i.getShaderSource(t),o)}else return r}function l0(i,t){const e=c0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function u0(i,t){let e;switch(t){case fh:e="Linear";break;case dh:e="Reinhard";break;case ph:e="OptimizedCineon";break;case mh:e="ACESFilmic";break;case _h:e="AgX";break;case vh:e="Neutral";break;case gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function h0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function f0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Sr(i){return i!==""}function Xc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(i){return i.replace(p0,g0)}const m0=new Map;function g0(i,t){let e=ne[t];if(e===void 0){const n=m0.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ma(e)}const _0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(i){return i.replace(_0,v0)}function v0(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function x0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function M0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function S0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xs:t="ENVMAP_BLENDING_MULTIPLY";break;case uh:t="ENVMAP_BLENDING_MIX";break;case hh:t="ENVMAP_BLENDING_ADD";break}return t}function E0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function b0(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=x0(e),l=M0(e),u=y0(e),f=S0(e),h=E0(e),p=h0(e),v=f0(s),M=r.createProgram();let g,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Sr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Sr).join(`
`),d.length>0&&(d+=`
`)):(g=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),d=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Jn?u0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,l0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=Ma(o),o=Xc(o,e),o=Yc(o,e),a=Ma(a),a=Xc(a,e),a=Yc(a,e),o=qc(o),a=qc(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=b+g+o,y=b+d+a,F=Gc(r,r.VERTEX_SHADER,x),L=Gc(r,r.FRAGMENT_SHADER,y);r.attachShader(M,F),r.attachShader(M,L),e.index0AttributeName!==void 0?r.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function R(A){if(i.debug.checkShaderErrors){const B=r.getProgramInfoLog(M).trim(),k=r.getShaderInfoLog(F).trim(),W=r.getShaderInfoLog(L).trim();let q=!0,$=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,F,L);else{const lt=Wc(r,F,"vertex"),K=Wc(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+lt+`
`+K)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||W==="")&&($=!1);$&&(A.diagnostics={runnable:q,programLog:B,vertexShader:{log:k,prefix:g},fragmentShader:{log:W,prefix:d}})}r.deleteShader(F),r.deleteShader(L),C=new Ls(r,M),E=d0(r,M)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(M,s0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o0++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=F,this.fragmentShader=L,this}let T0=0;class A0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new w0(t),e.set(t,n)),n}}class w0{constructor(t){this.id=T0++,this.code=t,this.usedTimes=0}}function R0(i,t,e,n,r,s,o){const a=new ka,c=new A0,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,_,A,B,k){const W=B.fog,q=k.geometry,$=E.isMeshStandardMaterial?B.environment:null,lt=(E.isMeshStandardMaterial?e:t).get(E.envMap||$),K=lt&&lt.mapping===Ys?lt.image.height:null,ft=v[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vt=pt!==void 0?pt.length:0;let Lt=0;q.morphAttributes.position!==void 0&&(Lt=1),q.morphAttributes.normal!==void 0&&(Lt=2),q.morphAttributes.color!==void 0&&(Lt=3);let Zt,ot,ut,It;if(ft){const ee=Mn[ft];Zt=ee.vertexShader,ot=ee.fragmentShader}else Zt=E.vertexShader,ot=E.fragmentShader,c.update(E),ut=c.getVertexShaderID(E),It=c.getFragmentShaderID(E);const Et=i.getRenderTarget(),Rt=k.isInstancedMesh===!0,Xt=k.isBatchedMesh===!0,Ot=!!E.map,te=!!E.matcap,P=!!lt,Mt=!!E.aoMap,gt=!!E.lightMap,St=!!E.bumpMap,ct=!!E.normalMap,Ht=!!E.displacementMap,yt=!!E.emissiveMap,Pt=!!E.metalnessMap,U=!!E.roughnessMap,S=E.anisotropy>0,Q=E.clearcoat>0,at=E.dispersion>0,_t=E.iridescence>0,dt=E.sheen>0,zt=E.transmission>0,ht=S&&!!E.anisotropyMap,Ct=Q&&!!E.clearcoatMap,Y=Q&&!!E.clearcoatNormalMap,j=Q&&!!E.clearcoatRoughnessMap,tt=_t&&!!E.iridescenceMap,w=_t&&!!E.iridescenceThicknessMap,D=dt&&!!E.sheenColorMap,V=dt&&!!E.sheenRoughnessMap,G=!!E.specularMap,H=!!E.specularColorMap,it=!!E.specularIntensityMap,m=zt&&!!E.transmissionMap,N=zt&&!!E.thicknessMap,z=!!E.gradientMap,X=!!E.alphaMap,nt=E.alphaTest>0,At=!!E.alphaHash,Dt=!!E.extensions;let Qt=Jn;E.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const oe={shaderID:ft,shaderType:E.type,shaderName:E.name,vertexShader:Zt,fragmentShader:ot,defines:E.defines,customVertexShaderID:ut,customFragmentShaderID:It,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Xt,batchingColor:Xt&&k._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&k.instanceColor!==null,instancingMorph:Rt&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ti,alphaToCoverage:!!E.alphaToCoverage,map:Ot,matcap:te,envMap:P,envMapMode:P&&lt.mapping,envMapCubeUVHeight:K,aoMap:Mt,lightMap:gt,bumpMap:St,normalMap:ct,displacementMap:h&&Ht,emissiveMap:yt,normalMapObjectSpace:ct&&E.normalMapType===Sh,normalMapTangentSpace:ct&&E.normalMapType===Oa,metalnessMap:Pt,roughnessMap:U,anisotropy:S,anisotropyMap:ht,clearcoat:Q,clearcoatMap:Ct,clearcoatNormalMap:Y,clearcoatRoughnessMap:j,dispersion:at,iridescence:_t,iridescenceMap:tt,iridescenceThicknessMap:w,sheen:dt,sheenColorMap:D,sheenRoughnessMap:V,specularMap:G,specularColorMap:H,specularIntensityMap:it,transmission:zt,transmissionMap:m,thicknessMap:N,gradientMap:z,opaque:E.transparent===!1&&E.blending===Ji&&E.alphaToCoverage===!1,alphaMap:X,alphaTest:nt,alphaHash:At,combine:E.combine,mapUv:Ot&&M(E.map.channel),aoMapUv:Mt&&M(E.aoMap.channel),lightMapUv:gt&&M(E.lightMap.channel),bumpMapUv:St&&M(E.bumpMap.channel),normalMapUv:ct&&M(E.normalMap.channel),displacementMapUv:Ht&&M(E.displacementMap.channel),emissiveMapUv:yt&&M(E.emissiveMap.channel),metalnessMapUv:Pt&&M(E.metalnessMap.channel),roughnessMapUv:U&&M(E.roughnessMap.channel),anisotropyMapUv:ht&&M(E.anisotropyMap.channel),clearcoatMapUv:Ct&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:Y&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:w&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:D&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:V&&M(E.sheenRoughnessMap.channel),specularMapUv:G&&M(E.specularMap.channel),specularColorMapUv:H&&M(E.specularColorMap.channel),specularIntensityMapUv:it&&M(E.specularIntensityMap.channel),transmissionMapUv:m&&M(E.transmissionMap.channel),thicknessMapUv:N&&M(E.thicknessMap.channel),alphaMapUv:X&&M(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ct||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Ot||X),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Ot&&E.map.isVideoTexture===!0&&de.getTransfer(E.map.colorSpace)===ve,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===cn,flipSided:E.side===We,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Dt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&E.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function d(E){const _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(const A in E.defines)_.push(A),_.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(b(_,E),x(_,E),_.push(i.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function b(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function x(E,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.skinning&&a.enable(4),_.morphTargets&&a.enable(5),_.morphNormals&&a.enable(6),_.morphColors&&a.enable(7),_.premultipliedAlpha&&a.enable(8),_.shadowMapEnabled&&a.enable(9),_.doubleSided&&a.enable(10),_.flipSided&&a.enable(11),_.useDepthPacking&&a.enable(12),_.dithering&&a.enable(13),_.transmission&&a.enable(14),_.sheen&&a.enable(15),_.opaque&&a.enable(16),_.pointsUvs&&a.enable(17),_.decodeVideoTexture&&a.enable(18),_.alphaToCoverage&&a.enable(19),E.push(a.mask)}function y(E){const _=v[E.type];let A;if(_){const B=Mn[_];A=ff.clone(B.uniforms)}else A=E.uniforms;return A}function F(E,_){let A;for(let B=0,k=u.length;B<k;B++){const W=u[B];if(W.cacheKey===_){A=W,++A.usedTimes;break}}return A===void 0&&(A=new b0(i,_,E,s),u.push(A)),A}function L(E){if(--E.usedTimes===0){const _=u.indexOf(E);u[_]=u[u.length-1],u.pop(),E.destroy()}}function R(E){c.remove(E)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:F,releaseProgram:L,releaseShaderCache:R,programs:u,dispose:C}}function C0(){let i=new WeakMap;function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function e(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:r}}function P0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,h,p,v,M,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:v,renderOrder:f.renderOrder,z:M,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=M,d.group=g),t++,d}function a(f,h,p,v,M,g){const d=o(f,h,p,v,M,g);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):e.push(d)}function c(f,h,p,v,M,g){const d=o(f,h,p,v,M,g);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function l(f,h){e.length>1&&e.sort(f||P0),n.length>1&&n.sort(h||Zc),r.length>1&&r.sort(h||Zc)}function u(){for(let f=t,h=i.length;f<h;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function L0(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Kc,i.set(n,[o])):r>=s.length?(o=new Kc,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new $t};break;case"SpotLight":e={position:new O,direction:new O,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function D0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let U0=0;function N0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O0(i){const t=new I0,e=D0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const r=new O,s=new pe,o=new pe;function a(l){let u=0,f=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,v=0,M=0,g=0,d=0,b=0,x=0,y=0,F=0,L=0,R=0;l.sort(N0);for(let E=0,_=l.length;E<_;E++){const A=l[E],B=A.color,k=A.intensity,W=A.distance,q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=B.r*k,f+=B.g*k,h+=B.b*k;else if(A.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(A.sh.coefficients[$],k);R++}else if(A.isDirectionalLight){const $=t.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const lt=A.shadow,K=e.get(A);K.shadowIntensity=lt.intensity,K.shadowBias=lt.bias,K.shadowNormalBias=lt.normalBias,K.shadowRadius=lt.radius,K.shadowMapSize=lt.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=A.shadow.matrix,b++}n.directional[p]=$,p++}else if(A.isSpotLight){const $=t.get(A);$.position.setFromMatrixPosition(A.matrixWorld),$.color.copy(B).multiplyScalar(k),$.distance=W,$.coneCos=Math.cos(A.angle),$.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),$.decay=A.decay,n.spot[M]=$;const lt=A.shadow;if(A.map&&(n.spotLightMap[F]=A.map,F++,lt.updateMatrices(A),A.castShadow&&L++),n.spotLightMatrix[M]=lt.matrix,A.castShadow){const K=e.get(A);K.shadowIntensity=lt.intensity,K.shadowBias=lt.bias,K.shadowNormalBias=lt.normalBias,K.shadowRadius=lt.radius,K.shadowMapSize=lt.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=q,y++}M++}else if(A.isRectAreaLight){const $=t.get(A);$.color.copy(B).multiplyScalar(k),$.halfWidth.set(A.width*.5,0,0),$.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=$,g++}else if(A.isPointLight){const $=t.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),$.distance=A.distance,$.decay=A.decay,A.castShadow){const lt=A.shadow,K=e.get(A);K.shadowIntensity=lt.intensity,K.shadowBias=lt.bias,K.shadowNormalBias=lt.normalBias,K.shadowRadius=lt.radius,K.shadowMapSize=lt.mapSize,K.shadowCameraNear=lt.camera.near,K.shadowCameraFar=lt.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=q,n.pointShadowMatrix[v]=A.shadow.matrix,x++}n.point[v]=$,v++}else if(A.isHemisphereLight){const $=t.get(A);$.skyColor.copy(A.color).multiplyScalar(k),$.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[d]=$,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==p||C.pointLength!==v||C.spotLength!==M||C.rectAreaLength!==g||C.hemiLength!==d||C.numDirectionalShadows!==b||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==F||C.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=g,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+F-L,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,C.directionalLength=p,C.pointLength=v,C.spotLength=M,C.rectAreaLength=g,C.hemiLength=d,C.numDirectionalShadows=b,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=F,C.numLightProbes=R,n.version=U0++)}function c(l,u){let f=0,h=0,p=0,v=0,M=0;const g=u.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){const x=l[d];if(x.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(x.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){const y=n.hemi[M];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),M++}}}return{setup:a,setupView:c,state:n}}function Jc(i){const t=new O0(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function F0(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Jc(i),t.set(r,[a])):s>=o.length?(a=new Jc(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class B0 extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class z0 extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`;function V0(i,t,e){let n=new Ha;const r=new xt,s=new xt,o=new xe,a=new B0({depthPacking:yh}),c=new z0,l={},u=e.maxTextureSize,f={[$n]:We,[We]:$n,[cn]:cn},h=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:k0,fragmentShader:H0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const v=new ge;v.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ae(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let d=this.type;this.render=function(L,R,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const E=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Kn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=d!==Cn&&this.type===Cn,W=d===Cn&&this.type!==Cn;for(let q=0,$=L.length;q<$;q++){const lt=L[q],K=lt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);const ft=K.getFrameExtents();if(r.multiply(ft),s.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ft.x),r.x=s.x*ft.x,K.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ft.y),r.y=s.y*ft.y,K.mapSize.y=s.y)),K.map===null||k===!0||W===!0){const vt=this.type!==Cn?{minFilter:ln,magFilter:ln}:{};K.map!==null&&K.map.dispose(),K.map=new Mi(r.x,r.y,vt),K.map.texture.name=lt.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();const pt=K.getViewportCount();for(let vt=0;vt<pt;vt++){const Lt=K.getViewport(vt);o.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),B.viewport(o),K.updateMatrices(lt,vt),n=K.getFrustum(),y(R,C,K.camera,lt,this.type)}K.isPointLightShadow!==!0&&this.type===Cn&&b(K,C),K.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(E,_,A)};function b(L,R){const C=t.update(M);h.defines.VSM_SAMPLES!==L.blurSamples&&(h.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Mi(r.x,r.y)),h.uniforms.shadow_pass.value=L.map.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(R,null,C,h,M,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(R,null,C,p,M,null)}function x(L,R,C,E){let _=null;const A=C.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(A!==void 0)_=A;else if(_=C.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const B=_.uuid,k=R.uuid;let W=l[B];W===void 0&&(W={},l[B]=W);let q=W[k];q===void 0&&(q=_.clone(),W[k]=q,R.addEventListener("dispose",F)),_=q}if(_.visible=R.visible,_.wireframe=R.wireframe,E===Cn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:f[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const B=i.properties.get(_);B.light=C}return _}function y(L,R,C,E,_){if(L.visible===!1)return;if(L.layers.test(R.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===Cn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,L.matrixWorld);const k=t.update(L),W=L.material;if(Array.isArray(W)){const q=k.groups;for(let $=0,lt=q.length;$<lt;$++){const K=q[$],ft=W[K.materialIndex];if(ft&&ft.visible){const pt=x(L,ft,E,_);L.onBeforeShadow(i,L,R,C,k,pt,K),i.renderBufferDirect(C,null,k,pt,L,K),L.onAfterShadow(i,L,R,C,k,pt,K)}}}else if(W.visible){const q=x(L,W,E,_);L.onBeforeShadow(i,L,R,C,k,q,null),i.renderBufferDirect(C,null,k,q,L,null),L.onAfterShadow(i,L,R,C,k,q,null)}}const B=L.children;for(let k=0,W=B.length;k<W;k++)y(B[k],R,C,E,_)}function F(L){L.target.removeEventListener("dispose",F);for(const C in l){const E=l[C],_=L.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}function G0(i){function t(){let m=!1;const N=new xe;let z=null;const X=new xe(0,0,0,0);return{setMask:function(nt){z!==nt&&!m&&(i.colorMask(nt,nt,nt,nt),z=nt)},setLocked:function(nt){m=nt},setClear:function(nt,At,Dt,Qt,oe){oe===!0&&(nt*=Qt,At*=Qt,Dt*=Qt),N.set(nt,At,Dt,Qt),X.equals(N)===!1&&(i.clearColor(nt,At,Dt,Qt),X.copy(N))},reset:function(){m=!1,z=null,X.set(-1,0,0,0)}}}function e(){let m=!1,N=null,z=null,X=null;return{setTest:function(nt){nt?It(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(nt){N!==nt&&!m&&(i.depthMask(nt),N=nt)},setFunc:function(nt){if(z!==nt){switch(nt){case ih:i.depthFunc(i.NEVER);break;case rh:i.depthFunc(i.ALWAYS);break;case sh:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case oh:i.depthFunc(i.EQUAL);break;case ah:i.depthFunc(i.GEQUAL);break;case ch:i.depthFunc(i.GREATER);break;case lh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}z=nt}},setLocked:function(nt){m=nt},setClear:function(nt){X!==nt&&(i.clearDepth(nt),X=nt)},reset:function(){m=!1,N=null,z=null,X=null}}}function n(){let m=!1,N=null,z=null,X=null,nt=null,At=null,Dt=null,Qt=null,oe=null;return{setTest:function(ee){m||(ee?It(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(ee){N!==ee&&!m&&(i.stencilMask(ee),N=ee)},setFunc:function(ee,ce,I){(z!==ee||X!==ce||nt!==I)&&(i.stencilFunc(ee,ce,I),z=ee,X=ce,nt=I)},setOp:function(ee,ce,I){(At!==ee||Dt!==ce||Qt!==I)&&(i.stencilOp(ee,ce,I),At=ee,Dt=ce,Qt=I)},setLocked:function(ee){m=ee},setClear:function(ee){oe!==ee&&(i.clearStencil(ee),oe=ee)},reset:function(){m=!1,N=null,z=null,X=null,nt=null,At=null,Dt=null,Qt=null,oe=null}}}const r=new t,s=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},u={},f=new WeakMap,h=[],p=null,v=!1,M=null,g=null,d=null,b=null,x=null,y=null,F=null,L=new $t(0,0,0),R=0,C=!1,E=null,_=null,A=null,B=null,k=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,$=0;const lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(lt)[1]),q=$>=1):lt.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),q=$>=2);let K=null,ft={};const pt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),Lt=new xe().fromArray(pt),Zt=new xe().fromArray(vt);function ot(m,N,z,X){const nt=new Uint8Array(4),At=i.createTexture();i.bindTexture(m,At),i.texParameteri(m,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(m,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<z;Dt++)m===i.TEXTURE_3D||m===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,X,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(N+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return At}const ut={};ut[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),It(i.DEPTH_TEST),s.setFunc(Us),St(!1),ct(rc),It(i.CULL_FACE),Mt(Kn);function It(m){l[m]!==!0&&(i.enable(m),l[m]=!0)}function Et(m){l[m]!==!1&&(i.disable(m),l[m]=!1)}function Rt(m,N){return u[m]!==N?(i.bindFramebuffer(m,N),u[m]=N,m===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=N),m===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=N),!0):!1}function Xt(m,N){let z=h,X=!1;if(m){z=f.get(N),z===void 0&&(z=[],f.set(N,z));const nt=m.textures;if(z.length!==nt.length||z[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Dt=nt.length;At<Dt;At++)z[At]=i.COLOR_ATTACHMENT0+At;z.length=nt.length,X=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,X=!0);X&&i.drawBuffers(z)}function Ot(m){return p!==m?(i.useProgram(m),p=m,!0):!1}const te={[hi]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};te[Vu]=i.MIN,te[Gu]=i.MAX;const P={[Wu]:i.ZERO,[Xu]:i.ONE,[Yu]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[ju]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(m,N,z,X,nt,At,Dt,Qt,oe,ee){if(m===Kn){v===!0&&(Et(i.BLEND),v=!1);return}if(v===!1&&(It(i.BLEND),v=!0),m!==zu){if(m!==M||ee!==C){if((g!==hi||x!==hi)&&(i.blendEquation(i.FUNC_ADD),g=hi,x=hi),ee)switch(m){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vi:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}else switch(m){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}d=null,b=null,y=null,F=null,L.set(0,0,0),R=0,M=m,C=ee}return}nt=nt||N,At=At||z,Dt=Dt||X,(N!==g||nt!==x)&&(i.blendEquationSeparate(te[N],te[nt]),g=N,x=nt),(z!==d||X!==b||At!==y||Dt!==F)&&(i.blendFuncSeparate(P[z],P[X],P[At],P[Dt]),d=z,b=X,y=At,F=Dt),(Qt.equals(L)===!1||oe!==R)&&(i.blendColor(Qt.r,Qt.g,Qt.b,oe),L.copy(Qt),R=oe),M=m,C=!1}function gt(m,N){m.side===cn?Et(i.CULL_FACE):It(i.CULL_FACE);let z=m.side===We;N&&(z=!z),St(z),m.blending===Ji&&m.transparent===!1?Mt(Kn):Mt(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),s.setFunc(m.depthFunc),s.setTest(m.depthTest),s.setMask(m.depthWrite),r.setMask(m.colorWrite);const X=m.stencilWrite;o.setTest(X),X&&(o.setMask(m.stencilWriteMask),o.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),o.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),yt(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(m){E!==m&&(m?i.frontFace(i.CW):i.frontFace(i.CCW),E=m)}function ct(m){m!==Fu?(It(i.CULL_FACE),m!==_&&(m===rc?i.cullFace(i.BACK):m===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),_=m}function Ht(m){m!==A&&(q&&i.lineWidth(m),A=m)}function yt(m,N,z){m?(It(i.POLYGON_OFFSET_FILL),(B!==N||k!==z)&&(i.polygonOffset(N,z),B=N,k=z)):Et(i.POLYGON_OFFSET_FILL)}function Pt(m){m?It(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function U(m){m===void 0&&(m=i.TEXTURE0+W-1),K!==m&&(i.activeTexture(m),K=m)}function S(m,N,z){z===void 0&&(K===null?z=i.TEXTURE0+W-1:z=K);let X=ft[z];X===void 0&&(X={type:void 0,texture:void 0},ft[z]=X),(X.type!==m||X.texture!==N)&&(K!==z&&(i.activeTexture(z),K=z),i.bindTexture(m,N||ut[m]),X.type=m,X.texture=N)}function Q(){const m=ft[K];m!==void 0&&m.type!==void 0&&(i.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function _t(){try{i.compressedTexImage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function Y(){try{i.texStorage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function j(){try{i.texStorage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function tt(){try{i.texImage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function w(){try{i.texImage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function D(m){Lt.equals(m)===!1&&(i.scissor(m.x,m.y,m.z,m.w),Lt.copy(m))}function V(m){Zt.equals(m)===!1&&(i.viewport(m.x,m.y,m.z,m.w),Zt.copy(m))}function G(m,N){let z=c.get(N);z===void 0&&(z=new WeakMap,c.set(N,z));let X=z.get(m);X===void 0&&(X=i.getUniformBlockIndex(N,m.name),z.set(m,X))}function H(m,N){const X=c.get(N).get(m);a.get(N)!==X&&(i.uniformBlockBinding(N,X,m.__bindingPointIndex),a.set(N,X))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},K=null,ft={},u={},f=new WeakMap,h=[],p=null,v=!1,M=null,g=null,d=null,b=null,x=null,y=null,F=null,L=new $t(0,0,0),R=0,C=!1,E=null,_=null,A=null,B=null,k=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:It,disable:Et,bindFramebuffer:Rt,drawBuffers:Xt,useProgram:Ot,setBlending:Mt,setMaterial:gt,setFlipSided:St,setCullFace:ct,setLineWidth:Ht,setPolygonOffset:yt,setScissorTest:Pt,activeTexture:U,bindTexture:S,unbindTexture:Q,compressedTexImage2D:at,compressedTexImage3D:_t,texImage2D:tt,texImage3D:w,updateUBOMapping:G,uniformBlockBinding:H,texStorage2D:Y,texStorage3D:j,texSubImage2D:dt,texSubImage3D:zt,compressedTexSubImage2D:ht,compressedTexSubImage3D:Ct,scissor:D,viewport:V,reset:it}}function $c(i,t,e,n){const r=W0(n);switch(e){case Dl:return i*t;case Nl:return i*t;case Ol:return i*t*2;case Fl:return i*t/r.components*r.byteLength;case Da:return i*t/r.components*r.byteLength;case Bl:return i*t*2/r.components*r.byteLength;case Ua:return i*t*2/r.components*r.byteLength;case Ul:return i*t*3/r.components*r.byteLength;case _n:return i*t*4/r.components*r.byteLength;case Na:return i*t*4/r.components*r.byteLength;case As:case ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rs:case Cs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:case Ko:return Math.max(i,16)*Math.max(t,8)/4;case qo:case Zo:return Math.max(i,8)*Math.max(t,8)/2;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ps:case pa:case ma:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case ga:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _a:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W0(i){switch(i){case Dn:case Pl:return{byteLength:1,components:1};case Lr:case Ll:case Wr:return{byteLength:2,components:1};case La:case Ia:return{byteLength:2,components:4};case xi:case Pa:case Ln:return{byteLength:4,components:1};case Il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function X0(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,S){return p?new OffscreenCanvas(U,S):Dr("canvas")}function M(U,S,Q){let at=1;const _t=Pt(U);if((_t.width>Q||_t.height>Q)&&(at=Q/Math.max(_t.width,_t.height)),at<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const dt=Math.floor(at*_t.width),zt=Math.floor(at*_t.height);f===void 0&&(f=v(dt,zt));const ht=S?v(dt,zt):f;return ht.width=dt,ht.height=zt,ht.getContext("2d").drawImage(U,0,0,dt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+dt+"x"+zt+")."),ht}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),U;return U}function g(U){return U.generateMipmaps&&U.minFilter!==ln&&U.minFilter!==pn}function d(U){i.generateMipmap(U)}function b(U,S,Q,at,_t=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt=S;if(S===i.RED&&(Q===i.FLOAT&&(dt=i.R32F),Q===i.HALF_FLOAT&&(dt=i.R16F),Q===i.UNSIGNED_BYTE&&(dt=i.R8)),S===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.R8UI),Q===i.UNSIGNED_SHORT&&(dt=i.R16UI),Q===i.UNSIGNED_INT&&(dt=i.R32UI),Q===i.BYTE&&(dt=i.R8I),Q===i.SHORT&&(dt=i.R16I),Q===i.INT&&(dt=i.R32I)),S===i.RG&&(Q===i.FLOAT&&(dt=i.RG32F),Q===i.HALF_FLOAT&&(dt=i.RG16F),Q===i.UNSIGNED_BYTE&&(dt=i.RG8)),S===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(dt=i.RG16UI),Q===i.UNSIGNED_INT&&(dt=i.RG32UI),Q===i.BYTE&&(dt=i.RG8I),Q===i.SHORT&&(dt=i.RG16I),Q===i.INT&&(dt=i.RG32I)),S===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),S===i.RGBA){const zt=_t?Ns:de.getTransfer(at);Q===i.FLOAT&&(dt=i.RGBA32F),Q===i.HALF_FLOAT&&(dt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(dt=zt===ve?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(U,S){let Q;return U?S===null||S===xi||S===ir?Q=i.DEPTH24_STENCIL8:S===Ln?Q=i.DEPTH32F_STENCIL8:S===Lr&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===ir?Q=i.DEPTH_COMPONENT24:S===Ln?Q=i.DEPTH_COMPONENT32F:S===Lr&&(Q=i.DEPTH_COMPONENT16),Q}function y(U,S){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==ln&&U.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?S.mipmaps.length:1}function F(U){const S=U.target;S.removeEventListener("dispose",F),R(S),S.isVideoTexture&&u.delete(S)}function L(U){const S=U.target;S.removeEventListener("dispose",L),E(S)}function R(U){const S=n.get(U);if(S.__webglInit===void 0)return;const Q=U.source,at=h.get(Q);if(at){const _t=at[S.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&C(U),Object.keys(at).length===0&&h.delete(Q)}n.remove(U)}function C(U){const S=n.get(U);i.deleteTexture(S.__webglTexture);const Q=U.source,at=h.get(Q);delete at[S.__cacheKey],o.memory.textures--}function E(U){const S=n.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let _t=0;_t<S.__webglFramebuffer[at].length;_t++)i.deleteFramebuffer(S.__webglFramebuffer[at][_t]);else i.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)i.deleteFramebuffer(S.__webglFramebuffer[at]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Q=U.textures;for(let at=0,_t=Q.length;at<_t;at++){const dt=n.get(Q[at]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(Q[at])}n.remove(U)}let _=0;function A(){_=0}function B(){const U=_;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),_+=1,U}function k(U){const S=[];return S.push(U.wrapS),S.push(U.wrapT),S.push(U.wrapR||0),S.push(U.magFilter),S.push(U.minFilter),S.push(U.anisotropy),S.push(U.internalFormat),S.push(U.format),S.push(U.type),S.push(U.generateMipmaps),S.push(U.premultiplyAlpha),S.push(U.flipY),S.push(U.unpackAlignment),S.push(U.colorSpace),S.join()}function W(U,S){const Q=n.get(U);if(U.isVideoTexture&&Ht(U),U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){const at=U.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(Q,U,S);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+S)}function q(U,S){const Q=n.get(U);if(U.version>0&&Q.__version!==U.version){Zt(Q,U,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+S)}function $(U,S){const Q=n.get(U);if(U.version>0&&Q.__version!==U.version){Zt(Q,U,S);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+S)}function lt(U,S){const Q=n.get(U);if(U.version>0&&Q.__version!==U.version){ot(Q,U,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+S)}const K={[Xo]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},ft={[ln]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},pt={[Eh]:i.NEVER,[Ch]:i.ALWAYS,[bh]:i.LESS,[kl]:i.LEQUAL,[Th]:i.EQUAL,[Rh]:i.GEQUAL,[Ah]:i.GREATER,[wh]:i.NOTEQUAL};function vt(U,S){if(S.type===Ln&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===so||S.magFilter===qr||S.magFilter===pi||S.minFilter===pn||S.minFilter===so||S.minFilter===qr||S.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,K[S.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ft[S.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==qr&&S.minFilter!==pi||S.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Lt(U,S){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,S.addEventListener("dispose",F));const at=S.source;let _t=h.get(at);_t===void 0&&(_t={},h.set(at,_t));const dt=k(S);if(dt!==U.__cacheKey){_t[dt]===void 0&&(_t[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),_t[dt].usedTimes++;const zt=_t[U.__cacheKey];zt!==void 0&&(_t[U.__cacheKey].usedTimes--,zt.usedTimes===0&&C(S)),U.__cacheKey=dt,U.__webglTexture=_t[dt].texture}return Q}function Zt(U,S,Q){let at=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=i.TEXTURE_3D);const _t=Lt(U,S),dt=S.source;e.bindTexture(at,U.__webglTexture,i.TEXTURE0+Q);const zt=n.get(dt);if(dt.version!==zt.__version||_t===!0){e.activeTexture(i.TEXTURE0+Q);const ht=de.getPrimaries(de.workingColorSpace),Ct=S.colorSpace===qn?null:de.getPrimaries(S.colorSpace),Y=S.colorSpace===qn||ht===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let j=M(S.image,!1,r.maxTextureSize);j=yt(S,j);const tt=s.convert(S.format,S.colorSpace),w=s.convert(S.type);let D=b(S.internalFormat,tt,w,S.colorSpace,S.isVideoTexture);vt(at,S);let V;const G=S.mipmaps,H=S.isVideoTexture!==!0,it=zt.__version===void 0||_t===!0,m=dt.dataReady,N=y(S,j);if(S.isDepthTexture)D=x(S.format===rr,S.type),it&&(H?e.texStorage2D(i.TEXTURE_2D,1,D,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,tt,w,null));else if(S.isDataTexture)if(G.length>0){H&&it&&e.texStorage2D(i.TEXTURE_2D,N,D,G[0].width,G[0].height);for(let z=0,X=G.length;z<X;z++)V=G[z],H?m&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,V.width,V.height,tt,w,V.data):e.texImage2D(i.TEXTURE_2D,z,D,V.width,V.height,0,tt,w,V.data);S.generateMipmaps=!1}else H?(it&&e.texStorage2D(i.TEXTURE_2D,N,D,j.width,j.height),m&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,tt,w,j.data)):e.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,tt,w,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){H&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,N,D,G[0].width,G[0].height,j.depth);for(let z=0,X=G.length;z<X;z++)if(V=G[z],S.format!==_n)if(tt!==null)if(H){if(m)if(S.layerUpdates.size>0){const nt=$c(V.width,V.height,S.format,S.type);for(const At of S.layerUpdates){const Dt=V.data.subarray(At*nt/V.data.BYTES_PER_ELEMENT,(At+1)*nt/V.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,At,V.width,V.height,1,tt,Dt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,V.width,V.height,j.depth,tt,V.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,D,V.width,V.height,j.depth,0,V.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?m&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,V.width,V.height,j.depth,tt,w,V.data):e.texImage3D(i.TEXTURE_2D_ARRAY,z,D,V.width,V.height,j.depth,0,tt,w,V.data)}else{H&&it&&e.texStorage2D(i.TEXTURE_2D,N,D,G[0].width,G[0].height);for(let z=0,X=G.length;z<X;z++)V=G[z],S.format!==_n?tt!==null?H?m&&e.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,V.width,V.height,tt,V.data):e.compressedTexImage2D(i.TEXTURE_2D,z,D,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?m&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,V.width,V.height,tt,w,V.data):e.texImage2D(i.TEXTURE_2D,z,D,V.width,V.height,0,tt,w,V.data)}else if(S.isDataArrayTexture)if(H){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,N,D,j.width,j.height,j.depth),m)if(S.layerUpdates.size>0){const z=$c(j.width,j.height,S.format,S.type);for(const X of S.layerUpdates){const nt=j.data.subarray(X*z/j.data.BYTES_PER_ELEMENT,(X+1)*z/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,j.width,j.height,1,tt,w,nt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,tt,w,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,tt,w,j.data);else if(S.isData3DTexture)H?(it&&e.texStorage3D(i.TEXTURE_3D,N,D,j.width,j.height,j.depth),m&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,tt,w,j.data)):e.texImage3D(i.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,tt,w,j.data);else if(S.isFramebufferTexture){if(it)if(H)e.texStorage2D(i.TEXTURE_2D,N,D,j.width,j.height);else{let z=j.width,X=j.height;for(let nt=0;nt<N;nt++)e.texImage2D(i.TEXTURE_2D,nt,D,z,X,0,tt,w,null),z>>=1,X>>=1}}else if(G.length>0){if(H&&it){const z=Pt(G[0]);e.texStorage2D(i.TEXTURE_2D,N,D,z.width,z.height)}for(let z=0,X=G.length;z<X;z++)V=G[z],H?m&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,tt,w,V):e.texImage2D(i.TEXTURE_2D,z,D,tt,w,V);S.generateMipmaps=!1}else if(H){if(it){const z=Pt(j);e.texStorage2D(i.TEXTURE_2D,N,D,z.width,z.height)}m&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt,w,j)}else e.texImage2D(i.TEXTURE_2D,0,D,tt,w,j);g(S)&&d(at),zt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}U.__version=S.version}function ot(U,S,Q){if(S.image.length!==6)return;const at=Lt(U,S),_t=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Q);const dt=n.get(_t);if(_t.version!==dt.__version||at===!0){e.activeTexture(i.TEXTURE0+Q);const zt=de.getPrimaries(de.workingColorSpace),ht=S.colorSpace===qn?null:de.getPrimaries(S.colorSpace),Ct=S.colorSpace===qn||zt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Y=S.isCompressedTexture||S.image[0].isCompressedTexture,j=S.image[0]&&S.image[0].isDataTexture,tt=[];for(let X=0;X<6;X++)!Y&&!j?tt[X]=M(S.image[X],!0,r.maxCubemapSize):tt[X]=j?S.image[X].image:S.image[X],tt[X]=yt(S,tt[X]);const w=tt[0],D=s.convert(S.format,S.colorSpace),V=s.convert(S.type),G=b(S.internalFormat,D,V,S.colorSpace),H=S.isVideoTexture!==!0,it=dt.__version===void 0||at===!0,m=_t.dataReady;let N=y(S,w);vt(i.TEXTURE_CUBE_MAP,S);let z;if(Y){H&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,N,G,w.width,w.height);for(let X=0;X<6;X++){z=tt[X].mipmaps;for(let nt=0;nt<z.length;nt++){const At=z[nt];S.format!==_n?D!==null?H?m&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt,0,0,At.width,At.height,D,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt,G,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?m&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt,0,0,At.width,At.height,D,V,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt,G,At.width,At.height,0,D,V,At.data)}}}else{if(z=S.mipmaps,H&&it){z.length>0&&N++;const X=Pt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,N,G,X.width,X.height)}for(let X=0;X<6;X++)if(j){H?m&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,tt[X].width,tt[X].height,D,V,tt[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,G,tt[X].width,tt[X].height,0,D,V,tt[X].data);for(let nt=0;nt<z.length;nt++){const Dt=z[nt].image[X].image;H?m&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt+1,0,0,Dt.width,Dt.height,D,V,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt+1,G,Dt.width,Dt.height,0,D,V,Dt.data)}}else{H?m&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,D,V,tt[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,G,D,V,tt[X]);for(let nt=0;nt<z.length;nt++){const At=z[nt];H?m&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt+1,0,0,D,V,At.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt+1,G,D,V,At.image[X])}}}g(S)&&d(i.TEXTURE_CUBE_MAP),dt.__version=_t.version,S.onUpdate&&S.onUpdate(S)}U.__version=S.version}function ut(U,S,Q,at,_t,dt){const zt=s.convert(Q.format,Q.colorSpace),ht=s.convert(Q.type),Ct=b(Q.internalFormat,zt,ht,Q.colorSpace);if(!n.get(S).__hasExternalTextures){const j=Math.max(1,S.width>>dt),tt=Math.max(1,S.height>>dt);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,dt,Ct,j,tt,S.depth,0,zt,ht,null):e.texImage2D(_t,dt,Ct,j,tt,0,zt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,_t,n.get(Q).__webglTexture,0,St(S)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,_t,n.get(Q).__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(U,S,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),S.depthBuffer){const at=S.depthTexture,_t=at&&at.isDepthTexture?at.type:null,dt=x(S.stencilBuffer,_t),zt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=St(S);ct(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,dt,S.width,S.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,U)}else{const at=S.textures;for(let _t=0;_t<at.length;_t++){const dt=at[_t],zt=s.convert(dt.format,dt.colorSpace),ht=s.convert(dt.type),Ct=b(dt.internalFormat,zt,ht,dt.colorSpace),Y=St(S);Q&&ct(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Ct,S.width,S.height):ct(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(U,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const at=n.get(S.depthTexture).__webglTexture,_t=St(S);if(S.depthTexture.format===$i)ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(S.depthTexture.format===rr)ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Rt(U){const S=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(U.depthTexture&&!S.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Et(S.__webglFramebuffer,U)}else if(Q){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]=i.createRenderbuffer(),It(S.__webglDepthbuffer[at],U,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,U,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(U,S,Q){const at=n.get(U);S!==void 0&&ut(at.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Rt(U)}function Ot(U){const S=U.texture,Q=n.get(U),at=n.get(S);U.addEventListener("dispose",L);const _t=U.textures,dt=U.isWebGLCubeRenderTarget===!0,zt=_t.length>1;if(zt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=S.version,o.memory.textures++),dt){Q.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer[ht]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)Q.__webglFramebuffer[ht][Ct]=i.createFramebuffer()}else Q.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)Q.__webglFramebuffer[ht]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(zt)for(let ht=0,Ct=_t.length;ht<Ct;ht++){const Y=n.get(_t[ht]);Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&ct(U)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ht=0;ht<_t.length;ht++){const Ct=_t[ht];Q.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ht]);const Y=s.convert(Ct.format,Ct.colorSpace),j=s.convert(Ct.type),tt=b(Ct.internalFormat,Y,j,Ct.colorSpace,U.isXRRenderTarget===!0),w=St(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,w,tt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),It(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),vt(i.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ut(Q.__webglFramebuffer[ht][Ct],U,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct);else ut(Q.__webglFramebuffer[ht],U,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(S)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let ht=0,Ct=_t.length;ht<Ct;ht++){const Y=_t[ht],j=n.get(Y);e.bindTexture(i.TEXTURE_2D,j.__webglTexture),vt(i.TEXTURE_2D,Y),ut(Q.__webglFramebuffer,U,Y,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),g(Y)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ht=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,at.__webglTexture),vt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ut(Q.__webglFramebuffer[Ct],U,S,i.COLOR_ATTACHMENT0,ht,Ct);else ut(Q.__webglFramebuffer,U,S,i.COLOR_ATTACHMENT0,ht,0);g(S)&&d(ht),e.unbindTexture()}U.depthBuffer&&Rt(U)}function te(U){const S=U.textures;for(let Q=0,at=S.length;Q<at;Q++){const _t=S[Q];if(g(_t)){const dt=U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,zt=n.get(_t).__webglTexture;e.bindTexture(dt,zt),d(dt),e.unbindTexture()}}}const P=[],Mt=[];function gt(U){if(U.samples>0){if(ct(U)===!1){const S=U.textures,Q=U.width,at=U.height;let _t=i.COLOR_BUFFER_BIT;const dt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(U),ht=S.length>1;if(ht)for(let Ct=0;Ct<S.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ct=0;Ct<S.length;Ct++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ct]);const Y=n.get(S[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,Q,at,0,0,Q,at,_t,i.NEAREST),c===!0&&(P.length=0,Mt.length=0,P.push(i.COLOR_ATTACHMENT0+Ct),U.depthBuffer&&U.resolveDepthBuffer===!1&&(P.push(dt),Mt.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Mt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,P))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Ct=0;Ct<S.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ct]);const Y=n.get(S[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const S=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function St(U){return Math.min(r.maxSamples,U.samples)}function ct(U){const S=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(U){const S=o.render.frame;u.get(U)!==S&&(u.set(U,S),U.update())}function yt(U,S){const Q=U.colorSpace,at=U.format,_t=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==ti&&Q!==qn&&(de.getTransfer(Q)===ve?(at!==_n||_t!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),S}function Pt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=A,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=lt,this.rebindTextures=Xt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=ct}function Y0(i,t){function e(n,r=qn){let s;const o=de.getTransfer(r);if(n===Dn)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.BYTE;if(n===Ll)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Wr)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Ul)return i.RGB;if(n===_n)return i.RGBA;if(n===Nl)return i.LUMINANCE;if(n===Ol)return i.LUMINANCE_ALPHA;if(n===$i)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===Bl)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===As||n===ws||n===Rs||n===Cs)if(o===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===As)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===As)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ws)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qo||n===jo||n===Zo||n===Ko)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===$o||n===Qo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Jo||n===$o)return o===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qo)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ta||n===ea||n===na||n===ia||n===ra||n===sa||n===oa||n===aa||n===ca||n===la||n===ua||n===ha||n===fa||n===da)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ta)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ea)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ca)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===la)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===da)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ps||n===pa||n===ma)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ps)return o===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===ga||n===_a||n===va)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ps)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ga)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===va)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class q0 extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class jn extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j0={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const M of t.hand.values()){const g=e.getJointPose(M,n),d=this._getHandJoint(l,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,v=.005;l.inputState.pinching&&h>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K0=`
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

}`;class J0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Fe,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:Z0,fragmentShader:K0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new or(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $0 extends bi{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,v=null;const M=new J0,g=e.getContextAttributes();let d=null,b=null;const x=[],y=[],F=new xt;let L=null;const R=new $e;R.layers.enable(1),R.viewport=new xe;const C=new $e;C.layers.enable(2),C.viewport=new xe;const E=[R,C],_=new q0;_.layers.enable(1),_.layers.enable(2);let A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let ut=x[ot];return ut===void 0&&(ut=new Lo,x[ot]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(ot){let ut=x[ot];return ut===void 0&&(ut=new Lo,x[ot]=ut),ut.getGripSpace()},this.getHand=function(ot){let ut=x[ot];return ut===void 0&&(ut=new Lo,x[ot]=ut),ut.getHandSpace()};function k(ot){const ut=y.indexOf(ot.inputSource);if(ut===-1)return;const It=x[ut];It!==void 0&&(It.update(ot.inputSource,ot.frame,l||o),It.dispatchEvent({type:ot.type,data:ot.inputSource}))}function W(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",q);for(let ot=0;ot<x.length;ot++){const ut=y[ot];ut!==null&&(y[ot]=null,x[ot].disconnect(ut))}A=null,B=null,M.reset(),t.setRenderTarget(d),p=null,h=null,f=null,r=null,b=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){s=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(ot){if(r=ot,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",W),r.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(F),r.renderState.layers===void 0){const ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,ut),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Mi(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ut=null,It=null,Et=null;g.depth&&(Et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=g.stencil?rr:$i,It=g.stencil?ir:xi);const Rt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};f=new XRWebGLBinding(r,e),h=f.createProjectionLayer(Rt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Mi(h.textureWidth,h.textureHeight,{format:_n,type:Dn,depthTexture:new Ql(h.textureWidth,h.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Zt.setContext(r),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function q(ot){for(let ut=0;ut<ot.removed.length;ut++){const It=ot.removed[ut],Et=y.indexOf(It);Et>=0&&(y[Et]=null,x[Et].disconnect(It))}for(let ut=0;ut<ot.added.length;ut++){const It=ot.added[ut];let Et=y.indexOf(It);if(Et===-1){for(let Xt=0;Xt<x.length;Xt++)if(Xt>=y.length){y.push(It),Et=Xt;break}else if(y[Xt]===null){y[Xt]=It,Et=Xt;break}if(Et===-1)break}const Rt=x[Et];Rt&&Rt.connect(It)}}const $=new O,lt=new O;function K(ot,ut,It){$.setFromMatrixPosition(ut.matrixWorld),lt.setFromMatrixPosition(It.matrixWorld);const Et=$.distanceTo(lt),Rt=ut.projectionMatrix.elements,Xt=It.projectionMatrix.elements,Ot=Rt[14]/(Rt[10]-1),te=Rt[14]/(Rt[10]+1),P=(Rt[9]+1)/Rt[5],Mt=(Rt[9]-1)/Rt[5],gt=(Rt[8]-1)/Rt[0],St=(Xt[8]+1)/Xt[0],ct=Ot*gt,Ht=Ot*St,yt=Et/(-gt+St),Pt=yt*-gt;ut.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(Pt),ot.translateZ(yt),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert();const U=Ot+yt,S=te+yt,Q=ct-Pt,at=Ht+(Et-Pt),_t=P*te/S*U,dt=Mt*te/S*U;ot.projectionMatrix.makePerspective(Q,at,_t,dt,U,S),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}function ft(ot,ut){ut===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(ut.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(r===null)return;M.texture!==null&&(ot.near=M.depthNear,ot.far=M.depthFar),_.near=C.near=R.near=ot.near,_.far=C.far=R.far=ot.far,(A!==_.near||B!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,B=_.far,R.near=A,R.far=B,C.near=A,C.far=B,R.updateProjectionMatrix(),C.updateProjectionMatrix(),ot.updateProjectionMatrix());const ut=ot.parent,It=_.cameras;ft(_,ut);for(let Et=0;Et<It.length;Et++)ft(It[Et],ut);It.length===2?K(_,R,C):_.projectionMatrix.copy(R.projectionMatrix),pt(ot,_,ut)};function pt(ot,ut,It){It===null?ot.matrix.copy(ut.matrixWorld):(ot.matrix.copy(It.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(ut.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(ut.projectionMatrix),ot.projectionMatrixInverse.copy(ut.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Ir*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(ot){c=ot,h!==null&&(h.fixedFoveation=ot),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ot)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(_)};let vt=null;function Lt(ot,ut){if(u=ut.getViewerPose(l||o),v=ut,u!==null){const It=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Et=!1;It.length!==_.cameras.length&&(_.cameras.length=0,Et=!0);for(let Xt=0;Xt<It.length;Xt++){const Ot=It[Xt];let te=null;if(p!==null)te=p.getViewport(Ot);else{const Mt=f.getViewSubImage(h,Ot);te=Mt.viewport,Xt===0&&(t.setRenderTargetTextures(b,Mt.colorTexture,h.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(b))}let P=E[Xt];P===void 0&&(P=new $e,P.layers.enable(Xt),P.viewport=new xe,E[Xt]=P),P.matrix.fromArray(Ot.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Ot.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(te.x,te.y,te.width,te.height),Xt===0&&(_.matrix.copy(P.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Et===!0&&_.cameras.push(P)}const Rt=r.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Xt=f.getDepthInformation(It[0]);Xt&&Xt.isValid&&Xt.texture&&M.init(t,Xt,r.renderState)}}for(let It=0;It<x.length;It++){const Et=y[It],Rt=x[It];Et!==null&&Rt!==void 0&&Rt.update(Et,ut,l||o)}vt&&vt(ot,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),v=null}const Zt=new Jl;Zt.setAnimationLoop(Lt),this.setAnimationLoop=function(ot){vt=ot},this.dispose=function(){}}}const li=new xn,Q0=new pe;function tg(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,jl(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,b,x,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),u(g,d)):d.isMeshStandardMaterial?(s(g,d),h(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(s(g,d),v(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),M(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,b,x):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===We&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===We&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const b=t.get(d),x=b.envMap,y=b.envMapRotation;x&&(g.envMap.value=x,li.copy(y),li.x*=-1,li.y*=-1,li.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),g.envMapRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(li)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,b,x){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*b,g.scale.value=x*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function h(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,b){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){const b=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function eg(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,x){const y=x.program;n.uniformBlockBinding(b,y)}function l(b,x){let y=r[b.id];y===void 0&&(v(b),y=u(b),r[b.id]=y,b.addEventListener("dispose",g));const F=x.program;n.updateUBOMapping(b,F);const L=t.render.frame;s[b.id]!==L&&(h(b),s[b.id]=L)}function u(b){const x=f();b.__bindingPointIndex=x;const y=i.createBuffer(),F=b.__size,L=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,F,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const x=r[b.id],y=b.uniforms,F=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let L=0,R=y.length;L<R;L++){const C=Array.isArray(y[L])?y[L]:[y[L]];for(let E=0,_=C.length;E<_;E++){const A=C[E];if(p(A,L,E,F)===!0){const B=A.__offset,k=Array.isArray(A.value)?A.value:[A.value];let W=0;for(let q=0;q<k.length;q++){const $=k[q],lt=M($);typeof $=="number"||typeof $=="boolean"?(A.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,B+W,A.__data)):$.isMatrix3?(A.__data[0]=$.elements[0],A.__data[1]=$.elements[1],A.__data[2]=$.elements[2],A.__data[3]=0,A.__data[4]=$.elements[3],A.__data[5]=$.elements[4],A.__data[6]=$.elements[5],A.__data[7]=0,A.__data[8]=$.elements[6],A.__data[9]=$.elements[7],A.__data[10]=$.elements[8],A.__data[11]=0):($.toArray(A.__data,W),W+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,x,y,F){const L=b.value,R=x+"_"+y;if(F[R]===void 0)return typeof L=="number"||typeof L=="boolean"?F[R]=L:F[R]=L.clone(),!0;{const C=F[R];if(typeof L=="number"||typeof L=="boolean"){if(C!==L)return F[R]=L,!0}else if(C.equals(L)===!1)return C.copy(L),!0}return!1}function v(b){const x=b.uniforms;let y=0;const F=16;for(let R=0,C=x.length;R<C;R++){const E=Array.isArray(x[R])?x[R]:[x[R]];for(let _=0,A=E.length;_<A;_++){const B=E[_],k=Array.isArray(B.value)?B.value:[B.value];for(let W=0,q=k.length;W<q;W++){const $=k[W],lt=M($),K=y%F;K!==0&&F-K<lt.boundary&&(y+=F-K),B.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=lt.storage}}}const L=y%F;return L>0&&(y+=F-L),b.__size=y,b.__cache={},this}function M(b){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){const x=b.target;x.removeEventListener("dispose",g);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}class ng{constructor(t={}){const{canvas:e=Yh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const p=new Uint32Array(4),v=new Int32Array(4);let M=null,g=null;const d=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Jn,this.toneMappingExposure=1;const x=this;let y=!1,F=0,L=0,R=null,C=-1,E=null;const _=new xe,A=new xe;let B=null;const k=new $t(0);let W=0,q=e.width,$=e.height,lt=1,K=null,ft=null;const pt=new xe(0,0,q,$),vt=new xe(0,0,q,$);let Lt=!1;const Zt=new Ha;let ot=!1,ut=!1;const It=new pe,Et=new O,Rt=new xe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function te(){return R===null?lt:1}let P=n;function Mt(T,Z){return e.getContext(T,Z)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ca}`),e.addEventListener("webglcontextlost",z,!1),e.addEventListener("webglcontextrestored",X,!1),e.addEventListener("webglcontextcreationerror",nt,!1),P===null){const Z="webgl2";if(P=Mt(Z,T),P===null)throw Mt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let gt,St,ct,Ht,yt,Pt,U,S,Q,at,_t,dt,zt,ht,Ct,Y,j,tt,w,D,V,G,H,it;function m(){gt=new lm(P),gt.init(),G=new Y0(P,gt),St=new im(P,gt,t,G),ct=new G0(P),Ht=new fm(P),yt=new C0,Pt=new X0(P,gt,ct,yt,St,G,Ht),U=new sm(x),S=new cm(x),Q=new xf(P),H=new em(P,Q),at=new um(P,Q,Ht,H),_t=new pm(P,at,Q,Ht),w=new dm(P,St,Pt),Y=new rm(yt),dt=new R0(x,U,S,gt,St,H,Y),zt=new tg(x,yt),ht=new L0,Ct=new F0(gt),tt=new tm(x,U,S,ct,_t,h,c),j=new V0(x,_t,St),it=new eg(P,Ht,St,ct),D=new nm(P,gt,Ht),V=new hm(P,gt,Ht),Ht.programs=dt.programs,x.capabilities=St,x.extensions=gt,x.properties=yt,x.renderLists=ht,x.shadowMap=j,x.state=ct,x.info=Ht}m();const N=new $0(x,P);this.xr=N,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(T){T!==void 0&&(lt=T,this.setSize(q,$,!1))},this.getSize=function(T){return T.set(q,$)},this.setSize=function(T,Z,rt=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,$=Z,e.width=Math.floor(T*lt),e.height=Math.floor(Z*lt),rt===!0&&(e.style.width=T+"px",e.style.height=Z+"px"),this.setViewport(0,0,T,Z)},this.getDrawingBufferSize=function(T){return T.set(q*lt,$*lt).floor()},this.setDrawingBufferSize=function(T,Z,rt){q=T,$=Z,lt=rt,e.width=Math.floor(T*rt),e.height=Math.floor(Z*rt),this.setViewport(0,0,T,Z)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,Z,rt,st){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,Z,rt,st),ct.viewport(_.copy(pt).multiplyScalar(lt).round())},this.getScissor=function(T){return T.copy(vt)},this.setScissor=function(T,Z,rt,st){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,Z,rt,st),ct.scissor(A.copy(vt).multiplyScalar(lt).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(T){ct.setScissorTest(Lt=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(T=!0,Z=!0,rt=!0){let st=0;if(T){let J=!1;if(R!==null){const wt=R.texture.format;J=wt===Na||wt===Ua||wt===Da}if(J){const wt=R.texture.type,Ft=wt===Dn||wt===xi||wt===Lr||wt===ir||wt===La||wt===Ia,Vt=tt.getClearColor(),Gt=tt.getClearAlpha(),Kt=Vt.r,Jt=Vt.g,qt=Vt.b;Ft?(p[0]=Kt,p[1]=Jt,p[2]=qt,p[3]=Gt,P.clearBufferuiv(P.COLOR,0,p)):(v[0]=Kt,v[1]=Jt,v[2]=qt,v[3]=Gt,P.clearBufferiv(P.COLOR,0,v))}else st|=P.COLOR_BUFFER_BIT}Z&&(st|=P.DEPTH_BUFFER_BIT),rt&&(st|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",z,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),ht.dispose(),Ct.dispose(),yt.dispose(),U.dispose(),S.dispose(),_t.dispose(),H.dispose(),it.dispose(),dt.dispose(),N.dispose(),N.removeEventListener("sessionstart",I),N.removeEventListener("sessionend",et),mt.stop()};function z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function X(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const T=Ht.autoReset,Z=j.enabled,rt=j.autoUpdate,st=j.needsUpdate,J=j.type;m(),Ht.autoReset=T,j.enabled=Z,j.autoUpdate=rt,j.needsUpdate=st,j.type=J}function nt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function At(T){const Z=T.target;Z.removeEventListener("dispose",At),Dt(Z)}function Dt(T){Qt(T),yt.remove(T)}function Qt(T){const Z=yt.get(T).programs;Z!==void 0&&(Z.forEach(function(rt){dt.releaseProgram(rt)}),T.isShaderMaterial&&dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,Z,rt,st,J,wt){Z===null&&(Z=Xt);const Ft=J.isMesh&&J.matrixWorld.determinant()<0,Vt=Xe(T,Z,rt,st,J);ct.setMaterial(st,Ft);let Gt=rt.index,Kt=1;if(st.wireframe===!0){if(Gt=at.getWireframeAttribute(rt),Gt===void 0)return;Kt=2}const Jt=rt.drawRange,qt=rt.attributes.position;let le=Jt.start*Kt,ye=(Jt.start+Jt.count)*Kt;wt!==null&&(le=Math.max(le,wt.start*Kt),ye=Math.min(ye,(wt.start+wt.count)*Kt)),Gt!==null?(le=Math.max(le,0),ye=Math.min(ye,Gt.count)):qt!=null&&(le=Math.max(le,0),ye=Math.min(ye,qt.count));const Se=ye-le;if(Se<0||Se===1/0)return;H.setup(J,st,Vt,rt,Gt);let qe,ue=D;if(Gt!==null&&(qe=Q.get(Gt),ue=V,ue.setIndex(qe)),J.isMesh)st.wireframe===!0?(ct.setLineWidth(st.wireframeLinewidth*te()),ue.setMode(P.LINES)):ue.setMode(P.TRIANGLES);else if(J.isLine){let Yt=st.linewidth;Yt===void 0&&(Yt=1),ct.setLineWidth(Yt*te()),J.isLineSegments?ue.setMode(P.LINES):J.isLineLoop?ue.setMode(P.LINE_LOOP):ue.setMode(P.LINE_STRIP)}else J.isPoints?ue.setMode(P.POINTS):J.isSprite&&ue.setMode(P.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ue.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))ue.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Yt=J._multiDrawStarts,Le=J._multiDrawCounts,he=J._multiDrawCount,un=Gt?Q.get(Gt).bytesPerElement:1,Ti=yt.get(st).currentProgram.getUniforms();for(let je=0;je<he;je++)Ti.setValue(P,"_gl_DrawID",je),ue.render(Yt[je]/un,Le[je])}else if(J.isInstancedMesh)ue.renderInstances(le,Se,J.count);else if(rt.isInstancedBufferGeometry){const Yt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Le=Math.min(rt.instanceCount,Yt);ue.renderInstances(le,Se,Le)}else ue.render(le,Se)};function oe(T,Z,rt){T.transparent===!0&&T.side===cn&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,Wt(T,Z,rt),T.side=$n,T.needsUpdate=!0,Wt(T,Z,rt),T.side=cn):Wt(T,Z,rt)}this.compile=function(T,Z,rt=null){rt===null&&(rt=T),g=Ct.get(rt),g.init(Z),b.push(g),rt.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),T!==rt&&T.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights();const st=new Set;return T.traverse(function(J){const wt=J.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){const Vt=wt[Ft];oe(Vt,rt,J),st.add(Vt)}else oe(wt,rt,J),st.add(wt)}),b.pop(),g=null,st},this.compileAsync=function(T,Z,rt=null){const st=this.compile(T,Z,rt);return new Promise(J=>{function wt(){if(st.forEach(function(Ft){yt.get(Ft).currentProgram.isReady()&&st.delete(Ft)}),st.size===0){J(T);return}setTimeout(wt,10)}gt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ee=null;function ce(T){ee&&ee(T)}function I(){mt.stop()}function et(){mt.start()}const mt=new Jl;mt.setAnimationLoop(ce),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(T){ee=T,N.setAnimationLoop(T),T===null?mt.stop():mt.start()},N.addEventListener("sessionstart",I),N.addEventListener("sessionend",et),this.render=function(T,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(Z),Z=N.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,Z,R),g=Ct.get(T,b.length),g.init(Z),b.push(g),It.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Zt.setFromProjectionMatrix(It),ut=this.localClippingEnabled,ot=Y.init(this.clippingPlanes,ut),M=ht.get(T,d.length),M.init(),d.push(M),N.enabled===!0&&N.isPresenting===!0){const wt=x.xr.getDepthSensingMesh();wt!==null&&Tt(wt,Z,-1/0,x.sortObjects)}Tt(T,Z,0,x.sortObjects),M.finish(),x.sortObjects===!0&&M.sort(K,ft),Ot=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,Ot&&tt.addToRenderList(M,T),this.info.render.frame++,ot===!0&&Y.beginShadows();const rt=g.state.shadowsArray;j.render(rt,T,Z),ot===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=M.opaque,J=M.transmissive;if(g.setupLights(),Z.isArrayCamera){const wt=Z.cameras;if(J.length>0)for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++){const Gt=wt[Ft];Ut(st,J,T,Gt)}Ot&&tt.render(T);for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++){const Gt=wt[Ft];bt(M,T,Gt,Gt.viewport)}}else J.length>0&&Ut(st,J,T,Z),Ot&&tt.render(T),bt(M,T,Z);R!==null&&(Pt.updateMultisampleRenderTarget(R),Pt.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(x,T,Z),H.resetDefaultState(),C=-1,E=null,b.pop(),b.length>0?(g=b[b.length-1],ot===!0&&Y.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,d.pop(),d.length>0?M=d[d.length-1]:M=null};function Tt(T,Z,rt,st){if(T.visible===!1)return;if(T.layers.test(Z.layers)){if(T.isGroup)rt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Z);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Zt.intersectsSprite(T)){st&&Rt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(It);const Ft=_t.update(T),Vt=T.material;Vt.visible&&M.push(T,Ft,Vt,rt,Rt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Zt.intersectsObject(T))){const Ft=_t.update(T),Vt=T.material;if(st&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Rt.copy(T.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Rt.copy(Ft.boundingSphere.center)),Rt.applyMatrix4(T.matrixWorld).applyMatrix4(It)),Array.isArray(Vt)){const Gt=Ft.groups;for(let Kt=0,Jt=Gt.length;Kt<Jt;Kt++){const qt=Gt[Kt],le=Vt[qt.materialIndex];le&&le.visible&&M.push(T,Ft,le,rt,Rt.z,qt)}}else Vt.visible&&M.push(T,Ft,Vt,rt,Rt.z,null)}}const wt=T.children;for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++)Tt(wt[Ft],Z,rt,st)}function bt(T,Z,rt,st){const J=T.opaque,wt=T.transmissive,Ft=T.transparent;g.setupLightsView(rt),ot===!0&&Y.setGlobalState(x.clippingPlanes,rt),st&&ct.viewport(_.copy(st)),J.length>0&&kt(J,Z,rt),wt.length>0&&kt(wt,Z,rt),Ft.length>0&&kt(Ft,Z,rt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ut(T,Z,rt,st){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[st.id]===void 0&&(g.state.transmissionRenderTarget[st.id]=new Mi(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Wr:Dn,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const wt=g.state.transmissionRenderTarget[st.id],Ft=st.viewport||_;wt.setSize(Ft.z,Ft.w);const Vt=x.getRenderTarget();x.setRenderTarget(wt),x.getClearColor(k),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),Ot?tt.render(rt):x.clear();const Gt=x.toneMapping;x.toneMapping=Jn;const Kt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),g.setupLightsView(st),ot===!0&&Y.setGlobalState(x.clippingPlanes,st),kt(T,rt,st),Pt.updateMultisampleRenderTarget(wt),Pt.updateRenderTargetMipmap(wt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let qt=0,le=Z.length;qt<le;qt++){const ye=Z[qt],Se=ye.object,qe=ye.geometry,ue=ye.material,Yt=ye.group;if(ue.side===cn&&Se.layers.test(st.layers)){const Le=ue.side;ue.side=We,ue.needsUpdate=!0,Bt(Se,rt,st,qe,ue,Yt),ue.side=Le,ue.needsUpdate=!0,Jt=!0}}Jt===!0&&(Pt.updateMultisampleRenderTarget(wt),Pt.updateRenderTargetMipmap(wt))}x.setRenderTarget(Vt),x.setClearColor(k,W),Kt!==void 0&&(st.viewport=Kt),x.toneMapping=Gt}function kt(T,Z,rt){const st=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,wt=T.length;J<wt;J++){const Ft=T[J],Vt=Ft.object,Gt=Ft.geometry,Kt=st===null?Ft.material:st,Jt=Ft.group;Vt.layers.test(rt.layers)&&Bt(Vt,Z,rt,Gt,Kt,Jt)}}function Bt(T,Z,rt,st,J,wt){T.onBeforeRender(x,Z,rt,st,J,wt),T.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.transparent===!0&&J.side===cn&&J.forceSinglePass===!1?(J.side=We,J.needsUpdate=!0,x.renderBufferDirect(rt,Z,st,J,T,wt),J.side=$n,J.needsUpdate=!0,x.renderBufferDirect(rt,Z,st,J,T,wt),J.side=cn):x.renderBufferDirect(rt,Z,st,J,T,wt),T.onAfterRender(x,Z,rt,st,J,wt)}function Wt(T,Z,rt){Z.isScene!==!0&&(Z=Xt);const st=yt.get(T),J=g.state.lights,wt=g.state.shadowsArray,Ft=J.state.version,Vt=dt.getParameters(T,J.state,wt,Z,rt),Gt=dt.getProgramCacheKey(Vt);let Kt=st.programs;st.environment=T.isMeshStandardMaterial?Z.environment:null,st.fog=Z.fog,st.envMap=(T.isMeshStandardMaterial?S:U).get(T.envMap||st.environment),st.envMapRotation=st.environment!==null&&T.envMap===null?Z.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",At),Kt=new Map,st.programs=Kt);let Jt=Kt.get(Gt);if(Jt!==void 0){if(st.currentProgram===Jt&&st.lightsStateVersion===Ft)return ze(T,Vt),Jt}else Vt.uniforms=dt.getUniforms(T),T.onBeforeCompile(Vt,x),Jt=dt.acquireProgram(Vt,Gt),Kt.set(Gt,Jt),st.uniforms=Vt.uniforms;const qt=st.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=Y.uniform),ze(T,Vt),st.needsLights=Yr(T),st.lightsStateVersion=Ft,st.needsLights&&(qt.ambientLightColor.value=J.state.ambient,qt.lightProbe.value=J.state.probe,qt.directionalLights.value=J.state.directional,qt.directionalLightShadows.value=J.state.directionalShadow,qt.spotLights.value=J.state.spot,qt.spotLightShadows.value=J.state.spotShadow,qt.rectAreaLights.value=J.state.rectArea,qt.ltc_1.value=J.state.rectAreaLTC1,qt.ltc_2.value=J.state.rectAreaLTC2,qt.pointLights.value=J.state.point,qt.pointLightShadows.value=J.state.pointShadow,qt.hemisphereLights.value=J.state.hemi,qt.directionalShadowMap.value=J.state.directionalShadowMap,qt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qt.spotShadowMap.value=J.state.spotShadowMap,qt.spotLightMatrix.value=J.state.spotLightMatrix,qt.spotLightMap.value=J.state.spotLightMap,qt.pointShadowMap.value=J.state.pointShadowMap,qt.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=Jt,st.uniformsList=null,Jt}function _e(T){if(T.uniformsList===null){const Z=T.currentProgram.getUniforms();T.uniformsList=Ls.seqWithValue(Z.seq,T.uniforms)}return T.uniformsList}function ze(T,Z){const rt=yt.get(T);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function Xe(T,Z,rt,st,J){Z.isScene!==!0&&(Z=Xt),Pt.resetTextureUnits();const wt=Z.fog,Ft=st.isMeshStandardMaterial?Z.environment:null,Vt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ti,Gt=(st.isMeshStandardMaterial?S:U).get(st.envMap||Ft),Kt=st.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Jt=!!rt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),qt=!!rt.morphAttributes.position,le=!!rt.morphAttributes.normal,ye=!!rt.morphAttributes.color;let Se=Jn;st.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Se=x.toneMapping);const qe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ue=qe!==void 0?qe.length:0,Yt=yt.get(st),Le=g.state.lights;if(ot===!0&&(ut===!0||T!==E)){const tn=T===E&&st.id===C;Y.setState(st,T,tn)}let he=!1;st.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Le.state.version||Yt.outputColorSpace!==Vt||J.isBatchedMesh&&Yt.batching===!1||!J.isBatchedMesh&&Yt.batching===!0||J.isBatchedMesh&&Yt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Yt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Yt.instancing===!1||!J.isInstancedMesh&&Yt.instancing===!0||J.isSkinnedMesh&&Yt.skinning===!1||!J.isSkinnedMesh&&Yt.skinning===!0||J.isInstancedMesh&&Yt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Yt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Yt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Yt.instancingMorph===!1&&J.morphTexture!==null||Yt.envMap!==Gt||st.fog===!0&&Yt.fog!==wt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Y.numPlanes||Yt.numIntersection!==Y.numIntersection)||Yt.vertexAlphas!==Kt||Yt.vertexTangents!==Jt||Yt.morphTargets!==qt||Yt.morphNormals!==le||Yt.morphColors!==ye||Yt.toneMapping!==Se||Yt.morphTargetsCount!==ue)&&(he=!0):(he=!0,Yt.__version=st.version);let un=Yt.currentProgram;he===!0&&(un=Wt(st,Z,J));let Ti=!1,je=!1,no=!1;const Ee=un.getUniforms(),On=Yt.uniforms;if(ct.useProgram(un.program)&&(Ti=!0,je=!0,no=!0),st.id!==C&&(C=st.id,je=!0),Ti||E!==T){Ee.setValue(P,"projectionMatrix",T.projectionMatrix),Ee.setValue(P,"viewMatrix",T.matrixWorldInverse);const tn=Ee.map.cameraPosition;tn!==void 0&&tn.setValue(P,Et.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&Ee.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ee.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,je=!0,no=!0)}if(J.isSkinnedMesh){Ee.setOptional(P,J,"bindMatrix"),Ee.setOptional(P,J,"bindMatrixInverse");const tn=J.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ee.setValue(P,"boneTexture",tn.boneTexture,Pt))}J.isBatchedMesh&&(Ee.setOptional(P,J,"batchingTexture"),Ee.setValue(P,"batchingTexture",J._matricesTexture,Pt),Ee.setOptional(P,J,"batchingIdTexture"),Ee.setValue(P,"batchingIdTexture",J._indirectTexture,Pt),Ee.setOptional(P,J,"batchingColorTexture"),J._colorsTexture!==null&&Ee.setValue(P,"batchingColorTexture",J._colorsTexture,Pt));const io=rt.morphAttributes;if((io.position!==void 0||io.normal!==void 0||io.color!==void 0)&&w.update(J,rt,un),(je||Yt.receiveShadow!==J.receiveShadow)&&(Yt.receiveShadow=J.receiveShadow,Ee.setValue(P,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(On.envMap.value=Gt,On.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Z.environment!==null&&(On.envMapIntensity.value=Z.environmentIntensity),je&&(Ee.setValue(P,"toneMappingExposure",x.toneMappingExposure),Yt.needsLights&&ii(On,no),wt&&st.fog===!0&&zt.refreshFogUniforms(On,wt),zt.refreshMaterialUniforms(On,st,lt,$,g.state.transmissionRenderTarget[T.id]),Ls.upload(P,_e(Yt),On,Pt)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ls.upload(P,_e(Yt),On,Pt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ee.setValue(P,"center",J.center),Ee.setValue(P,"modelViewMatrix",J.modelViewMatrix),Ee.setValue(P,"normalMatrix",J.normalMatrix),Ee.setValue(P,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const tn=st.uniformsGroups;for(let ro=0,Ou=tn.length;ro<Ou;ro++){const ic=tn[ro];it.update(ic,un),it.bind(ic,un)}}return un}function ii(T,Z){T.ambientLightColor.needsUpdate=Z,T.lightProbe.needsUpdate=Z,T.directionalLights.needsUpdate=Z,T.directionalLightShadows.needsUpdate=Z,T.pointLights.needsUpdate=Z,T.pointLightShadows.needsUpdate=Z,T.spotLights.needsUpdate=Z,T.spotLightShadows.needsUpdate=Z,T.rectAreaLights.needsUpdate=Z,T.hemisphereLights.needsUpdate=Z}function Yr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,Z,rt){yt.get(T.texture).__webglTexture=Z,yt.get(T.depthTexture).__webglTexture=rt;const st=yt.get(T);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=rt===void 0,st.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,Z){const rt=yt.get(T);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(T,Z=0,rt=0){R=T,F=Z,L=rt;let st=!0,J=null,wt=!1,Ft=!1;if(T){const Gt=yt.get(T);Gt.__useDefaultFramebuffer!==void 0?(ct.bindFramebuffer(P.FRAMEBUFFER,null),st=!1):Gt.__webglFramebuffer===void 0?Pt.setupRenderTarget(T):Gt.__hasExternalTextures&&Pt.rebindTextures(T,yt.get(T.texture).__webglTexture,yt.get(T.depthTexture).__webglTexture);const Kt=T.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ft=!0);const Jt=yt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[Z])?J=Jt[Z][rt]:J=Jt[Z],wt=!0):T.samples>0&&Pt.useMultisampledRTT(T)===!1?J=yt.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?J=Jt[rt]:J=Jt,_.copy(T.viewport),A.copy(T.scissor),B=T.scissorTest}else _.copy(pt).multiplyScalar(lt).floor(),A.copy(vt).multiplyScalar(lt).floor(),B=Lt;if(ct.bindFramebuffer(P.FRAMEBUFFER,J)&&st&&ct.drawBuffers(T,J),ct.viewport(_),ct.scissor(A),ct.setScissorTest(B),wt){const Gt=yt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Gt.__webglTexture,rt)}else if(Ft){const Gt=yt.get(T.texture),Kt=Z||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.__webglTexture,rt||0,Kt)}C=-1},this.readRenderTargetPixels=function(T,Z,rt,st,J,wt,Ft){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt){ct.bindFramebuffer(P.FRAMEBUFFER,Vt);try{const Gt=T.texture,Kt=Gt.format,Jt=Gt.type;if(!St.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=T.width-st&&rt>=0&&rt<=T.height-J&&P.readPixels(Z,rt,st,J,G.convert(Kt),G.convert(Jt),wt)}finally{const Gt=R!==null?yt.get(R).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,Z,rt,st,J,wt,Ft){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt){ct.bindFramebuffer(P.FRAMEBUFFER,Vt);try{const Gt=T.texture,Kt=Gt.format,Jt=Gt.type;if(!St.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=T.width-st&&rt>=0&&rt<=T.height-J){const qt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.bufferData(P.PIXEL_PACK_BUFFER,wt.byteLength,P.STREAM_READ),P.readPixels(Z,rt,st,J,G.convert(Kt),G.convert(Jt),0),P.flush();const le=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);await qh(P,le,4);try{P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,wt)}finally{P.deleteBuffer(qt),P.deleteSync(le)}return wt}}finally{const Gt=R!==null?yt.get(R).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,Gt)}}},this.copyFramebufferToTexture=function(T,Z=null,rt=0){T.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1]);const st=Math.pow(2,-rt),J=Math.floor(T.image.width*st),wt=Math.floor(T.image.height*st),Ft=Z!==null?Z.x:0,Vt=Z!==null?Z.y:0;Pt.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,rt,0,0,Ft,Vt,J,wt),ct.unbindTexture()},this.copyTextureToTexture=function(T,Z,rt=null,st=null,J=0){T.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,T=arguments[1],Z=arguments[2],J=arguments[3]||0,rt=null);let wt,Ft,Vt,Gt,Kt,Jt;rt!==null?(wt=rt.max.x-rt.min.x,Ft=rt.max.y-rt.min.y,Vt=rt.min.x,Gt=rt.min.y):(wt=T.image.width,Ft=T.image.height,Vt=0,Gt=0),st!==null?(Kt=st.x,Jt=st.y):(Kt=0,Jt=0);const qt=G.convert(Z.format),le=G.convert(Z.type);Pt.setTexture2D(Z,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Z.unpackAlignment);const ye=P.getParameter(P.UNPACK_ROW_LENGTH),Se=P.getParameter(P.UNPACK_IMAGE_HEIGHT),qe=P.getParameter(P.UNPACK_SKIP_PIXELS),ue=P.getParameter(P.UNPACK_SKIP_ROWS),Yt=P.getParameter(P.UNPACK_SKIP_IMAGES),Le=T.isCompressedTexture?T.mipmaps[J]:T.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Le.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Le.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,J,Kt,Jt,wt,Ft,qt,le,Le.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,J,Kt,Jt,Le.width,Le.height,qt,Le.data):P.texSubImage2D(P.TEXTURE_2D,J,Kt,Jt,wt,Ft,qt,le,Le),P.pixelStorei(P.UNPACK_ROW_LENGTH,ye),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se),P.pixelStorei(P.UNPACK_SKIP_PIXELS,qe),P.pixelStorei(P.UNPACK_SKIP_ROWS,ue),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Yt),J===0&&Z.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(T,Z,rt=null,st=null,J=0){T.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,st=arguments[1]||null,T=arguments[2],Z=arguments[3],J=arguments[4]||0);let wt,Ft,Vt,Gt,Kt,Jt,qt,le,ye;const Se=T.isCompressedTexture?T.mipmaps[J]:T.image;rt!==null?(wt=rt.max.x-rt.min.x,Ft=rt.max.y-rt.min.y,Vt=rt.max.z-rt.min.z,Gt=rt.min.x,Kt=rt.min.y,Jt=rt.min.z):(wt=Se.width,Ft=Se.height,Vt=Se.depth,Gt=0,Kt=0,Jt=0),st!==null?(qt=st.x,le=st.y,ye=st.z):(qt=0,le=0,ye=0);const qe=G.convert(Z.format),ue=G.convert(Z.type);let Yt;if(Z.isData3DTexture)Pt.setTexture3D(Z,0),Yt=P.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)Pt.setTexture2DArray(Z,0),Yt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Z.unpackAlignment);const Le=P.getParameter(P.UNPACK_ROW_LENGTH),he=P.getParameter(P.UNPACK_IMAGE_HEIGHT),un=P.getParameter(P.UNPACK_SKIP_PIXELS),Ti=P.getParameter(P.UNPACK_SKIP_ROWS),je=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Se.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Jt),T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Yt,J,qt,le,ye,wt,Ft,Vt,qe,ue,Se.data):Z.isCompressedArrayTexture?P.compressedTexSubImage3D(Yt,J,qt,le,ye,wt,Ft,Vt,qe,Se.data):P.texSubImage3D(Yt,J,qt,le,ye,wt,Ft,Vt,qe,ue,Se),P.pixelStorei(P.UNPACK_ROW_LENGTH,Le),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,he),P.pixelStorei(P.UNPACK_SKIP_PIXELS,un),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ti),P.pixelStorei(P.UNPACK_SKIP_IMAGES,je),J===0&&Z.generateMipmaps&&P.generateMipmap(Yt),ct.unbindTexture()},this.initRenderTarget=function(T){yt.get(T).__webglFramebuffer===void 0&&Pt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Pt.setTextureCube(T,0):T.isData3DTexture?Pt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Pt.setTexture2DArray(T,0):Pt.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){F=0,L=0,R=null,ct.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Fa?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===qs?"display-p3":"srgb"}}class Ga{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new Ga(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ig extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return za("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new O;class zs{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wa extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Xi;const mr=new O,Yi=new O,qi=new O,ji=new xt,gr=new xt,ru=new pe,ms=new O,_r=new O,gs=new O,Qc=new xt,Io=new xt,tl=new xt;class su extends we{constructor(t=new Wa){if(super(),this.isSprite=!0,this.type="Sprite",Xi===void 0){Xi=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rg(e,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new zs(n,3,0,!1)),Xi.setAttribute("uv",new zs(n,2,3,!1))}this.geometry=Xi,this.material=t,this.center=new xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),ru.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-qi.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;_s(ms.set(-.5,-.5,0),qi,o,Yi,r,s),_s(_r.set(.5,-.5,0),qi,o,Yi,r,s),_s(gs.set(.5,.5,0),qi,o,Yi,r,s),Qc.set(0,0),Io.set(1,0),tl.set(1,1);let a=t.ray.intersectTriangle(ms,_r,gs,!1,mr);if(a===null&&(_s(_r.set(-.5,.5,0),qi,o,Yi,r,s),Io.set(0,1),a=t.ray.intersectTriangle(ms,gs,_r,!1,mr),a===null))return;const c=t.ray.origin.distanceTo(mr);c<t.near||c>t.far||e.push({distance:c,point:mr.clone(),uv:gn.getInterpolation(mr,ms,_r,gs,Qc,Io,tl,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function _s(i,t,e,n,r,s){ji.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(gr.x=s*ji.x-r*ji.y,gr.y=r*ji.x+s*ji.y):gr.copy(ji),i.copy(t),i.x+=gr.x,i.y+=gr.y,i.applyMatrix4(ru)}class ar extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const el=new pe,ya=new Zs,vs=new js,xs=new O;class Ur extends we{constructor(t=new ge,e=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(r),vs.radius+=s,t.ray.intersectsSphere(vs)===!1)return;el.copy(r).invert(),ya.copy(t.ray).applyMatrix4(el);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let v=h,M=p;v<M;v++){const g=l.getX(v);xs.fromBufferAttribute(f,g),nl(xs,g,c,r,t,e,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=h,M=p;v<M;v++)xs.fromBufferAttribute(f,v),nl(xs,v,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function nl(i,t,e,n,r,s,o){const a=ya.distanceSqToPoint(i);if(a<e){const c=new O;ya.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}class ou extends Fe{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],h=n[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new xt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new O,r=[],s=[],o=[],a=new O,c=new pe;for(let p=0;p<=t;p++){const v=p/t;r[p]=this.getTangentAt(v,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Te(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,v))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Te(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let v=1;v<=t;v++)s[v].applyMatrix4(c.makeRotationAxis(r[v],p*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xa extends Sn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class sg extends Xa{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ya(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Ms=new O,Do=new Ya,Uo=new Ya,No=new Ya;class Ar extends Sn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new O){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Ms.subVectors(r[0],r[1]).add(r[0]),l=Ms);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ms.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ms),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);M<1e-4&&(M=1),v<1e-4&&(v=M),g<1e-4&&(g=M),Do.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,v,M,g),Uo.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,v,M,g),No.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,v,M,g)}else this.curveType==="catmullrom"&&(Do.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Uo.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),No.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Do.calc(c),Uo.calc(c),No.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new O().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function il(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function og(i,t){const e=1-i;return e*e*t}function ag(i,t){return 2*(1-i)*i*t}function cg(i,t){return i*i*t}function wr(i,t,e,n){return og(i,t)+ag(i,e)+cg(i,n)}function lg(i,t){const e=1-i;return e*e*e*t}function ug(i,t){const e=1-i;return 3*e*e*i*t}function hg(i,t){return 3*(1-i)*i*i*t}function fg(i,t){return i*i*i*t}function Rr(i,t,e,n,r){return lg(i,t)+ug(i,e)+hg(i,n)+fg(i,r)}class au extends Sn{constructor(t=new xt,e=new xt,n=new xt,r=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new xt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,r.x,s.x,o.x,a.x),Rr(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dg extends Sn{constructor(t=new O,e=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new O){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,r.x,s.x,o.x,a.x),Rr(t,r.y,s.y,o.y,a.y),Rr(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cu extends Sn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pg extends Sn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lu extends Sn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(wr(t,r.x,s.x,o.x),wr(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qa extends Sn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(wr(t,r.x,s.x,o.x),wr(t,r.y,s.y,o.y),wr(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uu extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(il(a,c.x,l.x,u.x,f.x),il(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new xt().fromArray(r))}return this}}var ks=Object.freeze({__proto__:null,ArcCurve:sg,CatmullRomCurve3:Ar,CubicBezierCurve:au,CubicBezierCurve3:dg,EllipseCurve:Xa,LineCurve:cu,LineCurve3:pg,QuadraticBezierCurve:lu,QuadraticBezierCurve3:qa,SplineCurve:uu});class mg extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ks[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new ks[r.type]().fromJSON(r))}return this}}class rl extends mg{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new cu(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new lu(this.currentPoint.clone(),new xt(t,e),new xt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new au(this.currentPoint.clone(),new xt(t,e),new xt(n,r),new xt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new uu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new Xa(t,e,n,r,s,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nr extends ge{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Te(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],u=1/e,f=new O,h=new xt,p=new O,v=new O,M=new O;let g=0,d=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-g,p.z=d*0,M.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(M.x,M.y,M.z);break;default:g=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-g,p.z=d*0,v.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),c.push(p.x,p.y,p.z),M.copy(v)}for(let b=0;b<=e;b++){const x=n+b*u*r,y=Math.sin(x),F=Math.cos(x);for(let L=0;L<=t.length-1;L++){f.x=t[L].x*y,f.y=t[L].y,f.z=t[L].x*F,o.push(f.x,f.y,f.z),h.x=b/e,h.y=L/(t.length-1),a.push(h.x,h.y);const R=c[3*L+0]*y,C=c[3*L+1],E=c[3*L+0]*F;l.push(R,C,E)}}for(let b=0;b<e;b++)for(let x=0;x<t.length-1;x++){const y=x+b*t.length,F=y,L=y+t.length,R=y+t.length+1,C=y+1;s.push(F,L,C),s.push(R,C,L)}this.setIndex(s),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.points,t.segments,t.phiStart,t.phiLength)}}class ja extends ge{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new O,u=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const p=n+f/e*r;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class cr extends ge{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],p=[];let v=0;const M=[],g=n/2;let d=0;b(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(p,2));function b(){const y=new O,F=new O;let L=0;const R=(e-t)/n;for(let C=0;C<=s;C++){const E=[],_=C/s,A=_*(e-t)+t;for(let B=0;B<=r;B++){const k=B/r,W=k*c+a,q=Math.sin(W),$=Math.cos(W);F.x=A*q,F.y=-_*n+g,F.z=A*$,f.push(F.x,F.y,F.z),y.set(q,R,$).normalize(),h.push(y.x,y.y,y.z),p.push(k,1-_),E.push(v++)}M.push(E)}for(let C=0;C<r;C++)for(let E=0;E<s;E++){const _=M[E][C],A=M[E+1][C],B=M[E+1][C+1],k=M[E][C+1];u.push(_,A,k),u.push(A,B,k),L+=6}l.addGroup(d,L,0),d+=L}function x(y){const F=v,L=new xt,R=new O;let C=0;const E=y===!0?t:e,_=y===!0?1:-1;for(let B=1;B<=r;B++)f.push(0,g*_,0),h.push(0,_,0),p.push(.5,.5),v++;const A=v;for(let B=0;B<=r;B++){const W=B/r*c+a,q=Math.cos(W),$=Math.sin(W);R.x=E*$,R.y=g*_,R.z=E*q,f.push(R.x,R.y,R.z),h.push(0,_,0),L.x=q*.5+.5,L.y=$*.5*_+.5,p.push(L.x,L.y),v++}for(let B=0;B<r;B++){const k=F+B,W=A+B;y===!0?u.push(W,W+1,k):u.push(W+1,W,k),C+=3}l.addGroup(d,C,y===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Za extends cr{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Za(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ka extends ge{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(s.slice(),3)),this.setAttribute("uv",new re(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const x=new O,y=new O,F=new O;for(let L=0;L<e.length;L+=3)p(e[L+0],x),p(e[L+1],y),p(e[L+2],F),c(x,y,F,b)}function c(b,x,y,F){const L=F+1,R=[];for(let C=0;C<=L;C++){R[C]=[];const E=b.clone().lerp(y,C/L),_=x.clone().lerp(y,C/L),A=L-C;for(let B=0;B<=A;B++)B===0&&C===L?R[C][B]=E:R[C][B]=E.clone().lerp(_,B/A)}for(let C=0;C<L;C++)for(let E=0;E<2*(L-C)-1;E++){const _=Math.floor(E/2);E%2===0?(h(R[C][_+1]),h(R[C+1][_]),h(R[C][_])):(h(R[C][_+1]),h(R[C+1][_+1]),h(R[C+1][_]))}}function l(b){const x=new O;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(b),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function u(){const b=new O;for(let x=0;x<s.length;x+=3){b.x=s[x+0],b.y=s[x+1],b.z=s[x+2];const y=g(b)/2/Math.PI+.5,F=d(b)/Math.PI+.5;o.push(y,1-F)}v(),f()}function f(){for(let b=0;b<o.length;b+=6){const x=o[b+0],y=o[b+2],F=o[b+4],L=Math.max(x,y,F),R=Math.min(x,y,F);L>.9&&R<.1&&(x<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),F<.2&&(o[b+4]+=1))}}function h(b){s.push(b.x,b.y,b.z)}function p(b,x){const y=b*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function v(){const b=new O,x=new O,y=new O,F=new O,L=new xt,R=new xt,C=new xt;for(let E=0,_=0;E<s.length;E+=9,_+=6){b.set(s[E+0],s[E+1],s[E+2]),x.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),L.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),F.copy(b).add(x).add(y).divideScalar(3);const A=g(F);M(L,_+0,b,A),M(R,_+2,x,A),M(C,_+4,y,A)}}function M(b,x,y,F){F<0&&b.x===1&&(o[x]=b.x-1),y.x===0&&y.z===0&&(o[x]=F/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.vertices,t.indices,t.radius,t.details)}}class tr extends rl{constructor(t){super(t),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new rl().fromJSON(r))}return this}}const gg={triangulate:function(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=hu(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,f,h,p;if(n&&(s=yg(i,t,s,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let v=e;v<r;v+=e)f=i[v],h=i[v+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return Or(s,o,e,a,c,p,0),o}};function hu(i,t,e,n,r){let s,o;if(r===Ig(i,t,e,n)>0)for(s=t;s<e;s+=n)o=sl(s,i[s],i[s+1],o);else for(s=e-n;s>=t;s-=n)o=sl(s,i[s],i[s+1],o);return o&&Js(o,o.next)&&(Br(o),o=o.next),o}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||Me(e.prev,e,e.next)===0)){if(Br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Ag(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?vg(i,n,r,s):_g(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Br(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=xg(Ei(i),t,e),Or(i,t,e,n,r,s,2)):o===2&&Mg(i,t,e,n,r,s):Or(Ei(i),t,e,n,r,s,1);break}}}function _g(i){const t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,f=a<c?a<l?a:l:c<l?c:l,h=r>s?r>o?r:o:s>o?s:o,p=a>c?a>l?a:l:c>l?c:l;let v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=h&&v.y>=f&&v.y<=p&&Ki(r,a,s,c,o,l,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function vg(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Me(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,p=a<c?a<l?a:l:c<l?c:l,v=u<f?u<h?u:h:f<h?f:h,M=a>c?a>l?a:l:c>l?c:l,g=u>f?u>h?u:h:f>h?f:h,d=Sa(p,v,t,e,n),b=Sa(M,g,t,e,n);let x=i.prevZ,y=i.nextZ;for(;x&&x.z>=d&&y&&y.z<=b;){if(x.x>=p&&x.x<=M&&x.y>=v&&x.y<=g&&x!==r&&x!==o&&Ki(a,u,c,f,l,h,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=M&&y.y>=v&&y.y<=g&&y!==r&&y!==o&&Ki(a,u,c,f,l,h,y.x,y.y)&&Me(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=d;){if(x.x>=p&&x.x<=M&&x.y>=v&&x.y<=g&&x!==r&&x!==o&&Ki(a,u,c,f,l,h,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=p&&y.x<=M&&y.y>=v&&y.y<=g&&y!==r&&y!==o&&Ki(a,u,c,f,l,h,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xg(i,t,e){let n=i;do{const r=n.prev,s=n.next.next;!Js(r,s)&&fu(r,n,n.next,s)&&Fr(r,s)&&Fr(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Br(n),Br(n.next),n=i=s),n=n.next}while(n!==i);return Ei(n)}function Mg(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cg(o,a)){let c=du(o,a);o=Ei(o,o.next),c=Ei(c,c.next),Or(o,t,e,n,r,s,0),Or(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function yg(i,t,e,n){const r=[];let s,o,a,c,l;for(s=0,o=t.length;s<o;s++)a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=hu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(Rg(l));for(r.sort(Sg),s=0;s<r.length;s++)e=Eg(r[s],e);return e}function Sg(i,t){return i.x-t.x}function Eg(i,t){const e=bg(i,t);if(!e)return t;const n=du(e,i);return Ei(n,n.next),Ei(e,e.next)}function bg(i,t){let e=t,n=-1/0,r;const s=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=s&&h>n&&(n=h,r=e.x<e.next.x?e:e.next,h===s))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let u=1/0,f;e=r;do s>=e.x&&e.x>=c&&s!==e.x&&Ki(o<l?s:n,o,c,l,o<l?n:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),Fr(e,i)&&(f<u||f===u&&(e.x>r.x||e.x===r.x&&Tg(r,e)))&&(r=e,u=f)),e=e.next;while(e!==a);return r}function Tg(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function Ag(i,t,e,n){let r=i;do r.z===0&&(r.z=Sa(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,wg(r)}function wg(i){let t,e,n,r,s,o,a,c,l=1;do{for(e=i,i=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,l*=2}while(o>1);return i}function Sa(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ki(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Cg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pg(i,t)&&(Fr(i,t)&&Fr(t,i)&&Lg(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||Js(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Js(i,t){return i.x===t.x&&i.y===t.y}function fu(i,t,e,n){const r=Ss(Me(i,t,e)),s=Ss(Me(i,t,n)),o=Ss(Me(e,n,i)),a=Ss(Me(e,n,t));return!!(r!==s&&o!==a||r===0&&ys(i,e,t)||s===0&&ys(i,n,t)||o===0&&ys(e,i,n)||a===0&&ys(e,t,n))}function ys(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ss(i){return i>0?1:i<0?-1:0}function Pg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Lg(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function du(i,t){const e=new Ea(i.i,i.x,i.y),n=new Ea(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function sl(i,t,e,n){const r=new Ea(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ea(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ig(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Cr{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return Cr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];ol(t),al(n,t);let o=t.length;e.forEach(ol);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,al(n,e[c]);const a=gg.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function ol(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function al(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class gi extends ge{constructor(t=new tr([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Dg;let x,y=!1,F,L,R,C;d&&(x=d.getSpacedPoints(u),y=!0,h=!1,F=d.computeFrenetFrames(u,!1),L=new O,R=new O,C=new O),h||(g=0,p=0,v=0,M=0);const E=a.extractPoints(l);let _=E.shape;const A=E.holes;if(!Cr.isClockWise(_)){_=_.reverse();for(let P=0,Mt=A.length;P<Mt;P++){const gt=A[P];Cr.isClockWise(gt)&&(A[P]=gt.reverse())}}const k=Cr.triangulateShape(_,A),W=_;for(let P=0,Mt=A.length;P<Mt;P++){const gt=A[P];_=_.concat(gt)}function q(P,Mt,gt){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(Mt,gt)}const $=_.length,lt=k.length;function K(P,Mt,gt){let St,ct,Ht;const yt=P.x-Mt.x,Pt=P.y-Mt.y,U=gt.x-P.x,S=gt.y-P.y,Q=yt*yt+Pt*Pt,at=yt*S-Pt*U;if(Math.abs(at)>Number.EPSILON){const _t=Math.sqrt(Q),dt=Math.sqrt(U*U+S*S),zt=Mt.x-Pt/_t,ht=Mt.y+yt/_t,Ct=gt.x-S/dt,Y=gt.y+U/dt,j=((Ct-zt)*S-(Y-ht)*U)/(yt*S-Pt*U);St=zt+yt*j-P.x,ct=ht+Pt*j-P.y;const tt=St*St+ct*ct;if(tt<=2)return new xt(St,ct);Ht=Math.sqrt(tt/2)}else{let _t=!1;yt>Number.EPSILON?U>Number.EPSILON&&(_t=!0):yt<-Number.EPSILON?U<-Number.EPSILON&&(_t=!0):Math.sign(Pt)===Math.sign(S)&&(_t=!0),_t?(St=-Pt,ct=yt,Ht=Math.sqrt(Q)):(St=yt,ct=Pt,Ht=Math.sqrt(Q/2))}return new xt(St/Ht,ct/Ht)}const ft=[];for(let P=0,Mt=W.length,gt=Mt-1,St=P+1;P<Mt;P++,gt++,St++)gt===Mt&&(gt=0),St===Mt&&(St=0),ft[P]=K(W[P],W[gt],W[St]);const pt=[];let vt,Lt=ft.concat();for(let P=0,Mt=A.length;P<Mt;P++){const gt=A[P];vt=[];for(let St=0,ct=gt.length,Ht=ct-1,yt=St+1;St<ct;St++,Ht++,yt++)Ht===ct&&(Ht=0),yt===ct&&(yt=0),vt[St]=K(gt[St],gt[Ht],gt[yt]);pt.push(vt),Lt=Lt.concat(vt)}for(let P=0;P<g;P++){const Mt=P/g,gt=p*Math.cos(Mt*Math.PI/2),St=v*Math.sin(Mt*Math.PI/2)+M;for(let ct=0,Ht=W.length;ct<Ht;ct++){const yt=q(W[ct],ft[ct],St);Et(yt.x,yt.y,-gt)}for(let ct=0,Ht=A.length;ct<Ht;ct++){const yt=A[ct];vt=pt[ct];for(let Pt=0,U=yt.length;Pt<U;Pt++){const S=q(yt[Pt],vt[Pt],St);Et(S.x,S.y,-gt)}}}const Zt=v+M;for(let P=0;P<$;P++){const Mt=h?q(_[P],Lt[P],Zt):_[P];y?(R.copy(F.normals[0]).multiplyScalar(Mt.x),L.copy(F.binormals[0]).multiplyScalar(Mt.y),C.copy(x[0]).add(R).add(L),Et(C.x,C.y,C.z)):Et(Mt.x,Mt.y,0)}for(let P=1;P<=u;P++)for(let Mt=0;Mt<$;Mt++){const gt=h?q(_[Mt],Lt[Mt],Zt):_[Mt];y?(R.copy(F.normals[P]).multiplyScalar(gt.x),L.copy(F.binormals[P]).multiplyScalar(gt.y),C.copy(x[P]).add(R).add(L),Et(C.x,C.y,C.z)):Et(gt.x,gt.y,f/u*P)}for(let P=g-1;P>=0;P--){const Mt=P/g,gt=p*Math.cos(Mt*Math.PI/2),St=v*Math.sin(Mt*Math.PI/2)+M;for(let ct=0,Ht=W.length;ct<Ht;ct++){const yt=q(W[ct],ft[ct],St);Et(yt.x,yt.y,f+gt)}for(let ct=0,Ht=A.length;ct<Ht;ct++){const yt=A[ct];vt=pt[ct];for(let Pt=0,U=yt.length;Pt<U;Pt++){const S=q(yt[Pt],vt[Pt],St);y?Et(S.x,S.y+x[u-1].y,x[u-1].x+gt):Et(S.x,S.y,f+gt)}}}ot(),ut();function ot(){const P=r.length/3;if(h){let Mt=0,gt=$*Mt;for(let St=0;St<lt;St++){const ct=k[St];Rt(ct[2]+gt,ct[1]+gt,ct[0]+gt)}Mt=u+g*2,gt=$*Mt;for(let St=0;St<lt;St++){const ct=k[St];Rt(ct[0]+gt,ct[1]+gt,ct[2]+gt)}}else{for(let Mt=0;Mt<lt;Mt++){const gt=k[Mt];Rt(gt[2],gt[1],gt[0])}for(let Mt=0;Mt<lt;Mt++){const gt=k[Mt];Rt(gt[0]+$*u,gt[1]+$*u,gt[2]+$*u)}}n.addGroup(P,r.length/3-P,0)}function ut(){const P=r.length/3;let Mt=0;It(W,Mt),Mt+=W.length;for(let gt=0,St=A.length;gt<St;gt++){const ct=A[gt];It(ct,Mt),Mt+=ct.length}n.addGroup(P,r.length/3-P,1)}function It(P,Mt){let gt=P.length;for(;--gt>=0;){const St=gt;let ct=gt-1;ct<0&&(ct=P.length-1);for(let Ht=0,yt=u+g*2;Ht<yt;Ht++){const Pt=$*Ht,U=$*(Ht+1),S=Mt+St+Pt,Q=Mt+ct+Pt,at=Mt+ct+U,_t=Mt+St+U;Xt(S,Q,at,_t)}}}function Et(P,Mt,gt){c.push(P),c.push(Mt),c.push(gt)}function Rt(P,Mt,gt){Ot(P),Ot(Mt),Ot(gt);const St=r.length/3,ct=b.generateTopUV(n,r,St-3,St-2,St-1);te(ct[0]),te(ct[1]),te(ct[2])}function Xt(P,Mt,gt,St){Ot(P),Ot(Mt),Ot(St),Ot(Mt),Ot(gt),Ot(St);const ct=r.length/3,Ht=b.generateSideWallUV(n,r,ct-6,ct-3,ct-2,ct-1);te(Ht[0]),te(Ht[1]),te(Ht[3]),te(Ht[1]),te(Ht[2]),te(Ht[3])}function Ot(P){r.push(c[P*3+0]),r.push(c[P*3+1]),r.push(c[P*3+2])}function te(P){s.push(P.x),s.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ug(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new ks[r.type]().fromJSON(r)),new gi(n,t.options)}}const Dg={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new xt(s,o),new xt(a,c),new xt(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[r*3],p=t[r*3+1],v=t[r*3+2],M=t[s*3],g=t[s*3+1],d=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-f),new xt(h,1-v),new xt(M,1-d)]:[new xt(a,1-c),new xt(u,1-f),new xt(p,1-v),new xt(g,1-d)]}};function Ug(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ja extends Ka{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ja(t.radius,t.detail)}}class zr extends ge{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new O,h=new O,p=[],v=[],M=[],g=[];for(let d=0;d<=n;d++){const b=[],x=d/n;let y=0;d===0&&o===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let F=0;F<=e;F++){const L=F/e;f.x=-t*Math.cos(r+L*s)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(r+L*s)*Math.sin(o+x*a),v.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),g.push(L+y,1-x),b.push(l++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){const x=u[d][b+1],y=u[d][b],F=u[d+1][b],L=u[d+1][b+1];(d!==0||o>0)&&p.push(x,y,L),(d!==n-1||c<Math.PI)&&p.push(y,F,L)}this.setIndex(p),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(M,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $s extends ge{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new O,f=new O,h=new O;for(let p=0;p<=n;p++)for(let v=0;v<=r;v++){const M=v/r*s,g=p/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(v/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=r;v++){const M=(r+1)*p+v-1,g=(r+1)*(p-1)+v-1,d=(r+1)*(p-1)+v,b=(r+1)*p+v;o.push(M,g,b),o.push(g,d,b)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class lr extends ge{constructor(t=new qa(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,c=new O,l=new xt;let u=new O;const f=[],h=[],p=[],v=[];M(),this.setIndex(v),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(p,2));function M(){for(let x=0;x<e;x++)g(x);g(s===!1?e:0),b(),d()}function g(x){u=t.getPointAt(x/e,u);const y=o.normals[x],F=o.binormals[x];for(let L=0;L<=r;L++){const R=L/r*Math.PI*2,C=Math.sin(R),E=-Math.cos(R);c.x=E*y.x+C*F.x,c.y=E*y.y+C*F.y,c.z=E*y.z+C*F.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let x=1;x<=e;x++)for(let y=1;y<=r;y++){const F=(r+1)*(x-1)+(y-1),L=(r+1)*x+(y-1),R=(r+1)*x+y,C=(r+1)*(x-1)+y;v.push(F,L,C),v.push(L,R,C)}}function b(){for(let x=0;x<=e;x++)for(let y=0;y<=r;y++)l.x=x/e,l.y=y/r,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new lr(new ks[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class pu extends ei{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $t(16777215),this.specular=new $t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class cl extends ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const ll={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ng{constructor(t,e,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const p=l[f],v=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null}}}const Og=new Ng;class $a{constructor(t){this.manager=t!==void 0?t:Og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}$a.DEFAULT_MATERIAL_NAME="__DEFAULT";class Fg extends $a{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=ll.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=Dr("img");function c(){u(),ll.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(f){u(),r&&r(f),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Bg extends $a{constructor(t){super(t)}load(t,e,n,r){const s=new Fe,o=new Fg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class Qa extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zg extends Qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oo=new pe,ul=new O,hl=new O;class mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(ul),hl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hl),e.updateMatrixWorld(),Oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const fl=new pe,vr=new O,Fo=new O;class kg extends mu{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(vr),Fo.copy(n.position),Fo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fo),n.updateMatrixWorld(),r.makeTranslation(-vr.x,-vr.y,-vr.z),fl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl)}}class Hg extends Qa{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new kg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Vg extends mu{constructor(){super(new $l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gg extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Vg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=dl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function dl(){return(typeof performance>"u"?Date:performance).now()}const pl=new pe;class Xg{constructor(t,e,n=0,r=1/0){this.ray=new Zs(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pl),this}intersectObject(t,e=!0,n=[]){return ba(t,this,n,e),n.sort(ml),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)ba(t[r],this,n,e);return n.sort(ml),n}}function ml(i,t){return i.distance-t.distance}function ba(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)ba(s[o],t,e,!0)}}class gl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ca}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ca);const _l={type:"change"},Bo={type:"start"},vl={type:"end"},Es=new Zs,xl=new Yn,Yg=Math.cos(70*Ge.DEG2RAD);class qg extends bi{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ai.ROTATE,MIDDLE:Ai.DOLLY,RIGHT:Ai.PAN},this.touches={ONE:wi.ROTATE,TWO:wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(m){m.addEventListener("keydown",Ct),this._domElementKeyEvents=m},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Ct),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(_l),n.update(),s=r.NONE},this.update=function(){const m=new O,N=new yi().setFromUnitVectors(t.up,new O(0,1,0)),z=N.clone().invert(),X=new O,nt=new yi,At=new O,Dt=2*Math.PI;return function(oe=null){const ee=n.object.position;m.copy(ee).sub(n.target),m.applyQuaternion(N),a.setFromVector3(m),n.autoRotate&&s===r.NONE&&B(_(oe)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let ce=n.minAzimuthAngle,I=n.maxAzimuthAngle;isFinite(ce)&&isFinite(I)&&(ce<-Math.PI?ce+=Dt:ce>Math.PI&&(ce-=Dt),I<-Math.PI?I+=Dt:I>Math.PI&&(I-=Dt),ce<=I?a.theta=Math.max(ce,Math.min(I,a.theta)):a.theta=a.theta>(ce+I)/2?Math.max(ce,a.theta):Math.min(I,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor);let et=!1;if(n.zoomToCursor&&L||n.object.isOrthographicCamera)a.radius=pt(a.radius);else{const mt=a.radius;a.radius=pt(a.radius*l),et=mt!=a.radius}if(m.setFromSpherical(a),m.applyQuaternion(z),ee.copy(n.target).add(m),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0)),n.zoomToCursor&&L){let mt=null;if(n.object.isPerspectiveCamera){const Tt=m.length();mt=pt(Tt*l);const bt=Tt-mt;n.object.position.addScaledVector(y,bt),n.object.updateMatrixWorld(),et=!!bt}else if(n.object.isOrthographicCamera){const Tt=new O(F.x,F.y,0);Tt.unproject(n.object);const bt=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),et=bt!==n.object.zoom;const Ut=new O(F.x,F.y,0);Ut.unproject(n.object),n.object.position.sub(Ut).add(Tt),n.object.updateMatrixWorld(),mt=m.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;mt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(mt).add(n.object.position):(Es.origin.copy(n.object.position),Es.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Es.direction))<Yg?t.lookAt(n.target):(xl.setFromNormalAndCoplanarPoint(n.object.up,n.target),Es.intersectPlane(xl,n.target))))}else if(n.object.isOrthographicCamera){const mt=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),mt!==n.object.zoom&&(n.object.updateProjectionMatrix(),et=!0)}return l=1,L=!1,et||X.distanceToSquared(n.object.position)>o||8*(1-nt.dot(n.object.quaternion))>o||At.distanceToSquared(n.target)>o?(n.dispatchEvent(_l),X.copy(n.object.position),nt.copy(n.object.quaternion),At.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",tt),n.domElement.removeEventListener("pointerdown",Pt),n.domElement.removeEventListener("pointercancel",S),n.domElement.removeEventListener("wheel",_t),n.domElement.removeEventListener("pointermove",U),n.domElement.removeEventListener("pointerup",S),n.domElement.getRootNode().removeEventListener("keydown",zt,{capture:!0}),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Ct),n._domElementKeyEvents=null)};const n=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const o=1e-6,a=new gl,c=new gl;let l=1;const u=new O,f=new xt,h=new xt,p=new xt,v=new xt,M=new xt,g=new xt,d=new xt,b=new xt,x=new xt,y=new O,F=new xt;let L=!1;const R=[],C={};let E=!1;function _(m){return m!==null?2*Math.PI/60*n.autoRotateSpeed*m:2*Math.PI/60/60*n.autoRotateSpeed}function A(m){const N=Math.abs(m*.01);return Math.pow(.95,n.zoomSpeed*N)}function B(m){c.theta-=m}function k(m){c.phi-=m}const W=function(){const m=new O;return function(z,X){m.setFromMatrixColumn(X,0),m.multiplyScalar(-z),u.add(m)}}(),q=function(){const m=new O;return function(z,X){n.screenSpacePanning===!0?m.setFromMatrixColumn(X,1):(m.setFromMatrixColumn(X,0),m.crossVectors(n.object.up,m)),m.multiplyScalar(z),u.add(m)}}(),$=function(){const m=new O;return function(z,X){const nt=n.domElement;if(n.object.isPerspectiveCamera){const At=n.object.position;m.copy(At).sub(n.target);let Dt=m.length();Dt*=Math.tan(n.object.fov/2*Math.PI/180),W(2*z*Dt/nt.clientHeight,n.object.matrix),q(2*X*Dt/nt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(W(z*(n.object.right-n.object.left)/n.object.zoom/nt.clientWidth,n.object.matrix),q(X*(n.object.top-n.object.bottom)/n.object.zoom/nt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function lt(m){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=m:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function K(m){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=m:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function ft(m,N){if(!n.zoomToCursor)return;L=!0;const z=n.domElement.getBoundingClientRect(),X=m-z.left,nt=N-z.top,At=z.width,Dt=z.height;F.x=X/At*2-1,F.y=-(nt/Dt)*2+1,y.set(F.x,F.y,1).unproject(n.object).sub(n.object.position).normalize()}function pt(m){return Math.max(n.minDistance,Math.min(n.maxDistance,m))}function vt(m){f.set(m.clientX,m.clientY)}function Lt(m){ft(m.clientX,m.clientX),d.set(m.clientX,m.clientY)}function Zt(m){v.set(m.clientX,m.clientY)}function ot(m){h.set(m.clientX,m.clientY),p.subVectors(h,f).multiplyScalar(n.rotateSpeed);const N=n.domElement;B(2*Math.PI*p.x/N.clientHeight),k(2*Math.PI*p.y/N.clientHeight),f.copy(h),n.update()}function ut(m){b.set(m.clientX,m.clientY),x.subVectors(b,d),x.y>0?lt(A(x.y)):x.y<0&&K(A(x.y)),d.copy(b),n.update()}function It(m){M.set(m.clientX,m.clientY),g.subVectors(M,v).multiplyScalar(n.panSpeed),$(g.x,g.y),v.copy(M),n.update()}function Et(m){ft(m.clientX,m.clientY),m.deltaY<0?K(A(m.deltaY)):m.deltaY>0&&lt(A(m.deltaY)),n.update()}function Rt(m){let N=!1;switch(m.code){case n.keys.UP:m.ctrlKey||m.metaKey||m.shiftKey?k(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):$(0,n.keyPanSpeed),N=!0;break;case n.keys.BOTTOM:m.ctrlKey||m.metaKey||m.shiftKey?k(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):$(0,-n.keyPanSpeed),N=!0;break;case n.keys.LEFT:m.ctrlKey||m.metaKey||m.shiftKey?B(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):$(n.keyPanSpeed,0),N=!0;break;case n.keys.RIGHT:m.ctrlKey||m.metaKey||m.shiftKey?B(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):$(-n.keyPanSpeed,0),N=!0;break}N&&(m.preventDefault(),n.update())}function Xt(m){if(R.length===1)f.set(m.pageX,m.pageY);else{const N=H(m),z=.5*(m.pageX+N.x),X=.5*(m.pageY+N.y);f.set(z,X)}}function Ot(m){if(R.length===1)v.set(m.pageX,m.pageY);else{const N=H(m),z=.5*(m.pageX+N.x),X=.5*(m.pageY+N.y);v.set(z,X)}}function te(m){const N=H(m),z=m.pageX-N.x,X=m.pageY-N.y,nt=Math.sqrt(z*z+X*X);d.set(0,nt)}function P(m){n.enableZoom&&te(m),n.enablePan&&Ot(m)}function Mt(m){n.enableZoom&&te(m),n.enableRotate&&Xt(m)}function gt(m){if(R.length==1)h.set(m.pageX,m.pageY);else{const z=H(m),X=.5*(m.pageX+z.x),nt=.5*(m.pageY+z.y);h.set(X,nt)}p.subVectors(h,f).multiplyScalar(n.rotateSpeed);const N=n.domElement;B(2*Math.PI*p.x/N.clientHeight),k(2*Math.PI*p.y/N.clientHeight),f.copy(h)}function St(m){if(R.length===1)M.set(m.pageX,m.pageY);else{const N=H(m),z=.5*(m.pageX+N.x),X=.5*(m.pageY+N.y);M.set(z,X)}g.subVectors(M,v).multiplyScalar(n.panSpeed),$(g.x,g.y),v.copy(M)}function ct(m){const N=H(m),z=m.pageX-N.x,X=m.pageY-N.y,nt=Math.sqrt(z*z+X*X);b.set(0,nt),x.set(0,Math.pow(b.y/d.y,n.zoomSpeed)),lt(x.y),d.copy(b);const At=(m.pageX+N.x)*.5,Dt=(m.pageY+N.y)*.5;ft(At,Dt)}function Ht(m){n.enableZoom&&ct(m),n.enablePan&&St(m)}function yt(m){n.enableZoom&&ct(m),n.enableRotate&&gt(m)}function Pt(m){n.enabled!==!1&&(R.length===0&&(n.domElement.setPointerCapture(m.pointerId),n.domElement.addEventListener("pointermove",U),n.domElement.addEventListener("pointerup",S)),!V(m)&&(w(m),m.pointerType==="touch"?Y(m):Q(m)))}function U(m){n.enabled!==!1&&(m.pointerType==="touch"?j(m):at(m))}function S(m){switch(D(m),R.length){case 0:n.domElement.releasePointerCapture(m.pointerId),n.domElement.removeEventListener("pointermove",U),n.domElement.removeEventListener("pointerup",S),n.dispatchEvent(vl),s=r.NONE;break;case 1:const N=R[0],z=C[N];Y({pointerId:N,pageX:z.x,pageY:z.y});break}}function Q(m){let N;switch(m.button){case 0:N=n.mouseButtons.LEFT;break;case 1:N=n.mouseButtons.MIDDLE;break;case 2:N=n.mouseButtons.RIGHT;break;default:N=-1}switch(N){case Ai.DOLLY:if(n.enableZoom===!1)return;Lt(m),s=r.DOLLY;break;case Ai.ROTATE:if(m.ctrlKey||m.metaKey||m.shiftKey){if(n.enablePan===!1)return;Zt(m),s=r.PAN}else{if(n.enableRotate===!1)return;vt(m),s=r.ROTATE}break;case Ai.PAN:if(m.ctrlKey||m.metaKey||m.shiftKey){if(n.enableRotate===!1)return;vt(m),s=r.ROTATE}else{if(n.enablePan===!1)return;Zt(m),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(Bo)}function at(m){switch(s){case r.ROTATE:if(n.enableRotate===!1)return;ot(m);break;case r.DOLLY:if(n.enableZoom===!1)return;ut(m);break;case r.PAN:if(n.enablePan===!1)return;It(m);break}}function _t(m){n.enabled===!1||n.enableZoom===!1||s!==r.NONE||(m.preventDefault(),n.dispatchEvent(Bo),Et(dt(m)),n.dispatchEvent(vl))}function dt(m){const N=m.deltaMode,z={clientX:m.clientX,clientY:m.clientY,deltaY:m.deltaY};switch(N){case 1:z.deltaY*=16;break;case 2:z.deltaY*=100;break}return m.ctrlKey&&!E&&(z.deltaY*=10),z}function zt(m){m.key==="Control"&&(E=!0,n.domElement.getRootNode().addEventListener("keyup",ht,{passive:!0,capture:!0}))}function ht(m){m.key==="Control"&&(E=!1,n.domElement.getRootNode().removeEventListener("keyup",ht,{passive:!0,capture:!0}))}function Ct(m){n.enabled===!1||n.enablePan===!1||Rt(m)}function Y(m){switch(G(m),R.length){case 1:switch(n.touches.ONE){case wi.ROTATE:if(n.enableRotate===!1)return;Xt(m),s=r.TOUCH_ROTATE;break;case wi.PAN:if(n.enablePan===!1)return;Ot(m),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(n.touches.TWO){case wi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;P(m),s=r.TOUCH_DOLLY_PAN;break;case wi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Mt(m),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(Bo)}function j(m){switch(G(m),s){case r.TOUCH_ROTATE:if(n.enableRotate===!1)return;gt(m),n.update();break;case r.TOUCH_PAN:if(n.enablePan===!1)return;St(m),n.update();break;case r.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ht(m),n.update();break;case r.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;yt(m),n.update();break;default:s=r.NONE}}function tt(m){n.enabled!==!1&&m.preventDefault()}function w(m){R.push(m.pointerId)}function D(m){delete C[m.pointerId];for(let N=0;N<R.length;N++)if(R[N]==m.pointerId){R.splice(N,1);return}}function V(m){for(let N=0;N<R.length;N++)if(R[N]==m.pointerId)return!0;return!1}function G(m){let N=C[m.pointerId];N===void 0&&(N=new xt,C[m.pointerId]=N),N.set(m.pageX,m.pageY)}function H(m){const N=m.pointerId===R[0]?R[1]:R[0];return C[N]}n.domElement.addEventListener("contextmenu",tt),n.domElement.addEventListener("pointerdown",Pt),n.domElement.addEventListener("pointercancel",S),n.domElement.addEventListener("wheel",_t,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",zt,{passive:!0,capture:!0}),this.update()}}const xr=new O;function nn(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;xr.copy(t),xr[n]=0,xr.normalize();const l=.5*o/(o+a),u=1-xr.angleTo(i)/c;return Math.sign(xr[e])===1?u*l:a/(o+a)+l+l*(1-u)}class jg extends ni{constructor(t=1,e=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,c=new O,l=new O(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,v=new O,M=.5/r;for(let g=0,d=0;g<u.length;g+=3,d+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*M,c.y-=Math.sign(c.y)*M,c.z-=Math.sign(c.z)*M,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*s,u[g+1]=l.y*Math.sign(a.y)+c.y*s,u[g+2]=l.z*Math.sign(a.z)+c.z*s,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),h[d+0]=nn(v,c,"z","y",s,n),h[d+1]=1-nn(v,c,"y","z",s,e);break;case 1:v.set(-1,0,0),h[d+0]=1-nn(v,c,"z","y",s,n),h[d+1]=1-nn(v,c,"y","z",s,e);break;case 2:v.set(0,1,0),h[d+0]=1-nn(v,c,"x","z",s,t),h[d+1]=nn(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),h[d+0]=1-nn(v,c,"x","z",s,t),h[d+1]=1-nn(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),h[d+0]=1-nn(v,c,"x","y",s,t),h[d+1]=1-nn(v,c,"y","x",s,e);break;case 5:v.set(0,0,-1),h[d+0]=nn(v,c,"x","y",s,t),h[d+1]=1-nn(v,c,"y","x",s,e);break}}}function gu(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ge;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(e){let u=0;const f=[];for(let h=0;h<i.length;++h){const p=i[h].index;for(let v=0;v<p.count;++v)f.push(p.getX(v)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(const u in s){const f=Ml(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let M=0;M<o[u].length;++M)p.push(o[u][M][h]);const v=Ml(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}function Ml(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Be(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let h=0,p=u.count;h<p;h++)for(let v=0;v<e;v++){const M=u.getComponent(h,v);a.setComponent(h+f,v,M)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function tc(i){var e;const t="./assets/"+i+".jpg";return((e=globalThis.nanaImages)==null?void 0:e[t])??t}function Zg(i,t){const e=Math.PI,n=O,r=2299442,s=5256031,o=7889074,a=13019135,c=16767722,l=16775145,u=16732566,f=12790637,h=16751035,p=6941150,v=16760148,M="#ff5499",g="#fff1cf",d="#73fff6",b="#ffbcd9",x=new jn;i.add(x);const y=new pu({vertexColors:!0,shininess:32,specular:2365226}),F=new Si({vertexColors:!0}),L=new Map,R=[];function C(I,et=0,mt=0,Tt=0,bt=0){const Ut=new jn;return Ut.position.set(et,mt,Tt),Ut.rotation.y=bt,I.add(Ut),Ut}function E(I,et,mt,Tt,bt,Ut){const kt=new Ae(et,typeof mt=="string"?F:y);return kt.position.set(Tt,bt,Ut),I.add(kt),L.set(kt,mt),kt}function _(I,et,mt,Tt,bt,Ut,kt,Bt,Wt=.03){return E(I,Wt>0?new jg(Ut,kt,Bt,Wt>.12?3:1,Wt):new ni(Ut,kt,Bt),et,mt,Tt,bt)}function A(I,et,mt,Tt,bt,Ut,kt=Ut,Bt=Ut,Wt=16){const _e=E(I,new zr(1,Wt,Math.max(6,Wt/2)),et,mt,Tt,bt);return _e.scale.set(Ut*.5,kt*.5,Bt*.5),_e}function B(I,et,mt,Tt,bt,Ut,kt,Bt=Ut,Wt=24){return E(I,new cr(Ut,Bt,kt,Wt),et,mt,Tt,bt)}function k(I,et,mt,Tt,bt,Ut,kt=.025){const Bt=B(I,et,mt,Tt,bt,Ut,kt);return Bt.rotation.x=e/2,Bt}function W(I,et,mt,Tt,bt,Ut,kt=.015,Bt=!1){const Wt=E(I,new $s(Ut,kt,7,36),et,mt,Tt,bt);return Bt&&(Wt.rotation.x=e/2),Wt}function q(I,et,mt,...Tt){const bt=new Ar(Tt.map(Ut=>new n(...Ut)));return E(I,new lr(bt,Math.max(6,Tt.length*4),mt,7,!1),et,0,0,0)}function $(I,et,mt,Tt,bt,Ut,kt="star"){const Bt=new tr;if(kt==="heart")Bt.moveTo(0,.22),Bt.bezierCurveTo(-.48,.83,-.91,.17,0,-.48),Bt.bezierCurveTo(.91,.17,.48,.83,0,.22);else{for(let _e=0;_e<10;_e++){const ze=e*_e/5,Xe=_e%2?.27:.54;Bt[_e?"lineTo":"moveTo"](Xe*Math.sin(ze),Xe*Math.cos(ze))}Bt.closePath()}const Wt=E(I,new gi(Bt,{depth:.13,bevelSegments:3,bevelSize:.045,bevelThickness:.042,curveSegments:8}),et,mt,Tt,bt);return Wt.scale.setScalar(Ut),Wt}function lt(I,et,mt){const Tt=document.createElement("canvas");Tt.width=I,Tt.height=et,mt(Tt.getContext("2d"),I,et);const bt=new ou(Tt);return bt.colorSpace=Je,bt.anisotropy=4,bt}function K(I,et,mt,Tt,bt,Ut,kt,Bt=!1){const Wt=new Ae(new or(Ut,kt),new Si({map:et,transparent:Bt,depthWrite:!Bt}));return Wt.position.set(mt,Tt,bt),I.add(Wt),Wt}const ft=new Bg,pt=new Map;function vt(I){if(!pt.has(I)){const et=ft.load(tc(I));et.colorSpace=Je,et.anisotropy=4,pt.set(I,et)}return pt.get(I)}function Lt(I,et,mt,Tt,bt,Ut,kt,Bt="#fff0d9",Wt=null,_e=!1){const ze=lt(768,192,(Xe,ii,Yr)=>{Wt&&(Xe.fillStyle=Wt,Xe.fillRect(0,0,ii,Yr)),Xe.textBaseline="middle",Xe.textAlign="center",Xe.fillStyle=Bt,Xe.font=(_e?"italic ":"")+"1000 152px Arial Black, sans-serif",Xe.fillText(et,ii/2,Yr*.55,ii*.94)});return K(I,ze,mt,Tt,bt,Ut,kt,!0)}const Zt=lt(128,128,I=>{const et=I.createRadialGradient(64,64,0,64,64,64);et.addColorStop(0,"#21082dee"),et.addColorStop(.55,"#260e3885"),et.addColorStop(1,"#32124800"),I.fillStyle=et,I.fillRect(0,0,128,128)});function ot(I,et,mt,Tt,bt,Ut,kt=.78){const Bt=K(I,Zt,et,mt+.004,Tt,bt,Ut,!0);return Bt.rotation.x=-e/2,Bt.material.opacity=kt,Bt.raycast=()=>{},Bt}const ut=lt(128,128,I=>{const et=I.createRadialGradient(64,64,0,64,64,64);et.addColorStop(0,"#fff9"),et.addColorStop(.32,"#fff3"),et.addColorStop(1,"#fff0"),I.fillStyle=et,I.fillRect(0,0,128,128)});function It(I,et,mt,Tt,bt,Ut){const kt=new su(new Wa({map:ut,color:et,blending:vi,depthWrite:!1,transparent:!0}));return kt.position.set(mt,Tt,bt),kt.scale.setScalar(Ut),I.add(kt),kt.raycast=()=>{},kt}function Et(I,et,mt,Tt,bt,Ut){const kt=new Hg(I,bt,Ut,1.6);return kt.position.set(et,mt,Tt),i.add(kt),kt}i.add(new zg(16773631,15246568,1.65));const Rt=new Gg(16772054,2.02);Rt.position.set(4,10,6),i.add(Rt),t.shadowMap.enabled=!0,t.shadowMap.type=Rl,Rt.castShadow=!0,Rt.shadow.mapSize.set(2048,2048),Object.assign(Rt.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.3,far:24}),Rt.shadow.normalBias=.013,Rt.shadow.bias=-22e-5,Rt.shadow.camera.updateProjectionMatrix();const Xt=Et(16720249,-2.9,2.7,1,5.7,4.4);Et(16727175,.1,3.3,-2,5,4),Et(3596287,2.6,2,-1.65,4.5,4),Et(16758857,-1.95,2.1,-1.85,2.6,3.3);const Ot=C(x);_(Ot,r,0,-.36,0,8.52,.54,6.72,.25),_(Ot,M,0,-.245,0,8.54,.09,6.74,.045),_(Ot,s,0,-.14,0,8.56,.16,6.76,.08),_(Ot,h,0,-.081,0,8.44,.14,6.64,.07),_(Ot,r,0,-.043,0,8.07,.08,6.23,.04);const te=lt(1024,800,(I,et,mt)=>{for(let bt=0;bt<8;bt++)for(let Ut=0;Ut<10;Ut++)I.fillStyle=(Ut+bt)%2?"#583859":"#f0b6cb",I.fillRect(Ut*et/10,bt*mt/8,et/10+.6,mt/8+.6);const Tt=I.createLinearGradient(0,0,0,mt);Tt.addColorStop(0,"#230b3cb0"),Tt.addColorStop(.42,"#40073028"),Tt.addColorStop(1,"#ffccd300"),I.fillStyle=Tt,I.fillRect(0,0,et,mt)}),P=new Ae(new or(8,6.2),new cl({map:te}));P.rotation.x=-e/2,P.receiveShadow=!0,Ot.add(P);for(const I of[!1,!0]){const et=I?C(Ot,-4.06,0,0,e/2):C(Ot,0,0,-3.16),mt=I?6.6:8.43;_(et,s,0,2.06,-.02,mt,4.3,.32,.15),_(et,I?10312327:11297934,0,2.09,.1,mt-.28,4.02,.14,.07);for(let bt=0;bt<Math.floor(mt/.26);bt++)_(et,9128310,-mt/2+.23+bt*.26,.59,.175,.232,1.12,.055,.023);for(const bt of[.12,1.15,3.99])_(et,s,0,bt,.19,mt-.23,.125,.14,.055);_(et,I?d:b,0,3.93,.232,mt-.39,.043,.058,.021),_(et,h,0,4.18,0,mt,.12,.34,.055);const Tt=(I?-1:1)*(mt/2-.12);_(et,f,Tt,2.03,.105,.22,4.12,.25,.105),_(et,b,Tt,2.06,.231,.05,3.78,.035,.017)}for(const I of[-3.83,3.83])for(const et of[-2.86,2.86])B(Ot,r,I,-.65,et,.22,.14,.17);_(Ot,r,0,-.33,3.37,2.1,.38,.095,.045),Lt(Ot,"N A N A   ✦   0 8 0 5",0,-.326,3.422,1.8,.21);for(const I of[-.93,.93])k(Ot,v,I,-.33,3.427,.036);const Mt=C(x,-2.36,0,-2.96);_(Mt,s,0,2.56,.045,2.57,2.21,.16,.08),_(Mt,h,0,2.56,.13,2.48,2.11,.11,.055),K(Mt,vt("window-night"),0,2.55,.19,2.31,1.94);for(const I of[-.4,.4])_(Mt,s,I,2.55,.212,.048,2,.053);_(Mt,s,0,2.31,.218,2.34,.055,.066);for(let I=0;I<4;I++)_(Mt,o,0,3.52-I*.093,.235,2.36,.065,.1).rotation.x=-.32;_(Mt,c,0,1.5,.26,2.65,.12,.44,.05),k(Mt,g,.75,2.85,.21,.23),It(Mt,v,.75,2.83,.26,1.15);for(const I of[-1,1])for(let et=0;et<3;et++){const mt=I*(1.16-et*.114);q(Mt,[f,u,h][et],.09,[mt,3.69,.32],[mt,3.1,.33],[mt+I*.17,2.12,.31],[mt+I*.08,1.42,.36]),A(Mt,v,mt+I*.17,2.12,.31,.215,.116,.226)}function gt(I,et,mt,Tt,bt){const Ut=C(I,et,mt,Tt);Ut.scale.setScalar(bt),B(Ut,c,0,.136,0,.169,.27,.124),W(Ut,u,0,.26,0,.168,.022,!0),B(Ut,r,0,.271,0,.145,.012);for(let kt=0;kt<9;kt++){const Bt=C(Ut,0,.25,0,kt*2.4);A(Bt,[1603443,2668447,9038774][kt%3],.11,.16+kt%3*.071,0,.144,.45,.075).rotation.z=-.91+kt*.095}}gt(Mt,.76,1.56,.31,.73);function St(I,et,mt,Tt,bt,Ut,kt=0){const Bt=C(I,et,mt,Tt);Bt.scale.setScalar(bt),A(Bt,Ut,0,.32,-.035,.78,.65,.67),A(Bt,Ut,0,.78,0,1,.82,.8,24);for(const Wt of[-1,1]){if(kt===1)A(Bt,Ut,Wt*.21,1.25,0,.26,.72,.24).rotation.z=-Wt*.16,A(Bt,h,Wt*.21,1.3,.082,.13,.46,.085).rotation.z=-Wt*.16;else if(kt===2)A(Bt,Ut,Wt*.35,1.062,0,.36),A(Bt,h,Wt*.35,1.062,.105,.19);else{const _e=C(Bt,Wt*.305,1.082,0);_e.rotation.z=-Wt*.32,B(_e,Ut,0,0,0,.035,.389,.232,12),B(_e,h,0,0,.085,.008,.25,.16,10)}A(Bt,r,Wt*.19,.78,.373,.085,.115,.05),A(Bt,"#fff8ed",Wt*.181,.801,.4,.027),A(Bt,16745625,Wt*.302,.69,.302,.128,.071,.054),A(Bt,Ut,Wt*.351,.342,.142,.255,.35,.23).rotation.z=Wt*.34,A(Bt,Ut,Wt*.22,.12,.23,.32,.25,.33)}return A(Bt,f,0,.713,.402,.071,.045,.03),q(Bt,r,.012,[-.089,.671,.4],[-.05,.647,.398],[0,.679,.404],[.05,.647,.398],[.089,.671,.4]),W(Bt,u,0,.452,0,.317,.042,!0),A(Bt,v,0,.422,.336,.125),Bt}const ct=C(x,-2.54,0,-1.35);ot(ct,0,0,0,3.44,4),_(ct,f,0,.28,0,2.24,.47,2.93,.18),_(ct,h,0,.5,0,2.28,.18,2.99,.09);for(let I=-2;I<=2;I++)_(ct,u,I*.421,.875,-1.31,.46,1.27-Math.abs(I)*.099,.3,.15);_(ct,l,0,.677,.05,2.18,.35,2.75,.17);for(const I of[-1,1])_(ct,I<0?a:c,I*.49,.978,-.85,.99,.37,.68,.18).rotation.set(.46,.1*I,.07*I);_(ct,o,0,.842,.516,2.3,.275,1.956,.13);for(let I=-3;I<=3;I++)_(ct,12098029,I*.319,.916,.53,.37,.215,1.913,.107);_(ct,c,0,1.015,-.268,2.31,.2,.41,.1);for(const I of[.76,.864,1.31])_(ct,b,0,1.027,I,2.22,.019,.046,.009);const Ht=St(ct,-.29,1.032,.229,.745,l);Ht.rotation.y=.47,ot(ct,-.29,1.027,.24,1.02,.85),$(ct,v,.475,1.29,-.254,.557).rotation.z=-.24,q(ct,l,.085,[-.5,1.16,.1],[-.76,1.115,.29],[-.849,1.185,.51],[-.74,1.24,.58]);const yt=C(x,-3.868,0,0,e/2),Pt=C(yt);function U(I,et,mt,Tt,bt,Ut=.075,kt=0){const Bt=C(I,mt,Tt,Ut);Bt.rotation.z=kt,_(Bt,r,0,0,0,bt+.121,bt*1.333+.121,.085),_(Bt,l,0,0,.047,bt+.067,bt*1.333+.067,.025),K(Bt,vt("poster-"+et),0,0,.062,bt,bt*1.333)}U(Pt,"main",-2.213,2.97,.984,.079,.034),U(Pt,2,-1.119,3.067,.721,.08,-.053),U(Pt,3,2.223,2.577,.759,.08,-.048),_(yt,r,.474,3.031,.115,2.409,.876,.187,.092),_(yt,M,.474,3.031,.203,2.32,.796,.055),_(yt,s,.474,3.031,.227,2.246,.729,.055),Lt(yt,"NANA",.289,3.035,.261,1.737,.698,"#ffecf3",null,!0),$(yt,M,1.282,3.04,.264,.41,"heart"),_(yt,h,.08,2.155,.251,3.003,.107,.477),_(yt,g,.08,2.1,.45,2.93,.035,.042);function S(I,et,mt,Tt,bt,Ut=.45){for(let kt=0;kt<bt;kt++){const Bt=Ut*(.78+.21*Math.sin(5*kt+1)),Wt=.114;_(I,[p,f,a,l,u,v][kt%6],et+kt*Wt,mt+Bt/2,Tt,Wt-.004,Bt,.28,.009);for(const _e of[.21,.76])_(I,kt%2?g:s,et+kt*Wt,mt+Bt*_e,Tt+.142,Wt*.85,.022,.01,0)}}S(yt,-1.291,2.21,.283,6,.56),gt(yt,1.238,2.209,.277,.8),St(yt,.58,2.213,.247,.315,p,2),St(yt,.088,2.213,.247,.32,h,1);const Q=[];for(let I=0;I<2;I++){const et=[];for(let mt=0;mt<=10;mt++){const Tt=-3.77+I*3.83+mt*.383,bt=3.945-.437*Math.sin(mt*e/10);if(et.push([Tt,bt,-2.37]),mt===10)continue;B(Ot,r,Tt,bt-.045,-2.37,.024,.09);const Ut=[g,b,d][mt%3];A(Ot,Ut,Tt,bt-.117,-2.37,.108,.134,.108),Q.push(It(Ot,Ut,Tt,bt-.117,-2.354,.395))}q(Ot,r,.012,...et)}const at=C(x,-2.981,0,1.637,1.09);ot(at,0,0,0,2.95,1.87);for(const I of[-1,1])for(const et of[-1,1])B(at,s,I*.897,.13,et*.337,.076,.26,.055);_(at,f,0,.463,0,2.29,.615,.988,.083),_(at,r,0,.457,.46,2.12,.446,.087,.04),_(at,c,0,.786,0,2.363,.104,1.036,.04),S(at,-.93,.25,.391,6,.436);for(let I=0;I<3;I++)_(at,I===2?s:r,.124,.312+I*.134,.39,.67,.117,.356,.019),_(at,[l,h,p][I],.111,.312+I*.134,.571,.467,.06,.011,0);_(at,h,.764,.46,.463,.477,.389,.162,.036),k(at,v,.764,.46,.567,.059);for(const I of[-1,1]){_(at,r,I*.652,.886,0,.305,.13,.549,.05);const et=C(at,I*.684,2.082,-.012);et.rotation.z=-I*.47,B(et,u,0,0,0,.052,.503,.297,12),B(et,c,0,-.02,.09,.018,.32,.213,12)}_(at,f,0,1.476,-.055,1.983,1.222,.873,.19),_(at,h,0,1.476,.198,1.976,1.217,.654,.173),_(at,r,-.178,1.472,.502,1.469,1.05,.202,.099),_(at,s,-.178,1.472,.58,1.358,.961,.129,.064);const _t=lt(512,352,(I,et,mt)=>{I.fillStyle="#180f37",I.fillRect(0,0,et,mt),["#ff72a5","#ffbb7c","#ffdf92","#62edd0","#75bbfd","#a67afc","#ef70cd"].forEach((bt,Ut)=>{I.fillStyle=bt,I.fillRect(Ut*74,0,74,280)}),I.fillStyle="#251232",I.fillRect(0,94,et,140),I.fillStyle="#fff6e5",I.textAlign="center",I.font="italic 900 76px Arial",I.fillText("PLAY ▶",260,190),I.font="bold 30px monospace",I.fillText("CH 01   /   NANA TV",256,326),I.fillStyle="#2b094333";for(let bt=0;bt<mt;bt+=5)I.fillRect(0,bt,et,2)}),dt=K(at,_t,-.178,1.47,.646,1.249,.854),zt=_(at,b,-.178,1.47,.65,1.221,.009,.004,0);R.push(zt);for(const I of[1.58,1.841])k(at,s,.726,I,.529,.113,.102),k(at,l,.726,I,.594,.083),_(at,f,.726,I,.609,.02,.119,.016).rotation.z=-.55;for(let I=0;I<6;I++)_(at,s,.726,1.059+I*.059,.526,.226,.026,.031,.012);for(let I=0;I<7;I++)_(at,s,.989,1.517,-.262+I*.071,.017,.324,.027,.008);for(const I of[-1,1])q(at,s,.023,[0,2.087,0],[I*.38,2.631,0]),A(at,g,I*.38,2.631,0,.111);A(at,s,0,2.081,0,.443,.257,.372);const ht=C(x,-.376,0,-2.391);ot(ht,0,0,.116,2.402,1.789),_(ht,f,0,.569,0,1.565,1.07,1.107,.129),_(ht,s,0,1.922,-.451,1.498,2.006,.166,.08),_(ht,o,0,1.942,-.358,1.296,1.833,.068);for(const I of[-1,1])for(const et of[-1,1])_(ht,u,I*.702,1.937,et*.441,.133,1.997,.139,.06),_(ht,et>0?b:d,I*.702,1.937,et*.441+.071,.045,1.852,.043);_(ht,h,0,2.93,0,1.625,.473,1.162,.136),_(ht,r,0,2.93,.57,1.426,.35,.085,.042),Lt(ht,"TOY BOX",0,2.94,.616,1.049,.312,"#ffb7d9");for(const I of[-1,1])$(ht,g,I*.605,2.929,.625,.134);_(ht,d,0,2.685,0,1.46,.052,.91),_(ht,h,0,1.001,.082,1.652,.186,1.376,.081),_(ht,l,0,1.688,.03,1.349,.07,.728),_(ht,M,0,1.688,.398,1.327,.045,.038);for(let I=0;I<2;I++)for(let et=0;et<3;et++){const mt=[v,a,p,c,u,l][I*3+et],Tt=[2,1,0,1,2,0][I*3+et],bt=St(ht,(et-1)*.433,I?1.724:1.094,I?.034:.166,Tt===1?.332:.393,mt,Tt);bt.rotation.y=(1-et)*.35}const Ct=C(ht,.11,2.56,.214);B(Ct,r,0,.093,0,.02,.197),B(Ct,v,0,0,0,.105,.122);for(let I=0;I<3;I++){const et=C(Ct,0,0,0,I*e*2/3);q(et,c,.025,[.056,-.025,0],[.178,-.143,0],[.126,-.256,0])}R.push(Ct),_(ht,r,-.19,.463,.567,.776,.464,.12,.06),_(ht,s,-.19,.48,.63,.677,.324,.04),Lt(ht,"PRIZE",-.19,.49,.658,.444,.142),_(ht,r,.456,.521,.556,.236,.34,.087),_(ht,g,.456,.543,.604,.033,.161,.016),B(ht,r,-.409,1.177,.589,.029,.202),A(ht,u,-.409,1.287,.589,.165);for(const I of[0,1])B(ht,I?d:M,.239+I*.211,1.124,.598,.084,.07);const Y=C(x,2.182,0,-2.198);ot(Y,0,0,0,4.22,2.17),_(Y,s,0,.944,0,3.21,.166,1.32,.08),_(Y,c,0,1.021,0,3.26,.103,1.36,.05),_(Y,d,0,.95,.661,3.03,.033,.024,.011);for(const I of[-1,1]){_(Y,f,I*1.294,.487,0,.469,.892,1.083,.065);for(let et=0;et<3;et++)_(Y,h,I*1.294,.209+et*.267,.548,.403,.223,.066),_(Y,l,I*1.294,.231+et*.267,.587,.179,.046,.046)}const j=C(Y,-.244,1.758,-.18);_(j,s,0,-.64,0,.736,.085,.353),_(j,r,0,-.45,0,.131,.423,.116),_(j,r,0,0,0,1.661,1.001,.133,.064),_(j,h,0,-.474,.071,1.536,.039,.025,.012);const tt=K(j,vt("screen-app"),0,.012,.071,1.554,.866),w=C(j,-1.098,.021,.073,.347);_(w,r,0,0,0,.506,.927,.094,.046),K(w,vt("screen-second"),0,0,.051,.443,.835),_(w,r,0,-.563,0,.083,.271,.078),_(Y,o,-.23,1.081,.353,1.937,.016,.526,.008),_(Y,s,-.283,1.116,.365,1.134,.075,.369,.037);for(let I=0;I<12;I++)for(let et=0;et<4;et++)_(Y,I===0||I===11?u:et===0?a:l,-.778+.09*I,1.166,.243+et*.082,.081,.041,.07,.009);A(Y,c,.521,1.151,.367,.193,.142,.284);const D=C(Y,1.106,1.679,-.051);_(D,h,0,0,0,.729,1.224,.921,.079),_(D,r,0,0,.429,.621,1.118,.103,.05),_(D,s,.347,0,0,.056,1.084,.761);for(const I of[-1,1]){const et=I===1?M:d;k(D,s,0,I*.256,.485,.236),W(D,et,0,I*.256,.511,.211,.025),W(D,b,0,I*.256,.51,.078,.014);const mt=C(D,0,I*.256,.5);R.push(mt);for(let Tt=0;Tt<7;Tt++){const bt=C(mt);bt.rotation.z=Tt*e*2/7,A(bt,I>0?u:p,0,.139,0,.065,.111,.024,10).rotation.z=.436}It(D,et,0,I*.256,.54,.69)}for(let I=0;I<6;I++)_(D,a,.377,.273-I*.096,0,.028,.03,.53);const V=C(Pt);V.rotation.y=-e/2,V.position.set(2.91,0,3.868),U(V,5,1.129,2.921,.626,.112,-.046),U(V,6,1.999,2.984,.677,.112,.038),U(V,7,2.912,2.984,.672,.113,-.032);const G=C(x,2.35,0,-.441,-2.635);ot(G,0,0,0,1.656,1.637),B(G,r,0,.391,0,.09,.57);for(let I=0;I<5;I++){const et=C(G,0,0,0,I*e*.4);_(et,s,0,.181,.256,.111,.112,.6),k(et,r,0,.096,.503,.096,.107).rotation.y=e/2}_(G,f,0,.671,0,.97,.237,.891,.118),_(G,h,0,.767,0,.931,.166,.855,.083),_(G,u,0,1.256,-.384,.942,1.246,.307,.151).rotation.x=-.119;for(const I of[-1,1])_(G,c,I*.415,1.235,-.383,.152,1.062,.339,.076).rotation.x=-.119,_(G,s,I*.508,.92,.066,.071,.443,.125),_(G,c,I*.508,1.12,.064,.136,.095,.501,.047),A(G,h,I*.309,1.829,-.426,.311,.34,.246);$(G,c,0,1.437,-.59,.424,"heart").rotation.y=e;const H=C(x,0,0,.86);B(H,s,0,.03,0,1.77,.051,1.77,80),W(H,h,0,.061,0,1.717,.051,!0);const it=new cl({map:vt("rug")}),m=new Ae(new ja(1.686,80),it);m.rotation.x=-e/2,m.position.y=.061,m.receiveShadow=!0,H.add(m);const N=C(x,2.577,0,1.762,-.493);ot(N,0,0,0,3.116,2.46),_(N,f,0,.274,0,2.062,.417,1.476,.206),_(N,h,0,.484,.027,2.255,.578,1.573,.286);for(let I=-2;I<=2;I++)A(N,I%2?16746412:h,.396*I,.814,-.488,.789,1.412-.184*Math.abs(I),.724,24);for(const I of[-1,1])A(N,h,.911*I,.662,.083,.518,.698,1.378,24);_(N,c,0,.672,.168,1.563,.281,1.215,.139),_(N,a,.316,1.023,-.072,.731,.636,.332,.16).rotation.set(-.18,-.3,.32),$(N,u,-.323,1.082,.132,.651,"heart").rotation.z=.21;const X=C(x,-.468,.065,1.454,.158);ot(X,0,0,0,1.987,1.69),B(X,f,0,.064,0,.431,.084,.481),B(X,u,0,.283,0,.147,.408,.202),B(X,h,0,.484,0,.795,.118,.785,48),B(X,l,0,.547,0,.754,.028,.752,48),W(X,b,0,.5,0,.794,.023,!0);const nt=C(X,-.146,.598,.183,.083);_(nt,u,0,0,0,.791,.074,.37,.036),_(nt,r,0,.04,0,.438,.019,.297,.009),_(nt,d,0,.052,0,.373,.007,.234,0);const At=C(nt,0,.045,-.163);At.rotation.x=-.31,_(At,h,0,.188,0,.786,.385,.057,.028),_(At,r,0,.192,.034,.545,.328,.018,.009),_(At,s,0,.192,.046,.498,.287,.008,0),$(At,M,0,.193,.061,.207,"heart");for(const I of[-1,1]){B(nt,s,.294*I,.048,-.077,.054,.051);for(let et=0;et<4;et++)B(nt,[o,u,p,v][et],.293*I+.042*Math.sin(et*e/2),.047,.074+.042*Math.cos(et*e/2),.019,.019)}B(X,12744806,.419,.775,-.135,.137,.43,.103);for(let I=0;I<7;I++)A(X,r,.419+.105*Math.sin(I),.633+.029*(I%2),-.135+.105*Math.cos(I),.052);B(X,c,.419,.995,-.135,.153,.044),B(X,f,.419,1.118,-.135,.026,.345).rotation.z=-.182;const Dt=C(x,3.551,0,-.511);gt(Dt,0,0,0,1.959),ot(Dt,0,0,0,1,1);const Qt=C(x,-1.692,.085,2.446,.303);for(let I=0;I<2;I++){const et=C(Qt,.114*I,.056*I,0,-.426*I);_(et,c,0,0,0,.518,.051,.692,.009),K(et,vt("poster-"+(I+2)),0,.027,0,.51,.685).rotation.x=-e/2}for(const I of[0,1]){const et=C(x,.757+I*.25,.056,2.711-I*.191,.29-I*.61);_(et,I?o:u,0,0,0,.291,.079,.323,.029),_(et,c,0,.042,-.027,.225,.013,.172,.006);for(let mt=-2;mt<=2;mt++)_(et,v,mt*.04,.04,.112,.022,.009,.039,0);$(et,I?u:s,0,.055,-.028,.124,"heart").rotation.x=-e/2}const oe=C(x,3.827,.278,-1.107);q(oe,s,.021,[0,2.808,0],[0,3.809,0],[0,3.809,-1.926]),B(oe,s,0,2.883,0,.074,.184),B(oe,v,0,2.644,0,.146,.353,.386,32),W(oe,g,0,2.468,0,.377,.026,!0),A(oe,g,0,2.473,0,.371),It(oe,v,0,2.355,0,1.236),x.updateMatrixWorld(!0);const ee=new Set([...x.children,j,Pt,...R]),ce=new Map;for(const[I,et]of L){let mt=I;for(;!ee.has(mt);)mt=mt.parent;const Tt=I.geometry.index?I.geometry.toNonIndexed():I.geometry,bt=new $t(et),Ut=Tt.getAttribute("position").count,kt=new Float32Array(Ut*3);for(let Bt=0;Bt<Ut;Bt++)bt.toArray(kt,Bt*3);if(Tt.setAttribute("color",new Be(kt,3)),Tt.deleteAttribute("uv"),I===mt){I.geometry=Tt;continue}Tt.applyMatrix4(new pe().copy(mt.matrixWorld).invert().multiply(I.matrixWorld)),ce.has(mt)||ce.set(mt,[[],[]]),ce.get(mt)[I.material===y?0:1].push(Tt),I.removeFromParent()}for(const[I,et]of ce)et.forEach((mt,Tt)=>{if(!mt.length)return;const bt=new Ae(gu(mt),Tt?F:y);bt.castShadow=bt.receiveShadow=!Tt,I.add(bt),mt.forEach(Ut=>Ut.dispose())});return L.clear(),ce.clear(),{room:x,crt:at,cabinet:ht,monitor:j,posterWall:Pt,update(I){Xt.intensity=5.6+.225*Math.sin(2.9*I),Q.forEach((et,mt)=>et.material.opacity=.72+.25*Math.sin(2*I+mt)),Ct.position.x=.327*Math.sin(I*.94),Ct.position.y=2.562+.022*Math.cos(I*1.88),zt.position.y=1.872-I*.354%.81,dt.material.color.setScalar(.97+.03*Math.sin(16*I)),tt.material.color.setScalar(.95+.05*Math.sin(I*2));for(let et=2;et<R.length;et++)R[et].rotation.z=I*(et-.5)}}}function Kg({group:i,mesh:t,beam:e,orb:n,halo:r,shineMap:s}){const o=Math.PI*2,a=O;let c=80513;const l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=new Si({vertexColors:!0,side:cn,fog:!1});function f(y,F,L,R,C){const E=[],_=[],A=[],B=[],k=[],W=[];function q(pt,vt,Lt,Zt,ot=1){const ut=new $t(Zt).multiplyScalar(ot);for(const It of[pt,vt,Lt])E.push(...It),_.push(ut.r,ut.g,ut.b)}const $=[11889818,11830188,9527959,9855388,12614819],lt=[5192047,6504569,7424388,5323384,8868753,6769552],K=pt=>pt[Math.floor(l()*pt.length)];for(let pt=0;pt<C;pt++){const vt=o*pt/C,Lt=F*Math.sin(vt),Zt=L*Math.cos(vt),ot=.975+l()*.075,ut=.555+.32*l();A.push([Lt*ot,0,Zt*ot]),B.push([Lt*(ot+.028),-R*(.063+.066*l()),Zt*(ot+.028)]),k.push([Lt*ut,-R*(.266+.256*l()),Zt*ut]),W.push([Lt*.344+F*.058,-R*(.59+.183*l()),Zt*.35])}for(let pt=0;pt<C;pt++){const vt=(pt+1)%C,Lt=.73+.25*Math.sin(pt*o/C+1.91);q([0,0,0],A[pt],A[vt],pt%2?6992798:8439458),q(A[pt],B[pt],B[vt],4227467,Lt+.1),q(B[vt],A[vt],A[pt],7589550,Lt+.18),q(B[pt],k[pt],B[vt],K($),Lt),q(B[vt],k[pt],k[vt],K(lt),Lt+.14),q(k[pt],W[pt],k[vt],K(lt),Lt),q(k[vt],W[pt],W[vt],K(lt),Lt+.15),q(W[pt],[F*.04,-R,L*.04],W[vt],pt%3?8542102:11039400,Lt+.05)}const ft=new ge;ft.setAttribute("position",new re(E,3)),ft.setAttribute("color",new re(_,3)),y.add(new Ae(ft,u))}function h(y,F,L,R,C,E,_){const A=t(y,_,new Ja(1),F,L,R);A.scale.set(C,E,C*.917),A.rotation.z=.24*(l()-.5),A.rotation.y=l()*o}function p(y,F,L,R,C){const E=i(y,F,0,L);if(E.scale.setScalar(R),e(E,7421288,[0,0,0],[.04,.802,0],.087),C===0)for(let _=0;_<3;_++)t(E,[2652032,4763032,9559741][_],new Za(.386-_*.062,.83-_*.086,8),0,.554+_*.35,0);else{const _=C===1?[14575002,16751802,16761040,16768982]:[9793724,14065648,15645676,16768497];for(const A of[-1,1])e(E,7421288,[0,.321,0],[A*.337,.787,0],.048);for(const[A,B,k,W,q]of[[0,0,.762,-.08,.571],[1,-.359,.907,.018,.455],[1,.371,.883,.028,.442],[2,.071,.966,.248,.469],[3,-.021,1.334,-.093,.448]])n(E,_[A],B,k,W,q,q*.92,q*.947,8)}}function v(y,F,L,R,C){let E=[F,0,L];const _=Math.max(4,Math.floor(R/C*4));for(let A=1;A<=_;A++){const B=A/_,k=[F+Math.sin(B*5)*C*.12,-B*R,L+.098*C*Math.sin(B*4)];e(y,3437944,E,k,C*.024);const W=A%2===0?1:-1,q=n(y,[2722183,6015653,7456943][A%3],k[0]+W*.084*C,k[1],k[2],.068*C,.164*C,.047*C,6);q.rotation.z=.678*W,E=k}n(y,"#ffce8c",E[0],E[1]-.066*C,E[2],.044*C,.069*C,.044*C,6)}function M(y,F){const L=i(y,0,-.218,0);f(L,F*1.035,F*1.034,F*.99,17);for(let R=0;R<13;R++){const C=R*o/13,E=F*Math.sin(C),_=F*Math.cos(C);R%3===2&&v(L,E,_,F*(.43+.23*l()),F*.44),h(L,E*.655,-.354*F,_*.655,F*(.102+l()*.119),F*(.216+l()*.331),R%3===1?7820695:5587577),n(L,R%2?6537113:16552891,E,-.026,_,F*.132,F*.093,F*.116,7)}for(let R=0;R<7;R++)h(L,F*(l()-.5)*1.64,-F*(.46+l()*.8),F*(l()-.5),F*.079,F*.096,R%3?10979514:6411743)}const g={value:0},d=new Un({uniforms:{uTime:g},transparent:!0,side:cn,depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      void main(){
        vUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main(){
        float x=vUv.x, y=vUv.y;
        float speed=sqrt(.025+y)*2.8-uTime*1.76;
        float line=sin(38.*x+1.5*sin(2.*speed+14.*x)+1.3*sin(8.*y-uTime));
        float ripples=sin(26.*speed+3.2*sin(18.*x)+line);
        float edge=min(x,1.-x);
        float a=(.84+.12*line+.08*ripples)*smoothstep(0.,.062,edge);
        a*=1.-smoothstep(.54,1.,y+.031*line);
        vec3 col=mix(vec3(.047,.54,.96),vec3(.41,1.,1.),.58+.29*line+.12*ripples);
        col=mix(col,vec3(1.),.65*(1.-smoothstep(0.,.15,y))+.38*pow(max(0.,ripples),7.));
        gl_FragColor=vec4(col,a);
        #include <colorspace_fragment>
      }`});function b(y,F,L,R,C){const E=Math.sign(F),_=3.57*Math.sqrt(1-(F/6.782)**2),A=i(y,F,0,_);A.rotation.y=Math.atan2(F*.285,_);function B(K,ft){const pt=1-Math.exp(-ft*8),vt=E*.14*Math.sin(ft*5);return[K*L*(1.14-.29*pt+.09*Math.sin(ft*6))+vt,.164-ft*ft*R-.16*ft,-.155+C*pt+.45*ft+.04*Math.cos(K*5)]}const k=[],W=[],q=[];for(let K=0;K<=32;K++)for(let ft=0;ft<=8;ft++){const pt=K/32,vt=ft/8;if(k.push(...B(vt-.5,pt)),W.push(vt,pt),K&&ft){const Lt=K*9+ft;q.push(Lt-10,Lt-1,Lt,Lt-10,Lt,Lt-9)}}const $=new ge;$.setAttribute("position",new re(k,3)),$.setAttribute("uv",new re(W,2)),$.setIndex(q);const lt=new Ae($,d);lt.renderOrder=1,A.add(lt);for(let K=0;K<13;K++)n(A,K%3?"#b7f6ff":"#e1fff8",(l()-.5)*L,.153,.018+l()*.332,.108,.051,.123,6);return{sample:B,a:A}}function x(y){const F=i(y,0,-.084,0);f(F,7.99,4.199,3.822,37);for(let A=0;A<46;A++){const B=o*A/46,k=Math.sin(B),W=Math.cos(B),q=W>0&&(Math.abs(k)<.18||Math.abs(k-.43)<.081||Math.abs(k+.52)<.092),$=.4+l()*.502,lt=1.037+l()*1.117;if(h(F,k*6.75,-.92,W*3.438,$,lt*.57,A%3===1?9329820:6308983),q)continue;const K=.253+l()*.351;n(F,[4295302,5355669,9165206,4561284][A%4],k*7.501,.051,W*3.909,K*1.341,K*.704,K,8),A%2===0&&v(F,k*8.13,W*4.35,.619+l()*1.516,.694);for(let ft=0;ft<3;ft++){const pt=ft===2?"#ffce72":A%2?16748979:16766438;n(F,pt,k*7.605+.195*(ft-1),K*.594+l()*.074,W*4.003,.084,.083,.092,6)}}for(const A of[-1,1])for(const[B,k,W,q]of[[7.193,-.769,1.117,1],[6.455,-1.63,1.21,0],[6.88,1.176,.782,2],[5.946,2.301,.494,0],[7.435,.256,.664,0],[6.04,-2.178,.931,2],[4.636,-2.966,1.552,0]])p(F,A*B,k,W*(A>0?1.11:.964),q);for(let A=0;A<16;A++){const B=o*A/16,k=Math.sin(B),W=Math.cos(B),q=A%5===0?"#bd95ff":A%4===1?"#84def2":6112124;h(F,k*4.177,-1.679,W*2.766,.317+l()*.38,.63+l()*1.111,q)}h(F,.278,-3.175,.476,.492,1.03,6307718),h(F,.009,-3.167,.805,.184,.823,"#c596ff");for(let A=0;A<19;A++){const B=l()*2-1,k=.072+.18*l();h(F,B*8.574,-1.742-2.29*(1-Math.abs(B))*l(),l()*3-1,k,k*(1.07+l()),A%4?10254253:6506897)}for(const[A,B,k,W]of[[-9.239,-.761,-.826,.715],[9.281,.154,-1.084,.595]]){const q=i(y,A,B,k);f(q,W,W*.882,W*1.382,11),p(q,0,0,W*.93,A<0?2:1),v(q,0,W*.9,.641,.426);for(let $=0;$<4;$++)h(q,(l()-.5)*1.94,-.66-l()*.956,.3,.071,.138,12028110)}const L=[b(y,-4.071,1.059,4.086,1.684),b(y,3.232,.769,3.813,1.623)],R=new ge,C=new Be(new Float32Array(96*3),3);C.setUsage(Hl),R.setAttribute("position",C);const E=new Ur(R,new ar({color:12843775,size:.097,map:s,transparent:!0,depthWrite:!1,fog:!1,blending:vi}));E.frustumCulled=!1,y.add(E);const _=new a;return A=>{g.value=A;for(let B=0;B<C.count;B++){const k=L[B%2],W=(B*.618+A*.541)%1;_.fromArray(k.sample(Math.sin(B*17.71)*(.473+.32*W),W)),_.y-=W*Math.cos(B*5.14)*.576,_.z+=.285*W,_.applyMatrix4(k.a.matrix),C.setXYZ(B,_.x,_.y,_.z)}C.needsUpdate=!0}}return{palaceIsland:x,cottageRock:M}}function Jg({palaceIsland:i,scene:t,group:e,mesh:n,box:r,orb:s,drum:o,beam:a,loop:c,sign:l,bake:u,halo:f,paintMat:h,shineMap:p}){const v=e(t);v.name="星钟城堡";const M=Math.PI,g=2*M,d=16772308,b=16774636,x=16029884,y=13195658,F=11489400,L=7685241,R=4466792,C=7223660,E=4539581,_=3569622,A=3549314,B=15838275,k=16762776,W="#ffc56b",q="#fff0bb",$="#ffda83",lt="#fffbe1";function K(Y,j,tt,w,D){const V=new tr(tt.map(([G,H])=>new xt(G,H)));return n(Y,j,new gi(V,{depth:w,bevelEnabled:!1}),0,0,D)}function ft(Y,j,tt,w,D,V){return s(Y,j,tt,w,D,V,V,V,6)}function pt(Y,j){const tt=Y/2,w=Math.min(Y*.74,j*.62);return[[-tt,0],[-tt,j-w],[-.91*tt,j-w*.59],[-.62*tt,j-w*.28],[0,j],[.62*tt,j-w*.28],[.91*tt,j-w*.59],[tt,j-w],[tt,0]]}function vt(Y,j,tt,w,D,V,G=$,H=!1){const it=e(Y,j,tt,w);return K(it,R,pt(D,V),.038,-.024),K(it,G,pt(D*.69,V*.83),.021,.012).position.y=V*.072,H&&(r(it,C,0,V*.42,.039,.023,V*.75,.026),r(it,C,0,V*.572,.04,D*.75,.023,.023),r(it,k,0,0,.01,D*1.21,.046,.115)),it}function Lt(Y,j,tt,w=W){o(Y,w,j,tt,.048,tt*1.008,16)}function Zt(Y,j,tt){const w=e(Y,0,j,0);w.scale.setScalar(tt),a(w,B,[0,-.21,0],[0,.572,0],.026),ft(w,q,0,.585,0,.045);const D=[],V=[];for(let H=0;H<=6;H++){const it=H/6,m=.119*Math.sin(it*g-.3),N=.53-it*.066+.058*Math.sin(it*g);if(D.push(.867*it,N,m,.867*it,N-.29,m),H){const z=2*H;V.push(z-2,z-1,z,z,z-1,z+1)}}D.push(1.293,.52,.07,1.261,.153,.07,.85,.327,-.031),V.push(12,16,14,16,13,15);const G=new ge;G.setAttribute("position",new re(D,3)),G.setIndex(V),G.computeVertexNormals(),n(w,15807606,G),l(w,q,.282,.394,.138,.083,!0)}function ot(Y,j,tt,w,D,V){const G=e(Y,0,j,0),H=tt>.5?20:12,it=[[1.04,0],[1.235,.033],[1.21,.064],[.939,.113],[.776,.196],[.566,.369],[.38,.591],[.214,.812],[.045,1]],m=new Nr(it.map(([N,z])=>new xt(N*tt,z*w)),H);if(n(G,D,m),o(G,A,.014*w,1.228*tt,.035*w,1.028*tt,H),o(G,W,.049*w,1.22*tt,.028*w,1.248*tt,H),o(G,_,.141*w,.882*tt,.069*w,1.012*tt,H),o(G,B,.219*w,.734*tt,.027*w,.783*tt,H),o(G,W,.59*w,.378*tt,.019*w,.415*tt,H),o(G,B,.954*w,.018*tt,.218*w,.168*tt,H),tt>.34)for(const[N,z]of[[.294,.672],[.365,.58],[.447,.513],[.511,.447],[.693,.31]])o(G,A,N*w,tt*(z-.009),.017*w,tt*(z+.026),H);if(tt>.37)for(let N=0;N<8;N++){const z=e(G);z.rotation.y=N*g/8,a(z,B,[0,.071*w,tt*1.179],[0,.369*w,tt*.568],.012),a(z,B,[0,.369*w,tt*.568],[0,.806*w,tt*.206],.009),ft(z,q,0,.054*w,tt*1.231,.034)}ft(G,q,0,w*1.058,0,Math.min(.077,tt*.158)),V==="flag"&&Zt(G,w*1.043,Math.min(.97,tt*1.46)),V==="star"&&(a(G,W,[0,w,0],[0,w+.413,0],.035),l(G,lt,0,w+.389,0,.238),f(G,0,w+.38,0,1.55,"#ffbb59"))}function ut(Y,j,tt,w,D,V,G,H=E,it=""){const m=e(v,Y,tt,j),N=16;o(m,G,w*.5,D,w,D*1.045,N),o(m,F,.081,D*1.092,.171,D*1.164,N),Lt(m,.182,D*1.087,k);const z=w-D*.63;o(m,y,z+.066,D*1.148,.16,D,N),Lt(m,z+.123,D*1.158),o(m,d,w-D*.18,D*1.133,.366*D,D*1.126,N),Lt(m,w,D*1.153,B);const X=D>.34?8:6,nt=Math.min(w*.34,D*1.395);for(let At=0;At<X;At++){const Dt=e(m);Dt.rotation.y=At*g/X,vt(Dt,0,z-nt-.066,D*1.012,.478*D,nt,At%3?$:q),D>.4&&(r(Dt,B,0,w-D*.192,D*1.109,.08,D*.364,.078),w>2.63&&vt(Dt,0,z-nt*2-.335,D*1.033,D*.426,nt*.842,q))}return w>2.1&&Lt(m,z-nt-.195,D*1.079,k),ot(m,w,D,V,H,it),m}function It(Y,j,tt,w,D){const V=[],G=[];for(const[m,N,z]of[[1,0,1],[.89,.222,.796],[.73,.825,.196],[.67,1,.034]])for(const[X,nt]of[[-1,1],[1,1],[1,-1],[-1,-1]])V.push(X*j*m/2,w+N*D,nt*tt*z/2);for(let m=0;m<12;m++){const N=m%4===3?m-3:m+1;G.push(m,N,m+4,m+4,N,N+4)}const H=new ge;H.setAttribute("position",new re(V,3)),H.setIndex(G);const it=H.toNonIndexed();it.computeVertexNormals(),n(Y,E,it),r(Y,B,0,w,0,j,.078,tt),r(Y,W,0,w+D,0,j*.693,.066,.086);for(let m=-4;m<=4;m++){const N=m*j*.084;a(Y,A,[N,w+.206*D,.425*tt],[N*.819,w+.823*D,.123*tt],.019),a(Y,A,[N,w+.206*D,-.425*tt],[N*.819,w+.823*D,-.123*tt],.019)}}const Et=e(v,0,0,-.725);r(Et,x,0,1.936,0,4.27,3.71,2.66),r(Et,d,0,3.655,0,4.36,.233,2.75),It(Et,4.63,2.994,3.78,1.465);for(const Y of[-1.4,-.681,0,.681,1.4]){const j=e(Et,Y,3.86,1.18);K(j,b,[[-.23,0],[-.23,.467],[0,.77],[.23,.467],[.23,0]],.57,-.41),vt(j,0,.052,.164,.258,.477,q);for(const tt of[-1,1])a(j,B,[tt*.26,.442,.181],[0,.786,.181],.038);ft(j,W,0,.774,.163,.041)}ut(0,-1.181,4.56,1.96,.754,2.415,d,E,"star");for(const Y of[-1,1]){ut(Y*.833,-1.09,4.019,1.69,.284,1.278,x,_),ut(Y*1.733,-1.469,.28,4.715,.591,2.011,d,E,"flag"),ut(Y*2.934,-1.036,.278,3.737,.457,1.964,x,_),ut(Y*2.55,-1.363,2.44,2.339,.22,1.627,d,E),ut(Y*4.746,-.89,1.04,2.842,.228,1.674,d,E),ut(Y*3.706,-.24,.261,2.856,.326,1.221,d,E);const j=e(v,Y*3.656,.26,-.041);r(j,x,0,.899,0,3.9,1.807,1.676),r(j,d,0,.518,0,3.984,.165,1.746),r(j,k,0,1.748,0,4.008,.115,1.763),It(j,4.024,1.916,1.84,1.026);for(let w=-2;w<=2;w++){vt(j,.668*w,.74,.851,.314,.838,$,!0),r(j,d,.668*w+.303,1.172,.891,.082,1.153,.126);const D=e(j,w*.59,1.851,.793);K(D,d,[[-.164,0],[-.164,.28],[0,.511],[.164,.28],[.164,0]],.41,-.36),vt(D,0,.014,.056,.162,.332,q)}ut(Y*5.486,.037,.22,2.452,.588,1.751,d,_,"flag"),ut(Y*4.493,-.741,.254,2.753,.353,1.411,x,A),ut(Y*2.231,.909,.247,3.326,.492,1.806,b,E),ut(Y*1.386,1.291,.269,2.561,.324,1.523,x,_);const tt=e(v,Y*3.791,0,1.323);tt.rotation.y=Y*.108,r(tt,y,0,.752,0,3.476,.938,.642),r(tt,d,0,1.21,0,3.547,.132,.768),r(tt,B,0,1.136,.329,3.571,.046,.1);for(const w of[-1.22,1.16]){const D=e(tt,w,1.313,.43);K(D,14045062,[[-.137,0],[.137,0],[.137,-.863],[0,-1.003],[-.137,-.863]],.042,0),r(D,W,0,0,0,.354,.055,.11),l(D,q,0,-.336,.059,.123)}for(let w=0;w<8;w++){const D=(w-3.5)*.435;vt(tt,D,.407,.326,.246,.578,w%3?$:q),r(tt,b,D,1.364,0,.238,.245,.556)}ut(Y*3.789,1.408,.21,1.491,.311,1.019,d,_),ut(Y*5.981,1.103,.206,1.201,.396,1.196,x,E),ut(Y*1.251,.245,2.738,1.538,.285,1.487,b,E)}const Rt=e(v,0,.319,1.337);K(Rt,d,[[-1.195,0],[-1.195,2.73],[0,3.864],[1.195,2.73],[1.195,0]],1.425,-.784);for(const Y of[-1,1]){a(Rt,B,[Y*1.206,2.73,.656],[0,3.9,.656],.091),a(Rt,y,[Y*1.105,2.648,.673],[0,3.681,.673],.045),ut(Y*1.121,2.035,.25,2.181,.208,1.148,b,E),vt(Rt,Y*.869,1.826,.662,.181,.626,lt);const j=e(Rt,Y*.946,.69,.76);K(j,14103412,[[-.115,.985],[.115,.985],[.115,.108],[0,0],[-.115,.108]],.035,0),r(j,W,0,.99,.025,.321,.055,.056),l(j,q,0,.611,.05,.081,!0)}for(const[Y,j,tt,w]of[[y,1.698,2.154,.642],[W,1.53,2.038,.698],[C,1.419,1.982,.758],[F,1.242,1.846,.812],[$,1.067,1.698,.856],[lt,.845,1.592,.901]])K(Rt,Y,pt(j,tt),.082,w);for(const Y of[-1,1])r(Rt,k,Y*.735,.538,.832,.109,1.076,.185),r(Rt,b,Y*.743,1.051,.832,.186,.155,.257),ft(Rt,W,Y*.743,1.172,.84,.077);K(Rt,"#ffad66",pt(.683,1.432),.028,.986),K(Rt,q,pt(.546,1.347),.026,1.018),r(Rt,B,0,.68,1.05,.032,1.349,.018);for(const Y of[-1,1]){ft(Rt,F,Y*.081,.646,1.088,.042),a(Rt,W,[Y*.272,.869,1.06],[0,1.134,1.06],.02);for(let j=0;j<6;j++)ft(Rt,q,Y*(.792-j*.14),1.114+Math.pow(j/5,.64)*.91,.879,.036)}f(Rt,0,.712,1.17,2.031,"#ffae54");const Xt=e(Rt,0,2.727,.724);for(const[Y,j,tt]of[[F,.578,.01],[B,.517,.067],[R,.464,.096],[q,.409,.124]]){const w=o(Xt,Y,0,j,.052,j,32);w.rotation.x=M/2,w.position.z=tt}c(Xt,W,0,0,.155,.462,.037,!1,36);for(let Y=0;Y<12;Y++){const j=Y*g/12;r(Xt,C,.347*Math.sin(j),.347*Math.cos(j),.164,.022,Y%3?.048:.089,.026).rotation.z=-j}for(const[Y,j]of[[g/12,.305],[g*8.08333/12,.219]])a(Xt,R,[0,0,.197],[j*Math.sin(Y),j*Math.cos(Y),.197],.03);ft(Xt,B,0,0,.23,.057),l(Rt,W,0,3.431,.756,.15,!0);const Ot=e(v);for(const[Y,j,tt,w,D]of[[L,-.321,6.42,3.413,.396],[y,-.103,6.833,3.64,.225],[W,.015,6.851,3.664,.037],[4227002,.071,6.822,3.63,.076],[8512239,.113,6.78,3.581,.03]])o(Ot,Y,j,1,D,.99,48).scale.set(tt,1,w);o(v,d,.18,1,.229,1.016,32).scale.set(6.398,1,2.62),r(v,x,0,.212,.024,11.56,.165,3.464);const P=[];r(v,F,0,.029,3.704,2.204,.192,.579);for(let Y=0;Y<10;Y++){r(v,b,0,.34-Y*.024,2.303+.177*Y,1.78+Y*.057,.106,.188),r(v,13386620,0,.397-Y*.024,2.303+.177*Y,.916+Y*.037,.013,.178);for(const j of[-1,1])r(v,W,j*(.417+Y*.0185),.408-Y*.024,2.303+.177*Y,.027,.006,.178);r(v,k,0,.339-Y*.024,2.401+.177*Y,1.787+Y*.057,.037,.02)}for(const Y of[-1,1]){const j=[Y*.876,.577,2.223],tt=[Y*1.182,.357,4.004];a(v,B,j,tt,.056);for(let w=0;w<=8;w++){const D=Y*(.876+w*.03825),V=.577-w*.0275,G=2.223+.2226*w;if(r(v,x,D,V-.18,G,.088,.42,.087),w%4===0){const H=e(v,D,V+.036,G);o(H,k,0,.107,.167,.136,8),o(H,B,.173,.034,.298,.055,8),ft(H,q,0,.353,0,.112),f(H,0,.345,.136,.663,"#ffbf65")}}for(let w=0;w<17;w++){const D=(.215+w*.078)*Y,V=6.511*Math.sin(D),G=3.307*Math.cos(D);if(ft(v,q,V,.161,G,.057),w%3===0&&w<14){const H=e(v,V,.158,G);H.rotation.y=D;for(const it of[-1,1]){const m=new qa(new O(0,0,0),new O(.104*it,.969+.25*Math.cos(w),-.196),new O(.361*it,-.039,-.423));n(H,"#8eeaff",new lr(m,10,.018,5,!1)),H.updateMatrix(),P.push({arc:m,transform:H.matrix.clone()})}c(H,"#95f6ff",0,.005,0,.112,.016,!0,14)}}}const Mt=i(v);u(v);const gt=h.clone();gt.fog=!1,gt.side=cn,gt.specular.setHex(5256016),gt.shininess=46;const St=v.children.find(Y=>Y.material===h);St.material=gt;const{position:ct,color:Ht}=St.geometry.attributes,yt=new $t;for(let Y=0;Y<ct.count;Y++){const j=ct.getY(Y),tt=ct.getZ(Y),w=.52+.41*Ge.smoothstep(j,-.14,3.6)+.142*Ge.smoothstep(tt,-2,2);yt.fromBufferAttribute(Ht,Y).multiplyScalar(w);const D=Math.max(0,1-Math.abs(j-1.501)/1.5);if(yt.r+=.126*D,yt.b+=.082*D,yt.b>yt.r*1.9){const V=Ge.smoothstep(j,1.32,8.55);yt.r*=.55,yt.g*=.85+.9*V,yt.b*=.94+V*.33}Ht.setXYZ(Y,yt.r,yt.g,yt.b)}const Pt=new ge,U=[];for(let Y=1;Y<=144;Y++){const j=Y*.6180339%1,tt=g*(Y*.07173%1),w=6.41-j*4.79+.61*Math.cos(Y*4.44);U.push(Math.cos(tt)*w,1.24+7.654*j,Math.sin(tt)*w*.72-.75)}Pt.setAttribute("position",new re(U,3));const S=new Ur(Pt,new ar({color:16770207,map:p,size:.115,transparent:!0,depthWrite:!1,fog:!1,blending:vi}));v.add(S);const Q=new ge,at=new Be(new Float32Array(P.length*9),3);at.setUsage(Hl),Q.setAttribute("position",at);const _t=new Ur(Q,new ar({color:15990783,size:.069,fog:!1}));_t.frustumCulled=!1,v.add(_t);const dt=new O,zt=f(v,0,8.98,-1,2.31,"#ffe7a8");let ht=!1;function Ct(Y){Mt(Y),P.forEach(({arc:j,transform:tt},w)=>{for(let D=0;D<3;D++)j.getPoint((Y*1.46+w*.176+D/3)%1,dt).applyMatrix4(tt),at.setXYZ(3*w+D,dt.x,dt.y,dt.z)}),at.needsUpdate=!0,S.rotation.y=.084*Y,S.position.y=.109*Math.sin(Y*1.12),zt.material.opacity=(ht?1:.62)+.156*Math.sin(Y*2.46),gt.emissive.setHex(ht?4923964:2691884)}return{root:v,update:Ct,hover:Y=>{ht=Y}}}const Xn=Math.PI,Ne=2*Xn,rn=O,sn=16769732,Ie=15222914,Rn=16749229,Gn=7557014,Wn=3680350,_u=6673378,on=16098646,vu=9993444,Mr=[Ie,_u,vu,on],me="#fff1bf",He="#ffbb70",bs="#ff77ab",yl="#a5f7ff";function $g(i){const t=new jn;t.name="云上游乐园",t.rotation.y=Math.atan2(.49,.902),i.add(t);let e=805;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,r=new pu({vertexColors:!0,shininess:30,specular:3020592}),s=new Si({vertexColors:!0,fog:!1});function o(w,D=0,V=0,G=0){const H=new jn;return H.position.set(D,V,G),w.add(H),H}function a(w,D,V,G=0,H=0,it=0){const m=new Ae(V,typeof D=="string"?s:r);return m.position.set(G,H,it),m.userData.paint=D,w.add(m),m}function c(w,D,V,G,H,it,m=it,N=it,z=10){const X=a(w,D,new zr(1,z,Math.max(5,z/2)),V,G,H);return X.scale.set(it,m,N),X}function l(w,D,V,G,H,it,m,N){return a(w,D,new ni(it,m,N),V,G,H)}function u(w,D,V,G,H,it=G,m=36){return a(w,D,new cr(G,it,H,m),0,V,0)}function f(w,D,V,G,H,it,m,N=!1,z=60){const X=a(w,D,new $s(it,m,6,z),V,G,H);return N&&(X.rotation.x=Xn/2),X}function h(w,D,V,G,H){const it=new rn(...V),m=new rn(...G),N=it.clone().lerp(m,.5),z=a(w,D,new cr(H,H,it.distanceTo(m),7),...N.toArray());return z.quaternion.setFromUnitVectors(new rn(0,1,0),m.sub(it).normalize()),z}function p(w,D,V,G,H=24){const it=new Ar(V.map(m=>new rn(...m)));return a(w,D,new lr(it,H,G,6,!1))}function v(w,D,V,G,H,it,m=!1){const N=new tr;if(m)N.moveTo(0,.45),N.bezierCurveTo(-.95,1.45,-1.59,.02,0,-.99),N.bezierCurveTo(1.59,.02,.95,1.45,0,.45);else for(let X=0;X<10;X++){const nt=X*Xn/5,At=X%2?.48:1;N[X?"lineTo":"moveTo"](Math.sin(nt)*At,Math.cos(nt)*At)}N.closePath();const z=a(w,D,new gi(N,{depth:.16,bevelSegments:2,bevelSize:.055,bevelThickness:.06,curveSegments:7}),V,G,H);return z.scale.setScalar(it),z}function M(w){w.updateWorldMatrix(!0,!0);const D=w.matrixWorld.clone().invert(),V=[[],[]],G=[];w.traverse(H=>{H.isMesh&&H.userData.paint!==void 0&&G.push(H)});for(const H of G){const it=H.geometry.index?H.geometry.toNonIndexed():H.geometry;it.applyMatrix4(D.clone().multiply(H.matrixWorld)),it.deleteAttribute("uv");const m=new $t(H.userData.paint),N=new Float32Array(it.attributes.position.count*3);for(let z=0;z<N.length;z+=3)m.toArray(N,z);it.setAttribute("color",new Be(N,3)),V[H.material===r?0:1].push(it),H.removeFromParent()}return V.forEach((H,it)=>{H.length&&(w.add(new Ae(gu(H),it?s:r)),H.forEach(m=>m.dispose()))}),w}const g=document.createElement("canvas");g.width=g.height=96;const d=g.getContext("2d"),b=d.createRadialGradient(48,48,0,48,48,48);b.addColorStop(0,"#fff8"),b.addColorStop(.39,"#fff3"),b.addColorStop(1,"#fff0"),d.fillStyle=b,d.fillRect(0,0,96,96);const x=new ou(g);function y(w,D,V,G,H,it="#ffb65f"){const m=new su(new Wa({map:x,color:it,depthWrite:!1,transparent:!0,blending:vi,fog:!1}));return m.scale.setScalar(H),m.position.set(D,V,G),w.add(m),m}const{palaceIsland:F,cottageRock:L}=Kg({group:o,mesh:a,beam:h,orb:c,halo:y,shineMap:x});function R(w,D,V=!1){u(w,Gn,-.155,D,.27,D*.92),u(w,Ie,-.035,D*1.023,.156),u(w,Rn,.055,D,.084),f(w,me,0,.009,0,D*1.026,.024,!0),f(w,bs,0,-.201,0,D*.957,.024,!0);for(let G=0;G<36;G++){const H=Ne*G/36;c(w,G%2?He:me,Math.sin(H)*D*1.021,-.106,Math.cos(H)*D*1.021,.036)}if(V){L(w,D);return}for(let G=0;G<13;G++){const H=G*Ne/13,it=.32+.095*Math.sin(H*4);c(w,G%3?11698895:15051739,D*.799*Math.cos(H),-.275,D*.799*Math.sin(H),it*1.44,it,it*1.13,14)}}const C=o(t),E=o(C,0,2.412,0),_=o(E),A=[];C.name="摩天轮",R(C,1.183,!0);for(const w of[-1,1]){for(const D of[-.29,.29])h(C,Ie,[w*.901,.09,D],[0,2.41,D],.087),h(C,He,[w*.901,.09,D+.076],[0,2.41,D+.076],.025);l(C,Gn,w*.901,.176,0,.36,.218,.811),f(_,Rn,0,0,w*.128,1.714,.052),f(_,w>0?me:bs,0,0,w*.176,1.714,.023)}f(_,Ie,0,0,.088,1.463,.053),f(_,He,0,0,.14,1.463,.018),f(_,_u,0,0,.085,.531,.041);for(let w=0;w<12;w++){const D=w*Ne/12,V=Math.cos(D),G=Math.sin(D);h(_,sn,[0,0,.014],[1.716*V,1.716*G,.014],.026),h(_,w%2?bs:yl,[.528*V,.528*G,.065],[1.46*V,1.46*G,.065],.012);for(const it of[-1,1])h(_,Rn,[.518*V,.518*G,0],[1.464*Math.cos(D+it*Xn/6),1.464*Math.sin(D+it*Xn/6),0],.012);h(_,on,[1.72*V,1.72*G,-.17],[1.72*V,1.72*G,.17],.043);const H=o(_,1.72*V,1.72*G,0);if(A.push(H),w<4){const it=Mr[w];h(H,Wn,[0,0,0],[0,-.144,0],.025),c(H,it,0,-.166,0,.203,.105,.176,16),c(H,Wn,0,-.293,0,.184,.184,.149,16),c(H,w%2?yl:me,0,-.286,.092,.155,.112,.073,14);for(const m of[-1,0,1])h(H,on,[m*.131,-.184,.126],[m*.131,-.381,.126],.014);c(H,it,0,-.414,0,.199,.128,.168,16),f(H,He,0,-.375,0,.183,.018,!0,22),c(H,me,0,-.432,.17,.032),M(H)}else H.add(...A[w%4].children.map(it=>it.clone()));for(let it=0;it<5;it++){const m=D+it*Ne/60;c(_,it%2?me:He,1.6*Math.cos(m),1.6*Math.sin(m),.161,.034)}}c(E,Ie,0,0,.243,.37,.37,.209,24),f(E,me,0,0,.379,.311,.036),v(E,me,0,.004,.455,.247,!0),y(E,0,0,.49,1.15),M(_),M(C);const B=o(t),k=o(B),W=[];B.name="旋转木马",R(B,1.53,!0),u(k,sn,.142,1.445,.13),u(k,Gn,1.105,.345,1.86);for(const w of[.31,.47,1.62,1.76])f(k,He,0,w,0,.354,.042,!0);for(let w=0;w<8;w++){const D=o(k);D.rotation.y=Ne*w/8;const V=o(D,0,0,1.107);h(V,on,[0,.18,0],[0,2.124,0],.03),h(V,He,[0,.24,.025],[0,1.99,.025],.009);const G=o(V);W.push(G);const H=w%2?16757958:sn,it=Mr[(w+2)%4];c(G,H,0,0,0,.262,.142,.124,16),c(G,H,.171,.127,0,.097,.214,.105,14).rotation.z=-.38,c(G,H,.282,.262,0,.153,.102,.092,14).rotation.z=-.3,c(G,it,-.021,.097,0,.136,.061,.133);for(const m of[-1,1]){c(G,H,.224,.363,m*.054,.032,.078,.024).rotation.z=.22,c(G,Wn,.285,.283,m*.088,.021);const N=m*.153;for(const z of[-1,1]){const X=N+m*.113+z*.042,nt=-.251+z*.035*m;p(G,H,[[N,-.034,.055*z],[N+m*.115,-.112,z*.068],[X,nt,z*.074]],.034,8),c(G,it,X,nt,z*.074,.048,.042,.043)}}p(G,it,[[-.165,.02,0],[-.31,.04,0],[-.39,-.108,0],[-.467,-.076,0]],.05,10),p(G,it,[[.22,.336,0],[.127,.282,0],[.071,.135,0],[.011,.14,0]],.055,12),M(G)}u(B,Ie,2.083,1.603,.238);for(let w=0;w<16;w++){const D=Ne/16,V=w*D,G=V+D/2,H=[[1.631,2.155],[1.28,2.272],[.795,2.466],[.424,2.705],[.151,2.991],[.004,3.067]],it=new Nr(H.map(N=>new xt(...N)),6,V,D);a(B,w%2?sn:Ie,it),p(B,on,H.map(([N,z])=>[N*Math.sin(V),z+.009,N*Math.cos(V)]),.014,14);const m=o(B);m.rotation.y=G,c(m,w%2?Rn:Ie,0,2.002,1.516,.327,.234,.113,14),v(m,me,0,1.983,1.63,.106,w%2===0),c(m,me,0,2.179,1.646,.042)}for(const w of[2.094,2.203])f(B,He,0,w,0,1.63,.025,!0);c(B,on,0,3.015,0,.131),v(B,me,0,3.269,0,.256),y(B,0,3.26,.102,1.14),M(k),M(B);const q=[];for(let w=0;w<4;w++){const D=o(t);q.push(D);for(let V=0;V<10;V++){const G=[[.118,-.477],[.27,-.281],[.401,-.105],[.434,.082],[.395,.258],[.295,.387],[.143,.459],[.003,.484]];a(D,V%2?Mr[w]:sn,new Nr(G.map(H=>new xt(...H)),4,V*Ne/10,Ne/10))}for(const V of[-1,1])h(D,on,[V*.111,-.433,0],[V*.078,-.677,0],.012);u(D,Ie,-.711,.132,.146,.097,10),f(D,me,0,-.647,0,.13,.015,!0,15),f(D,on,0,-.454,0,.129,.026,!0,15),c(D,me,0,-.552,0,.045,.085,.045),M(D)}const $=o(t);$.name="环岛猫猫列车";const lt=new Ar([[-9.7,-3.26,-1],[-7.12,-1.55,.72],[-4.84,-1.32,1.43],[-2.9,-1.85,2.83],[-.22,-1.24,3.46],[2.26,-2.06,3.27],[4.64,-1.36,2.11],[7.12,-1.44,.58],[10.18,-3,-1.04],[12.98,-2.68,-4.83],[11.72,-1.42,-8.58],[7.77,-2.84,-11.14],[3.85,-1.65,-10.24],[.75,-2.58,-8.75],[-3.63,-1.62,-9.26],[-7.26,-2.87,-11.48],[-11.96,-1.85,-8.85],[-12.46,-2.55,-4.37]].map(w=>new rn(...w)),!0);lt.arcLengthDivisions=1600;const K=lt.getLength(),ft=o($),pt=new rn(0,1,0);function vt(w){const D=lt.getPointAt(w),V=lt.getTangentAt(w),G=new rn().crossVectors(V,pt).normalize(),H=new rn().crossVectors(G,V).normalize();return{center:D,forward:V,side:G,normal:H}}const Lt=Array.from({length:320},(w,D)=>vt(D/320));for(const[w,D,V,G]of[[Gn,.069,-.175,0],[Ie,.05,0,-.105],[on,.05,0,.105],[me,.017,.033,.127],[He,.013,.03,-.13],[bs,.017,-.175,.063]]){const H=Lt.map(m=>m.center.clone().addScaledVector(m.normal,V).addScaledVector(m.side,G)),it=new Ar(H,!0);a(ft,w,new lr(it,416,D,6,!0))}const Zt=new pe;for(let w=0;w<Lt.length;w++){const{center:D,forward:V,normal:G,side:H}=Lt[w],it=Lt[(w+16)%Lt.length].center,m=l(ft,Ie,0,0,0,.041,.17,.247);m.position.copy(D).addScaledVector(G,-.094),m.quaternion.setFromRotationMatrix(Zt.makeBasis(V,G,H)),w%16===0&&(h(ft,Gn,[D.x,D.y-.17,D.z],[D.x,-10,D.z],.068),h(ft,Wn,[D.x,Math.min(D.y,it.y)-1.83,D.z],[it.x,it.y-.18,it.z],.041),c(ft,He,D.x,D.y-.19,D.z,.076))}M(ft);const ot=[];for(let w=0;w<5;w++){const D=o($);ot.push(D);const V=Mr[w%4];l(D,V,0,.203,0,.471,.168,.267),c(D,V,.185,.236,0,.101,.122,.137),l(D,Wn,-.177,.273,0,.077,.244,.255),l(D,me,0,.181,.14,.401,.031,.017);for(const G of[-1,1])for(const H of[-1,1])c(D,Wn,G*.139,.105,H*.086,.066,.066,.064),c(D,He,G*.139,.105,H*.153,.028);c(D,sn,0,.405,0,.137,.125,.117,14);for(const G of[-1,1])c(D,sn,G*.089,.505,0,.048,.069,.057).rotation.z=-G*.38,c(D,Wn,G*.045,.417,.113,.015);w===0&&(c(D,me,.25,.236,.084,.042),y(D,.292,.241,.089,.488)),M(D)}const ut=[ot,ot.map(w=>{const D=w.clone();return $.add(D),D})],It=new pe;function Et(w){for(let D=0;D<ut.length;D++){const V=K*(.05+.5*D)+w*2.48;ut[D].forEach((G,H)=>{const it=(V-H*.569+K)%K/K,{center:m,forward:N,normal:z,side:X}=vt(it);G.position.copy(m),G.quaternion.setFromRotationMatrix(It.makeBasis(N,z,X))})}}const Rt=new zr(76,64,68),Xt=[[-1,2496568],[-.73,4334695],[-.44,10114963],[-.29,16033953],[-.189,16161179],[-.109,12279963],[-.048,6436477],[.037,2628689],[.23,1248823],[1,1052198]],Ot=[];for(let w=0;w<Rt.attributes.position.count;w++){const D=Rt.attributes.position.getY(w)/76,V=Math.max(1,Xt.findIndex(([N])=>N>=D)),[G,H]=Xt[V-1],[it,m]=Xt[V];Ot.push(...new $t(H).lerp(new $t(m),(D-G)/(it-G)).toArray())}Rt.setAttribute("color",new re(Ot,3)),t.add(new Ae(Rt,new Si({vertexColors:!0,side:We,fog:!1})));const te=o(t),P=[];for(let w=0;w<1350;w++){const D=Ne*n(),V=(n()-.56)*38,G=45+17*n(),H=Math.sin(D)*G,it=-Math.cos(D)*G;if(w%11)P.push(H,V,it);else{const m=o(te,H,V,it);m.rotation.y=-D;const N=.074+.096*n();c(m,w%2?me:"#ffd8f6",0,0,0,.032,N,.029,6),c(m,me,0,0,0,N*.74,.029,.028,6)}}const Mt=new ge;Mt.setAttribute("position",new re(P,3)),t.add(new Ur(Mt,new ar({size:.109,color:16772563,transparent:!0,opacity:.85,fog:!1}))),M(te);const gt=new tr;gt.moveTo(.43,.944),gt.bezierCurveTo(-1.36,1.17,-1.428,-1.22,.196,-.964),gt.quadraticCurveTo(.71,-.889,.959,-.413),gt.bezierCurveTo(-.078,-.661,-.39,.57,.43,.944);const St=o(t,11.9,-.45,-41);a(St,me,new gi(gt,{depth:.086,bevelThickness:.045,bevelSize:.031,curveSegments:22})),St.rotation.y=-.212,St.scale.setScalar(1.24),v(St,me,.82,.368,0,.164),y(St,0,0,-.11,6.79),M(St);const ct=o(t),Ht=o(t);ct.name="暮色城";function yt(w,D,V){const G=o(ct),H=V?["#865691","#955786","#694988"]:["#553773","#674279","#724478","#553267"];for(let N=0;N<w;N++){const z=(N+(V?.4:0))*Ne/w,X=D+n()*2.8,nt=o(G,Math.sin(z)*X,0,-Math.cos(z)*X);nt.rotation.y=-z;const At=2.72*Ge.smoothstep(Math.cos(z),.941,1),Dt=Ne*D/w*(.66+n()*.47),Qt=(V?.95:-.38)+n()*3.24+.65*Math.cos(8*z+.3)-At,oe=H[N%H.length];l(nt,oe,0,Qt/2-6,0,Dt,Qt+12,1.61),N%5===1||N%7===0?(l(nt,oe,0,Qt+.32,0,Dt*.74,.66,1.07),l(nt,oe,0,Qt+.87,0,Dt*.41,.44,.73),u(nt,oe,Qt+1.63,.021,1.17,.08,6),c(nt,"#ffd097",0,Qt+2.24,0,.065)):N%4===0?(u(nt,oe,Qt+.594,.019,1.21,Dt*.633,6),c(nt,"#ffdcab",0,Qt+1.22,0,.054)):N%3===1&&l(nt,oe,Dt*.19,Qt+.17,0,Dt*.4,.43,1.24);const ee=V?"#f6b4ad":"#ffc683",ce=V?"#d396c7":"#d7abed";for(let I=0;I<21;I++)n()>.49||l(nt,I%5?ee:ce,Dt*(I%3-1)*.279,Qt-.31-Math.floor(I/3)*.494,.812,Dt*.073,.192,.023);!V&&N%4===1&&l(nt,"#f4a6bf",0,Qt-.096,.816,Dt*.85,.044,.024)}M(G);const it=new $t(V?"#e79bad":"#bb79a0"),m=new $t;for(const N of G.children){if(!N.isMesh)continue;const{position:z,color:X}=N.geometry.attributes;for(let nt=0;nt<z.count;nt++)m.fromBufferAttribute(X,nt).lerp(it,.76*(1-Ge.smoothstep(z.getY(nt),-6.5,.4))),X.setXYZ(nt,m.r,m.g,m.b)}}yt(126,36,!0),yt(103,27,!1);for(const[w,D,V,G,H]of[[49,24,-9.7,3.31,14851e3],[37,17,-8.31,3.17,11694764],[25,10,-8.02,2.64,7818644],[18,5.72,-8.63,2.66,5782138],[9,1.8,-9.47,2.62,4663397]])for(let it=0;it<w;it++){const m=it*Ne/w,N=D+n()*1.25,z=G*(.71+.36*n()),X=o(Ht,Math.sin(m)*N,V+n()*1.061,-Math.cos(m)*N);X.rotation.y=-m,c(X,H,0,0,0,z*1.3,z*.751,z,12),c(X,H,z*.877,-z*.194,z*.465,z*.855,z*.63,z*.723,10),c(X,H,-z*.68,-z*.18,z*.61,z*.717,z*.524,z*.614,10)}M(Ht);const Pt=[];for(let w=0;w<830;w++){const D=Ne*n(),V=6.3+n()*18;Pt.push(V*Math.cos(D),-6.3+n()*5.72,V*Math.sin(D))}const U=new ge;U.setAttribute("position",new re(Pt,3)),t.add(new Ur(U,new ar({size:.063,color:16768443,map:x,transparent:!0,depthWrite:!1,opacity:.86,blending:vi})));function S(){const w=o(t);R(w,2.16);const D=(H,it,m,N,z,X=!1)=>{const nt=o(w,H,.09,it);u(nt,X?sn:Rn,m*.5,N,m,N*1.078,16),u(nt,Ie,.105,N*1.125,.21,N*1.16,16);const At=N*2.61;u(nt,z,m+At*.5,.026,At,N*1.19,16),u(nt,z,m+.133,N*1.016,.266,N*1.342,16);for(const[Dt,Qt]of[[m-.19,N*1.05],[m+.017,N*1.3],[m+At*.47,N*.66]])f(nt,He,0,Dt,0,Qt,.028,!0,16);for(let Dt=0;Dt<8;Dt++){const Qt=o(nt);Qt.rotation.y=Ne*Dt/8,c(Qt,Gn,0,m-.483,N,.098,.223,.042,8),c(Qt,me,0,m-.476,N+.024,.062,.16,.033,8),c(Qt,me,0,m+.008,N*1.265,.049,.055,.049,6)}if(c(nt,He,0,m+At,0,.074),X)v(nt,me,0,m+At+.183,0,.228),y(nt,0,m+At+.156,.049,1.46);else if(Math.abs(H)<1.31){h(nt,on,[0,m+At,0],[0,m+At+.42,0],.024);const Dt=new tr;Dt.moveTo(0,0),Dt.lineTo(.51,-.105),Dt.lineTo(0,-.21),a(nt,Ie,new gi(Dt,{depth:.026,bevelEnabled:!1}),0,m+At+.42,0)}};D(0,-.62,2.956,.65,Ie,!0),l(w,sn,0,.85,.442,2.88,1.52,.96),l(w,Rn,0,1.56,.45,2.93,.21,1.079),l(w,on,0,1.681,1.005,2.966,.046,.071);for(const H of[-1,1]){D(H*1.033,-.21,2.266,.463,10050244),D(H*1.684,.35,1.393,.358,Ie),D(H*.876,1.075,1.31,.292,9918138);for(let it=0;it<3;it++)l(w,sn,H*(.61+it*.351),1.81,.862,.205,.306,.282)}l(w,sn,0,1.136,1.03,1.144,2.142,.662);const V=o(w,0,0,1.033);V.rotation.y=Xn*.25,u(V,Ie,2.534,.025,.745,.934,4);for(const[H,it,m]of[[on,.443,1.389],[Gn,.367,1.401],[me,.273,1.418]])l(w,H,0,.417,m,it*2,.678,.035),c(w,H,0,.746,m,it,it,.049,16);c(w,Gn,0,1.789,1.372,.326,.326,.051,16),c(w,me,0,1.789,1.409,.262,.262,.029,16),f(w,He,0,1.789,1.428,.298,.042,!1,20);for(const[H,it]of[[-.134,1.91],[.119,1.983]])h(w,Wn,[0,1.789,1.45],[H,it,1.45],.024);for(let H=0;H<3;H++)l(w,Rn,0,.138-H*.041,1.525+H*.18,1.01+H*.161,.07,.215);for(let H=0;H<13;H++){const it=H*Ne/13,m=.448+.09*Math.cos(it*5);c(w,H%3?15641817:13472971,Math.cos(it)*1.618,-.362,Math.sin(it)*1.586,m*1.374,m*.76,m,10)}c(w,12817877,0,-.437,0,1.568,.452,1.516,12),M(w);const G=r.clone();G.emissive.setHex(4461610);for(const H of w.children)H.material===r&&(H.material=G);return w}const Q=Jg({palaceIsland:F,scene:t,group:o,mesh:a,box:l,orb:c,drum:u,beam:h,loop:f,sign:v,bake:M,halo:y,paintMat:r,shineMap:x}),at=Q.root,_t={cam:new rn,look:new rn},dt=S();dt.scale.setScalar(.89),dt.position.set(-14.59,-.71,4.96),dt.rotation.y=1.4;const zt=o(t,14.573,-.98,4.67),ht=o(zt,0,2.954,0);R(zt,1.64),u(zt,Ie,1.5,.135,2.872,.31),u(ht,vu,0,1.31,.23,1.366),u(ht,Rn,.336,.064,.51,1.32),f(ht,me,0,-.1,0,1.36,.035,!0),v(ht,me,0,.808,0,.246);for(let w=0;w<10;w++){const D=o(ht);D.rotation.y=Ne*w/10;for(const V of[-1,1])h(D,sn,[V*.1,0,1.235],[V*.13,-1.269,1.978],.017);l(D,Mr[w%4],0,-1.269,1.978,.387,.121,.346),l(D,Rn,-.161,-1.138,1.978,.068,.302,.346),c(D,He,0,-1.247,2.127,.045)}M(ht),M(zt);const Ct=[[-9.132,7.294,-10.84,1.138],[9.813,7.458,-8.053,1.001],[-16.11,1.014,-1.81,1.087],[15.631,1.133,-2.34,1.212]],Y=Ge.lerp;function j(w,D,V,G,H){const it=Ge.smoothstep(w,1.04,1.63),m=1-Ge.smoothstep(w,.56,1.02),N=Math.sqrt(1-G*G);function z(Wt,_e){const ze=(.5-_e)*2*Math.tan(Xn/9);return V+(ze*(D+Wt*N)-Wt*G)/(N+ze*G)}const X=17.8+2.48*m,nt=Math.max(.032+.134*m,H+.007),At=Math.max(.301+.037*m,nt+.154),Dt=z(X,At),Qt=z(X+.831,nt),oe=(Wt,_e)=>2*Math.tan(Xn/9)*w*(D+Wt*N-(_e-V)*G),ee=Math.min((Qt-Dt)/9.55,oe(X,Dt)*Y(.582,.481,m)/13.74);at.position.set(.93*it,Qt-9.55*ee,-X),at.scale.setScalar(ee);const ce=Math.max(23.36,28.78/w);_t.look.copy(at.localToWorld(new rn(0,2.625,0))),_t.cam.copy(at.localToWorld(new rn(ce*Y(0,.118,it),2.625+ce*(.166+.115*m),ce))),ct.position.y=z(30,.342+.017*m)-2.953;const I=Y(10.826,5.54,it)+3.49*m,et=z(I,Y(.426,.483,it)+.039*m),mt=oe(I,et),Tt=Math.min(1.229,mt*(.037+.017*(1-it)-.002*m)),bt=mt*Y(.471-.002*m,.46,it)-1.98*Tt,Ut=1-Ge.smoothstep(w,.51,.905);$.position.set(0,-.046-2.454*Ut,2.96*Ut),C.position.set(-bt,et,-I),C.rotation.y=.48,C.scale.setScalar(Tt),B.position.set(bt,et+.078,-I),B.scale.setScalar(Tt*1.118);const kt=z(41,Math.max(.079+.096*m,H+.011));St.position.set(oe(41,kt)*Y(.242+.16*m,.171,it),kt,-41),St.scale.setScalar(1.241+.033*m);const Bt=[[-6.731,8.144,-21.33,1.06],[-4.07,-2.423,3.647,1.087],[4.325,-2.772,3.421,1.134],[15.631,1.133,-2.34,1.212]];q.forEach((Wt,_e)=>{const ze=Ct[_e].map((Xe,ii)=>Y(Xe,Bt[_e][ii],1-it));Wt.position.set(ze[0],ze[1],ze[2]),Wt.userData.home=Wt.position.clone(),Wt.scale.setScalar(ze[3])})}function tt(w){Q.update(w),_.rotation.z=-w*.133,A.forEach(D=>D.rotation.z=-_.rotation.z),k.rotation.y=w*.36,ht.rotation.y=w*.49,W.forEach((D,V)=>D.position.y=.93+.183*Math.sin(w*1.986+V*2.356)),q.forEach((D,V)=>{const G=D.userData.home;D.position.set(G.x+.162*Math.cos(w*.232+V),G.y+.147*Math.sin(w*.465+V*5),G.z),D.rotation.y=w*.138+V}),Et(w)}return{layout:j,update:tt,castle:at,visit:_t,hoverCastle:Q.hover}}const Qg=document.getElementById("app"),Oe=new ng({antialias:!0});Oe.setPixelRatio(Math.min(devicePixelRatio,2));Oe.setSize(innerWidth,innerHeight);Oe.outputColorSpace=Je;Qg.appendChild(Oe.domElement);const _i=new ig;_i.fog=new Ga(2756928,14,56);const Ye=$g(_i),ae=new $e(40,innerWidth/innerHeight,.065,180);ae.position.set(4.8,4.6,9.4);const se=new qg(ae,Oe.domElement);se.target.set(0,1.229,0);se.enableDamping=!0;se.dampingFactor=.06;se.enablePan=!1;function Qs(){se.minDistance=4.1,se.maxDistance=vn.distanceTo(Qe)*1.51,se.minPolarAngle=.35,se.maxPolarAngle=1.42,se.minAzimuthAngle=-.19,se.maxAzimuthAngle=1.55}function xu(){const{cam:i,look:t}=Ye.visit;se.minDistance=Ye.castle.scale.x*7.32,se.maxDistance=i.distanceTo(t)*1.16,se.minPolarAngle=.795,se.maxPolarAngle=1.53,se.minAzimuthAngle=-.499,se.maxAzimuthAngle=1.495,se.target.copy(t),ae.position.copy(i),se.enabled=!0}function ec(){const i=ae.position.clone();se.enableDamping=!1,se.update(),se.enableDamping=!0,ae.position.copy(i)}const Mu=Zg(_i,Oe),{room:yu,crt:Su,monitor:Eu,cabinet:bu,posterWall:Tu}=Mu,Hs=yu.children.map((i,t)=>({c:i,delay:t*.045}));Hs.forEach(({c:i})=>i.scale.setScalar(1e-4));function t_(i){return 1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2)}function Vs(i){return i=Math.min(Math.max(i,0),1),i*i*i*(i*(i*6-15)+10)}function Ta(i,t,e,n){const r=1-n;return new O(r*r*i.x+2*r*n*t.x+n*n*e.x,r*r*i.y+2*r*n*t.y+n*n*e.y,r*r*i.z+2*r*n*t.z+n*n*e.z)}const vn=ae.position.clone(),Qe=se.target.clone(),an=[{cam:new O(.275,2.442,3.603),look:new O(-3.021,1.36,1.632),cap:["娜娜的作品集","NANA'S SHOWREEL"]},{cam:new O(.511,2.221,2.46),look:new O(-.376,1.521,-2.28),cap:["娜娜的游乐园","NANA'S TOYBOX"]},{cam:new O(.605,2.625,1.697),look:new O(1.953,1.65,-2.204),cap:["商业合作","WORK WITH ME"]}],e_=an.map(i=>i.cam.clone().sub(i.look));function Au(){const i=Ge.smoothstep(ae.aspect,.65,1.14),t=Math.max(21.59,(16.95+5.96*i)/ae.aspect);Qe.y=Ge.lerp(5.61,4.572,i);const e=new O(.49,.395,.902).normalize();vn.copy(Qe).addScaledVector(e,t);const n=innerWidth<=760&&innerHeight>520?Math.min(.204,136/innerHeight):0;Ye.layout(ae.aspect,t,Qe.y,e.y,n),se.target.copy(Qe),Qs(),_i.fog.near=Math.max(15,t+4),_i.fog.far=_i.fog.near+37,an.forEach((r,s)=>r.cam.copy(r.look).addScaledVector(e_[s],Math.max(1,[.78,.56,.85][s]/ae.aspect)))}Au();const Sl=1.7,zo=3,n_=1.6,i_=1.8;let Qn=!1,Ts=0,Is=!1;se.enabled=!1;const Zn=document.getElementById("caption"),r_=Zn.querySelector(".cap-main"),s_=Zn.querySelector(".cap-sub"),kr=document.getElementById("covers");let Hr=-1,Pr=null;function wu(i){Pr&&(clearTimeout(Pr),Pr=null),Zn.classList.remove("out"),Hr=i,r_.textContent=an[i].cap[0],s_.textContent=an[i].cap[1],Zn.classList.remove("show"),Zn.offsetWidth,Zn.classList.add("show"),kr.classList.toggle("show",i===0)}function to(){Hr!==-1&&(Hr=-1,Zn.classList.add("out"),kr.classList.remove("show"),Pr=setTimeout(()=>{Zn.classList.remove("show","out"),Pr=null},320))}function El(i,t){const e=i>=0&&t>.75;e&&Hr!==i?wu(i):!e&&Hr!==-1&&to()}function eo(){Hs.forEach(({c:i})=>i.scale.setScalar(1)),Is=!0,Qn=!0,se.enabled=!0,to(),kr.classList.remove("show"),document.getElementById("skip-intro").classList.add("hide"),document.body.classList.add("ready"),ae.position.copy(vn),se.target.copy(Qe)}document.getElementById("skip-intro").addEventListener("click",eo);const Ds=[{id:"work-1",title:"带上她的眼睛",fullTitle:"AIGC动画短片——带上她的眼睛【B站AI创作大赛-开放赛道】",up:"娜乌斯嘉AI",upType:"nana",bvid:"BV1jQAjzYEXA"},{id:"work-2",title:"中国玩家冒险地图",fullTitle:"【完整版】外国网友机翻中国地名，一张大型RPG地图！《中国玩家冒险地图》",up:"娜乌斯嘉AI",upType:"nana",bvid:"BV1DSb5zjE4D"},{id:"work-3",title:"镜中 echo",fullTitle:"烧10w+积分用AI做了一部完整的剧本杀《镜中echo》",up:"娜乌斯嘉AI",upType:"nana",bvid:"BV1y2jx6REce"},{id:"work-4",title:"龙彻日卡微电影",fullTitle:"[秦彻生贺礼]龙彻日卡微电影17分钟",up:"彻子哥的小红爪",upType:"claw",bvid:"BV1q4dVBBEN7"},{id:"work-5",title:"沈星回国王卡微电影",fullTitle:"[深空微电影]沈星回国王卡完整版15分37秒",up:"彻子哥的小红爪",upType:"claw",bvid:"BV1MDLq6ZEgR"},{id:"work-6",title:"夏以昼《退相干》",fullTitle:"【夏以昼生贺】夏以昼终极兵器19分钟微电影《退相干》",up:"彻子哥的小红爪",upType:"claw",bvid:"BV1XwEv6YEVR"},{id:"work-7",title:"夏以昼《阴阳阙》",fullTitle:"[深空微电影]夏以昼阴阳阙完整版8分43秒",up:"彻子哥的小红爪",upType:"claw",bvid:"BV1ea9cBZEaR"}],ko=document.getElementById("covers-track");let Aa=!1;if(ko){const i=()=>'<div class="set">'+Ds.map((t,e)=>`<button class="card" type="button" data-work-idx="${e}" title="${t.fullTitle}"><img src="${tc(t.id)}" alt="${t.title}" /><span class="c-play">▶</span><span class="c-title">${t.title}</span></button>`).join("")+"</div>";ko.innerHTML=i()+i(),kr.addEventListener("pointerenter",()=>{Aa=!0}),kr.addEventListener("pointerleave",()=>{Aa=!1}),ko.addEventListener("click",t=>{const e=t.target.closest("[data-work-idx]");e&&(t.stopPropagation(),Iu(Number(e.dataset.workIdx)))})}const Ru=[{obj:Ye.castle,action:"fly",seg:3},{obj:Su,action:"fly",seg:0},{obj:bu,action:"fly",seg:1},{obj:Eu,action:"fly",seg:2},{obj:Tu,action:"works"}];Ru.forEach(({obj:i})=>{i.userData.interactive=!0});let jt=null;const o_=1.4,wa=2.6,a_=1.4,Vr=document.querySelector("#pin");let Gr=!1;function Gs(){Gr=!1,Vr.textContent="停留看细节"}Vr.onclick=()=>{if(jt){if(jt.seg===Ye.visit){if(jt.phase==="out")return;jt.backCam=ae.position.clone(),jt.backLook=Pn.clone(),jt.phase="out",jt.t=0,ec(),se.enabled=!1,Qs(),Gs();return}Gr?(Gs(),jt.phase==="hold"&&(jt.t=wa)):(Gr=!0,Vr.textContent="回到全景")}};function Cu(){ec(),Qs(),jt=null,Gs(),eo(),se.update()}document.querySelector("#home").onclick=Cu;addEventListener("keydown",i=>{i.key==="Escape"&&!Nn.classList.contains("open")&&Cu()});const Pn=new O;function Pu(i){if(Qn||eo(),Gs(),Nn.classList.contains("open"))return;const t=(jt==null?void 0:jt.seg)===Ye.visit;se.enabled&&ec(),Qs(),jt={seg:i===3?Ye.visit:an[i],phase:"in",t:0,fromCam:ae.position.clone(),fromCastle:t,fromLook:jt?Pn.clone():se.target.clone()},se.enabled=!1,mi&&(Ra(mi,!1),mi=null),i===3?(to(),Gr=!0,Vr.textContent="回到全景"):wu(i)}function c_(i){if(!jt)return;jt.t+=i;const t=jt.seg;if(jt.phase==="in"){const e=Vs(Math.min(jt.t/o_,1)),n=jt.fromCam.clone().lerp(t.cam,.5);n.y+=t===Ye.visit||jt.fromCastle?4.6:1,ae.position.copy(Ta(jt.fromCam,n,t.cam,e)),Pn.copy(jt.fromLook).lerp(t.look,e),ae.lookAt(Pn),e>=1&&(jt.t=0,t===Ye.visit?(jt.phase="inspect",xu()):jt.phase="hold")}else if(jt.phase==="inspect")se.update(),Pn.copy(se.target);else if(jt.phase==="hold")ae.position.copy(t.cam),Pn.copy(t.look),ae.lookAt(Pn),(Aa||Nn.classList.contains("open"))&&(jt.t=Math.min(jt.t,wa-.1)),!Gr&&jt.t>wa&&(jt.phase="out",jt.t=0,to());else{const e=Vs(Math.min(jt.t/a_,1)),n=jt.backCam??t.cam,r=n.clone().lerp(vn,.5);r.y+=t===Ye.visit?4.6:1,ae.position.copy(Ta(n,r,vn,e)),Pn.copy(jt.backLook??t.look).lerp(Qe,e),ae.lookAt(Pn),e>=1&&(jt=null,se.enabled=!0,ae.position.copy(vn),se.target.copy(Qe))}}const l_=[{el:document.querySelector('.mini-label[data-fly="0"]'),anchor:Su,off:new O(0,2.67,0)},{el:document.querySelector('.mini-label[data-fly="1"]'),anchor:bu,off:new O(0,3.21,0)},{el:document.querySelector('.mini-label[data-fly="2"]'),anchor:Eu,off:new O(.1,.65,0)}],yr=new O;function u_(){Vr.hidden=!jt||jt.phase==="out",document.body.classList.toggle("tour",!!jt||!Qn),l_.forEach(({el:i,anchor:t,off:e})=>{if(t.localToWorld(yr.copy(e)),yr.project(ae),yr.z>1){i.style.opacity="0";return}i.style.opacity="";const n=(yr.x*.5+.5)*innerWidth,r=i.dataset.fly==="2"?45:39;i.style.left=(n<0||n>innerWidth?n:Ge.clamp(n,r,innerWidth-r))+"px",i.style.top=(-yr.y*.5+.5)*innerHeight+"px"})}document.querySelectorAll("[data-fly]").forEach(i=>{i.addEventListener("click",t=>{t.stopPropagation(),Pu(Number(i.dataset.fly))})});const bl=new Xg,Tl=new xt;let mi=null,Er=null;function h_(i){let t=i;for(;t;){if(t.userData.interactive)return t;t=t.parent}return null}function Ra(i,t){if(i===Ye.castle){Ye.hoverCastle(t);return}i!==Tu&&i.scale.setScalar(t?1.027:1)}function Lu(i){Tl.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),bl.setFromCamera(Tl,ae);const t=bl.intersectObjects([yu,Ye.castle],!0).find(e=>e.object.isMesh);return t?h_(t.object):null}Oe.domElement.addEventListener("pointermove",i=>{if(!Qn||jt||i.buttons||i.pointerType==="touch")return;const t=Lu(i);t!==mi&&(mi&&Ra(mi,!1),mi=t,t&&Ra(t,!0),Oe.domElement.style.cursor=t?"pointer":"grab")});Oe.domElement.addEventListener("pointerdown",i=>{Er=i.isPrimary?[i.clientX,i.clientY]:null});Oe.domElement.addEventListener("pointerup",i=>{if(!Er||jt||!Qn)return;const t=Math.hypot(i.clientX-Er[0],i.clientY-Er[1]);if(Er=null,t>6)return;const e=Lu(i),n=Ru.find(r=>r.obj===e);(n==null?void 0:n.action)==="fly"?Pu(n.seg):(n==null?void 0:n.action)==="works"?Iu(0):n&&f_(n)});const Nn=document.getElementById("panel-mask"),Ws=document.getElementById("panel-body");function nc(){Nn.classList.remove("open"),Ws.innerHTML=""}function Iu(i=0){document.getElementById("panel-title").textContent="🎬 娜娜的 B 站作品集",document.getElementById("panel-sub").textContent="BILIBILI SHOWREEL · 点击即播",Du(i),Nn.classList.add("open");const t=document.getElementById("panel");t.style.animation="none",t.offsetWidth,t.style.animation=""}function Du(i){const t=Ds[i]||Ds[0],e=`https://player.bilibili.com/player.html?bvid=${t.bvid}&page=1&high_quality=1&danmaku=0`,n=`https://www.bilibili.com/video/${t.bvid}`;Ws.innerHTML=`<div class="bili-stage"><div class="bili-player-box"><iframe src="${e}" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; fullscreen"></iframe></div><div class="bili-meta"><div class="bili-meta-left"><span class="bili-badge ${t.upType==="claw"?"claw":""}">${t.up}</span><span class="bili-meta-title" title="${t.fullTitle}">${t.fullTitle}</span></div><a class="bili-open-btn" href="${n}" target="_blank" rel="noopener">去 B 站看原片 ↗</a></div></div><div class="works-grid">`+Ds.map((r,s)=>`<button class="work-card ${s===i?"active":""}" type="button" data-pick-work="${s}"><div class="work-thumb"><img src="${tc(r.id)}" alt="${r.title}" /><span class="w-play">${s===i?"PLAYING":"▶ 播放"}</span></div><div class="work-info"><span class="work-up ${r.upType==="claw"?"claw":""}">${r.up}</span><div class="work-name">${r.title}</div></div></button>`).join("")+"</div>",Ws.querySelectorAll("[data-pick-work]").forEach(r=>{r.addEventListener("click",()=>Du(Number(r.dataset.pickWork)))})}function f_(i){document.getElementById("panel-title").textContent=i.title,document.getElementById("panel-sub").textContent=i.sub,Ws.innerHTML=i.body,Nn.classList.add("open");const t=document.getElementById("panel");t.style.animation="none",t.offsetWidth,t.style.animation=""}document.getElementById("panel-close").onclick=nc;Nn.addEventListener("click",i=>{i.target===Nn&&nc()});addEventListener("keydown",i=>{i.key==="Escape"&&Nn.classList.contains("open")&&nc()});const Uu=document.getElementById("hint");Oe.domElement.addEventListener("pointerdown",()=>Uu.classList.add("hide"),{once:!0});setTimeout(()=>Uu.classList.add("hide"),8e3);const Al=new Wg;function Nu(){requestAnimationFrame(Nu);const i=Math.min(Al.getDelta(),.05),t=Al.elapsedTime;if(Mu.update(t),!Qn)if(Ts+=i,Ts<Sl)Hs.forEach(({c:e,delay:n})=>{const r=Math.min(Math.max((Ts-n)/.55,0),1);e.scale.setScalar(Math.max(1e-4,t_(r)))}),ae.position.copy(vn),ae.lookAt(Qe);else{Is||(Is=!0,Hs.forEach(({c:r})=>r.scale.setScalar(1)));const e=Ts-Sl,n=Math.floor(e/zo);if(n<an.length){const r=e-n*zo,s=an[n],o=n===0?vn:an[n-1].cam,a=n===0?Qe:an[n-1].look,c=Vs(Math.min(r/n_,1)),l=o.clone().lerp(s.cam,.5);l.y+=1,ae.position.copy(Ta(o,l,s.cam,c)),ae.lookAt(a.clone().lerp(s.look,c)),El(n,r)}else{const r=Vs(Math.min((e-an.length*zo)/i_,1)),s=an[an.length-1];ae.position.copy(s.cam.clone().lerp(vn,r)),ae.lookAt(s.look.clone().lerp(Qe,r)),El(-1,0),r>=1&&eo()}}if(c_(i),u_(),Qn&&!jt){const n=vn.distanceTo(Qe),r=ae.position.distanceTo(se.target),s=Ge.lerp(1.6,Qe.y,Ge.smoothstep(r,9,n));ae.position.y+=s-se.target.y,se.target.y=s,se.update()}Is&&Oe.shadowMap.autoUpdate&&(Oe.shadowMap.needsUpdate=!0,Oe.shadowMap.autoUpdate=!1),Ye.update(t),Oe.render(_i,ae)}Nu();addEventListener("resize",()=>{ae.aspect=innerWidth/innerHeight,ae.updateProjectionMatrix(),Oe.setSize(innerWidth,innerHeight),Au(),(jt==null?void 0:jt.phase)==="inspect"?xu():Qn&&!jt&&ae.position.copy(vn)});document.getElementById("loader").classList.add("hide");document.body.classList.add("ready");
