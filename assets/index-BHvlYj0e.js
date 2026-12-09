(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const pu=.4,Xl=1;class mu{target=[];cmd=[];targetStill=0;cmdStill=0;update(e,t,n,i){const r=(a,l)=>a.length===l.length&&a.every((h,c)=>Math.abs(h-l[c])<.002);if(this.targetStill=r(t,this.target)?this.targetStill+e:0,this.cmdStill=r(n,this.cmd)?this.cmdStill+e:0,r(t,this.target)||(this.target=t.slice()),r(n,this.cmd)||(this.cmd=n.slice()),i)return this.targetStill=0,!1;const o=t.every((a,l)=>Math.abs(a-(n[l]??a))<.01);return this.targetStill>=pu&&(o||this.targetStill>=Xl&&this.cmdStill>=Xl)}reset(){this.targetStill=this.cmdStill=0,this.target=[],this.cmd=[]}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ml="170",ds={ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gu=0,Yl=1,_u=2,Kh=1,Jh=2,Vn=3,Xn=0,Zt=1,Tn=2,mi=0,us=1,Kl=2,Jl=3,Zl=4,bu=5,Ii=100,vu=101,xu=102,yu=103,Mu=104,wu=200,Su=201,Eu=202,Tu=203,Aa=204,Ra=205,Au=206,Ru=207,Cu=208,Pu=209,Lu=210,Iu=211,Du=212,Nu=213,Uu=214,Ca=0,Pa=1,lo=2,_s=3,La=4,Ia=5,Da=6,Na=7,Zh=0,ku=1,Ou=2,gi=0,Fu=1,Bu=2,zu=3,Qh=4,Hu=5,Gu=6,Vu=7,Ql="attached",Wu="detached",ed=300,bs=301,vs=302,Ua=303,ka=304,_o=306,xs=1e3,fi=1001,co=1002,Qt=1003,td=1004,Ys=1005,hn=1006,Qr=1007,$n=1008,Yn=1009,nd=1010,id=1011,ir=1012,wl=1013,Ui=1014,Rn=1015,cr=1016,Sl=1017,El=1018,ys=1020,sd=35902,rd=1021,od=1022,_n=1023,ad=1024,ld=1025,fs=1026,Ms=1027,Tl=1028,Al=1029,cd=1030,Rl=1031,Cl=1033,eo=33776,to=33777,no=33778,io=33779,Oa=35840,Fa=35841,Ba=35842,za=35843,Ha=36196,Ga=37492,Va=37496,Wa=37808,$a=37809,qa=37810,ja=37811,Xa=37812,Ya=37813,Ka=37814,Ja=37815,Za=37816,Qa=37817,el=37818,tl=37819,nl=37820,il=37821,so=36492,sl=36494,rl=36495,hd=36283,ol=36284,al=36285,ll=36286,sr=2300,rr=2301,Io=2302,ec=2400,tc=2401,nc=2402,$u=2500,qu=0,dd=1,cl=2,ju=3200,Xu=3201,ud=0,Yu=1,ui="",zt="srgb",en="srgb-linear",bo="linear",bt="srgb",Gi=7680,ic=519,Ku=512,Ju=513,Zu=514,fd=515,Qu=516,ef=517,tf=518,nf=519,hl=35044,sc="300 es",qn=2e3,ho=2001;class Bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rc=1234567;const ps=Math.PI/180,ws=180/Math.PI;function Cn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[s&255]+$t[s>>8&255]+$t[s>>16&255]+$t[s>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function Vt(s,e,t){return Math.max(e,Math.min(t,s))}function Pl(s,e){return(s%e+e)%e}function sf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rf(s,e,t){return s!==e?(t-s)/(e-s):0}function er(s,e,t){return(1-t)*s+t*e}function of(s,e,t,n){return er(s,e,1-Math.exp(-t*n))}function af(s,e=1){return e-Math.abs(Pl(s,e*2)-e)}function lf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function cf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function hf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function df(s,e){return s+Math.random()*(e-s)}function uf(s){return s*(.5-Math.random())}function ff(s){s!==void 0&&(rc=s);let e=rc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pf(s){return s*ps}function mf(s){return s*ws}function gf(s){return(s&s-1)===0&&s!==0}function _f(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vf(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+n)/2),c=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*c,l*d,l*u,a*h);break;case"YZY":s.set(l*u,a*c,l*d,a*h);break;case"ZXZ":s.set(l*d,l*u,a*c,a*h);break;case"XZX":s.set(a*c,l*m,l*f,a*h);break;case"YXY":s.set(l*f,a*c,l*m,a*h);break;case"ZYZ":s.set(l*m,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const pd={DEG2RAD:ps,RAD2DEG:ws,generateUUID:Cn,clamp:Vt,euclideanModulo:Pl,mapLinear:sf,inverseLerp:rf,lerp:er,damp:of,pingpong:af,smoothstep:lf,smootherstep:cf,randInt:hf,randFloat:df,randFloatSpread:uf,seededRandom:ff,degToRad:pf,radToDeg:mf,isPowerOfTwo:gf,ceilPowerOfTwo:_f,floorPowerOfTwo:bf,setQuaternionFromProperEuler:vf,normalize:pt,denormalize:An};class Ce{constructor(e=0,t=0){Ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,n,i,r,o,a,l,h){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,h)}set(e,t,n,i,r,o,a,l,h){const c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],M=i[1],x=i[4],_=i[7],T=i[2],A=i[5],R=i[8];return r[0]=o*v+a*M+l*T,r[3]=o*g+a*x+l*A,r[6]=o*p+a*_+l*R,r[1]=h*v+c*M+d*T,r[4]=h*g+c*x+d*A,r[7]=h*p+c*_+d*R,r[2]=u*v+f*M+m*T,r[5]=u*g+f*x+m*A,r[8]=u*p+f*_+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-n*r*c+n*a*l+i*r*h-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=c*o-a*h,u=a*l-c*r,f=h*r-o*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(i*h-c*n)*v,e[2]=(a*n-i*o)*v,e[3]=u*v,e[4]=(c*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-h*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-i*h,i*l,-i*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Do.makeScale(e,t)),this}rotate(e){return this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Do=new Xe;function md(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xf(){const s=or("canvas");return s.style.display="block",s}const oc={};function Ks(s){s in oc||(oc[s]=!0,console.warn(s))}function yf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Mf(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wf(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const st={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?bo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ac=[.64,.33,.3,.6,.15,.06],lc=[.2126,.7152,.0722],cc=[.3127,.329],hc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[en]:{primaries:ac,whitePoint:cc,transfer:bo,toXYZ:hc,fromXYZ:dc,luminanceCoefficients:lc,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:ac,whitePoint:cc,transfer:bt,toXYZ:hc,fromXYZ:dc,luminanceCoefficients:lc,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});let Vi;class Sf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=or("canvas")),Vi.width=e.width,Vi.height=e.height;const n=Vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ef=0;class gd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(No(i[o].image)):r.push(No(i[o]))}else r=No(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function No(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tf=0;class Ut extends Bi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=fi,i=fi,r=hn,o=$n,a=_n,l=Yn,h=Ut.DEFAULT_ANISOTROPY,c=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Cn(),this.name="",this.source=new gd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=ed;Ut.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,i=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(h+1)/2,_=(f+1)/2,T=(p+1)/2,A=(c+u)/4,R=(d+v)/4,I=(m+g)/4;return x>_&&x>T?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=A/n,r=R/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=R/r,i=I/r),this.set(n,i,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-c)*(u-c));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-v)/M,this.z=(u-c)/M,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Af extends Bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ut(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new gd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends Af{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class _d extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rf extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],h=n[i+1],c=n[i+2],d=n[i+3];const u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(d!==v||l!==u||h!==f||c!==m){let g=1-a;const p=l*u+h*f+c*m+d*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,p*M);g=Math.sin(g*A)/T,a=Math.sin(a*A)/T}const _=a*M;if(l=l*g+u*_,h=h*g+f*_,c=c*g+m*_,d=d*g+v*_,g===1-a){const T=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=T,h*=T,c*=T,d*=T}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+c*d+l*f-h*u,e[t+1]=l*m+c*u+h*d-a*f,e[t+2]=h*m+c*f+a*u-l*d,e[t+3]=c*m-a*d-l*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=u*c*d+h*f*m,this._y=h*f*d-u*c*m,this._z=h*c*m+u*f*d,this._w=h*c*d-u*f*m;break;case"YXZ":this._x=u*c*d+h*f*m,this._y=h*f*d-u*c*m,this._z=h*c*m-u*f*d,this._w=h*c*d+u*f*m;break;case"ZXY":this._x=u*c*d-h*f*m,this._y=h*f*d+u*c*m,this._z=h*c*m+u*f*d,this._w=h*c*d-u*f*m;break;case"ZYX":this._x=u*c*d-h*f*m,this._y=h*f*d+u*c*m,this._z=h*c*m-u*f*d,this._w=h*c*d+u*f*m;break;case"YZX":this._x=u*c*d+h*f*m,this._y=h*f*d+u*c*m,this._z=h*c*m-u*f*d,this._w=h*c*d-u*f*m;break;case"XZY":this._x=u*c*d-h*f*m,this._y=h*f*d-u*c*m,this._z=h*c*m+u*f*d,this._w=h*c*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+h)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-h)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+o*a+i*h-r*l,this._y=i*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-i*a,this._w=o*c-n*a-i*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,a),d=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*i-a*n),c=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*h+o*d-a*c,this.y=n+l*c+a*h-r*d,this.z=i+l*d+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uo.copy(this).projectOnVector(e),this.sub(Uo)}reflect(e){return this.sub(Uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uo=new C,uc=new Nt;class Zn{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),gr.subVectors(this.max,ks),Wi.subVectors(e.a,ks),$i.subVectors(e.b,ks),qi.subVectors(e.c,ks),ii.subVectors($i,Wi),si.subVectors(qi,$i),Si.subVectors(Wi,qi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Si.z,Si.y,ii.z,0,-ii.x,si.z,0,-si.x,Si.z,0,-Si.x,-ii.y,ii.x,0,-si.y,si.x,0,-Si.y,Si.x,0];return!ko(t,Wi,$i,qi,gr)||(t=[1,0,0,0,1,0,0,0,1],!ko(t,Wi,$i,qi,gr))?!1:(_r.crossVectors(ii,si),t=[_r.x,_r.y,_r.z],ko(t,Wi,$i,qi,gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const On=[new C,new C,new C,new C,new C,new C,new C,new C],wn=new C,mr=new Zn,Wi=new C,$i=new C,qi=new C,ii=new C,si=new C,Si=new C,ks=new C,gr=new C,_r=new C,Ei=new C;function ko(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ei.fromArray(s,r);const a=i.x*Math.abs(Ei.x)+i.y*Math.abs(Ei.y)+i.z*Math.abs(Ei.z),l=e.dot(Ei),h=t.dot(Ei),c=n.dot(Ei);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}const Cf=new Zn,Os=new C,Oo=new C;class Nn{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Cf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);const t=Os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Os,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(Oo)),this.expandByPoint(Os.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new C,Fo=new C,br=new C,ri=new C,Bo=new C,vr=new C,zo=new C;class hr{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Fo.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Fo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(br),a=ri.dot(this.direction),l=-ri.dot(br),h=ri.lengthSq(),c=Math.abs(1-o*o);let d,u,f,m;if(c>0)if(d=o*l-a,u=o*a-l,m=r*c,d>=0)if(u>=-m)if(u<=m){const v=1/c;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+h}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fo).addScaledVector(br,u),f}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,i=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,i=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,o=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,o=(e.min.y-u.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,i,r){Bo.subVectors(t,e),vr.subVectors(n,e),zo.crossVectors(Bo,vr);let o=this.direction.dot(zo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,e);const l=a*this.direction.dot(vr.crossVectors(ri,vr));if(l<0)return null;const h=a*this.direction.dot(Bo.cross(ri));if(h<0||l+h>o)return null;const c=-a*ri.dot(zo);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oe{constructor(e,t,n,i,r,o,a,l,h,c,d,u,f,m,v,g){Oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,h,c,d,u,f,m,v,g)}set(e,t,n,i,r,o,a,l,h,c,d,u,f,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),o=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*c,f=o*d,m=a*c,v=a*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+m*h,t[5]=u-v*h,t[9]=-a*l,t[2]=v-u*h,t[6]=m+f*h,t[10]=o*l}else if(e.order==="YXZ"){const u=l*c,f=l*d,m=h*c,v=h*d;t[0]=u+v*a,t[4]=m*a-f,t[8]=o*h,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=f*a-m,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*c,f=l*d,m=h*c,v=h*d;t[0]=u-v*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*c,t[9]=v-u*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*c,f=o*d,m=a*c,v=a*d;t[0]=l*c,t[4]=m*h-f,t[8]=u*h+v,t[1]=l*d,t[5]=v*h+u,t[9]=f*h-m,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*h,m=a*l,v=a*h;t[0]=l*c,t[4]=v-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=f*d+m,t[10]=u-v*d}else if(e.order==="XZY"){const u=o*l,f=o*h,m=a*l,v=a*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+v,t[5]=o*c,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*c,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,Lf)}lookAt(e,t,n){const i=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),oi.crossVectors(n,on),oi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),oi.crossVectors(n,on)),oi.normalize(),xr.crossVectors(on,oi),i[0]=oi.x,i[4]=xr.x,i[8]=on.x,i[1]=oi.y,i[5]=xr.y,i[9]=on.y,i[2]=oi.z,i[6]=xr.z,i[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],M=n[3],x=n[7],_=n[11],T=n[15],A=i[0],R=i[4],I=i[8],w=i[12],y=i[1],P=i[5],H=i[9],z=i[13],j=i[2],K=i[6],X=i[10],q=i[14],Y=i[3],he=i[7],se=i[11],be=i[15];return r[0]=o*A+a*y+l*j+h*Y,r[4]=o*R+a*P+l*K+h*he,r[8]=o*I+a*H+l*X+h*se,r[12]=o*w+a*z+l*q+h*be,r[1]=c*A+d*y+u*j+f*Y,r[5]=c*R+d*P+u*K+f*he,r[9]=c*I+d*H+u*X+f*se,r[13]=c*w+d*z+u*q+f*be,r[2]=m*A+v*y+g*j+p*Y,r[6]=m*R+v*P+g*K+p*he,r[10]=m*I+v*H+g*X+p*se,r[14]=m*w+v*z+g*q+p*be,r[3]=M*A+x*y+_*j+T*Y,r[7]=M*R+x*P+_*K+T*he,r[11]=M*I+x*H+_*X+T*se,r[15]=M*w+x*z+_*q+T*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*l*d-i*h*d-r*a*u+n*h*u+i*a*f-n*l*f)+v*(+t*l*f-t*h*u+r*o*u-i*o*f+i*h*c-r*l*c)+g*(+t*h*d-t*a*f-r*o*d+n*o*f+r*a*c-n*h*c)+p*(-i*a*c-t*l*d+t*a*u+i*o*d-n*o*u+n*l*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],M=d*g*h-v*u*h+v*l*f-a*g*f-d*l*p+a*u*p,x=m*u*h-c*g*h-m*l*f+o*g*f+c*l*p-o*u*p,_=c*v*h-m*d*h+m*a*f-o*v*f-c*a*p+o*d*p,T=m*d*l-c*v*l-m*a*u+o*v*u+c*a*g-o*d*g,A=t*M+n*x+i*_+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=M*R,e[1]=(v*u*r-d*g*r-v*i*f+n*g*f+d*i*p-n*u*p)*R,e[2]=(a*g*r-v*l*r+v*i*h-n*g*h-a*i*p+n*l*p)*R,e[3]=(d*l*r-a*u*r-d*i*h+n*u*h+a*i*f-n*l*f)*R,e[4]=x*R,e[5]=(c*g*r-m*u*r+m*i*f-t*g*f-c*i*p+t*u*p)*R,e[6]=(m*l*r-o*g*r-m*i*h+t*g*h+o*i*p-t*l*p)*R,e[7]=(o*u*r-c*l*r+c*i*h-t*u*h-o*i*f+t*l*f)*R,e[8]=_*R,e[9]=(m*d*r-c*v*r-m*n*f+t*v*f+c*n*p-t*d*p)*R,e[10]=(o*v*r-m*a*r+m*n*h-t*v*h-o*n*p+t*a*p)*R,e[11]=(c*a*r-o*d*r-c*n*h+t*d*h+o*n*f-t*a*f)*R,e[12]=T*R,e[13]=(c*v*i-m*d*i+m*n*u-t*v*u-c*n*g+t*d*g)*R,e[14]=(m*a*i-o*v*i-m*n*l+t*v*l+o*n*g-t*a*g)*R,e[15]=(o*d*i-c*a*i+c*n*l-t*d*l-o*n*u+t*a*u)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*o,0,h*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,d=a+a,u=r*h,f=r*c,m=r*d,v=o*c,g=o*d,p=a*d,M=l*h,x=l*c,_=l*d,T=n.x,A=n.y,R=n.z;return i[0]=(1-(v+p))*T,i[1]=(f+_)*T,i[2]=(m-x)*T,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(u+p))*A,i[6]=(g+M)*A,i[7]=0,i[8]=(m+x)*R,i[9]=(g-M)*R,i[10]=(1-(u+v))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ji.set(i[0],i[1],i[2]).length();const o=ji.set(i[4],i[5],i[6]).length(),a=ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);const h=1/r,c=1/o,d=1/a;return Sn.elements[0]*=h,Sn.elements[1]*=h,Sn.elements[2]*=h,Sn.elements[4]*=c,Sn.elements[5]*=c,Sn.elements[6]*=c,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=qn){const l=this.elements,h=2*r/(t-e),c=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,m;if(a===qn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ho)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=qn){const l=this.elements,h=1/(t-e),c=1/(n-i),d=1/(o-r),u=(t+e)*h,f=(n+i)*c;let m,v;if(a===qn)m=(o+r)*d,v=-2*d;else if(a===ho)m=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ji=new C,Sn=new Oe,Pf=new C(0,0,0),Lf=new C(1,1,1),oi=new C,xr=new C,on=new C,fc=new Oe,pc=new Nt;class bn{constructor(e=0,t=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],h=i[5],c=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pc.setFromEuler(this),this.setFromQuaternion(pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class bd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let If=0;const mc=new C,Xi=new Nt,Bn=new Oe,yr=new C,Fs=new C,Df=new C,Nf=new Nt,gc=new C(1,0,0),_c=new C(0,1,0),bc=new C(0,0,1),vc={type:"added"},Uf={type:"removed"},Yi={type:"childadded",child:null},Ho={type:"childremoved",child:null};class Mt extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new C,t=new bn,n=new Nt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Xe}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(gc,e)}rotateY(e){return this.rotateOnAxis(_c,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return mc.copy(e).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gc,e)}translateY(e){return this.translateOnAxis(_c,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Fs,yr,this.up):Bn.lookAt(yr,Fs,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),Xi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uf),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,Df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const h in a){const c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Mt.DEFAULT_UP=new C(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new C,zn=new C,Go=new C,Hn=new C,Ki=new C,Ji=new C,xc=new C,Vo=new C,Wo=new C,$o=new C,qo=new dt,jo=new dt,Xo=new dt;class cn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){En.subVectors(i,t),zn.subVectors(n,t),Go.subVectors(e,t);const o=En.dot(En),a=En.dot(zn),l=En.dot(Go),h=zn.dot(zn),c=zn.dot(Go),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(h*l-a*c)*u,m=(o*c-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return qo.setScalar(0),jo.setScalar(0),Xo.setScalar(0),qo.fromBufferAttribute(e,t),jo.fromBufferAttribute(e,n),Xo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(qo,r.x),o.addScaledVector(jo,r.y),o.addScaledVector(Xo,r.z),o}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),zn.subVectors(e,t),En.cross(zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),En.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return cn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ki.subVectors(i,n),Ji.subVectors(r,n),Vo.subVectors(e,n);const l=Ki.dot(Vo),h=Ji.dot(Vo);if(l<=0&&h<=0)return t.copy(n);Wo.subVectors(e,i);const c=Ki.dot(Wo),d=Ji.dot(Wo);if(c>=0&&d<=c)return t.copy(i);const u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(n).addScaledVector(Ki,o);$o.subVectors(e,r);const f=Ki.dot($o),m=Ji.dot($o);if(m>=0&&f<=m)return t.copy(r);const v=f*h-l*m;if(v<=0&&h>=0&&m<=0)return a=h/(h-m),t.copy(n).addScaledVector(Ji,a);const g=c*m-f*d;if(g<=0&&d-c>=0&&f-m>=0)return xc.subVectors(r,i),a=(d-c)/(d-c+(f-m)),t.copy(i).addScaledVector(xc,a);const p=1/(g+v+u);return o=v*p,a=u*p,t.copy(n).addScaledVector(Ki,o).addScaledVector(Ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Yo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Pl(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yo(o,r,e+1/3),this.g=Yo(o,r,e),this.b=Yo(o,r,e-1/3)}return st.toWorkingColorSpace(this,i),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return st.fromWorkingColorSpace(qt.copy(this),e),Math.round(Vt(qt.r*255,0,255))*65536+Math.round(Vt(qt.g*255,0,255))*256+Math.round(Vt(qt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(qt.copy(this),t);const n=qt.r,i=qt.g,r=qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,h;const c=(a+o)/2;if(a===o)l=0,h=0;else{const d=o-a;switch(h=c<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=zt){st.fromWorkingColorSpace(qt.copy(this),e);const t=qt.r,n=qt.g,i=qt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Mr);const n=er(ai.h,Mr.h,t),i=er(ai.s,Mr.s,t),r=er(ai.l,Mr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new ke;ke.NAMES=vd;let kf=0;class Pn extends Bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Cn(),this.name="",this.blending=us,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dn extends Pn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new C,wr=new Ce;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}}class xd extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yd extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ct extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Of=0;const mn=new Oe,Ko=new Mt,Zi=new C,an=new Zn,Bs=new Zn,Bt=new C;class Gt extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?yd:xd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(an.min,Bs.min),an.expandByPoint(Bt),Bt.addVectors(an.max,Bs.max),an.expandByPoint(Bt)):(an.expandByPoint(Bs.min),an.expandByPoint(Bs.max))}an.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Bt.fromBufferAttribute(a,h),l&&(Zi.fromBufferAttribute(e,h),Bt.add(Zi)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new C,l[I]=new C;const h=new C,c=new C,d=new C,u=new Ce,f=new Ce,m=new Ce,v=new C,g=new C;function p(I,w,y){h.fromBufferAttribute(n,I),c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),c.sub(h),d.sub(h),f.sub(u),m.sub(u);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(v.copy(c).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(P),a[I].add(v),a[w].add(v),a[y].add(v),l[I].add(g),l[w].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,w=M.length;I<w;++I){const y=M[I],P=y.start,H=y.count;for(let z=P,j=P+H;z<j;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const x=new C,_=new C,T=new C,A=new C;function R(I){T.fromBufferAttribute(i,I),A.copy(T);const w=a[I];x.copy(w),x.sub(T.multiplyScalar(T.dot(w))).normalize(),_.crossVectors(A,w);const P=_.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,P)}for(let I=0,w=M.length;I<w;++I){const y=M[I],P=y.start,H=y.count;for(let z=P,j=P+H;z<j;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new C,r=new C,o=new C,a=new C,l=new C,h=new C,c=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),c.subVectors(o,r),d.subVectors(i,r),c.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),a.add(c),l.add(c),h.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),c.subVectors(o,r),d.subVectors(i,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){const h=a.array,c=a.itemSize,d=a.normalized,u=new h.constructor(l.length*c);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*c;for(let p=0;p<c;p++)u[m++]=h[f++]}return new Ht(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],h=e(l,n);t.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const l=[],h=r[a];for(let c=0,d=h.length;c<d;c++){const u=h[c],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){const f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(i[l]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(t))}const r=e.morphAttributes;for(const h in r){const c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,c=o.length;h<c;h++){const d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yc=new Oe,Ti=new hr,Sr=new Nn,Mc=new C,Er=new C,Tr=new C,Ar=new C,Jo=new C,Rr=new C,wc=new C,Cr=new C;class tt extends Mt{constructor(e=new Gt,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Rr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=a[l],d=r[l];c!==0&&(Jo.fromBufferAttribute(d,e),o?Rr.addScaledVector(Jo,c):Rr.addScaledVector(Jo.sub(t),c))}t.add(Rr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(Sr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Sr,Mc)===null||Ti.origin.distanceToSquared(Mc)>(e.far-e.near)**2))&&(yc.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(yc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,T=x;_<T;_+=3){const A=a.getX(_),R=a.getX(_+1),I=a.getX(_+2);i=Pr(this,p,e,n,h,c,d,A,R,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const M=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);i=Pr(this,o,e,n,h,c,d,M,x,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,T=x;_<T;_+=3){const A=_,R=_+1,I=_+2;i=Pr(this,p,e,n,h,c,d,A,R,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const M=g,x=g+1,_=g+2;i=Pr(this,o,e,n,h,c,d,M,x,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Ff(s,e,t,n,i,r,o,a){let l;if(e.side===Zt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Xn,a),l===null)return null;Cr.copy(a),Cr.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(Cr);return h<t.near||h>t.far?null:{distance:h,point:Cr.clone(),object:s}}function Pr(s,e,t,n,i,r,o,a,l,h){s.getVertexPosition(a,Er),s.getVertexPosition(l,Tr),s.getVertexPosition(h,Ar);const c=Ff(s,e,t,n,Er,Tr,Ar,wc);if(c){const d=new C;cn.getBarycoord(wc,Er,Tr,Ar,d),i&&(c.uv=cn.getInterpolatedAttribute(i,a,l,h,d,new Ce)),r&&(c.uv1=cn.getInterpolatedAttribute(r,a,l,h,d,new Ce)),o&&(c.normal=cn.getInterpolatedAttribute(o,a,l,h,d,new C),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a,b:l,c:h,normal:new C,materialIndex:0};cn.getNormal(Er,Tr,Ar,u.normal),c.face=u,c.barycoord=d}return c}class Kn extends Gt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],h=[],c=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(d,2));function m(v,g,p,M,x,_,T,A,R,I,w){const y=_/R,P=T/I,H=_/2,z=T/2,j=A/2,K=R+1,X=I+1;let q=0,Y=0;const he=new C;for(let se=0;se<X;se++){const be=se*P-z;for(let Fe=0;Fe<K;Fe++){const We=Fe*y-H;he[v]=We*M,he[g]=be*x,he[p]=j,h.push(he.x,he.y,he.z),he[v]=0,he[g]=0,he[p]=A>0?1:-1,c.push(he.x,he.y,he.z),d.push(Fe/R),d.push(1-se/I),q+=1}}for(let se=0;se<I;se++)for(let be=0;be<R;be++){const Fe=u+be+K*se,We=u+be+K*(se+1),Z=u+(be+1)+K*(se+1),re=u+(be+1)+K*se;l.push(Fe,We,re),l.push(We,Z,re),Y+=6}a.addGroup(f,Y,w),f+=Y,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ss(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Kt(s){const e={};for(let t=0;t<s.length;t++){const n=Ss(s[t]);for(const i in n)e[i]=n[i]}return e}function Bf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Md(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const zf={clone:Ss,merge:Kt};var Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends Pn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class wd extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new C,Sc=new Ce,Ec=new Ce;class Jt extends wd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,Ec),t.subVectors(Ec,Sc)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ps*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/h,i*=o.width/l,n*=o.height/h}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qi=-90,es=1;class Vf extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Jt(Qi,es,e,t);i.layers=this.layers,this.add(i);const r=new Jt(Qi,es,e,t);r.layers=this.layers,this.add(r);const o=new Jt(Qi,es,e,t);o.layers=this.layers,this.add(o);const a=new Jt(Qi,es,e,t);a.layers=this.layers,this.add(a);const l=new Jt(Qi,es,e,t);l.layers=this.layers,this.add(l);const h=new Jt(Qi,es,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const h of t)this.remove(h);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Sd extends Ut{constructor(e,t,n,i,r,o,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:bs,super(e,t,n,i,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wf extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sd(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Kn(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:mi});r.uniforms.tEquirect.value=t;const o=new tt(i,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=hn),new Vf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Zo=new C,$f=new C,qf=new Xe;class di{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Zo.subVectors(n,t).cross($f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Zo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qf.getNormalMatrix(e),i=this.coplanarPoint(Zo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new Nn,Lr=new C;class Ll{constructor(e=new di,t=new di,n=new di,i=new di,r=new di,o=new di){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],h=i[4],c=i[5],d=i[6],u=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],M=i[13],x=i[14],_=i[15];if(n[0].setComponents(l-r,u-h,g-f,_-p).normalize(),n[1].setComponents(l+r,u+h,g+f,_+p).normalize(),n[2].setComponents(l+o,u+c,g+m,_+M).normalize(),n[3].setComponents(l-o,u-c,g-m,_-M).normalize(),n[4].setComponents(l-a,u-d,g-v,_-x).normalize(),t===qn)n[5].setComponents(l+a,u+d,g+v,_+x).normalize();else if(t===ho)n[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Lr.x=i.normal.x>0?e.max.x:e.min.x,Lr.y=i.normal.y>0?e.max.y:e.min.y,Lr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ed(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function jf(s){const e=new WeakMap;function t(a,l){const h=a.array,c=a.usage,d=h.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,h){const c=l.array,d=l.updateRanges;if(s.bindBuffer(h,a),d.length===0)s.bufferSubData(h,0,c);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];s.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:i,remove:r,update:o}}class Oi extends Gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,d=e/a,u=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<c;p++){const M=p*u-o;for(let x=0;x<h;x++){const _=x*d-r;m.push(_,-M,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const x=M+h*p,_=M+h*(p+1),T=M+1+h*(p+1),A=M+1+h*p;f.push(x,_,A),f.push(_,T,A)}this.setIndex(f),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.width,e.height,e.widthSegments,e.heightSegments)}}var Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yf=`#ifdef USE_ALPHAHASH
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
#endif`,Kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ap=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vp=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,qp=`struct PhysicalMaterial {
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
}`,jp=`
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Im=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,fg=`#define NORMAL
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
}`,pg=`#define NORMAL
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
}`,mg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,vg=`#define TOON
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
}`,xg=`#define TOON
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
}`,yg=`uniform float size;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Xf,alphahash_pars_fragment:Yf,alphamap_fragment:Kf,alphamap_pars_fragment:Jf,alphatest_fragment:Zf,alphatest_pars_fragment:Qf,aomap_fragment:ep,aomap_pars_fragment:tp,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:op,iridescence_fragment:ap,bumpmap_pars_fragment:lp,clipping_planes_fragment:cp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:dp,clipping_planes_vertex:up,color_fragment:fp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:_p,cube_uv_reflection_fragment:bp,defaultnormal_vertex:vp,displacementmap_pars_vertex:xp,displacementmap_vertex:yp,emissivemap_fragment:Mp,emissivemap_pars_fragment:wp,colorspace_fragment:Sp,colorspace_pars_fragment:Ep,envmap_fragment:Tp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Rp,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:zp,envmap_vertex:Pp,fog_vertex:Lp,fog_pars_vertex:Ip,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Up,lightmap_pars_fragment:kp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:Fp,lights_pars_begin:Bp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Wp,lights_physical_fragment:$p,lights_physical_pars_fragment:qp,lights_fragment_begin:jp,lights_fragment_maps:Xp,lights_fragment_end:Yp,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Qp,map_fragment:em,map_pars_fragment:tm,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:om,morphcolor_vertex:am,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:hm,normal_fragment_begin:dm,normal_fragment_maps:um,normal_pars_fragment:fm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:vm,iridescence_pars_fragment:xm,opaque_fragment:ym,packing:Mm,premultiplied_alpha_fragment:wm,project_vertex:Sm,dithering_fragment:Em,dithering_pars_fragment:Tm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Im,skinbase_vertex:Dm,skinning_pars_vertex:Nm,skinning_vertex:Um,skinnormal_vertex:km,specularmap_fragment:Om,specularmap_pars_fragment:Fm,tonemapping_fragment:Bm,tonemapping_pars_fragment:zm,transmission_fragment:Hm,transmission_pars_fragment:Gm,uv_pars_fragment:Vm,uv_pars_vertex:Wm,uv_vertex:$m,worldpos_vertex:qm,background_vert:jm,background_frag:Xm,backgroundCube_vert:Ym,backgroundCube_frag:Km,cube_vert:Jm,cube_frag:Zm,depth_vert:Qm,depth_frag:eg,distanceRGBA_vert:tg,distanceRGBA_frag:ng,equirect_vert:ig,equirect_frag:sg,linedashed_vert:rg,linedashed_frag:og,meshbasic_vert:ag,meshbasic_frag:lg,meshlambert_vert:cg,meshlambert_frag:hg,meshmatcap_vert:dg,meshmatcap_frag:ug,meshnormal_vert:fg,meshnormal_frag:pg,meshphong_vert:mg,meshphong_frag:gg,meshphysical_vert:_g,meshphysical_frag:bg,meshtoon_vert:vg,meshtoon_frag:xg,points_vert:yg,points_frag:Mg,shadow_vert:wg,shadow_frag:Sg,sprite_vert:Eg,sprite_frag:Tg},me={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Dn={basic:{uniforms:Kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Kt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Kt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Kt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Kt([me.points,me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Kt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Kt([me.common,me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Kt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Kt([me.sprite,me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Kt([me.common,me.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Kt([me.lights,me.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Dn.physical={uniforms:Kt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Ir={r:0,b:0,g:0},Ri=new bn,Ag=new Oe;function Rg(s,e,t,n,i,r,o){const a=new ke(0);let l=r===!0?0:1,h,c,d=null,u=0,f=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1;const _=m(M);_===null?p(a,l):_&&_.isColor&&(p(_,1),x=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,x){const _=m(x);_&&(_.isCubeTexture||_.mapping===_o)?(c===void 0&&(c=new tt(new Kn(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Ss(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ri.copy(x.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(Ri)),c.material.toneMapped=st.getTransfer(_.colorSpace)!==bt,(d!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new tt(new Oi(2,2),new bi({name:"BackgroundMaterial",uniforms:Ss(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=st.getTransfer(_.colorSpace)!==bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function p(M,x){M.getRGB(Ir,Md(s)),n.buffers.color.setClear(Ir.r,Ir.g,Ir.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:g}}function Cg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(y,P,H,z,j){let K=!1;const X=d(z,H,P);r!==X&&(r=X,h(r.object)),K=f(y,z,H,j),K&&m(y,z,H,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(y,P,H,z),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return s.createVertexArray()}function h(y){return s.bindVertexArray(y)}function c(y){return s.deleteVertexArray(y)}function d(y,P,H){const z=H.wireframe===!0;let j=n[y.id];j===void 0&&(j={},n[y.id]=j);let K=j[P.id];K===void 0&&(K={},j[P.id]=K);let X=K[z];return X===void 0&&(X=u(l()),K[z]=X),X}function u(y){const P=[],H=[],z=[];for(let j=0;j<t;j++)P[j]=0,H[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,P,H,z){const j=r.attributes,K=P.attributes;let X=0;const q=H.getAttributes();for(const Y in q)if(q[Y].location>=0){const se=j[Y];let be=K[Y];if(be===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(be=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(be=y.instanceColor)),se===void 0||se.attribute!==be||be&&se.data!==be.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function m(y,P,H,z){const j={},K=P.attributes;let X=0;const q=H.getAttributes();for(const Y in q)if(q[Y].location>=0){let se=K[Y];se===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(se=y.instanceColor));const be={};be.attribute=se,se&&se.data&&(be.data=se.data),j[Y]=be,X++}r.attributes=j,r.attributesNum=X,r.index=z}function v(){const y=r.newAttributes;for(let P=0,H=y.length;P<H;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){const H=r.newAttributes,z=r.enabledAttributes,j=r.attributeDivisors;H[y]=1,z[y]===0&&(s.enableVertexAttribArray(y),z[y]=1),j[y]!==P&&(s.vertexAttribDivisor(y,P),j[y]=P)}function M(){const y=r.newAttributes,P=r.enabledAttributes;for(let H=0,z=P.length;H<z;H++)P[H]!==y[H]&&(s.disableVertexAttribArray(H),P[H]=0)}function x(y,P,H,z,j,K,X){X===!0?s.vertexAttribIPointer(y,P,H,j,K):s.vertexAttribPointer(y,P,H,z,j,K)}function _(y,P,H,z){v();const j=z.attributes,K=H.getAttributes(),X=P.defaultAttributeValues;for(const q in K){const Y=K[q];if(Y.location>=0){let he=j[q];if(he===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),he!==void 0){const se=he.normalized,be=he.itemSize,Fe=e.get(he);if(Fe===void 0)continue;const We=Fe.buffer,Z=Fe.type,re=Fe.bytesPerElement,ye=Z===s.INT||Z===s.UNSIGNED_INT||he.gpuType===wl;if(he.isInterleavedBufferAttribute){const ue=he.data,Ne=ue.stride,He=he.offset;if(ue.isInstancedInterleavedBuffer){for(let Ge=0;Ge<Y.locationSize;Ge++)p(Y.location+Ge,ue.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ge=0;Ge<Y.locationSize;Ge++)g(Y.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,We);for(let Ge=0;Ge<Y.locationSize;Ge++)x(Y.location+Ge,be/Y.locationSize,Z,se,Ne*re,(He+be/Y.locationSize*Ge)*re,ye)}else{if(he.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)p(Y.location+ue,he.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ue=0;ue<Y.locationSize;ue++)g(Y.location+ue);s.bindBuffer(s.ARRAY_BUFFER,We);for(let ue=0;ue<Y.locationSize;ue++)x(Y.location+ue,be/Y.locationSize,Z,se,be*re,be/Y.locationSize*ue*re,ye)}}else if(X!==void 0){const se=X[q];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(Y.location,se);break;case 3:s.vertexAttrib3fv(Y.location,se);break;case 4:s.vertexAttrib4fv(Y.location,se);break;default:s.vertexAttrib1fv(Y.location,se)}}}}M()}function T(){I();for(const y in n){const P=n[y];for(const H in P){const z=P[H];for(const j in z)c(z[j].object),delete z[j];delete P[H]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const H in P){const z=P[H];for(const j in z)c(z[j].object),delete z[j];delete P[H]}delete n[y.id]}function R(y){for(const P in n){const H=n[P];if(H[y.id]===void 0)continue;const z=H[y.id];for(const j in z)c(z[j].object),delete z[j];delete H[y.id]}}function I(){w(),o=!0,r!==i&&(r=i,h(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Pg(s,e,t){let n;function i(h){n=h}function r(h,c){s.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,d){d!==0&&(s.drawArraysInstanced(n,h,c,d),t.update(c,n,d))}function a(h,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let f=0;for(let m=0;m<d;m++)f+=c[m];t.update(f,n,1)}function l(h,c,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)o(h[m],c[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=c[v]*u[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==_n&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Yn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Rn&&!I)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function Ig(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new di,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?c(null):h();else{const M=r?0:n,x=M*4;let _=p.clippingState||null;l.value=_,_=c(m,u,x,f);for(let T=0;T!==x;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,u,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(d[x]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Dg(s){let e=new WeakMap;function t(o,a){return a===Ua?o.mapping=bs:a===ka&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ua||a===ka)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const h=new Wf(l.height);return h.fromEquirectangularTexture(s,o),e.set(o,h),o.addEventListener("dispose",i),t(h.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Il extends wd{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const hs=4,Tc=[.125,.215,.35,.446,.526,.582],Di=20,Qo=new Il,Ac=new ke;let ea=null,ta=0,na=0,ia=!1;const Li=(1+Math.sqrt(5))/2,ts=1/Li,Rc=[new C(-Li,ts,0),new C(Li,ts,0),new C(-ts,0,Li),new C(ts,0,Li),new C(0,Li,-ts),new C(0,Li,ts),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class dl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ea=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ea,ta,na),this._renderer.xr.enabled=ia,e.scissorTest=!1,Dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ea=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:cr,format:_n,colorSpace:en,depthBuffer:!1},i=Cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ng(r)),this._blurMaterial=Ug(r,e,t)}return i}_compileMaterial(e){const t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Qo)}_sceneToCubeUV(e,t,n,i){const a=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(Ac),c.toneMapping=gi,c.autoClear=!1;const f=new dn({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new tt(new Kn,f);let v=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(Ac),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));const x=this._cubeSize;Dr(i,M*x,p>2?x:0,x,x),c.setRenderTarget(i),v&&c.render(m,a),c.render(e,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===bs||e.mapping===vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Dr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Qo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rc[(i-r-1)%Rc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new tt(this._lodPlanes[i],h),u=h.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Di-1),v=r/m,g=isFinite(r)?1+Math.floor(c*v):Di;g>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Di}`);const p=[];let M=0;for(let R=0;R<Di;++R){const I=R/v,w=Math.exp(-I*I/2);p.push(w),R===0?M+=w:R<g&&(M+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-n;const _=this._sizeLods[i],T=3*_*(i>x-hs?i-x+hs:0),A=4*(this._cubeSize-_);Dr(t,T,A,3*_,2*_),l.setRenderTarget(t),l.render(d,Qo)}}function Ng(s){const e=[],t=[],n=[];let i=s;const r=s-hs+1+Tc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-hs?l=Tc[o-s+hs-1]:o===0&&(l=0),n.push(l);const h=1/(a-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,m=6,v=3,g=2,p=1,M=new Float32Array(v*m*f),x=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,I=A>2?0:-1,w=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];M.set(w,v*m*A),x.set(u,g*m*A);const y=[A,A,A,A,A,A];_.set(y,p*m*A)}const T=new Gt;T.setAttribute("position",new Ht(M,v)),T.setAttribute("uv",new Ht(x,g)),T.setAttribute("faceIndex",new Ht(_,p)),e.push(T),i>hs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cc(s,e,t){const n=new ki(s,e,t);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ug(s,e,t){const n=new Float32Array(Di),i=new C(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Pc(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Lc(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function kg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,h=l===Ua||l===ka,c=l===bs||l===vs;if(h||c){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new dl(s)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return h&&f&&f.height>0||c&&f&&i(f)?(t===null&&(t=new dl(s)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0;const h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){const l=a.target;l.removeEventListener("dispose",r);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Og(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ks("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fg(s,e,t,n){const i={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}u.removeEventListener("dispose",o),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const m in u)e.update(u[m],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],s.ARRAY_BUFFER)}}function h(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,_=M.length;x<_;x+=3){const T=M[x+0],A=M[x+1],R=M[x+2];u.push(T,A,A,R,R,T)}}else if(m!==void 0){const M=m.array;v=m.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const T=x+0,A=x+1,R=x+2;u.push(T,A,A,R,R,T)}}else return;const g=new(md(u)?yd:xd)(u,1);g.version=v;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function c(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:c}}function Bg(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),t.update(f,n,1)}function h(u,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,u*o,m),t.update(f,n,m))}function c(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)h(u[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*v[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function zg(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Hg(s,e,t){const n=new WeakMap,i=new dt;function r(o,a,l){const h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let T=a.attributes.position.count*_,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const R=new Float32Array(T*A*4*d),I=new _d(R,T,A,d);I.type=Rn,I.needsUpdate=!0;const w=_*4;for(let P=0;P<d;P++){const H=p[P],z=M[P],j=x[P],K=T*A*4*P;for(let X=0;X<H.count;X++){const q=X*w;m===!0&&(i.fromBufferAttribute(H,X),R[K+q+0]=i.x,R[K+q+1]=i.y,R[K+q+2]=i.z,R[K+q+3]=0),v===!0&&(i.fromBufferAttribute(z,X),R[K+q+4]=i.x,R[K+q+5]=i.y,R[K+q+6]=i.z,R[K+q+7]=0),g===!0&&(i.fromBufferAttribute(j,X),R[K+q+8]=i.x,R[K+q+9]=i.y,R[K+q+10]=i.z,R[K+q+11]=j.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new Ce(T,A)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<h.length;g++)m+=h[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Gg(s,e,t,n){let i=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,d=e.get(l,c);if(i.get(d)!==h&&(e.update(d),i.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==h&&(u.update(),i.set(u,h))}return d}function o(){i=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}class Td extends Ut{constructor(e,t,n,i,r,o,a,l,h,c=fs){if(c!==fs&&c!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===fs&&(n=Ui),n===void 0&&c===Ms&&(n=ys),super(null,i,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ad=new Ut,Ic=new Td(1,1),Rd=new _d,Cd=new Rf,Pd=new Sd,Dc=[],Nc=[],Uc=new Float32Array(16),kc=new Float32Array(9),Oc=new Float32Array(4);function Rs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Dc[i];if(r===void 0&&(r=new Float32Array(i),Dc[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ot(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function vo(s,e){let t=Nc[e];t===void 0&&(t=new Int32Array(e),Nc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Vg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Wg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;s.uniform2fv(this.addr,e),Ot(t,e)}}function $g(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;s.uniform3fv(this.addr,e),Ot(t,e)}}function qg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;s.uniform4fv(this.addr,e),Ot(t,e)}}function jg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,n))return;Oc.set(n),s.uniformMatrix2fv(this.addr,!1,Oc),Ot(t,n)}}function Xg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,n))return;kc.set(n),s.uniformMatrix3fv(this.addr,!1,kc),Ot(t,n)}}function Yg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,n))return;Uc.set(n),s.uniformMatrix4fv(this.addr,!1,Uc),Ot(t,n)}}function Kg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Jg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;s.uniform2iv(this.addr,e),Ot(t,e)}}function Zg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;s.uniform3iv(this.addr,e),Ot(t,e)}}function Qg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;s.uniform4iv(this.addr,e),Ot(t,e)}}function e_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function t_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;s.uniform2uiv(this.addr,e),Ot(t,e)}}function n_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;s.uniform3uiv(this.addr,e),Ot(t,e)}}function i_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;s.uniform4uiv(this.addr,e),Ot(t,e)}}function s_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ic.compareFunction=fd,r=Ic):r=Ad,t.setTexture2D(e||r,i)}function r_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cd,i)}function o_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Pd,i)}function a_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rd,i)}function l_(s){switch(s){case 5126:return Vg;case 35664:return Wg;case 35665:return $g;case 35666:return qg;case 35674:return jg;case 35675:return Xg;case 35676:return Yg;case 5124:case 35670:return Kg;case 35667:case 35671:return Jg;case 35668:case 35672:return Zg;case 35669:case 35673:return Qg;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function c_(s,e){s.uniform1fv(this.addr,e)}function h_(s,e){const t=Rs(e,this.size,2);s.uniform2fv(this.addr,t)}function d_(s,e){const t=Rs(e,this.size,3);s.uniform3fv(this.addr,t)}function u_(s,e){const t=Rs(e,this.size,4);s.uniform4fv(this.addr,t)}function f_(s,e){const t=Rs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function p_(s,e){const t=Rs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function m_(s,e){const t=Rs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function g_(s,e){s.uniform1iv(this.addr,e)}function __(s,e){s.uniform2iv(this.addr,e)}function b_(s,e){s.uniform3iv(this.addr,e)}function v_(s,e){s.uniform4iv(this.addr,e)}function x_(s,e){s.uniform1uiv(this.addr,e)}function y_(s,e){s.uniform2uiv(this.addr,e)}function M_(s,e){s.uniform3uiv(this.addr,e)}function w_(s,e){s.uniform4uiv(this.addr,e)}function S_(s,e,t){const n=this.cache,i=e.length,r=vo(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ad,r[o])}function E_(s,e,t){const n=this.cache,i=e.length,r=vo(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cd,r[o])}function T_(s,e,t){const n=this.cache,i=e.length,r=vo(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Pd,r[o])}function A_(s,e,t){const n=this.cache,i=e.length,r=vo(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Rd,r[o])}function R_(s){switch(s){case 5126:return c_;case 35664:return h_;case 35665:return d_;case 35666:return u_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return b_;case 35669:case 35673:return v_;case 5125:return x_;case 36294:return y_;case 36295:return M_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}class C_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l_(t.type)}}class P_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}}class L_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const sa=/(\w+)(\])?(\[|\.)?/g;function Fc(s,e){s.seq.push(e),s.map[e.id]=e}function I_(s,e,t){const n=s.name,i=n.length;for(sa.lastIndex=0;;){const r=sa.exec(n),o=sa.lastIndex;let a=r[1];const l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===i){Fc(t,h===void 0?new C_(a,s,e):new P_(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new L_(a),Fc(t,d)),t=d}}}class ro{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);I_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Bc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const D_=37297;let N_=0;function U_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const zc=new Xe;function k_(s){st._getMatrix(zc,st.workingColorSpace,s);const e=`mat3( ${zc.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case bo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+U_(s.getShaderSource(e),o)}else return i}function O_(s,e){const t=k_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F_(s,e){let t;switch(e){case Fu:t="Linear";break;case Bu:t="Reinhard";break;case zu:t="Cineon";break;case Qh:t="ACESFilmic";break;case Gu:t="AgX";break;case Vu:t="Neutral";break;case Hu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nr=new C;function B_(){st.getLuminanceCoefficients(Nr);const s=Nr.x.toFixed(4),e=Nr.y.toFixed(4),t=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function H_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Js(s){return s!==""}function Gc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(s){return s.replace(V_,$_)}const W_=new Map;function $_(s,e){let t=Ke[e];if(t===void 0){const n=W_.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ul(t)}const q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(s){return s.replace(q_,j_)}function j_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $c(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function X_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Jh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function Y_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bs:case vs:e="ENVMAP_TYPE_CUBE";break;case _o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function J_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Zh:e="ENVMAP_BLENDING_MULTIPLY";break;case ku:e="ENVMAP_BLENDING_MIX";break;case Ou:e="ENVMAP_BLENDING_ADD";break}return e}function Z_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Q_(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=X_(t),h=Y_(t),c=K_(t),d=J_(t),u=Z_(t),f=z_(t),m=H_(r),v=i.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Js).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(g=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==gi?F_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),o=ul(o),o=Gc(o,t),o=Vc(o,t),a=ul(a),a=Gc(a,t),a=Vc(a,t),o=Wc(o),a=Wc(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+g+o,_=M+p+a,T=Bc(i,i.VERTEX_SHADER,x),A=Bc(i,i.FRAGMENT_SHADER,_);i.attachShader(v,T),i.attachShader(v,A),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(P){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(T).trim(),j=i.getShaderInfoLog(A).trim();let K=!0,X=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,A);else{const q=Hc(i,T,"vertex"),Y=Hc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+q+`
`+Y)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||j==="")&&(X=!1);X&&(P.diagnostics={runnable:K,programLog:H,vertexShader:{log:z,prefix:g},fragmentShader:{log:j,prefix:p}})}i.deleteShader(T),i.deleteShader(A),I=new ro(i,v),w=G_(i,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,D_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let e0=0;class t0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new n0(e),t.set(e,n)),n}}class n0{constructor(e){this.id=e0++,this.code=e,this.usedTimes=0}}function i0(s,e,t,n,i,r,o){const a=new bd,l=new t0,h=new Set,c=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,y,P,H,z){const j=H.fog,K=z.geometry,X=w.isMeshStandardMaterial?H.environment:null,q=(w.isMeshStandardMaterial?t:e).get(w.envMap||X),Y=q&&q.mapping===_o?q.image.height:null,he=m[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const se=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,be=se!==void 0?se.length:0;let Fe=0;K.morphAttributes.position!==void 0&&(Fe=1),K.morphAttributes.normal!==void 0&&(Fe=2),K.morphAttributes.color!==void 0&&(Fe=3);let We,Z,re,ye;if(he){const ot=Dn[he];We=ot.vertexShader,Z=ot.fragmentShader}else We=w.vertexShader,Z=w.fragmentShader,l.update(w),re=l.getVertexShaderID(w),ye=l.getFragmentShaderID(w);const ue=s.getRenderTarget(),Ne=s.state.buffers.depth.getReversed(),He=z.isInstancedMesh===!0,Ge=z.isBatchedMesh===!0,xt=!!w.map,Pe=!!w.matcap,Et=!!q,F=!!w.aoMap,Wt=!!w.lightMap,et=!!w.bumpMap,Je=!!w.normalMap,Le=!!w.displacementMap,yt=!!w.emissiveMap,Ie=!!w.metalnessMap,L=!!w.roughnessMap,S=w.anisotropy>0,V=w.clearcoat>0,ee=w.dispersion>0,ne=w.iridescence>0,Q=w.sheen>0,Ae=w.transmission>0,fe=S&&!!w.anisotropyMap,ve=V&&!!w.clearcoatMap,it=V&&!!w.clearcoatNormalMap,ae=V&&!!w.clearcoatRoughnessMap,Me=ne&&!!w.iridescenceMap,ie=ne&&!!w.iridescenceThicknessMap,Ee=Q&&!!w.sheenColorMap,ge=Q&&!!w.sheenRoughnessMap,qe=!!w.specularMap,ze=!!w.specularColorMap,gt=!!w.specularIntensityMap,k=Ae&&!!w.transmissionMap,pe=Ae&&!!w.thicknessMap,J=!!w.gradientMap,te=!!w.alphaMap,_e=w.alphaTest>0,de=!!w.alphaHash,Ve=!!w.extensions;let wt=gi;w.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(wt=s.toneMapping);const It={shaderID:he,shaderType:w.type,shaderName:w.name,vertexShader:We,fragmentShader:Z,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:ye,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ge,batchingColor:Ge&&z._colorsTexture!==null,instancing:He,instancingColor:He&&z.instanceColor!==null,instancingMorph:He&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:en,alphaToCoverage:!!w.alphaToCoverage,map:xt,matcap:Pe,envMap:Et,envMapMode:Et&&q.mapping,envMapCubeUVHeight:Y,aoMap:F,lightMap:Wt,bumpMap:et,normalMap:Je,displacementMap:u&&Le,emissiveMap:yt,normalMapObjectSpace:Je&&w.normalMapType===Yu,normalMapTangentSpace:Je&&w.normalMapType===ud,metalnessMap:Ie,roughnessMap:L,anisotropy:S,anisotropyMap:fe,clearcoat:V,clearcoatMap:ve,clearcoatNormalMap:it,clearcoatRoughnessMap:ae,dispersion:ee,iridescence:ne,iridescenceMap:Me,iridescenceThicknessMap:ie,sheen:Q,sheenColorMap:Ee,sheenRoughnessMap:ge,specularMap:qe,specularColorMap:ze,specularIntensityMap:gt,transmission:Ae,transmissionMap:k,thicknessMap:pe,gradientMap:J,opaque:w.transparent===!1&&w.blending===us&&w.alphaToCoverage===!1,alphaMap:te,alphaTest:_e,alphaHash:de,combine:w.combine,mapUv:xt&&v(w.map.channel),aoMapUv:F&&v(w.aoMap.channel),lightMapUv:Wt&&v(w.lightMap.channel),bumpMapUv:et&&v(w.bumpMap.channel),normalMapUv:Je&&v(w.normalMap.channel),displacementMapUv:Le&&v(w.displacementMap.channel),emissiveMapUv:yt&&v(w.emissiveMap.channel),metalnessMapUv:Ie&&v(w.metalnessMap.channel),roughnessMapUv:L&&v(w.roughnessMap.channel),anisotropyMapUv:fe&&v(w.anisotropyMap.channel),clearcoatMapUv:ve&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:it&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:ge&&v(w.sheenRoughnessMap.channel),specularMapUv:qe&&v(w.specularMap.channel),specularColorMapUv:ze&&v(w.specularColorMap.channel),specularIntensityMapUv:gt&&v(w.specularIntensityMap.channel),transmissionMapUv:k&&v(w.transmissionMap.channel),thicknessMapUv:pe&&v(w.thicknessMap.channel),alphaMapUv:te&&v(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Je||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(xt||te),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ne,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Fe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:wt,decodeVideoTexture:xt&&w.map.isVideoTexture===!0&&st.getTransfer(w.map.colorSpace)===bt,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&st.getTransfer(w.emissiveMap.colorSpace)===bt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Tn,flipSided:w.side===Zt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ve&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&w.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return It.vertexUv1s=h.has(1),It.vertexUv2s=h.has(2),It.vertexUv3s=h.has(3),h.clear(),It}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(M(y,w),x(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function x(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const y=m[w.type];let P;if(y){const H=Dn[y];P=zf.clone(H.uniforms)}else P=w.uniforms;return P}function T(w,y){let P;for(let H=0,z=c.length;H<z;H++){const j=c[H];if(j.cacheKey===y){P=j,++P.usedTimes;break}}return P===void 0&&(P=new Q_(s,y,w,r),c.push(P)),P}function A(w){if(--w.usedTimes===0){const y=c.indexOf(w);c[y]=c[c.length-1],c.pop(),w.destroy()}}function R(w){l.remove(w)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:I}}function s0(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function r0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function qc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,u,f,m,v,g){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),e++,p}function a(d,u,f,m,v,g){const p=o(d,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,m,v,g){const p=o(d,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function h(d,u){t.length>1&&t.sort(d||r0),n.length>1&&n.sort(u||qc),i.length>1&&i.sort(u||qc)}function c(){for(let d=e,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:c,sort:h}}function o0(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new jc,s.set(n,[o])):i>=r.length?(o=new jc,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function a0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new ke};break;case"SpotLight":t={position:new C,direction:new C,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function l0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let c0=0;function h0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function d0(s){const e=new a0,t=l0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new C);const i=new C,r=new Oe,o=new Oe;function a(h){let c=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,M=0,x=0,_=0,T=0,A=0,R=0;h.sort(h0);for(let w=0,y=h.length;w<y;w++){const P=h[w],H=P.color,z=P.intensity,j=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=H.r*z,d+=H.g*z,u+=H.b*z;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],z);R++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,Y=t.get(P);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=X,f++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(H).multiplyScalar(z),X.distance=j,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;const q=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,q.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=q.matrix,P.castShadow){const Y=t.get(P);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=K,_++}v++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(H).multiplyScalar(z),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=X,g++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const q=P.shadow,Y=t.get(P);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=P.shadow.matrix,x++}n.point[m]=X,m++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(z),X.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==x||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.directionalLength=f,I.pointLength=m,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=x,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=R,n.version=c0++)}function l(h,c){let d=0,u=0,f=0,m=0,v=0;const g=c.matrixWorldInverse;for(let p=0,M=h.length;p<M;p++){const x=h[p];if(x.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Xc(s){const e=new d0(s),t=[],n=[];function i(c){h.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function l(c){e.setupView(t,c)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function u0(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Xc(s),e.set(i,[a])):r>=o.length?(a=new Xc(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class f0 extends Pn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class p0 extends Pn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const m0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g0=`uniform sampler2D shadow_pass;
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
}`;function _0(s,e,t){let n=new Ll;const i=new Ce,r=new Ce,o=new dt,a=new f0({depthPacking:Xu}),l=new p0,h={},c=t.maxTextureSize,d={[Xn]:Zt,[Zt]:Xn,[Tn]:Tn},u=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:m0,fragmentShader:g0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Gt;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new tt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let p=this.type;this.render=function(A,R,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),H=s.state;H.setBlending(mi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=p!==Vn&&this.type===Vn,j=p===Vn&&this.type!==Vn;for(let K=0,X=A.length;K<X;K++){const q=A[K],Y=q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const he=Y.getFrameExtents();if(i.multiply(he),r.copy(Y.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/he.x),i.x=r.x*he.x,Y.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/he.y),i.y=r.y*he.y,Y.mapSize.y=r.y)),Y.map===null||z===!0||j===!0){const be=this.type!==Vn?{minFilter:Qt,magFilter:Qt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ki(i.x,i.y,be),Y.map.texture.name=q.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();const se=Y.getViewportCount();for(let be=0;be<se;be++){const Fe=Y.getViewport(be);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),H.viewport(o),Y.updateMatrices(q,be),n=Y.getFrustum(),_(R,I,Y.camera,q,this.type)}Y.isPointLightShadow!==!0&&this.type===Vn&&M(Y,I),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,y,P)};function M(A,R){const I=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ki(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(R,null,I,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(R,null,I,f,v,null)}function x(A,R,I,w){let y=null;const P=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=y.uuid,z=R.uuid;let j=h[H];j===void 0&&(j={},h[H]=j);let K=j[z];K===void 0&&(K=y.clone(),j[z]=K,R.addEventListener("dispose",T)),y=K}if(y.visible=R.visible,y.wireframe=R.wireframe,w===Vn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:d[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const H=s.properties.get(y);H.light=I}return y}function _(A,R,I,w,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const z=e.update(A),j=A.material;if(Array.isArray(j)){const K=z.groups;for(let X=0,q=K.length;X<q;X++){const Y=K[X],he=j[Y.materialIndex];if(he&&he.visible){const se=x(A,he,w,y);A.onBeforeShadow(s,A,R,I,z,se,Y),s.renderBufferDirect(I,null,z,se,A,Y),A.onAfterShadow(s,A,R,I,z,se,Y)}}}else if(j.visible){const K=x(A,j,w,y);A.onBeforeShadow(s,A,R,I,z,K,null),s.renderBufferDirect(I,null,z,K,A,null),A.onAfterShadow(s,A,R,I,z,K,null)}}const H=A.children;for(let z=0,j=H.length;z<j;z++)_(H[z],R,I,w,y)}function T(A){A.target.removeEventListener("dispose",T);for(const I in h){const w=h[I],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const b0={[Ca]:Pa,[lo]:Da,[La]:Na,[_s]:Ia,[Pa]:Ca,[Da]:lo,[Na]:La,[Ia]:_s};function v0(s,e){function t(){let k=!1;const pe=new dt;let J=null;const te=new dt(0,0,0,0);return{setMask:function(_e){J!==_e&&!k&&(s.colorMask(_e,_e,_e,_e),J=_e)},setLocked:function(_e){k=_e},setClear:function(_e,de,Ve,wt,It){It===!0&&(_e*=wt,de*=wt,Ve*=wt),pe.set(_e,de,Ve,wt),te.equals(pe)===!1&&(s.clearColor(_e,de,Ve,wt),te.copy(pe))},reset:function(){k=!1,J=null,te.set(-1,0,0,0)}}}function n(){let k=!1,pe=!1,J=null,te=null,_e=null;return{setReversed:function(de){if(pe!==de){const Ve=e.get("EXT_clip_control");pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);const wt=_e;_e=null,this.setClear(wt)}pe=de},getReversed:function(){return pe},setTest:function(de){de?ue(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(de){J!==de&&!k&&(s.depthMask(de),J=de)},setFunc:function(de){if(pe&&(de=b0[de]),te!==de){switch(de){case Ca:s.depthFunc(s.NEVER);break;case Pa:s.depthFunc(s.ALWAYS);break;case lo:s.depthFunc(s.LESS);break;case _s:s.depthFunc(s.LEQUAL);break;case La:s.depthFunc(s.EQUAL);break;case Ia:s.depthFunc(s.GEQUAL);break;case Da:s.depthFunc(s.GREATER);break;case Na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}te=de}},setLocked:function(de){k=de},setClear:function(de){_e!==de&&(pe&&(de=1-de),s.clearDepth(de),_e=de)},reset:function(){k=!1,J=null,te=null,_e=null,pe=!1}}}function i(){let k=!1,pe=null,J=null,te=null,_e=null,de=null,Ve=null,wt=null,It=null;return{setTest:function(ot){k||(ot?ue(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(ot){pe!==ot&&!k&&(s.stencilMask(ot),pe=ot)},setFunc:function(ot,rn,fn){(J!==ot||te!==rn||_e!==fn)&&(s.stencilFunc(ot,rn,fn),J=ot,te=rn,_e=fn)},setOp:function(ot,rn,fn){(de!==ot||Ve!==rn||wt!==fn)&&(s.stencilOp(ot,rn,fn),de=ot,Ve=rn,wt=fn)},setLocked:function(ot){k=ot},setClear:function(ot){It!==ot&&(s.clearStencil(ot),It=ot)},reset:function(){k=!1,pe=null,J=null,te=null,_e=null,de=null,Ve=null,wt=null,It=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,h=new WeakMap;let c={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,x=null,_=null,T=null,A=null,R=new ke(0,0,0),I=0,w=!1,y=null,P=null,H=null,z=null,j=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,q=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=q>=1):Y.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=q>=2);let he=null,se={};const be=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),We=new dt().fromArray(be),Z=new dt().fromArray(Fe);function re(k,pe,J,te){const _e=new Uint8Array(4),de=s.createTexture();s.bindTexture(k,de),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ve=0;Ve<J;Ve++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(pe+Ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return de}const ye={};ye[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),ye[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ye[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(s.DEPTH_TEST),o.setFunc(_s),et(!1),Je(Yl),ue(s.CULL_FACE),F(mi);function ue(k){c[k]!==!0&&(s.enable(k),c[k]=!0)}function Ne(k){c[k]!==!1&&(s.disable(k),c[k]=!1)}function He(k,pe){return d[k]!==pe?(s.bindFramebuffer(k,pe),d[k]=pe,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=pe),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ge(k,pe){let J=f,te=!1;if(k){J=u.get(pe),J===void 0&&(J=[],u.set(pe,J));const _e=k.textures;if(J.length!==_e.length||J[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Ve=_e.length;de<Ve;de++)J[de]=s.COLOR_ATTACHMENT0+de;J.length=_e.length,te=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,te=!0);te&&s.drawBuffers(J)}function xt(k){return m!==k?(s.useProgram(k),m=k,!0):!1}const Pe={[Ii]:s.FUNC_ADD,[vu]:s.FUNC_SUBTRACT,[xu]:s.FUNC_REVERSE_SUBTRACT};Pe[yu]=s.MIN,Pe[Mu]=s.MAX;const Et={[wu]:s.ZERO,[Su]:s.ONE,[Eu]:s.SRC_COLOR,[Aa]:s.SRC_ALPHA,[Lu]:s.SRC_ALPHA_SATURATE,[Cu]:s.DST_COLOR,[Au]:s.DST_ALPHA,[Tu]:s.ONE_MINUS_SRC_COLOR,[Ra]:s.ONE_MINUS_SRC_ALPHA,[Pu]:s.ONE_MINUS_DST_COLOR,[Ru]:s.ONE_MINUS_DST_ALPHA,[Iu]:s.CONSTANT_COLOR,[Du]:s.ONE_MINUS_CONSTANT_COLOR,[Nu]:s.CONSTANT_ALPHA,[Uu]:s.ONE_MINUS_CONSTANT_ALPHA};function F(k,pe,J,te,_e,de,Ve,wt,It,ot){if(k===mi){v===!0&&(Ne(s.BLEND),v=!1);return}if(v===!1&&(ue(s.BLEND),v=!0),k!==bu){if(k!==g||ot!==w){if((p!==Ii||_!==Ii)&&(s.blendEquation(s.FUNC_ADD),p=Ii,_=Ii),ot)switch(k){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kl:s.blendFunc(s.ONE,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,x=null,T=null,A=null,R.set(0,0,0),I=0,g=k,w=ot}return}_e=_e||pe,de=de||J,Ve=Ve||te,(pe!==p||_e!==_)&&(s.blendEquationSeparate(Pe[pe],Pe[_e]),p=pe,_=_e),(J!==M||te!==x||de!==T||Ve!==A)&&(s.blendFuncSeparate(Et[J],Et[te],Et[de],Et[Ve]),M=J,x=te,T=de,A=Ve),(wt.equals(R)===!1||It!==I)&&(s.blendColor(wt.r,wt.g,wt.b,It),R.copy(wt),I=It),g=k,w=!1}function Wt(k,pe){k.side===Tn?Ne(s.CULL_FACE):ue(s.CULL_FACE);let J=k.side===Zt;pe&&(J=!J),et(J),k.blending===us&&k.transparent===!1?F(mi):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const te=k.stencilWrite;a.setTest(te),te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(k){y!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),y=k)}function Je(k){k!==gu?(ue(s.CULL_FACE),k!==P&&(k===Yl?s.cullFace(s.BACK):k===_u?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),P=k}function Le(k){k!==H&&(X&&s.lineWidth(k),H=k)}function yt(k,pe,J){k?(ue(s.POLYGON_OFFSET_FILL),(z!==pe||j!==J)&&(s.polygonOffset(pe,J),z=pe,j=J)):Ne(s.POLYGON_OFFSET_FILL)}function Ie(k){k?ue(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function L(k){k===void 0&&(k=s.TEXTURE0+K-1),he!==k&&(s.activeTexture(k),he=k)}function S(k,pe,J){J===void 0&&(he===null?J=s.TEXTURE0+K-1:J=he);let te=se[J];te===void 0&&(te={type:void 0,texture:void 0},se[J]=te),(te.type!==k||te.texture!==pe)&&(he!==J&&(s.activeTexture(J),he=J),s.bindTexture(k,pe||ye[k]),te.type=k,te.texture=pe)}function V(){const k=se[he];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ee(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(k){We.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),We.copy(k))}function ge(k){Z.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function qe(k,pe){let J=h.get(pe);J===void 0&&(J=new WeakMap,h.set(pe,J));let te=J.get(k);te===void 0&&(te=s.getUniformBlockIndex(pe,k.name),J.set(k,te))}function ze(k,pe){const te=h.get(pe).get(k);l.get(pe)!==te&&(s.uniformBlockBinding(pe,te,k.__bindingPointIndex),l.set(pe,te))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},he=null,se={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,x=null,_=null,T=null,A=null,R=new ke(0,0,0),I=0,w=!1,y=null,P=null,H=null,z=null,j=null,We.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ne,bindFramebuffer:He,drawBuffers:Ge,useProgram:xt,setBlending:F,setMaterial:Wt,setFlipSided:et,setCullFace:Je,setLineWidth:Le,setPolygonOffset:yt,setScissorTest:Ie,activeTexture:L,bindTexture:S,unbindTexture:V,compressedTexImage2D:ee,compressedTexImage3D:ne,texImage2D:Me,texImage3D:ie,updateUBOMapping:qe,uniformBlockBinding:ze,texStorage2D:it,texStorage3D:ae,texSubImage2D:Q,texSubImage3D:Ae,compressedTexSubImage2D:fe,compressedTexSubImage3D:ve,scissor:Ee,viewport:ge,reset:gt}}function Yc(s,e,t,n){const i=x0(n);switch(t){case rd:return s*e;case ad:return s*e;case ld:return s*e*2;case Tl:return s*e/i.components*i.byteLength;case Al:return s*e/i.components*i.byteLength;case cd:return s*e*2/i.components*i.byteLength;case Rl:return s*e*2/i.components*i.byteLength;case od:return s*e*3/i.components*i.byteLength;case _n:return s*e*4/i.components*i.byteLength;case Cl:return s*e*4/i.components*i.byteLength;case eo:case to:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fa:case za:return Math.max(s,16)*Math.max(e,8)/4;case Oa:case Ba:return Math.max(s,8)*Math.max(e,8)/2;case Ha:case Ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ja:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Za:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case so:case sl:case rl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hd:case ol:return Math.ceil(s/4)*Math.ceil(e/4)*8;case al:case ll:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x0(s){switch(s){case Yn:case nd:return{byteLength:1,components:1};case ir:case id:case cr:return{byteLength:2,components:1};case Sl:case El:return{byteLength:2,components:4};case Ui:case wl:case Rn:return{byteLength:4,components:1};case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function y0(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ce,c=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,S){return f?new OffscreenCanvas(L,S):or("canvas")}function v(L,S,V){let ee=1;const ne=Ie(L);if((ne.width>V||ne.height>V)&&(ee=V/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Q=Math.floor(ee*ne.width),Ae=Math.floor(ee*ne.height);d===void 0&&(d=m(Q,Ae));const fe=S?m(Q,Ae):d;return fe.width=Q,fe.height=Ae,fe.getContext("2d").drawImage(L,0,0,Q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Q+"x"+Ae+")."),fe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,S,V,ee,ne=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=S;if(S===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8)),S===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),S===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8)),S===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),S===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),S===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),S===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),S===s.RGBA){const Ae=ne?bo:st.getTransfer(ee);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=Ae===bt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(L,S){let V;return L?S===null||S===Ui||S===ys?V=s.DEPTH24_STENCIL8:S===Rn?V=s.DEPTH32F_STENCIL8:S===ir&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ui||S===ys?V=s.DEPTH_COMPONENT24:S===Rn?V=s.DEPTH_COMPONENT32F:S===ir&&(V=s.DEPTH_COMPONENT16),V}function T(L,S){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qt&&L.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function A(L){const S=L.target;S.removeEventListener("dispose",A),I(S),S.isVideoTexture&&c.delete(S)}function R(L){const S=L.target;S.removeEventListener("dispose",R),y(S)}function I(L){const S=n.get(L);if(S.__webglInit===void 0)return;const V=L.source,ee=u.get(V);if(ee){const ne=ee[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&w(L),Object.keys(ee).length===0&&u.delete(V)}n.remove(L)}function w(L){const S=n.get(L);s.deleteTexture(S.__webglTexture);const V=L.source,ee=u.get(V);delete ee[S.__cacheKey],o.memory.textures--}function y(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ne=0;ne<S.__webglFramebuffer[ee].length;ne++)s.deleteFramebuffer(S.__webglFramebuffer[ee][ne]);else s.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)s.deleteFramebuffer(S.__webglFramebuffer[ee]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=L.textures;for(let ee=0,ne=V.length;ee<ne;ee++){const Q=n.get(V[ee]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[ee])}n.remove(L)}let P=0;function H(){P=0}function z(){const L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function j(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function K(L,S){const V=n.get(L);if(L.isVideoTexture&&Le(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,L,S);return}}t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+S)}function X(L,S){const V=n.get(L);if(L.version>0&&V.__version!==L.version){Z(V,L,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+S)}function q(L,S){const V=n.get(L);if(L.version>0&&V.__version!==L.version){Z(V,L,S);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+S)}function Y(L,S){const V=n.get(L);if(L.version>0&&V.__version!==L.version){re(V,L,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+S)}const he={[xs]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[co]:s.MIRRORED_REPEAT},se={[Qt]:s.NEAREST,[td]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[hn]:s.LINEAR,[Qr]:s.LINEAR_MIPMAP_NEAREST,[$n]:s.LINEAR_MIPMAP_LINEAR},be={[Ku]:s.NEVER,[nf]:s.ALWAYS,[Ju]:s.LESS,[fd]:s.LEQUAL,[Zu]:s.EQUAL,[tf]:s.GEQUAL,[Qu]:s.GREATER,[ef]:s.NOTEQUAL};function Fe(L,S){if(S.type===Rn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===hn||S.magFilter===Qr||S.magFilter===Ys||S.magFilter===$n||S.minFilter===hn||S.minFilter===Qr||S.minFilter===Ys||S.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,he[S.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,he[S.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,he[S.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,se[S.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qt||S.minFilter!==Ys&&S.minFilter!==$n||S.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function We(L,S){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",A));const ee=S.source;let ne=u.get(ee);ne===void 0&&(ne={},u.set(ee,ne));const Q=j(S);if(Q!==L.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ne[Q].usedTimes++;const Ae=ne[L.__cacheKey];Ae!==void 0&&(ne[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&w(S)),L.__cacheKey=Q,L.__webglTexture=ne[Q].texture}return V}function Z(L,S,V){let ee=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=s.TEXTURE_3D);const ne=We(L,S),Q=S.source;t.bindTexture(ee,L.__webglTexture,s.TEXTURE0+V);const Ae=n.get(Q);if(Q.version!==Ae.__version||ne===!0){t.activeTexture(s.TEXTURE0+V);const fe=st.getPrimaries(st.workingColorSpace),ve=S.colorSpace===ui?null:st.getPrimaries(S.colorSpace),it=S.colorSpace===ui||fe===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ae=v(S.image,!1,i.maxTextureSize);ae=yt(S,ae);const Me=r.convert(S.format,S.colorSpace),ie=r.convert(S.type);let Ee=x(S.internalFormat,Me,ie,S.colorSpace,S.isVideoTexture);Fe(ee,S);let ge;const qe=S.mipmaps,ze=S.isVideoTexture!==!0,gt=Ae.__version===void 0||ne===!0,k=Q.dataReady,pe=T(S,ae);if(S.isDepthTexture)Ee=_(S.format===Ms,S.type),gt&&(ze?t.texStorage2D(s.TEXTURE_2D,1,Ee,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Ee,ae.width,ae.height,0,Me,ie,null));else if(S.isDataTexture)if(qe.length>0){ze&&gt&&t.texStorage2D(s.TEXTURE_2D,pe,Ee,qe[0].width,qe[0].height);for(let J=0,te=qe.length;J<te;J++)ge=qe[J],ze?k&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ge.width,ge.height,Me,ie,ge.data):t.texImage2D(s.TEXTURE_2D,J,Ee,ge.width,ge.height,0,Me,ie,ge.data);S.generateMipmaps=!1}else ze?(gt&&t.texStorage2D(s.TEXTURE_2D,pe,Ee,ae.width,ae.height),k&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,Me,ie,ae.data)):t.texImage2D(s.TEXTURE_2D,0,Ee,ae.width,ae.height,0,Me,ie,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ze&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Ee,qe[0].width,qe[0].height,ae.depth);for(let J=0,te=qe.length;J<te;J++)if(ge=qe[J],S.format!==_n)if(Me!==null)if(ze){if(k)if(S.layerUpdates.size>0){const _e=Yc(ge.width,ge.height,S.format,S.type);for(const de of S.layerUpdates){const Ve=ge.data.subarray(de*_e/ge.data.BYTES_PER_ELEMENT,(de+1)*_e/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,de,ge.width,ge.height,1,Me,Ve)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ge.width,ge.height,ae.depth,Me,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Ee,ge.width,ge.height,ae.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?k&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ge.width,ge.height,ae.depth,Me,ie,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,Ee,ge.width,ge.height,ae.depth,0,Me,ie,ge.data)}else{ze&&gt&&t.texStorage2D(s.TEXTURE_2D,pe,Ee,qe[0].width,qe[0].height);for(let J=0,te=qe.length;J<te;J++)ge=qe[J],S.format!==_n?Me!==null?ze?k&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ge.width,ge.height,Me,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,J,Ee,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?k&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ge.width,ge.height,Me,ie,ge.data):t.texImage2D(s.TEXTURE_2D,J,Ee,ge.width,ge.height,0,Me,ie,ge.data)}else if(S.isDataArrayTexture)if(ze){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Ee,ae.width,ae.height,ae.depth),k)if(S.layerUpdates.size>0){const J=Yc(ae.width,ae.height,S.format,S.type);for(const te of S.layerUpdates){const _e=ae.data.subarray(te*J/ae.data.BYTES_PER_ELEMENT,(te+1)*J/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,Me,ie,_e)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,ie,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,ae.width,ae.height,ae.depth,0,Me,ie,ae.data);else if(S.isData3DTexture)ze?(gt&&t.texStorage3D(s.TEXTURE_3D,pe,Ee,ae.width,ae.height,ae.depth),k&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,ie,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,ae.width,ae.height,ae.depth,0,Me,ie,ae.data);else if(S.isFramebufferTexture){if(gt)if(ze)t.texStorage2D(s.TEXTURE_2D,pe,Ee,ae.width,ae.height);else{let J=ae.width,te=ae.height;for(let _e=0;_e<pe;_e++)t.texImage2D(s.TEXTURE_2D,_e,Ee,J,te,0,Me,ie,null),J>>=1,te>>=1}}else if(qe.length>0){if(ze&&gt){const J=Ie(qe[0]);t.texStorage2D(s.TEXTURE_2D,pe,Ee,J.width,J.height)}for(let J=0,te=qe.length;J<te;J++)ge=qe[J],ze?k&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Me,ie,ge):t.texImage2D(s.TEXTURE_2D,J,Ee,Me,ie,ge);S.generateMipmaps=!1}else if(ze){if(gt){const J=Ie(ae);t.texStorage2D(s.TEXTURE_2D,pe,Ee,J.width,J.height)}k&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,ie,ae)}else t.texImage2D(s.TEXTURE_2D,0,Ee,Me,ie,ae);g(S)&&p(ee),Ae.__version=Q.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function re(L,S,V){if(S.image.length!==6)return;const ee=We(L,S),ne=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);const Q=n.get(ne);if(ne.version!==Q.__version||ee===!0){t.activeTexture(s.TEXTURE0+V);const Ae=st.getPrimaries(st.workingColorSpace),fe=S.colorSpace===ui?null:st.getPrimaries(S.colorSpace),ve=S.colorSpace===ui||Ae===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const it=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let te=0;te<6;te++)!it&&!ae?Me[te]=v(S.image[te],!0,i.maxCubemapSize):Me[te]=ae?S.image[te].image:S.image[te],Me[te]=yt(S,Me[te]);const ie=Me[0],Ee=r.convert(S.format,S.colorSpace),ge=r.convert(S.type),qe=x(S.internalFormat,Ee,ge,S.colorSpace),ze=S.isVideoTexture!==!0,gt=Q.__version===void 0||ee===!0,k=ne.dataReady;let pe=T(S,ie);Fe(s.TEXTURE_CUBE_MAP,S);let J;if(it){ze&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,qe,ie.width,ie.height);for(let te=0;te<6;te++){J=Me[te].mipmaps;for(let _e=0;_e<J.length;_e++){const de=J[_e];S.format!==_n?Ee!==null?ze?k&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,de.width,de.height,Ee,de.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,qe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,de.width,de.height,Ee,ge,de.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,qe,de.width,de.height,0,Ee,ge,de.data)}}}else{if(J=S.mipmaps,ze&&gt){J.length>0&&pe++;const te=Ie(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,qe,te.width,te.height)}for(let te=0;te<6;te++)if(ae){ze?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me[te].width,Me[te].height,Ee,ge,Me[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,qe,Me[te].width,Me[te].height,0,Ee,ge,Me[te].data);for(let _e=0;_e<J.length;_e++){const Ve=J[_e].image[te].image;ze?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,Ve.width,Ve.height,Ee,ge,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,qe,Ve.width,Ve.height,0,Ee,ge,Ve.data)}}else{ze?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ee,ge,Me[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,qe,Ee,ge,Me[te]);for(let _e=0;_e<J.length;_e++){const de=J[_e];ze?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,Ee,ge,de.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,qe,Ee,ge,de.image[te])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),Q.__version=ne.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ye(L,S,V,ee,ne,Q){const Ae=r.convert(V.format,V.colorSpace),fe=r.convert(V.type),ve=x(V.internalFormat,Ae,fe,V.colorSpace),it=n.get(S),ae=n.get(V);if(ae.__renderTarget=S,!it.__hasExternalTextures){const Me=Math.max(1,S.width>>Q),ie=Math.max(1,S.height>>Q);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,Q,ve,Me,ie,S.depth,0,Ae,fe,null):t.texImage2D(ne,Q,ve,Me,ie,0,Ae,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Je(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,ne,ae.__webglTexture,0,et(S)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,ne,ae.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(L,S,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),S.depthBuffer){const ee=S.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,Q=_(S.stencilBuffer,ne),Ae=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=et(S);Je(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,Q,S.width,S.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,Q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,L)}else{const ee=S.textures;for(let ne=0;ne<ee.length;ne++){const Q=ee[ne],Ae=r.convert(Q.format,Q.colorSpace),fe=r.convert(Q.type),ve=x(Q.internalFormat,Ae,fe,Q.colorSpace),it=et(S);V&&Je(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,ve,S.width,S.height):Je(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,ve,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ve,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);const ne=ee.__webglTexture,Q=et(S);if(S.depthTexture.format===fs)Je(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Ms)Je(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function He(L){const S=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const ee=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){const ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=ee}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ne(S.__webglFramebuffer,L)}else if(V){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=s.createRenderbuffer(),ue(S.__webglDepthbuffer[ee],L,!1);else{const ne=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ue(S.__webglDepthbuffer,L,!1);else{const ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ne)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(L,S,V){const ee=n.get(L);S!==void 0&&ye(ee.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&He(L)}function xt(L){const S=L.texture,V=n.get(L),ee=n.get(S);L.addEventListener("dispose",R);const ne=L.textures,Q=L.isWebGLCubeRenderTarget===!0,Ae=ne.length>1;if(Ae||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=S.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[fe]=[];for(let ve=0;ve<S.mipmaps.length;ve++)V.__webglFramebuffer[fe][ve]=s.createFramebuffer()}else V.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)V.__webglFramebuffer[fe]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let fe=0,ve=ne.length;fe<ve;fe++){const it=n.get(ne[fe]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&Je(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<ne.length;fe++){const ve=ne[fe];V.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);const it=r.convert(ve.format,ve.colorSpace),ae=r.convert(ve.type),Me=x(ve.internalFormat,it,ae,ve.colorSpace,L.isXRRenderTarget===!0),ie=et(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,Me,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)ye(V.__webglFramebuffer[fe][ve],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else ye(V.__webglFramebuffer[fe],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let fe=0,ve=ne.length;fe<ve;fe++){const it=ne[fe],ae=n.get(it);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),Fe(s.TEXTURE_2D,it),ye(V.__webglFramebuffer,L,it,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,0),g(it)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),Fe(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)ye(V.__webglFramebuffer[ve],L,S,s.COLOR_ATTACHMENT0,fe,ve);else ye(V.__webglFramebuffer,L,S,s.COLOR_ATTACHMENT0,fe,0);g(S)&&p(fe),t.unbindTexture()}L.depthBuffer&&He(L)}function Pe(L){const S=L.textures;for(let V=0,ee=S.length;V<ee;V++){const ne=S[V];if(g(ne)){const Q=M(L),Ae=n.get(ne).__webglTexture;t.bindTexture(Q,Ae),p(Q),t.unbindTexture()}}}const Et=[],F=[];function Wt(L){if(L.samples>0){if(Je(L)===!1){const S=L.textures,V=L.width,ee=L.height;let ne=s.COLOR_BUFFER_BIT;const Q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=n.get(L),fe=S.length>1;if(fe)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[ve]);const it=n.get(S[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,V,ee,0,0,V,ee,ne,s.NEAREST),l===!0&&(Et.length=0,F.length=0,Et.push(s.COLOR_ATTACHMENT0+ve),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Et.push(Q),F.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[ve]);const it=n.get(S[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,it,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const S=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function et(L){return Math.min(i.maxSamples,L.samples)}function Je(L){const S=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Le(L){const S=o.render.frame;c.get(L)!==S&&(c.set(L,S),L.update())}function yt(L,S){const V=L.colorSpace,ee=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==en&&V!==ui&&(st.getTransfer(V)===bt?(ee!==_n||ne!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=q,this.setTextureCube=Y,this.rebindTextures=Ge,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Je}function M0(s,e){function t(n,i=ui){let r;const o=st.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===Sl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===El)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return s.BYTE;if(n===id)return s.SHORT;if(n===ir)return s.UNSIGNED_SHORT;if(n===wl)return s.INT;if(n===Ui)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===cr)return s.HALF_FLOAT;if(n===rd)return s.ALPHA;if(n===od)return s.RGB;if(n===_n)return s.RGBA;if(n===ad)return s.LUMINANCE;if(n===ld)return s.LUMINANCE_ALPHA;if(n===fs)return s.DEPTH_COMPONENT;if(n===Ms)return s.DEPTH_STENCIL;if(n===Tl)return s.RED;if(n===Al)return s.RED_INTEGER;if(n===cd)return s.RG;if(n===Rl)return s.RG_INTEGER;if(n===Cl)return s.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Fa||n===Ba||n===za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Ga||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Ga)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wa||n===$a||n===qa||n===ja||n===Xa||n===Ya||n===Ka||n===Ja||n===Za||n===Qa||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===sl||n===rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===so)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===ol||n===al||n===ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class w0 extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Lt extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const S0={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(h,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,m=.005;h.inputState.pinching&&u>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const E0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T0=`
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

}`;class A0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ut,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new bi({vertexShader:E0,fragmentShader:T0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R0 extends Bi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,m=null;const v=new A0,g=t.getContextAttributes();let p=null,M=null;const x=[],_=[],T=new Ce;let A=null;const R=new Jt;R.viewport=new dt;const I=new Jt;I.viewport=new dt;const w=[R,I],y=new w0;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=x[Z];return re===void 0&&(re=new ra,x[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=x[Z];return re===void 0&&(re=new ra,x[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=x[Z];return re===void 0&&(re=new ra,x[Z]=re),re.getHandSpace()};function z(Z){const re=_.indexOf(Z.inputSource);if(re===-1)return;const ye=x[re];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,h||o),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function j(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",K);for(let Z=0;Z<x.length;Z++){const re=_[Z];re!==null&&(_[Z]=null,x[Z].disconnect(re))}P=null,H=null,v.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,M=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",j),i.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){const re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ki(f.framebufferWidth,f.framebufferHeight,{format:_n,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let re=null,ye=null,ue=null;g.depth&&(ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=g.stencil?Ms:fs,ye=g.stencil?ys:Ui);const Ne={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(Ne),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new ki(u.textureWidth,u.textureHeight,{format:_n,type:Yn,depthTexture:new Td(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await i.requestReferenceSpace(a),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(Z){for(let re=0;re<Z.removed.length;re++){const ye=Z.removed[re],ue=_.indexOf(ye);ue>=0&&(_[ue]=null,x[ue].disconnect(ye))}for(let re=0;re<Z.added.length;re++){const ye=Z.added[re];let ue=_.indexOf(ye);if(ue===-1){for(let He=0;He<x.length;He++)if(He>=_.length){_.push(ye),ue=He;break}else if(_[He]===null){_[He]=ye,ue=He;break}if(ue===-1)break}const Ne=x[ue];Ne&&Ne.connect(ye)}}const X=new C,q=new C;function Y(Z,re,ye){X.setFromMatrixPosition(re.matrixWorld),q.setFromMatrixPosition(ye.matrixWorld);const ue=X.distanceTo(q),Ne=re.projectionMatrix.elements,He=ye.projectionMatrix.elements,Ge=Ne[14]/(Ne[10]-1),xt=Ne[14]/(Ne[10]+1),Pe=(Ne[9]+1)/Ne[5],Et=(Ne[9]-1)/Ne[5],F=(Ne[8]-1)/Ne[0],Wt=(He[8]+1)/He[0],et=Ge*F,Je=Ge*Wt,Le=ue/(-F+Wt),yt=Le*-F;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(yt),Z.translateZ(Le),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ne[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Ie=Ge+Le,L=xt+Le,S=et-yt,V=Je+(ue-yt),ee=Pe*xt/L*Ie,ne=Et*xt/L*Ie;Z.projectionMatrix.makePerspective(S,V,ee,ne,Ie,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function he(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let re=Z.near,ye=Z.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),y.near=I.near=R.near=re,y.far=I.far=R.far=ye,(P!==y.near||H!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,H=y.far),R.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,y.layers.mask=R.layers.mask|I.layers.mask;const ue=Z.parent,Ne=y.cameras;he(y,ue);for(let He=0;He<Ne.length;He++)he(Ne[He],ue);Ne.length===2?Y(y,R,I):y.projectionMatrix.copy(R.projectionMatrix),se(Z,y,ue)};function se(Z,re,ye){ye===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ws*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let be=null;function Fe(Z,re){if(c=re.getViewerPose(h||o),m=re,c!==null){const ye=c.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ue=!1;ye.length!==y.cameras.length&&(y.cameras.length=0,ue=!0);for(let He=0;He<ye.length;He++){const Ge=ye[He];let xt=null;if(f!==null)xt=f.getViewport(Ge);else{const Et=d.getViewSubImage(u,Ge);xt=Et.viewport,He===0&&(e.setRenderTargetTextures(M,Et.colorTexture,u.ignoreDepthValues?void 0:Et.depthStencilTexture),e.setRenderTarget(M))}let Pe=w[He];Pe===void 0&&(Pe=new Jt,Pe.layers.enable(He),Pe.viewport=new dt,w[He]=Pe),Pe.matrix.fromArray(Ge.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ge.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(xt.x,xt.y,xt.width,xt.height),He===0&&(y.matrix.copy(Pe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ue===!0&&y.cameras.push(Pe)}const Ne=i.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){const He=d.getDepthInformation(ye[0]);He&&He.isValid&&He.texture&&v.init(e,He,i.renderState)}}for(let ye=0;ye<x.length;ye++){const ue=_[ye],Ne=x[ye];ue!==null&&Ne!==void 0&&Ne.update(ue,re,h||o)}be&&be(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),m=null}const We=new Ed;We.setAnimationLoop(Fe),this.setAnimationLoop=function(Z){be=Z},this.dispose=function(){}}}const Ci=new bn,C0=new Oe;function P0(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Md(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,x):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Zt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Zt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),x=M.envMap,_=M.envMapRotation;x&&(g.envMap.value=x,Ci.copy(_),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),g.envMapRotation.value.setFromMatrix4(C0.makeRotationFromEuler(Ci)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function L0(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function h(M,x){let _=i[M.id];_===void 0&&(m(M),_=c(M),i[M.id]=_,M.addEventListener("dispose",g));const T=x.program;n.updateUBOMapping(M,T);const A=e.render.frame;r[M.id]!==A&&(u(M),r[M.id]=A)}function c(M){const x=d();M.__bindingPointIndex=x;const _=s.createBuffer(),T=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=i[M.id],_=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let A=0,R=_.length;A<R;A++){const I=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,y=I.length;w<y;w++){const P=I[w];if(f(P,A,w,T)===!0){const H=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let j=0;for(let K=0;K<z.length;K++){const X=z[K],q=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,H+j,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,j),j+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,x,_,T){const A=M.value,R=x+"_"+_;if(T[R]===void 0)return typeof A=="number"||typeof A=="boolean"?T[R]=A:T[R]=A.clone(),!0;{const I=T[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return T[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function m(M){const x=M.uniforms;let _=0;const T=16;for(let R=0,I=x.length;R<I;R++){const w=Array.isArray(x[R])?x[R]:[x[R]];for(let y=0,P=w.length;y<P;y++){const H=w[y],z=Array.isArray(H.value)?H.value:[H.value];for(let j=0,K=z.length;j<K;j++){const X=z[j],q=v(X),Y=_%T,he=Y%q.boundary,se=Y+he;_+=he,se!==0&&T-se<q.storage&&(_+=T-se),H.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=q.storage}}}const A=_%T;return A>0&&(_+=T-A),M.__size=_,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:h,dispose:p}}class I0{constructor(e={}){const{canvas:t=xf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=gi,this.toneMappingExposure=1;const _=this;let T=!1,A=0,R=0,I=null,w=-1,y=null;const P=new dt,H=new dt;let z=null;const j=new ke(0);let K=0,X=t.width,q=t.height,Y=1,he=null,se=null;const be=new dt(0,0,X,q),Fe=new dt(0,0,X,q);let We=!1;const Z=new Ll;let re=!1,ye=!1;const ue=new Oe,Ne=new Oe,He=new C,Ge=new dt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function Et(){return I===null?Y:1}let F=n;function Wt(E,U){return t.getContext(E,U)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ml}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",de,!1),F===null){const U="webgl2";if(F=Wt(U,E),F===null)throw Wt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let et,Je,Le,yt,Ie,L,S,V,ee,ne,Q,Ae,fe,ve,it,ae,Me,ie,Ee,ge,qe,ze,gt,k;function pe(){et=new Og(F),et.init(),ze=new M0(F,et),Je=new Lg(F,et,e,ze),Le=new v0(F,et),Je.reverseDepthBuffer&&u&&Le.buffers.depth.setReversed(!0),yt=new zg(F),Ie=new s0,L=new y0(F,et,Le,Ie,Je,ze,yt),S=new Dg(_),V=new kg(_),ee=new jf(F),gt=new Cg(F,ee),ne=new Fg(F,ee,yt,gt),Q=new Gg(F,ne,ee,yt),Ee=new Hg(F,Je,L),ae=new Ig(Ie),Ae=new i0(_,S,V,et,Je,gt,ae),fe=new P0(_,Ie),ve=new o0,it=new u0(et),ie=new Rg(_,S,V,Le,Q,f,l),Me=new _0(_,Q,Je),k=new L0(F,yt,Je,Le),ge=new Pg(F,et,yt),qe=new Bg(F,et,yt),yt.programs=Ae.programs,_.capabilities=Je,_.extensions=et,_.properties=Ie,_.renderLists=ve,_.shadowMap=Me,_.state=Le,_.info=yt}pe();const J=new R0(_,F);this.xr=J,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(X,q,!1))},this.getSize=function(E){return E.set(X,q)},this.setSize=function(E,U,B=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,q=U,t.width=Math.floor(E*Y),t.height=Math.floor(U*Y),B===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(X*Y,q*Y).floor()},this.setDrawingBufferSize=function(E,U,B){X=E,q=U,Y=B,t.width=Math.floor(E*B),t.height=Math.floor(U*B),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(be)},this.setViewport=function(E,U,B,G){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,U,B,G),Le.viewport(P.copy(be).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(Fe)},this.setScissor=function(E,U,B,G){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,U,B,G),Le.scissor(H.copy(Fe).multiplyScalar(Y).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(E){Le.setScissorTest(We=E)},this.setOpaqueSort=function(E){he=E},this.setTransparentSort=function(E){se=E},this.getClearColor=function(E){return E.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(E=!0,U=!0,B=!0){let G=0;if(E){let O=!1;if(I!==null){const le=I.texture.format;O=le===Cl||le===Rl||le===Al}if(O){const le=I.texture.type,ce=le===Yn||le===Ui||le===ir||le===ys||le===Sl||le===El,Se=ie.getClearColor(),xe=ie.getClearAlpha(),Be=Se.r,Ue=Se.g,we=Se.b;ce?(m[0]=Be,m[1]=Ue,m[2]=we,m[3]=xe,F.clearBufferuiv(F.COLOR,0,m)):(v[0]=Be,v[1]=Ue,v[2]=we,v[3]=xe,F.clearBufferiv(F.COLOR,0,v))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT),B&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ve.dispose(),it.dispose(),Ie.dispose(),S.dispose(),V.dispose(),Q.dispose(),gt.dispose(),k.dispose(),Ae.dispose(),J.dispose(),J.removeEventListener("sessionstart",Is),J.removeEventListener("sessionend",zi),vn.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=yt.autoReset,U=Me.enabled,B=Me.autoUpdate,G=Me.needsUpdate,O=Me.type;pe(),yt.autoReset=E,Me.enabled=U,Me.autoUpdate=B,Me.needsUpdate=G,Me.type=O}function de(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ve(E){const U=E.target;U.removeEventListener("dispose",Ve),wt(U)}function wt(E){It(E),Ie.remove(E)}function It(E){const U=Ie.get(E).programs;U!==void 0&&(U.forEach(function(B){Ae.releaseProgram(B)}),E.isShaderMaterial&&Ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,B,G,O,le){U===null&&(U=xt);const ce=O.isMesh&&O.matrixWorld.determinant()<0,Se=Mo(E,U,B,G,O);Le.setMaterial(G,ce);let xe=B.index,Be=1;if(G.wireframe===!0){if(xe=ne.getWireframeAttribute(B),xe===void 0)return;Be=2}const Ue=B.drawRange,we=B.attributes.position;let Qe=Ue.start*Be,ct=(Ue.start+Ue.count)*Be;le!==null&&(Qe=Math.max(Qe,le.start*Be),ct=Math.min(ct,(le.start+le.count)*Be)),xe!==null?(Qe=Math.max(Qe,0),ct=Math.min(ct,xe.count)):we!=null&&(Qe=Math.max(Qe,0),ct=Math.min(ct,we.count));const _t=ct-Qe;if(_t<0||_t===1/0)return;gt.setup(O,G,Se,B,xe);let Ft,rt=ge;if(xe!==null&&(Ft=ee.get(xe),rt=qe,rt.setIndex(Ft)),O.isMesh)G.wireframe===!0?(Le.setLineWidth(G.wireframeLinewidth*Et()),rt.setMode(F.LINES)):rt.setMode(F.TRIANGLES);else if(O.isLine){let Re=G.linewidth;Re===void 0&&(Re=1),Le.setLineWidth(Re*Et()),O.isLineSegments?rt.setMode(F.LINES):O.isLineLoop?rt.setMode(F.LINE_LOOP):rt.setMode(F.LINE_STRIP)}else O.isPoints?rt.setMode(F.POINTS):O.isSprite&&rt.setMode(F.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)rt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))rt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Re=O._multiDrawStarts,xn=O._multiDrawCounts,at=O._multiDrawCount,jt=xe?ee.get(xe).bytesPerElement:1,Xt=Ie.get(G).currentProgram.getUniforms();for(let Tt=0;Tt<at;Tt++)Xt.setValue(F,"_gl_DrawID",Tt),rt.render(Re[Tt]/jt,xn[Tt])}else if(O.isInstancedMesh)rt.renderInstances(Qe,_t,O.count);else if(B.isInstancedBufferGeometry){const Re=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,xn=Math.min(B.instanceCount,Re);rt.renderInstances(Qe,_t,xn)}else rt.render(Qe,_t)};function ot(E,U,B){E.transparent===!0&&E.side===Tn&&E.forceSinglePass===!1?(E.side=Zt,E.needsUpdate=!0,xi(E,U,B),E.side=Xn,E.needsUpdate=!0,xi(E,U,B),E.side=Tn):xi(E,U,B)}this.compile=function(E,U,B=null){B===null&&(B=E),p=it.get(B),p.init(U),x.push(p),B.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==B&&E.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const le=O.material;if(le)if(Array.isArray(le))for(let ce=0;ce<le.length;ce++){const Se=le[ce];ot(Se,B,O),G.add(Se)}else ot(le,B,O),G.add(le)}),x.pop(),p=null,G},this.compileAsync=function(E,U,B=null){const G=this.compile(E,U,B);return new Promise(O=>{function le(){if(G.forEach(function(ce){Ie.get(ce).currentProgram.isReady()&&G.delete(ce)}),G.size===0){O(E);return}setTimeout(le,10)}et.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let rn=null;function fn(E){rn&&rn(E)}function Is(){vn.stop()}function zi(){vn.start()}const vn=new Ed;vn.setAnimationLoop(fn),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(E){rn=E,J.setAnimationLoop(E),E===null?vn.stop():vn.start()},J.addEventListener("sessionstart",Is),J.addEventListener("sessionend",zi),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(U),U=J.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,U,I),p=it.get(E,x.length),p.init(U),x.push(p),Ne.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Ne),ye=this.localClippingEnabled,re=ae.init(this.clippingPlanes,ye),g=ve.get(E,M.length),g.init(),M.push(g),J.enabled===!0&&J.isPresenting===!0){const le=_.xr.getDepthSensingMesh();le!==null&&Qn(le,U,-1/0,_.sortObjects)}Qn(E,U,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(he,se),Pe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Pe&&ie.addToRenderList(g,E),this.info.render.frame++,re===!0&&ae.beginShadows();const B=p.state.shadowsArray;Me.render(B,E,U),re===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,O=g.transmissive;if(p.setupLights(),U.isArrayCamera){const le=U.cameras;if(O.length>0)for(let ce=0,Se=le.length;ce<Se;ce++){const xe=le[ce];Ln(G,O,E,xe)}Pe&&ie.render(E);for(let ce=0,Se=le.length;ce<Se;ce++){const xe=le[ce];Hi(g,E,xe,xe.viewport)}}else O.length>0&&Ln(G,O,E,U),Pe&&ie.render(E),Hi(g,E,U);I!==null&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(_,E,U),gt.resetDefaultState(),w=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],re===!0&&ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Qn(E,U,B,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){G&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ne);const ce=Q.update(E),Se=E.material;Se.visible&&g.push(E,ce,Se,B,Ge.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const ce=Q.update(E),Se=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ge.copy(ce.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(Ne)),Array.isArray(Se)){const xe=ce.groups;for(let Be=0,Ue=xe.length;Be<Ue;Be++){const we=xe[Be],Qe=Se[we.materialIndex];Qe&&Qe.visible&&g.push(E,ce,Qe,B,Ge.z,we)}}else Se.visible&&g.push(E,ce,Se,B,Ge.z,null)}}const le=E.children;for(let ce=0,Se=le.length;ce<Se;ce++)Qn(le[ce],U,B,G)}function Hi(E,U,B,G){const O=E.opaque,le=E.transmissive,ce=E.transparent;p.setupLightsView(B),re===!0&&ae.setGlobalState(_.clippingPlanes,B),G&&Le.viewport(P.copy(G)),O.length>0&&vi(O,U,B),le.length>0&&vi(le,U,B),ce.length>0&&vi(ce,U,B),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Ln(E,U,B,G){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new ki(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?cr:Yn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const le=p.state.transmissionRenderTarget[G.id],ce=G.viewport||P;le.setSize(ce.z,ce.w);const Se=_.getRenderTarget();_.setRenderTarget(le),_.getClearColor(j),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Pe&&ie.render(B);const xe=_.toneMapping;_.toneMapping=gi;const Be=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),re===!0&&ae.setGlobalState(_.clippingPlanes,G),vi(E,B,G),L.updateMultisampleRenderTarget(le),L.updateRenderTargetMipmap(le),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let we=0,Qe=U.length;we<Qe;we++){const ct=U[we],_t=ct.object,Ft=ct.geometry,rt=ct.material,Re=ct.group;if(rt.side===Tn&&_t.layers.test(G.layers)){const xn=rt.side;rt.side=Zt,rt.needsUpdate=!0,ei(_t,B,G,Ft,rt,Re),rt.side=xn,rt.needsUpdate=!0,Ue=!0}}Ue===!0&&(L.updateMultisampleRenderTarget(le),L.updateRenderTargetMipmap(le))}_.setRenderTarget(Se),_.setClearColor(j,K),Be!==void 0&&(G.viewport=Be),_.toneMapping=xe}function vi(E,U,B){const G=U.isScene===!0?U.overrideMaterial:null;for(let O=0,le=E.length;O<le;O++){const ce=E[O],Se=ce.object,xe=ce.geometry,Be=G===null?ce.material:G,Ue=ce.group;Se.layers.test(B.layers)&&ei(Se,U,B,xe,Be,Ue)}}function ei(E,U,B,G,O,le){E.onBeforeRender(_,U,B,G,O,le),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(_,U,B,G,E,le),O.transparent===!0&&O.side===Tn&&O.forceSinglePass===!1?(O.side=Zt,O.needsUpdate=!0,_.renderBufferDirect(B,U,G,O,E,le),O.side=Xn,O.needsUpdate=!0,_.renderBufferDirect(B,U,G,O,E,le),O.side=Tn):_.renderBufferDirect(B,U,G,O,E,le),E.onAfterRender(_,U,B,G,O,le)}function xi(E,U,B){U.isScene!==!0&&(U=xt);const G=Ie.get(E),O=p.state.lights,le=p.state.shadowsArray,ce=O.state.version,Se=Ae.getParameters(E,O.state,le,U,B),xe=Ae.getProgramCacheKey(Se);let Be=G.programs;G.environment=E.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(E.isMeshStandardMaterial?V:S).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",Ve),Be=new Map,G.programs=Be);let Ue=Be.get(xe);if(Ue!==void 0){if(G.currentProgram===Ue&&G.lightsStateVersion===ce)return yi(E,Se),Ue}else Se.uniforms=Ae.getUniforms(E),E.onBeforeCompile(Se,_),Ue=Ae.acquireProgram(Se,xe),Be.set(xe,Ue),G.uniforms=Se.uniforms;const we=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=ae.uniform),yi(E,Se),G.needsLights=Ns(E),G.lightsStateVersion=ce,G.needsLights&&(we.ambientLightColor.value=O.state.ambient,we.lightProbe.value=O.state.probe,we.directionalLights.value=O.state.directional,we.directionalLightShadows.value=O.state.directionalShadow,we.spotLights.value=O.state.spot,we.spotLightShadows.value=O.state.spotShadow,we.rectAreaLights.value=O.state.rectArea,we.ltc_1.value=O.state.rectAreaLTC1,we.ltc_2.value=O.state.rectAreaLTC2,we.pointLights.value=O.state.point,we.pointLightShadows.value=O.state.pointShadow,we.hemisphereLights.value=O.state.hemi,we.directionalShadowMap.value=O.state.directionalShadowMap,we.directionalShadowMatrix.value=O.state.directionalShadowMatrix,we.spotShadowMap.value=O.state.spotShadowMap,we.spotLightMatrix.value=O.state.spotLightMatrix,we.spotLightMap.value=O.state.spotLightMap,we.pointShadowMap.value=O.state.pointShadowMap,we.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Ue,G.uniformsList=null,Ue}function Ds(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=ro.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function yi(E,U){const B=Ie.get(E);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Mo(E,U,B,G,O){U.isScene!==!0&&(U=xt),L.resetTextureUnits();const le=U.fog,ce=G.isMeshStandardMaterial?U.environment:null,Se=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:en,xe=(G.isMeshStandardMaterial?V:S).get(G.envMap||ce),Be=G.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ue=!!B.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!B.morphAttributes.position,Qe=!!B.morphAttributes.normal,ct=!!B.morphAttributes.color;let _t=gi;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_t=_.toneMapping);const Ft=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,rt=Ft!==void 0?Ft.length:0,Re=Ie.get(G),xn=p.state.lights;if(re===!0&&(ye===!0||E!==y)){const nn=E===y&&G.id===w;ae.setState(G,E,nn)}let at=!1;G.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==xn.state.version||Re.outputColorSpace!==Se||O.isBatchedMesh&&Re.batching===!1||!O.isBatchedMesh&&Re.batching===!0||O.isBatchedMesh&&Re.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Re.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Re.instancing===!1||!O.isInstancedMesh&&Re.instancing===!0||O.isSkinnedMesh&&Re.skinning===!1||!O.isSkinnedMesh&&Re.skinning===!0||O.isInstancedMesh&&Re.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Re.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Re.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Re.instancingMorph===!1&&O.morphTexture!==null||Re.envMap!==xe||G.fog===!0&&Re.fog!==le||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ae.numPlanes||Re.numIntersection!==ae.numIntersection)||Re.vertexAlphas!==Be||Re.vertexTangents!==Ue||Re.morphTargets!==we||Re.morphNormals!==Qe||Re.morphColors!==ct||Re.toneMapping!==_t||Re.morphTargetsCount!==rt)&&(at=!0):(at=!0,Re.__version=G.version);let jt=Re.currentProgram;at===!0&&(jt=xi(G,U,O));let Xt=!1,Tt=!1,yn=!1;const ht=jt.getUniforms(),tn=Re.uniforms;if(Le.useProgram(jt.program)&&(Xt=!0,Tt=!0,yn=!0),G.id!==w&&(w=G.id,Tt=!0),Xt||y!==E){Le.buffers.depth.getReversed()?(ue.copy(E.projectionMatrix),Mf(ue),wf(ue),ht.setValue(F,"projectionMatrix",ue)):ht.setValue(F,"projectionMatrix",E.projectionMatrix),ht.setValue(F,"viewMatrix",E.matrixWorldInverse);const pn=ht.map.cameraPosition;pn!==void 0&&pn.setValue(F,He.setFromMatrixPosition(E.matrixWorld)),Je.logarithmicDepthBuffer&&ht.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ht.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Tt=!0,yn=!0)}if(O.isSkinnedMesh){ht.setOptional(F,O,"bindMatrix"),ht.setOptional(F,O,"bindMatrixInverse");const nn=O.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ht.setValue(F,"boneTexture",nn.boneTexture,L))}O.isBatchedMesh&&(ht.setOptional(F,O,"batchingTexture"),ht.setValue(F,"batchingTexture",O._matricesTexture,L),ht.setOptional(F,O,"batchingIdTexture"),ht.setValue(F,"batchingIdTexture",O._indirectTexture,L),ht.setOptional(F,O,"batchingColorTexture"),O._colorsTexture!==null&&ht.setValue(F,"batchingColorTexture",O._colorsTexture,L));const Mi=B.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Ee.update(O,B,jt),(Tt||Re.receiveShadow!==O.receiveShadow)&&(Re.receiveShadow=O.receiveShadow,ht.setValue(F,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(tn.envMap.value=xe,tn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(tn.envMapIntensity.value=U.environmentIntensity),Tt&&(ht.setValue(F,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&ti(tn,yn),le&&G.fog===!0&&fe.refreshFogUniforms(tn,le),fe.refreshMaterialUniforms(tn,G,Y,q,p.state.transmissionRenderTarget[E.id]),ro.upload(F,Ds(Re),tn,L)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ro.upload(F,Ds(Re),tn,L),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ht.setValue(F,"center",O.center),ht.setValue(F,"modelViewMatrix",O.modelViewMatrix),ht.setValue(F,"normalMatrix",O.normalMatrix),ht.setValue(F,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const nn=G.uniformsGroups;for(let pn=0,Mn=nn.length;pn<Mn;pn++){const ni=nn[pn];k.update(ni,jt),k.bind(ni,jt)}}return jt}function ti(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Ns(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,U,B){Ie.get(E.texture).__webglTexture=U,Ie.get(E.depthTexture).__webglTexture=B;const G=Ie.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=B===void 0,G.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const B=Ie.get(E);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,B=0){I=E,A=U,R=B;let G=!0,O=null,le=!1,ce=!1;if(E){const xe=Ie.get(E);if(xe.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(F.FRAMEBUFFER,null),G=!1;else if(xe.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(xe.__hasExternalTextures)L.rebindTextures(E,Ie.get(E.texture).__webglTexture,Ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const we=E.depthTexture;if(xe.__boundDepthTexture!==we){if(we!==null&&Ie.has(we)&&(E.width!==we.image.width||E.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}const Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ce=!0);const Ue=Ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?O=Ue[U][B]:O=Ue[U],le=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?O=Ie.get(E).__webglMultisampledFramebuffer:Array.isArray(Ue)?O=Ue[B]:O=Ue,P.copy(E.viewport),H.copy(E.scissor),z=E.scissorTest}else P.copy(be).multiplyScalar(Y).floor(),H.copy(Fe).multiplyScalar(Y).floor(),z=We;if(Le.bindFramebuffer(F.FRAMEBUFFER,O)&&G&&Le.drawBuffers(E,O),Le.viewport(P),Le.scissor(H),Le.setScissorTest(z),le){const xe=Ie.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,B)}else if(ce){const xe=Ie.get(E.texture),Be=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.__webglTexture,B||0,Be)}w=-1},this.readRenderTargetPixels=function(E,U,B,G,O,le,ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(Se=Se[ce]),Se){Le.bindFramebuffer(F.FRAMEBUFFER,Se);try{const xe=E.texture,Be=xe.format,Ue=xe.type;if(!Je.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&B>=0&&B<=E.height-O&&F.readPixels(U,B,G,O,ze.convert(Be),ze.convert(Ue),le)}finally{const xe=I!==null?Ie.get(I).__webglFramebuffer:null;Le.bindFramebuffer(F.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(E,U,B,G,O,le,ce){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(Se=Se[ce]),Se){const xe=E.texture,Be=xe.format,Ue=xe.type;if(!Je.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-G&&B>=0&&B<=E.height-O){Le.bindFramebuffer(F.FRAMEBUFFER,Se);const we=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.bufferData(F.PIXEL_PACK_BUFFER,le.byteLength,F.STREAM_READ),F.readPixels(U,B,G,O,ze.convert(Be),ze.convert(Ue),0);const Qe=I!==null?Ie.get(I).__webglFramebuffer:null;Le.bindFramebuffer(F.FRAMEBUFFER,Qe);const ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yf(F,ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,le),F.deleteBuffer(we),F.deleteSync(ct),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,B=0){E.isTexture!==!0&&(Ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const G=Math.pow(2,-B),O=Math.floor(E.image.width*G),le=Math.floor(E.image.height*G),ce=U!==null?U.x:0,Se=U!==null?U.y:0;L.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,B,0,0,ce,Se,O,le),Le.unbindTexture()},this.copyTextureToTexture=function(E,U,B=null,G=null,O=0){E.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],U=arguments[2],O=arguments[3]||0,B=null);let le,ce,Se,xe,Be,Ue,we,Qe,ct;const _t=E.isCompressedTexture?E.mipmaps[O]:E.image;B!==null?(le=B.max.x-B.min.x,ce=B.max.y-B.min.y,Se=B.isBox3?B.max.z-B.min.z:1,xe=B.min.x,Be=B.min.y,Ue=B.isBox3?B.min.z:0):(le=_t.width,ce=_t.height,Se=_t.depth||1,xe=0,Be=0,Ue=0),G!==null?(we=G.x,Qe=G.y,ct=G.z):(we=0,Qe=0,ct=0);const Ft=ze.convert(U.format),rt=ze.convert(U.type);let Re;U.isData3DTexture?(L.setTexture3D(U,0),Re=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(L.setTexture2DArray(U,0),Re=F.TEXTURE_2D_ARRAY):(L.setTexture2D(U,0),Re=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const xn=F.getParameter(F.UNPACK_ROW_LENGTH),at=F.getParameter(F.UNPACK_IMAGE_HEIGHT),jt=F.getParameter(F.UNPACK_SKIP_PIXELS),Xt=F.getParameter(F.UNPACK_SKIP_ROWS),Tt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,_t.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,xe),F.pixelStorei(F.UNPACK_SKIP_ROWS,Be),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ue);const yn=E.isDataArrayTexture||E.isData3DTexture,ht=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const tn=Ie.get(E),Mi=Ie.get(U),nn=Ie.get(tn.__renderTarget),pn=Ie.get(Mi.__renderTarget);Le.bindFramebuffer(F.READ_FRAMEBUFFER,nn.__webglFramebuffer),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Mn=0;Mn<Se;Mn++)yn&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(E).__webglTexture,O,Ue+Mn),E.isDepthTexture?(ht&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(U).__webglTexture,O,ct+Mn),F.blitFramebuffer(xe,Be,le,ce,we,Qe,le,ce,F.DEPTH_BUFFER_BIT,F.NEAREST)):ht?F.copyTexSubImage3D(Re,O,we,Qe,ct+Mn,xe,Be,le,ce):F.copyTexSubImage2D(Re,O,we,Qe,ct+Mn,xe,Be,le,ce);Le.bindFramebuffer(F.READ_FRAMEBUFFER,null),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ht?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Re,O,we,Qe,ct,le,ce,Se,Ft,rt,_t.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Re,O,we,Qe,ct,le,ce,Se,Ft,_t.data):F.texSubImage3D(Re,O,we,Qe,ct,le,ce,Se,Ft,rt,_t):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,O,we,Qe,le,ce,Ft,rt,_t.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,O,we,Qe,_t.width,_t.height,Ft,_t.data):F.texSubImage2D(F.TEXTURE_2D,O,we,Qe,le,ce,Ft,rt,_t);F.pixelStorei(F.UNPACK_ROW_LENGTH,xn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at),F.pixelStorei(F.UNPACK_SKIP_PIXELS,jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Tt),O===0&&U.generateMipmaps&&F.generateMipmap(Re),Le.unbindTexture()},this.copyTextureToTexture3D=function(E,U,B=null,G=null,O=0){return E.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,G=arguments[1]||null,E=arguments[2],U=arguments[3],O=arguments[4]||0),Ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,B,G,O)},this.initRenderTarget=function(E){Ie.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),Le.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,Le.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class Ld extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Id{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hl,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yt=new C;class ar{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ar(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Dd extends Pn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ns;const zs=new C,is=new C,ss=new C,rs=new Ce,Hs=new Ce,Nd=new Oe,Ur=new C,Gs=new C,kr=new C,Kc=new Ce,oa=new Ce,Jc=new Ce;class D0 extends Mt{constructor(e=new Dd){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Gt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Id(t,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new ar(n,3,0,!1)),ns.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=ns,this.material=e,this.center=new Ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),Nd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Or(Ur.set(-.5,-.5,0),ss,o,is,i,r),Or(Gs.set(.5,-.5,0),ss,o,is,i,r),Or(kr.set(.5,.5,0),ss,o,is,i,r),Kc.set(0,0),oa.set(1,0),Jc.set(1,1);let a=e.ray.intersectTriangle(Ur,Gs,kr,!1,zs);if(a===null&&(Or(Gs.set(-.5,.5,0),ss,o,is,i,r),oa.set(0,1),a=e.ray.intersectTriangle(Ur,kr,Gs,!1,zs),a===null))return;const l=e.ray.origin.distanceTo(zs);l<e.near||l>e.far||t.push({distance:l,point:zs.clone(),uv:cn.getInterpolation(zs,Ur,Gs,kr,Kc,oa,Jc,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Or(s,e,t,n,i,r){rs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Hs.x=r*rs.x-i*rs.y,Hs.y=i*rs.x+r*rs.y):Hs.copy(rs),s.copy(e),s.x+=Hs.x,s.y+=Hs.y,s.applyMatrix4(Nd)}const Zc=new C,Qc=new dt,eh=new dt,N0=new C,th=new Oe,Fr=new C,aa=new Nn,nh=new Oe,la=new hr;class U0 extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ql,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fr),this.boundingBox.expandByPoint(Fr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fr),this.boundingSphere.expandByPoint(Fr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),e.ray.intersectsSphere(aa)!==!1&&(nh.copy(i).invert(),la.copy(e.ray).applyMatrix4(nh),!(this.boundingBox!==null&&la.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,la)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Qc.fromBufferAttribute(i.attributes.skinIndex,e),eh.fromBufferAttribute(i.attributes.skinWeight,e),Zc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=eh.getComponent(r);if(o!==0){const a=Qc.getComponent(r);th.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(N0.copy(Zc).applyMatrix4(th),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ud extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class kd extends Ut{constructor(e=null,t=1,n=1,i,r,o,a,l,h=Qt,c=Qt,d,u){super(null,o,a,l,h,c,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ih=new Oe,k0=new Oe;class Nl{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:k0;ih.multiplyMatrices(a,t[r]),ih.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Nl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new kd(t,e,e,_n,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ud),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class fl extends Ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const os=new Oe,sh=new Oe,Br=[],rh=new Zn,O0=new Oe,Vs=new tt,Ws=new Nn;class F0 extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,O0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),rh.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(rh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Ws.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,os),sh.multiplyMatrices(n,os),Vs.matrixWorld=sh,Vs.raycast(e,Br);for(let o=0,a=Br.length;o<a;o++){const l=Br[o];l.instanceId=r,l.object=this,t.push(l)}Br.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kd(new Float32Array(i*this.count),i,this.count,Tl,Rn));const r=this.morphTexture.source.data.data;let o=0;for(let h=0;h<n.length;h++)o+=n[h];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Fi extends Pn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const uo=new C,fo=new C,oh=new Oe,$s=new hr,zr=new Nn,ca=new C,ah=new C;class xo extends Mt{constructor(e=new Gt,t=new Fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)uo.fromBufferAttribute(t,i-1),fo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=uo.distanceTo(fo);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(i),zr.radius+=r,e.ray.intersectsSphere(zr)===!1)return;oh.copy(i).invert(),$s.copy(e.ray).applyMatrix4(oh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=h){const p=c.getX(v),M=c.getX(v+1),x=Hr(this,e,$s,l,p,M);x&&t.push(x)}if(this.isLineLoop){const v=c.getX(m-1),g=c.getX(f),p=Hr(this,e,$s,l,v,g);p&&t.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=h){const p=Hr(this,e,$s,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Hr(this,e,$s,l,m-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Hr(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(uo.fromBufferAttribute(o,i),fo.fromBufferAttribute(o,r),t.distanceSqToSegment(uo,fo,ca,ah)>n)return;ca.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ca);if(!(l<e.near||l>e.far))return{distance:l,point:ah.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const lh=new C,ch=new C;class lr extends xo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)lh.fromBufferAttribute(t,i),ch.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+lh.distanceTo(ch);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class B0 extends xo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Od extends Pn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hh=new Oe,pl=new hr,Gr=new Nn,Vr=new C;class z0 extends Mt{constructor(e=new Gt,t=new Od){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;hh.copy(i).invert(),pl.copy(e.ray).applyMatrix4(hh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=u,v=f;m<v;m++){const g=h.getX(m);Vr.fromBufferAttribute(d,g),dh(Vr,g,l,i,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,v=f;m<v;m++)Vr.fromBufferAttribute(d,m),dh(Vr,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dh(s,e,t,n,i,r,o){const a=pl.distanceSqToPoint(s);if(a<t){const l=new C;pl.closestPointToPoint(s,l),l.applyMatrix4(n);const h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Fd extends Ut{constructor(e,t,n,i,r,o,a,l,h){super(e,t,n,i,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yo extends Gt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const c=[],d=[],u=[],f=[];let m=0;const v=[],g=n/2;let p=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2));function M(){const _=new C,T=new C;let A=0;const R=(t-e)/n;for(let I=0;I<=r;I++){const w=[],y=I/r,P=y*(t-e)+e;for(let H=0;H<=i;H++){const z=H/i,j=z*l+a,K=Math.sin(j),X=Math.cos(j);T.x=P*K,T.y=-y*n+g,T.z=P*X,d.push(T.x,T.y,T.z),_.set(K,R,X).normalize(),u.push(_.x,_.y,_.z),f.push(z,1-y),w.push(m++)}v.push(w)}for(let I=0;I<i;I++)for(let w=0;w<r;w++){const y=v[w][I],P=v[w+1][I],H=v[w+1][I+1],z=v[w][I+1];(e>0||w!==0)&&(c.push(y,P,z),A+=3),(t>0||w!==r-1)&&(c.push(P,H,z),A+=3)}h.addGroup(p,A,0),p+=A}function x(_){const T=m,A=new Ce,R=new C;let I=0;const w=_===!0?e:t,y=_===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,g*y,0),u.push(0,y,0),f.push(.5,.5),m++;const P=m;for(let H=0;H<=i;H++){const j=H/i*l+a,K=Math.cos(j),X=Math.sin(j);R.x=w*X,R.y=g*y,R.z=w*K,d.push(R.x,R.y,R.z),u.push(0,y,0),A.x=K*.5+.5,A.y=X*.5*y+.5,f.push(A.x,A.y),m++}for(let H=0;H<i;H++){const z=T+H,j=P+H;_===!0?c.push(j,j+1,z):c.push(j+1,j,z),I+=3}h.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Wr=new C,$r=new C,ha=new C,qr=new cn;class uh extends Gt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(ps*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],c=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<l;m+=3){o?(h[0]=o.getX(m),h[1]=o.getX(m+1),h[2]=o.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);const{a:v,b:g,c:p}=qr;if(v.fromBufferAttribute(a,h[0]),g.fromBufferAttribute(a,h[1]),p.fromBufferAttribute(a,h[2]),qr.getNormal(ha),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){const x=(M+1)%3,_=d[M],T=d[x],A=qr[c[M]],R=qr[c[x]],I=`${_}_${T}`,w=`${T}_${_}`;w in u&&u[w]?(ha.dot(u[w].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(R.x,R.y,R.z)),u[w]=null):I in u||(u[I]={index0:h[M],index1:h[x],normal:ha.clone()})}}for(const m in u)if(u[m]){const{index0:v,index1:g}=u[m];Wr.fromBufferAttribute(a,v),$r.fromBufferAttribute(a,g),f.push(Wr.x,Wr.y,Wr.z),f.push($r.x,$r.y,$r.z)}this.setAttribute("position",new Ct(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class po extends Gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let h=0;const c=[],d=new C,u=new C,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){const A=T/t;d.x=-e*Math.cos(i+A*r)*Math.sin(o+x*a),d.y=e*Math.cos(o+x*a),d.z=e*Math.sin(i+A*r)*Math.sin(o+x*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(A+_,1-x),M.push(h++)}c.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const x=c[p][M+1],_=c[p][M],T=c[p+1][M],A=c[p+1][M+1];(p!==0||o>0)&&f.push(x,_,A),(p!==n-1||l<Math.PI)&&f.push(_,T,A)}this.setIndex(f),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jn extends Pn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ud,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Un extends Jn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function jr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function H0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function G0(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function fh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Bd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class dr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class V0 extends dr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case tc:r=e,a=2*t-n;break;case nc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:o=e,l=2*n-t;break;case nc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,M=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,x=(-1-f)*g+(1.5+f)*v+.5*m,_=f*g-f*v;for(let T=0;T!==a;++T)r[T]=p*o[c+T]+M*o[h+T]+x*o[l+T]+_*o[d+T];return r}}class W0 extends dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(n-t)/(i-t),d=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*d+o[l+u]*c;return r}}class $0 extends dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class kn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new W0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new V0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&H0(i))for(let a=0,l=i.length;a!==l;++a){const h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Io,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(i)l=!0;else{const d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const v=t[d+m];if(v!==t[u+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=rr;class Cs extends kn{constructor(e,t,n){super(e,t,n)}}Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=sr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class zd extends kn{}zd.prototype.ValueTypeName="color";class Es extends kn{}Es.prototype.ValueTypeName="number";class q0 extends dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let h=e*a;for(let c=h+a;h!==c;h+=4)Nt.slerpFlat(r,0,o,h-a,o,h,l);return r}}class Ts extends kn{InterpolantFactoryMethodLinear(e){return new q0(this.times,this.values,this.getValueSize(),e)}}Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;class Ps extends kn{constructor(e,t,n){super(e,t,n)}}Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=sr;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class As extends kn{}As.prototype.ValueTypeName="vector";class j0{constructor(e="",t=-1,n=[],i=$u){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Cn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Y0(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],h=[];l.push((a+r-1)%r,a,(a+1)%r),h.push(0,1,0);const c=G0(l);l=fh(l,1,c),h=fh(h,1,c),!i&&l[0]===0&&(l.push(r),h.push(h[0])),o.push(new Es(".morphTargetInfluences["+t[a].name+"]",l,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const h=e[a],c=h.name.match(r);if(c&&c.length>1){const d=c[1];let u=i[d];u||(i[d]=u=[]),u.push(h)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,v){if(f.length!==0){const g=[],p=[];Bd(f,g,p,m),g.length!==0&&v.push(new d(u,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const h=e.hierarchy||[];for(let d=0;d<h.length;d++){const u=h[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let v=0;v<u[m].morphTargets.length;v++)f[u[m].morphTargets[v]]=-1;for(const v in f){const g=[],p=[];for(let M=0;M!==u[m].morphTargets.length;++M){const x=u[m];g.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new Es(".morphTargetInfluence["+v+"]",g,p))}l=f.length*o}else{const f=".bones["+t[d].name+"]";n(As,f+".position",u,"pos",i),n(Ts,f+".quaternion",u,"rot",i),n(As,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function X0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Es;case"vector":case"vector2":case"vector3":case"vector4":return As;case"color":return zd;case"quaternion":return Ts;case"bool":case"boolean":return Cs;case"string":return Ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Y0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=X0(s.type);if(s.times===void 0){const t=[],n=[];Bd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class K0{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){const d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){const f=h[d],m=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null}}}const J0=new K0;class Ls{constructor(e){this.manager=e!==void 0?e:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gn={};class Z0 extends Error{constructor(e,t){super(e),this.response=t}}class Hd extends Ls{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=pi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Gn[e]!==void 0){Gn[e].push({onLoad:t,onProgress:n,onError:i});return}Gn[e]=[],Gn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=Gn[e],d=h.body.getReader(),u=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let v=0;const g=new ReadableStream({start(p){M();function M(){d.read().then(({done:x,value:_})=>{if(x)p.close();else{v+=_.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let A=0,R=c.length;A<R;A++){const I=c[A];I.onProgress&&I.onProgress(T)}p.enqueue(_),M()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Z0(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return h.json();default:if(a===void 0)return h.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return h.arrayBuffer().then(m=>f.decode(m))}}}).then(h=>{pi.add(e,h);const c=Gn[e];delete Gn[e];for(let d=0,u=c.length;d<u;d++){const f=c[d];f.onLoad&&f.onLoad(h)}}).catch(h=>{const c=Gn[e];if(c===void 0)throw this.manager.itemError(e),h;delete Gn[e];for(let d=0,u=c.length;d<u;d++){const f=c[d];f.onError&&f.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Q0 extends Ls{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=pi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=or("img");function l(){c(),pi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(d){c(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class eb extends Ls{constructor(e){super(e)}load(e,t,n,i){const r=new Ut,o=new Q0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Ul extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const da=new Oe,ph=new C,mh=new C;class kl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mh),t.updateMatrixWorld(),da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class tb extends kl{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ws*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class nb extends Ul{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new tb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const gh=new Oe,qs=new C,ua=new C;class ib extends kl{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qs.setFromMatrixPosition(e.matrixWorld),n.position.copy(qs),ua.copy(n.position),ua.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ua),n.updateMatrixWorld(),i.makeTranslation(-qs.x,-qs.y,-qs.z),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh)}}class Gd extends Ul{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ib}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class sb extends kl{constructor(){super(new Il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vd extends Ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new sb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class tr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class rb extends Ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=pi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(h=>{t&&t(h),r.manager.itemEnd(e)}).catch(h=>{i&&i(h)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){return pi.add(e,h),t&&t(h),r.manager.itemEnd(e),h}).catch(function(h){i&&i(h),pi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(e,l),r.manager.itemStart(e)}}class ob{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_h(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=_h();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function _h(){return performance.now()}const Ol="\\[\\]\\.:\\/",ab=new RegExp("["+Ol+"]","g"),Fl="[^"+Ol+"]",lb="[^"+Ol.replace("\\.","")+"]",cb=/((?:WC+[\/:])*)/.source.replace("WC",Fl),hb=/(WCOD+)?/.source.replace("WCOD",lb),db=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),ub=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),fb=new RegExp("^"+cb+hb+db+ub+"$"),pb=["material","materials","bones","map"];class mb{constructor(e,t,n){const i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ab,"")}static parseTrackName(e){const t=fb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);pb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const o=e[i];if(o===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=mb;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class bh{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Vt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gb extends lr{constructor(e=10,t=10,n=4473924,i=8947848){n=new ke(n),i=new ke(i);const r=t/2,o=e/t,a=e/2,l=[],h=[];for(let u=0,f=0,m=-a;u<=t;u++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);const v=u===r?n:i;v.toArray(h,f),f+=3,v.toArray(h,f),f+=3,v.toArray(h,f),f+=3,v.toArray(h,f),f+=3}const c=new Gt;c.setAttribute("position",new Ct(l,3)),c.setAttribute("color",new Ct(h,3));const d=new Fi({vertexColors:!0,toneMapped:!1});super(c,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const vh=new C;let Xr,fa;class _b extends Mt{constructor(e=new C(0,0,1),t=new C(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Xr===void 0&&(Xr=new Gt,Xr.setAttribute("position",new Ct([0,0,0,0,1,0],3)),fa=new yo(0,.5,1,5,1),fa.translate(0,-.5,0)),this.position.copy(t),this.line=new xo(Xr,new Fi({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new tt(fa,new dn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{vh.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(vh,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class bb extends lr{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Gt;i.setAttribute("position",new Ct(t,3)),i.setAttribute("color",new Ct(n,3));const r=new Fi({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){const i=new ke,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class vb extends Bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ml);const xh=["front","back","left","right"],Yr=Math.PI/180;class xb{constructor(e){this.cfg=e,this.n=e.joints.length,this.nIk=e.joints.filter(t=>!t.gripper).length,this.lo=e.joints.map(t=>t.limit_deg[0]*Yr),this.hi=e.joints.map(t=>t.limit_deg[1]*Yr),this.axes=e.joints.map(t=>new C(...t.axis).normalize()),this.origins=e.joints.map(t=>new C(...t.origin))}n;nIk;lo;hi;axes;origins;refresh(){this.lo=this.cfg.joints.map(e=>e.limit_deg[0]*Yr),this.hi=this.cfg.joints.map(e=>e.limit_deg[1]*Yr)}clampQ(e){return e.map((t,n)=>Math.min(this.hi[n],Math.max(this.lo[n],t)))}fk(e,t=this.cfg.rail.position_m){const n=[],i=[],r=new C(...this.cfg.rail.axis);let o=new Oe().makeTranslation(r.x*t,r.y*t,r.z*t);n.push(o.clone());let a=new C;for(let l=0;l<this.n;l++){const h=this.origins[l],c=e[l]??0;o=o.clone().multiply(new Oe().makeTranslation(h.x-a.x,h.y-a.y,h.z-a.z)).multiply(new Oe().makeRotationAxis(this.axes[l],c)),i.push(o.clone()),n.push(o.clone().multiply(new Oe().makeTranslation(-h.x,-h.y,-h.z))),a=h}return{link:n,joint:i}}toolPose(e,t){const{link:n}=this.fk(e,t),i=n[this.cfg.tool.link],r=new C(...this.cfg.tool.offset).applyMatrix4(i),o=new Nt().setFromRotationMatrix(i);return{pos:r,quat:o}}jointFrames(e){const{joint:t}=this.fk(e);return t.map((n,i)=>({pos:new C().setFromMatrixPosition(n),axis:this.axes[i].clone().transformDirection(n)}))}poseAndJacobian(e,t=6,n=.3,i){const{link:r,joint:o}=this.fk(e,i),a=r[this.cfg.tool.link],l=new C(...this.cfg.tool.offset).applyMatrix4(a),h=new Nt().setFromRotationMatrix(a),c=this.nIk,d=Array.from({length:t},()=>new Array(c).fill(0)),u=Math.min(c,this.cfg.tool.link),f=new C,m=new C,v=new C,g=new C;for(let p=0;p<u;p++){const M=o[p];f.setFromMatrixPosition(M),m.copy(this.axes[p]).transformDirection(M),v.copy(l).sub(f),g.crossVectors(m,v),d[0][p]=g.x,d[1][p]=g.y,d[2][p]=g.z,t===6&&(d[3][p]=m.x*n,d[4][p]=m.y*n,d[5][p]=m.z*n)}return{pos:l,quat:h,J:d}}ik(e,t,n={}){const i=n.rotWeight??.3,r=e.quat&&i>0?6:3,o=this.nIk,a=n.damping??.02;let l=a;const h=n.iters??150,c=n.posTol??.001,d=n.rotTol??.05,u=this.clampQ(t),f=n.qPref??t,m=n.nullGain??.05;let v=u.slice(),g=1/0,p=0,M=1/0,x=0,_=0;for(;_<h;_++){const{pos:T,quat:A,J:R}=this.poseAndJacobian(u,r,i),I=new Array(r).fill(0),w=e.pos.clone().sub(T);I[0]=w.x,I[1]=w.y,I[2]=w.z;const y=w.length();let P=0;if(r===6){const se=ml(e.quat.clone().multiply(A.clone().invert()));I[3]=se.x*i,I[4]=se.y*i,I[5]=se.z*i,P=se.length()}const H=y*y+(i*P)**2;if(H<M-1e-12?(M-H>1e-9&&(x=0),M=H,v=u.slice(),g=y,p=P):x++,y<c&&P<d)return{q:u,posErr:y,rotErr:P,converged:!0,iters:_};if(x>=15&&(m<=0||x>=25))break;const z=Array.from({length:r},(se,be)=>Array.from({length:r},(Fe,We)=>{let Z=0;for(let re=0;re<o;re++)Z+=R[be][re]*R[We][re];return Z+(be===We?l*l:0)})),j=gl(z,I),K=new Array(o).fill(0);for(let se=0;se<o;se++)for(let be=0;be<r;be++)K[se]+=R[be][se]*j[be];if(m>0){const se=new Array(o).fill(0).map((We,Z)=>m*((f[Z]??0)-u[Z])),be=new Array(r).fill(0).map((We,Z)=>R[Z].reduce((re,ye,ue)=>re+ye*se[ue],0)),Fe=gl(z,be);for(let We=0;We<o;We++){let Z=0;for(let re=0;re<r;re++)Z+=R[re][We]*Fe[re];K[We]+=se[We]-Z}}const X=Math.max(...K.map(Math.abs)),q=X>.25?.25/X:1,Y=u.slice();let he=0;for(let se=0;se<o;se++)Y[se]=Math.min(this.hi[se],Math.max(this.lo[se],u[se]+K[se]*q)),he=Math.max(he,Math.abs(Y[se]-u[se]));if(he<1e-7)break;if(l<.4&&he>.02){const se=this.toolPose(Y),be=e.pos.distanceTo(se.pos),Fe=r===6?ml(e.quat.clone().multiply(se.quat.clone().invert())).length():0;if(be*be+(i*Fe)**2>H*1.15+1e-6){l=Math.min(.5,l*2.5);continue}l=Math.max(a,l*.7)}for(let se=0;se<o;se++)u[se]=Y[se]}return{q:v,posErr:g,rotErr:p,converged:!1,iters:_}}}function yb(s,e,t,n=15,i,r,o){let a=null;const l=s.cfg.poses.ready,h=m=>l.map((v,g)=>v+(m[g]??0)),c=[t,l,h([0,.3,0,-.3]),h([0,-.3,0,.3]),h([0,.2,0,0,0,-.2]),[0,-.2,0,-1.4,0,1.6,0,0],h([0,0,1.57]),h([0,0,-1.57])],d=new Nt().setFromAxisAngle(new C(0,0,1),(s.cfg.workspace.yaw_deg??0)*Math.PI/180),u=(m,v,g)=>{let p=1/0,M="";for(let _=0;_<s.nIk;_++){const T=m[_]*180/Math.PI,A=Math.min(T-s.cfg.joints[_].limit_deg[0],s.cfg.joints[_].limit_deg[1]-T);A<p&&(p=A,M=s.cfg.joints[_].name)}const x=t.slice();for(let _=0;_<s.nIk;_++)x[_]=m[_];return{ok:!0,q:x,posErr:v,tiltDeg:g,headroomDeg:p,limitingJoint:M}};if(o?.continuous){const m=s.ik({pos:e,quat:d},t,{qPref:t,nullGain:.02,iters:150});if(m.converged||m.posErr<.01){const v=u(m.q,m.posErr,0);let g=0;for(let p=0;p<s.nIk;p++)g=Math.max(g,Math.abs(v.q[p]-t[p]));if(v.headroomDeg>=2&&g<=.6&&!(i?.(v.q)??null))return v}}let f=null;for(const m of[!1,!0]){for(const v of c){const g=s.ik({pos:e,quat:d},v,{qPref:l,iters:250,...m?{rotWeight:.05}:{}});let p=0;if(m){const T=new C(0,0,1).applyQuaternion(s.toolPose(g.q).quat);p=Math.acos(Math.max(-1,Math.min(1,T.z)))*180/Math.PI}if(!((g.converged||g.posErr<(m?.005:.01))&&(!m||p<=n)))continue;let x=u(g.q,g.posErr,p),_=i?.(x.q)??null;if(_&&_.includes("would need")&&!m&&r&&(x=u(r(x.q,{pos:e,quat:d}),g.posErr,p),_=i?.(x.q)??null),_){a=_;continue}if((!f||x.headroomDeg>f.headroomDeg)&&(f=x),f.headroomDeg>=10)break}if(f)return f}return{ok:!1,q:t,posErr:1/0,tiltDeg:null,headroomDeg:null,limitingJoint:null,reason:a?`blocked: ${a}`:"unreachable"}}function ml(s){const e=s.clone();e.w<0&&e.set(-e.x,-e.y,-e.z,-e.w);const t=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z);if(t<1e-9)return new C(2*e.x,2*e.y,2*e.z);const n=2*Math.atan2(t,e.w);return new C(e.x,e.y,e.z).multiplyScalar(n/t)}function gl(s,e){const t=e.length,n=s.map((r,o)=>[...r,e[o]]);for(let r=0;r<t;r++){let o=r;for(let l=r+1;l<t;l++)Math.abs(n[l][r])>Math.abs(n[o][r])&&(o=l);[n[r],n[o]]=[n[o],n[r]];const a=n[r][r]||1e-12;for(let l=r+1;l<t;l++){const h=n[l][r]/a;for(let c=r;c<=t;c++)n[l][c]-=h*n[r][c]}}const i=new Array(t).fill(0);for(let r=t-1;r>=0;r--){let o=n[r][t];for(let a=r+1;a<t;a++)o-=n[r][a]*i[a];i[r]=o/(n[r][r]||1e-12)}return i}const yh={type:"change"},Bl={type:"start"},Wd={type:"end"},Kr=new hr,Mh=new di,Mb=Math.cos(70*pd.DEG2RAD),Dt=new C,sn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pa=1e-6;class wb extends vb{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Nt,this._lastTargetPosition=new C,this._quat=new Nt().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bh,this._sphericalDelta=new bh,this._scale=1,this._panOffset=new C,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new C,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Eb.bind(this),this._onPointerDown=Sb.bind(this),this._onPointerUp=Tb.bind(this),this._onContextMenu=Db.bind(this),this._onMouseWheel=Cb.bind(this),this._onKeyDown=Pb.bind(this),this._onTouchStart=Lb.bind(this),this._onTouchMove=Ib.bind(this),this._onMouseDown=Ab.bind(this),this._onMouseMove=Rb.bind(this),this._interceptControlDown=Nb.bind(this),this._interceptControlUp=Ub.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yh),this.update(),this.state=vt.NONE}update(e=null){const t=this.object.position;Dt.copy(t).sub(this.target),Dt.applyQuaternion(this._quat),this._spherical.setFromVector3(Dt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=sn:n>Math.PI&&(n-=sn),i<-Math.PI?i+=sn:i>Math.PI&&(i-=sn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Dt.setFromSpherical(this._spherical),Dt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Dt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const h=new C(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Dt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Kr.origin.copy(this.object.position),Kr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kr.direction))<Mb?this.object.lookAt(this.target):(Mh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kr.intersectPlane(Mh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pa||this._lastTargetPosition.distanceToSquared(this.target)>pa?(this.dispatchEvent(yh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?sn/60*this.autoRotateSpeed*e:sn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dt.setFromMatrixColumn(t,0),Dt.multiplyScalar(-e),this._panOffset.add(Dt)}_panUp(e,t){this.screenSpacePanning===!0?Dt.setFromMatrixColumn(t,1):(Dt.setFromMatrixColumn(t,0),Dt.crossVectors(this.object.up,Dt)),Dt.multiplyScalar(e),this._panOffset.add(Dt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Dt.copy(i).sub(this.target);let r=Dt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Sb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Eb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Tb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wd),this.state=vt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ab(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=vt.DOLLY;break;case ds.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=vt.ROTATE}break;case ds.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Bl)}function Rb(s){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Cb(s){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(s.preventDefault(),this.dispatchEvent(Bl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Wd))}function Pb(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Lb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=vt.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=vt.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Bl)}function Ib(s){switch(this._trackPointer(s),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=vt.NONE}}function Db(s){this.enabled!==!1&&s.preventDefault()}function Nb(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ub(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wh(s,e){if(e===qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===cl||e===dd){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===cl)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Sh extends Ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zb(t)}),this.register(function(t){return new Hb(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new Vb(t)}),this.register(function(t){return new Wb(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new qb(t)}),this.register(function(t){return new Bb(t)}),this.register(function(t){return new jb(t)}),this.register(function(t){return new Gb(t)}),this.register(function(t){return new Yb(t)}),this.register(function(t){return new Xb(t)}),this.register(function(t){return new Ob(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new ev(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=tr.extractUrlBase(e);o=tr.resolveURL(h,this.path)}else o=tr.extractUrlBase(e);this.manager.itemStart(e);const a=function(h){i?i(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Hd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(h){try{r.parse(h,o,function(c){t(c),r.manager.itemEnd(e)},a)}catch(c){a(c)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$d){try{o[nt.KHR_BINARY_GLTF]=new tv(e)}catch(d){i&&i(d);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new pv(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const d=this.pluginCallbacks[c](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){const d=r.extensionsUsed[c],u=r.extensionsRequired||[];switch(d){case nt.KHR_MATERIALS_UNLIT:o[d]=new Fb;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[d]=new nv(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[d]=new iv;break;case nt.KHR_MESH_QUANTIZATION:o[d]=new sv;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function kb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ob{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let h;const c=new ke(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],en);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new Vd(c),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Gd(c),h.distance=d;break;case"spot":h=new nb(c),h.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),h.decay=2,Wn(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(h),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Fb{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return dn}extendParams(e,t,n){const i=[];e.color=new ke(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(i)}}class Bb{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class zb{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(a,a)}return Promise.all(r)}}class Hb{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Gb{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Vb{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,zt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Wb{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class $b{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],en),Promise.all(r)}}class qb{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class jb{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,zt)),Promise.all(r)}}class Xb{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Yb{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Kb{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Jb{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Zb{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Qb{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,h=i.byteLength||0,c=i.count,d=i.byteStride,u=new Uint8Array(a,l,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(c*d);return o.decodeGltfBuffer(new Uint8Array(f),c,d,u,i.mode,i.filter),f})})}else return null}}class ev{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const h of i.primitives)if(h.mode!==gn.TRIANGLES&&h.mode!==gn.TRIANGLE_STRIP&&h.mode!==gn.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const h in o)a.push(this.parser.getDependency("accessor",o[h]).then(c=>(l[h]=c,l[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(h=>{const c=h.pop(),d=c.isGroup?c.children:[c],u=h[0].count,f=[];for(const m of d){const v=new Oe,g=new C,p=new Nt,M=new C(1,1,1),x=new F0(m.geometry,m.material,u);for(let _=0;_<u;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&M.fromBufferAttribute(l.SCALE,_),x.setMatrixAt(_,v.compose(g,p,M));for(const _ in l)if(_==="_COLOR_0"){const T=l[_];x.instanceColor=new fl(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);Mt.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}}const $d="glTF",js=12,Eh={JSON:1313821514,BIN:5130562};class tv{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,js),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$d)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-js,r=new DataView(e,js);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Eh.JSON){const h=new Uint8Array(e,js+o,a);this.content=n.decode(h)}else if(l===Eh.BIN){const h=js+o;this.body=e.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class nv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},h={};for(const c in o){const d=_l[c]||c.toLowerCase();a[d]=o[c]}for(const c in e.attributes){const d=_l[c]||c.toLowerCase();if(o[c]!==void 0){const u=n.accessors[e.attributes[c]],f=gs[u.componentType];h[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(c){return new Promise(function(d,u){i.decodeDracoFile(c,function(f){for(const m in f.attributes){const v=f.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}d(f)},a,h,en,u)})})}}class iv{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class sv{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class qd extends dr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,h=a*3,c=i-t,d=(n-t)/c,u=d*d,f=u*d,m=e*h,v=m-h,g=-2*f+3*u,p=f-u,M=1-g,x=p-u+d;for(let _=0;_!==a;_++){const T=o[v+_+a],A=o[v+_+l]*c,R=o[m+_+a],I=o[m+_]*c;r[_]=M*T+x*A+g*R+p*I}return r}}const rv=new Nt;class ov extends qd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return rv.fromArray(r).normalize().toArray(r),r}}const gn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Th={9728:Qt,9729:hn,9984:td,9985:Qr,9986:Ys,9987:$n},Ah={33071:fi,33648:co,10497:xs},ma={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_l={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ci={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},av={CUBICSPLINE:void 0,LINEAR:rr,STEP:sr},ga={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Jn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xn})),s.DefaultMaterial}function Pi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cv(s,e,t){let n=!1,i=!1,r=!1;for(let h=0,c=e.length;h<c;h++){const d=e[h];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let h=0,c=e.length;h<c;h++){const d=e[h];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(h){const c=h[0],d=h[1],u=h[2];return n&&(s.morphAttributes.position=c),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function hv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dv(s){let e;const t=s.extensions&&s.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_a(t.attributes):e=s.indices+":"+_a(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+_a(s.targets[n]);return e}function _a(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function bl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const fv=new Oe;class pv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new kb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new eb(this.options.manager):this.textureLoader=new rb(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Pi(r,a,i),Wn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[h,c]of o.children.entries())r(c,a.children[h])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(tr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ma[i.type],a=gs[i.componentType],l=i.normalized===!0,h=new a(i.count*o);return Promise.resolve(new Ht(h,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=ma[i.type],h=gs[i.componentType],c=h.BYTES_PER_ELEMENT,d=c*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,g;if(f&&f!==d){const p=Math.floor(u/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=t.cache.get(M);x||(v=new h(a,p*f,i.count*f/c),x=new Id(v,f/c),t.cache.add(M,x)),g=new ar(x,l,u%f/c,m)}else a===null?v=new h(i.count*l):v=new h(a,u,i.count*l),g=new Ht(v,l,m);if(i.sparse!==void 0){const p=ma.SCALAR,M=gs[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,T=new M(o[1],x,i.sparse.count*p),A=new h(o[2],_,i.sparse.count*l);a!==null&&(g=new Ht(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,I=T.length;R<I;R++){const w=T[R];if(g.setX(w,A[R*l]),l>=2&&g.setY(w,A[R*l+1]),l>=3&&g.setZ(w,A[R*l+2]),l>=4&&g.setW(w,A[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const h=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=o.name||a.name||"",c.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(c.name=a.uri);const u=(r.samplers||{})[o.sampler]||{};return c.magFilter=Th[u.magFilter]||hn,c.minFilter=Th[u.minFilter]||$n,c.wrapS=Ah[u.wrapS]||xs,c.wrapT=Ah[u.wrapT]||xs,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Qt&&c.minFilter!==hn,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",h=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){h=!0;const u=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const c=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(v){const g=new Ut(v);g.needsUpdate=!0,u(g)}),t.load(tr.resolveURL(d,r.path),m,void 0,f)})}).then(function(d){return h===!0&&a.revokeObjectURL(l),Wn(d,o),d.userData.mimeType=o.mimeType||uv(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=c,c}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Od,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Fi,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Jn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},h=[];if(l[nt.KHR_MATERIALS_UNLIT]){const d=i[nt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),h.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],en),a.opacity=u[3]}d.baseColorTexture!==void 0&&h.push(t.assignTexture(a,"map",d.baseColorTexture,zt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),h.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tn);const c=r.alphaMode||ga.OPAQUE;if(c===ga.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,c===ga.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==dn&&(h.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==dn&&(h.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==dn){const d=r.emissiveFactor;a.emissive=new ke().setRGB(d[0],d[1],d[2],en)}return r.emissiveTexture!==void 0&&o!==dn&&h.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(h).then(function(){const d=new o(a);return r.name&&(d.name=r.name),Wn(d,r),t.associations.set(d,{materials:e}),r.extensions&&Pi(i,d,r),d})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Rh(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const h=e[a],c=dv(h),d=i[c];if(d)o.push(d.promise);else{let u;h.extensions&&h.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?u=r(h):u=Rh(new Gt,h,t),i[c]={primitive:h,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,h=o.length;l<h;l++){const c=o[l].material===void 0?lv(this.cache):this.getDependency("material",o[l].material);a.push(c)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const h=l.slice(0,l.length-1),c=l[l.length-1],d=[];for(let f=0,m=c.length;f<m;f++){const v=c[f],g=o[f];let p;const M=h[f];if(g.mode===gn.TRIANGLES||g.mode===gn.TRIANGLE_STRIP||g.mode===gn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new U0(v,M):new tt(v,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===gn.TRIANGLE_STRIP?p.geometry=wh(p.geometry,dd):g.mode===gn.TRIANGLE_FAN&&(p.geometry=wh(p.geometry,cl));else if(g.mode===gn.LINES)p=new lr(v,M);else if(g.mode===gn.LINE_STRIP)p=new xo(v,M);else if(g.mode===gn.LINE_LOOP)p=new B0(v,M);else if(g.mode===gn.POINTS)p=new z0(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&hv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Wn(p,r),g.extensions&&Pi(i,p,g),t.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Pi(i,d[0],r),d[0];const u=new Lt;r.extensions&&Pi(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(pd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Il(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let h=0,c=o.length;h<c;h++){const d=o[h];if(d){a.push(d);const u=new Oe;r!==null&&u.fromArray(r.array,h*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Nl(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],h=[],c=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],m=i.samplers[f.sampler],v=f.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),h.push(m),c.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(h),Promise.all(c)]).then(function(d){const u=d[0],f=d[1],m=d[2],v=d[3],g=d[4],p=[];for(let M=0,x=u.length;M<x;M++){const _=u[M],T=f[M],A=m[M],R=v[M],I=g[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const w=n._createAnimationTracks(_,T,A,R,I);if(w)for(let y=0;y<w.length;y++)p.push(w[y])}return new j0(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,h=i.weights.length;l<h;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let h=0,c=a.length;h<c;h++)o.push(n.getDependency("node",a[h]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(h){const c=h[0],d=h[1],u=h[2];u!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(u,fv)});for(let f=0,m=d.length;f<m;f++)c.add(d[f]);return c})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(h){return i._getNodeRef(i.cameraCache,r.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){a.push(h)}),this.nodeCache[e]=Promise.all(a).then(function(h){let c;if(r.isBone===!0?c=new Ud:h.length>1?c=new Lt:h.length===1?c=h[0]:c=new Mt,c!==h[0])for(let d=0,u=h.length;d<u;d++)c.add(h[d]);if(r.name&&(c.userData.name=r.name,c.name=o),Wn(c,r),r.extensions&&Pi(n,c,r),r.matrix!==void 0){const d=new Oe;d.fromArray(r.matrix),c.applyMatrix4(d)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);return i.associations.has(c)||i.associations.set(c,{}),i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Lt;n.name&&(r.name=i.createUniqueName(n.name)),Wn(r,n),n.extensions&&Pi(t,r,n);const o=n.nodes||[],a=[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let c=0,d=l.length;c<d;c++)r.add(l[c]);const h=c=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Pn||u instanceof Ut)&&d.set(u,f);return c.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=h(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];ci[r.path]===ci.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let h;switch(ci[r.path]){case ci.weights:h=Es;break;case ci.rotation:h=Ts;break;case ci.position:case ci.scale:h=As;break;default:switch(n.itemSize){case 1:h=Es;break;case 2:case 3:default:h=As;break}break}const c=i.interpolation!==void 0?av[i.interpolation]:rr,d=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const m=new h(l[u]+"."+ci[r.path],t.array,d,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=bl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ts?ov:qd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function mv(s,e,t){const n=e.attributes,i=new Zn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,h=a.max;if(l!==void 0&&h!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(h[0],h[1],h[2])),a.normalized){const c=bl(gs[a.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new C,l=new C;for(let h=0,c=r.length;h<c;h++){const d=r[h];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const v=bl(gs[u.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Nn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Rh(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=_l[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return st.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Wn(s,e),mv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?cv(s,e.targets,t):s})}class gv extends Ld{constructor(){super();const e=new Kn;e.deleteAttribute("uv");const t=new Jn({side:Zt}),n=new Jn,i=new Gd(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new tt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new tt(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new tt(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new tt(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const h=new tt(e,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const c=new tt(e,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const d=new tt(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new tt(e,as(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new tt(e,as(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const m=new tt(e,as(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const v=new tt(e,as(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const g=new tt(e,as(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const p=new tt(e,as(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function as(s){const e=new dn;return e.color.setScalar(s),e}function _v(s,e){const t=s.attributes.position,n=t.count,i=s.index?s.index.array:Uint32Array.from({length:n},(_,T)=>T),r=i.length,o=r/3,a=new Int32Array(n),l=new Map;for(let _=0;_<n;_++){const T=`${Math.round(t.getX(_)*1e5)},${Math.round(t.getY(_)*1e5)},${Math.round(t.getZ(_)*1e5)}`;let A=l.get(T);A===void 0&&l.set(T,A=l.size),a[_]=A}const h=new Float32Array(o*3);for(let _=0;_<o;_++){const T=i[3*_],A=i[3*_+1],R=i[3*_+2],I=t.getX(R)-t.getX(A),w=t.getY(R)-t.getY(A),y=t.getZ(R)-t.getZ(A),P=t.getX(T)-t.getX(A),H=t.getY(T)-t.getY(A),z=t.getZ(T)-t.getZ(A),j=w*z-y*H,K=y*P-I*z,X=I*H-w*P,q=Math.hypot(j,K,X)||1;h[3*_]=j/q,h[3*_+1]=K/q,h[3*_+2]=X/q}const c=new Int32Array(l.size+1);for(let _=0;_<r;_++)c[a[i[_]]+1]++;for(let _=0;_<l.size;_++)c[_+1]+=c[_];const d=c.slice(0,l.size),u=new Int32Array(r);for(let _=0;_<r;_++)u[d[a[i[_]]]++]=_/3|0;const f=Math.cos(e),m=[],v=[],g=new Uint32Array(r),p=new Int32Array(n).fill(-1),M=[];for(let _=0;_<r;_++){const T=i[_],A=_/3|0,R=h[3*A],I=h[3*A+1],w=h[3*A+2];let y=0,P=0,H=0;for(let K=c[a[T]];K<c[a[T]+1];K++){const X=3*u[K];R*h[X]+I*h[X+1]+w*h[X+2]>f&&(y+=h[X],P+=h[X+1],H+=h[X+2])}const z=Math.hypot(y,P,H)||1;y/=z,P/=z,H/=z;let j=p[T];for(;j!==-1&&y*v[3*j]+P*v[3*j+1]+H*v[3*j+2]<.9999;)j=M[j];j===-1&&(j=M.length,M.push(p[T]),p[T]=j,m.push(t.getX(T),t.getY(T),t.getZ(T)),v.push(y,P,H)),g[_]=j}const x=new Gt;return x.setAttribute("position",new Ht(new Float32Array(m),3)),x.setAttribute("normal",new Ht(new Float32Array(v),3)),x.setIndex(new Ht(M.length>65535?g:Uint16Array.from(g),1)),x}function _i(s){const e=s.gripper;return e.cal?{open:e.cal.open_rad,closed:e.cal.closed_rad}:{open:0,closed:s.joints[s.joints.length-1].limit_deg[1]*Math.PI/180*e.close_frac}}function bv(s,e){const{open:t,closed:n}=_i(s);return(e-t)/(n-t||1)}function vv(s,e){const{open:t,closed:n}=_i(s);return t+Math.max(0,Math.min(1,e))*(n-t)}Mt.DEFAULT_UP.set(0,0,1);const Zs=12199,Ni=-.9,Ch=-.818,Ph=.033,ba={front:{pos:[0,2.3,-.45],target:[0,.3,-.5]},side:{pos:[2.3,.3,-.45],target:[0,.3,-.5]},top:{pos:[0,.299,1.8],target:[0,.3,-.8]},iso:{pos:[1.7,1.9,.2],target:[0,.3,-.5]}};class va{constructor(e,t,n={}){this.cfg=e,this.gripperModel=n.gripper??null;const i=e.joints.length;for(let h=0;h<=i;h++)this.meshesByLink.push([]);let r=this.root,o=new C;for(let h=0;h<i;h++){const c=new C(...e.joints[h].origin),d=new Lt;d.name=e.joints[h].name,d.position.copy(c).sub(o),r.add(d),this.joints.push(d),r=d,o=c}const a=new Jn({color:Zs,transparent:!0,opacity:.22,depthWrite:!1,roughness:.6,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3,depthFunc:lo}),l=new C(...e.joints[4].origin);this.crank.position.set(0,0,Ch).sub(l),this.joints[4].add(this.crank,this.rod),t.traverse(h=>{if(!h.isMesh)return;let c=-1,d="",u=h;for(;u;){const v=/^(crank|rod)_/.exec(u.name);if(v){d=v[1],c=5;break}const g=/^link(\d+)_/.exec(u.name);if(g){c=+g[1];break}u=u.parent}if(c<0)return;const f=h,m=new tt(f.geometry,n.ghost?a:f.material);if(m.name=h.name,m.castShadow=!n.ghost,m.receiveShadow=!n.ghost,c===0)m.name==="link0_rail"&&(m.position.x=e.rail.mesh_offset_x??0),this.root.add(m);else if(d==="crank")m.position.set(0,0,-Ch),this.crank.add(m);else if(d==="rod")m.position.copy(l).multiplyScalar(-1),this.rod.add(m);else{const v=new C(...e.joints[c-1].origin);m.position.copy(v).multiplyScalar(-1),this.joints[c-1].add(m)}this.meshesByLink[c].push(m)}),this.buildGripper(n.ghost?a:null)}root=new Lt;joints=[];crank=new Lt;rod=new Lt;meshesByLink=[];fingers=[];gripperModel=null;grip={stroke:.095,openRad:0,closeRad:1,half:.0445};buildGripper(e){const t=this.cfg.gripper,n=new Lt,i=new C(...this.cfg.joints[6].origin);n.position.copy(i).multiplyScalar(-1),this.joints[6].add(n),this.grip.stroke=t.stroke_m,this.grip.closeRad=_i(this.cfg).closed,this.grip.openRad=_i(this.cfg).open;const r=this.cfg.tool.offset[0],o=this.cfg.tool.offset[1],a=t.mount_z,l=(M,x=.55,_=.1)=>e??new Jn({color:M,roughness:x,metalness:_}),h=(M,x,_,T,A,R,I,w=n)=>{const y=new tt(new Kn(M,x,_),T);return y.position.set(A,R,I),y.castShadow=y.receiveShadow=!e,w.add(y),y};if(this.gripperModel){const M=l(2303535,.7,.05);for(const x of["body","finger_r","finger_l"]){const _=new Lt;this.gripperModel.getObjectByName(x)?.traverse(T=>{const A=T;if(!A.isMesh)return;const R=new tt(A.geometry,M);R.castShadow=R.receiveShadow=!e,_.add(R)}),n.add(_),x!=="body"&&this.fingers.push(_)}this.turnAndOpen(n,r,o);return}const c=l(2303535,.6,.15),d=l(12896984,.5,.3),u=l(1316379,.9,0),f=new tt(new yo(.031,.031,.006,40),d);f.rotation.x=Math.PI/2,f.position.set(r,o,a-.003),f.castShadow=!e,n.add(f);const m=t.body_h;h(.118,.05,m-.006,c,r,o,a-.006-(m-.006)/2),h(.108,.026,.004,d,r,o,a-m-.002),h(.012,.05,.012,c,r+.065,o,a-.014),h(.012,.05,.012,c,r-.065,o,a-.014);const v=a-m-.004,g=t.finger_len,p=v-g/2;for(let M=0;M<2;M++){const x=new Lt;x.position.set(r,o,0),n.add(x),h(.012,.044,.01,d,0,0,v-.005,x),h(.008,.04,g-.01,d,0,0,v-.01-(g-.01)/2,x);const _=h(.002,.036,.022,u,0,0,p-g/2+.013,x);_.userData.pad=!0,this.fingers.push(x)}this.turnAndOpen(n,r,o)}turnAndOpen(e,t,n){const i=(this.cfg.gripper.mount_yaw_deg??0)*Math.PI/180,r=new C(t,n,0);e.rotation.z=i,e.position.add(r).sub(r.clone().applyAxisAngle(new C(0,0,1),i)),this.setGripper(0)}refreshGripper(){const e=_i(this.cfg);this.grip.closeRad=e.closed,this.grip.openRad=e.open}setGripper(e){const t=Math.max(0,Math.min(1,e));if(this.gripperModel){this.fingers[0]?.position.setX(-.013*t),this.fingers[1]?.position.setX(.013*t);return}const n=.003+(this.grip.stroke/2-.003)*(1-t);this.grip.half=n;const i=this.cfg.tool.offset[0],r=.004;this.fingers[0]?.position.setX(i+n+r),this.fingers[1]?.position.setX(i-n-r),this.fingers.forEach((o,a)=>o.children.forEach(l=>{l.userData.pad&&(l.position.x=(a===0?-1:1)*(r+.001))}))}setQ(e,t=this.cfg.rail.position_m){const n=this.cfg.rail.axis;this.root.position.set(n[0]*t,n[1]*t,n[2]*t),this.cfg.joints.forEach((r,o)=>{const a=new C(...r.axis).normalize();this.joints[o].quaternion.setFromAxisAngle(a,e[o]??0)});const i=e[5]??0;this.crank.quaternion.setFromAxisAngle(new C(0,1,0),i),this.rod.position.set(Ph*(Math.cos(i)-1),0,-Ph*Math.sin(i)),this.setGripper(((e[e.length-1]??0)-this.grip.openRad)/(this.grip.closeRad-this.grip.openRad||1))}}class xv{constructor(e,t,n){this.host=e,this.cfg=t,this.kin=n,this.renderer=new I0({antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Jh,this.renderer.toneMapping=Qh,this.renderer.toneMappingExposure=1.05,e.appendChild(this.renderer.domElement),this.renderer.domElement.style.display="block",this.scene.background=new ke(16054012);const i=new dl(this.renderer);this.scene.environment=i.fromScene(new gv,.04).texture,this.scene.environmentIntensity=.7,this.camera=new Jt(38,1,.05,20),this.controls=new wb(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.setView("iso",!1);const r=new Vd(16777215,1.6);r.position.set(1.2,-1,1.6),r.castShadow=!0,r.shadow.mapSize.set(2048,2048);const o=r.shadow.camera;o.left=-1.6,o.right=1.6,o.top=1.6,o.bottom=-1.6,o.near=.1,o.far=6,r.shadow.bias=-2e-4,r.shadow.normalBias=.004,r.shadow.radius=3,r.target.position.set(.3,0,-.8),this.scene.add(r,r.target);const a=new tt(new Kn(2,2,.04),new Jn({color:16777215,roughness:.9,metalness:0}));a.position.set(0,.3,Ni-.02),a.receiveShadow=!0;const l=new gb(2,20,Zs,Zs);l.rotation.x=Math.PI/2,l.position.set(0,.3,Ni+.001),l.material.transparent=!0,l.material.opacity=.12,this.tableGroup.add(a,l),this.tableGroup.visible=t.workspace.table_enabled!==!1,this.scene.add(this.tableGroup,this.env,this.wallsGroup);for(const d of t.workspace.obstacles??[]){const u=new Kn(d.max[0]-d.min[0],d.max[1]-d.min[1],d.max[2]-d.min[2]),f=new tt(u,new Jn({color:9080985,transparent:!0,opacity:.35,depthWrite:!1}));f.add(new lr(new uh(u),new Fi({color:5988714,transparent:!0,opacity:.6}))),f.position.set((d.min[0]+d.max[0])/2,(d.min[1]+d.max[1])/2,(d.min[2]+d.max[2])/2),this.scene.add(f)}this.toolDot=new tt(new po(.008),new dn({color:16726832})),this.toolDot.material.depthTest=!1,this.toolDot.renderOrder=10,this.toolAxes.renderOrder=10,this.toolAxes.material.depthTest=!1,this.scene.add(this.toolAxes,this.toolDot),this.scene.add(this.gizmoGroup);const h=new C(...t.joints[1].origin),c=new C(...t.tool.offset).sub(h).length();this.envelope=new tt(new po(c,40,24),new dn({color:Zs,wireframe:!0,transparent:!0,opacity:.07})),this.envelope.position.set(0,0,h.z),this.envelope.visible=!1,this.scene.add(this.envelope),new ResizeObserver(()=>this.resize()).observe(e);for(const d of["pointerdown","pointermove","pointerup","wheel","click","input","change","keydown","resize"])window.addEventListener(d,()=>this.invalidate(),{passive:!0,capture:!0});this.resize()}renderer;scene=new Ld;camera;controls;rig;ghost;peerRig;peerGroup=new Lt;env=new Lt;tableGroup=new Lt;wallsGroup=new Lt;setWalls(e){this.wallsGroup.clear();const t=1.2,n=1.1,i=-1.12+t/2;for(const r of["front","back","left","right"]){const o=e?.[r];if(!o?.on)continue;const l=r==="left"||r==="right"?new Oi(t,n):new Oi(n,t),h=new dn({color:13904159,transparent:!0,opacity:.045,side:Tn,depthWrite:!1}),c=new tt(l,h),d=new lr(new uh(l),new Fi({color:13904159,transparent:!0,opacity:.35})),u=new Lt;u.add(c,d),r==="back"||r==="front"?(u.rotation.x=Math.PI/2,u.position.set(0,r==="back"?-o.d:o.d,i)):(u.rotation.y=Math.PI/2,u.position.set(r==="left"?-o.d:o.d,0,i)),this.wallsGroup.add(u)}}gizmoGroup=new Lt;labels=[];envelope;toolAxes=new bb(.09);toolDot;jointMarks=[];template;async load(e){const t=await new Sh().loadAsync(e);this.template=t.scene;const n={metal:-2,motor:-1,printed:0,rail:0,jaw:0};t.scene.traverse(r=>{r.name==="link0_rail"&&(r.position.x+=this.cfg.rail.mesh_offset_x??0);const o=r;if(!o.isMesh)return;o.geometry=_v(o.geometry,Math.PI/5);const a=Array.isArray(o.material)?o.material[0]:o.material;a.flatShading=!1,a.roughness=Math.max(.6,a.roughness),a.metalness=Math.min(.15,a.metalness),a.polygonOffset=!0,a.polygonOffsetFactor=n[a.name]??0,a.polygonOffsetUnits=n[a.name]??0});const i=await new Sh().loadAsync(e.replace(/arm\.glb$/,"gripper.glb")).then(r=>r.scene,()=>null);this.rig=new va(this.cfg,t.scene,{gripper:i}),this.ghost=new va(this.cfg,t.scene,{ghost:!0,gripper:i}),this.scene.add(this.rig.root,this.ghost.root),this.peerRig=new va(this.cfg,t.scene,{gripper:i}),this.peerRig.meshesByLink[0].forEach(r=>r.visible=r.name!=="link0_rail"),this.peerGroup.add(this.peerRig.root),this.peerGroup.visible=!1,this.scene.add(this.peerGroup),this.buildGizmos(),this.setQ(this.cfg.joints.map(r=>r.home),this.cfg.joints.map(r=>r.home))}buildGizmos(){this.cfg.joints.forEach((e,t)=>{const n=new C(...e.axis).normalize(),i=new _b(n,new C,.16,e.verified?Zs:14711296,.035,.02),r=i.line.material;r.depthTest=!1,i.cone.material.depthTest=!1,i.renderOrder=9,i.position.set(0,0,0),i.position.copy(n).multiplyScalar(-.08),this.rig.joints[t].add(i);const o=yv(e.name,e.verified);o.position.copy(n).multiplyScalar(.19).add(new C(0,0,0)),this.rig.joints[t].add(o),this.labels.push(o),this.jointMarks.push(i,o)}),this.setGizmos(!0)}rebuildGizmos(){for(const e of this.jointMarks){e.removeFromParent();const t=e;t.material&&t.material.map&&t.material.map.dispose()}this.jointMarks=[],this.labels=[],this.buildGizmos()}setGizmos(e){this.jointMarks.forEach(t=>t.visible=e)}setEnvelope(e){this.envelope.visible=e}ghostOn=!0;setPeer(e,t){this.peerGroup.visible=e!==null,!(!e||!this.peerRig)&&(this.peerGroup.position.set(-t,0,0),this.peerGroup.scale.set(-1,1,1),this.peerRig.setQ(e,0),this.invalidate())}setGhost(e){this.ghostOn=e}setQ(e,t,n){const i=[...e,...t];i.some((a,l)=>!(Math.abs(a-this.drawnPose[l])<1e-4))&&(this.drawnPose=i,this.invalidate()),this.rig.setQ(e,n),this.ghost.setQ(t,n);let r=0;for(let a=0;a<e.length;a++)r=Math.max(r,Math.abs((t[a]??0)-e[a]));this.ghost.root.visible=this.ghostOn&&r>.02;const o=this.kin.toolPose(e,n);this.toolAxes.position.copy(o.pos),this.toolAxes.quaternion.copy(o.quat),this.toolDot.position.copy(o.pos)}shifted(e){const t=-(this.cfg.bimanual?.spacing_m??0)/2;return{pos:[e.pos[0]+t,e.pos[1],e.pos[2]],target:[e.target[0]+t,e.target[1],e.target[2]]}}setView(e,t=!0){if(e==="tool")return;const n=this.shifted(ba[e]);this.camera.position.set(...n.pos),this.controls.target.set(...n.target),this.controls.update()}capture(e={}){const t=e.width??960,n=e.height??640,i=this.camera.position.clone(),r=this.controls.target.clone(),o=this.camera.aspect,a=this.renderer.getSize(new Ce),l=this.renderer.getPixelRatio();if(e.pos&&e.target)this.camera.position.set(e.pos[0],e.pos[1],e.pos[2]),this.controls.target.set(e.target[0],e.target[1],e.target[2]);else if(e.view&&e.view in ba){const c=this.shifted(ba[e.view]);this.camera.position.set(...c.pos),this.controls.target.set(...c.target)}else if(e.view==="tool"){const c=this.kin.toolPose(this.lastQ??this.cfg.joints.map(u=>u.home)),d=new C(.35,-.5,.2);this.camera.position.copy(c.pos).add(d),this.controls.target.copy(c.pos)}this.renderer.setPixelRatio(1),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.controls.target),this.renderer.render(this.scene,this.camera);const h=this.renderer.domElement.toDataURL("image/png");return this.camera.position.copy(i),this.controls.target.copy(r),this.renderer.setPixelRatio(l),this.renderer.setSize(a.x,a.y,!1),this.camera.aspect=o,this.camera.updateProjectionMatrix(),this.controls.update(),this.invalidate(),h}renderPose(e,t,n={}){const i=new Set([this.rig.root]),r=this.scene.children.filter(a=>!i.has(a)&&a.visible&&!a.isLight);r.forEach(a=>a.visible=!1),this.rig.setQ(e,this.cfg.rail.position_m);const o=this.capture({pos:[0,2.25,-.5],target:[0,0,-.55],width:n.width??440,height:n.height??560});return this.rig.setQ(t,this.cfg.rail.position_m),r.forEach(a=>a.visible=!0),o}lastQ=null;drawUntil=0;drawnAt=0;drawnPose=[];invalidate(){this.drawUntil=performance.now()+500}render(){const e=this.controls.update();if(!this.renderer.xr.isPresenting){if(!this.host.clientWidth)return;const t=performance.now();if(!e&&t>this.drawUntil&&t-this.drawnAt<250)return;this.drawnAt=t}this.renderer.render(this.scene,this.camera)}resize(){this.drawUntil=performance.now()+500;const e=this.host.clientWidth||800,t=this.host.clientHeight||500;this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}}function yv(s,e){const t=document.createElement("canvas");t.width=128,t.height=64;const n=t.getContext("2d");n.fillStyle=e?"#002FA7":"#E07A00";const i=14;n.beginPath(),n.roundRect(8,10,112,44,i),n.fill(),n.fillStyle="#fff",n.font='600 26px "DM Mono", ui-monospace, monospace',n.textAlign="center",n.textBaseline="middle",n.fillText(s,64,33);const r=new Fd(t);r.colorSpace=zt;const o=new Dd({map:r,depthTest:!1,transparent:!0}),a=new D0(o);return a.scale.set(.09,.045,1),a.renderOrder=11,a}const Lh=Math.PI/180,Ih=1.15;function Mv(s,e){return{q:e.slice(),dq:new Array(s).fill(0),cur:new Array(s).fill(0),temp:new Array(s).fill(30),cmd:e.slice(),armed:!1,estop:!1,enabled:!1,fault:null,ts:0}}class jd{constructor(e){this.cfg=e,this.state=Mv(e.joints.length,e.joints.map(t=>t.home))}state;connected=!1;stateCbs=[];eventCbs=[];onState(e){this.stateCbs.push(e)}onEvent(e){this.eventCbs.push(e)}dispose(){}emit(){for(const e of this.stateCbs)e(this.state)}}class wv extends jd{kind="sim";label="SIM";target;lastCmd=0;objectInJaws=null;cal=null;constructor(e){super(e),this.connected=!0,this.target=this.state.q.slice(),this.state.armed=!0,this.state.enabled=!0}setTarget(e){this.target=e.slice(),this.lastCmd=performance.now()}setArmed(e){this.state.armed=e}setEnabled(e){this.state.enabled=e}setCalibration(e,t=.5,n={}){this.cal=e===null?null:{joint:e,torque:t,lead:n.lead??.05}}get calibrationJoint(){return this.cal?this.cal.joint:null}estop(){this.cal=null,this.state.estop=!0,this.state.enabled=!1,this.state.fault="E-STOP"}clearEstop(){this.state.estop=!1,this.state.fault=null}tick(e){const t=this.state,{joints:n}=this.cfg;t.ts+=e;for(let i=0;i<n.length;i++){const r=n[i],o=r.limit_deg[0]*Lh,a=r.limit_deg[1]*Lh;let l=Math.min(a,Math.max(o,this.target[i]??t.q[i]));r.gripper&&this.objectInJaws!==null&&l>this.objectInJaws&&(l=this.objectInJaws),t.cmd[i]=l;const h=t.armed&&t.enabled&&!t.estop;let c=0;if(h){const v=l-t.q[i],g=this.cal&&this.cal.joint===i?this.cal:null,p=g?Math.min(r.max_vel,.3):r.max_vel,M=Math.max(-p,Math.min(p,v*(g?6:10))),x=p*8;c=t.dq[i]+Math.max(-x*e,Math.min(x*e,M-t.dq[i]))}else c=t.dq[i]*Math.max(0,1-12*e);t.dq[i]=c,t.q[i]+=c*e,r.gripper&&t.q[i]>Ih&&(t.q[i]=Ih,t.dq[i]=0,c=0);const d=t.cmd[i]-t.q[i],u=this.cal&&this.cal.joint===i?this.cal:null,f=u?Math.min(r.kp,u.torque/u.lead):r.kp,m=h?Math.min(u?u.torque*1.5:r.max_torque,Math.abs(f*d)+Math.abs(r.kd*c)+(u?0:.05*r.max_torque)):0;t.cur[i]+=(m/(r.max_torque||1)*6-t.cur[i])*Math.min(1,e*12),t.temp[i]+=(t.cur[i]*t.cur[i]*.02-(t.temp[i]-30)*.003)*e*10}this.emit()}}class $e extends jd{constructor(e,t,n){super(e),this.url=t,this.onStatus=n,this.target=this.state.q.slice(),this.open()}kind="bridge";label="BRIDGE";ws=null;lastSend=0;reconnectT=null;target;renderHandler=null;driver="";source="ui";disposed=!1;streaming=!1;setRenderHandler(e){this.renderHandler=e}open(){this.onStatus("connecting");let e;try{e=new WebSocket(this.url)}catch{this.onStatus("error"),this.scheduleReconnect();return}this.ws=e,e.onopen=()=>{this.connected=!0,this.onStatus("connected"),this.send({type:"hello",client:"web",source:this.source}),this.send({type:"get_hw"})},e.onclose=()=>{this.disposed||(this.connected=!1,this.streaming=!1,this.state.armed=!1,this.state.enabled=!1,this.state.cal=void 0,this.state.guide=null,this.onStatus("disconnected"),this.scheduleReconnect())},e.onerror=()=>this.onStatus("error"),e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}if(n.type==="state"){const i=this.state;for(const r of["q","dq","cur","temp","cmd"])Array.isArray(n[r])&&(i[r]=n[r]);i.armed=!!n.armed,i.estop=!!n.estop,i.enabled=!!n.enabled,i.fault=n.fault??null,i.blocked=n.blocked??null,i.guide=n.guide??null,i.held=n.held??null,i.warn=n.warn??[],i.grip=n.grip,i.gain=n.gain??"normal",i.support=!!n.support,i.gfit_rev=n.gfit_rev??0,i.cal=n.cal??null,i.ts=n.ts??i.ts,n.driver&&(this.driver=n.driver,this.label=`BRIDGE · ${n.driver}`),this.emit()}else if(n.type==="render_request"&&this.renderHandler){const i=this.renderHandler(n);this.send({type:"render_result",id:n.id,png:i})}else for(const i of this.eventCbs)i(n)}}scheduleReconnect(){this.reconnectT===null&&(this.reconnectT=window.setTimeout(()=>{this.reconnectT=null,this.connected||this.open()},1500))}request(e){this.send(e)}send(e){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}setTarget(e){this.target=e.slice(),this.streaming&&this.flush()}claim(){this.streaming||(this.streaming=!0,this.send({type:"cmd",q:this.state.cmd,source:this.source}))}release(){this.streaming&&(this.streaming=!1,this.send({type:"release"}))}sendScene(e){this.send({type:"scene",objects:e})}flush(){const e=performance.now();e-this.lastSend<18||(this.lastSend=e,this.send({type:"cmd",q:this.target,source:this.source}))}setArmed(e){this.send({type:"arm",value:e})}setEnabled(e){this.send({type:"enable",value:e})}setCalibration(e,t=.5,n={}){this.send({type:"cal_mode",joint:e,torque_nm:t,relax:!!n.relax,lead:n.lead??.05})}estop(){this.send({type:"estop"}),this.state.estop=!0}clearEstop(){this.send({type:"clear_estop"})}command(e,t={}){this.send({type:"command",cmd:e,args:t})}tick(e){if(!this.streaming)return;const t=performance.now();t-this.lastSend>100&&(this.lastSend=t,this.send({type:"cmd",q:this.target,source:this.source}))}dispose(){this.disposed=!0,this.connected=!1,this.streaming=!1,this.reconnectT!==null&&clearTimeout(this.reconnectT),this.reconnectT=null,this.ws&&(this.ws.onmessage=this.ws.onerror=this.ws.onopen=null),this.ws?.close()}}function Sv(s){if(s<=2)return s===2?[1]:[];const e=[];let t=[[0,s]];for(;t.length;){const n=[];for(const[i,r]of t){const o=i+r>>1;i<o&&o<r&&(e.push(o),o-i>1&&n.push([i,o]),r-o>1&&n.push([o,r]))}t=n}return e}function un(s,e,t,n=.02,i){if(t(e))return!1;const r=i??s.length;let o=0;for(let l=0;l<r;l++)o=Math.max(o,Math.abs(e[l]-s[l]));const a=Math.max(1,Math.ceil(o/n));if(a<=1)return!0;for(const l of Sv(a)){const h=l/a;if(t(s.map((c,d)=>c+(e[d]-c)*h)))return!1}return!0}function Ev(s,e,t,n){if(s.length<2)return[e.slice(),t.slice()];const i=[s[0].slice()];for(let l=n;l<e.length;l++)i[0][l]=e[l];if(e.length<=n){for(let l=1;l<s.length;l++)i.push(s[l].slice());return i[i.length-1]=t.slice(),i}const r=[];let o=0;for(let l=0;l<s.length-1;l++){let h=0;for(let d=0;d<n;d++)h+=(s[l+1][d]-s[l][d])**2;const c=Math.sqrt(h);r.push(c),o+=c}o||(o=1);let a=0;for(let l=1;l<s.length;l++){a+=r[l-1];const h=a/o,c=s[l].slice();for(let d=n;d<e.length;d++)c[d]=e[d]+(t[d]-e[d])*h;i.push(c)}return i[i.length-1]=t.slice(),i}function oo(s,e,t=1e-6){if(!s.length)return[];const n=[s[0].slice()];for(let i=1;i<s.length;i++){const r=s[i],o=n[n.length-1];let a=0;for(let l=0;l<e;l++)a=Math.max(a,Math.abs(r[l]-o[l]));a>t&&n.push(r.slice())}return n.length===1?n.push(s[s.length-1].slice()):n[n.length-1]=s[s.length-1].slice(),n}function Qs(s,e,t,n,i=100){if(s.length<3)return s;const r=[s[0]];let o=0;for(;o<s.length-1;){let l=s.length-1;for(;l>o+1&&!un(s[o],s[l],e,.02,n);)l--;r.push(s[l]),o=l}let a=r;for(let l=0;l<i&&a.length>2;l++){const h=Math.floor(t()*a.length),c=Math.floor(t()*a.length),[d,u]=h<c?[h,c]:[c,h];u-d>1&&un(a[d],a[u],e,.02,n)&&(a=[...a.slice(0,d+1),...a.slice(u)])}return a}function Xd(s,e,t,n,i,r=1,o=.04){const a=s.ik({pos:e,quat:t},n,{rotWeight:r,rotTol:o,qPref:n,nullGain:.02,iters:120});if(!(a.converged||a.posErr<.005&&a.rotErr<Math.max(.08,o*1.5)))return null;const l=i.slice();for(let h=0;h<s.nIk;h++)l[h]=a.q[h];return l}function Tv(s,e,t,n){if(!t(e))return[e.slice()];const i=s.nIk,{pos:r,quat:o}=s.toolPose(e);for(const f of[.03,.06,.1,.15]){const m=s.ik({pos:new C(r.x,r.y,r.z+f),quat:o},e,{rotWeight:.1,qPref:e,nullGain:.02,iters:100}),v=e.slice();for(let g=0;g<i;g++)v[g]=Math.min(s.hi[g],Math.max(s.lo[g],m.q[g]));if(!t(v))return[e.slice(),v]}const a=e.slice();for(let f=0;f<i;f++)a[f]=Math.min(s.hi[f],Math.max(s.lo[f],s.cfg.poses.ready[f]));if(!t(a))for(const f of[.08,.16,.3,.5,.8,1]){const m=e.map((v,g)=>g<i?v+(a[g]-v)*f:v);if(!t(m))return[e.slice(),m]}const l=zl(101),h=()=>{const f=Math.max(1e-9,l()),m=l();return Math.sqrt(-2*Math.log(f))*Math.cos(2*Math.PI*m)};let c=e.slice();const d=[c.slice()];let u=n?n(c):-1e9;for(let f=0;f<8;f++){let m=null,v=u;for(const g of[.05,.12,.22,.36]){for(let p=0;p<30;p++){const M=c.slice();for(let x=0;x<i;x++)M[x]=Math.min(s.hi[x],Math.max(s.lo[x],c[x]+h()*g));if(!t(M))return d.push(M),d;if(n){const x=n(M);x>v+1e-4&&(v=x,m=M)}}if(m)break}if(!m)break;c=m,u=v,d.push(c.slice())}return null}function Dh(s,e,t,n,i=.02){const{pos:r,quat:o}=s.toolPose(e);if(r.z>=t-.001)return[e.slice()];const a=Math.max(1,Math.ceil((t-r.z)/i));for(const[l,h]of[[1,.04],[.25,.15]]){const c=[e.slice()];let d=e.slice(),u=!0;for(let f=1;f<=a;f++){const m=Xd(s,new C(r.x,r.y,r.z+(t-r.z)*f/a),o,d,e,l,h);if(!m||n(m)||!un(c[c.length-1],m,n,.02,s.nIk)){u=!1;break}c.push(m),d=m}if(u)return c}return null}function Av(s,e,t,n,i=.02){const r=s.toolPose(e),o=s.toolPose(t),a=Math.max(1,Math.ceil(r.pos.distanceTo(o.pos)/i)),l=[e.slice()];let h=e.slice();for(let d=1;d<=a;d++){const u=d/a,f=Xd(s,r.pos.clone().lerp(o.pos,u),r.quat.clone().slerp(o.quat,u),h,e);if(!f||n(f)||!un(l[l.length-1],f,n,.02,s.nIk))return null;l.push(f),h=f}if(!un(l[l.length-1],t,n,.02,s.nIk))return null;let c=0;for(let d=0;d<s.nIk;d++)c=Math.max(c,Math.abs(l[l.length-1][d]-t[d]));return c>1e-4?l.push(t.slice()):l[l.length-1]=t.slice(),l}function zl(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Nh(s,e,t,n,i,r,o,a=2e3,l=.25,h){const c=zl(7),d=performance.now()+o,u=n.slice(0,r).map((T,A)=>Math.max(T,Math.min(s[A],e[A])-.5)),f=i.slice(0,r).map((T,A)=>Math.min(T,Math.max(s[A],e[A])+.5)),m=s.slice(),v=e.slice();for(let T=r;T<v.length;T++)v[T]=s[T];const g=[{n:[m],p:[-1]},{n:[v],p:[-1]}],p=(T,A)=>{let R=0;for(let I=0;I<r;I++){const w=T[I]-A[I];R+=w*w}return Math.sqrt(R)},M=(T,A)=>{let R=0,I=1/0;for(let P=0;P<T.n.length;P++){const H=p(T.n[P],A);H<I&&(I=H,R=P)}if(I<1e-9)return[R,!0];const w=T.n[R],y=A.slice();if(I>l)for(let P=0;P<r;P++)y[P]=w[P]+(A[P]-w[P])/I*l;return un(w,y,t,.02,r)?(T.n.push(y),T.p.push(R),[T.n.length-1,I<=l]):[-1,!1]},x=(T,A)=>{const R=[];for(;A!==-1;A=T.p[A])R.push(T.n[A]);return R.reverse()};let _=0;for(let T=0;T<a&&performance.now()<d;T++){const A=g[_],R=g[1-_],I=c(),w=m.slice();if(I<.15)for(let P=0;P<r;P++)w[P]=R.n[R.n.length-1][P];else if(I<.2)for(let P=0;P<r;P++)w[P]=R.n[0][P];else if(I<.25&&h)for(let P=0;P<r;P++)w[P]=Math.min(i[P],Math.max(n[P],h[P]));else if(I<.5)for(let P=0;P<r;P++)w[P]=u[P]+c()*(f[P]-u[P]);else for(let P=0;P<r;P++)w[P]=n[P]+c()*(i[P]-n[P]);const[y]=M(A,w);if(y>=0){const P=A.n[y];for(;performance.now()<d;){const[H,z]=M(R,P);if(H<0)break;if(z){const j=x(A,y);let K=x(R,H).reverse();K.length>1?K=K.slice(1):K.length===1&&j.length&&p(j[j.length-1],K[0])<1e-6&&(K=[]);let X=_===0?[...j,...K]:[...K.slice().reverse(),...j.slice().reverse()];return p(X[0],s)>1e-9&&(X=X.reverse()),Qs(oo(X,r),t,c,r,100)}}}_=1-_}return null}function Rv(s,e,t,n,i,r=1500,o){const a=performance.now();if(n(t))return null;let l=[],h=e.slice();if(n(h)){const g=Tv(s,h,n,o);if(!g)return null;l=g.slice(0,-1),h=g[g.length-1]}const c=g=>{const p=[...l,...g];return Ev(p,p[0],t,s.nIk)};if(un(h,t,n,.02,s.nIk))return c([h,t]);const d=s.lo,u=s.hi,f=zl(7);for(const g of[0,.06,.14,-.02,-.04]){if(performance.now()-a>r)break;const p=Dh(s,h,i+g,n),M=Dh(s,t,i+g,n);if(!p||!M)continue;const x=p[p.length-1],_=M[M.length-1],T=M.slice().reverse();if(un(x,_,n,.02,s.nIk))return c(Qs(oo([...p,...T],s.nIk),n,f,s.nIk,60));const A=Av(s,x,_,n);if(A)return c(Qs(oo([...p.slice(0,-1),...A,...T.slice(1)],s.nIk),n,f,s.nIk,60));const R=Math.max(150,Math.min(500,r-(performance.now()-a))),I=Nh(x,_,n,d,u,s.nIk,R,800,.25);if(I)return c(Qs(oo([...p.slice(0,-1),...I,...T.slice(1)],s.nIk),n,f,s.nIk,60))}const m=h.slice();for(let g=0;g<s.nIk;g++)m[g]=Math.min(u[g],Math.max(d[g],s.cfg.poses.ready[g]));if(!n(m)&&un(h,m,n,.02,s.nIk)&&un(m,t,n,.02,s.nIk))return c(Qs([h,m,t],n,f,s.nIk,20));const v=Nh(h,t,n,d,u,s.nIk,Math.max(200,r-(performance.now()-a)),2e3,.25,s.cfg.poses.ready);return v?c(v):null}const Cv=s=>s*s*s*(10-15*s+6*s*s);class Pv{constructor(e,t,n){this.cfg=e,this.kin=t,this.backend=n,this.target=e.joints.map(i=>i.home),this.lastSafe=this.target.slice(),this.closeRad=_i(e).closed,this.openRad=_i(e).open}target;seg=null;speedScale=.6;paused=!1;closeRad;openRad=0;collide=null;clearance=void 0;findPath(e,t){return this.collide?this.collide(t)?null:!this.collide(e)&&un(e,t,this.collide,.02,this.kin.nIk)?[e,t]:(this.carryZ!==null?Rv(this.kin,e,t,this.collide,this.carryZ,1500,this.clearance):null)??this.reroute?.(e,t,this.collide)??null:[e,t]}reroute=null;collideOnly=null;blocked=null;carryZ=null;lastSafe;wave=null;refreshLimits(){const e=_i(this.cfg);this.closeRad=e.closed,this.openRad=e.open}fracOf(e){return bv(this.cfg,e)}angleOf(e){return vv(this.cfg,e)}setBackend(e){this.backend=e,this.target=e.state.q.slice(),this.lastSafe=this.target.slice(),this.cancel()}startGripperWave(){const e=this.cfg.joints.length-1,t=Math.abs(this.closeRad-this.openRad);this.wave={t:0,period:Math.max(2.4,Math.PI*t/(.7*this.cfg.joints[e].max_vel))}}stopGripperWave(){this.wave=null}get gripperWaving(){return this.wave!==null}cancel(){this.seg&&(this.seg.resolve(!1),this.seg=null)}get busy(){return this.seg!==null}canEscape(e){return!!(this.clearance&&this.collide?.(this.lastSafe)&&this.clearance(e)>this.clearance(this.lastSafe)+1e-5)}set(e){this.cancel();const t=this.kin.clampQ(e),n=this.collide?.(t)??null;return n&&!this.canEscape(t)?(this.blocked=n,!1):(this.blocked=null,this.target=t,this.lastSafe=t.slice(),!0)}nudge(e){const t=this.kin.clampQ(e),n=this.collide?.(t)??null;return n&&!this.canEscape(t)?(this.blocked=n,!1):(this.blocked=null,this.target=t,this.lastSafe=t.slice(),!0)}setGripper(e){const t=this.target.length-1;this.target[t]=this.angleOf(e)}durationFor(e,t,n=1){let i=.4;for(let r=0;r<t.length;r++){const o=this.cfg.joints[r].max_vel*this.speedScale*n;i=Math.max(i,Math.abs(t[r]-e[r])/o*1.9)}return i}pathDuration(e){let t=.4;const n=this.cfg.safety.tcp_max_mps??0;if(n>0){let i=0,r=this.kin.toolPose(e[0]).pos;for(let o=1;o<e.length;o++)for(let a=1;a<=10;a++){const l=this.kin.toolPose(e[o-1].map((h,c)=>h+(e[o][c]-h)*(a/10))).pos;i+=l.distanceTo(r),r=l}t=Math.max(t,i/n*1.9)}for(let i=0;i<e[0].length;i++){let r=0;for(let o=1;o<e.length;o++)r+=Math.abs(e[o][i]-e[o-1][i]);t=Math.max(t,r/(this.cfg.joints[i].max_vel*this.speedScale)*1.9)}return t}goPath(e,t){this.cancel();const n=e.map(o=>this.kin.clampQ(o));n.length<2&&n.unshift(this.target.slice());const i=[0];for(let o=1;o<n.length;o++){let a=0;for(let l=0;l<n[o].length;l++)a+=(n[o][l]-n[o-1][l])**2;i.push(i[o-1]+Math.sqrt(a))}const r=Math.max(t??0,this.pathDuration(n));return new Promise(o=>{this.seg={path:n,cum:i,t:0,dur:r,blockedFor:0,resolve:o}})}goJoints(e,t){this.cancel();const n=this.kin.clampQ(e),i=this.target.slice();if(!this.collide)return this.goPath([i,n],t??this.durationFor(i,n));let r=0;for(let l=0;l<this.kin.nIk;l++)r=Math.max(r,Math.abs(n[l]-i[l]));if(r<1e-6)return this.goPath([i,n],t??this.durationFor(i,n));const o=this.collide(n);if(o)return this.blocked=`that pose is not allowed: ${o}`,Promise.resolve(!1);const a=this.findPath(i,n);return a?(this.blocked=null,this.goPath(a,t)):(this.blocked="no collision-free path to that pose (blocked by the table or an obstacle)",Promise.resolve(!1))}async goPose(e,t,n){let i=null;for(const r of[this.target,this.cfg.poses.ready]){const o=this.kin.ik({pos:e,quat:t},r,{qPref:this.cfg.poses.ready,iters:200});if(!o.converged&&o.posErr>.01)continue;const a=this.target.slice();for(let l=0;l<this.kin.nIk;l++)a[l]=o.q[l];if(!this.collide?.(a)){i=a;break}i||(i=a)}return i?this.goJoints(i,n):!1}async goGripper(e,t=.6){const n=this.target.slice();n[n.length-1]=this.angleOf(e),await this.goJoints(n,t)}along(e,t){const n=t*e.cum[e.cum.length-1];let i=0;for(;i<e.cum.length-2&&e.cum[i+1]<=n;)i++;const r=e.cum[i+1]-e.cum[i],o=r<1e-9?0:(n-e.cum[i])/r;return e.path[i].map((a,l)=>a+(e.path[i+1][l]-a)*o)}update(e){if(this.seg&&!this.paused){const t=this.seg,n=t.t+e,i=Math.min(1,n/t.dur),r=this.along(t,Cv(i)),o=this.collide?.(r)??null,a=!!o&&!!this.clearance&&!!this.collide?.(this.lastSafe)&&this.clearance(r)>this.clearance(this.lastSafe)+1e-5;o&&!a?(this.blocked=o,this.target=this.lastSafe.slice(),t.blockedFor+=e,t.blockedFor>=2&&(this.seg=null,t.resolve(!1))):(t.t=n,t.blockedFor=0,this.blocked=null,this.target=r,this.lastSafe=r.slice(),i>=1&&(this.seg=null,t.resolve(!0)))}if(this.wave){this.paused||(this.wave.t+=e);const t=.5-.5*Math.cos(2*Math.PI*this.wave.t/this.wave.period);this.target[this.target.length-1]=this.angleOf(t)}this.backend.setTarget(this.target)}}class Hl{constructor(e,t){this.cfg=e,this.kin=t}masses(){const e=this.cfg.dynamics,t=(e?.masses??[]).map(n=>({link:n.link,kg:n.kg,com:new C(...n.com)}));return e&&e.payload_kg>0&&t.push({link:this.cfg.tool.link,kg:e.payload_kg,com:new C(...this.cfg.tool.offset)}),t}limit(e){const t=this.cfg.dynamics,n=this.cfg.joints[e].max_torque;return(t?.margin??.9)*Math.min(t?.rated_nm?.[e]??n,n)}torques(e,t){const{link:n}=this.kin.fk(e,t),i=this.masses().map(r=>({link:r.link,kg:r.kg,p:r.com.clone().applyMatrix4(n[r.link])}));return this.cfg.joints.map((r,o)=>{if(r.gripper)return 0;const a=n[o],l=new C(...r.origin).applyMatrix4(a),h=new C(...r.axis).transformDirection(a),c=new C;for(const d of i)d.link<o+1||c.add(d.p.clone().sub(l).cross(new C(0,0,-9.81*d.kg)));return-h.dot(c)})}loads(e){const t=this.torques(e);return this.cfg.joints.flatMap((n,i)=>n.gripper?[]:[{joint:n.name,index:i,nm:t[i],limit:this.limit(i),ratio:Math.abs(t[i])/(this.limit(i)||1),sagDeg:n.kp>0?Math.abs(t[i])/n.kp*(180/Math.PI):0}])}check(e,t){const n=this.cfg.dynamics;if(!n||n.enforce===!1||!n.masses?.length)return null;let r=this.loads(e).filter(a=>a.ratio>1);if(r.length&&t){const a=this.loads(t);r=r.filter(l=>l.ratio>Math.max(1,a.find(h=>h.index===l.index).ratio+.02))}if(!r.length)return null;const o=r.reduce((a,l)=>l.ratio>a.ratio?l:a);return`${o.joint} would need ${Math.abs(o.nm).toFixed(1)} Nm to hold that (limit ${o.limit.toFixed(1)} Nm)`}}const Uh=.003,kh=.05,Oh=.12,xa=.85,Lv=5;class ao{constructor(e,t,n=()=>null){this.cfg=e,this.kin=t,this.collide=n,this.gravity=new Hl(e,t)}gravity;ratios(e){const t=this.gravity.torques(e);return this.cfg.joints.map((n,i)=>n.gripper?0:Math.abs(t[i])/(this.gravity.limit(i)||1))}cost(e){let t=0;for(const n of this.ratios(e))t+=n**4;for(let n=0;n<this.kin.nIk;n++){const i=Math.min(e[n]-this.kin.lo[n],this.kin.hi[n]-e[n]);t+=.03*Math.min(1,Math.max(0,(Oh-i)/Oh))**2}return t}worst(e){const t=this.ratios(e),n=t.indexOf(Math.max(...t));return{ratio:t[n],joint:this.cfg.joints[n].name}}errors(e,t){const n=this.kin.toolPose(e);return{pos:t.pos.distanceTo(n.pos),rot:ml(t.quat.clone().multiply(n.quat.clone().invert())).length()}}jacobian(e){return this.kin.poseAndJacobian(e,6,.3).J}refine(e,t,n=30,i=Uh,r=kh){const o=this.kin.nIk;let a=e.slice(),l=this.cost(a),h=.15;for(let c=0;c<n;c++){const d=new Array(o).fill(0);for(let T=0;T<o;T++){const A=a.slice();A[T]+=1e-4,d[T]=(this.cost(A)-l)/1e-4}const u=this.jacobian(a),f=u.map((T,A)=>u.map((R,I)=>T.reduce((w,y,P)=>w+y*R[P],0)+(A===I?1e-4:0))),m=gl(f,u.map(T=>T.reduce((A,R,I)=>A+R*d[I],0))),v=d.map((T,A)=>-(T-u.reduce((R,I,w)=>R+I[A]*m[w],0))),g=Math.hypot(...v);if(g<1e-6)break;const p=a.slice();for(let T=0;T<o;T++)p[T]=Math.min(this.kin.hi[T],Math.max(this.kin.lo[T],a[T]+v[T]/g*h));const M=this.kin.ik(t,p,{iters:8,posTol:.001,nullGain:0}).q,x=this.errors(M,t),_=this.cost(M);if(x.pos<=i&&x.rot<=r&&_<l-1e-5)a=M,l=_,h=Math.min(.3,h*1.3);else if(h*=.5,h<.015)break}return a}balancedPath(e,t,n,i=14){const r=this.kin.nIk;for(const o of[0,.5,1]){const a=[e.slice()];let l=e.slice();for(let h=1;h<i;h++){const c=e.map((m,v)=>m+(t[v]-m)*(h/i)),d=this.kin.toolPose(c),u=l.map((m,v)=>m+(c[v]-m)*o);let f=this.kin.ik(d,u,{iters:60,nullGain:0}).q.slice();this.errors(f,d).pos>=.02&&(f=c.slice()),f=this.refine(f,d,10,.01,.1);for(let m=r;m<f.length;m++)f[m]=c[m];a.push(f),l=f}if(a.push(t.slice()),a.every((h,c)=>c===0||un(a[c-1],h,n)))return a}return null}solve(e,t,n){const i=this.kin.nIk,r=(n??t).slice(),o=M=>{const x=this.errors(M,e);return x.pos<=Uh&&x.rot<=kh},a=M=>{const x=this.worst(M[0]);return{q:M[0],maxRatio:x.ratio,joint:x.joint,ok:x.ratio<=1,askedRatio:n?this.worst(n).ratio:null,alternatives:M.slice(0,6)}},l=!!n&&o(n)&&!this.collide(n);if(l&&this.worst(r).ratio<=xa)return a([r]);const h=[r.slice(),t.slice(),this.kin.cfg.poses.ready.slice()];for(const[M,x]of[[2,Math.PI/2],[2,-Math.PI/2],[4,Math.PI/2],[4,-Math.PI/2]]){const _=r.slice();_[M]+=x,h.push(_)}let c=7;const d=()=>(c=c*48271%2147483647)/2147483647;for(let M=0;M<Lv;M++){const x=r.slice();for(let _=0;_<i;_++)x[_]=this.kin.lo[_]+d()*(this.kin.hi[_]-this.kin.lo[_]);h.push(x)}const u=l?[r.slice()]:[];for(const M of h){for(let _=0;_<i;_++)M[_]=Math.min(this.kin.hi[_],Math.max(this.kin.lo[_],M[_]));const x=this.kin.ik(e,M,{qPref:M,iters:120,nullGain:.01}).q.slice();for(let _=i;_<x.length;_++)x[_]=r[_];o(x)&&u.every(_=>Math.max(..._.slice(0,i).map((T,A)=>Math.abs(T-x[A])))>.12)&&u.push(x)}const f=u.filter(M=>!this.collide(M)),m=M=>Math.hypot(...M.slice(0,i).map((x,_)=>x-t[_])),v=new Set([...f.slice().sort((M,x)=>this.cost(M)-this.cost(x)).slice(0,3),...f.slice().sort((M,x)=>m(M)-m(x)).slice(0,3)]),g=f.slice();for(const M of v){if(this.worst(M).ratio<=xa*.9)continue;const x=this.refine(M,e);for(let _=i;_<x.length;_++)x[_]=r[_];this.collide(x)||g.push(x)}if(!g.length)return null;const p=M=>{const x=this.worst(M).ratio;return x<=xa?[0,m(M)]:[1,x]};return g.sort((M,x)=>p(M)[0]-p(x)[0]||p(M)[1]-p(x)[1]),a(g)}}const ya=s=>new Promise(e=>setTimeout(e,s*1e3));class Iv{constructor(e,t,n,i,r,o,a,l,h,c){this.cfg=e,this.ctl=t,this.kin=n,this.collision=i,this.spec=r,this.onPick=o,this.onRow=a,this.onStatus=l,this.getState=h,this.backendKind=c}running=!1;abort=!1;peakCur=0;trackErr=0;pickId=1;rowNo=0;routine="";get gravity(){return new Hl(this.cfg,this.kin)}sample(e){if(!this.running)return;this.peakCur=Math.max(this.peakCur,...e.cur.map(Math.abs));let t=0;for(let n=0;n<e.q.length;n++)t=Math.max(t,Math.abs(e.cmd[n]-e.q[n]));this.trackErr=Math.max(this.trackErr,t)}stop(){this.abort=!0,this.ctl.cancel()}phase(e,t,n){this.onStatus({running:this.running,phase:n,done:e,total:t})}get zone(){return this.cfg.workspace.zone}point(e,t,n){const i=this.zone.half[0]-this.spec.margin.x,r=this.zone.half[1]-this.spec.margin.y,o=typeof n=="string"?this.spec.heights[n]:n,a=this.cfg.workspace.yaw_deg*Math.PI/180,l=e*i,h=t*r;return new C(this.zone.center[0]+l*Math.cos(a)-h*Math.sin(a),this.zone.center[1]+l*Math.sin(a)+h*Math.cos(a),Ni+o)}row(e){this.onRow({...e,routine:this.routine,step:++this.rowNo,t:Date.now(),backend:this.backendKind()})}fromSolution(e,t,n){return{name:e,target:t.toArray().map(i=>+i.toFixed(3)),reachable:n.ok,pos_err_mm:n.ok?+(n.posErr*1e3).toFixed(1):void 0,tilt_deg:n.tiltDeg===null?null:+n.tiltDeg.toFixed(1),limiting_joint:n.limitingJoint,reason:n.reason,headroom_deg:n.headroomDeg===null?null:+n.headroomDeg.toFixed(1)}}solve(e,t,n=!1){const i=o=>this.collision.check(o,this.cfg.rail.position_m)??this.gravity.check(o),r=(o,a)=>new ao(this.cfg,this.kin).refine(o,a);return yb(this.kin,e,t,this.spec.tilt_fallback_deg,i,this.cfg.dynamics?.balance===!1?void 0:r,n?{continuous:!0}:void 0)}async go(e,t,n=1){const i=f=>this.collision.check(f,this.cfg.rail.position_m)??this.gravity.check(f),r=this.solve(t,this.ctl.target);if(!r.ok)return this.row({name:e,target:t.toArray().map(f=>+f.toFixed(3)),reachable:!1,reason:r.reason,note:"skipped"}),r;const o=this.kin.toolPose(this.ctl.target,this.cfg.rail.position_m).pos,a=Math.max(1,Math.ceil(o.distanceTo(t)/.02)),l=[this.ctl.target.slice()];let h=this.ctl.target.slice(),c=null;for(let f=1;f<=a;f++){if(c=this.solve(o.clone().lerp(t,f/a),h,!0),!c.ok)return this.row({name:e,target:t.toArray().map(m=>+m.toFixed(3)),reachable:!1,reason:`${c.reason} at ${f}/${a} of the path`,note:"skipped"}),c;if(!un(l[l.length-1],c.q,i,.02,this.kin.nIk)){const m=`blocked: path crosses obstacle at ${f}/${a}`;return this.row({name:e,target:t.toArray().map(v=>+v.toFixed(3)),reachable:!1,reason:m,note:"skipped"}),{...c,ok:!1,reason:m}}l.push(c.q),h=c.q}if(this.abort||!c)return c??this.solve(t,h);this.peakCur=0,this.trackErr=0;const d=performance.now(),u=this.ctl.durationFor(l[0],l[l.length-1]);return await this.ctl.goPath(l,u/Math.max(.05,n)),this.row({...this.fromSolution(e,t,c),t_s:+((performance.now()-d)/1e3).toFixed(2),peak_cur:+this.peakCur.toFixed(2),track_err_deg:+(this.trackErr*180/Math.PI).toFixed(1)}),c}async strokeOnce(e){const t=this.spec.gripper;if(!t?.stroke_at_waypoints||this.abort)return;await this.ctl.goGripper(1,t.stroke_s);const n=this.ctl.fracOf(this.getState().q[this.cfg.joints.length-1]);await this.ctl.goGripper(0,t.stroke_s),this.row({name:`${e} gripper close/open`,reachable:!0,note:`closed to ${(n*100).toFixed(0)}%`})}async home(){await this.ctl.goJoints(this.cfg.poses.ready)}async pick(e,t){const n=this.spec.approach,i=`pick (${e>=0?"+":""}${e},${t>=0?"+":""}${t})`,r=this.point(e,t,"carry"),o=Ni+this.spec.heights.floor;if(!(!(await this.go(`${i} carry`,r)).ok||this.abort)&&(await this.ctl.goGripper(0,.4),!(!(await this.go(`${i} pre-grasp`,new C(r.x,r.y,o+n.pre_grasp))).ok||this.abort))){if(!(await this.go(`${i} contact`,new C(r.x,r.y,o),n.slow_scale)).ok||this.abort){await this.go(`${i} carry up`,r);return}await this.ctl.goGripper(1,.7),await ya(.25),this.row({name:`${i} grip`,reachable:!0,grip:"closed (no object)"}),await this.go(`${i} lift`,new C(r.x,r.y,o+n.lift),n.slow_scale),await this.go(`${i} carry up`,r)}}async place(e,t,n,i){const r=this.spec.approach,o=`place (${e>=0?"+":""}${e},${t>=0?"+":""}${t})`,a=this.point(e,t,"carry"),l=Ni+this.spec.heights.floor+.02;if(!(!(await this.go(`${o} carry`,a)).ok||this.abort)&&!(!(await this.go(`${o} pre-place`,new C(a.x,a.y,l+r.pre_grasp))).ok||this.abort)){if(!(await this.go(`${o} set down`,new C(a.x,a.y,l),r.slow_scale)).ok||this.abort){await this.go(`${o} carry up`,a);return}await this.ctl.goGripper(0,.5),await ya(.3),this.row({name:`${o} released`,reachable:!0,grip:"open"}),await this.go(`${o} retreat`,new C(a.x,a.y,l+r.lift),r.slow_scale),await this.go(`${o} carry up`,a),this.onPick(this.record("pick & place",`${n} → (${e},${t})`,"none",i))}}record(e,t,n,i){return{id:this.pickId++,t:Date.now(),label:e,target:t,cycle_s:(performance.now()-i)/1e3,grip:n,peak_cur:this.peakCur,track_err_deg:this.trackErr*180/Math.PI,backend:this.backendKind()}}async scan(){const e=this.spec.scan,t=new C(this.zone.center[0],this.zone.center[1],Ni+.12);await this.go("scan start (zone centre)",t);const n={"+x":[1,0,0],"-x":[-1,0,0],"+y":[0,1,0],"-y":[0,-1,0],"+z":[0,0,1],"-z":[0,0,-1]};for(const[i,r]of Object.entries(n)){let o=null,a=`max travel ${e.max_travel} m`,l=this.ctl.target.slice();for(let h=1;h<=Math.round(e.max_travel/e.step);h++){if(this.abort)return;const c=t.clone().add(new C(...r).multiplyScalar(h*e.step));if(c.z<Ni+e.z_floor){a="table";break}const d=this.solve(c,l);if(!d.ok||d.headroomDeg<e.min_headroom_deg){a=d.ok?`${d.limitingJoint} within ${e.min_headroom_deg}° of its limit`:d.reason??"unreachable";break}o={travel:h*e.step,p:c,sol:d},l=d.q}if(!o){this.row({name:`scan ${i}`,reachable:!1,note:"no travel possible from the centre"});continue}this.row({...this.fromSolution(`scan ${i} extreme`,o.p,o.sol),travel_m:+o.travel.toFixed(3),stopped_by:a}),await this.go(`scan ${i} (drive to extreme)`,o.p,.6),await this.strokeOnce(`scan ${i}`),await this.go("scan return",t,.6)}}safeExtent(e,t,n){const i=(n>0?this.kin.hi[e]:this.kin.lo[e])-n*(3*Math.PI/180),r=t.slice();let o=t[e];for(let a=0;a<400;a++){const l=o+n*Math.PI/180;if(n>0&&l>i||n<0&&l<i)return{ang:o,hit:null};r[e]=l;const h=this.collision.check(r,this.cfg.rail.position_m)??this.gravity.check(r,t);if(h)return{ang:o,hit:h};o=l}return{ang:o,hit:null}}async jointSweep(){const e=this.cfg.poses.ready.slice();for(let t=0;t<this.kin.nIk&&!this.abort;t++){const n=this.cfg.joints[t];this.peakCur=0,this.trackErr=0;const i=performance.now(),r=[],o=[];for(const a of[-1,1]){const{ang:l,hit:h}=this.safeExtent(t,e,a),c=e.slice();c[t]=l,o.push(+(l*180/Math.PI).toFixed(1)),r.push(h??"soft limit"),await this.ctl.goJoints(c,this.ctl.durationFor(this.ctl.target,c)/.5),await this.strokeOnce(`${n.name} ${a<0?"min":"max"}`),await this.ctl.goJoints(e,this.ctl.durationFor(this.ctl.target,e)/.5)}this.row({name:`${n.name} full travel`,reachable:!0,t_s:+((performance.now()-i)/1e3).toFixed(1),peak_cur:+this.peakCur.toFixed(2),track_err_deg:+(this.trackErr*180/Math.PI).toFixed(1),note:`${o[0]}° to ${o[1]}° (stopped by: ${r[0]} / ${r[1]})`})}}async stroke(){for(let e=1;e<=3&&!this.abort;e++){await this.ctl.goGripper(0,.8),await this.ctl.goGripper(1,.8);const t=this.ctl.fracOf(this.getState().q[this.cfg.joints.length-1]);this.row({name:`gripper stroke ${e}`,reachable:!0,note:`closed to ${(t*100).toFixed(0)}%`})}await this.ctl.goGripper(0,.8)}async runRoutine(e,t){if(this.running)return;const n=this.spec.routines[e];if(n){this.running=!0,this.abort=!1,this.routine=e;for(let i=0;i<t&&!this.abort;i++){this.rowNo=0;let r="",o=performance.now();for(let a=0;a<n.ops.length&&!this.abort;a++){const l=n.ops[a];switch(this.phase(i*n.ops.length+a,t*n.ops.length,`${n.label} · ${l.op} ${a+1}/${n.ops.length}`),l.op){case"home":await this.home();break;case"grip":await this.ctl.goGripper(l.v,.5);break;case"move":{const h=`(${l.u>=0?"+":""}${l.u},${l.v>=0?"+":""}${l.v}) ${l.z}`;(await this.go(h,this.point(l.u,l.v,l.z))).ok&&await this.strokeOnce(h)}break;case"pick":o=performance.now(),r=`(${l.u},${l.v})`,await this.pick(l.u,l.v);break;case"place":await this.place(l.u,l.v,r,o);break;case"scan":await this.scan();break;case"joint_sweep":await this.jointSweep();break;case"stroke":await this.stroke();break}}}this.running=!1,this.phase(t,t,this.abort?"stopped":"done")}}async runSteps(e,t){if(!this.running){this.running=!0,this.abort=!1;for(let n=0;n<t&&!this.abort;n++){this.peakCur=0,this.trackErr=0;const i=performance.now();for(let r=0;r<e.length&&!this.abort;r++){const o=e[r];if(this.phase(n,t,`${n+1}/${t} · step ${r+1}/${e.length} ${o.op}`),o.op==="joints")await this.ctl.goJoints(o.q,o.dur);else if(o.op==="pose"){const a=this.solve(new C(...o.pos),this.ctl.target);a.ok&&await this.ctl.goJoints(a.q,o.dur)}else o.op==="gripper"?await this.ctl.goGripper(o.v,o.dur):await ya(o.s)}if(this.abort)break;this.onPick({id:this.pickId++,t:Date.now(),label:`cycle ${n+1}`,target:"—",cycle_s:(performance.now()-i)/1e3,grip:"held",peak_cur:this.peakCur,track_err_deg:this.trackErr*180/Math.PI,backend:this.backendKind()})}this.running=!1,this.phase(t,t,this.abort?"stopped":"done")}}}function Dv(s,e,t,n,i){const r=t.p.clone().add(e.p.clone().sub(s.p).multiplyScalar(n)),o=i?e.q.clone().multiply(s.q.clone().invert()).multiply(t.q):t.q.clone();return{p:r,q:o}}function Yd(s,e,t){return s.map((n,i)=>e[i]+Math.max(-t[i],Math.min(t[i],n-e[i])))}class Kd{constructor(e,t,n){this.ctl=e,this.kin=t,this.cfg=n}scale=1;followRotation=!0;engaged=null;estopHold=!1;buzz=0;lastClr=null;approachT=0;release(){this.engaged=null}drive(e,t,n,i,r){const o=this.ctl.backend.state.estop;n||(this.estopHold=!1);let a=null;if(n&&!this.engaged&&!o&&!this.estopHold){const l=this.kin.toolPose(this.ctl.target);this.ctl.cancel(),this.engaged={c0:{p:e.clone(),q:t.clone()},t0:{p:l.pos,q:l.quat}},a="grab"}else!n&&this.engaged&&(this.engaged=null,a="release");if(this.engaged&&!o){const l=Dv(this.engaged.c0,{p:e,q:t},this.engaged.t0,this.scale,this.followRotation),h=this.kin.ik({pos:l.p,quat:this.followRotation?l.q:void 0},this.ctl.target,{iters:40,qPref:this.cfg.poses.ready}),c=this.cfg.joints.map(f=>f.max_vel*this.ctl.speedScale*1.5*r),d=this.ctl.target.slice();for(let f=0;f<this.kin.nIk;f++)d[f]=h.q[f];this.ctl.nudge(Yd(d,this.ctl.target,c)),!h.converged&&h.posErr>.02&&(a=a??"miss"),this.ctl.setGripper(i);const u=this.ctl.clearance?this.ctl.clearance(this.ctl.target):null;u!==null&&this.lastClr!==null&&u<this.lastClr-1e-4&&(this.approachT=.3),this.approachT=Math.max(0,this.approachT-r),this.lastClr=u,this.buzz=Jd(u,!!this.ctl.blocked)*(this.approachT>0||this.ctl.blocked?1:.35)}else this.buzz=0,this.lastClr=null;return a}}const Ma=.12;function Jd(s,e=!1){if(e)return 1;if(s===null||!Number.isFinite(s)||s>=Ma)return 0;const t=Math.min(1,(Ma-Math.max(0,s))/Ma);return Math.min(1,.08+.92*t*t)}class Nv{constructor(e,t,n,i){this.view=e,this.ctl=t,this.kin=n,this.cfg=i,this.driver=new Kd(t,n,i)}active=!1;scale=1;followRotation=!0;sources=[];driver;buzzT=0;leftBuzz={v:0,at:0};hudInfo={clr:null,other:""};setLeftBuzz(e){this.leftBuzz={v:e,at:performance.now()}}onHand=null;get engaged(){return this.driver.engaged}prevButtons={};hud=null;hudTex=null;hudCanvas=null;hudT=0;savedScene=null;session=null;onEstop=null;onExit=null;onEvent=null;async supported(){const e=navigator.xr;if(!e)return null;try{if(await e.isSessionSupported("immersive-ar"))return"immersive-ar";if(await e.isSessionSupported("immersive-vr"))return"immersive-vr"}catch{}return null}async enter(){const e=await this.supported();if(!e||!navigator.xr)throw new Error("WebXR not available in this browser");this.buildHud();const t=this.view.renderer;t.xr.enabled=!0,t.xr.setReferenceSpaceType("local-floor");const n=await navigator.xr.requestSession(e,{optionalFeatures:["local-floor","hand-tracking"]});this.session=n,await t.xr.setSession(n);const i=this.view.scene;this.savedScene={rot:i.rotation.clone(),pos:i.position.clone(),bg:i.background},i.rotation.set(-Math.PI/2,0,0),i.position.set(0,.75- -.8,-.9),e==="immersive-ar"&&(i.background=null),this.sources=[];for(let r=0;r<2;r++){const o=t.xr.getController(r);o.addEventListener("connected",a=>{const l=a.data;this.sources=this.sources.filter(h=>h.ctrl!==o),(l.handedness==="left"||l.handedness==="right")&&this.sources.push({hand:l.handedness,src:l,ctrl:o})}),o.addEventListener("disconnected",()=>{this.sources=this.sources.filter(a=>a.ctrl!==o)})}this.hud&&(this.hud.matrixAutoUpdate=!1,i.add(this.hud)),this.active=!0,n.addEventListener("end",()=>this.exit()),this.onEvent?.("XR session started")}buildHud(){const e=document.createElement("canvas");e.width=512,e.height=320,this.hudCanvas=e,this.hudTex=new Fd(e),this.hud=new tt(new Oi(.22,.1375),new dn({map:this.hudTex,transparent:!0,depthTest:!1})),this.hud.renderOrder=100,this.drawHud()}drawHud(){if(!this.hudCanvas||!this.hudTex)return;const e=this.hudCanvas.getContext("2d");e.clearRect(0,0,512,320),e.fillStyle="rgba(255,255,255,0.92)",e.beginPath(),e.roundRect(4,4,504,312,28),e.fill(),e.strokeStyle="rgba(0,47,167,0.3)",e.lineWidth=3,e.stroke(),e.fillStyle="#002FA7",e.font="700 34px Lekton, monospace",e.fillText("ARM · QUEST",28,56),e.font='500 26px "DM Mono", monospace';const t=this.kin.toolPose(this.ctl.backend.state.q).pos;e.fillText(this.engaged?"IN CONTROL":"FROZEN: squeeze grip to move",28,104),e.fillText(`tool ${t.x.toFixed(2)} ${t.y.toFixed(2)} ${t.z.toFixed(2)}`,28,148);const n=this.hudInfo.clr;e.fillText(this.ctl.backend.state.estop?"E-STOP LATCHED":`grip ${Math.round(this.ctl.fracOf(this.ctl.target[this.ctl.target.length-1])*100)}%  ${n===null?"":n<=0?"TOUCHING":`clear ${Math.min(999,Math.round(n*1e3))} mm`}`,28,192),this.hudInfo.other&&e.fillText(this.hudInfo.other,28,236),e.fillStyle="rgba(0,47,167,0.55)",e.font='400 20px "DM Mono", monospace',e.fillText("grip=control  trigger=gripper  B=recentre  stick=E-STOP",28,296),this.hudTex.needsUpdate=!0}exit(){if(!this.active)return;this.active=!1,this.driver.release();const e=this.view.scene;this.savedScene&&(e.rotation.copy(this.savedScene.rot),e.position.copy(this.savedScene.pos),e.background=this.savedScene.bg),this.sources=[],this.hud&&this.hud.removeFromParent(),this.view.renderer.xr.enabled=!1;try{this.session?.end()}catch{}this.session=null,this.onExit?.()}recentre(){const e=this.view.renderer.xr.getCamera(),t=new C,n=new C;if(e.getWorldPosition(t),e.getWorldDirection(n),n.y=0,n.lengthSq()<1e-4)return;n.normalize();const i=this.view.scene,r=new Nt().setFromAxisAngle(new C(0,1,0),Math.atan2(-n.x,-n.z));i.quaternion.copy(r.multiply(new Nt().setFromEuler(new bn(-Math.PI/2,0,0)))),i.position.set(t.x+n.x*.9,i.position.y,t.z+n.z*.9),this.driver.release(),this.pulseAny(.2,30)}pulseAny(e,t){for(const n of this.sources)this.pulse(n,e,t)}edge(e,t){const n=this.prevButtons[e]??!1;return this.prevButtons[e]=t,t&&!n}update(e){if(!this.active)return;const t=this.view.scene;t.updateMatrixWorld();const n=t.matrixWorld.clone().invert(),i=new Nt().setFromRotationMatrix(t.matrixWorld).invert(),r=c=>({p:c.ctrl.position.clone().applyMatrix4(n),q:i.clone().multiply(c.ctrl.quaternion.clone())});this.driver.scale=this.scale,this.driver.followRotation=this.followRotation;const o=this.sources.find(c=>c.hand==="left"),a=o?.src.gamepad;if(o&&a){const c=r(o),d=!!a.buttons[3]?.pressed;if(this.edge("lstick",d)&&this.onEstop?.(),this.onHand?.({p:c.p,q:c.q,squeeze:!!a.buttons[1]?.pressed,trig:a.buttons[0]?.value??0,stick:d}),this.buzzT+=e,this.buzzT>=.04){const u=performance.now()-this.leftBuzz.at<250?this.leftBuzz.v:0;u>.02&&this.pulse(o,.9*u,45)}}else this.onHand?.(null);const l=this.sources.find(c=>c.hand==="right");if(!l)return;const h=l.src.gamepad;if(this.hud){const c=new Oe().compose(l.ctrl.position,l.ctrl.quaternion,new C(1,1,1)),d=new Oe().compose(new C(0,.08,-.04),new Nt().setFromEuler(new bn(-Math.PI/3,0,0)),new C(1,1,1));this.hud.matrix.copy(t.matrixWorld.clone().invert()).multiply(c).multiply(d),this.hud.matrixWorldNeedsUpdate=!0}if(h){this.edge("stick",!!h.buttons[3]?.pressed)&&(this.driver.release(),this.driver.estopHold=!0,this.onEstop?.()),this.edge("b",!!h.buttons[5]?.pressed)&&this.recentre();const c=r(l),d=this.driver.drive(c.p,c.q,!!h.buttons[1]?.pressed,h.buttons[0]?.value??0,e);d==="grab"?this.pulse(l,.3,40):d==="release"?this.pulse(l,.2,30):d==="miss"&&this.pulse(l,.15,20),this.buzzT>=.04&&(this.driver.buzz>.02&&this.pulse(l,.9*this.driver.buzz,45),this.buzzT=0)}l||(this.buzzT=0),this.hudT+=e,this.hudT>.2&&(this.hudT=0,this.drawHud())}pulse(e,t,n){const i=e.src.gamepad?.hapticActuators?.[0];try{i?.pulse?.(t,n)}catch{}}}const Jr={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",down:"KeyQ",up:"KeyE",close:"KeyZ",open:"KeyX"},wa={forward:"KeyI",back:"KeyK",left:"KeyJ",right:"KeyL",down:"KeyU",up:"KeyO",close:"KeyN",open:"KeyM"},nr={slow:.03,normal:.08,fast:.2};function Uv(s,e){const t=(n,i)=>(e.has(i)?1:0)-(e.has(n)?1:0);return[t(s.left,s.right),t(s.back,s.forward),t(s.down,s.up)]}function kv(s,e){return(e.has(s.close)?1:0)-(e.has(s.open)?1:0)}class Ov{constructor(e,t,n,i,r){this.ctl=e,this.kin=t,this.cfg=n,this.keys=i,this.mirrored=r}speed=nr.normal;gripRate=.8;buzz=0;hold=null;lastResult="idle";get result(){return this.lastResult}release(){this.hold=null,this.buzz=0,this.lastResult="idle"}update(e,t,n,i=!1){const r=Uv(this.keys,e),o=kv(this.keys,e);if(!r[0]&&!r[1]&&!r[2]&&!o)return this.hold=null,this.lastResult="idle",this.buzz=0,"idle";let a="moving";if(o&&this.ctl.setGripper(Math.max(0,Math.min(1,this.ctl.fracOf(this.ctl.target[this.ctl.target.length-1])+o*this.gripRate*t))),r[0]||r[1]||r[2]){const h=this.kin.toolPose(this.ctl.target);this.hold||(this.hold=h.quat.clone());const c=Math.hypot(r[0],r[1],r[2]),d=(n?nr.fast:i?nr.slow:this.speed)*t,u=new C((this.mirrored?-r[0]:r[0])/c,r[1]/c,r[2]/c).multiplyScalar(d),f=this.kin.ik({pos:h.pos.clone().add(u),quat:this.hold},this.ctl.target,{iters:40,posTol:1e-4,rotTol:.02,rotWeight:.02,qPref:this.cfg.poses.ready}),m=this.cfg.joints.map(g=>g.max_vel*this.ctl.speedScale*1.5*t),v=this.ctl.target.slice();for(let g=0;g<this.kin.nIk;g++)v[g]=f.q[g];this.ctl.nudge(Yd(v,this.ctl.target,m))?f.posErr>Math.max(5e-4,.5*d)&&(a="reach"):a="blocked"}const l=this.ctl.clearance?this.ctl.clearance(this.ctl.target):null;return this.buzz=Jd(l,a==="blocked"),this.lastResult=a,a}}function Fh(s,e){const t=new Map;s.textContent="";const n=r=>r.replace("Key",""),i=(r,o)=>{const a=document.createElement("div");if(a.className=r?"kc":"kc blank",r){const l=document.createElement("b");l.textContent=n(r);const h=document.createElement("span");h.textContent=o,a.append(l,h),t.set(r,a)}s.appendChild(a)};return i(e.down,"down"),i(e.forward,"forward"),i(e.up,"up"),i(e.left,"left"),i(e.back,"back"),i(e.right,"right"),i(e.close,"grip close"),i(null,""),i(e.open,"grip open"),t}const mo=[{key:"answers",label:"Answers",tip:"Probe motors: this motor replied"},{key:"direction",label:"Direction",tip:"Motors off, moving the joint by hand moves the 3D arm the same way"},{key:"zero",label:"Zero",tip:"Zero set in the straight pose"},{key:"limits",label:"Limits",tip:"Range calibrated, or limits checked by hand"},{key:"holds",label:"Holds",tip:"Enabled at low stiffness, a small slider move works and it holds"}],Fv=["Plug in this arm's own USB-CAN adapter, set its channel above and press Open the bus.","Press Probe motors: every motor should answer.","Check the motor ids on the motors match the table above (left arm: 9 to 16).","Work through the table one motor at a time. Do not move on until a row is fully ticked.","Calibrate the gripper, then mark each joint Verified in the table above."];function Bv(s,e){let t=0;for(const n of e)for(const i of mo)s[n]?.[i.key]&&t++;return{done:t,total:e.length*mo.length}}function zv(s,e){const t=e.joints.map(o=>o.name);let n={};try{n=JSON.parse(e.store.get("bringup","{}"))}catch{n={}}s.innerHTML=`
    <section class="card bringup">
      <div class="card-h"><h2>Bring-up checklist</h2><span class="hint" id="buHint"></span></div>
      <ol class="bu-steps">${Fv.map(o=>`<li>${o}</li>`).join("")}</ol>
      ${e.onCopy?`<div class="row gap wrap"><button class="pill ghost small" id="buCopy" title="Copy limits, zero offsets, gains, walls and the gripper calibration from the right arm. Motor ids stay as they are and nothing is marked verified.">Copy the right arm's settings</button><span class="note">A starting point only: this arm's own motors need their own zero and direction checks.</span></div>`:""}
      <table class="bu-table"><thead><tr><th></th>${mo.map(o=>`<th title="${o.tip}">${o.label}</th>`).join("")}</tr></thead>
      <tbody>${t.map(o=>`<tr><th>${o}</th>${mo.map(a=>`<td><input type="checkbox" data-j="${o}" data-c="${a.key}" aria-label="${o} ${a.label}"></td>`).join("")}</tr>`).join("")}</tbody></table>
      <div class="row gap"><button class="pill ghost small" id="buReset">Clear ticks</button></div>
    </section>`;const i=()=>{s.querySelectorAll("input[data-j]").forEach(a=>a.checked=!!n[a.dataset.j]?.[a.dataset.c]);const o=Bv(n,t);s.querySelector("#buHint").textContent=`${o.done} of ${o.total} checks`};s.querySelectorAll("input[data-j]").forEach(o=>{o.onchange=()=>{(n[o.dataset.j]??={})[o.dataset.c]=o.checked,e.store.set("bringup",JSON.stringify(n)),i()}}),s.querySelector("#buReset").onclick=()=>{n={},e.store.set("bringup","{}"),i()};const r=s.querySelector("#buCopy");return r&&e.onCopy&&(r.onclick=()=>confirm(`Copy the right arm's tested settings onto this arm?

Motor ids and the connection stay. Nothing is marked verified.`)&&e.onCopy()),i(),{paint:i}}const Zd=new URLSearchParams(typeof location>"u"?"":location.search),St=Zd.get("arm")==="left"?"left":"right",At=Zd.get("embed")==="1",Bh=St==="left"?"right":"left",Qd=s=>s.bimanual?.spacing_m??.52;function Hv(s){const e=structuredClone(s),t=Qd(s),n=s.bimanual?.left_id_offset??8;for(const r of e.workspace.obstacles??[]){const o=r.min,a=r.max;r.min=[-t-a[0],o[1],o[2]],r.max=[-t-o[0],a[1],a[2]]}const i=e.workspace.walls;i?.left&&i?.right&&([i.left,i.right]=[i.right,i.left]);for(const r of Object.values(i??{}))r&&typeof r=="object"&&(r.on=!1);for(const r of e.joints)r.can_id+=n,r.master_id+=n;return e.arm="left",e}function Gv(s,e){return s.map(t=>({c:new C(-e-t.c.x,t.c.y,t.c.z),a:t.a.map(n=>new C(-n.x,n.y,n.z)),h:t.h.clone()}))}function Vv(s,e,t){return{p:new C(-t-s.x,s.y,s.z),q:new Nt(e.x,-e.y,-e.z,e.w)}}class Wv{ch=null;subs=[];constructor(){try{this.ch=new BroadcastChannel("arm-tester-rig"),this.ch.onmessage=e=>this.subs.forEach(t=>t(e.data))}catch{}}send(e){this.ch?.postMessage(e)}on(e){this.subs.push(e)}}class $v{constructor(e,t){this.cfg=e,this.kin=t;const n=e.collision;this.infl=n.inflate_m,this.boxes=n.boxes.map(i=>{const r=new C(...i.min),o=new C(...i.max),a=r.clone().subScalar(this.infl),l=o.clone().addScalar(this.infl),h=l.clone().sub(a).multiplyScalar(.5),c=h.lengthSq();return{name:i.name,link:i.link,min:r,max:o,lCenter:a.add(l).multiplyScalar(.5),half:h,radius:Math.sqrt(c),radius2:c}});for(let i=0;i<this.boxes.length;i++)for(let r=i+1;r<this.boxes.length;r++)Math.abs(this.boxes[i].link-this.boxes[r].link)>=3&&this.selfPairs.push([i,r]);this.rebuildWalls()}boxes;selfPairs=[];walls=[];infl;peer=[];peerName="other arm";rebuildWalls(){const e=this.cfg.workspace.table_z,t=i=>new C(i[0],i[1],i[2]);this.walls=[],this.cfg.workspace.table_enabled!==!1&&this.walls.push({name:"table",min:new C(-3,-3,-3),max:new C(3,3,e)});for(const i of this.cfg.workspace.obstacles??[])this.walls.push({name:i.name,min:t(i.min),max:t(i.max)});const n=3;for(const i of["front","back","left","right"]){const r=this.cfg.workspace.walls?.[i];if(!r?.on)continue;const o=new C(-n,-n,-n),a=new C(n,n,n);i==="back"?a.y=-r.d:i==="front"?o.y=r.d:i==="left"?a.x=-r.d:o.x=r.d,this.walls.push({name:`${i} wall`,min:o,max:a})}}extent(e,t){const{link:n}=this.kin.fk(e,t),i={minX:1/0,maxX:-1/0,minY:1/0,maxY:-1/0},r=new C;for(const o of this.boxes)for(const a of[o.min.x-this.infl,o.max.x+this.infl])for(const l of[o.min.y-this.infl,o.max.y+this.infl])for(const h of[o.min.z-this.infl,o.max.z+this.infl])r.set(a,l,h).applyMatrix4(n[o.link]),i.minX=Math.min(i.minX,r.x),i.maxX=Math.max(i.maxX,r.x),i.minY=Math.min(i.minY,r.y),i.maxY=Math.max(i.maxY,r.y);return i}worldBoxes(e,t){const{link:n}=this.kin.fk(e,t);return this.boxes.map(i=>{const r=n[i.link],o=r.elements;return{name:i.name,c:i.lCenter.clone().applyMatrix4(r),a:[new C(o[0],o[1],o[2]),new C(o[4],o[5],o[6]),new C(o[8],o[9],o[10])],h:i.half,r:i.radius,r2:i.radius2}})}exportBoxes(e,t){return this.worldBoxes(e,t).map(({c:n,a:i,h:r})=>({c:n,a:i,h:r.clone()}))}minClearance(e,t){const n=this.worldBoxes(e,t);let i=1/0;for(const r of n){for(const o of this.walls){const a=Math.min(Math.max(r.c.x,o.min.x),o.max.x)-r.c.x,l=Math.min(Math.max(r.c.y,o.min.y),o.max.y)-r.c.y,h=Math.min(Math.max(r.c.z,o.min.z),o.max.z)-r.c.z;if(Math.sqrt(a*a+l*l+h*h)-r.r>=i)continue;const d=eu(r.c,r.a,r.h,o.min,o.max);d<i&&(i=d)}for(const o of this.peer){if(o.c.distanceTo(r.c)-(r.r+o.h.length())>=i)continue;const l=vl(r.c,r.a,r.h,o);l<i&&(i=l)}}for(const[r,o]of this.selfPairs){const a=n[r],l=n[o];if(l.c.distanceTo(a.c)-(a.r+l.r)>=i)continue;const c=vl(a.c,a.a,a.h,l);c<i&&(i=c)}return i}check(e,t){const n=this.worldBoxes(e,t);for(const i of n){for(const r of this.walls){const o=Math.min(Math.max(i.c.x,r.min.x),r.max.x)-i.c.x,a=Math.min(Math.max(i.c.y,r.min.y),r.max.y)-i.c.y,l=Math.min(Math.max(i.c.z,r.min.z),r.max.z)-i.c.z;if(!(o*o+a*a+l*l>i.r2)&&qv(i.c,i.a,i.h,r.min,r.max))return`${i.name} hits ${r.name}`}for(const r of this.peer){const o=i.r+r.h.length();if(!(r.c.distanceToSquared(i.c)>o*o)&&Hh(i.c,i.a,i.h,r))return`${i.name} hits the ${this.peerName}`}}for(const[i,r]of this.selfPairs){const o=n[i],a=n[r],l=o.r+a.r;if(!(a.c.distanceToSquared(o.c)>l*l)&&Hh(o.c,o.a,o.h,a))return`${o.name} hits ${a.name}`}return null}}const zh=[new C(1,0,0),new C(0,1,0),new C(0,0,1)];function eu(s,e,t,n,i){const r=n.clone().add(i).multiplyScalar(.5),o=i.clone().sub(n).multiplyScalar(.5),a=r.sub(s),l=[...zh,...e];for(const u of e)for(const f of zh){const m=new C().crossVectors(u,f);m.lengthSq()>1e-9&&l.push(m.normalize())}const h=[t.x,t.y,t.z],c=[o.x,o.y,o.z];let d=-1/0;for(const u of l){const f=h[0]*Math.abs(e[0].dot(u))+h[1]*Math.abs(e[1].dot(u))+h[2]*Math.abs(e[2].dot(u)),m=c[0]*Math.abs(u.x)+c[1]*Math.abs(u.y)+c[2]*Math.abs(u.z),v=Math.abs(a.dot(u))-(f+m);if(v>0)return v;v>d&&(d=v)}return d}function qv(s,e,t,n,i){return eu(s,e,t,n,i)<=0}function vl(s,e,t,n){const i=n.c.clone().sub(s),r=[...e,...n.a];for(const h of e)for(const c of n.a){const d=new C().crossVectors(h,c);d.lengthSq()>1e-9&&r.push(d.normalize())}const o=[t.x,t.y,t.z],a=[n.h.x,n.h.y,n.h.z];let l=-1/0;for(const h of r){let c=0,d=0;for(let f=0;f<3;f++)c+=o[f]*Math.abs(e[f].dot(h)),d+=a[f]*Math.abs(n.a[f].dot(h));const u=Math.abs(i.dot(h))-(c+d);if(u>0)return u;u>l&&(l=u)}return l}function Hh(s,e,t,n){return vl(s,e,t,n)<=0}const Rt=s=>document.getElementById(s),jv=12,Gh=s=>s.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Xv(s){let e=null,t=!1,n=-1,i=!1;const r=a=>{s.send({type:"gfit",action:a})&&a==="fit"&&(i=!0,o())};function o(){const a=e,l=t&&!!a,h=!!a?.recording;Rt("gfRecord").textContent=h?"Stop recording":"Start recording",Rt("gfRecord").classList.toggle("on",h);for(const[f,m]of[["gfRecord",l],["gfUndo",l&&a.count>0],["gfClear",l&&a.count+a.ignored>0],["gfFit",l&&a.count>=4&&!i],["gfApply",l&&!!a.report?.trustworthy]])Rt(f).disabled=!m;if(Rt("gfFit").textContent=i?"Fitting…":"Fit",Rt("gfRevert").hidden=!(l&&a.applied),Rt("gfHint").textContent=a?.applied?`fitted from ${a.applied.poses} poses`:"estimate",!l){Rt("gfStatus").textContent="Connect to the bridge (real arm) to record poses.",Rt("gfProgress").innerHTML="",Rt("gfPoses").hidden=!0,Rt("gfReport").innerHTML="";return}Rt("gfStatus").textContent=a.error??a.info??(h?a.hint:a.count?"Recording is off.":"Nothing recorded yet."),Rt("gfStatus").classList.toggle("bad",!!a.error);const c=(f,m,v,g)=>`<span class="gfchip ${m>=v?"ok":""}">${f} <b>${Math.round(m)}${g}</b> / ${v}${g}</span>`;Rt("gfProgress").innerHTML=c("Poses",a.count,jv,"")+c("J2 range",a.spans_deg[0]??0,30,"°")+c("J4 range",a.spans_deg[2]??0,30,"°")+(a.ignored?`<span class="gfchip stale" title="Recorded before a zero or direction change, so they no longer mean anything">${a.ignored} old poses ignored</span>`:"");const d=Rt("gfPoses");d.hidden=!a.rows.length,d.innerHTML=a.rows.length?`<table><thead><tr><th>#</th>${[2,3,4,5,6,7].map(f=>`<th>J${f}</th>`).join("")}</tr></thead><tbody>${a.rows.map((f,m)=>`<tr><td>${a.count-a.rows.length+m+1}</td>${f.deg.map((v,g)=>`<td>${v.toFixed(0)}°<small>${f.tau[g].toFixed(1)} Nm</small></td>`).join("")}</tr>`).reverse().join("")}</tbody></table>`:"";const u=a.report;Rt("gfReport").innerHTML=u?`<div class="gfverdict ${u.trustworthy?"ok":"bad"}">${u.trustworthy?"The fit passed its checks.":"Not safe to apply yet."} Moving mass: estimate ${u.moving_mass_kg.estimate} kg, fitted ${u.moving_mass_kg.fitted} kg.</div>
         ${u.warnings.length?`<ul class="gfwarn">${u.warnings.map(f=>`<li>${Gh(f)}</li>`).join("")}</ul>`:""}
         <table class="gfrep"><thead><tr><th>Error, Nm</th><th>Estimate</th><th>Fitted</th><th title="Predicting a pose that was left out of the fit">Unseen pose</th><th>Friction</th></tr></thead>
         <tbody>${u.joints.map((f,m)=>`<tr><td>${Gh(f)}</td><td>${u.rms_before_nm[m].toFixed(2)}</td><td>${u.rms_after_nm[m].toFixed(2)}</td><td>${u.rms_unseen_pose_nm[m].toFixed(2)}</td><td>${u.friction_nm[m].toFixed(2)}</td></tr>`).join("")}</tbody></table>`:""}return Rt("gfRecord").onclick=()=>r(e?.recording?"stop":"start"),Rt("gfUndo").onclick=()=>r("undo"),Rt("gfClear").onclick=()=>{confirm("Delete all recorded poses?")&&r("clear")},Rt("gfFit").onclick=()=>r("fit"),Rt("gfApply").onclick=()=>{confirm(`Use the fitted weights?

They are used for the holding-torque check, and to carry the arm's weight in Hand guide and Joint ranges. Applying sends nothing to the motors, but support the arm the first time you use either afterwards.`)&&r("apply")},Rt("gfRevert").onclick=()=>r("revert"),o(),{onMessage(a){e=a,i=!1,a.masses&&s.onMasses(a.masses,!!a.applied),o()},sync(a){const l=a!==null;l!==t&&(t=l,n=-1,l||(e=null),o()),l&&a!==n&&s.send({type:"gfit",action:"status"})&&(n=a)}}}const In=s=>document.getElementById(s);function Yv(s){let e={connected:!1,armed:!1,enabled:!1},t=null;const n=(r,o=!1)=>{In("prepMsg").textContent=r,In("prepMsg").classList.toggle("bad",o)};function i(){const{connected:r,armed:o,enabled:a}=e;In("prepProbe").disabled=!r||a,In("prepMit").disabled=!r||a,In("prepHint").textContent=r?a?"enabled":o?"armed":"disarmed":"not connected",In("prepConn").textContent=r?a?"Disable the motors to probe or change their mode.":"":"Not connected: switch the header to Real arm (the address is in Setup)."}return In("prepProbe").onclick=()=>{s.send({type:"probe"})&&n("Asking every motor…")},In("prepMit").onclick=()=>{confirm(`Switch every present motor to MIT control mode?

Motors must be disabled. This lasts until they lose power.`)&&s.send({type:"set_mode"})&&n("Setting MIT mode…")},i(),{onMessage(r){r.probe&&(In("prepMotors").innerHTML=r.probe.map(o=>{const a=o.mode==null?"":o.mode===1?" MIT":` mode ${o.mode}`,l=o.absent?"not wired":o.ok?`answers${a}`:"no reply";return`<span class="gfchip ${o.ok&&(o.mode==null||o.mode===1)?"ok":o.absent?"":"stale"}">${o.joint} <b>${l}</b></span>`}).join("")),r.error?n(r.error,!0):r.info&&n(r.info)},sync(r){const o=`${r.connected}${r.armed}${r.enabled}`;if(o===t)return;const a=r.connected&&!e.connected;e=r,t=o,r.connected||(In("prepMotors").innerHTML="",n("")),i(),a&&s.send({type:"get_hw"})}}}const lt=s=>document.getElementById(s),ls=s=>s.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Kv={ok:["ok","answering"],stale:["bad","stale"],none:["bad","no reply"],silent:["","quiet until armed"],absent:["","not wired"],"n/a":["ok","simulated"]};function Jv(s){const e=[];for(const t of s.joints)t.present&&(t.err?e.push(`${t.joint}: ${t.err_name}`):t.link==="stale"||t.link==="none"?e.push(`${t.joint}: not answering`):t.temp_c>=s.max_temp_c-15&&e.push(`${t.joint}: ${t.temp_c.toFixed(0)} °C`));return e}function Sa(s,e,t,n){const c=n.flatMap(T=>T.values);let d=Math.min(...c),u=Math.max(...c);u-d<1e-6&&(d-=1,u+=1);const f=(u-d)*.08;d-=f,u+=f;const m=t[0],v=T=>44+(T-m)/(0-m||1)*588,g=T=>8+(1-(T-d)/(u-d))*122,M=[d+f,(d+u)/2,u-f].map(T=>`<line class="frgrid" x1="44" x2="632" y1="${g(T)}" y2="${g(T)}"/><text x="38" y="${g(T)+3}" text-anchor="end">${T.toFixed(Math.abs(u-d)<5?2:0)}</text>`).join(""),x=n.map(T=>`<polyline class="${T.cls}" points="${T.values.map((A,R)=>`${v(t[R]).toFixed(1)},${g(A).toFixed(1)}`).join(" ")}"/>`).join(""),_=n.map(T=>`<span class="frkey ${T.cls}">${T.label}</span>`).join("");return`<figure class="frchart"><figcaption><b>${s}</b> <small>${e}</small> ${_}</figcaption>
    <svg viewBox="0 0 640 150" data-t0="${m}" data-l="44" data-r="8" role="img" aria-label="${s}">${M}${x}<line class="frcursor" y1="8" y2="130" x1="-10" x2="-10"/>
    <text x="44" y="145">${m.toFixed(1)} s</text><text x="632" y="145" text-anchor="end">saved</text></svg></figure>`}function Zv(s){let e=!1,t=-1,n=[],i=null,r=null;const o=()=>{i&&s.send({type:"flights",action:"view",name:i.name,joint:i.joint,window_s:i.window})};function a(){lt("frList").innerHTML=n.length?n.map(c=>`<button class="frrow ${i?.name===c.name?"on":""}" data-name="${ls(c.name)}"><b>${ls(c.reason)}</b><span class="mono">${new Date(c.saved_at*1e3).toLocaleString()} · ${c.seconds.toFixed(0)} s</span></button>`).join(""):`<div class="empty">${e?"No recordings yet.":"Connect to the bridge to see recordings."}</div>`,lt("frHint").textContent=n.length?`${n.length} saved`:""}lt("frSave").onclick=()=>{s.send({type:"flights",action:"save"})&&(lt("frNote").textContent="Saving…")},lt("frList").addEventListener("click",c=>{const d=c.target.closest("[data-name]");d&&(i={name:d.dataset.name,joint:i?.joint??3,window:i?.window??30},a(),o())}),lt("frJoint").onchange=()=>{i&&(i.joint=+lt("frJoint").value),o()},lt("frWindow").onchange=()=>{i&&(i.window=+lt("frWindow").value),o()},lt("frCharts").addEventListener("mousemove",c=>{const d=c.target.closest("svg");if(!d||!r)return;const u=d.getBoundingClientRect(),f=(c.clientX-u.left)/u.width*640,m=+d.getAttribute("data-l"),v=+d.getAttribute("data-r"),g=r.t[0]*(1-(f-m)/(640-m-v));let p=0;for(let x=1;x<r.t.length;x++)Math.abs(r.t[x]-g)<Math.abs(r.t[p]-g)&&(p=x);const M=m+(r.t[p]-r.t[0])/(0-r.t[0]||1)*(640-m-v);document.querySelectorAll("#frCharts .frcursor").forEach(x=>{x.setAttribute("x1",String(M)),x.setAttribute("x2",String(M))}),lt("frRead").textContent=`${r.t[p].toFixed(2)} s   setpoint ${r.cmd_deg[p].toFixed(1)}°   measured ${r.q_deg[p].toFixed(1)}°   torque ${r.torque_nm[p].toFixed(2)} Nm   ${r.temp_c[p].toFixed(0)} °C`});function l(c){lt("hlEmpty").hidden=!0;const d=Jv(c);lt("hlHint").textContent=c.driver_error?"adapter problem":d.length?`${d.length} to check`:c.silent?"disarmed":"all good";const u=lt("hlBanner");u.textContent=c.driver_error??(c.silent?"The bridge keeps the CAN bus silent until you press Arm. Positions and temperatures below are the last ones read (Probe refreshes them).":d.join(" · ")),c.tx_errors&&(u.textContent+=`  ${c.tx_errors} frames could not be sent to the adapter.`),u.classList.toggle("bad",!!c.driver_error||!c.silent&&d.length>0),lt("hlBody").innerHTML=c.joints.map(m=>{const[v,g]=Kv[m.link],p=m.temp_c>=c.max_temp_c-5?"bad":m.temp_c>=c.max_temp_c-15?"warn":"",M=Math.round(m.load*100),x=m.t_mos!=null&&m.t_rotor!=null?`${m.t_mos.toFixed(0)} / ${m.t_rotor.toFixed(0)} °C`:`${m.temp_c.toFixed(0)} °C`;return`<tr class="${m.present?"":"off"}"><td><b>${m.joint}</b><small>${ls(m.model.replace("-2EC",""))}</small></td>
          <td><span class="dotl ${v}"></span> ${g}</td>
          <td>${m.link==="ok"||m.link==="stale"?`${m.rate_hz} /s<small>${m.age_ms} ms ago</small>`:"—"}</td>
          <td>${m.err?`<span class="hlerr">${ls(m.err_name??"")}</span>`:m.motor_enabled?"enabled":"off"}</td>
          <td class="${p}" title="driver board / winding">${x}</td>
          <td><span class="hlbar ${M>100?"over":M>75?"warn":""}"><i style="width:${Math.min(100,M)}%"></i></span><small>${m.torque_nm.toFixed(2)} of ${m.rated_nm} Nm</small></td>
          <td class="${(m.follow_err_deg??0)>20?"warn":""}">${m.follow_err_deg==null?"—":`${m.follow_err_deg.toFixed(1)}°`}</td></tr>`}).join("");const f=lt("healthCount");f.hidden=!(d.length&&!c.silent),f.textContent=String(d.length)}function h(c){const d=c.series;r=d,lt("frView").hidden=!1;const u=lt("frJoint");u.innerHTML=c.summary.map((m,v)=>`<option value="${v}">${m.joint}</option>`).join(""),u.value=String(c.joint_index),lt("frTitle").textContent=`${c.reason} · ${new Date(c.saved_at*1e3).toLocaleString()}`,lt("frDownload").href=s.fileUrl(c.name);const f=document.getElementById("frReplay");f&&(f.onclick=()=>s.replay(c.name)),lt("frCharts").innerHTML=Sa(`${d.joint} angle`,"degrees",d.t,[{label:"measured",values:d.q_deg,cls:"frA"},{label:"setpoint",values:d.cmd_deg,cls:"frB"}])+Sa("Motor torque","Nm",d.t,[{label:"torque",values:d.torque_nm,cls:"frA"}])+Sa("Temperature","°C",d.t,[{label:"hottest part",values:d.temp_c,cls:"frA"}]),lt("frRead").textContent="Move the pointer over a chart to read it.",lt("frSummary").innerHTML=c.summary.map(m=>`<tr><td>${m.joint}</td><td class="${m.max_follow_err_deg>25?"warn":""}">${m.max_follow_err_deg.toFixed(1)}°</td><td>${m.max_torque_nm.toFixed(2)} Nm</td><td>${m.max_temp_c.toFixed(0)} °C</td><td>${m.motor_errors.join(", ")||"—"}</td></tr>`).join(""),lt("frEvents").innerHTML=(c.events??[]).map(m=>`<li>${ls(m.type)}${m.message?`: ${ls(m.message)}`:""}</li>`).join("")}return a(),{onHealth(c){l(c),c.flights_rev!==t&&s.send({type:"flights",action:"list"})&&(t=c.flights_rev)},onFlights(c){n=c.items,lt("frNote").textContent=c.error??c.problem??(c.action==="save"&&c.saved?"Saved.":""),c.action==="view"&&c.series&&h(c),a()},sync(c){c!==e&&(e=c,t=-1,lt("frSave").disabled=!c,c||(n=[],lt("hlBody").innerHTML="",lt("hlEmpty").hidden=!1,lt("hlHint").textContent="not connected",lt("hlBanner").textContent="",lt("healthCount").hidden=!0,lt("frView").hidden=!0,i=null),a())}}}const Zr=[-Math.PI/2,0,0,0,0,0,0],ln=s=>document.getElementById(s),Vh=s=>s.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Qv(s){let e=null,t=!1,n=!1;const i=o=>s.send({type:"orient",action:o});function r(){const o=e,a=t&&!!o;ln("orStraight").disabled=!t;const l=!!o?.captured.straight;ln("orStraight").textContent=l?"Recorded ✓ (record again)":"Record this pose",ln("orStraightBox").classList.toggle("done",l),ln("orApply").disabled=!(a&&o.plan?.ok&&!n),ln("orApply").title=n?"Disable the motors first":"",ln("orClear").disabled=!(a&&o.captured.straight),ln("orHint").textContent=o?.saved?`last set ${o.saved}`:"",ln("orMsg").textContent=t?o?.error??o?.info??(o?.plan&&n?"Disable the motors (support the arm) to apply.":""):"Connect to the bridge to record poses.",ln("orMsg").classList.toggle("bad",!!o?.error);const h=o?.plan;ln("orPlan").innerHTML=h?`${h.errors.map(c=>`<div class="gfverdict bad">${Vh(c)}</div>`).join("")}
         ${h.warnings.length?`<ul class="gfwarn">${h.warnings.map(c=>`<li>${Vh(c)}</li>`).join("")}</ul>`:""}
         <table class="gfrep"><thead><tr><th>Joint</th><th>Will read in this pose</th></tr></thead>
         <tbody>${h.rows.map(c=>`<tr><td>${c.joint}</td><td>${c.reads_deg.toFixed(0)}°</td></tr>`).join("")}</tbody></table>
         <p class="note">After applying, check the 3D model matches the arm, then move each joint a little by hand. If one moves the wrong way on screen, flip its Sign in Setup and apply again.</p>`:""}return ln("orStraight").onclick=()=>i("capture_straight"),ln("orClear").onclick=()=>i("clear"),ln("orApply").onclick=()=>{confirm(`Apply this orientation?

Every joint's zero will be taken from the pose you recorded. Soft limits move with it. Weight-fit poses recorded before this no longer count. Nothing is written to the motors.`)&&i("apply")},r(),{onMessage(o){e=o,r()},sync(o,a){if(o===t&&a===n)return;const l=o&&!t;t=o,n=a,t||(e=null),r(),l&&i("status")}}}function ex(s){return s.mode==="sim"?{tone:"info",text:"Simulator: nothing here moves a real arm. Try the poses, or switch to your real arm.",action:{label:"Use the real arm",do:"use-real"}}:s.connected?s.fault&&/CAN adapter/i.test(s.fault)?{tone:"stop",text:"The USB-CAN adapter was not found. Plug it in, then press Rescan adapter in Setup.",action:{label:"Open Setup",do:"tab:hw"}}:s.estop?{tone:"stop",text:"E-stop is on and the motors are limp. When it is safe, clear it, then press Arm.",highlight:"estop"}:s.fault?{tone:"stop",text:`Stopped: ${s.fault}. The motors are limp. Press Disarm to clear it, then Arm again.`,highlight:"bArm",action:{label:"See what happened",do:"tab:health"}}:s.armed?s.enabled?s.calibrating?{tone:"warn",text:s.measuring?`Measuring ${s.calibrating}'s weight and friction. Keep your hands off the arm.`:`Calibrating ${s.calibrating}. Keep clear; Space stops everything.`}:s.guiding?{tone:"go",text:"Hand guide is on. Push a joint to move it; it stays where you let go."}:s.blocked?{tone:"warn",text:`Holding short: ${s.blocked}.`}:{tone:"go",text:"Ready. The motors are holding. Space is the emergency stop.",action:s.tab==="arm"||s.tab==="cal"?void 0:{label:"Go to Move",do:"tab:arm"}}:{tone:"go",text:"Armed. Support the arm, then press Enable: it will hold where it is.",highlight:"bEnable"}:{tone:"go",text:"Connected. Press Arm when you are ready (the motors stay free). First time? Check Setup.",highlight:"bArm",action:s.tab==="hw"?void 0:{label:"Open Setup",do:"tab:hw"}}:{tone:"warn",text:"Not connected. Start the bridge on this computer, then connect.",action:{label:"Connect",do:"connect"}}}const hi=s=>`<div class="callout warn"><b>Careful</b><div>${s}</div></div>`,Wh=s=>`<div class="callout tip"><b>Good to know</b><div>${s}</div></div>`,$h=s=>`<div class="callout info"><b>Note</b><div>${s}</div></div>`,Ea=[{id:"overview",num:"01",title:"Overview",lede:"What arm-tester is, and how its three parts fit together.",subs:[{id:"what",title:"What it is",html:`
<p>arm-tester tests, cycles and drives the Altered Systems 8-joint arm: two <b>DM-J8009P-2EC</b> (J1, J2), one <b>DM-J4340P-2EC</b> (J3), one <b>DM-J4340-2EC</b> (J4) and four <b>DM-J4310-2EC</b> (J5 to J8, where <b>J8 is the gripper</b>), hanging from a 4080 rail.</p>
<p>The goal is to find the arm's real limits, cycle it through a realistic moving zone, and let Claude see and move it, all with a safety layer that does not trust any single command source.</p>`},{id:"two-arms",title:"Two arms (bimanual)",html:`
<p>The rig carries <b>two arms</b>: the right arm, and a <b>left arm that is its mirror image</b> on the other side of the post (520 mm from the right arm, 260 mm either side of the post). Pick one with <b>Right arm / Left arm</b> at the top. Each arm has its own page, with its own Setup, calibration, poses and health, and its own saved settings. Both pages stay running, so both arms can be live at once.</p>
<ul>
<li>Each page draws the other arm and keeps clear of it (a move that would make the arms touch is refused), and the rig's post, rail and stand are obstacles for both.</li>
<li><b>One E-stop stops both arms</b> (the bridge does it too, not just the page).</li>
<li><b>Quest teleop:</b> right controller drives the right arm, left controller drives the left arm. Grip = take control, trigger = gripper, either stick click = E-stop.</li>
<li><b>Left / Both / Right</b> at the top picks which arm the controls drive. With <b>Both</b>, poses, Home, Park, Stop, Arm and Enable go to both arms, and <b>Symmetric</b> makes a slider move the same joint on both. The Calibrate tab is hidden while Both is selected (calibrate one arm at a time). The selection is remembered.</li>
<li><b>Header strip:</b> two chips show each arm's state (off, armed, live, E-STOP, fault), and <b>Disarm both</b> appears when either is armed.</li>
<li><b>Keyboard (Move &gt; Drive &gt; Keyboard):</b> an operator view with both arms side by side. Left arm: <b>W A S D</b> forward / left / back / right, <b>Q E</b> down / up, <b>Z X</b> close / open the gripper. Right arm: <b>I J K L</b>, <b>U O</b>, <b>N M</b>. Hold <b>Shift</b> for fast; pick the speed in the card. Space is the E-stop. Arm and Enable are buttons for a person to press.</li>
<li><b>Pairs:</b> on the Poses card, <b>Save both arms as a pair</b> stores where both arms are, and <b>Mirror to the other arm</b> sends the other arm to the same joint angles (a mirror image).</li>
<li><b>Left arm bring-up:</b> in the left page's Setup, <b>Copy the right arm's settings</b> starts from the tested tuning (limits, zero offsets, gains, walls, gripper calibration; motor ids stay, nothing is marked verified), and the <b>Bring-up checklist</b> tracks the one-motor-at-a-time checks.</li>
<li><b>Quest:</b> the controller buzzes harder the closer the arm gets to a wall, the rig or the other arm. <b>B</b> recentres the rig in front of you. <b>Hand scale</b> (Drive card) sets how far the tool moves per centimetre of hand motion. The hand panel shows clearance and the other arm's state.</li>
<li>The bridge serves the left arm under <code>/left</code> (page: <code>?arm=left</code>), its settings are in <code>config/left/</code>, and every MCP tool takes <code>arm="left"</code>. Joint angles mean the same thing on both arms (the same angles give mirror poses); positions are in each arm's own frame, where <code>x_left = -0.52 - x_right</code>.</li>
</ul>
${$h("The left arm starts as a simulator with its CAN ids set to the right arm's plus 8 (9..16 / 25..32). Give it its own adapter or channel in its Setup, or move its ids so both arms fit on one bus. Two programs cannot open the same adapter channel.")}`},{id:"parts",title:"The three parts",html:`
<table class="dt">
<thead><tr><th>Part</th><th>What it does</th><th>Where</th></tr></thead>
<tbody>
<tr><td><b>Web UI</b></td><td>3D digital twin built from the STEP file, joint sliders, poses, routines, calibration controls, motor setup, Quest 3 teleop. Works on its own as a simulator, or drives the real arm through the bridge.</td><td><code>web/</code></td></tr>
<tr><td><b>Bridge</b></td><td>A small Python program on the computer that has the USB-CAN adapter. It runs the 100 Hz control loop and the safety layer, and offers a WebSocket and an HTTP API.</td><td><code>bridge/</code></td></tr>
<tr><td><b>MCP server</b></td><td>Lets Claude see the arm (<code>render_view</code>, <code>get_scene</code>) and move it, under the same limits.</td><td><code>bridge/mcp_server.py</code></td></tr>
</tbody></table>
<pre class="diagram">browser / Quest ──ws──┐
                      ├── bridge (Python) ── safety ── driver ── USB-CAN ── Damiao motors
Claude ── MCP ──http──┘                               └─ sim driver (no hardware)</pre>`},{id:"modes",title:"Sim vs Bridge",html:`
<p><b>Sim</b> runs the whole arm inside your browser and never touches hardware. <b>Bridge</b> connects to a bridge program, which is either the real arm (<code>--driver can</code>) or its own simulator (<code>--driver sim</code>), and shows that program's state.</p>
<p>A page hosted on GitHub Pages can only start in Sim. Bridge mode connects to a bridge on the viewer's own machine (<code>ws://localhost:8765/ws</code>).</p>`}]},{id:"safety",num:"02",title:"Safety model",lede:"Read this before powering anything. It describes who can do what, and what the bridge does on its own.",subs:[{id:"who",title:"Who can do what",html:`
<table class="dt">
<thead><tr><th>Action</th><th>You, in the page</th><th>Claude (MCP / HTTP)</th></tr></thead>
<tbody>
<tr><td>Arm, Enable, Clear E-stop</td><td>yes</td><td><b>no</b></td></tr>
<tr><td>Change hardware settings (IDs, gains, zero, Present, table guard, connection, motor mode)</td><td>yes, only while disarmed</td><td><b>no</b> (read-only)</td></tr>
<tr><td>Apply calibration limits</td><td>yes, any time</td><td>no</td></tr>
<tr><td>Move joints, poses, routines, gripper</td><td>yes</td><td>yes, at half speed, only after you armed and enabled</td></tr>
<tr><td>E-stop, Stop</td><td>yes</td><td>yes, always allowed</td></tr>
</tbody></table>
<p>The bridge tells you from Claude by the browser's <code>Origin</code> header (localhost, <code>*.github.io</code>, <code>altered.systems</code>). Claude's HTTP and MCP calls have none, so the actions marked "no" are refused.</p>`},{id:"auto",title:"What the bridge does for you",html:`
<ul>
<li><b>Silent bus.</b> With a real driver the bridge puts nothing on the CAN bus until you press <b>Arm</b> (it then polls status at no more than 10 Hz) or <b>Probe</b>. It sends a disable on exit only if the motors were ever enabled.</li>
<li><b>Arm is not torque.</b> Arm only gives permission to accept commands. The motors stay free until <b>Enable</b> (or <b>Calibrate</b>, which enables for you). Once enabled they hold their pose stiffly.</li>
<li><b>Soft limits and slew limits</b> on every command from every source.</li>
<li><b>Collision guard</b> against the table and listed obstacles. The bridge holds the last safe command rather than drive into one.</li>
<li><b>Calibration mode</b> uses a much lower torque and speed for just the joint being calibrated.</li>
</ul>`},{id:"trips",title:"What trips (disables every motor)",html:`
<table class="dt">
<thead><tr><th>Trip</th><th>When</th></tr></thead>
<tbody>
<tr><td>Driver error</td><td>A motor reports an error code</td></tr>
<tr><td>Over-temperature</td><td>Above 70 °C</td></tr>
<tr><td>Over-torque</td><td>More than 1.2× the joint's rating (more strictly during calibration)</td></tr>
<tr><td>Following error</td><td>A joint is more than 0.6 rad (about 34°) from where it was told to be. The gripper is exempt, since it may stall on an object</td></tr>
<tr><td>Position outside limits</td><td>A joint is more than 0.2 rad beyond its soft limits</td></tr>
<tr><td>Feedback missing or stale</td><td>Any present motor silent for more than 100 ms</td></tr>
<tr><td>Heartbeat lost</td><td>The page was streaming commands and stopped for 0.5 s</td></tr>
<tr><td>E-stop</td><td>Button, <kbd>Space</kbd>, Quest stick click, or MCP</td></tr>
</tbody></table>
<p><b>Disarm</b> acknowledges an ordinary trip. An E-stop needs <b>Clear E-stop</b>, then Arm again.</p>
${hi("Disabling the motors, whether by Disable, Disarm, an E-stop, a trip, or stopping the bridge, makes them <b>limp</b>. Support the arm first.")}`},{id:"placeholders",title:"Unverified settings",html:`
<p>Joint limits, signs, gains and zero offsets in <code>config/joints.json</code> were derived from the CAD. They are <b>placeholders</b>. Orange joint names in the UI mean not verified. Tick <b>Verified</b> in Setup once you have checked a joint on the real arm.</p>`}]},{id:"start",num:"03",title:"Running it",lede:"Install, then start the simulator, the bridge simulator, or the real arm.",subs:[{id:"install",title:"Install",html:`
<p>You need <b>Python 3.12</b>, <b>Node 20+</b>, and on macOS <code>brew install libusb</code> for the USB-CAN adapter.</p>
<pre>cd arm-tester
python3.12 -m venv .venv
.venv/bin/pip install -r requirements.txt
cd web &amp;&amp; npm install</pre>`},{id:"sim",title:"Simulator only",html:"<pre>cd web &amp;&amp; npm run dev        # http://localhost:5173</pre><p>No bridge needed. Sim mode works on its own.</p>"},{id:"bridge-sim",title:"Simulator through the bridge",html:`
<pre>.venv/bin/python -m bridge --driver sim --auto-arm
# open http://localhost:5173/?mode=bridge</pre>
<p>This also lets Claude see and drive the simulated arm. <code>--auto-arm</code> arms and enables the <b>simulated</b> arm only; it is ignored for real hardware.</p>`},{id:"real",title:"Real arm",html:`
<pre>.venv/bin/python -m bridge --driver can --interface gs_usb --channel 0 --bitrate 1000000
cd web &amp;&amp; npm run dev
# in the page, switch the header to "Real arm"</pre>
<table class="dt">
<thead><tr><th>Flag</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>--driver sim|can</code></td><td>Default: the last driver saved in Setup, else <code>sim</code></td></tr>
<tr><td><code>--interface</code></td><td>python-can interface: <code>gs_usb</code>, <code>socketcan</code>, <code>slcan</code>, <code>pcan</code>, …</td></tr>
<tr><td><code>--channel</code></td><td>Adapter index (<code>gs_usb</code>: <code>0</code>), <code>can0</code>, or a serial port</td></tr>
<tr><td><code>--bitrate</code></td><td>CAN bitrate, default 1 000 000</td></tr>
<tr><td><code>--host</code>, <code>--port</code></td><td>Default <code>127.0.0.1:8765</code>. Keep it on localhost unless you know why</td></tr>
<tr><td><code>--tls-cert</code>, <code>--tls-key</code></td><td>For <code>wss://</code> (Quest without USB forwarding)</td></tr>
</tbody></table>
${Wh("Stop the bridge with <kbd>Ctrl</kbd>+<kbd>C</kbd>, not <code>kill -9</code>. Killing it mid-transfer can leave the USB adapter needing a replug. If the bridge ever hangs, <code>kill -USR1 &lt;pid&gt;</code> makes it print where every thread is waiting.")}`}]},{id:"bringup",num:"04",title:"Bringing up the real arm",lede:"The first-time checklist, in order. Do these one at a time with the arm supported.",subs:[{id:"steps",title:"The checklist",html:`
<ol class="steps">
<li><b>Plug in the adapter and power the motors.</b> On macOS a candleLight / gs_usb adapter shows in System Information as "USB to CAN Adapter" (vendor <code>0x1d50</code>, product <code>0x606f</code>). No root needed.</li>
<li><b>Start the bridge</b> (previous section), open the page, then switch the header to <b>Real arm</b>. The status chip beside it should read <i>Bridge · damiao-can</i>.</li>
<li><b>Probe motors</b> (Calibrate › 1 · Prepare). Each present motor answers with its position and control mode. One that does not shows "no reply".</li>
<li><b>Check the control mode</b> (details below). Press <b>Set MIT mode</b> if any motor is not shown as MIT.</li>
<li><b>Virtual table.</b> It is off, since there is no table. Tick it in Setup only if a real one stands under the arm.</li>
<li><b>Check directions.</b> Disarmed, move each joint by hand and confirm the 3D model follows the same way. If one is reversed, set its <b>Sign</b> to −1.</li>
<li><b>Set the zeros.</b> Use Calibrate › <b>2 · Orient</b> (one pose by hand, motors off). This stores software offsets only. Nothing is written to the motor.</li>
<li><b>Calibrate each joint's range</b> (next sections), starting with the gripper.</li>
<li><b>Tick Verified</b> per joint once you trust its direction, zero and limits.</li>
<li>Only then run poses and routines.</li>
</ol>`},{id:"mit",title:"Motor control mode (important)",html:`
<p>These motors ship in <b>POS_VEL mode (mode 2)</b>. In that mode a motor reports its position, and even says it is enabled, but <b>ignores every MIT command</b>. The symptom is unmistakable: positions change when you move the arm by hand, but calibration never moves the joint, and reported torque stays near zero.</p>
<p>Press <b>Set MIT mode</b> (Calibrate › 1 · Prepare, motors disabled). It writes control-mode register 10 = 1 on every present motor and reads it back to confirm.</p>
${hi("The mode is written to the motor's <b>RAM only</b>. It reverts when the motors lose power, so press the button again after every power-up. The bridge refuses to enable a motor that is not in MIT mode and tells you which one.")}`},{id:"j1",title:"J1 and absent motors",html:`
<p>On this arm J1 answers with <b>master ID 0</b> instead of the expected 17, so the bridge does not hear it. If J1 is not wired up or you do not need it, untick <b>Present</b> for it and press <b>Save</b>. The bridge then never addresses it and does not wait for it, and the rest of the arm enables normally.</p>
<p>To use J1, set its <b>Master ID to 0</b> in the Motors table (master ID 0 is accepted; CAN IDs still start at 1), tick <b>Present</b> and press <b>Save</b> while disarmed. Or change its master ID on the motor itself to 17 (register 7).</p>`},{id:"ranges",title:"Motor ranges",html:`
<p>The motors' own range registers matched the configuration: position ±12.5 rad, and velocity / torque of 45 / 54 (DM8009), 10 / 28 (DM4340) and 30 / 10 (DM4310). They are the <code>mit_ranges</code> in <code>config/joints.json</code>. If you swap a motor model, read registers 21 to 23 of the new one and update them.</p>`}]},{id:"daily",num:"05",title:"Everyday operation",lede:"The routine after the motors are powered up.",subs:[{id:"routine",title:"Power-up routine",html:`
<ol class="steps">
<li>Start the bridge, open the page, switch the header to <b>Real arm</b>.</li>
<li>Calibrate › 1 · Prepare: <b>Probe motors</b>, then <b>Set MIT mode</b> if any motor is not MIT.</li>
<li><b>Arm</b>, then <b>Enable</b> (the motors now hold their pose), or go straight to a calibration.</li>
<li>Move the arm with the sliders, the target handle, the pose buttons, the gripper slider, or a routine.</li>
<li><kbd>Space</kbd> is the E-stop at any time. When finished, <b>Disable</b> then <b>Disarm</b> (support the arm first).</li>
</ol>`},{id:"normal",title:"Things that are normal",html:`
<ul>
<li>A joint that reads <b>outside its soft limits</b> (an unzeroed gripper, say) does not stop the arm being enabled. The whole arm enables and holds, that one joint is held in a small window where it is, and the log tells you. Calibrate it or set its zero to use it.</li>
<li>Applying a calibration works while armed or enabled. It only changes soft limits.</li>
<li>If Arm or Enable seems to do nothing, read the message at the bottom of the screen, or <code>GET /api/log</code>. The bridge states why it refused: an active fault, a wrong control mode, or not armed.</li>
</ul>`}]},{id:"ui",num:"06",title:"The interface",lede:"Three numbered pages in the order you use them (Setup, Calibrate, Move), then Monitor and Help.",subs:[{id:"frame",title:"What is always there",html:`
<ul>
<li><b>Header:</b> the <b>Simulator / Real arm</b> switch, the connection status (real arm only) and <b>E-Stop</b>.</li>
<li><b>Control bar:</b> Arm, Enable, the speed slider, <b>Home to zero</b> (the zero pose: hanging straight, J1 −90°), <b>Hand guide</b> (real arm), the <b>Next</b> line saying what to do now, and messages (floating at the bottom of the screen, 15 s) for the last refusal or fault.</li>
<li><kbd>Space</kbd> is the E-stop everywhere, except while you are typing in a text or number box. After an E-stop, a second press of the button within one second is ignored, so a double press cannot clear it.</li>
<li><b>Over-torque or following faults hold the arm</b> instead of dropping it: any motion stops and each joint pushes only enough to carry its weight. A second such fault within 5 s, one during calibration or Hand guide, or any other fault still cuts power.</li>
<li><b>Gripper squeeze</b> (1, 2 or 3 Nm at the motor) and <b>gripper stiffness</b> are under the gripper slider. With a geared gripper the force at the jaws can be much larger than the motor figure, so start at Gentle.</li>
<li><b>Warnings</b> appear above the bottom of the screen when a joint is above its continuous rating, falling behind, or warm. Over-torque must last 0.4 s to count; 25% above the limit still cuts power at once. The gripper never travels faster than <code>safety.tcp_max_mps</code> (0.5 m/s).</li>
<li><b>Stiffness</b> (Soft / Normal / Stiff) scales every Kp; change it with the motors disabled. <b>Park</b> moves to straight hanging and disables. <b>Save position</b> under Poses keeps your own poses in this browser. <b>Replay on 3D</b> in Monitor plays a recording on the model.</li>
<li>When the motors stop being enabled (trip, E-stop, disable, lost connection), any running routine or move is dropped. Nothing resumes by itself.</li>
<li><b>Switching to another window or app</b> stops any motion from this page and the motors <b>hold still</b> (they stay powered; <kbd>Space</kbd> only works while this page is in front). The motors still go limp if a page that is steering freezes or closes.</li>
<li>If the page goes quiet while nothing is moving, the bridge holds position too; only silence <b>during a move</b> cuts power.</li>
<li>The page only steers <b>while something is moving</b>. Once the arm has arrived it hands control back and the motors <b>hold</b>: a pause, freeze or closed page then no longer cuts power, so keep a physical way to cut motor power within reach.</li>
</ul>`},{id:"hw-tab",title:"1 · Setup",html:`
<p><b>Connection:</b> the bridge address and <b>Connect</b> (leave it empty for this computer); driver, interface, channel and bitrate with <b>Open the bus</b>; and the <b>Virtual table</b> tick box.</p>
<p><b>Motors table:</b> CAN ID, master ID, sign, zero offset, min / max degrees, max velocity, max torque, Kp, Kd, <b>Verified</b>, <b>Present</b>, and the result of the last probe. <b>Save</b> writes to the bridge, <b>Revert</b> discards, and <b>Download joints.json</b> exports the merged result to commit.</p>
${$h('Editing is locked while the motors are armed or enabled, and only works from the page. Opening the bus with settings that are already open does nothing ("Already connected"): re-opening the USB adapter inside a running bridge is what wedges it.')}`},{id:"cal-tab",title:"2 · Calibrate",html:`
<p>Beside the 3D view, in order. Each card opens and closes by its title.</p>
<ol class="steps">
<li><b>Prepare.</b> <b>Probe motors</b> and <b>Set MIT mode</b> (motors disabled).</li>
<li><b>Orient.</b> One pose by hand with the motors off. Check every joint moves the 3D model the same way as the arm.</li>
<li><b>Joint ranges.</b> Find each joint's real stops, gripper included.</li>
<li><b>Weights.</b> Fit the holding-torque model to your motors. Empty the gripper, press <b>Start recording</b>, enable, and move the arm with the Joints sliders. (Recording pauses while Hand guide's weight support is on, including after a range calibration: disable and re-enable first.) Each pose held still for 2 seconds is saved; aim for 12 or more, with J2 and J4 each varied by at least 30°, some reached from both directions. Press <b>Fit</b>, read the checks and errors, then <b>Apply fit</b>. <b>Back to estimate</b> undoes it.</li>
</ol>
<p>Recording only watches the arm. Applying sends nothing to the motors, but the fitted weights are used by the torque check and to carry the arm's weight in Hand guide and Joint ranges. <b>Apply fit</b> stays disabled if the checks fail: a joint whose torque runs opposite to the model (wrong direction or zero), torque readings that disagree with the position error, too few or too similar poses, or no real improvement on poses left out of the fit. Poses recorded before a zero or direction change are ignored.</p>
${hi("Joints can sag while holding a pose. If one gets close to the 34° following-error trip, raise its Kp in Setup (while disarmed) before recording, and keep the arm supported.")}`},{id:"orient",title:"Orient the arm (one pose)",html:`
<p>Use it after the arm has been moved or rebuilt: Calibrate, <b>2 · Orient the arm</b>. With the motors <b>off</b>, let the arm hang slack as in the picture, seen from the front:</p>
<ul>
<li>shoulder motor (J2) axle parallel to the rail, slotted face left (J1 reads −90°);</li>
<li>upper-arm bar facing you, elbow axle parallel to the rail (J3 reads 0°);</li>
<li>wrist square to the rail, J6 motor on the left, thin link on the right (J5 reads 0°);</li>
<li>everything else hanging straight (J2, J4, J6, J7 read 0°).</li>
</ul>
<p>Press <b>Record this pose</b>, then <b>Apply orientation</b>. Every joint's zero comes from this one pose and its soft limits move with it. Directions cannot be told from it: check each joint by eye and flip <b>Sign</b> in Setup if one is reversed, then apply again.</p>`},{id:"arm-tab",title:"3 · Move",html:`
<ul>
<li><b>3D view.</b> Orbit with the mouse. The ghost is the commanded pose, the solid arm is measured. Axis gizmos show rotation direction.</li>
<li><b>Drive:</b> move with the joint <b>Sliders</b>, the keyboard on the <b>Control</b> page, or a <b>Quest</b>; and the gripper slider, 0% open to 100% closed. After a gripper calibration those are the real stops.</li>
<li><b>Poses:</b> <code>home</code> (upper arm down, elbow 90°, forearm level, gripper pointing down), <code>ready</code>, <code>zone_*</code>, <code>reach_*</code>, <code>tuck</code>, joint sweeps and more, plus <b>Gripper first</b> and <b>Run all poses</b>.</li>
<li><b>Routines</b> with a repeat count, Start and Stop.</li>
<li><b>Joints:</b> one slider per joint with the measured angle, its limits and the motor torque.</li>
<li><b>Boundary walls</b>, folded until you open it.</li>
</ul>`},{id:"handguide",title:"Hand guide",html:`
<p>In the control bar, with the motors enabled: push a joint and it moves; <b>let go and it stays there</b>. The <b>effort</b> slider sets how hard you must push.</p>
<ul>
<li>Switch it on with your hands off the arm. It is refused if the motors' holding torque disagrees with the model (wrong zero or direction, something resting on the arm, or bad weights).</li>
<li>It stops and holds if a joint moves faster than 2 rad/s. Other motion commands are refused while it is on.</li>
<li>After you switch it off, the weight support stays on until the motors are disabled. Disable and re-enable before range calibration or weight-fit recording.</li>
</ul>
${hi("It has only been tested on a simulated arm. The first time on the real arm, support it from underneath without lifting, keep a hand near <kbd>Space</kbd>, and check it stays when you let go. If a joint creeps, press Space, then raise the effort or fit the weights.")}`},{id:"health-tab",title:"Monitor",html:`
<p><b>Motor health</b> shows each motor's link, reply rate, state and error, temperatures, torque against its rating, and how far it is behind its setpoint.</p>
<p>The <b>flight recorder</b> keeps the last 2 minutes while the bridge is armed and saves them when something trips or on E-stop (or press <b>Save now</b>). Open a recording to see angle, torque and temperature charts, what each joint did in the last 3 seconds, and the events. <b>Download full data</b> gives the whole file. Both only watch the arm.</p>
<p>Below them are the <b>cycle log</b> and the <b>Limits report</b>: one row per waypoint with reachable, position error, tilt, the limiting joint, headroom in degrees, peak current and tracking error. Exportable as CSV or JSON.</p>
<p>The gripper is never pushed with more than <b>3 Nm</b>.</p>`},{id:"docs-tab",title:"Help",html:"<p>This page. The same material, in more detail, is in <code>README.md</code> in the project folder.</p>"}]},{id:"calibration",num:"07",title:"Range calibration",lede:"Find each joint's real range by pushing slowly into each end at a deliberately low torque. J8 is the gripper.",subs:[{id:"cal-run",title:"Running it",html:`
<ol class="steps">
<li>Calibrate, <b>3 · Joint ranges</b>. Pick a joint.</li>
<li>Set the <b>extra push</b> (percent of the joint's max).</li>
<li>On the real arm, press <b>Arm</b> first. <b>Calibrate</b> then enables the motors itself.</li>
<li><b>Hands off.</b> The bridge holds the joint and learns the torque that carries its weight, then nudges it each way to find its friction.</li>
<li>The joint then moves slowly back and forth until it stops at each end.</li>
<li>Check the result (it also shows the weight and friction measured), then <b>Apply</b> or <b>Discard</b>.</li>
</ol>
<p>The measured weight is carried for you (following the joint as it moves), so the torque you set is only the push on top of friction. If the motor's holding torque disagrees badly with the weight model, the joint moves the wrong way, or it will not hold still, the calibration stops and keeps the joint supported. The gripper has no weight to carry and stays capped at 3 Nm. Only the joint being calibrated is made gentle; every other joint stays stiff.</p>
${hi("This has only been tested on a simulated arm with gravity, friction and hard stops. Support the arm and keep a hand near <kbd>Space</kbd> the first time on each joint.")}`},{id:"cal-torque",title:"Torque",html:`
<table class="dt">
<thead><tr><th></th><th>Default</th><th>Most you can type</th></tr></thead>
<tbody>
<tr><td>Gripper (J8)</td><td>40% of its configured max</td><td>3 Nm</td></tr>
<tr><td>Other joints</td><td>8% of the joint's rating</td><td>40%</td></tr>
</tbody></table>
<p>On the real arm the push on top of the weight is the measured friction plus the torque you set. The bridge lowers that joint's Kp so it cannot push harder than that. While calibrating, the over-torque trip is generous because torque spikes while a joint breaks free of friction: 1.5× the joint's rating (or 4× the calibration torque if that is more), never above 90% of what the motor can report.</p>
${Wh("A tight gripper (an OpenYAM needs almost a full motor rotation) needs a higher torque and more time. Runs are allowed up to 4 minutes. If the gripper does not move at all, raise the torque a little, or mark the ends by hand.")}`},{id:"cal-keys",title:"Keys",html:`
<table class="dt">
<thead><tr><th>Key</th><th>Does</th></tr></thead>
<tbody>
<tr><td><kbd>O</kbd> / <kbd>C</kbd></td><td>Gripper: mark the open / closed end by hand</td></tr>
<tr><td><kbd>[</kbd> / <kbd>]</kbd></td><td>Other joints: mark the low / high end by hand</td></tr>
<tr><td><kbd>Enter</kbd></td><td>Finish with what has been found</td></tr>
<tr><td><kbd>Esc</kbd></td><td>Cancel; nothing changes</td></tr>
<tr><td><kbd>Space</kbd></td><td>E-stop, always</td></tr>
</tbody></table>
<p>A hand mark overrides what stop detection found.</p>`},{id:"cal-ends",title:"How an end is found",html:`
<ul>
<li>A joint counts as <b>stopped</b> when it is not moving <i>while the push is at full strength</i> for half a second. The commanded position ramps ahead of the joint first, so a stiff joint is given time to build torque.</li>
<li>It also ends at a <b>collision</b>: a link that would hit the table or a boundary wall counts as the end. On the real arm the search is <b>not capped by the old soft limits</b>: every joint may roam up to a full turn either side of where it starts, so a wrong or placeholder limit gets corrected. In the simulator the soft limits still cap it.</li>
<li>A run ends by itself once each end has been found twice within 0.03 rad.</li>
<li>If it stalls at the very start in both directions, the message says the joint did not move at all.</li>
</ul>`},{id:"cal-apply",title:"Apply and Discard",html:`
<ul>
<li><b>Gripper:</b> Apply saves the open and closed positions. The gripper's soft limits become exactly the measured stops plus 0.05 rad, so nothing can command it into a stop. 0% and 100% on the slider are now the real ends everywhere (UI, routines, Quest). Any result within the motor's ±12.5 rad range is accepted, so an unzeroed gripper that turns several times works.</li>
<li><b>Other joints:</b> Apply sets that joint's soft limits 3° inside the stops it found. It works while armed.</li>
<li><b>Discard</b> changes nothing.</li>
<li>A calibration that ends with a joint still outside its soft limits leaves the arm enabled and holds that joint where it is. No trip, no limp arm.</li>
</ul>`},{id:"cal-diag",title:"Diagnostics",html:`
<p><code>GET /api/cal_trace</code> returns the last few seconds of the calibrated joint: time, commanded position, measured position, velocity, torque, and the motor's own enabled flag and error code. If the commanded position moves ahead of the joint but the reported torque stays near zero, the motor is not acting on commands. Check the control mode.</p>`}]},{id:"routines",num:"08",title:"Routines, poses and collisions",lede:"Limit-finding motion in one moving zone, and how the arm is kept off the table.",subs:[{id:"scope",title:"Scope and layout",html:`
<p>This arm does <b>local</b> motion inside one 0.30 m moving zone on the table (centre (0, 0.30) m, table at z = −0.90). Large transport between stations is done by a Fairino FR30 and is <b>not modelled</b>.</p>
<p>The layout is rotated 90° about the base so the wide face of the 4080 top bar faces the zone. The saddle is fixed in the middle of the rail; there is no rail travel.</p>`},{id:"routine-list",title:"The routines",html:`
<table class="dt">
<thead><tr><th>Routine</th><th>What it does</th></tr></thead>
<tbody>
<tr><td><code>limits_scan</code></td><td>From the zone centre, march ±x, ±y, ±z in 1 cm steps until IK fails or joint headroom drops below 2°, plus a slow sweep of each joint to its soft limits and a gripper stroke test</td></tr>
<tr><td><code>side_to_side</code>, <code>front_to_back</code></td><td>Sweep the zone at carry and at floor height</td></tr>
<tr><td><code>up_and_down</code></td><td>Floor to carry height at the centre and each corner</td></tr>
<tr><td><code>corner_to_corner</code></td><td>All 8 corners of the work volume, including diagonals</td></tr>
<tr><td><code>pick_place</code></td><td>Around the four corners using the pick / place motion rules</td></tr>
</tbody></table>
<p>Every waypoint is recorded in the Limits report, and the gripper closes and opens at each one. An unreachable waypoint is logged and skipped, never fatal. <b>Run all</b> (the pose tour) visits every named pose while the gripper opens and closes continuously and at the same time, rather than once per pose.</p>`},{id:"motion-rules",title:"Pick / place motion rules",html:`
<p>Lift to carry height, descend vertically to a pre-grasp hover, approach at about 35% speed, close and check for a stall, lift straight up before any sideways move, travel at carry height, set down slowly, open, retreat straight up. Tool-down IK tries several starting postures; only if that fails does it accept a tilt of up to 15°, flagged in the report.</p>`},{id:"torque",title:"Holding torque",html:`
<p>Planning also asks whether every motor can <b>hold</b> each pose against gravity. A pose is refused when a joint would need more than 90% of its rated torque (or of its configured max torque, if lower), and the planner routes around it. Backing out of an over-limit pose is always allowed. It applies to poses, moves, routines, jogging, keyboard control, Quest and Claude's moves, but does not stop a range calibration.</p>
<p>There is no card for it any more: the check always runs with the saved payload. Pose buttons a motor could not hold are outlined in red.</p>
<p><b>Sag</b> is how far a joint droops before its stiffness alone supplies the holding torque, since the motors are not yet sent a gravity feed-forward. Large sag on J4 can trip the 34° following-error check.</p>
${hi("These are <b>estimates</b>: datasheet motor weights, PETG part volumes and the published gripper weight from Anvil, not measurements of your arm. The motor ratings are the original datasheet figures, so check your motor labels. Only gravity is modelled; fast motion adds torque that is not checked.")}`},{id:"walls",title:"Boundary walls",html:`
<p>Four virtual walls stand around the arm hanging straight down. Facing the moving zone: <b>front</b> is toward the zone, <b>back</b> is behind the arm, and <b>left</b> and <b>right</b> are its sides. Each wall can be switched on or off and placed at a distance (in cm) from the arm's vertical axis, in the <b>Boundary walls</b> card on Move. <b>At arm</b> puts a wall 2 cm outside the arm's collision shapes in its current pose.</p>
<ul>
<li><b>Defaults:</b> the back wall is <b>on at 12 cm</b> and the left wall at <b>15 cm</b> (the aluminium piece); front and right are off.</li>
<li>The arm is never allowed through a wall that is on. This covers every motion: jogging, poses, routines, Quest, and <b>range calibration</b>, where a joint stopped by a wall is recorded as a blocked end and does not narrow its limit.</li>
<li>A wall the arm is already touching is refused: move the arm away first, or place it further out.</li>
<li>Walls only restrict motion, so they can be changed while armed. They are saved in <code>hardware.local.json</code>.</li>
</ul>
${hi("The left wall cuts into the left side of the 0.30 m moving zone; blocked waypoints are logged and skipped.")}`},{id:"gripper-first",title:"Gripper first",html:`
<p>For a pose, what matters is where the <b>gripper head</b> is and how it points. With <b>Gripper first</b> on (Test poses card), the gripper pose is kept and the rest of the arm takes whatever collision-free shape counterweights it:</p>
<ol class="steps">
<li>If no motor is above 85% of its holding limit, the pose is used as drawn.</li>
<li>Otherwise the nearest shape that gets every motor under 85% is used, or failing that the lightest one.</li>
<li>If there is no route to the first choice, the next is tried. Routes stay within the limits too.</li>
</ol>
<p>A pose whose gripper position is itself beyond a wall is refused. The torque figures are estimates of <b>holding</b> torque only.</p>
<p><b>There is no table</b> in this setup. The aluminium piece about 6 in to the arm's left is covered by the <b>left wall at 15 cm</b> from the arm's centre line.</p>`},{id:"collision",title:"Collision guard",html:`
<p>The gripper, wrist and forearm are modelled as boxes and tested against the table and any listed obstacles. It is enforced in layers: routines check IK and collisions every 2 cm; jogging and joint moves refuse a colliding pose; Quest teleop is held short of the table; and the bridge holds the last safe command and reports <code>blocked</code>.</p>
<p>A joint move whose straight path would collide is <b>planned</b> instead: lift clear, cross over, lower, with RRT-connect as a fallback. A move is refused only when no safe path exists.</p>
`}]},{id:"claude",num:"09",title:"Claude control",lede:"Letting Claude see and move the arm through the MCP server or the HTTP API.",subs:[{id:"mcp",title:"MCP server",html:`
<pre>claude mcp add arm-tester -- $PWD/.venv/bin/python -m bridge.mcp_server</pre>
<p>The bridge must be running. Tools: <code>arm_status</code>, <code>get_scene</code>, <code>render_view</code> (needs the page open in Bridge mode), <code>move_joints</code>, <code>move_to_pose</code>, <code>go_pose</code>, <code>list_poses</code>, <code>run_pose_tour</code>, <code>gripper</code>, <code>list_routines</code>, <code>run_routine</code>, <code>get_hw</code> (read-only), <code>get_log</code>, <code>stop</code>, <code>estop</code>.</p>
<p>To keep ordinary MCP use compact, <code>arm_status</code> and <code>get_scene</code> return summaries unless <code>detail="full"</code> is requested; <code>list_poses</code> only includes angles with <code>include_angles=true</code>; and <code>run_routine</code> only includes its full per-waypoint report with <code>include_report=true</code>. Routine calls allow one to three passes, while renders default to 640 × 426 and are capped at 1,000,000 pixels.</p>
${hi("Claude <b>cannot</b> arm, enable, clear an E-stop, change hardware settings or set the motor mode. Those are yours, in the page. Its moves run at half speed.")}`},{id:"http",title:"HTTP API",html:`
<p>On <code>http://127.0.0.1:8765</code>:</p>
<table class="dt">
<thead><tr><th>Route</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>GET /api/state</code></td><td>Joint state; armed, enabled, fault, blocked; per-motor enabled flag and error</td></tr>
<tr><td><code>GET /api/hw</code></td><td>Hardware settings (read-only)</td></tr>
<tr><td><code>GET /api/scene</code></td><td>Link and joint poses</td></tr>
<tr><td><code>GET /api/log</code></td><td>Recent events (arm, enable, faults) and routine runs</td></tr>
<tr><td><code>GET /api/cal_trace</code></td><td>Calibration diagnostics</td></tr>
<tr><td><code>GET /api/poses</code>, <code>POST /api/pose/{name}</code>, <code>POST /api/pose_tour</code></td><td>Named poses</td></tr>
<tr><td><code>POST /api/move_joints</code>, <code>POST /api/move_pose</code></td><td>Joint or Cartesian move, planned around obstacles</td></tr>
<tr><td><code>POST /api/gripper</code></td><td>Gripper fraction</td></tr>
<tr><td><code>GET /api/routines</code>, <code>POST /api/run_routine</code></td><td>Limit-finding routines with a per-waypoint report (one to three passes)</td></tr>
<tr><td><code>POST /api/render</code></td><td>PNG from the open page (max 1,000,000 pixels)</td></tr>
<tr><td><code>POST /api/stop</code>, <code>POST /api/estop</code></td><td>Stop motion / E-stop</td></tr>
</tbody></table>`}]},{id:"quest",num:"10",title:"Quest 3",lede:"Teleoperate with the right controller.",subs:[{id:"quest-controls",title:"Controls",html:`
<table class="dt">
<thead><tr><th>Input</th><th>Does</th></tr></thead>
<tbody>
<tr><td>Hold the right <b>grip</b></td><td>Take control; the tool follows your hand's relative motion</td></tr>
<tr><td>Right <b>trigger</b></td><td>Close the gripper (only while the grip is held)</td></tr>
<tr><td>Right <b>stick click</b></td><td><b>E-STOP</b></td></tr>
<tr><td>Let go of the grip</td><td>The arm and gripper freeze exactly where they are</td></tr>
</tbody></table>
<p>Nothing else is mapped, so nothing moves by accident. Not yet tested on a real headset.</p>`},{id:"quest-setup",title:"Connecting the headset",html:`
<p>WebXR needs a secure page (HTTPS or <code>localhost</code>), and the headset must reach the bridge on your computer.</p>
<p><b>Simulator only:</b> deploy to GitHub Pages, open it in the Quest Browser, press <b>Enter XR</b>.</p>
<p><b>With the real arm</b> (the <code>localhost</code> trick, no certificates):</p>
<ol class="steps">
<li>Meta Horizon app, Devices, Headset Settings, turn Developer Mode on. Plug the headset in by USB-C and accept <i>Allow USB debugging</i>.</li>
<li><code>brew install android-platform-tools</code>, then <code>adb devices</code> should list the Quest.</li>
<li><code>adb reverse tcp:8765 tcp:8765</code> (the bridge) and <code>adb reverse tcp:5173 tcp:5173</code> (the dev page).</li>
<li>Start the bridge and <code>npm run dev</code>. In the Quest Browser open <code>http://localhost:5173/?mode=bridge</code>.</li>
<li>Arm and Enable from the 2D page first, then press <b>Enter XR</b>.</li>
</ol>
<p>Without USB, run the bridge with <code>--host 0.0.0.0 --tls-cert … --tls-key …</code> and use <code>wss://&lt;computer-ip&gt;:8765/ws</code>. The headset must trust the certificate.</p>`}]},{id:"config",num:"11",title:"Configuration",lede:"Where settings live, and the protocol the driver speaks.",subs:[{id:"files",title:"Files",html:`
<table class="dt">
<thead><tr><th>File</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>config/joints.json</code></td><td>Committed base: joints, motor ranges, workspace, gripper, tool, collision boxes, 28 poses, safety values</td></tr>
<tr><td><code>config/hardware.local.json</code></td><td><b>Git-ignored</b>, specific to this computer. Written by the bridge from Setup and merged over <code>joints.json</code> on every start: connection, per-joint overrides, gripper calibration, table guard</td></tr>
<tr><td><code>config/routines.json</code></td><td>Waypoints and motion rules shared by the page, the bridge and MCP</td></tr>
<tr><td><code>assets/arm.glb</code></td><td>The generated 3D model (commit it; the 73 MB STEP is not committed)</td></tr>
</tbody></table>
<p>Safety values: heartbeat timeout 0.5 s, agent speed scale 0.5, max current 10 A, max temperature 70 °C. A saved gripper calibration also sets J8's soft limits at every start.</p>`},{id:"protocol",title:"Damiao MIT protocol",html:`
<ul>
<li><b>Command:</b> id = CAN ID, 8 bytes packing position (16 bit), velocity, Kp, Kd and torque (12 bit each).</li>
<li><b>Enable / disable:</b> <code>FF FF FF FF FF FF FF FC</code> / <code>…FD</code>.</li>
<li><b>Feedback:</b> id = master ID, with a status nibble (1 = enabled), position, velocity, torque, and MOSFET and rotor temperature.</li>
<li><b>Registers:</b> read (<code>0x33</code>) and write (<code>0x55</code>) through id <code>0x7FF</code>. Register 10 is the control mode, and 1 means MIT.</li>
<li>All USB I/O runs on its own threads, so a stalled adapter can never freeze the bridge. The symptom is feedback going stale, which trips the safety layer.</li>
</ul>`}]},{id:"trouble",num:"12",title:"Troubleshooting",lede:"Symptoms from real bring-up, with the cause and the fix.",subs:[{id:"tr-connect",title:"Connection and adapter",html:`
<table class="dt wrap">
<thead><tr><th>Symptom</th><th>Cause and fix</th></tr></thead>
<tbody>
<tr><td>Page stuck on "bridge connecting"</td><td>The bridge is not running or not answering. Check <code>curl http://127.0.0.1:8765/api/state</code>, then switch the header to <b>Real arm</b>.</td></tr>
<tr><td><code>Could not open the CAN adapter</code> or <code>Input/Output Error</code></td><td>The USB adapter is wedged, usually after the bridge was killed or stopped mid-transfer. Unplug it for 3 seconds and plug it back in. Do not try to reset it from code.</td></tr>
<tr><td>Probe finds 0 motors</td><td>Adapter wedged (replug), motors unpowered, wrong bitrate or wrong channel.</td></tr>
<tr><td>One motor missing (J1)</td><td>J1 answers on master ID 0 here. Untick <b>Present</b>, or fix its master ID.</td></tr>
<tr><td><code>set_hw refused: untrusted origin</code></td><td>The page was opened from an origin the bridge does not trust (a LAN IP, say). Use <code>localhost</code>.</td></tr>
</tbody></table>`},{id:"tr-motion",title:"Motors will not move",html:`
<table class="dt wrap">
<thead><tr><th>Symptom</th><th>Cause and fix</th></tr></thead>
<tbody>
<tr><td>Positions follow your hand, but the motors never move when enabled or calibrating</td><td>The motors are in <b>POS_VEL mode</b>. Press <b>Set MIT mode</b>. Repeat after every motor power cycle.</td></tr>
<tr><td><code>Not enabled: J2 is in POS_VEL mode</code></td><td>Same as above.</td></tr>
<tr><td>Arm feels limp after Arm</td><td>Expected: Arm gives no torque. Press <b>Enable</b> or Calibrate.</td></tr>
<tr><td>Arm frozen at the straight pose, log says blocked</td><td>The virtual table guard thinks the gripper is below the table. Untick it if the arm is in free air.</td></tr>
<tr><td>Gripper calibration "did not move at all"</td><td>The torque is below its friction. Raise it (up to 3 Nm), or press <kbd>O</kbd> / <kbd>C</kbd> at each end and then <kbd>Enter</kbd>.</td></tr>
</tbody></table>`},{id:"tr-faults",title:"Faults and trips",html:`
<table class="dt wrap">
<thead><tr><th>Message</th><th>Cause and fix</th></tr></thead>
<tbody>
<tr><td><code>motor feedback missing or stale</code></td><td>A present motor is not answering within 100 ms: unpowered, unwired, wrong master ID, or the adapter stalled. Untick <b>Present</b> for a motor that is not connected. Disarm, fix, Arm.</td></tr>
<tr><td><code>Jn: following error 34 deg</code></td><td>The joint was pushed (or lagged during a fast move) more than 0.6 rad from where it was told to hold. Slow the speed slider, or raise the joint's Kp in Setup. The placeholder gains for J3 and J4 are low.</td></tr>
<tr><td><code>Jn: torque … over its … limit</code></td><td>A torque spike over 1.2× the joint's rating (1.5× the rating, or 4× the calibration torque, during calibration). Calibrate at a lower torque, or raise the joint's max torque if its real rating is higher.</td></tr>
<tr><td><code>Jn: position outside limits</code></td><td>The joint left its soft limits by more than 0.2 rad. Set its zero, calibrate it, or widen the limits (disarmed).</td></tr>
<tr><td>After any trip the arm is limp</td><td>Every trip disables all motors. <b>Disarm</b> clears an ordinary trip; an E-stop needs <b>Clear E-stop</b>, then Arm.</td></tr>
<tr><td>Hardware edits refused: "Disarm and disable"</td><td>By design. Only joint-limit changes from a calibration are allowed while armed.</td></tr>
</tbody></table>`}]},{id:"limits",num:"13",title:"Known limits",lede:"What this tester does not do yet.",subs:[{id:"limits-list",title:"Things to keep in mind",html:`
<ul>
<li>It exercises the arm's <b>own local motion</b>. There is no bin, cloth or object in the scene; pick / place routines exercise the motion only.</li>
<li>The gripper is a procedural approximation of the i2rt YAM linear gripper; finger travel is driven by J8's angle. Check the real mapping.</li>
<li>Joint limits (including the widened J2 ±110°, J4 ±140°, J6 ±120°), signs, gains and the J8 torque rating are <b>placeholders</b> until verified. Calibration results and the local settings file override them per computer.</li>
<li>The motor control mode is RAM only and reverts at motor power-off. Nothing is ever saved to the motors' flash.</li>
<li>Normal-mode gains for J3 and J4 are low: a fast move against the arm's weight can lag and trip the following-error check.</li>
<li>The bridge accepts any <code>*.github.io</code> origin as "human", so a page you open from there could arm a bridge that is running. Restrict <code>ORIGIN_RE</code> in <code>bridge/server.py</code> to your own site if that matters.</li>
<li>Not yet tested on a real Quest headset.</li>
</ul>`}]}];function tx(s){const e=Ea.map(h=>`
      <div class="docs-toc-sec" data-sec="${h.id}">
        <a href="#" class="docs-toc-h" data-go="${h.id}"><span class="idx">${h.num}</span>${h.title}</a>
        <div class="docs-toc-subs">${h.subs.map(c=>`<a href="#" data-go="${h.id}-${c.id}">${c.title}</a>`).join("")}</div>
      </div>`).join(""),t=Ea.map(h=>`
      <section class="card docs-sec" id="doc-${h.id}" data-sec="${h.id}">
        <div class="card-h"><span class="idx">${h.num}</span><h2>${h.title}</h2></div>
        <p class="lede">${h.lede}</p>
        ${h.subs.map(c=>`<div class="docs-sub" id="doc-${h.id}-${c.id}"><h3>${c.title}</h3>${c.html}</div>`).join("")}
      </section>`).join("");s.innerHTML=`
    <div class="docs">
      <aside class="docs-nav" aria-label="Documentation contents">
        <input class="field docs-search" id="docsSearch" type="search" placeholder="Search the docs" spellcheck="false" aria-label="Search the documentation" />
        <nav id="docsToc">${e}</nav>
        <p class="docs-foot">More detail: <code>README.md</code></p>
      </aside>
      <div class="docs-body" id="docsBody">
        ${t}
        <div class="empty" id="docsNone" hidden>No section matches that search.</div>
      </div>
    </div>`;const n=h=>s.querySelector(h),i=Array.from(s.querySelectorAll(".docs-sec")),r=Array.from(s.querySelectorAll(".docs-toc-sec"));s.querySelectorAll("[data-go]").forEach(h=>{h.onclick=c=>{c.preventDefault(),document.getElementById(`doc-${h.dataset.go}`)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})}});const o=h=>r.forEach(c=>c.classList.toggle("on",c.dataset.sec===h));if("IntersectionObserver"in window){const h=new Map,c=new IntersectionObserver(d=>{for(const f of d)h.set(f.target.dataset.sec,f.isIntersecting?f.boundingClientRect.top:1/0);const u=[...h.entries()].filter(([,f])=>f!==1/0).sort((f,m)=>Math.abs(f[1])-Math.abs(m[1]))[0];u&&o(u[0])},{rootMargin:"-10% 0px -70% 0px",threshold:0});i.forEach(d=>c.observe(d))}o(Ea[0].id);const a=new Map(i.map(h=>[h.dataset.sec,(h.textContent??"").toLowerCase()])),l=n("#docsSearch");l.oninput=()=>{const h=l.value.toLowerCase().split(/\s+/).filter(Boolean).map(u=>new RegExp("(^|[^a-z0-9])"+u.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"))),c=u=>h.every(f=>f.test(a.get(u)));let d=0;for(const u of i){const f=c(u.dataset.sec);u.hidden=!f,f&&d++}r.forEach(u=>u.hidden=!c(u.dataset.sec)),n("#docsNone").hidden=d>0}}const qh=.05,nx=12,ix=2*Math.PI,sx=.03,rx=.5,ox=.6,ax=.03,lx=.25;function xl(s,e){return s.joints[e].gripper?1:.08}const cx=5;function yl(s,e){return s.joints[e].gripper?Math.min(1,cx/s.joints[e].max_torque):.4}function hx(s,e,t=xl(s,e)){return Math.max(.15,Math.min(t,yl(s,e))*s.joints[e].max_torque)}class dx{constructor(e,t){this.cfg=e,this.ctl=t,this.joint=e.joints.length-1}phase="idle";joint;opens=[];closes=[];result=null;message="";torqueNm=.15;onChange=null;dir=1;reversed=!1;sinceTurn=0;stillFor=0;elapsed=0;timeout=90;lo=0;hi=0;lead=qh;waitingEnable=!1;waited=0;get window(){return[this.lo,this.hi]}startPos=0;sawBridgeCal=!1;bridgeWait=0;measured;minPos=0;maxPos=0;get running(){return this.phase==="closing"||this.phase==="opening"}get isGripper(){return this.joint===this.cfg.joints.length-1}emit(){this.onChange?.()}start(e,t={}){if(this.running)return;if(e.estop)return this.fail("Clear the E-stop first.");this.joint=t.joint??this.cfg.joints.length-1;const n=this.cfg.joints[this.joint],i=e.q[this.joint],r=this.joint===this.cfg.joints.length-1?nx:ix;this.lo=t.relax?i-r:n.limit_deg[0]*Math.PI/180,this.hi=t.relax?i+r:n.limit_deg[1]*Math.PI/180,this.torqueNm=hx(this.cfg,this.joint,t.torqueFrac),this.lead=Math.max(qh,Math.min(.4,this.torqueNm/n.kp)),this.waitingEnable=!!t.needsEnable,this.waited=0,this.opens=[],this.closes=[],this.result=null,this.reversed=!1,this.dir=1,this.phase="closing",this.sinceTurn=0,this.stillFor=0,this.elapsed=0,this.startPos=e.q[this.joint],this.sawBridgeCal=!1,this.bridgeWait=0,this.measured=void 0,this.minPos=this.maxPos=this.startPos,this.timeout=t.relax?240:Math.max(60,(this.hi-this.lo)/lx*6+20),this.ctl.cancel(),this.ctl.backend.setCalibration(this.joint,this.torqueNm,{relax:!!t.relax,lead:this.lead});const[o,a]=this.isGripper?["open","closed"]:["min","max"];this.message=`${n.name}: moving slowly at ${this.torqueNm.toFixed(2)} Nm max until it stops at each end. Press ${this.isGripper?"O / C":"[ / ]"} at the ${o} / ${a} position to mark it by hand.`,this.emit()}markOpen(e){this.mark(e,"open")}markClosed(e){this.mark(e,"closed")}mark(e,t){if(!this.running)return;const n=e.q[this.joint],i=this.isGripper?this.sideOf(n):t==="open"?-1:1;this.opens=this.opens.filter(o=>o.label!==t),this.closes=this.closes.filter(o=>o.label!==t),(i>0?this.closes:this.opens).push({pos:n,src:"manual",label:t}),i>0?this.hi=n:this.lo=n,this.isGripper&&(this.reversed=t==="open"==i>0),this.turn(i>0?-1:1);const r=this.isGripper?t:t==="open"?"min":"max";this.message=`Marked ${r} here. It will not go further that way; heading back.`,this.checkDone(),this.emit()}sideOf(e){const t=n=>n.some(i=>Math.abs(i.pos-e)<.15);return t(this.closes)?1:t(this.opens)?-1:this.opens.length?e>this.end(this.opens).pos?1:-1:this.closes.length?e<this.end(this.closes).pos?-1:1:this.dir}finish(){if(this.running){if(!this.opens.length||!this.closes.length){this.fail("Need both ends first. Let it reach each end, or mark them by hand.");return}this.conclude()}}cancel(){this.running&&(this.release(),this.phase="idle",this.message="Calibration cancelled. Nothing was changed.",this.hold(),this.emit())}release(){this.ctl.backend.setCalibration(null)}hold(){this.ctl.target[this.joint]=this.ctl.backend.state.q[this.joint]}fail(e){this.release(),this.phase="idle",this.message=e,this.hold(),this.emit()}turn(e){this.dir=e,this.phase=e>0?"closing":"opening",this.sinceTurn=0,this.stillFor=0}end(e){const t=[...e].reverse().find(i=>i.src==="manual");return t||{pos:e.reduce((i,r)=>i+r.pos,0)/e.length,src:e[e.length-1].src}}checkDone(){const e=n=>n.length>=2&&Math.abs(n[n.length-1].pos-n[n.length-2].pos)<ax,t=this.opens.some(n=>n.src==="manual")&&this.closes.some(n=>n.src==="manual");(e(this.opens)&&e(this.closes)||t)&&this.conclude()}conclude(){const e=this.end(this.opens),t=this.end(this.closes),n=this.isGripper&&this.reversed,i=n?t:e,r=n?e:t,o=a=>a.length>1?Math.max(...a.map(l=>l.pos))-Math.min(...a.map(l=>l.pos)):0;if(this.release(),t.pos-e.pos<.2){const a=Math.abs(this.maxPos-this.minPos)<.05;this.fail(a?`${this.cfg.joints[this.joint].name} did not move at all at ${this.torqueNm.toFixed(2)} Nm (it only ever read ${(e.pos*180/Math.PI).toFixed(1)}°). Raise the torque a little, or check the motor is really enabled and free to turn. Nothing was changed.`:`The two ends are only ${((t.pos-e.pos)*180/Math.PI).toFixed(1)}° apart. Something is not right; nothing was changed.`);return}this.result={joint:this.joint,open:i.pos,closed:r.pos,openSrc:i.src,closedSrc:r.src,travel:t.pos-e.pos,spread:Math.max(o(this.opens),o(this.closes)),passes:Math.min(this.opens.length,this.closes.length),torqueNm:this.torqueNm,measured:this.measured},this.phase="done",this.message=this.measured?`Found both ends. Measured: ${this.measured.holdNm.toFixed(1)} Nm to hold its weight, ${this.measured.frictionNm.toFixed(1)} Nm of friction. Apply to use them, or discard.`:"Found both ends. Apply to use them, or discard.",this.ctl.target[this.joint]=this.isGripper?i.pos:Math.min(t.pos,Math.max(e.pos,this.startPos)),this.emit()}tick(e,t){if(!this.running)return;const n=this.joint,i=t.q[n],r=t.dq[n]??0;if(t.estop)return this.fail("E-stop. Calibration cancelled.");if(this.waitingEnable){if(this.waited+=e,t.enabled)this.waitingEnable=!1,this.sinceTurn=0;else if(this.waited>6)return this.fail(`The motors did not enable${t.fault?": "+t.fault:""}. Read the message at the bottom of the screen, fix it, and try again.`);return}if(t.cal!==void 0)if(t.cal&&t.cal.joint===n){if(this.sawBridgeCal=!0,t.cal.phase!=="run"){this.ctl.target[n]=i,this.sinceTurn=0,this.stillFor=0;const u=`${this.cfg.joints[n].name}: measuring its weight and friction. Hands off the arm.`;this.message!==u&&(this.message=u,this.emit());return}this.measured||(this.measured={holdNm:t.cal.hold_nm,frictionNm:t.cal.friction_nm},this.message=`${this.cfg.joints[n].name}: carrying ${t.cal.hold_nm.toFixed(1)} Nm, friction ${t.cal.friction_nm.toFixed(1)} Nm. Moving to each end.`,this.minPos=this.maxPos=i,this.emit()),this.lead=t.cal.lead}else return this.sawBridgeCal?this.fail("The bridge stopped the calibration. The message at the bottom of the screen says why."):(this.bridgeWait+=e,this.bridgeWait>4?this.fail("The bridge did not start the calibration. See the message at the bottom of the screen."):void 0);if(this.elapsed+=e,this.sinceTurn+=e,this.minPos=Math.min(this.minPos,i),this.maxPos=Math.max(this.maxPos,i),this.elapsed>this.timeout)return this.fail("Timed out without finding both ends. Nothing was changed.");if(t.estop)return this.fail("E-stop. Calibration cancelled.");const o=Math.min(this.hi,Math.max(this.lo,i+this.dir*this.lead)),a=this.ctl.target.slice();a[n]=o;const l=(this.ctl.collideOnly??this.ctl.collide)?.(a)??null;if(l){if(this.ctl.target[n]=i,this.sinceTurn>.2){const u={pos:i,src:"blocked"};this.dir>0?this.closes.push(u):this.opens.push(u),this.message=`Stopped short at ${(i*180/Math.PI).toFixed(1)}° so it would not hit: ${l}.`,this.turn(this.dir>0?-1:1),this.checkDone(),this.emit()}return}this.ctl.target[n]=o;const h=(t.cmd?.[n]??i+this.dir*this.lead)-i,c=Math.abs(i-(this.dir>0?this.hi:this.lo))<.015,d=h*this.dir>=.85*this.lead||c;if(this.stillFor=Math.abs(r)<sx&&d?this.stillFor+e:0,this.sinceTurn>ox&&this.stillFor>rx){const u=Math.abs(i-(this.dir>0?this.hi:this.lo))<.015,f={pos:i,src:u?"limit":"stall"};this.dir>0?this.closes.push(f):this.opens.push(f),this.message=`${this.dir>0?"High":"Low"} end found (${u?"soft limit":"stopped"}) at ${(i*180/Math.PI).toFixed(1)}°.`,this.turn(this.dir>0?-1:1),this.checkDone(),this.emit()}}}const tu="altered-tester-settings",nu=["front","back","left","right"];function ux(s,e,t=new Date){const n={};for(const o of s.joints){const a=o;n[o.name]=Object.fromEntries(go.map(l=>[l,a[l]??(l==="zero_offset"?0:l==="present"?!0:void 0)]))}const i=Object.fromEntries(nu.flatMap(o=>s.workspace.walls?.[o]?[[o,{on:!!s.workspace.walls[o].on,d:s.workspace.walls[o].d}]]:[])),r=s.dynamics;return{format:tu,arm:e,saved:t.toISOString(),joints:n,gripper_cal:s.gripper.cal??null,walls:i,dynamics:r?{payload_kg:r.payload_kg,enforce:r.enforce,balance:r.balance!==!1}:void 0,table_enabled:s.workspace.table_enabled!==!1}}function fx(s,e,t){let n;try{n=JSON.parse(s)}catch{return{errors:["That file is not valid JSON."]}}const i=u=>!!u&&typeof u=="object"&&!Array.isArray(u);if(!i(n)||!i(n.joints))return{errors:["That is not an arm settings file (it has no joints)."]};if(n.arm&&n.arm!==t)return{errors:[`This file is for the ${n.arm} arm. Switch to the ${n.arm} arm to load it.`]};const r=[],o=new Set(e.joints.map(u=>u.name));for(const[u,f]of Object.entries(n.joints))(!o.has(u)||!i(f))&&r.push(`Unknown joint ${u}`);const a={},l=e.joints.map(u=>{const f=n.joints[u.name]??{},m=Object.fromEntries(go.filter(v=>f[v]!==void 0&&f[v]!==null).map(v=>[v,f[v]]));return n.joints[u.name]&&(a[u.name]=m),{...u,...m}});r.push(...iu(l));const h=(u,f,m)=>typeof u=="number"&&u>=f&&u<=m,c=n.gripper_cal;c&&!(Number.isFinite(c.open_rad)&&Number.isFinite(c.closed_rad)&&Math.abs(c.open_rad-c.closed_rad)>=.2)&&r.push("Gripper calibration is not usable.");for(const[u,f]of Object.entries(n.walls??{}))u.startsWith("_")||(!nu.includes(u)||!i(f)||!h(f.d,.03,2))&&r.push(`Wall ${u} is not usable.`);if(n.dynamics?.payload_kg!==void 0&&!h(n.dynamics.payload_kg,0,3)&&r.push("Payload must be 0 to 3 kg."),r.length)return{errors:r};const d={format:tu,arm:n.arm,joints:a};return"gripper_cal"in n&&(d.gripper_cal=n.gripper_cal),n.walls&&(d.walls=Object.fromEntries(Object.entries(n.walls).filter(([u])=>!u.startsWith("_")))),n.dynamics&&(d.dynamics=n.dynamics),n.table_enabled!==void 0&&(d.table_enabled=!!n.table_enabled),{settings:d,errors:[]}}function px(s,e){for(const t of s.joints)Object.assign(t,e.joints[t.name]??{});e.gripper_cal&&(s.gripper.cal={...e.gripper_cal}),e.walls&&(s.workspace.walls={...s.workspace.walls,...structuredClone(e.walls)}),e.dynamics&&s.dynamics&&Object.assign(s.dynamics,e.dynamics),e.table_enabled!==void 0&&(s.workspace.table_enabled=e.table_enabled)}function mx(s,e){return s.joints.flatMap(t=>{const n=e.joints[t.name]?.can_id;return n!==void 0&&n!==t.can_id?[`${t.name} ${t.can_id} → ${n}`]:[]})}const go=["can_id","master_id","sign","zero_offset","limit_deg","max_vel","max_torque","kp","kd","verified","present"],je=s=>document.getElementById(s);function iu(s){const e=[],t=s.map(i=>i.can_id),n=s.map(i=>i.master_id);return s.forEach(i=>{const r=i.name;(!Number.isInteger(i.can_id)||i.can_id<1||i.can_id>2047)&&e.push(`${r}: CAN ID must be 1–2047`),(!Number.isInteger(i.master_id)||i.master_id<0||i.master_id>2047)&&e.push(`${r}: master ID must be 0–2047`),i.sign!==1&&i.sign!==-1&&e.push(`${r}: sign must be 1 or -1`),(!i.limit_deg||!(i.limit_deg[0]<i.limit_deg[1]))&&e.push(`${r}: limit min must be below max`),i.max_vel>0||e.push(`${r}: max velocity must be > 0`),i.max_torque>=0||e.push(`${r}: max torque must be ≥ 0`),i.kp>=0&&i.kp<=500||e.push(`${r}: Kp must be 0–500`),i.kd>=0&&i.kd<=5||e.push(`${r}: Kd must be 0–5`)}),new Set(t).size!==t.length&&e.push("CAN IDs must be unique"),new Set(n).size!==n.length&&e.push("Master IDs must be unique"),t.some(i=>n.includes(i))&&e.push("A master ID may not equal any CAN ID"),e}function gx(s){const{cfg:e,store:t}=s,n=je("hwRoot");let i=null,r=null;const o=()=>{const _=s.getBackend();return _ instanceof $e&&_.connected?_:null},a=()=>{const _=s.getBackend().state;return!!(o()&&(i?.locked||_.armed||_.enabled))};n.innerHTML=`
    <div class="card hw-card">
      <div class="card-h"><span class="idx">01</span><h2>Connection</h2><span class="hint" id="hwStatus"></span></div>
      <p class="lede">The page talks to a small bridge program on the computer with the USB-CAN adapter. Start it with <code>python -m bridge</code>, then press Connect (leave the address empty for this computer). The header switch flips between Simulator and Real arm. Motors stay off until you Arm and Enable.</p>
      <div class="hwgrid">
        <label class="f wide"><span>Bridge address</span><input id="hwUrl" class="field mono" spellcheck="false" placeholder="localhost:8765 (this computer)" /></label>
        <div class="f"><span>&nbsp;</span><div class="row gap"><button class="pill" id="hwBridge">Connect</button></div></div>
      </div>
      <div class="hwgrid" id="hwBus">
        <label class="f"><span>Driver</span>
          <select id="hwDriver" class="field"><option value="sim">Simulator</option><option value="can">Damiao CAN (real arm)</option></select></label>
        <label class="f"><span>Interface</span><select id="hwIface" class="field"></select></label>
        <label class="f"><span>Channel / port</span><input id="hwChan" class="field mono" placeholder="can0 or /dev/tty.usbmodem…" spellcheck="false" /></label>
        <label class="f"><span>Bitrate</span><select id="hwRate" class="field"></select></label>
      </div>
      <label class="row gap" title="Untick while the arm is on a bench in free air (nothing at table height). The straight-down pose reaches below the virtual table, which would otherwise freeze the arm."><input type="checkbox" id="hwTable" /> <span>Virtual table (off: there is no table. Tick only if a real one stands under the arm; change while disarmed)</span></label>
      <div class="row gap wrap">
        <button class="pill" id="hwApply">Open the bus</button>
        <button class="pill ghost" id="hwRescan" hidden title="Look for the USB-CAN adapter again after plugging it in. No bridge restart needed.">Rescan adapter</button>
        <span class="note" id="hwConnNote"></span>
      </div>
    </div>

    <div class="card hw-card">
      <div class="card-h">
        <span class="idx">02</span><h2>Motors</h2>
        <span class="spacer"></span>
        <button class="pill ghost small" id="hwExport" title="Save this arm's settings as a file you can load again, here or on another computer">Save to file</button>
        <button class="pill ghost small" id="hwImport" title="Load a settings file">Load from file</button>
        <input type="file" id="hwFile" accept=".json,application/json" hidden />
        <button class="pill ghost small" id="hwDownload" title="Download the merged joints.json to commit">Download joints.json</button>
        <button class="pill ghost small" id="hwRevert">Revert</button>
        <button class="pill small" id="hwSave">Save</button>
      </div>
      <p class="lede" id="hwLede"></p>
      <div class="table-wrap hw-table">
        <table>
          <thead><tr>
            <th>Joint</th><th>CAN ID</th><th>Master ID</th><th>Sign</th><th>Zero offset (rad)</th><th>Min °</th><th>Max °</th>
            <th>Max vel</th><th>Max Nm</th><th>Kp</th><th>Kd</th><th>Verified</th><th title="Untick if this motor is not wired up: the bridge then never addresses it and does not wait for it">Present</th><th title="Result of the last Probe motors (Calibrate › 1 · Prepare)">Last probe</th>
          </tr></thead>
          <tbody id="hwBody"></tbody>
        </table>
      </div>
      <div class="note" id="hwMsg" role="status"></div>
    </div>`;const l=je("hwUrl");l.value=t.get("bridgeUrl","ws://localhost:8765/ws"),je("hwBridge").onclick=()=>{t.set("bridgeUrl",l.value.trim()||"ws://localhost:8765/ws"),s.selectMode("bridge"),p("Connecting to the bridge…")};const h=(_,T,A)=>{_.innerHTML=T.map(R=>`<option value="${R}">${typeof R=="number"?R.toLocaleString():R}</option>`).join(""),_.value=String(A)},c=()=>({driver:je("hwDriver").value,interface:je("hwIface").value,channel:je("hwChan").value.trim(),bitrate:+je("hwRate").value}),d=()=>{const _=je("hwDriver").value==="can";for(const T of["hwIface","hwChan","hwRate"])je(T).disabled=!_||!o()||a();je("hwDriver").disabled=!o()||a(),je("hwApply").disabled=!o()||a(),je("hwRescan").disabled=!o()||a(),je("hwConnNote").textContent=o()?a()?"Disarm and disable the motors to change the connection.":"":"Connect first: the bus settings belong to the bridge."};je("hwDriver").onchange=d,je("hwApply").onclick=()=>{const _=c();if(_.driver==="can"&&!_.channel)return p("Enter the CAN channel or serial port.",!0);_.driver==="can"&&!confirm(`Open ${_.interface} on ${_.channel} at ${_.bitrate.toLocaleString()} bit/s?

Motors stay disabled until you Arm and Enable.`)||(o()?.request({type:"connect_hw",connection:_}),p("Connecting…"))},je("hwRescan").onclick=()=>{o()?.request({type:"connect_hw",connection:c()}),p("Looking for the adapter…")},je("hwTable").onchange=()=>{const _=s.getBackend();_ instanceof $e&&_.connected?_.request({type:"set_hw",table_enabled:je("hwTable").checked}):s.applyTable?.(je("hwTable").checked)};const u=je("hwBody"),f=(_,T,A="")=>{const R=T==="zero_offset"?_.zero_offset??0:_[T];return`<input class="field cell mono" data-j="${_.name}" data-f="${T}" value="${R}" inputmode="decimal" ${A} />`};function m(){u.innerHTML=e.joints.map((_,T)=>{const A=r?.find(I=>I.joint===_.name),R=A?A.ok?`<span class="dotl ok"></span> ${A.q!==null?(A.q*57.2958).toFixed(1)+"°":"ok"}${A.err?" · err "+A.err:""}${A.mode!=null?A.mode===1?" · MIT":` · <b class="unv" title="This motor is not in MIT mode and will ignore commands: press Set MIT mode">mode ${A.mode}</b>`:""}`:'<span class="dotl bad"></span> no reply':'<span class="dotl"></span> —';return`<tr>
          <td><b class="${_.verified?"":"unv"}">${_.name}</b><div class="sub">${_.model.replace("-2EC","")}</div></td>
          <td>${f(_,"can_id")}</td>
          <td>${f(_,"master_id")}</td>
          <td><select class="field cell" data-j="${_.name}" data-f="sign"><option value="1" ${_.sign===1?"selected":""}>+1</option><option value="-1" ${_.sign===-1?"selected":""}>−1</option></select></td>
          <td class="zero">${f(_,"zero_offset")}</td>
          <td>${f(_,"limit_deg_lo")}</td>
          <td>${f(_,"limit_deg_hi")}</td>
          <td>${f(_,"max_vel")}</td>
          <td>${f(_,"max_torque")}</td>
          <td>${f(_,"kp")}</td>
          <td>${f(_,"kd")}</td>
          <td><input type="checkbox" class="chk" data-j="${_.name}" data-f="verified" ${_.verified?"checked":""} aria-label="${_.name} verified" /></td>
          <td><input type="checkbox" class="chk" data-j="${_.name}" data-f="present" ${_.present===!1?"":"checked"} aria-label="${_.name} present" /></td>
          <td class="link">${_.present===!1?'<span class="dotl"></span> absent':R}</td>
        </tr>`}).join(""),e.joints.forEach(_=>{const T=u.querySelector(`[data-j="${_.name}"][data-f="limit_deg_lo"]`),A=u.querySelector(`[data-j="${_.name}"][data-f="limit_deg_hi"]`);T.value=String(_.limit_deg[0]),A.value=String(_.limit_deg[1])}),g()}function v(){return e.joints.map(_=>{const T=R=>u.querySelector(`[data-j="${_.name}"][data-f="${R}"]`),A=R=>Number(T(R).value);return{name:_.name,can_id:A("can_id"),master_id:A("master_id"),sign:Number(T("sign").value),zero_offset:A("zero_offset"),limit_deg:[A("limit_deg_lo"),A("limit_deg_hi")],max_vel:A("max_vel"),max_torque:A("max_torque"),kp:A("kp"),kd:A("kd"),verified:T("verified").checked,present:T("present").checked}})}function g(){const _=a();u.querySelectorAll("input,select").forEach(T=>T.disabled=_),je("hwSave").disabled=_,je("hwImport").disabled=_,je("hwLede").textContent=o()?_?"Locked: the motors are armed or enabled. Disarm in the control bar to edit.":`Saved by the bridge to config/hardware.local.json (git-ignored, specific to this computer). ${i?"Driver: "+i.driver+".":""}`:"No bridge connected: edits are kept in this browser and applied to the 3D twin only. Connect a bridge to write them to the arm’s config.",d()}function p(_,T=!1){const A=je("hwMsg");A.textContent=_,A.classList.toggle("bad",T)}je("hwSave").onclick=()=>{const _=v(),T=iu(_);if(T.length)return p(T.join(" · "),!0);const A=o();if(A){const R={};for(const I of _){const{name:w,...y}=I;R[w]=y}A.request({type:"set_hw",joints:R}),p("Saving…")}else s.applyJoints(_),t.set("hwOverrides",JSON.stringify(Object.fromEntries(_.map(R=>[R.name,(({name:I,...w})=>w)(R)])))),p("Saved in this browser (twin only). Connect a bridge to write it to the arm config."),m()},je("hwRevert").onclick=()=>{const _=["hwOverrides","gripCal","walls","dynamics","table"];if(!o()&&_.some(T=>t.get(T,"")))return confirm("Go back to the tested settings? Your changes in this browser are removed (Save to file first to keep them).")?(_.forEach(T=>t.set(T,"")),location.reload()):void 0;t.set("hwOverrides",""),m(),p("Reverted the form to the current settings.")},je("hwDownload").onclick=()=>{const _=JSON.parse(JSON.stringify(e)),T=document.createElement("a");T.href=URL.createObjectURL(new Blob([JSON.stringify(_,null,2)],{type:"application/json"})),T.download="joints.json",T.click(),setTimeout(()=>URL.revokeObjectURL(T.href),2e3)},je("hwExport").onclick=()=>{const _=ux(e,s.arm),T=document.createElement("a");T.href=URL.createObjectURL(new Blob([JSON.stringify(_,null,2)],{type:"application/json"})),T.download=`altered-${s.arm}-arm-settings-${_.saved.slice(0,10)}.json`,T.click(),setTimeout(()=>URL.revokeObjectURL(T.href),2e3)};const M=_=>{const T=Object.entries(_.joints).map(([A,R])=>({name:A,...R}));_.gripper_cal!==void 0&&(s.applyGripperCal?.(_.gripper_cal),t.set("gripCal",JSON.stringify(_.gripper_cal))),s.applyJoints(T),t.set("hwOverrides",JSON.stringify(_.joints)),_.walls&&(s.applyWalls?.({...e.workspace.walls,..._.walls}),t.set("walls",JSON.stringify(e.workspace.walls))),_.dynamics&&(s.applyDynamics?.({payload_kg:_.dynamics.payload_kg??null,enforce:_.dynamics.enforce??null,balance:_.dynamics.balance??null}),t.set("dynamics",JSON.stringify(_.dynamics))),_.table_enabled!==void 0&&(je("hwTable").checked=_.table_enabled,s.applyTable?.(_.table_enabled),t.set("table",String(_.table_enabled))),m()};je("hwImport").onclick=()=>je("hwFile").click(),je("hwFile").onchange=async()=>{const _=je("hwFile"),T=_.files?.[0];if(!T)return;const A=await T.text();_.value="";const{settings:R,errors:I}=fx(A,e,s.arm);if(!R)return p(I.join(" · "),!0);if(a())return p("Disarm and disable the motors before loading settings.",!0);const w=o(),y=mx(e,R),P=y.length?`

This changes motor IDs (${y.join(", ")}). Check the file is for this arm.`:"",H=w?`the ${s.arm} arm's saved settings (the old ones are kept as a backup)`:"this browser (3D twin only)";confirm(`Load ${T.name} into ${H}?${P}`)&&(w?(w.request({type:"load_settings",settings:R}),p("Loading…")):(M(R),p(`Loaded ${T.name} into this browser.`)))};function x(_){i=_,_.probe&&(r=_.probe),h(je("hwIface"),_.interfaces,_.connection.interface),h(je("hwRate"),_.bitrates,_.connection.bitrate),je("hwDriver").value=_.connection.driver,je("hwChan").value=_.connection.channel,s.applyJoints(_.joints),"gripper_cal"in _&&s.applyGripperCal?.(_.gripper_cal??null),_.walls&&s.applyWalls?.(_.walls),_.dynamics&&s.applyDynamics?.(_.dynamics),_.table_enabled!==void 0&&(je("hwTable").checked=_.table_enabled,s.applyTable?.(_.table_enabled)),m(),_.error?p(_.error,!0):_.info&&p(_.info),je("hwStatus").textContent=`driver: ${_.driver}`}return h(je("hwIface"),["socketcan","slcan","gs_usb","pcan","virtual"],"socketcan"),h(je("hwRate"),[125e3,25e4,5e5,1e6],1e6),m(),{onBridgeMessage(_){_.type==="hw"&&x(_)},refresh(){g()},rerender:m}}const _x={J1:{sign:-1,zero_offset:.57329,limit_deg:[-236.82,253.48],max_vel:1,max_torque:20,kp:30,kd:3,verified:!1,present:!0},J2:{sign:-1,zero_offset:.55028,limit_deg:[-53.4,78.6],max_vel:1,max_torque:20,kp:70,kd:4,verified:!1,present:!0},J3:{sign:-1,zero_offset:1.00576,limit_deg:[-355.35,191.65],max_vel:1.5,max_torque:12,kp:25,kd:2,verified:!1,present:!0},J4:{sign:-1,zero_offset:.62963,limit_deg:[-65.7,63.9],max_vel:1.5,max_torque:12,kp:55,kd:3,verified:!1,present:!0},J5:{sign:-1,zero_offset:.55982,limit_deg:[-149.46,135.44],max_vel:2,max_torque:5,kp:12,kd:.8,verified:!1,present:!0},J6:{sign:-1,zero_offset:-.03185,limit_deg:[-44.7,40.5],max_vel:2,max_torque:8,kp:12,kd:.8,verified:!1,present:!0},J7:{sign:-1,zero_offset:-.00614,limit_deg:[-58.8,74.4],max_vel:2,max_torque:5,kp:12,kd:.8,verified:!1,present:!0},J8:{sign:1,zero_offset:-4.00759,limit_deg:[-411.8,216.6],max_vel:10,max_torque:5,kp:5,kd:.4,verified:!1,present:!0}},bx={open_rad:3.73121,closed_rad:-7.13703},vx=!1,xx={front:{on:!1,d:.4},back:{on:!0,d:.3},left:{on:!1,d:.2},right:{on:!1,d:.11}},yx={payload_kg:0,enforce:!0,balance:!0},Mx={joints:_x,gripper_cal:bx,table_enabled:vx,walls:xx,dynamics:yx},wx={J1:{can_id:1,master_id:0,sign:-1,zero_offset:.57329,limit_deg:[-236.82,253.48],max_vel:1,max_torque:20,kp:30,kd:3,verified:!1,present:!0},J2:{can_id:2,master_id:18,sign:-1,zero_offset:.55028,limit_deg:[-53.4,78.6],max_vel:1,max_torque:20,kp:70,kd:4,verified:!1,present:!0},J3:{can_id:3,master_id:19,sign:-1,zero_offset:1.00576,limit_deg:[-355.35,191.65],max_vel:1.5,max_torque:12,kp:25,kd:2,verified:!1,present:!0},J4:{can_id:4,master_id:20,sign:-1,zero_offset:.62963,limit_deg:[-65.7,63.9],max_vel:1.5,max_torque:12,kp:55,kd:3,verified:!1,present:!0},J5:{can_id:5,master_id:21,sign:-1,zero_offset:.55982,limit_deg:[-149.46,135.44],max_vel:2,max_torque:5,kp:12,kd:.8,verified:!1,present:!0},J6:{can_id:6,master_id:22,sign:-1,zero_offset:-.03185,limit_deg:[-44.7,40.5],max_vel:2,max_torque:8,kp:12,kd:.8,verified:!1,present:!0},J7:{can_id:7,master_id:23,sign:-1,zero_offset:-.00614,limit_deg:[-58.8,74.4],max_vel:2,max_torque:5,kp:12,kd:.8,verified:!1,present:!0},J8:{can_id:8,master_id:24,sign:1,zero_offset:-4.00759,limit_deg:[-411.8,216.6],max_vel:10,max_torque:5,kp:5,kd:.4,verified:!1,present:!0}},Sx={open_rad:3.73121,closed_rad:-7.13703},Ex=!1,Tx={front:{on:!1,d:.4},back:{on:!0,d:.3},left:{on:!1,d:.11},right:{on:!1,d:.2}},Ax={payload_kg:0,enforce:!0,balance:!0},Rx={joints:wx,gripper_cal:Sx,table_enabled:Ex,walls:Tx,dynamics:Ax},W=s=>document.getElementById(s),Ta=s=>s instanceof HTMLTextAreaElement||s instanceof HTMLInputElement&&!["range","checkbox","radio","button"].includes(s.type),Xs=180/Math.PI,jh="/altered-tester-site/",Xh=new URLSearchParams(location.search),Yh=St==="left"?"left:":"",Ye={get(s,e=""){try{return localStorage.getItem(Yh+s)??e}catch{return e}},set(s,e){try{localStorage.setItem(Yh+s,e)}catch{}}};async function Cx(){const s=async b=>await(await fetch(`${jh}${b}`)).json(),[e,t]=await Promise.all([s("joints.json"),s("routines.json")]),n=St==="left"?Hv(e):e,i=Qd(e);document.title=`${St==="left"?"Left arm":"Right arm"} · Altered Tester`,document.body.dataset.arm=St,At&&document.body.classList.add("embed"),(/Electron\//.test(navigator.userAgent)||new URLSearchParams(location.search).get("shell")==="mac")&&document.body.classList.add("mac-app");const r=/Electron\//.test(navigator.userAgent);W("bUpdate").hidden=!(/AlteredShell\//.test(navigator.userAgent)||!r&&document.body.classList.contains("mac-app")),W("bUpdate").onclick=()=>void window.open("altered://check-for-updates"),px(n,St==="left"?Mx:Rx);try{const b=JSON.parse(Ye.get("hwOverrides","")||"{}");for(const D of n.joints)if(b[D.name])for(const N of go)N in b[D.name]&&(D[N]=b[D.name][N])}catch{}try{const b=JSON.parse(Ye.get("gripCal","null"));b&&Number.isFinite(b.open_rad)&&Number.isFinite(b.closed_rad)?n.gripper.cal=b:Ye.get("gripCal")==="null"&&delete n.gripper.cal}catch{}const o=new xb(n),a=n.joints.length,l=new xv(W("view"),n,o),h=new wv(n);let c=h;const d=new Pv(n,o,c),u=new $v(n,o),f=new Hl(n,o);d.collide=b=>u.check(b,n.rail.position_m)??f.check(b,d.backend.state.q),d.clearance=b=>u.minClearance(b,n.rail.position_m),d.collideOnly=b=>u.check(b,n.rail.position_m),d.reroute=(b,D,N)=>n.dynamics?.balance===!1?null:new ao(n,o).balancedPath(b,D,N),d.carryZ=n.workspace.table_z+t.heights.carry;let m=null;await l.load(`${jh}arm.glb`),W("loading").classList.add("gone");const v=new IntersectionObserver(b=>{if(!b.some(N=>N.isIntersecting))return;v.disconnect();const D=W("orStraightImg");D.src=l.renderPose([...Zr,0],l.lastQ??n.joints.map(N=>N.home),{width:660,height:840}),D.onclick=()=>D.classList.toggle("big")});v.observe(document.querySelector("#orientCard .orposes"));let g=null,p="hw",M=!1,x=null,_=!1;const T={arm:"#move",cal:"#calibration",hw:"#setup",health:"#monitor",docs:"#help"},A={"#move":"arm","#calibration":"cal","#setup":"hw","#hardware":"hw","#monitor":"health","#health":"health","#recorder":"health","#help":"docs","#docs":"docs"},R=b=>{b==="cal"&&_&&(b="arm"),p=b,W("layout").className=`layout tab-${b}${M?" op-on":""}`,document.body.dataset.tab=b,document.querySelectorAll("#tabs button[data-tab]").forEach(D=>{D.classList.toggle("on",D.dataset.tab===b),D.setAttribute("aria-current",D.dataset.tab===b?"page":"false")}),Ye.set("tab",b),b!=="arm"&&x?.(),history.replaceState(null,"",T[b]?T[b]:location.pathname+location.search),window.dispatchEvent(new Event("resize")),b==="hw"&&g?.refresh()};document.querySelectorAll("#tabs button[data-tab]").forEach(b=>b.onclick=()=>R(b.dataset.tab)),tx(W("docsRoot")),R(A[location.hash]??"hw"),window.addEventListener("hashchange",()=>R(A[location.hash]??"arm")),document.querySelectorAll(".card.fold").forEach(b=>{const D=b.querySelector(".card-h"),N=Te=>{b.classList.toggle("closed",!Te),D.setAttribute("aria-expanded",String(Te))},$=Ye.get(`fold:${b.id}`,"");N($?$==="open":b.dataset.fold==="open"),D.setAttribute("role","button"),D.tabIndex=0;const oe=()=>{const Te=b.classList.contains("closed");N(Te),Ye.set(`fold:${b.id}`,Te?"open":"closed")};D.onclick=oe,D.onkeydown=Te=>{Te.key==="Enter"&&oe()},b.addEventListener("open-card",()=>N(!0))}),document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>{const D=W(b.dataset.open);D.dispatchEvent(new Event("open-card")),D.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});const I=new Iv(n,d,o,u,t,()=>{},()=>{},()=>{},()=>c.state,()=>c.kind),w=()=>{c instanceof $e&&c.claim()},y=()=>c instanceof $e&&!c.state.enabled,P="Arm and Enable first: the arm only moves while the motors are enabled.",H=W("joints"),z=[];n.joints.forEach((b,D)=>{const N=document.createElement("div");N.className="j",N.innerHTML=`
      <span class="n ${b.verified?"":"unv"}" title="${b.verified?"verified":"UNVERIFIED axis/limits/CAN id"}">${b.name}</span>
      <input type="range" min="${b.limit_deg[0]}" max="${b.limit_deg[1]}" step="0.1" value="${b.home}" aria-label="${b.name} angle" />
      <span class="deg">0.0°</span>
      <span class="sub"><span>${b.role}</span><span>${b.model.replace("-2EC","")}</span><span class="cur">0.0 A</span></span>
      <div class="bars"><div class="bar" title="position within limits"><i></i></div><div class="bar" title="current"><i></i></div></div>`,H.appendChild(N);const $=N.querySelector("input");$.addEventListener("input",()=>{if(I.running||Ee())return;w();const Ze=d.target.slice();if(Ze[D]=+$.value/Xs*1,!d.set(Ze)){$.value=String(d.target[D]*Xs),q(`Blocked: ${d.blocked}`);return}rt({t:"fwd",k:"joint",i:D,v:Ze[D]}),q("")});const[oe,Te]=N.querySelectorAll(".bar i");z.push({slider:$,deg:N.querySelector(".deg"),pos:oe,cur:Te,sub:N.querySelector(".cur")})});const j=()=>{n.joints.forEach((b,D)=>{const $=H.children[D].querySelector(".n");$.classList.toggle("unv",!b.verified),$.title=b.verified?"verified":"UNVERIFIED axis/limits/CAN id",z[D].slider.min=String(b.limit_deg[0]),z[D].slider.max=String(b.limit_deg[1])}),W("jHint").textContent=n.joints.some(b=>!b.verified)?"orange = unverified":""};j();const K=b=>{for(const D of b){const N=n.joints.find($=>$.name===D.name);if(N)for(const $ of go)D[$]!==void 0&&D[$]!==null&&(N[$]=D[$])}o.refresh(),d.refreshLimits(),l.rig.refreshGripper(),l.ghost.refreshGripper(),l.rebuildGizmos(),j()};let X=0;const q=b=>{clearTimeout(X),W("ctlNote").textContent=b,b&&(X=window.setTimeout(()=>W("ctlNote").textContent="",15e3))};let Y="jog";const he=b=>{Y=b,document.querySelectorAll("#ctlSeg button").forEach(D=>D.classList.toggle("on",D.dataset.ctl===b)),M=b==="kb",W("layout").classList.toggle("op-on",M),M||x?.(),Ye.set("driveMode",b),q(b==="kb"?"Keyboard: left arm W A S D Q E (Z X gripper), right arm I J K L U O (N M gripper). Space = E-stop.":b==="xr"?"Press Enter XR on a Quest 3. Right grip = clutch, trigger = gripper, A = ready, left stick click = E-stop.":"")};document.querySelectorAll("#ctlSeg button").forEach(b=>b.onclick=()=>he(b.dataset.ctl)),window.addEventListener("keydown",b=>{Ta(b.target)||b.code==="Space"&&(b.preventDefault(),c.state.estop||zi())});let se=!1;W("gripper").onpointerdown=()=>se=!0;for(const b of["pointerup","pointercancel"])window.addEventListener(b,()=>se=!1);W("gripper").oninput=b=>{if(I.running||Ee())return q("The gripper is busy: stop the pose run or calibration first.");if(y())return q(P);if(c instanceof $e){const N=c.state.q[a-1]*Xs,[$,oe]=n.joints[a-1].limit_deg;if(N<$-12||N>oe+12)return q("The gripper is outside its saved range. Run Calibrate › 3 on the gripper and press Apply.")}w();const D=+b.target.value/100;d.setGripper(D),rt({t:"fwd",k:"grip",v:D})},W("speed").oninput=b=>{const D=+b.target.value;d.speedScale=D/100,W("speedVal").textContent=`${D}%`},W("bEnable").onclick=()=>{const b=!c.state.enabled;c.setEnabled(b),Ft({t:"fwd",k:"set",what:"enabled",v:b})},W("bArm").onclick=()=>{const b=!c.state.armed;c.setArmed(b),Ft({t:"fwd",k:"set",what:"armed",v:b})},W("bRelease").onclick=()=>{c instanceof $e&&c.release()};const be=W("poses"),Fe=Object.keys(n.poses),We=new Map,Z=(b,D)=>{const N=n.poses[b];if(n.together_poses?.includes(b))return re(N,D);if(n.dynamics?.balance===!1||!n.dynamics)return{q:N,note:""};const $=new ao(n,o,De=>u.check(De,n.rail.position_m)).solve(o.toolPose(N),D,N);if(!$)return{q:N,note:"No other shape reaches that gripper pose clear of collisions; using the pose as drawn."};const oe=De=>`${Math.round(De*100)}%`,Te=$.alternatives.find(De=>d.findPath(D,De))??$.q,Ze=new ao(n,o).worst(Te),ut=$.askedRatio!=null&&$.askedRatio-Ze.ratio>.03?`, down from ${oe($.askedRatio)}`:"";return{q:Te,note:`Gripper first: hardest-working motor ${Ze.joint} at ${oe(Ze.ratio)} of its holding limit${ut}.`}},re=(b,D)=>{const N=[1,-1].map($=>o.clampQ(b.map((oe,Te)=>Te===1||Te===3?$*oe:Te===a-1?D[Te]:oe))).filter($=>!d.collide?.($)).sort(($,oe)=>o.toolPose(oe).pos.z-o.toolPose($).pos.z);return N.length?{q:N[0],note:`J2 and J4 together: gripper ${o.toolPose(N[0]).pos.y>0?"in front of":"behind"} the arm.`}:{q:b,note:""}};W("bHomeZero").onclick=async()=>{if(I.running||c.state.estop||Ee())return;if(y())return q(P);w();const b=d.speedScale;d.speedScale=1;const D=d.goJoints(d.target.map(($,oe)=>oe===a-1?$:Zr[oe]));d.speedScale=b,!await D&&d.blocked?q(`Can't home to zero: ${d.blocked}.`):q("")},W("bPark").onclick=async()=>{if(I.running||c.state.estop||Ee())return;if(y())return q(P);w(),q("Parking…");const b=await d.goJoints(d.target.map((N,$)=>$===a-1?N:Zr[$]));await new Promise(N=>setTimeout(N,2500));const D=c.state.q.slice(0,a-1).some((N,$)=>Math.abs(N-Zr[$])>.2);if(!b||D||c.state.held||c.state.fault)return q(`Not parked${d.blocked?`: ${d.blocked}`:""}. The motors are still on.`);c.setEnabled(!1),q("Parked and disabled.")};const ye=(()=>{try{return JSON.parse(Ye.get("myPoses","{}"))}catch{return{}}})(),ue=()=>{W("myPoses").innerHTML="";for(const[b,D]of Object.entries(ye)){const N=document.createElement("button");N.className="chipbtn",N.textContent=`★ ${b}`,N.onclick=async()=>{if(I.running||c.state.estop||Ee())return;if(y())return q(P);w();const oe=await d.goJoints(D.map((Te,Ze)=>Ze===a-1?d.target[Ze]:Te));q(!oe&&d.blocked?`Can't go there: ${d.blocked}.`:"")};const $=document.createElement("button");$.className="chipbtn",$.textContent="×",$.title=`Delete ${b}`,$.onclick=()=>{delete ye[b],Ye.set("myPoses",JSON.stringify(ye)),ue()},W("myPoses").append(N,$)}};W("poseSave").onclick=()=>{const b=W("poseName"),D=b.value.trim().replace(/[<>&"]/g,"")||`pose ${Object.keys(ye).length+1}`;ye[D]=(c.state.enabled?c.state.cmd:c.state.q).slice(),Ye.set("myPoses",JSON.stringify(ye)),b.value="",ue(),q(`Saved "${D}".`)},ue();const Ne=()=>G&&performance.now()-G.at<2e3?G.cmd.some((b,D)=>Math.abs(b-G.q[D])>.02)?G.cmd:G.q:null,He=b=>B.send({t:"fwd",k:"angles",q:b}),Ge=(()=>{try{return JSON.parse(Ye.get("myPairs","{}"))}catch{return{}}})(),xt=()=>{W("myPairs").innerHTML="";for(const[b,D]of Object.entries(Ge)){const N=document.createElement("button");N.className="chipbtn",N.textContent=`⇄ ${b}`,N.title="Send both arms to this pair",N.onclick=async()=>{if(I.running||c.state.estop||Ee())return;if(y())return q(P);w(),He(D.other);const oe=await d.goJoints(D.mine.map((Te,Ze)=>Ze===a-1?d.target[Ze]:Te));q(!oe&&d.blocked?`Can't go there: ${d.blocked}.`:"")};const $=document.createElement("button");$.className="chipbtn",$.textContent="×",$.title=`Delete ${b}`,$.onclick=()=>{delete Ge[b],Ye.set("myPairs",JSON.stringify(Ge)),xt()},W("myPairs").append(N,$)}};W("pairSave").onclick=()=>{const b=Ne();if(!b)return q("The other arm is not reporting. Open the left arm page first.");const D=W("poseName"),N=D.value.trim().replace(/[<>&"]/g,"")||`pair ${Object.keys(Ge).length+1}`;Ge[N]={mine:(c.state.enabled?c.state.cmd:c.state.q).slice(),other:b.slice()},Ye.set("myPairs",JSON.stringify(Ge)),D.value="",xt(),q(`Saved the pair "${N}".`)},W("poseMirror").onclick=()=>{if(!c.state.estop){if(y()&&!At&&q("This arm is not enabled, so the other arm will copy where it stands now."),!Ne())return q("The other arm is not reporting. Open the left arm page first.");He((c.state.enabled?c.state.cmd:c.state.q).slice()),q("Sent the other arm to the mirror of this pose.")}},xt();let Pe=null;const Et=async b=>{if(c.state.enabled&&c instanceof $e)return q("Disable the motors before replaying.");try{const D=`${yi.replace(/^ws/,"http").replace(/\/ws\/?$/,"")}/api/flights/${encodeURIComponent(b)}`;let N=await(await fetch(D)).arrayBuffer();const $=new Uint8Array(N,0,2);$[0]===31&&$[1]===139&&(N=await new Response(new Blob([N]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());const oe=JSON.parse(new TextDecoder().decode(N)).samples,Te=oe[oe.length-1].t-30,Ze=oe.filter(ut=>ut.t>=Te);Pe={s:Ze,t:Ze[0].t,i:0},R("arm"),q("Replaying the last 30 s (solid = where it was, ghost = where it was told). Esc stops.")}catch(D){q(`Replay failed: ${D.message}`)}};window.addEventListener("keydown",b=>{b.key==="Escape"&&Pe&&(Pe=null,q(""))});for(const[b,D]of[["gripSqueeze","squeeze"],["gripStiff","stiffness"]])W(b).onchange=N=>{c instanceof $e&&c.request({type:"grip_profile",[D]:Number(N.target.value)})};W("gainSel").onchange=b=>{c instanceof $e&&c.request({type:"gain",value:b.target.value})};const F=async b=>{if(I.running||c.state.estop||Ee())return;if(y())return q(P);w(),We.forEach(($,oe)=>$.classList.toggle("on",oe===b)),W("poseHint").textContent=n.pose_notes?.[b]??"";const D=Z(b,d.target);!await d.goJoints(D.q)&&d.blocked?q(`Can't go there: ${d.blocked}.`):q(D.note)};for(const b of Fe){const D=document.createElement("button");D.className="chipbtn",D.textContent=b.replace(/_/g," "),D.title=n.pose_notes?.[b]??b,D.onclick=()=>void F(b),be.appendChild(D),We.set(b,D)}const Wt=W("tourCycle"),et=W("tourHold");Wt.onchange=()=>et.disabled=Wt.checked;let Je=!1;W("poseStop").onclick=()=>{Je=!0,I.stop(),d.stopGripperWave(),d.cancel()},W("poseTour").onclick=()=>{if(!(I.running||c.state.estop||Ee())){if(y())return q(P);w(),(async()=>{const b=W("poseTour");b.disabled=!0,Po=!0,Je=!1;const D=[];let N=d.target.slice();for(const[oe,Te]of Fe.entries())W("poseHint").textContent=`planning ${oe+1}/${Fe.length}`,await new Promise(Ze=>setTimeout(Ze,0)),N=Z(Te,N).q,D.push({op:"joints",q:N},{op:"wait",s:.2});if(W("poseHint").textContent="",b.disabled=!1,Po=!1,Je||I.running||c.state.estop||Ee())return;D.push({op:"joints",q:n.poses.ready});const $=Wt.checked;if(!$){const oe=Number(et.value);for(const Te of D)Te.op==="joints"&&(Te.q=[...Te.q.slice(0,-1),d.angleOf(oe)]);D.unshift({op:"gripper",v:oe})}w(),$&&d.startGripperWave(),await I.runSteps(D,1).finally(()=>{$&&(d.stopGripperWave(),Je||d.setGripper(0))})})()}};const Le=W("walls"),yt={front:"toward the zone (+y)",back:"behind the arm (−y)",left:"its left (−x)",right:"its right (+x)"},Ie=b=>W("wallNote").textContent=b,L=()=>{const b=n.workspace.walls??{};Le.innerHTML=xh.map(N=>{const $=b[N]??{on:!1,d:.6};return`<div class="wallrow ${$.on?"on":""}">
        <label><input type="checkbox" data-wall="${N}" data-f="on" ${$.on?"checked":""} /> ${N} <span class="sub">${yt[N]}</span></label>
        <span><input class="field mono" type="number" min="3" max="200" step="1" data-wall="${N}" data-f="d" value="${Math.round($.d*100)}" aria-label="${N} wall distance in centimetres" /> <span class="unit">cm</span></span>
        <button class="chipbtn" data-wall="${N}" data-f="place" title="Put this wall 2 cm outside the arm's collision shapes in its current pose">at arm</button>
      </div>`}).join("");const D=xh.filter(N=>b[N]?.on).length;W("wallHint").textContent=D?`${D} on`:"all off"},S=b=>{n.workspace.walls=b,u.rebuildWalls(),l.setWalls(b),L()},V=(b,D)=>{const N=n.workspace.walls?.[b]??{on:!1,d:.6},$={on:D.on??N.on,d:Math.max(.03,Math.min(2,D.d??N.d))},oe=n.workspace.walls;if(n.workspace.walls={...oe,[b]:$},u.rebuildWalls(),$.on?u.check(c.state.q,n.rail.position_m):null)return n.workspace.walls=oe,u.rebuildWalls(),L(),Ie(`The arm is touching the ${b} wall right now. Move the arm away from it first, or place the wall further out.`);Ie(""),l.setWalls(n.workspace.walls),L(),c instanceof $e&&c.connected?c.request({type:"set_hw",walls:{[b]:$}}):Ye.set("walls",JSON.stringify(n.workspace.walls))};Le.addEventListener("change",b=>{const D=b.target,N=D.dataset.wall;N&&(D.dataset.f==="on"?V(N,{on:D.checked}):D.dataset.f==="d"&&Number.isFinite(+D.value)&&V(N,{d:+D.value/100}))}),Le.addEventListener("click",b=>{const D=b.target;if(D.dataset.f!=="place")return;const N=D.dataset.wall,$=u.extent(c.state.q,n.rail.position_m),oe=N==="back"?-$.minY:N==="front"?$.maxY:N==="left"?-$.minX:$.maxX;V(N,{on:!0,d:Math.max(.03,oe+.02)})});try{const b=JSON.parse(Ye.get("walls","null"));b&&(n.workspace.walls={...n.workspace.walls,...b})}catch{}Ye.get("table","")&&(n.workspace.table_enabled=Ye.get("table")==="true"),u.rebuildWalls(),l.tableGroup.visible=n.workspace.table_enabled!==!1,l.setWalls(n.workspace.walls),L();const ee=()=>{for(const b of Fe){const D=We.get(b);if(!D)continue;const N=n.dynamics?.balance===!1?f.check(n.poses[b]):null;D.classList.toggle("heavy",!!N),D.title=N??n.pose_notes?.[b]??b}},ne=()=>{const b=n.dynamics;b&&(W("gripFirst").checked=b.balance!==!1,ee())},Q=b=>{n.dynamics&&(b.payload_kg!=null&&(n.dynamics.payload_kg=b.payload_kg),b.enforce!=null&&(n.dynamics.enforce=b.enforce),b.balance!=null&&(n.dynamics.balance=b.balance),ne())},Ae=b=>{Q({payload_kg:b.payload_kg??null,enforce:b.enforce??null,balance:b.balance??null}),c instanceof $e&&c.connected?c.request({type:"set_hw",dynamics:b}):Ye.set("dynamics",JSON.stringify({payload_kg:n.dynamics?.payload_kg,enforce:n.dynamics?.enforce,balance:n.dynamics?.balance}))};W("gripFirst").onchange=b=>Ae({balance:b.target.checked});try{const b=JSON.parse(Ye.get("dynamics","null"));b&&Q(b)}catch{}ne();const fe=Zv({send:b=>c instanceof $e&&c.connected?(c.request(b),!0):!1,fileUrl:b=>`${yi.replace(/^ws/,"http").replace(/\/ws\/?$/,"")}/api/flights/${encodeURIComponent(b)}`,replay:b=>void Et(b)}),ve=()=>+W("guideEffort").value;W("bGuide").onclick=()=>{if(c instanceof $e&&c.connected){if(c.state.guide!=null)return c.request({type:"guide",value:!1});confirm(`Hand guide: push a joint and it moves; let go and it stays.

First take your hands off so the motors alone are holding the arm. The first time, support it from underneath without lifting, keep a hand near Space, and let go gently to check it stays. If it creeps, press Space.`)&&(c.streaming&&c.release(),c.request({type:"guide",value:!0,effort:ve()}))}},W("guideEffort").oninput=()=>{W("guideEffortVal").textContent=`${ve().toFixed(1)}×`,c instanceof $e&&c.connected&&c.state.guide!=null&&c.request({type:"guide",value:!0,effort:ve()})};const it=Qv({send:b=>c instanceof $e&&c.connected?(c.request(b),!0):!1}),ae=Yv({send:b=>c instanceof $e&&c.connected?(c.request(b),!0):!1}),Me=Xv({send:b=>c instanceof $e&&c.connected?(c.request(b),!0):!1,onMasses:b=>{n.dynamics&&(n.dynamics.masses=b,ee())}}),ie=new dx(n,d),Ee=()=>ie.running,ge=b=>`${(b*180/Math.PI).toFixed(1)}°`,qe=W("calJoint");qe.innerHTML=n.joints.map((b,D)=>`<option value="${D}">${b.name} · ${b.role}</option>`).join(""),qe.value=String(a-1);const ze=()=>ie.running||ie.phase==="done"?ie.joint:+qe.value,gt=()=>ze()===a-1,k=()=>ie.running||ie.phase==="done"?ie.window:[n.joints[ze()].limit_deg[0]*Math.PI/180,n.joints[ze()].limit_deg[1]*Math.PI/180],pe=()=>k()[0],J=()=>k()[1],te=b=>`${Math.max(0,Math.min(1,(b-pe())/(J()-pe())))*100}%`,_e=3*Math.PI/180,de=()=>{const b=ie.running,D=ie.phase==="done",N=gt(),$=n.joints[ze()];qe.disabled=b||D,W("calTorque").disabled=b||D,W("calStart").disabled=b||D;for(const De of["calOpen","calClosed","calFinish","calCancel"])W(De).disabled=!b;W("calOpen").innerHTML=N?"Mark open <kbd>O</kbd>":"Mark min <kbd>[</kbd>",W("calClosed").innerHTML=N?"Mark closed <kbd>C</kbd>":"Mark max <kbd>]</kbd>",W("calMsg").textContent=ie.message,W("calResult").hidden=!D;const oe=(De,ft)=>{const wi=W(De);wi.hidden=!ft.length,ft.length&&(wi.style.left=te(ft[ft.length-1].pos))},Te=n.gripper.cal,[Ze,ut]=N&&ie.reversed?[ie.closes,ie.opens]:[ie.opens,ie.closes];if(oe("calMOpen",Ze.length?Ze:N&&Te?[{pos:Te.open_rad}]:[]),oe("calMClosed",ut.length?ut:N&&Te?[{pos:Te.closed_rad}]:[]),document.querySelector(".calbar .mopen").dataset.l=N?"open":"min",document.querySelector(".calbar .mclosed").dataset.l=N?"closed":"max",W("calHint").textContent=b?`${$.name} · ${ie.phase==="closing"?"toward max…":"toward min…"}`:N?Te?`gripper: open ${ge(Te.open_rad)} · closed ${ge(Te.closed_rad)}`:"gripper: not calibrated":`${$.name}: soft limits ${$.limit_deg[0]}° to ${$.limit_deg[1]}°`,W("calReset").hidden=!N||!Te||b||D,D&&ie.result){const De=ie.result,ft=(uu,fu)=>`<div class="stat"><div class="v">${uu}</div><div class="k">${fu}</div></div>`,wi=N?"Open":"Min",Lo=N?"Closed":"Max";W("calStats").innerHTML=ft(ge(De.open),`${wi} (${De.openSrc})`)+ft(ge(De.closed),`${Lo} (${De.closedSrc})`)+ft(ge(De.travel),"Travel")+ft(`±${ge(De.spread/2)}`,`Repeat (${De.passes} passes)`)+ft(`${De.torqueNm.toFixed(2)} Nm`,"Torque cap used");const pr=De.openSrc==="limit"||De.closedSrc==="limit"?" It stopped at your soft limit, so the real stop may be further: widen the limit in Setup and run it again.":"",Us=De.openSrc==="blocked"||De.closedSrc==="blocked"?" One end is where a link would have hit the table or a boundary wall, not a mechanical stop. Apply leaves that limit as it is.":"",hu=N?"":` Apply sets the soft limits to ${ge(De.open+_e)} … ${ge(De.closed-_e)} (3° inside the stops).`,du="";W("calResultNote").textContent=(hu+pr+Us+du).trim(),W("calApply").disabled=!1}};ie.onChange=de;const Ve=()=>{const b=W("calTorque"),D=+qe.value;b.max=String(Math.round(yl(n,D)*100)),b.value=String(Math.round(xl(n,D)*100))};Ve(),qe.onchange=()=>{Ve(),de()},de();const wt=b=>{if(b){n.gripper.cal=b;const D=(Math.min(b.open_rad,b.closed_rad)-.05)*(180/Math.PI),N=(Math.max(b.open_rad,b.closed_rad)+.05)*(180/Math.PI);K([{name:n.joints[a-1].name,limit_deg:[+D.toFixed(1),+N.toFixed(1)]}])}else delete n.gripper.cal;d.refreshLimits(),l.rig.refreshGripper(),l.ghost.refreshGripper(),c instanceof $e&&c.connected?c.request({type:"set_hw",gripper_cal:b}):Ye.set("gripCal",JSON.stringify(b)),de()},It=b=>{ie.message=b,de(),q(b)};W("calStart").onclick=()=>{if(I.running)return It("Stop the running cycle first.");const b=c instanceof $e&&c.connected;if(b&&!c.state.armed)return It("Press Arm first (in the top bar). Calibrate then enables the motors itself.");const D=+qe.value,N=Math.max(1,Math.min(yl(n,D)*100,+W("calTorque").value||xl(n,D)*100));w(),ie.start(c.state,{joint:D,torqueFrac:N/100,relax:b,needsEnable:b&&!c.state.enabled}),b&&!c.state.enabled&&c.setEnabled(!0)},W("calOpen").onclick=()=>ie.markOpen(c.state),W("calClosed").onclick=()=>ie.markClosed(c.state),W("calFinish").onclick=()=>ie.finish(),W("calCancel").onclick=()=>ie.cancel(),W("calApply").onclick=()=>{const b=ie.result;if(b){if(b.joint===a-1)wt({open_rad:b.open,closed_rad:b.closed}),ie.message=`Applied: 0% = ${ge(b.open)}, 100% = ${ge(b.closed)}.`,w(),d.setGripper(0);else{const D=n.joints[b.joint].name,N=n.joints[b.joint].limit_deg,$=[b.openSrc==="blocked"?N[0]:+((b.open+_e)*180/Math.PI).toFixed(1),b.closedSrc==="blocked"?N[1]:+((b.closed-_e)*180/Math.PI).toFixed(1)];if(c instanceof $e&&c.connected)c.request({type:"set_hw",joints:{[D]:{limit_deg:$}}});else{K([{name:D,limit_deg:$}]);try{const oe=JSON.parse(Ye.get("hwOverrides","")||"{}");oe[D]={...oe[D]??{},limit_deg:$},Ye.set("hwOverrides",JSON.stringify(oe))}catch{}}ie.message=`Applied: ${D} soft limits ${$[0]}° to ${$[1]}°.`}ie.phase="idle",ie.result=null,de()}},W("calDiscard").onclick=()=>{ie.phase="idle",ie.result=null,ie.message="Discarded. Nothing was changed.",ie.isGripper&&(w(),d.setGripper(0)),de()},W("calReset").onclick=()=>{wt(null),ie.message="Back to the default open/closed angles.",de()},window.addEventListener("keydown",b=>{if(!ie.running||Ta(b.target))return;const D=b.key.toLowerCase();if(D==="["||ie.isGripper&&D==="o")ie.markOpen(c.state);else if(D==="]"||ie.isGripper&&D==="c")ie.markClosed(c.state);else if(b.key==="Enter")ie.finish();else if(b.key==="Escape")ie.cancel();else return;b.preventDefault()});const ot=()=>{!(c instanceof $e)||!c.streaming||(I.stop(),d.stopGripperWave(),ie.running&&ie.cancel(),d.cancel(),c.release(),q("You switched away: any motion was stopped and the arm is holding where it is."))},rn=window.confirm.bind(window);window.confirm=b=>(c instanceof $e&&c.streaming&&(I.stop(),d.cancel(),c.release()),rn(b));let fn=performance.now();window.setInterval(()=>{const b=performance.now(),D=b-fn;fn=b,D>450&&c instanceof $e&&c.request({type:"stall",ms:Math.round(D),hidden:document.hidden,focused:document.hasFocus()})},100),window.addEventListener("error",b=>{c instanceof $e&&c.request({type:"stall",error:String(b.message).slice(0,200)})}),window.addEventListener("blur",ot),document.addEventListener("visibilitychange",()=>{document.hidden&&ot()});let Is=0;const zi=()=>{Is=performance.now(),I.stop(),c instanceof $e&&!c.connected&&q("NOT CONNECTED: the E-stop could not be sent. Cut the motor power."),c.estop(),B?.send({t:"estop",arm:St})};W("estop").onclick=()=>{c.state.estop?performance.now()-Is>1e3&&c.clearEstop():zi()},document.querySelectorAll("#viewSeg button").forEach(b=>{b.onclick=()=>{l.setView(b.dataset.view),Ye.set("view",b.dataset.view),document.querySelectorAll("#viewSeg button").forEach(D=>D.classList.toggle("on",D===b))}});const vn=Ye.get("view","");vn&&document.querySelector(`#viewSeg [data-view="${vn}"]`)&&document.querySelector(`#viewSeg [data-view="${vn}"]`).click(),W("tGizmo").onchange=b=>l.setGizmos(b.target.checked),W("tGhost").onchange=b=>l.setGhost(b.target.checked),W("tReach").onchange=b=>l.setEnvelope(b.target.checked);const Qn=W("conn"),Hi=W("connText");let Ln="disconnected";const vi=b=>{c=b,d.setBackend(b),Ns()},ei=St==="left"?"ws://localhost:8765/left/ws":"ws://localhost:8765/ws",xi=St==="left"?localStorage.getItem("bridgeUrl")??ei:ei,Ds=b=>{let D=b.trim();if(!D)return ei;/^wss?:\/\//i.test(D)||(D=`ws://${D.replace(/^https?:\/\//i,"")}`);try{const N=new URL(D);return N.port||(N.port=N.protocol==="wss:"?"":"8765"),(N.pathname==="/"||N.pathname==="")&&(N.pathname="/ws"),St==="left"&&N.pathname==="/ws"&&(N.pathname="/left/ws"),N.toString()}catch{return ei}};let yi=ei;const Mo=()=>{const b=new URL(location.href);b.searchParams.has("bridge")&&(b.searchParams.delete("bridge"),history.replaceState(null,"",b))},ti=b=>{const D=b==="bridge"?Ds(new URLSearchParams(location.search).get("bridge")??Ye.get("bridgeUrl",xi)):null;if(!(c instanceof $e&&c.connected&&(c.url===D||c.state.enabled&&!confirm(`The motors are ENABLED. Leaving this connection while the page is steering makes the bridge cut motor power, and the arm will drop.

Support the arm. Leave anyway?`))))if(I.stop(),ie.running&&ie.cancel(),Ye.set("connMode",b),document.querySelectorAll("#modeSeg button").forEach(N=>N.classList.toggle("on",N.dataset.mode===b)),b==="sim")m?.dispose(),m=null,vi(h);else{const N=Ds(new URLSearchParams(location.search).get("bridge")??Ye.get("bridgeUrl",xi));yi=N,Ye.set("bridgeUrl",N);const $=document.getElementById("hwUrl");$&&document.activeElement!==$&&($.value=N),m?.dispose(),m=new $e(n,N,oe=>{Ln=oe,Ns()}),m.setRenderHandler(oe=>{try{const Te=c.state;return l.lastQ=Te.q,l.setQ(Te.q,Te.cmd,n.rail.position_m),l.capture({view:oe.view??"iso",width:oe.width,height:oe.height,pos:oe.pos??void 0,target:oe.target??void 0})}catch{return null}}),m.onEvent(oe=>fr(`${oe.type} message`,()=>{if(oe.type==="log"&&q(String(oe.message??"")),oe.type==="gfit")return Me.onMessage(oe);if(oe.type==="hw"&&ae.onMessage(oe),oe.type==="health")return fe.onHealth(oe);if(oe.type==="flights")return fe.onFlights(oe);if(oe.type==="orient")return it.onMessage(oe);g?.onBridgeMessage(oe)})),vi(m)}};document.querySelectorAll("#modeSeg button").forEach(b=>b.onclick=()=>ti(b.dataset.mode));const Ns=()=>{const b=c.state,D=c.kind==="bridge";W("bArm").hidden=!D,W("bRelease").hidden=!D,W("bRelease").style.visibility=c instanceof $e&&c.streaming?"visible":"hidden",W("bArm").textContent=b.armed?"Disarm":"Arm",W("bArm").classList.toggle("on",b.armed),W("bEnable").textContent=b.enabled?"Disable":"Enable",W("bEnable").classList.toggle("on",b.enabled),Qn.className="chip",Qn.hidden=!D,D?Ln==="connected"?(Qn.classList.add(b.estop?"bad":"ok"),Hi.textContent=c.label.replace("BRIDGE","Bridge").replace("·","·")):(Qn.classList.add(Ln==="connecting"?"wait":"bad"),Hi.textContent=`Bridge ${Ln}${Ln==="connecting"||Ln==="disconnected"||Ln==="error"?" · "+yi:""}`):Hi.textContent="";const N=W("estop");N.textContent=b.estop?"Reset E-Stop":"E-Stop",N.classList.toggle("latched",b.estop);const $=W("banner"),oe=n.joints.some(Te=>!Te.verified);D&&oe?($.hidden=!1,$.className="banner danger",$.textContent="Hardware mode: joint axes, limits, signs, CAN IDs and gains in config/joints.json are unverified placeholders. Confirm each joint with one motor at a time before arming."):oe?($.hidden=!1,$.className="banner",$.textContent="Joint axes come from the CAD file; limits, signs and CAN IDs are placeholders (orange labels). Confirm them before connecting hardware."):$.hidden=!0};g=gx({arm:St==="left"?"left":"right",cfg:n,getBackend:()=>c,applyJoints:K,selectMode:b=>{Mo(),ti(b)},store:Ye,applyWalls:b=>S(b),applyDynamics:b=>Q(b),applyTable:b=>{n.workspace.table_enabled=b,u.rebuildWalls(),l.tableGroup.visible=b},applyGripperCal:b=>{b?n.gripper.cal=b:delete n.gripper.cal,d.refreshLimits(),l.rig.refreshGripper(),l.ghost.refreshGripper(),de()}}),zv(W("bringupRoot"),{joints:n.joints,store:Ye,onCopy:St==="left"?()=>c instanceof $e&&c.connected&&c.request({type:"copy_peer"}):void 0});const E=Xh.get("mode")??(Xh.get("bridge")?"bridge":Ye.get("connMode","sim"));ti(E==="bridge"?"bridge":"sim"),he(Ye.get("driveMode","jog")==="kb"&&!At?"kb":"jog");const U=new Nv(l,d,o,n);U.onEstop=zi,U.onExit=()=>{l.renderer.xr.enabled=!1,W("xrBtn").textContent="Enter XR"},U.supported().then(b=>{b&&(W("xrBtn").hidden=!1)}),W("xrBtn").onclick=async()=>{try{U.active?U.exit():(w(),await U.enter(),W("xrBtn").textContent="Exit XR",he("xr"))}catch(b){q(`XR: ${b.message}`)}};const B=new Wv;let G=null;const O=()=>{const b=G&&performance.now()-G.at<2e3?G:null;if(l.setPeer(b?b.q:null,i),!b){u.peer=[];return}let D=u.exportBoxes(b.q,n.rail.position_m);b.cmd.some((N,$)=>Math.abs(N-b.q[$])>.02)&&(D=D.concat(u.exportBoxes(b.cmd,n.rail.position_m))),u.peer=Gv(D,i),u.peerName=`${Bh} arm`},le=()=>{const b=c.state,D=o.toolPose(b.q,n.rail.position_m).pos;return{link:c instanceof $e&&c.connected,driver:c instanceof $e?c.label.replace("BRIDGE · ",""):"sim",armed:b.armed,enabled:b.enabled,estop:b.estop,fault:b.fault??null,tool:[D.x,D.y,D.z],grip:Math.max(0,Math.min(1,d.fracOf(b.q[a-1]))),clr:Vl(b.q),note:Gl()}},ce={v:null,at:0},Se=()=>{const b=(Te,Ze,ut)=>{const De=W(Te);De.className="chip";let ft=`${Ze}: ${ut?"":"no page"}`;ut&&(ut.link?ut.estop?(ft=`${Ze}: E-STOP`,De.classList.add("bad")):ut.fault?(ft=`${Ze}: fault`,De.classList.add("bad")):ut.armed&&ut.enabled?(ft=`${Ze}: live`,De.classList.add("ok","live")):(ft=`${Ze}: ${ut.armed?"armed":"off"}${ut.driver?` · ${ut.driver}`:""}`,De.classList.add(ut.armed?"wait":"ok")):ft=`${Ze}: simulator`,De.title=`${Ze} arm · ${ut.link?"bridge "+ut.driver:"simulator"}${ut.fault?" · "+ut.fault:""}`),De.querySelector("span").textContent=ft},D=le(),N=ce.v&&performance.now()-ce.at<4e3?ce.v:null,$=St==="left"?D:N,oe=St==="right"?D:N;b("stripLeft","Left",$),b("stripRight","Right",oe),W("bDisarmBoth").hidden=!($&&$.armed||oe&&oe.armed)};W("bDisarmBoth").onclick=()=>{c.setArmed(!1),B.send({t:"fwd",k:"set",what:"armed",v:!1})};const xe=St==="left"?new Kd(d,o,n):null;let Be=0;B.on(b=>{if(b.t==="scale"&&xe)xe.scale=b.v;else if(b.t==="keys"&&At)ht={codes:new Set(b.codes),fast:b.fast,at:performance.now()},Xt.speed=b.speed;else if(b.t==="status"&&b.arm!==St)ce.v=b.s,ce.at=performance.now();else if(b.t==="pose"&&b.arm!==St)G={q:b.q,cmd:b.cmd,at:performance.now()},O();else if(b.t==="estop"&&b.arm!==St)I.stop(),c.state.estop||c.estop();else if(b.t==="hand"&&xe){if(!b.sample||y()||c.state.estop){xe.release();return}w(),Be=performance.now();const D=b.sample,N=Vv(new C(...D.p),new Nt(...D.q),i);xe.drive(N.p,N.q,D.squeeze,D.trig,1/60),B.send({t:"haptic",v:xe.buzz})}else b.t==="ctl"?ct(b.mode,b.sym,!1):b.t==="haptic"&&!At?U.setLeftBuzz(b.v):b.t==="hello"&&!At?B.send({t:"ctl",mode:we,sym:Qe}):b.t==="fwd"&&At&&at(b)}),U.onHand=b=>B.send({t:"hand",sample:b?{p:b.p.toArray(),q:b.q.toArray().slice(0,4),squeeze:b.squeeze,trig:b.trig,stick:b.stick}:null});let Ue=null;if(!At&&St==="right"){Ue=document.createElement("iframe"),Ue.id="leftFrame",Ue.title="Left arm";const b=new URL(location.href);b.hash="",b.searchParams.set("arm","left"),b.searchParams.set("embed","1"),Ue.src=b.toString(),document.body.appendChild(Ue)}let we="right",Qe=!1;const ct=(b,D,N)=>{we=b,Qe=D,document.querySelectorAll("#armSeg button").forEach($=>$.classList.toggle("on",$.dataset.ctl===b)),W("symChk").checked=D,W("symWrap").hidden=b!=="both",_=b==="both",document.querySelector('#tabs [data-tab="cal"]').hidden=_,_&&p==="cal"&&R("arm"),Ue?.classList.toggle("front",b==="left"),b==="left"?Ue?.contentWindow?.focus():At||window.focus(),At||(Ye.set("ctlMode",b),Ye.set("ctlSym",D?"1":"0")),N&&B.send({t:"ctl",mode:b,sym:D})},_t=()=>!At&&we==="both",Ft=b=>{_t()&&B.send(b)},rt=b=>{_t()&&Qe&&B.send(b)};document.querySelectorAll("#armSeg button").forEach(b=>{b.onclick=()=>ct(b.dataset.ctl,Qe,!0)}),W("symChk").onchange=b=>ct(we,b.target.checked,!0),W("armSeg").hidden=!1;const Re=new Set(["bPark","bHomeZero","poseStop","poseTour"]),xn=b=>{const D=b?.closest("button");if(!D)return null;if(D.id&&Re.has(D.id))return D.id;const N=D.closest("#poses");return N?`poses:${[...N.querySelectorAll("button")].indexOf(D)}`:null};document.addEventListener("click",b=>{const D=xn(b.target);D&&Ft({t:"fwd",k:"click",id:D})},!0);const at=b=>{if(b.k==="click"){const[D,N]=b.id.split(":");(D==="poses"?W("poses").querySelectorAll("button")[Number(N)]:document.getElementById(b.id))?.click()}else if(b.k==="set")c instanceof $e&&(b.what==="armed"?c.setArmed(b.v):c.setEnabled(b.v));else if(b.k==="angles")I.running||Ee()||y()||c.state.estop||(w(),d.goJoints(b.q.map((D,N)=>N===a-1?d.target[N]:D)));else if(b.k==="grip")I.running||Ee()||y()||c.state.estop||(w(),d.setGripper(b.v));else if(!(I.running||Ee()||y()||c.state.estop)){w();const D=d.target.slice();b.k==="joint"&&(D[b.i]=b.v),d.set(D)}};if(At)B.send({t:"hello"});else{const b=Ye.get("ctlMode","right");ct(b==="left"||b==="both"?b:"right",Ye.get("ctlSym","0")==="1",!0),window.setTimeout(()=>B.send({t:"ctl",mode:we,sym:Qe}),1500)}At&&W("xrBtn").remove();const jt=(b,D)=>{const N=Math.max(.5,Math.min(2,b/100));U.scale=N,W("xrScaleVal").textContent=`${N.toFixed(1)}×`,W("xrScale").value=String(Math.round(N*100)),Ye.set("handScale",String(Math.round(N*100))),D&&!At&&B.send({t:"scale",v:N})};W("xrScale").oninput=b=>jt(+b.target.value,!0),jt(+Ye.get("handScale","100")||100,!1),At||window.setTimeout(()=>jt(+W("xrScale").value,!0),1500),W("xrScaleRow").hidden=At;const Xt=new Ov(d,o,n,St==="left"?Jr:wa,St==="left"),Tt=new Set;let yn=!1,ht=null,tn=0;const Mi=new Set([...Object.values(Jr),...Object.values(wa)]),nn=new Set(Object.values(Jr)),pn=()=>nr[W("opSpeed").value]??nr.normal,Mn={L:Fh(W("opKeysL"),Jr),R:Fh(W("opKeysR"),wa)},ni=()=>{At||B.send({t:"keys",codes:[...Tt].filter(b=>nn.has(b)),fast:yn,speed:pn()})},wo=()=>{Tt.clear(),yn=!1,ni()};x=wo,W("opSpeed").value=Ye.get("opSpeed","normal"),W("opSpeed").onchange=b=>{Ye.set("opSpeed",b.target.value),Xt.speed=pn(),b.target.blur(),ni()},Xt.speed=pn(),At||(window.addEventListener("keydown",b=>{!(M&&p==="arm")||Ta(b.target)||b.metaKey||b.ctrlKey||b.altKey||!Mi.has(b.code)||(b.preventDefault(),yn=b.shiftKey,Tt.has(b.code)||(Tt.add(b.code),ni()))}),window.addEventListener("keyup",b=>{yn=b.shiftKey,Tt.delete(b.code)&&ni()}),window.addEventListener("blur",wo),document.addEventListener("visibilitychange",()=>document.hidden&&wo()));const su=()=>At?ht&&performance.now()-ht.at<400?ht.codes:null:M&&p==="arm"?Tt:null,ru=b=>{const D=su(),N=c.state;return!(D&&!I.running&&!Ee()&&!y()&&!N.estop&&!N.fault&&!N.held)||!D||!Object.values(Xt.keys).some(oe=>D.has(oe))?(Xt.release(),!1):(w(),Xt.update(D,b,At?!!ht?.fast:yn)!=="idle")},Gl=()=>Xt.result==="blocked"?d.blocked??"blocked":Xt.result==="reach"?"out of reach, or a joint is at its limit":"",Vl=b=>{const D=d.clearance?d.clearance(b):null;return D!==null&&Number.isFinite(D)?D:null},Wl=b=>b?b.estop?{text:"E-STOP",tone:"bad"}:b.fault?{text:"fault",tone:"bad"}:b.note?{text:`held back: ${b.note}`,tone:"warn"}:b.armed&&b.enabled?{text:"live",tone:"ok"}:{text:b.armed?"armed: press Enable":b.link?"not armed":"simulator",tone:b.link?"warn":"ok"}:{text:"no page",tone:"warn"},ou=()=>{const b={...le(),note:Gl()},D=ce.v&&performance.now()-ce.at<4e3?ce.v:null;for(const[N,$]of[["L",St==="left"?b:D],["R",St==="right"?b:D]]){const oe=Wl($),Te=W(`opSt${N}`);Te.textContent=oe.text,Te.dataset.tone=oe.tone,W(`opArm${N}`).textContent=$?.armed?"Disarm":"Arm",W(`opEn${N}`).textContent=$?.enabled?"Disable":"Enable",W(`opArm${N}`).classList.toggle("on",!!$?.armed),W(`opEn${N}`).classList.toggle("on",!!$?.enabled);const Ze=W(`opRo${N}`);if($?.tool){const De=$.clr??null;Ze.innerHTML=`<span>${$.tool.map(ft=>ft.toFixed(3)).join(" ")} m</span><span>grip ${Math.round(($.grip??0)*100)}%</span><span class="${De!==null&&De<=0?"hit":De!==null&&De<.05?"near":""}">${De===null?"":De<=0?"touching":`${Math.min(999,Math.round(De*1e3))} mm clear`}</span>`}else Ze.textContent="—";const ut=N==="L"?Mn.L:Mn.R;for(const[De,ft]of ut)ft.classList.toggle("down",Tt.has(De)),ft.classList.toggle("held-back",Tt.has(De)&&!!$?.note)}};W("opArmR").onclick=()=>c.setArmed(!c.state.armed),W("opEnR").onclick=()=>c.setEnabled(!c.state.enabled),W("opArmL").onclick=()=>B.send({t:"fwd",k:"set",what:"armed",v:!(ce.v?.armed??!1)}),W("opEnL").onclick=()=>B.send({t:"fwd",k:"set",what:"enabled",v:!(ce.v?.enabled??!1)});const au=new ob;let So=0,Eo=!1,ur=new C;const fr=(b,D)=>{const N=performance.now(),$=D(),oe=performance.now()-N;return oe>200&&c instanceof $e&&c.request({type:"stall",error:`slow part: ${b} took ${Math.round(oe)} ms on the ${document.body.dataset.tab} page`}),$},To=new mu;let Ao=null,Ro=0,Co=0,$l=performance.now(),Po=!1;const ql=()=>{const b=Math.min(.05,au.getDelta());$l=performance.now(),U.update(b),I.running;const D=c instanceof $e&&!c.state.enabled;D&&d.cancel(),c instanceof $e&&(D||!c.streaming&&!I.running)&&(d.target=c.state.cmd.slice(),d.lastSafe=d.target.slice()),c.state.enabled&&!Eo&&(d.cancel(),d.target=c.state.q.slice(),d.lastSafe=d.target.slice()),!c.state.enabled&&Eo&&(I.running&&I.stop(),d.stopGripperWave(),d.cancel(),c instanceof $e&&c.release()),Eo=c.state.enabled,ie.tick(b,c.state);const N=ru(b);if(fr("motion update",()=>d.update(b)),c.tick(b),c instanceof $e&&c.streaming){const Te=d.busy||d.gripperWaving||I.running||ie.running||U.active||Po||N;To.update(b,d.target,c.state.cmd,Te)&&(c.release(),To.reset())}else To.reset();const $=c.state;if(l.lastQ=$.q,Pe&&!($.enabled&&c instanceof $e)){for(Pe.t+=b;Pe.i<Pe.s.length-1&&Pe.s[Pe.i+1].t<=Pe.t;)Pe.i++;l.setQ(Pe.s[Pe.i].q,Pe.s[Pe.i].cmd,n.rail.position_m),Pe.i>=Pe.s.length-1&&(Pe=null,q("Replay finished."))}else Pe=null,l.setQ($.q,$.cmd,n.rail.position_m);Ro+=b,Ro>.05&&(Ro=0,B.send({t:"pose",arm:St,q:$.q.slice(),cmd:$.cmd.slice()}),Co+=.05,Co>=.2&&(Co=0,B.send({t:"status",arm:St,s:le()})),G&&performance.now()-G.at>2e3&&O()),!At&&Tt.size&&(tn+=b,tn>.1&&(tn=0,ni())),xe?.engaged&&performance.now()-Be>300&&xe.release(),$.held&&!Ao&&c instanceof $e&&(I.stop(),d.stopGripperWave(),ie.running&&ie.cancel(),d.cancel(),c.release()),$.held&&$.held!==Ao&&q(`HOLDING: ${$.held}. Find the cause, then move gently.${$.held.includes("is stuck")?"":" Another fault within 5 s cuts power."}`),Ao=$.held??null,ur=o.toolPose($.q,n.rail.position_m).pos;const oe=Math.max(0,Math.min(1,d.fracOf($.q[a-1])));I.sample($),So+=b,So>.066&&(So=0,fr("screen update",()=>cu($,oe)),U.hudInfo={clr:Vl($.q),other:!At&&ce.v?`${Bh==="left"?"L":"R"}: ${Wl(ce.v).text}${ce.v.clr!=null?`  ${ce.v.clr<=0?"touching":Math.round(ce.v.clr*1e3)+" mm"}`:""}`:""},At||(Se(),M&&p==="arm"&&ou())),fr("3D drawing",()=>l.render())};l.renderer.setAnimationLoop(ql),setInterval(()=>{performance.now()-$l>250&&!l.renderer.xr.isPresenting&&ql()},100),window.setInterval(()=>c.tick(.05),50);let jl="";const lu=b=>{const D=c instanceof $e,N=ex({mode:D?"bridge":"sim",connected:D&&c.connected,estop:b.estop,fault:b.fault,armed:b.armed,enabled:b.enabled,blocked:b.blocked??null,calibrating:ie.running?n.joints[ie.joint].name:null,measuring:!!b.cal&&b.cal.phase!=="run",guiding:b.guide!=null,tab:p}),$=JSON.stringify(N);if($===jl)return;jl=$,W("nextBox").dataset.tone=N.tone,W("nextText").textContent=N.text;for(const Ze of["bArm","bEnable","estop"])W(Ze).classList.toggle("next",N.highlight===Ze);const oe=W("nextAction");if(oe.hidden=!N.action,!N.action)return;oe.textContent=N.action.label;const Te=N.action.do;oe.onclick=()=>{Te==="use-real"||Te==="connect"?ti("bridge"):R(Te.slice(4))}},cu=(b,D)=>{lu(b);const N=c instanceof $e&&c.connected;fe.sync(N),it.sync(N,b.enabled),W("handRow").hidden=!N,W("gainRow").hidden=!N,W("gripRow").hidden=!N;for(const[ut,De]of[["gripSqueeze",b.grip?.squeeze],["gripStiff",b.grip?.stiffness]])De!=null&&document.activeElement!==W(ut)&&(W(ut).value=String(De));W("hwRescan").hidden=!(N&&b.fault&&b.fault.startsWith("Could not open the CAN adapter"));const $=N?(b.warn??[]).join(`
`):"";W("warnBar").textContent!==$&&(W("warnBar").textContent=$);const oe=W("gainSel");oe.disabled=b.enabled,document.activeElement!==oe&&(oe.value=b.gain??"normal"),W("bGuide").disabled=!b.enabled,W("bGuide").classList.toggle("on",b.guide!=null),W("bGuide").textContent=b.guide!=null?"Hand guide: on":"Hand guide",W("guideNote").textContent=b.guide!=null?"Push a joint to move it. It stays where you let go.":b.support?"Holding with weight support until the motors are disabled.":"Push to move; it stays where you let go.",ae.sync({connected:c instanceof $e&&c.connected,armed:b.armed,enabled:b.enabled}),Me.sync(c instanceof $e&&c.connected?b.gfit_rev??0:null),n.joints.forEach((ut,De)=>{const ft=z[De],wi=ut.limit_deg[0],Lo=ut.limit_deg[1],pr=b.q[De]*Xs;ft.deg.textContent=`${pr.toFixed(1)}°`,ft.pos.style.width=`${Math.max(0,Math.min(100,(pr-wi)/(Lo-wi)*100))}%`;const Us=Math.abs(b.cur[De]??0);ft.cur.style.width=`${Math.min(100,Us/n.safety.max_current_a*100)}%`,ft.cur.parentElement.classList.toggle("hot",Us>n.safety.max_current_a*.8),ft.sub.textContent=`${Us.toFixed(1)} A · ${(b.temp[De]??0).toFixed(0)}°C`,document.activeElement!==ft.slider&&(ft.slider.value=String((d.target[De]??0)*Xs))}),W("roPos").textContent=`${ur.x.toFixed(3)}  ${ur.y.toFixed(3)}  ${ur.z.toFixed(3)} m`,W("roGrip").textContent=`${Math.round(D*100)}%`,W("calDot").style.left=te(b.q[ze()]);const Te=d.blocked??b.blocked??null;W("roState").textContent=b.estop?"E-STOP":b.fault?b.fault:Te?`blocked: ${Te}`:b.armed&&b.enabled?"live":b.enabled?"enabled, disarmed":"idle";const Ze=d.fracOf(d.target[a-1]);W("gripVal").textContent=Ze>.05?`${Math.round(Ze*100)}%`:"open",!se&&document.activeElement!==W("gripper")&&(W("gripper").value=String(Ze*100)),Ns(),p==="hw"&&g?.refresh()};window.armTester={cfg:n,kin:o,view:l,ctl:d,runner:I,get backend(){return c},xr:U,selectMode:ti}}Cx().catch(s=>{console.error(s);const e=document.getElementById("loading");e&&(e.textContent=`Failed to start: ${s instanceof Error?s.message:s}`)});
