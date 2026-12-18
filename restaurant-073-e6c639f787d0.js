(()=>{
function left66(shop){
 const n=shop.ship60?.orders?.length||0;
 const groups=new Set(Xs.filter(g=>g.state!=='leave'));
 for(const j of In)if(j.type==='serve'&&!j.ship)groups.add(j.cust);
 return [n?'外賣 '+n+' 單':'',groups.size?'堂食 '+groups.size+' 組':''].filter(Boolean).join(' · ')||(Xs.length?'等客離開':'收緊枱')
}
function mkReadStory60(store,pair){
 const key='mk.60.main.story.';
 pair=pair||[store.getItem(key+0),store.getItem(key+1)];
 if(pair.some(v=>v!=null))return MKRules.readSlots({getItem:k=>pair[+k.slice(-1)]},key);
 if(store.getItem('mk.60.main.reset'))return null;
 const root='mk.hk.trial.v1.';
 return MKRules.readSlots(store,root+'story.',true)||MKRules.readSlots(store,root+'guide.',true);
}
function mkMainMenu(){const demo=practiceRoast69();
const nav=document.getElementById('mk-games');
function render(){
 let s;try{s=mkReadStory60(localStorage)}catch{}
 const label=s?MKRules.sites[s.current].name+' · '+({house:'傳統茶餐廳',ship:'純外賣',fine:'高級冰室'}[s.shops[s.current]?.mode60]||'傳統茶餐廳')+' · $'+Math.floor(s.cash).toLocaleString():'旺角總店 · 跟阿喵做第一單';
 nav.innerHTML='<a href="?play=story&v=073" id="play60"><strong>'+(s?'繼續經營':'開始經營')+' ›</strong><small>'+label+'</small></a><div class="intro60"><b>① 旺角</b>　開傳統茶餐廳<br><b>② 中環</b>　可選純外賣廚房<br><b>③ 尖沙咀</b>　再加高級冰室</div><small>新分店可以沿用舊玩法，原舖繼續營業。</small><button type="button" id="practice69">試斬叉燒飯　·　不計入存檔</button>';document.getElementById('practice69').onclick=demo;
}
render();if(new URLSearchParams(location.search).get('practice')==='bbq')demo();addEventListener('pageshow',render);addEventListener('storage',render)
}
if(window.mkSlot==='menu'){mkMainMenu();return}
var business60;
var um=0,cd=1,fm=2;var gp=1,tf=2,hs=3,_i=0,_n=1,us=2,ks=0,ra=1,la=2,ld=3,hd=4,dm=5,cr=100,pm=101,mm=102,gm=103,xm=104,vm=200,_m=201,ym=202,Mm=203,zh=204,kh=205,bm=206,Sm=207,wm=208,Em=209,Tm=210,Am=211,Cm=212,Rm=213,Pm=214,Bh=0,Hh=1,Vh=2,ha=3,Gh=4,$h=5,Wh=6,Xh=7,xp=0,Im=1,Lm=2,Bs=0,Dm=1,Um=2,Nm=3,nf=4,Fm=5,Om=6,zm=7;var vp=300,ua=301,fa=302,qh=303,Yh=304,xl=306,ki=1e3,hr=1001,Zh=1002,An=1003,km=1004;var dc=1005;var zi=1006,rh=1007;var ur=1008;var ms=1009,_p=1010,yp=1011,co=1012,sf=1013,fr=1014,fs=1015,bo=1016,rf=1017,af=1018,da=1020,Mp=35902,bp=1021,Sp=1022,vi=1023,wp=1024,Ep=1025,aa=1026,pa=1027,vl=1028,of=1029,Tp=1030,cf=1031;var lf=1033,Bc=33776,Hc=33777,Vc=33778,Gc=33779,Jh=35840,Kh=35841,jh=35842,Qh=35843,eu=36196,tu=37492,nu=37496,iu=37808,su=37809,ru=37810,au=37811,ou=37812,cu=37813,lu=37814,hu=37815,uu=37816,fu=37817,du=37818,pu=37819,mu=37820,gu=37821,$c=36492,xu=36494,vu=36495,Ap=36283,_u=36284,yu=36285,Mu=36286;var Wc=2300,bu=2301,ah=2302,ud=2400,fd=2401,dd=2402;var Bm=3200,Hm=3201;var hf=0,Vm=1,Os="",En="srgb",Ma="srgb-linear",_l="linear",_t="srgb";var Br=7680;var pd=519,Gm=512,$m=513,Wm=514,Cp=515,Xm=516,qm=517,Ym=518,Zm=519,Su=35044;var md="300 es",ds=2e3,Xc=2001,Vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,wu=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function Tn(n,e,t){return Math.max(e,Math.min(t,n))}function Jm(n,e){return(n%e+e)%e}function ch(n,e,t){return(1-t)*n+t*e}function Oi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],p=i[5],x=i[8],_=s[0],m=s[3],u=s[6],y=s[1],w=s[4],g=s[7],C=s[2],A=s[5],T=s[8];return r[0]=a*_+o*y+c*C,r[3]=a*m+o*w+c*A,r[6]=a*u+o*g+c*T,r[1]=l*_+h*y+f*C,r[4]=l*m+h*w+f*A,r[7]=l*u+h*g+f*T,r[2]=d*_+p*y+x*C,r[5]=d*m+p*w+x*A,r[8]=d*u+p*g+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,d=o*c-h*r,p=l*r-a*c,x=t*f+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=f*_,e[1]=(s*l-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new Je;function Rp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Km(){let n=qc("canvas");return n.style.display="block",n}var gd={};function ro(n){n in gd||(gd[n]=!0,console.warn(n))}function jm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Qm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function eg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var lt={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(n.r=ps(n.r),n.g=ps(n.g),n.b=ps(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=oa(n.r),n.g=oa(n.g),n.b=oa(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Os?_l:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xd=[.64,.33,.3,.6,.15,.06],vd=[.2126,.7152,.0722],_d=[.3127,.329],yd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[Ma]:{primaries:xd,whitePoint:_d,transfer:_l,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:vd,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:xd,whitePoint:_d,transfer:_t,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:vd,outputColorSpaceConfig:{drawingBufferColorSpace:En}}});var Hr,Eu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hr===void 0&&(Hr=qc("canvas")),Hr.width=e.width,Hr.height=e.height;let i=Hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,Yc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hh(s[a].image)):r.push(hh(s[a]))}else r=hh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Eu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ng=0,On=class n extends Vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hr,s=hr,r=zi,a=ur,o=vi,c=ms,l=n.DEFAULT_ANISOTROPY,h=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Hs(),this.name="",this.source=new Yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case Zh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case Zh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=vp;On.DEFAULT_ANISOTROPY=1;var Mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],x=c[9],_=c[2],m=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,g=(p+1)/2,C=(u+1)/2,A=(h+d)/4,T=(f+_)/4,L=(x+m)/4;return w>g&&w>C?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=T/i):g>C?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=A/s,r=L/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=T/r,s=L/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(f-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tu=class extends Vs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new On(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Yc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gs=class extends Tu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zc=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Au=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],p=r[a+1],x=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=_;return}if(f!==_||c!==d||l!==p||h!==x){let m=1-o,u=c*d+l*p+h*x+f*_,y=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){let C=Math.sqrt(w),A=Math.atan2(C,u*y);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}let g=o*y;if(c=c*m+d*g,l=l*m+p*g,h=h*m+x*g,f=f*m+_*g,m===1-o){let C=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=C,l*=C,h*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*f+c*p-l*d,e[t+1]=c*x+h*d+l*f-o*p,e[t+2]=l*x+h*p+o*d-c*f,e[t+3]=h*x-o*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),d=c(i/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*p*x,this._y=l*p*f-d*h*x,this._z=l*h*x+d*p*f,this._w=l*h*f-d*p*x;break;case"YXZ":this._x=d*h*f+l*p*x,this._y=l*p*f-d*h*x,this._z=l*h*x-d*p*f,this._w=l*h*f+d*p*x;break;case"ZXY":this._x=d*h*f-l*p*x,this._y=l*p*f+d*h*x,this._z=l*h*x+d*p*f,this._w=l*h*f-d*p*x;break;case"ZYX":this._x=d*h*f-l*p*x,this._y=l*p*f+d*h*x,this._z=l*h*x-d*p*f,this._w=l*h*f+d*p*x;break;case"YZX":this._x=d*h*f+l*p*x,this._y=l*p*f+d*h*x,this._z=l*h*x-d*p*f,this._w=l*h*f-d*p*x;break;case"XZY":this._x=d*h*f-l*p*x,this._y=l*p*f-d*h*x,this._z=l*h*x+d*p*f,this._w=l*h*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new D,bd=new Gs,dr=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pc.copy(i.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ka),mc.subVectors(this.max,Ka),Vr.subVectors(e.a,Ka),Gr.subVectors(e.b,Ka),$r.subVectors(e.c,Ka),Is.subVectors(Gr,Vr),Ls.subVectors($r,Gr),tr.subVectors(Vr,$r);let t=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-tr.z,tr.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,tr.z,0,-tr.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-tr.y,tr.x,0];return!fh(t,Vr,Gr,$r,mc)||(t=[1,0,0,0,1,0,0,0,1],!fh(t,Vr,Gr,$r,mc))?!1:(gc.crossVectors(Is,Ls),t=[gc.x,gc.y,gc.z],fh(t,Vr,Gr,$r,mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},rs=[new D,new D,new D,new D,new D,new D,new D,new D],pi=new D,pc=new dr,Vr=new D,Gr=new D,$r=new D,Is=new D,Ls=new D,tr=new D,Ka=new D,mc=new D,gc=new D,nr=new D;function fh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){nr.fromArray(n,r);let o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=e.dot(nr),l=t.dot(nr),h=i.dot(nr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ig=new dr,ja=new D,dh=new D,ma=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ig.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(dh)),this.expandByPoint(ja.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},as=new D,ph=new D,xc=new D,Ds=new D,mh=new D,vc=new D,gh=new D,lo=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ph.copy(e).add(t).multiplyScalar(.5),xc.copy(t).sub(e).normalize(),Ds.copy(this.origin).sub(ph);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xc),o=Ds.dot(this.direction),c=-Ds.dot(xc),l=Ds.lengthSq(),h=Math.abs(1-a*a),f,d,p,x;if(h>0)if(f=a*c-o,d=a*o-c,x=r*h,f>=0)if(d>=-x)if(d<=x){let _=1/h;f*=_,d*=_,p=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ph).addScaledVector(xc,d),p}intersectSphere(e,t){as.subVectors(e.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,i,s,r){mh.subVectors(t,e),vc.subVectors(i,e),gh.crossVectors(mh,vc);let a=this.direction.dot(gh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ds.subVectors(this.origin,e);let c=o*this.direction.dot(vc.crossVectors(Ds,vc));if(c<0)return null;let l=o*this.direction.dot(mh.cross(Ds));if(l<0||c+l>a)return null;let h=-o*Ds.dot(gh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class n{constructor(e,t,i,s,r,a,o,c,l,h,f,d,p,x,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,f,d,p,x,_,m)}set(e,t,i,s,r,a,o,c,l,h,f,d,p,x,_,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=x,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),a=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*f,x=o*h,_=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+x*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*f,x=l*h,_=l*f;t[0]=d+_*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*f,x=l*h,_=l*f;t[0]=d-_*o,t[4]=-a*f,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*f,x=o*h,_=o*f;t[0]=c*h,t[4]=x*l-p,t[8]=d*l+_,t[1]=c*f,t[5]=_*l+d,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,x=o*c,_=o*l;t[0]=c*h,t[4]=_-d*f,t[8]=x*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+x,t[10]=d-_*f}else if(e.order==="XZY"){let d=a*c,p=a*l,x=o*c,_=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+_,t[5]=a*h,t[9]=p*f-x,t[2]=x*f-p,t[6]=o*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sg,e,rg)}lookAt(e,t,i){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Us.crossVectors(i,Xn),Us.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Us.crossVectors(i,Xn)),Us.normalize(),_c.crossVectors(Xn,Us),s[0]=Us.x,s[4]=_c.x,s[8]=Xn.x,s[1]=Us.y,s[5]=_c.y,s[9]=Xn.y,s[2]=Us.z,s[6]=_c.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],p=i[13],x=i[2],_=i[6],m=i[10],u=i[14],y=i[3],w=i[7],g=i[11],C=i[15],A=s[0],T=s[4],L=s[8],S=s[12],M=s[1],P=s[5],$=s[9],k=s[13],z=s[2],j=s[6],Z=s[10],se=s[14],H=s[3],pe=s[7],ue=s[11],we=s[15];return r[0]=a*A+o*M+c*z+l*H,r[4]=a*T+o*P+c*j+l*pe,r[8]=a*L+o*$+c*Z+l*ue,r[12]=a*S+o*k+c*se+l*we,r[1]=h*A+f*M+d*z+p*H,r[5]=h*T+f*P+d*j+p*pe,r[9]=h*L+f*$+d*Z+p*ue,r[13]=h*S+f*k+d*se+p*we,r[2]=x*A+_*M+m*z+u*H,r[6]=x*T+_*P+m*j+u*pe,r[10]=x*L+_*$+m*Z+u*ue,r[14]=x*S+_*k+m*se+u*we,r[3]=y*A+w*M+g*z+C*H,r[7]=y*T+w*P+g*j+C*pe,r[11]=y*L+w*$+g*Z+C*ue,r[15]=y*S+w*k+g*se+C*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],p=e[14],x=e[3],_=e[7],m=e[11],u=e[15];return x*(+r*c*f-s*l*f-r*o*d+i*l*d+s*o*p-i*c*p)+_*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*f-t*o*p-r*a*f+i*a*p+r*o*h-i*l*h)+u*(-s*o*h-t*c*f+t*o*d+s*a*f-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],p=e[11],x=e[12],_=e[13],m=e[14],u=e[15],y=f*m*l-_*d*l+_*c*p-o*m*p-f*c*u+o*d*u,w=x*d*l-h*m*l-x*c*p+a*m*p+h*c*u-a*d*u,g=h*_*l-x*f*l+x*o*p-a*_*p-h*o*u+a*f*u,C=x*f*c-h*_*c-x*o*d+a*_*d+h*o*m-a*f*m,A=t*y+i*w+s*g+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=y*T,e[1]=(_*d*r-f*m*r-_*s*p+i*m*p+f*s*u-i*d*u)*T,e[2]=(o*m*r-_*c*r+_*s*l-i*m*l-o*s*u+i*c*u)*T,e[3]=(f*c*r-o*d*r-f*s*l+i*d*l+o*s*p-i*c*p)*T,e[4]=w*T,e[5]=(h*m*r-x*d*r+x*s*p-t*m*p-h*s*u+t*d*u)*T,e[6]=(x*c*r-a*m*r-x*s*l+t*m*l+a*s*u-t*c*u)*T,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*T,e[8]=g*T,e[9]=(x*f*r-h*_*r-x*i*p+t*_*p+h*i*u-t*f*u)*T,e[10]=(a*_*r-x*o*r+x*i*l-t*_*l-a*i*u+t*o*u)*T,e[11]=(h*o*r-a*f*r-h*i*l+t*f*l+a*i*p-t*o*p)*T,e[12]=C*T,e[13]=(h*_*s-x*f*s+x*i*d-t*_*d-h*i*m+t*f*m)*T,e[14]=(x*o*s-a*_*s-x*i*c+t*_*c+a*i*m-t*o*m)*T,e[15]=(a*f*s-h*o*s+h*i*c-t*f*c-a*i*d+t*o*d)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,d=r*l,p=r*h,x=r*f,_=a*h,m=a*f,u=o*f,y=c*l,w=c*h,g=c*f,C=i.x,A=i.y,T=i.z;return s[0]=(1-(_+u))*C,s[1]=(p+g)*C,s[2]=(x-w)*C,s[3]=0,s[4]=(p-g)*A,s[5]=(1-(d+u))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(x+w)*T,s[9]=(m-y)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),o=Wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let l=1/r,h=1/a,f=1/o;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ds){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(o===ds)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Xc)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ds){let c=this.elements,l=1/(t-e),h=1/(i-s),f=1/(a-r),d=(t+e)*l,p=(i+s)*h,x,_;if(o===ds)x=(a+r)*f,_=-2*f;else if(o===Xc)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Wr=new D,mi=new bt,sg=new D(0,0,0),rg=new D(1,1,1),Us=new D,_c=new D,Xn=new D,Sd=new bt,wd=new Gs,Bi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ag=0,Ed=new D,Xr=new Gs,os=new bt,yc=new D,Qa=new D,og=new D,cg=new Gs,Td=new D(1,0,0),Ad=new D(0,1,0),Cd=new D(0,0,1),Rd={type:"added"},lg={type:"removed"},qr={type:"childadded",child:null},xh={type:"childremoved",child:null},un=class n extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Bi,i=new Gs,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Je}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yc.copy(e):yc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Qa,yc,this.up):os.lookAt(yc,Qa,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(os),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg),xh.child=e,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};un.DEFAULT_UP=new D(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new D,cs=new D,vh=new D,ls=new D,Yr=new D,Zr=new D,Pd=new D,_h=new D,yh=new D,Mh=new D,bh=new Mt,Sh=new Mt,wh=new Mt,zs=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),cs.subVectors(i,t),vh.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(cs),c=gi.dot(vh),l=cs.dot(cs),h=cs.dot(vh),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ls)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ls.x),c.addScaledVector(a,ls.y),c.addScaledVector(o,ls.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return bh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,i),wh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),cs.subVectors(e,t),gi.cross(cs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),gi.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Yr.subVectors(s,i),Zr.subVectors(r,i),_h.subVectors(e,i);let c=Yr.dot(_h),l=Zr.dot(_h);if(c<=0&&l<=0)return t.copy(i);yh.subVectors(e,s);let h=Yr.dot(yh),f=Zr.dot(yh);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Yr,a);Mh.subVectors(e,r);let p=Yr.dot(Mh),x=Zr.dot(Mh);if(x>=0&&p<=x)return t.copy(r);let _=p*l-c*x;if(_<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(Zr,o);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return Pd.subVectors(r,s),o=(f-h)/(f-h+(p-x)),t.copy(s).addScaledVector(Pd,o);let u=1/(m+_+d);return a=_*u,o=d*u,t.copy(i).addScaledVector(Yr,a).addScaledVector(Zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function Eh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=Jm(e,1),t=Tn(t,0,1),i=Tn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Eh(a,r,e+1/3),this.g=Eh(a,r,e),this.b=Eh(a,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=En){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let i=Pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return lt.fromWorkingColorSpace(xn.copy(this),e),Math.round(Tn(xn.r*255,0,255))*65536+Math.round(Tn(xn.g*255,0,255))*256+Math.round(Tn(xn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=En){lt.fromWorkingColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(Mc);let i=ch(Ns.h,Mc.h,t),s=ch(Ns.s,Mc.s,t),r=ch(Ns.l,Mc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ke;Ke.NAMES=Pp;var hg=0,Hi=class extends Vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Hs(),this.name="",this.blending=ra,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=kh,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ra&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zh&&(i.blendSrc=this.blendSrc),this.blendDst!==kh&&(i.blendDst=this.blendDst),this.blendEquation!==cr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ha&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Yn=class extends Hi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=xp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new D,bc=new Fe,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Su,this.updateRanges=[],this.gpuType=fs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXY(t,bc.x,bc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Su&&(e.usage=this.usage),e}};var Jc=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Kc=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ut=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ug=0,ei=new bt,Th=new un,Jr=new D,qn=new dr,eo=new dr,sn=new D,Yt=class n extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rp(e)?Kc:Jc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ma);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(qn.min,eo.min),qn.expandByPoint(sn),sn.addVectors(qn.max,eo.max),qn.expandByPoint(sn)):(qn.expandByPoint(eo.min),qn.expandByPoint(eo.max))}qn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)sn.fromBufferAttribute(o,l),c&&(Jr.fromBufferAttribute(e,l),sn.add(Jr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<i.count;L++)o[L]=new D,c[L]=new D;let l=new D,h=new D,f=new D,d=new Fe,p=new Fe,x=new Fe,_=new D,m=new D;function u(L,S,M){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,M),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,M),h.sub(l),f.sub(l),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),o[L].add(_),o[S].add(_),o[M].add(_),c[L].add(m),c[S].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,S=y.length;L<S;++L){let M=y[L],P=M.start,$=M.count;for(let k=P,z=P+$;k<z;k+=3)u(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let w=new D,g=new D,C=new D,A=new D;function T(L){C.fromBufferAttribute(s,L),A.copy(C);let S=o[L];w.copy(S),w.sub(C.multiplyScalar(C.dot(S))).normalize(),g.crossVectors(A,S);let P=g.dot(c[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,P)}for(let L=0,S=y.length;L<S;++L){let M=y[L],P=M.start,$=M.count;for(let k=P,z=P+$;k<z;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,f=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),p=0,x=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let u=0;u<h;u++)d[x++]=l[p++]}return new qt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Id=new bt,ir=new lo,Sc=new ma,Ld=new D,wc=new D,Ec=new D,Tc=new D,Ah=new D,Ac=new D,Dd=new D,Cc=new D,ht=class extends un{constructor(e=new Yt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ac.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Ah.fromBufferAttribute(f,e),a?Ac.addScaledVector(Ah,h):Ac.addScaledVector(Ah.sub(t),h))}t.add(Ac)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Sc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Sc,Ld)===null||ir.origin.distanceToSquared(Ld)>(e.far-e.near)**2))&&(Id.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Id),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let m=d[x],u=a[m.materialIndex],y=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let g=y,C=w;g<C;g+=3){let A=o.getX(g),T=o.getX(g+1),L=o.getX(g+2);s=Rc(this,u,e,i,l,h,f,A,T,L),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=x,u=_;m<u;m+=3){let y=o.getX(m),w=o.getX(m+1),g=o.getX(m+2);s=Rc(this,a,e,i,l,h,f,y,w,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let m=d[x],u=a[m.materialIndex],y=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let g=y,C=w;g<C;g+=3){let A=g,T=g+1,L=g+2;s=Rc(this,u,e,i,l,h,f,A,T,L),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=x,u=_;m<u;m+=3){let y=m,w=m+1,g=m+2;s=Rc(this,a,e,i,l,h,f,y,w,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function fg(n,e,t,i,s,r,a,o){let c;if(e.side===_n?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===_i,o),c===null)return null;Cc.copy(o),Cc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Cc);return l<t.near||l>t.far?null:{distance:l,point:Cc.clone(),object:n}}function Rc(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,wc),n.getVertexPosition(c,Ec),n.getVertexPosition(l,Tc);let h=fg(n,e,t,i,wc,Ec,Tc,Dd);if(h){let f=new D;zs.getBarycoord(Dd,wc,Ec,Tc,f),s&&(h.uv=zs.getInterpolatedAttribute(s,o,c,l,f,new Fe)),r&&(h.uv1=zs.getInterpolatedAttribute(r,o,c,l,f,new Fe)),a&&(h.normal=zs.getInterpolatedAttribute(a,o,c,l,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};zs.getNormal(wc,Ec,Tc,d.normal),h.face=d,h.barycoord=f}return h}var pr=class n extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,p=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(f,2));function x(_,m,u,y,w,g,C,A,T,L,S){let M=g/T,P=C/L,$=g/2,k=C/2,z=A/2,j=T+1,Z=L+1,se=0,H=0,pe=new D;for(let ue=0;ue<Z;ue++){let we=ue*P-k;for(let qe=0;qe<j;qe++){let wt=qe*M-$;pe[_]=wt*y,pe[m]=we*w,pe[u]=z,l.push(pe.x,pe.y,pe.z),pe[_]=0,pe[m]=0,pe[u]=A>0?1:-1,h.push(pe.x,pe.y,pe.z),f.push(qe/T),f.push(1-ue/L),se+=1}}for(let ue=0;ue<L;ue++)for(let we=0;we<T;we++){let qe=d+we+j*ue,wt=d+we+j*(ue+1),ee=d+(we+1)+j*(ue+1),he=d+(we+1)+j*ue;c.push(qe,wt,he),c.push(wt,ee,he),H+=6}o.addGroup(p,H,S),p+=H,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ga(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=ga(n[t]);for(let s in i)e[s]=i[s]}return e}function dg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ip(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var pg={clone:ga,merge:wn},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends Hi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},jc=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ds}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new D,Ud=new Fe,Nd=new Fe,vn=class extends jc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wu*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Nd),t.subVectors(Nd,Ud)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kr=-90,jr=1,Cu=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Kr,jr,e,t);s.layers=this.layers,this.add(s);let r=new vn(Kr,jr,e,t);r.layers=this.layers,this.add(r);let a=new vn(Kr,jr,e,t);a.layers=this.layers,this.add(a);let o=new vn(Kr,jr,e,t);o.layers=this.layers,this.add(o);let c=new vn(Kr,jr,e,t);c.layers=this.layers,this.add(c);let l=new vn(Kr,jr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ds)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Qc=class extends On{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ua,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ru=class extends gs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pr(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ks});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===ur&&(t.minFilter=zi),new Cu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ch=new D,xg=new D,vg=new Je,xi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ch.subVectors(i,t).cross(xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vg.getNormalMatrix(e),s=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new ma,Pc=new D,uo=class{constructor(e=new xi,t=new xi,i=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ds){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],p=s[8],x=s[9],_=s[10],m=s[11],u=s[12],y=s[13],w=s[14],g=s[15];if(i[0].setComponents(c-r,d-l,m-p,g-u).normalize(),i[1].setComponents(c+r,d+l,m+p,g+u).normalize(),i[2].setComponents(c+a,d+h,m+x,g+y).normalize(),i[3].setComponents(c-a,d-h,m-x,g-y).normalize(),i[4].setComponents(c-o,d-f,m-_,g-w).normalize(),t===ds)i[5].setComponents(c+o,d+f,m+_,g+w).normalize();else if(t===Xc)i[5].setComponents(o,f,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Pc.x=s.normal.x>0?e.max.x:e.min.x,Pc.y=s.normal.y>0?e.max.y:e.min.y,Pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lp(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _g(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<f.length;p++){let x=f[d],_=f[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let _=f[p];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var zn=class n extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=e/o,d=t/c,p=[],x=[],_=[],m=[];for(let u=0;u<h;u++){let y=u*d-a;for(let w=0;w<l;w++){let g=w*f-r;x.push(g,-y,0),_.push(0,0,1),m.push(w/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let y=0;y<o;y++){let w=y+l*u,g=y+l*(u+1),C=y+1+l*(u+1),A=y+1+l*u;p.push(w,g,A),p.push(g,C,A)}this.setIndex(p),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gg=`#define PI 3.141592653589793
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
} // validated`,$g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ox=`#ifdef USE_GRADIENTMAP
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
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,vx=`struct PhysicalMaterial {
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
}`,_x=`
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rx=`#if defined( USE_POINTS_UV )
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
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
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
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s1=`float getShadowMask() {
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
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,T1=`#if DEPTH_PACKING == 3200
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
}`,A1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,U1=`uniform vec3 diffuse;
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
}`,N1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,k1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,G1=`#define STANDARD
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
}`,$1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,X1=`#define TOON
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
}`,q1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,J1=`uniform vec3 color;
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
}`,K1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:yg,alphahash_pars_fragment:Mg,alphamap_fragment:bg,alphamap_pars_fragment:Sg,alphatest_fragment:wg,alphatest_pars_fragment:Eg,aomap_fragment:Tg,aomap_pars_fragment:Ag,batching_pars_vertex:Cg,batching_vertex:Rg,begin_vertex:Pg,beginnormal_vertex:Ig,bsdfs:Lg,iridescence_fragment:Dg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Ng,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:zg,color_fragment:kg,color_pars_fragment:Bg,color_pars_vertex:Hg,color_vertex:Vg,common:Gg,cube_uv_reflection_fragment:$g,defaultnormal_vertex:Wg,displacementmap_pars_vertex:Xg,displacementmap_vertex:qg,emissivemap_fragment:Yg,emissivemap_pars_fragment:Zg,colorspace_fragment:Jg,colorspace_pars_fragment:Kg,envmap_fragment:jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:ex,envmap_pars_vertex:tx,envmap_physical_pars_fragment:fx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:sx,fog_fragment:rx,fog_pars_fragment:ax,gradientmap_pars_fragment:ox,lightmap_pars_fragment:cx,lights_lambert_fragment:lx,lights_lambert_pars_fragment:hx,lights_pars_begin:ux,lights_toon_fragment:dx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:vx,lights_fragment_begin:_x,lights_fragment_maps:yx,lights_fragment_end:Mx,logdepthbuf_fragment:bx,logdepthbuf_pars_fragment:Sx,logdepthbuf_pars_vertex:wx,logdepthbuf_vertex:Ex,map_fragment:Tx,map_pars_fragment:Ax,map_particle_fragment:Cx,map_particle_pars_fragment:Rx,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Lx,morphcolor_vertex:Dx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Nx,morphtarget_vertex:Fx,normal_fragment_begin:Ox,normal_fragment_maps:zx,normal_pars_fragment:kx,normal_pars_vertex:Bx,normal_vertex:Hx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:Wx,iridescence_pars_fragment:Xx,opaque_fragment:qx,packing:Yx,premultiplied_alpha_fragment:Zx,project_vertex:Jx,dithering_fragment:Kx,dithering_pars_fragment:jx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:s1,skinbase_vertex:r1,skinning_pars_vertex:a1,skinning_vertex:o1,skinnormal_vertex:c1,specularmap_fragment:l1,specularmap_pars_fragment:h1,tonemapping_fragment:u1,tonemapping_pars_fragment:f1,transmission_fragment:d1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:x1,worldpos_vertex:v1,background_vert:_1,background_frag:y1,backgroundCube_vert:M1,backgroundCube_frag:b1,cube_vert:S1,cube_frag:w1,depth_vert:E1,depth_frag:T1,distanceRGBA_vert:A1,distanceRGBA_frag:C1,equirect_vert:R1,equirect_frag:P1,linedashed_vert:I1,linedashed_frag:L1,meshbasic_vert:D1,meshbasic_frag:U1,meshlambert_vert:N1,meshlambert_frag:F1,meshmatcap_vert:O1,meshmatcap_frag:z1,meshnormal_vert:k1,meshnormal_frag:B1,meshphong_vert:H1,meshphong_frag:V1,meshphysical_vert:G1,meshphysical_frag:$1,meshtoon_vert:W1,meshtoon_frag:X1,points_vert:q1,points_frag:Y1,shadow_vert:Z1,shadow_frag:J1,sprite_vert:K1,sprite_frag:j1},me={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Fi={basic:{uniforms:wn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:wn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:wn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:wn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:wn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:wn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:wn([me.points,me.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:wn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:wn([me.common,me.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:wn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:wn([me.sprite,me.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:wn([me.common,me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:wn([me.lights,me.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Fi.physical={uniforms:wn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Ic={r:0,b:0,g:0},rr=new Bi,Q1=new bt;function ev(n,e,t,i,s,r,a){let o=new Ke(0),c=r===!0?0:1,l,h,f=null,d=0,p=null;function x(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?t:e).get(w)),w}function _(y){let w=!1,g=x(y);g===null?u(o,c):g&&g.isColor&&(u(g,1),w=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,w){let g=x(w);g&&(g.isCubeTexture||g.mapping===xl)?(h===void 0&&(h=new ht(new pr(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:ga(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rr.copy(w.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(rr)),h.material.toneMapped=lt.getTransfer(g.colorSpace)!==_t,(f!==g||d!==g.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=g,d=g.version,p=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ht(new zn(2,2),new Vi({name:"BackgroundMaterial",uniforms:ga(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=lt.getTransfer(g.colorSpace)!==_t,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||d!==g.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=g,d=g.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function u(y,w){y.getRGB(Ic,Ip(n)),i.buffers.color.setClear(Ic.r,Ic.g,Ic.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),c=w,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,u(o,c)},render:_,addToRenderList:m}}function tv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,P,$,k,z){let j=!1,Z=f(k,$,P);r!==Z&&(r=Z,l(r.object)),j=p(M,k,$,z),j&&x(M,k,$,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,g(M,P,$,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,P,$){let k=$.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let j=z[P.id];j===void 0&&(j={},z[P.id]=j);let Z=j[k];return Z===void 0&&(Z=d(c()),j[k]=Z),Z}function d(M){let P=[],$=[],k=[];for(let z=0;z<t;z++)P[z]=0,$[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:$,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,P,$,k){let z=r.attributes,j=P.attributes,Z=0,se=$.getAttributes();for(let H in se)if(se[H].location>=0){let ue=z[H],we=j[H];if(we===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(we=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(we=M.instanceColor)),ue===void 0||ue.attribute!==we||we&&ue.data!==we.data)return!0;Z++}return r.attributesNum!==Z||r.index!==k}function x(M,P,$,k){let z={},j=P.attributes,Z=0,se=$.getAttributes();for(let H in se)if(se[H].location>=0){let ue=j[H];ue===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let we={};we.attribute=ue,ue&&ue.data&&(we.data=ue.data),z[H]=we,Z++}r.attributes=z,r.attributesNum=Z,r.index=k}function _(){let M=r.newAttributes;for(let P=0,$=M.length;P<$;P++)M[P]=0}function m(M){u(M,0)}function u(M,P){let $=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;$[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),z[M]!==P&&(n.vertexAttribDivisor(M,P),z[M]=P)}function y(){let M=r.newAttributes,P=r.enabledAttributes;for(let $=0,k=P.length;$<k;$++)P[$]!==M[$]&&(n.disableVertexAttribArray($),P[$]=0)}function w(M,P,$,k,z,j,Z){Z===!0?n.vertexAttribIPointer(M,P,$,z,j):n.vertexAttribPointer(M,P,$,k,z,j)}function g(M,P,$,k){_();let z=k.attributes,j=$.getAttributes(),Z=P.defaultAttributeValues;for(let se in j){let H=j[se];if(H.location>=0){let pe=z[se];if(pe===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),pe!==void 0){let ue=pe.normalized,we=pe.itemSize,qe=e.get(pe);if(qe===void 0)continue;let wt=qe.buffer,ee=qe.type,he=qe.bytesPerElement,Le=ee===n.INT||ee===n.UNSIGNED_INT||pe.gpuType===sf;if(pe.isInterleavedBufferAttribute){let ve=pe.data,ke=ve.stride,We=pe.offset;if(ve.isInstancedInterleavedBuffer){for(let et=0;et<H.locationSize;et++)u(H.location+et,ve.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let et=0;et<H.locationSize;et++)m(H.location+et);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let et=0;et<H.locationSize;et++)w(H.location+et,we/H.locationSize,ee,ue,ke*he,(We+we/H.locationSize*et)*he,Le)}else{if(pe.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)u(H.location+ve,pe.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ve=0;ve<H.locationSize;ve++)m(H.location+ve);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let ve=0;ve<H.locationSize;ve++)w(H.location+ve,we/H.locationSize,ee,ue,we*he,we/H.locationSize*ve*he,Le)}}else if(Z!==void 0){let ue=Z[se];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(H.location,ue);break;case 3:n.vertexAttrib3fv(H.location,ue);break;case 4:n.vertexAttrib4fv(H.location,ue);break;default:n.vertexAttrib1fv(H.location,ue)}}}}y()}function C(){L();for(let M in i){let P=i[M];for(let $ in P){let k=P[$];for(let z in k)h(k[z].object),delete k[z];delete P[$]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let $ in P){let k=P[$];for(let z in k)h(k[z].object),delete k[z];delete P[$]}delete i[M.id]}function T(M){for(let P in i){let $=i[P];if($[M.id]===void 0)continue;let k=$[M.id];for(let z in k)h(k[z].object),delete k[z];delete $[M.id]}}function L(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function nv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x];t.update(p,i,1)}function c(l,h,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)a(l[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let x=0;for(let _=0;_<f;_++)x+=h[_]*d[_];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function iv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==vi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let L=T===bo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ms&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fs&&!L)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:g,vertexTextures:C,maxSamples:A}}function sv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new xi,o=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||s;return s=d,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,u=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,w=y*4,g=u.clippingState||null;c.value=g,g=h(x,d,w,p);for(let C=0;C!==w;++C)g[C]=t[C];u.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,x){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let u=p+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let w=0,g=p;w!==_;++w,g+=4)a.copy(f[w]).applyMatrix4(y,o),a.normal.toArray(m,g),m[g+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function rv(n){let e=new WeakMap;function t(a,o){return o===qh?a.mapping=ua:o===Yh&&(a.mapping=fa),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===qh||o===Yh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ru(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var el=class extends jc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sa=4,Fd=[.125,.215,.35,.446,.526,.582],lr=20,Rh=new el,Od=new Ke,Ph=null,Ih=0,Lh=0,Dh=!1,or=(1+Math.sqrt(5))/2,Qr=1/or,zd=[new D(-or,Qr,0),new D(or,Qr,0),new D(-Qr,0,or),new D(Qr,0,or),new D(0,or,-Qr),new D(0,or,Qr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,Ih,Lh),this._renderer.xr.enabled=Dh,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ua||e.mapping===fa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:bo,format:vi,colorSpace:Ma,depthBuffer:!1},s=kd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=av(r)),this._blurMaterial=ov(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,i,s){let o=new vn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Od),h.toneMapping=Bs,h.autoClear=!1;let p=new Yn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),x=new ht(new pr,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Od),_=!0);for(let u=0;u<6;u++){let y=u%3;y===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):y===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let w=this._cubeSize;Lc(s,y*w,u>2?w:0,w,w),h.setRenderTarget(s),_&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ua||e.mapping===fa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Lc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Rh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zd[(s-r-1)%zd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ht(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*lr-1),_=r/x,m=isFinite(r)?1+Math.floor(h*_):lr;m>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);let u=[],y=0;for(let T=0;T<lr;++T){let L=T/_,S=Math.exp(-L*L/2);u.push(S),T===0?y+=S:T<m&&(y+=2*S)}for(let T=0;T<u.length;T++)u[T]=u[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=x,d.mipInt.value=w-i;let g=this._sizeLods[s],C=3*g*(s>w-sa?s-w+sa:0),A=4*(this._cubeSize-g);Lc(t,C,A,3*g,2*g),c.setRenderTarget(t),c.render(f,Rh)}};function av(n){let e=[],t=[],i=[],s=n,r=n-sa+1+Fd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-sa?c=Fd[a-n+sa-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,x=6,_=3,m=2,u=1,y=new Float32Array(_*x*p),w=new Float32Array(m*x*p),g=new Float32Array(u*x*p);for(let A=0;A<p;A++){let T=A%3*2/3-1,L=A>2?0:-1,S=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];y.set(S,_*x*A),w.set(d,m*x*A);let M=[A,A,A,A,A,A];g.set(M,u*x*A)}let C=new Yt;C.setAttribute("position",new qt(y,_)),C.setAttribute("uv",new qt(w,m)),C.setAttribute("faceIndex",new qt(g,u)),e.push(C),s>sa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function kd(n,e,t){let i=new gs(n,e,t);return i.texture.mapping=xl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ov(n,e,t){let i=new Float32Array(lr),s=new D(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uf(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function Bd(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function Hd(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ks,depthTest:!1,depthWrite:!1})}function uf(){return`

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
	`}function cv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===qh||c===Yh,h=c===ua||c===fa;if(l||h){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new tl(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new tl(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function lv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ro("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hv(n,e,t,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let _=d.morphAttributes[x];for(let m=0,u=_.length;m<u;m++)e.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let x in d)e.update(d[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let _=p[x];for(let m=0,u=_.length;m<u;m++)e.update(_[m],n.ARRAY_BUFFER)}}function l(f){let d=[],p=f.index,x=f.attributes.position,_=0;if(p!==null){let y=p.array;_=p.version;for(let w=0,g=y.length;w<g;w+=3){let C=y[w+0],A=y[w+1],T=y[w+2];d.push(C,A,A,T,T,C)}}else if(x!==void 0){let y=x.array;_=x.version;for(let w=0,g=y.length/3-1;w<g;w+=3){let C=w+0,A=w+1,T=w+2;d.push(C,A,A,T,T,C)}}else return;let m=new(Rp(d)?Kc:Jc)(d,1);m.version=_;let u=r.get(f);u&&e.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function uv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function l(d,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,d*a,x),t.update(p,i,x))}function h(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,x);let m=0;for(let u=0;u<x;u++)m+=p[u];t.update(m,i,1)}function f(d,p,x,_){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)l(d[u]/a,p[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,x);let u=0;for(let y=0;y<x;y++)u+=p[y]*_[y];t.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function fv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function dv(n,e,t){let i=new WeakMap,s=new Mt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let S=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),_===!0&&(w=3);let g=o.attributes.position.count*w,C=1;g>e.maxTextureSize&&(C=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let A=new Float32Array(g*C*4*f),T=new Zc(A,g,C,f);T.type=fs,T.needsUpdate=!0;let L=w*4;for(let M=0;M<f;M++){let P=m[M],$=u[M],k=y[M],z=g*C*4*M;for(let j=0;j<P.count;j++){let Z=j*L;p===!0&&(s.fromBufferAttribute(P,j),A[z+Z+0]=s.x,A[z+Z+1]=s.y,A[z+Z+2]=s.z,A[z+Z+3]=0),x===!0&&(s.fromBufferAttribute($,j),A[z+Z+4]=s.x,A[z+Z+5]=s.y,A[z+Z+6]=s.z,A[z+Z+7]=0),_===!0&&(s.fromBufferAttribute(k,j),A[z+Z+8]=s.x,A[z+Z+9]=s.y,A[z+Z+10]=s.z,A[z+Z+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:T,size:new Fe(g,C)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function pv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var nl=class extends On{constructor(e,t,i,s,r,a,o,c,l,h=aa){if(h!==aa&&h!==pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===aa&&(i=fr),i===void 0&&h===pa&&(i=da),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:An,this.minFilter=c!==void 0?c:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dp=new On,Vd=new nl(1,1),Up=new Zc,Np=new Au,Fp=new Qc,Gd=[],$d=[],Wd=new Float32Array(16),Xd=new Float32Array(9),qd=new Float32Array(4);function ba(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yl(n,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function _v(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;qd.set(i),n.uniformMatrix2fv(this.addr,!1,qd),Jt(t,i)}}function yv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Xd.set(i),n.uniformMatrix3fv(this.addr,!1,Xd),Jt(t,i)}}function Mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Wd.set(i),n.uniformMatrix4fv(this.addr,!1,Wd),Jt(t,i)}}function bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function Tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function Pv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Vd.compareFunction=Cp,r=Vd):r=Dp,t.setTexture2D(e||r,s)}function Iv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Np,s)}function Lv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Fp,s)}function Dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Up,s)}function Uv(n){switch(n){case 5126:return mv;case 35664:return gv;case 35665:return xv;case 35666:return vv;case 35674:return _v;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return bv;case 35667:case 35671:return Sv;case 35668:case 35672:return wv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return Av;case 36295:return Cv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Nv(n,e){n.uniform1fv(this.addr,e)}function Fv(n,e){let t=ba(e,this.size,2);n.uniform2fv(this.addr,t)}function Ov(n,e){let t=ba(e,this.size,3);n.uniform3fv(this.addr,t)}function zv(n,e){let t=ba(e,this.size,4);n.uniform4fv(this.addr,t)}function kv(n,e){let t=ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bv(n,e){let t=ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hv(n,e){let t=ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vv(n,e){n.uniform1iv(this.addr,e)}function Gv(n,e){n.uniform2iv(this.addr,e)}function $v(n,e){n.uniform3iv(this.addr,e)}function Wv(n,e){n.uniform4iv(this.addr,e)}function Xv(n,e){n.uniform1uiv(this.addr,e)}function qv(n,e){n.uniform2uiv(this.addr,e)}function Yv(n,e){n.uniform3uiv(this.addr,e)}function Zv(n,e){n.uniform4uiv(this.addr,e)}function Jv(n,e,t){let i=this.cache,s=e.length,r=yl(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Dp,r[a])}function Kv(n,e,t){let i=this.cache,s=e.length,r=yl(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Np,r[a])}function jv(n,e,t){let i=this.cache,s=e.length,r=yl(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Fp,r[a])}function Qv(n,e,t){let i=this.cache,s=e.length,r=yl(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Up,r[a])}function e_(n){switch(n){case 5126:return Nv;case 35664:return Fv;case 35665:return Ov;case 35666:return zv;case 35674:return kv;case 35675:return Bv;case 35676:return Hv;case 5124:case 35670:return Vv;case 35667:case 35671:return Gv;case 35668:case 35672:return $v;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}var Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Uv(t.type)}},Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e_(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Yd(n,e){n.seq.push(e),n.map[e.id]=e}function t_(n,e,t){let i=n.name,s=i.length;for(Uh.lastIndex=0;;){let r=Uh.exec(i),a=Uh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Yd(t,l===void 0?new Pu(o,n,e):new Iu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Lu(o),Yd(t,f)),t=f}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);t_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Zd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var n_=37297,i_=0;function s_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Jd=new Je;function r_(n){lt._getMatrix(Jd,lt.workingColorSpace,n);let e=`mat3( ${Jd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case _l:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+s_(n.getShaderSource(e),a)}else return s}function a_(n,e){let t=r_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function o_(n,e){let t;switch(e){case Dm:t="Linear";break;case Um:t="Reinhard";break;case Nm:t="Cineon";break;case nf:t="ACESFilmic";break;case Om:t="AgX";break;case zm:t="Neutral";break;case Fm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new D;function c_(){lt.getLuminanceCoefficients(Dc);let n=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function h_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function u_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ao(n){return n!==""}function jd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(n){return n.replace(f_,p_)}var d_=new Map;function p_(n,e){let t=Qe[e];if(t===void 0){let i=d_.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(m_,g_)}function g_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function x_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hs&&(e="SHADOWMAP_TYPE_VSM"),e}function v_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ua:case fa:e="ENVMAP_TYPE_CUBE";break;case xl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function __(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case fa:e="ENVMAP_MODE_REFRACTION";break}return e}function y_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xp:e="ENVMAP_BLENDING_MULTIPLY";break;case Im:e="ENVMAP_BLENDING_MIX";break;case Lm:e="ENVMAP_BLENDING_ADD";break}return e}function M_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function b_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=x_(t),l=v_(t),h=__(t),f=y_(t),d=M_(t),p=l_(t),x=h_(r),_=s.createProgram(),m,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ao).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ao).join(`
`),u.length>0&&(u+=`
`)):(m=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),u=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bs?"#define TONE_MAPPING":"",t.toneMapping!==Bs?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Bs?o_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,a_("linearToOutputTexel",t.outputColorSpace),c_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),a=Du(a),a=jd(a,t),a=Qd(a,t),o=Du(o),o=jd(o,t),o=Qd(o,t),a=ep(a),o=ep(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let w=y+m+a,g=y+u+o,C=Zd(s,s.VERTEX_SHADER,w),A=Zd(s,s.FRAGMENT_SHADER,g);s.attachShader(_,C),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(C).trim(),z=s.getShaderInfoLog(A).trim(),j=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,A);else{let se=Kd(s,C,"vertex"),H=Kd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+se+`
`+H)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(k===""||z==="")&&(Z=!1);Z&&(P.diagnostics={runnable:j,programLog:$,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:u}})}s.deleteShader(C),s.deleteShader(A),L=new ca(s,_),S=u_(s,_)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,n_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}var S_=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nu(e),t.set(e,i)),i}},Nu=class{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}};function w_(n,e,t,i,s,r,a){let o=new ho,c=new Uu,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,$,k){let z=$.fog,j=k.geometry,Z=S.isMeshStandardMaterial?$.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||Z),H=se&&se.mapping===xl?se.image.height:null,pe=x[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,we=ue!==void 0?ue.length:0,qe=0;j.morphAttributes.position!==void 0&&(qe=1),j.morphAttributes.normal!==void 0&&(qe=2),j.morphAttributes.color!==void 0&&(qe=3);let wt,ee,he,Le;if(pe){let xt=Fi[pe];wt=xt.vertexShader,ee=xt.fragmentShader}else wt=S.vertexShader,ee=S.fragmentShader,c.update(S),he=c.getVertexShaderID(S),Le=c.getFragmentShaderID(S);let ve=n.getRenderTarget(),ke=n.state.buffers.depth.getReversed(),We=k.isInstancedMesh===!0,et=k.isBatchedMesh===!0,Ot=!!S.map,ot=!!S.matcap,Gt=!!se,O=!!S.aoMap,jn=!!S.lightMap,it=!!S.bumpMap,st=!!S.normalMap,Oe=!!S.displacementMap,It=!!S.emissiveMap,Ne=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,B=S.clearcoat>0,ne=S.dispersion>0,ae=S.iridescence>0,Q=S.sheen>0,De=S.transmission>0,_e=b&&!!S.anisotropyMap,Ee=B&&!!S.clearcoatMap,ct=B&&!!S.clearcoatNormalMap,ce=B&&!!S.clearcoatRoughnessMap,Te=ae&&!!S.iridescenceMap,ze=ae&&!!S.iridescenceThicknessMap,Be=Q&&!!S.sheenColorMap,Ae=Q&&!!S.sheenRoughnessMap,rt=!!S.specularMap,je=!!S.specularColorMap,Ct=!!S.specularIntensityMap,U=De&&!!S.transmissionMap,ge=De&&!!S.thicknessMap,Y=!!S.gradientMap,ie=!!S.alphaMap,be=S.alphaTest>0,ye=!!S.alphaHash,Ye=!!S.extensions,Bt=Bs;S.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Bt=n.toneMapping);let mn={shaderID:pe,shaderType:S.type,shaderName:S.name,vertexShader:wt,fragmentShader:ee,defines:S.defines,customVertexShaderID:he,customFragmentShaderID:Le,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:et,batchingColor:et&&k._colorsTexture!==null,instancing:We,instancingColor:We&&k.instanceColor!==null,instancingMorph:We&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Ma,alphaToCoverage:!!S.alphaToCoverage,map:Ot,matcap:ot,envMap:Gt,envMapMode:Gt&&se.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:jn,bumpMap:it,normalMap:st,displacementMap:d&&Oe,emissiveMap:It,normalMapObjectSpace:st&&S.normalMapType===Vm,normalMapTangentSpace:st&&S.normalMapType===hf,metalnessMap:Ne,roughnessMap:R,anisotropy:b,anisotropyMap:_e,clearcoat:B,clearcoatMap:Ee,clearcoatNormalMap:ct,clearcoatRoughnessMap:ce,dispersion:ne,iridescence:ae,iridescenceMap:Te,iridescenceThicknessMap:ze,sheen:Q,sheenColorMap:Be,sheenRoughnessMap:Ae,specularMap:rt,specularColorMap:je,specularIntensityMap:Ct,transmission:De,transmissionMap:U,thicknessMap:ge,gradientMap:Y,opaque:S.transparent===!1&&S.blending===ra&&S.alphaToCoverage===!1,alphaMap:ie,alphaTest:be,alphaHash:ye,combine:S.combine,mapUv:Ot&&_(S.map.channel),aoMapUv:O&&_(S.aoMap.channel),lightMapUv:jn&&_(S.lightMap.channel),bumpMapUv:it&&_(S.bumpMap.channel),normalMapUv:st&&_(S.normalMap.channel),displacementMapUv:Oe&&_(S.displacementMap.channel),emissiveMapUv:It&&_(S.emissiveMap.channel),metalnessMapUv:Ne&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:_e&&_(S.anisotropyMap.channel),clearcoatMapUv:Ee&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&_(S.sheenRoughnessMap.channel),specularMapUv:rt&&_(S.specularMap.channel),specularColorMapUv:je&&_(S.specularColorMap.channel),specularIntensityMapUv:Ct&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:ge&&_(S.thicknessMap.channel),alphaMapUv:ie&&_(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(st||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!j.attributes.uv&&(Ot||ie),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ke,skinning:k.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:qe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Ot&&S.map.isVideoTexture===!0&&lt.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:It&&S.emissiveMap.isVideoTexture===!0&&lt.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===us,flipSided:S.side===_n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ye&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&S.extensions.multiDraw===!0||et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return mn.vertexUv1s=l.has(1),mn.vertexUv2s=l.has(2),mn.vertexUv3s=l.has(3),l.clear(),mn}function u(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(M,S),w(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function g(S){let M=x[S.type],P;if(M){let $=Fi[M];P=pg.clone($.uniforms)}else P=S.uniforms;return P}function C(S,M){let P;for(let $=0,k=h.length;$<k;$++){let z=h[$];if(z.cacheKey===M){P=z,++P.usedTimes;break}}return P===void 0&&(P=new b_(n,M,S,r),h.push(P)),P}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:g,acquireProgram:C,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:L}}function E_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function T_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ip(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,d,p,x,_,m){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:_,group:m},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=x,u.renderOrder=f.renderOrder,u.z=_,u.group=m),e++,u}function o(f,d,p,x,_,m){let u=a(f,d,p,x,_,m);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):t.push(u)}function c(f,d,p,x,_,m){let u=a(f,d,p,x,_,m);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||T_),i.length>1&&i.sort(d||np),s.length>1&&s.sort(d||np)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function A_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ip,n.set(i,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function C_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ke};break;case"SpotLight":t={position:new D,direction:new D,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function R_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var P_=0;function I_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function L_(n){let e=new C_,t=R_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new bt,a=new bt;function o(l){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,x=0,_=0,m=0,u=0,y=0,w=0,g=0,C=0,A=0,T=0;l.sort(I_);for(let S=0,M=l.length;S<M;S++){let P=l[S],$=P.color,k=P.intensity,z=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=$.r*k,f+=$.g*k,d+=$.b*k;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(P.sh.coefficients[Z],k);T++}else if(P.isDirectionalLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let se=P.shadow,H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize=se.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=P.shadow.matrix,y++}i.directional[p]=Z,p++}else if(P.isSpotLight){let Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy($).multiplyScalar(k),Z.distance=z,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[_]=Z;let se=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,se.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[_]=se.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize=se.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=j,g++}_++}else if(P.isRectAreaLight){let Z=e.get(P);Z.color.copy($).multiplyScalar(k),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Z,m++}else if(P.isPointLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let se=P.shadow,H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize=se.mapSize,H.shadowCameraNear=se.camera.near,H.shadowCameraFar=se.camera.far,i.pointShadow[x]=H,i.pointShadowMap[x]=j,i.pointShadowMatrix[x]=P.shadow.matrix,w++}i.point[x]=Z,x++}else if(P.isHemisphereLight){let Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(k),Z.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[u]=Z,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==p||L.pointLength!==x||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==u||L.numDirectionalShadows!==y||L.numPointShadows!==w||L.numSpotShadows!==g||L.numSpotMaps!==C||L.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=x,i.hemi.length=u,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=g+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,L.directionalLength=p,L.pointLength=x,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=u,L.numDirectionalShadows=y,L.numPointShadows=w,L.numSpotShadows=g,L.numSpotMaps=C,L.numLightProbes=T,i.version=P_++)}function c(l,h){let f=0,d=0,p=0,x=0,_=0,m=h.matrixWorldInverse;for(let u=0,y=l.length;u<y;u++){let w=l[u];if(w.isDirectionalLight){let g=i.directional[f];g.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),f++}else if(w.isSpotLight){let g=i.spot[p];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),g.halfWidth.set(w.width*.5,0,0),g.halfHeight.set(0,w.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let g=i.hemi[_];g.direction.setFromMatrixPosition(w.matrixWorld),g.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function sp(n){let e=new L_(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function D_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sp(n),e.set(s,[o])):r>=a.length?(o=new sp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Fu=class extends Hi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ou=class extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`;function F_(n,e,t){let i=new uo,s=new Fe,r=new Fe,a=new Mt,o=new Fu({depthPacking:Hm}),c=new Ou,l={},h=t.maxTextureSize,f={[_i]:_n,[_n]:_i,[us]:us},d=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:U_,fragmentShader:N_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Yt;x.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ht(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gp;let u=this.type;this.render=function(A,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),$=n.state;$.setBlending(ks),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let k=u!==hs&&this.type===hs,z=u===hs&&this.type!==hs;for(let j=0,Z=A.length;j<Z;j++){let se=A[j],H=se.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let pe=H.getFrameExtents();if(s.multiply(pe),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,H.mapSize.y=r.y)),H.map===null||k===!0||z===!0){let we=this.type!==hs?{minFilter:An,magFilter:An}:{};H.map!==null&&H.map.dispose(),H.map=new gs(s.x,s.y,we),H.map.texture.name=se.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let ue=H.getViewportCount();for(let we=0;we<ue;we++){let qe=H.getViewport(we);a.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),$.viewport(a),H.updateMatrices(se,we),i=H.getFrustum(),g(T,L,H.camera,se,this.type)}H.isPointLightShadow!==!0&&this.type===hs&&y(H,L),H.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,P)};function y(A,T){let L=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gs(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,L,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,L,p,_,null)}function w(A,T,L,S){let M=null,P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?c:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let $=M.uuid,k=T.uuid,z=l[$];z===void 0&&(z={},l[$]=z);let j=z[k];j===void 0&&(j=M.clone(),z[k]=j,T.addEventListener("dispose",C)),M=j}if(M.visible=T.visible,M.wireframe=T.wireframe,S===hs?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let $=n.properties.get(M);$.light=L}return M}function g(A,T,L,S,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===hs)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let k=e.update(A),z=A.material;if(Array.isArray(z)){let j=k.groups;for(let Z=0,se=j.length;Z<se;Z++){let H=j[Z],pe=z[H.materialIndex];if(pe&&pe.visible){let ue=w(A,pe,S,M);A.onBeforeShadow(n,A,T,L,k,ue,H),n.renderBufferDirect(L,null,k,ue,A,H),A.onAfterShadow(n,A,T,L,k,ue,H)}}}else if(z.visible){let j=w(A,z,S,M);A.onBeforeShadow(n,A,T,L,k,j,null),n.renderBufferDirect(L,null,k,j,A,null),A.onAfterShadow(n,A,T,L,k,j,null)}}let $=A.children;for(let k=0,z=$.length;k<z;k++)g($[k],T,L,S,M)}function C(A){A.target.removeEventListener("dispose",C);for(let L in l){let S=l[L],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var O_={[Bh]:Hh,[Vh]:Wh,[Gh]:Xh,[ha]:$h,[Hh]:Bh,[Wh]:Vh,[Xh]:Gh,[$h]:ha};function z_(n,e){function t(){let U=!1,ge=new Mt,Y=null,ie=new Mt(0,0,0,0);return{setMask:function(be){Y!==be&&!U&&(n.colorMask(be,be,be,be),Y=be)},setLocked:function(be){U=be},setClear:function(be,ye,Ye,Bt,mn){mn===!0&&(be*=Bt,ye*=Bt,Ye*=Bt),ge.set(be,ye,Ye,Bt),ie.equals(ge)===!1&&(n.clearColor(be,ye,Ye,Bt),ie.copy(ge))},reset:function(){U=!1,Y=null,ie.set(-1,0,0,0)}}}function i(){let U=!1,ge=!1,Y=null,ie=null,be=null;return{setReversed:function(ye){if(ge!==ye){let Ye=e.get("EXT_clip_control");ge?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let Bt=be;be=null,this.setClear(Bt)}ge=ye},getReversed:function(){return ge},setTest:function(ye){ye?ve(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(ye){Y!==ye&&!U&&(n.depthMask(ye),Y=ye)},setFunc:function(ye){if(ge&&(ye=O_[ye]),ie!==ye){switch(ye){case Bh:n.depthFunc(n.NEVER);break;case Hh:n.depthFunc(n.ALWAYS);break;case Vh:n.depthFunc(n.LESS);break;case ha:n.depthFunc(n.LEQUAL);break;case Gh:n.depthFunc(n.EQUAL);break;case $h:n.depthFunc(n.GEQUAL);break;case Wh:n.depthFunc(n.GREATER);break;case Xh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=ye}},setLocked:function(ye){U=ye},setClear:function(ye){be!==ye&&(ge&&(ye=1-ye),n.clearDepth(ye),be=ye)},reset:function(){U=!1,Y=null,ie=null,be=null,ge=!1}}}function s(){let U=!1,ge=null,Y=null,ie=null,be=null,ye=null,Ye=null,Bt=null,mn=null;return{setTest:function(xt){U||(xt?ve(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(xt){ge!==xt&&!U&&(n.stencilMask(xt),ge=xt)},setFunc:function(xt,fi,is){(Y!==xt||ie!==fi||be!==is)&&(n.stencilFunc(xt,fi,is),Y=xt,ie=fi,be=is)},setOp:function(xt,fi,is){(ye!==xt||Ye!==fi||Bt!==is)&&(n.stencilOp(xt,fi,is),ye=xt,Ye=fi,Bt=is)},setLocked:function(xt){U=xt},setClear:function(xt){mn!==xt&&(n.clearStencil(xt),mn=xt)},reset:function(){U=!1,ge=null,Y=null,ie=null,be=null,ye=null,Ye=null,Bt=null,mn=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,p=[],x=null,_=!1,m=null,u=null,y=null,w=null,g=null,C=null,A=null,T=new Ke(0,0,0),L=0,S=!1,M=null,P=null,$=null,k=null,z=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,se=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(H)[1]),Z=se>=1):H.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Z=se>=2);let pe=null,ue={},we=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),wt=new Mt().fromArray(we),ee=new Mt().fromArray(qe);function he(U,ge,Y,ie){let be=new Uint8Array(4),ye=n.createTexture();n.bindTexture(U,ye),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<Y;Ye++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(ge+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return ye}let Le={};Le[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(ha),it(!1),st(cd),ve(n.CULL_FACE),O(ks);function ve(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ke(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function We(U,ge){return f[U]!==ge?(n.bindFramebuffer(U,ge),f[U]=ge,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ge),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function et(U,ge){let Y=p,ie=!1;if(U){Y=d.get(ge),Y===void 0&&(Y=[],d.set(ge,Y));let be=U.textures;if(Y.length!==be.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Ye=be.length;ye<Ye;ye++)Y[ye]=n.COLOR_ATTACHMENT0+ye;Y.length=be.length,ie=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ie=!0);ie&&n.drawBuffers(Y)}function Ot(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let ot={[cr]:n.FUNC_ADD,[pm]:n.FUNC_SUBTRACT,[mm]:n.FUNC_REVERSE_SUBTRACT};ot[gm]=n.MIN,ot[xm]=n.MAX;let Gt={[vm]:n.ZERO,[_m]:n.ONE,[ym]:n.SRC_COLOR,[zh]:n.SRC_ALPHA,[Tm]:n.SRC_ALPHA_SATURATE,[wm]:n.DST_COLOR,[bm]:n.DST_ALPHA,[Mm]:n.ONE_MINUS_SRC_COLOR,[kh]:n.ONE_MINUS_SRC_ALPHA,[Em]:n.ONE_MINUS_DST_COLOR,[Sm]:n.ONE_MINUS_DST_ALPHA,[Am]:n.CONSTANT_COLOR,[Cm]:n.ONE_MINUS_CONSTANT_COLOR,[Rm]:n.CONSTANT_ALPHA,[Pm]:n.ONE_MINUS_CONSTANT_ALPHA};function O(U,ge,Y,ie,be,ye,Ye,Bt,mn,xt){if(U===ks){_===!0&&(ke(n.BLEND),_=!1);return}if(_===!1&&(ve(n.BLEND),_=!0),U!==dm){if(U!==m||xt!==S){if((u!==cr||g!==cr)&&(n.blendEquation(n.FUNC_ADD),u=cr,g=cr),xt)switch(U){case ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case la:n.blendFunc(n.ONE,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case la:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,w=null,C=null,A=null,T.set(0,0,0),L=0,m=U,S=xt}return}be=be||ge,ye=ye||Y,Ye=Ye||ie,(ge!==u||be!==g)&&(n.blendEquationSeparate(ot[ge],ot[be]),u=ge,g=be),(Y!==y||ie!==w||ye!==C||Ye!==A)&&(n.blendFuncSeparate(Gt[Y],Gt[ie],Gt[ye],Gt[Ye]),y=Y,w=ie,C=ye,A=Ye),(Bt.equals(T)===!1||mn!==L)&&(n.blendColor(Bt.r,Bt.g,Bt.b,mn),T.copy(Bt),L=mn),m=U,S=!1}function jn(U,ge){U.side===us?ke(n.CULL_FACE):ve(n.CULL_FACE);let Y=U.side===_n;ge&&(Y=!Y),it(Y),U.blending===ra&&U.transparent===!1?O(ks):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ie=U.stencilWrite;o.setTest(ie),ie&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),It(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function st(U){U!==um?(ve(n.CULL_FACE),U!==P&&(U===cd?n.cullFace(n.BACK):U===fm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),P=U}function Oe(U){U!==$&&(Z&&n.lineWidth(U),$=U)}function It(U,ge,Y){U?(ve(n.POLYGON_OFFSET_FILL),(k!==ge||z!==Y)&&(n.polygonOffset(ge,Y),k=ge,z=Y)):ke(n.POLYGON_OFFSET_FILL)}function Ne(U){U?ve(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function R(U){U===void 0&&(U=n.TEXTURE0+j-1),pe!==U&&(n.activeTexture(U),pe=U)}function b(U,ge,Y){Y===void 0&&(pe===null?Y=n.TEXTURE0+j-1:Y=pe);let ie=ue[Y];ie===void 0&&(ie={type:void 0,texture:void 0},ue[Y]=ie),(ie.type!==U||ie.texture!==ge)&&(pe!==Y&&(n.activeTexture(Y),pe=Y),n.bindTexture(U,ge||Le[U]),ie.type=U,ie.texture=ge)}function B(){let U=ue[pe];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ne(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(U){wt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),wt.copy(U))}function Ae(U){ee.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ee.copy(U))}function rt(U,ge){let Y=l.get(ge);Y===void 0&&(Y=new WeakMap,l.set(ge,Y));let ie=Y.get(U);ie===void 0&&(ie=n.getUniformBlockIndex(ge,U.name),Y.set(U,ie))}function je(U,ge){let ie=l.get(ge).get(U);c.get(ge)!==ie&&(n.uniformBlockBinding(ge,ie,U.__bindingPointIndex),c.set(ge,ie))}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},pe=null,ue={},f={},d=new WeakMap,p=[],x=null,_=!1,m=null,u=null,y=null,w=null,g=null,C=null,A=null,T=new Ke(0,0,0),L=0,S=!1,M=null,P=null,$=null,k=null,z=null,wt.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:ke,bindFramebuffer:We,drawBuffers:et,useProgram:Ot,setBlending:O,setMaterial:jn,setFlipSided:it,setCullFace:st,setLineWidth:Oe,setPolygonOffset:It,setScissorTest:Ne,activeTexture:R,bindTexture:b,unbindTexture:B,compressedTexImage2D:ne,compressedTexImage3D:ae,texImage2D:Te,texImage3D:ze,updateUBOMapping:rt,uniformBlockBinding:je,texStorage2D:ct,texStorage3D:ce,texSubImage2D:Q,texSubImage3D:De,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ee,scissor:Be,viewport:Ae,reset:Ct}}function rp(n,e,t,i){let s=k_(i);switch(t){case bp:return n*e;case wp:return n*e;case Ep:return n*e*2;case vl:return n*e/s.components*s.byteLength;case of:return n*e/s.components*s.byteLength;case Tp:return n*e*2/s.components*s.byteLength;case cf:return n*e*2/s.components*s.byteLength;case Sp:return n*e*3/s.components*s.byteLength;case vi:return n*e*4/s.components*s.byteLength;case lf:return n*e*4/s.components*s.byteLength;case Bc:case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vc:case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kh:case Qh:return Math.max(n,16)*Math.max(e,8)/4;case Jh:case jh:return Math.max(n,8)*Math.max(e,8)/2;case eu:case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $c:case xu:case vu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ap:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yu:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k_(n){switch(n){case ms:case _p:return{byteLength:1,components:1};case co:case yp:case bo:return{byteLength:2,components:1};case rf:case af:return{byteLength:2,components:4};case fr:case sf:case fs:return{byteLength:4,components:1};case Mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function B_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,b){return p?new OffscreenCanvas(R,b):qc("canvas")}function _(R,b,B){let ne=1,ae=Ne(R);if((ae.width>B||ae.height>B)&&(ne=B/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(ne*ae.width),De=Math.floor(ne*ae.height);f===void 0&&(f=x(Q,De));let _e=b?x(Q,De):f;return _e.width=Q,_e.height=De,_e.getContext("2d").drawImage(R,0,0,Q,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Q+"x"+De+")."),_e}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function m(R){return R.generateMipmaps}function u(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,b,B,ne,ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=b;if(b===n.RED&&(B===n.FLOAT&&(Q=n.R32F),B===n.HALF_FLOAT&&(Q=n.R16F),B===n.UNSIGNED_BYTE&&(Q=n.R8)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Q=n.R8UI),B===n.UNSIGNED_SHORT&&(Q=n.R16UI),B===n.UNSIGNED_INT&&(Q=n.R32UI),B===n.BYTE&&(Q=n.R8I),B===n.SHORT&&(Q=n.R16I),B===n.INT&&(Q=n.R32I)),b===n.RG&&(B===n.FLOAT&&(Q=n.RG32F),B===n.HALF_FLOAT&&(Q=n.RG16F),B===n.UNSIGNED_BYTE&&(Q=n.RG8)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Q=n.RG8UI),B===n.UNSIGNED_SHORT&&(Q=n.RG16UI),B===n.UNSIGNED_INT&&(Q=n.RG32UI),B===n.BYTE&&(Q=n.RG8I),B===n.SHORT&&(Q=n.RG16I),B===n.INT&&(Q=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),B===n.UNSIGNED_INT&&(Q=n.RGB32UI),B===n.BYTE&&(Q=n.RGB8I),B===n.SHORT&&(Q=n.RGB16I),B===n.INT&&(Q=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),B===n.UNSIGNED_INT&&(Q=n.RGBA32UI),B===n.BYTE&&(Q=n.RGBA8I),B===n.SHORT&&(Q=n.RGBA16I),B===n.INT&&(Q=n.RGBA32I)),b===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),b===n.RGBA){let De=ae?_l:lt.getTransfer(ne);B===n.FLOAT&&(Q=n.RGBA32F),B===n.HALF_FLOAT&&(Q=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Q=De===_t?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(R,b){let B;return R?b===null||b===fr||b===da?B=n.DEPTH24_STENCIL8:b===fs?B=n.DEPTH32F_STENCIL8:b===co&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fr||b===da?B=n.DEPTH_COMPONENT24:b===fs?B=n.DEPTH_COMPONENT32F:b===co&&(B=n.DEPTH_COMPONENT16),B}function C(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==An&&R.minFilter!==zi?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){let b=R.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function T(R){let b=R.target;b.removeEventListener("dispose",T),M(b)}function L(R){let b=i.get(R);if(b.__webglInit===void 0)return;let B=R.source,ne=d.get(B);if(ne){let ae=ne[b.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(R),Object.keys(ne).length===0&&d.delete(B)}i.remove(R)}function S(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let B=R.source,ne=d.get(B);delete ne[b.__cacheKey],a.memory.textures--}function M(R){let b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ae=0;ae<b.__webglFramebuffer[ne].length;ae++)n.deleteFramebuffer(b.__webglFramebuffer[ne][ae]);else n.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)n.deleteFramebuffer(b.__webglFramebuffer[ne]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=R.textures;for(let ne=0,ae=B.length;ne<ae;ne++){let Q=i.get(B[ne]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(B[ne])}i.remove(R)}let P=0;function $(){P=0}function k(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function j(R,b){let B=i.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){let ne=R.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(B,R,b);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function Z(R,b){let B=i.get(R);if(R.version>0&&B.__version!==R.version){ee(B,R,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function se(R,b){let B=i.get(R);if(R.version>0&&B.__version!==R.version){ee(B,R,b);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function H(R,b){let B=i.get(R);if(R.version>0&&B.__version!==R.version){he(B,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}let pe={[ki]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[Zh]:n.MIRRORED_REPEAT},ue={[An]:n.NEAREST,[km]:n.NEAREST_MIPMAP_NEAREST,[dc]:n.NEAREST_MIPMAP_LINEAR,[zi]:n.LINEAR,[rh]:n.LINEAR_MIPMAP_NEAREST,[ur]:n.LINEAR_MIPMAP_LINEAR},we={[Gm]:n.NEVER,[Zm]:n.ALWAYS,[$m]:n.LESS,[Cp]:n.LEQUAL,[Wm]:n.EQUAL,[Ym]:n.GEQUAL,[Xm]:n.GREATER,[qm]:n.NOTEQUAL};function qe(R,b){if(b.type===fs&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===zi||b.magFilter===rh||b.magFilter===dc||b.magFilter===ur||b.minFilter===zi||b.minFilter===rh||b.minFilter===dc||b.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,pe[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,pe[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,pe[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ue[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,we[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==dc&&b.minFilter!==ur||b.type===fs&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function wt(R,b){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));let ne=b.source,ae=d.get(ne);ae===void 0&&(ae={},d.set(ne,ae));let Q=z(b);if(Q!==R.__cacheKey){ae[Q]===void 0&&(ae[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ae[Q].usedTimes++;let De=ae[R.__cacheKey];De!==void 0&&(ae[R.__cacheKey].usedTimes--,De.usedTimes===0&&S(b)),R.__cacheKey=Q,R.__webglTexture=ae[Q].texture}return B}function ee(R,b,B){let ne=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=n.TEXTURE_3D);let ae=wt(R,b),Q=b.source;t.bindTexture(ne,R.__webglTexture,n.TEXTURE0+B);let De=i.get(Q);if(Q.version!==De.__version||ae===!0){t.activeTexture(n.TEXTURE0+B);let _e=lt.getPrimaries(lt.workingColorSpace),Ee=b.colorSpace===Os?null:lt.getPrimaries(b.colorSpace),ct=b.colorSpace===Os||_e===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let ce=_(b.image,!1,s.maxTextureSize);ce=It(b,ce);let Te=r.convert(b.format,b.colorSpace),ze=r.convert(b.type),Be=w(b.internalFormat,Te,ze,b.colorSpace,b.isVideoTexture);qe(ne,b);let Ae,rt=b.mipmaps,je=b.isVideoTexture!==!0,Ct=De.__version===void 0||ae===!0,U=Q.dataReady,ge=C(b,ce);if(b.isDepthTexture)Be=g(b.format===pa,b.type),Ct&&(je?t.texStorage2D(n.TEXTURE_2D,1,Be,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Be,ce.width,ce.height,0,Te,ze,null));else if(b.isDataTexture)if(rt.length>0){je&&Ct&&t.texStorage2D(n.TEXTURE_2D,ge,Be,rt[0].width,rt[0].height);for(let Y=0,ie=rt.length;Y<ie;Y++)Ae=rt[Y],je?U&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,Te,ze,Ae.data):t.texImage2D(n.TEXTURE_2D,Y,Be,Ae.width,Ae.height,0,Te,ze,Ae.data);b.generateMipmaps=!1}else je?(Ct&&t.texStorage2D(n.TEXTURE_2D,ge,Be,ce.width,ce.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce.width,ce.height,Te,ze,ce.data)):t.texImage2D(n.TEXTURE_2D,0,Be,ce.width,ce.height,0,Te,ze,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){je&&Ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Be,rt[0].width,rt[0].height,ce.depth);for(let Y=0,ie=rt.length;Y<ie;Y++)if(Ae=rt[Y],b.format!==vi)if(Te!==null)if(je){if(U)if(b.layerUpdates.size>0){let be=rp(Ae.width,Ae.height,b.format,b.type);for(let ye of b.layerUpdates){let Ye=Ae.data.subarray(ye*be/Ae.data.BYTES_PER_ELEMENT,(ye+1)*be/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ye,Ae.width,Ae.height,1,Te,Ye)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Ae.width,Ae.height,ce.depth,Te,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Be,Ae.width,Ae.height,ce.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Ae.width,Ae.height,ce.depth,Te,ze,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,Be,Ae.width,Ae.height,ce.depth,0,Te,ze,Ae.data)}else{je&&Ct&&t.texStorage2D(n.TEXTURE_2D,ge,Be,rt[0].width,rt[0].height);for(let Y=0,ie=rt.length;Y<ie;Y++)Ae=rt[Y],b.format!==vi?Te!==null?je?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,Be,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?U&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,Te,ze,Ae.data):t.texImage2D(n.TEXTURE_2D,Y,Be,Ae.width,Ae.height,0,Te,ze,Ae.data)}else if(b.isDataArrayTexture)if(je){if(Ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Be,ce.width,ce.height,ce.depth),U)if(b.layerUpdates.size>0){let Y=rp(ce.width,ce.height,b.format,b.type);for(let ie of b.layerUpdates){let be=ce.data.subarray(ie*Y/ce.data.BYTES_PER_ELEMENT,(ie+1)*Y/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,Te,ze,be)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Te,ze,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,ce.width,ce.height,ce.depth,0,Te,ze,ce.data);else if(b.isData3DTexture)je?(Ct&&t.texStorage3D(n.TEXTURE_3D,ge,Be,ce.width,ce.height,ce.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Te,ze,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Be,ce.width,ce.height,ce.depth,0,Te,ze,ce.data);else if(b.isFramebufferTexture){if(Ct)if(je)t.texStorage2D(n.TEXTURE_2D,ge,Be,ce.width,ce.height);else{let Y=ce.width,ie=ce.height;for(let be=0;be<ge;be++)t.texImage2D(n.TEXTURE_2D,be,Be,Y,ie,0,Te,ze,null),Y>>=1,ie>>=1}}else if(rt.length>0){if(je&&Ct){let Y=Ne(rt[0]);t.texStorage2D(n.TEXTURE_2D,ge,Be,Y.width,Y.height)}for(let Y=0,ie=rt.length;Y<ie;Y++)Ae=rt[Y],je?U&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Te,ze,Ae):t.texImage2D(n.TEXTURE_2D,Y,Be,Te,ze,Ae);b.generateMipmaps=!1}else if(je){if(Ct){let Y=Ne(ce);t.texStorage2D(n.TEXTURE_2D,ge,Be,Y.width,Y.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,ze,ce)}else t.texImage2D(n.TEXTURE_2D,0,Be,Te,ze,ce);m(b)&&u(ne),De.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function he(R,b,B){if(b.image.length!==6)return;let ne=wt(R,b),ae=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let Q=i.get(ae);if(ae.version!==Q.__version||ne===!0){t.activeTexture(n.TEXTURE0+B);let De=lt.getPrimaries(lt.workingColorSpace),_e=b.colorSpace===Os?null:lt.getPrimaries(b.colorSpace),Ee=b.colorSpace===Os||De===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ct=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,Te=[];for(let ie=0;ie<6;ie++)!ct&&!ce?Te[ie]=_(b.image[ie],!0,s.maxCubemapSize):Te[ie]=ce?b.image[ie].image:b.image[ie],Te[ie]=It(b,Te[ie]);let ze=Te[0],Be=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),rt=w(b.internalFormat,Be,Ae,b.colorSpace),je=b.isVideoTexture!==!0,Ct=Q.__version===void 0||ne===!0,U=ae.dataReady,ge=C(b,ze);qe(n.TEXTURE_CUBE_MAP,b);let Y;if(ct){je&&Ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,rt,ze.width,ze.height);for(let ie=0;ie<6;ie++){Y=Te[ie].mipmaps;for(let be=0;be<Y.length;be++){let ye=Y[be];b.format!==vi?Be!==null?je?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,ye.width,ye.height,Be,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,rt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,ye.width,ye.height,Be,Ae,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,rt,ye.width,ye.height,0,Be,Ae,ye.data)}}}else{if(Y=b.mipmaps,je&&Ct){Y.length>0&&ge++;let ie=Ne(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,rt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Te[ie].width,Te[ie].height,Be,Ae,Te[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,rt,Te[ie].width,Te[ie].height,0,Be,Ae,Te[ie].data);for(let be=0;be<Y.length;be++){let Ye=Y[be].image[ie].image;je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,Ye.width,Ye.height,Be,Ae,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,rt,Ye.width,Ye.height,0,Be,Ae,Ye.data)}}else{je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Be,Ae,Te[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,rt,Be,Ae,Te[ie]);for(let be=0;be<Y.length;be++){let ye=Y[be];je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,Be,Ae,ye.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,rt,Be,Ae,ye.image[ie])}}}m(b)&&u(n.TEXTURE_CUBE_MAP),Q.__version=ae.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Le(R,b,B,ne,ae,Q){let De=r.convert(B.format,B.colorSpace),_e=r.convert(B.type),Ee=w(B.internalFormat,De,_e,B.colorSpace),ct=i.get(b),ce=i.get(B);if(ce.__renderTarget=b,!ct.__hasExternalTextures){let Te=Math.max(1,b.width>>Q),ze=Math.max(1,b.height>>Q);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,Q,Ee,Te,ze,b.depth,0,De,_e,null):t.texImage2D(ae,Q,Ee,Te,ze,0,De,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),st(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ae,ce.__webglTexture,0,it(b)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ae,ce.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(R,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let ne=b.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,Q=g(b.stencilBuffer,ae),De=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=it(b);st(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,Q,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,R)}else{let ne=b.textures;for(let ae=0;ae<ne.length;ae++){let Q=ne[ae],De=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),Ee=w(Q.internalFormat,De,_e,Q.colorSpace),ct=it(b);B&&st(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Ee,b.width,b.height):st(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,Ee,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(b.depthTexture);ne.__renderTarget=b,(!ne.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);let ae=ne.__webglTexture,Q=it(b);if(b.depthTexture.format===aa)st(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(b.depthTexture.format===pa)st(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function We(R){let b=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=ne}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ke(b.__webglFramebuffer,R)}else if(B){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=n.createRenderbuffer(),ve(b.__webglDepthbuffer[ne],R,!1);else{let ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ve(b.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(R,b,B){let ne=i.get(R);b!==void 0&&Le(ne.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&We(R)}function Ot(R){let b=R.texture,B=i.get(R),ne=i.get(b);R.addEventListener("dispose",T);let ae=R.textures,Q=R.isWebGLCubeRenderTarget===!0,De=ae.length>1;if(De||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=b.version,a.memory.textures++),Q){B.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[_e]=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)B.__webglFramebuffer[_e][Ee]=n.createFramebuffer()}else B.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let _e=0;_e<b.mipmaps.length;_e++)B.__webglFramebuffer[_e]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(De)for(let _e=0,Ee=ae.length;_e<Ee;_e++){let ct=i.get(ae[_e]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&st(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let _e=0;_e<ae.length;_e++){let Ee=ae[_e];B.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[_e]);let ct=r.convert(Ee.format,Ee.colorSpace),ce=r.convert(Ee.type),Te=w(Ee.internalFormat,ct,ce,Ee.colorSpace,R.isXRRenderTarget===!0),ze=it(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Te,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,B.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),qe(n.TEXTURE_CUBE_MAP,b);for(let _e=0;_e<6;_e++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)Le(B.__webglFramebuffer[_e][Ee],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ee);else Le(B.__webglFramebuffer[_e],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(b)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let _e=0,Ee=ae.length;_e<Ee;_e++){let ct=ae[_e],ce=i.get(ct);t.bindTexture(n.TEXTURE_2D,ce.__webglTexture),qe(n.TEXTURE_2D,ct),Le(B.__webglFramebuffer,R,ct,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,0),m(ct)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_e=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,ne.__webglTexture),qe(_e,b),b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)Le(B.__webglFramebuffer[Ee],R,b,n.COLOR_ATTACHMENT0,_e,Ee);else Le(B.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,_e,0);m(b)&&u(_e),t.unbindTexture()}R.depthBuffer&&We(R)}function ot(R){let b=R.textures;for(let B=0,ne=b.length;B<ne;B++){let ae=b[B];if(m(ae)){let Q=y(R),De=i.get(ae).__webglTexture;t.bindTexture(Q,De),u(Q),t.unbindTexture()}}}let Gt=[],O=[];function jn(R){if(R.samples>0){if(st(R)===!1){let b=R.textures,B=R.width,ne=R.height,ae=n.COLOR_BUFFER_BIT,Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(R),_e=b.length>1;if(_e)for(let Ee=0;Ee<b.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ee=0;Ee<b.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ee]);let ct=i.get(b[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,B,ne,0,0,B,ne,ae,n.NEAREST),c===!0&&(Gt.length=0,O.length=0,Gt.push(n.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Gt.push(Q),O.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Ee=0;Ee<b.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ee]);let ct=i.get(b[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,ct,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function it(R){return Math.min(s.maxSamples,R.samples)}function st(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Oe(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function It(R,b){let B=R.colorSpace,ne=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Ma&&B!==Os&&(lt.getTransfer(B)===_t?(ne!==vi||ae!==ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=$,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=se,this.setTextureCube=H,this.rebindTextures=et,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=jn,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=st}function H_(n,e){function t(i,s=Os){let r,a=lt.getTransfer(s);if(i===ms)return n.UNSIGNED_BYTE;if(i===rf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===af)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_p)return n.BYTE;if(i===yp)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===sf)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===fs)return n.FLOAT;if(i===bo)return n.HALF_FLOAT;if(i===bp)return n.ALPHA;if(i===Sp)return n.RGB;if(i===vi)return n.RGBA;if(i===wp)return n.LUMINANCE;if(i===Ep)return n.LUMINANCE_ALPHA;if(i===aa)return n.DEPTH_COMPONENT;if(i===pa)return n.DEPTH_STENCIL;if(i===vl)return n.RED;if(i===of)return n.RED_INTEGER;if(i===Tp)return n.RG;if(i===cf)return n.RG_INTEGER;if(i===lf)return n.RGBA_INTEGER;if(i===Bc||i===Hc||i===Vc||i===Gc)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jh||i===Kh||i===jh||i===Qh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eu||i===tu||i===nu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eu||i===tu)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===iu||i===su||i===ru||i===au||i===ou||i===cu||i===lu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===iu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===su)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ru)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===au)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ou)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===du)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$c||i===xu||i===vu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$c)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ap||i===_u||i===yu||i===Mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===da?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var zu=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Se=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},V_={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),u=this._getHandJoint(l,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Se;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new On,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vi({vertexShader:G_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Vs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,x=null,_=new ku,m=t.getContextAttributes(),u=null,y=null,w=[],g=[],C=new Fe,A=null,T=new vn;T.viewport=new Mt;let L=new vn;L.viewport=new Mt;let S=[T,L],M=new zu,P=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let he=w[ee];return he===void 0&&(he=new oo,w[ee]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ee){let he=w[ee];return he===void 0&&(he=new oo,w[ee]=he),he.getGripSpace()},this.getHand=function(ee){let he=w[ee];return he===void 0&&(he=new oo,w[ee]=he),he.getHandSpace()};function k(ee){let he=g.indexOf(ee.inputSource);if(he===-1)return;let Le=w[he];Le!==void 0&&(Le.update(ee.inputSource,ee.frame,l||a),Le.dispatchEvent({type:ee.type,data:ee.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let ee=0;ee<w.length;ee++){let he=g[ee];he!==null&&(g[ee]=null,w[ee].disconnect(he))}P=null,$=null,_.reset(),e.setRenderTarget(u),p=null,d=null,f=null,s=null,y=null,wt.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let he={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new gs(p.framebufferWidth,p.framebufferHeight,{format:vi,type:ms,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let he=null,Le=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=m.stencil?pa:aa,Le=m.stencil?da:fr);let ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gs(d.textureWidth,d.textureHeight,{format:vi,type:ms,depthTexture:new nl(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(ee){for(let he=0;he<ee.removed.length;he++){let Le=ee.removed[he],ve=g.indexOf(Le);ve>=0&&(g[ve]=null,w[ve].disconnect(Le))}for(let he=0;he<ee.added.length;he++){let Le=ee.added[he],ve=g.indexOf(Le);if(ve===-1){for(let We=0;We<w.length;We++)if(We>=g.length){g.push(Le),ve=We;break}else if(g[We]===null){g[We]=Le,ve=We;break}if(ve===-1)break}let ke=w[ve];ke&&ke.connect(Le)}}let Z=new D,se=new D;function H(ee,he,Le){Z.setFromMatrixPosition(he.matrixWorld),se.setFromMatrixPosition(Le.matrixWorld);let ve=Z.distanceTo(se),ke=he.projectionMatrix.elements,We=Le.projectionMatrix.elements,et=ke[14]/(ke[10]-1),Ot=ke[14]/(ke[10]+1),ot=(ke[9]+1)/ke[5],Gt=(ke[9]-1)/ke[5],O=(ke[8]-1)/ke[0],jn=(We[8]+1)/We[0],it=et*O,st=et*jn,Oe=ve/(-O+jn),It=Oe*-O;if(he.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(It),ee.translateZ(Oe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ke[10]===-1)ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let Ne=et+Oe,R=Ot+Oe,b=it-It,B=st+(ve-It),ne=ot*Ot/R*Ne,ae=Gt*Ot/R*Ne;ee.projectionMatrix.makePerspective(b,B,ne,ae,Ne,R),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function pe(ee,he){he===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(he.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let he=ee.near,Le=ee.far;_.texture!==null&&(_.depthNear>0&&(he=_.depthNear),_.depthFar>0&&(Le=_.depthFar)),M.near=L.near=T.near=he,M.far=L.far=T.far=Le,(P!==M.near||$!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,$=M.far),T.layers.mask=ee.layers.mask|2,L.layers.mask=ee.layers.mask|4,M.layers.mask=T.layers.mask|L.layers.mask;let ve=ee.parent,ke=M.cameras;pe(M,ve);for(let We=0;We<ke.length;We++)pe(ke[We],ve);ke.length===2?H(M,T,L):M.projectionMatrix.copy(T.projectionMatrix),ue(ee,M,ve)};function ue(ee,he,Le){Le===null?ee.matrix.copy(he.matrixWorld):(ee.matrix.copy(Le.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(he.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=wu*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let we=null;function qe(ee,he){if(h=he.getViewerPose(l||a),x=he,h!==null){let Le=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ve=!1;Le.length!==M.cameras.length&&(M.cameras.length=0,ve=!0);for(let We=0;We<Le.length;We++){let et=Le[We],Ot=null;if(p!==null)Ot=p.getViewport(et);else{let Gt=f.getViewSubImage(d,et);Ot=Gt.viewport,We===0&&(e.setRenderTargetTextures(y,Gt.colorTexture,d.ignoreDepthValues?void 0:Gt.depthStencilTexture),e.setRenderTarget(y))}let ot=S[We];ot===void 0&&(ot=new vn,ot.layers.enable(We),ot.viewport=new Mt,S[We]=ot),ot.matrix.fromArray(et.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(et.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),We===0&&(M.matrix.copy(ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ve===!0&&M.cameras.push(ot)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")){let We=f.getDepthInformation(Le[0]);We&&We.isValid&&We.texture&&_.init(e,We,s.renderState)}}for(let Le=0;Le<w.length;Le++){let ve=g[Le],ke=w[Le];ve!==null&&ke!==void 0&&ke.update(ve,he,l||a)}we&&we(ee,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),x=null}let wt=new Lp;wt.setAnimationLoop(qe),this.setAnimationLoop=function(ee){we=ee},this.dispose=function(){}}},ar=new Bi,W_=new bt;function X_(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Ip(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,y,w,g){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,g)):u.isMeshMatcapMaterial?(r(m,u),x(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,y,w):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===_n&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===_n&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=e.get(u),w=y.envMap,g=y.envMapRotation;w&&(m.envMap.value=w,ar.copy(g),ar.x*=-1,ar.y*=-1,ar.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),m.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(ar)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,y,w){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=w*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===_n&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){let y=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function q_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){let g=w.program;i.uniformBlockBinding(y,g)}function l(y,w){let g=s[y.id];g===void 0&&(x(y),g=h(y),s[y.id]=g,y.addEventListener("dispose",m));let C=w.program;i.updateUBOMapping(y,C);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){let w=f();y.__bindingPointIndex=w;let g=n.createBuffer(),C=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,g),g}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let w=s[y.id],g=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,T=g.length;A<T;A++){let L=Array.isArray(g[A])?g[A]:[g[A]];for(let S=0,M=L.length;S<M;S++){let P=L[S];if(p(P,A,S,C)===!0){let $=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],z=0;for(let j=0;j<k.length;j++){let Z=k[j],se=_(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,$+z,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,z),z+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,w,g,C){let A=y.value,T=w+"_"+g;if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:C[T]=A.clone(),!0;{let L=C[T];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return C[T]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function x(y){let w=y.uniforms,g=0,C=16;for(let T=0,L=w.length;T<L;T++){let S=Array.isArray(w[T])?w[T]:[w[T]];for(let M=0,P=S.length;M<P;M++){let $=S[M],k=Array.isArray($.value)?$.value:[$.value];for(let z=0,j=k.length;z<j;z++){let Z=k[z],se=_(Z),H=g%C,pe=H%se.boundary,ue=H+pe;g+=pe,ue!==0&&C-ue<se.storage&&(g+=C-ue),$.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=g,g+=se.storage}}}let A=g%C;return A>0&&(g+=C-A),y.__size=g,y.__cache={},this}function _(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function m(y){let w=y.target;w.removeEventListener("dispose",m);let g=a.indexOf(w.__bindingPointIndex);a.splice(g,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var il=class{constructor(e={}){let{canvas:t=Km(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),_=new Int32Array(4),m=null,u=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=En,this.toneMapping=Bs,this.toneMappingExposure=1;let g=this,C=!1,A=0,T=0,L=null,S=-1,M=null,P=new Mt,$=new Mt,k=null,z=new Ke(0),j=0,Z=t.width,se=t.height,H=1,pe=null,ue=null,we=new Mt(0,0,Z,se),qe=new Mt(0,0,Z,se),wt=!1,ee=new uo,he=!1,Le=!1,ve=new bt,ke=new bt,We=new D,et=new Mt,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function Gt(){return L===null?H:1}let O=i;function jn(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){let N="webgl2";if(O=jn(N,E),O===null)throw jn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,st,Oe,It,Ne,R,b,B,ne,ae,Q,De,_e,Ee,ct,ce,Te,ze,Be,Ae,rt,je,Ct,U;function ge(){it=new lv(O),it.init(),je=new H_(O,it),st=new iv(O,it,e,je),Oe=new z_(O,it),st.reverseDepthBuffer&&d&&Oe.buffers.depth.setReversed(!0),It=new fv(O),Ne=new E_,R=new B_(O,it,Oe,Ne,st,je,It),b=new rv(g),B=new cv(g),ne=new _g(O),Ct=new tv(O,ne),ae=new hv(O,ne,It,Ct),Q=new pv(O,ae,ne,It),Be=new dv(O,st,R),ce=new sv(Ne),De=new w_(g,b,B,it,st,Ct,ce),_e=new X_(g,Ne),Ee=new A_,ct=new D_(it),ze=new ev(g,b,B,Oe,Q,p,c),Te=new F_(g,Q,st),U=new q_(O,It,st,Oe),Ae=new nv(O,it,It),rt=new uv(O,it,It),It.programs=De.programs,g.capabilities=st,g.extensions=it,g.properties=Ne,g.renderLists=Ee,g.shadowMap=Te,g.state=Oe,g.info=It}ge();let Y=new Bu(g,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(Z,se,!1))},this.getSize=function(E){return E.set(Z,se)},this.setSize=function(E,N,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,se=N,t.width=Math.floor(E*H),t.height=Math.floor(N*H),V===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(Z*H,se*H).floor()},this.setDrawingBufferSize=function(E,N,V){Z=E,se=N,H=V,t.width=Math.floor(E*V),t.height=Math.floor(N*V),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,N,V,G){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,N,V,G),Oe.viewport(P.copy(we).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,N,V,G){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,N,V,G),Oe.scissor($.copy(qe).multiplyScalar(H).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(E){Oe.setScissorTest(wt=E)},this.setOpaqueSort=function(E){pe=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(E=!0,N=!0,V=!0){let G=0;if(E){let F=!1;if(L!==null){let le=L.texture.format;F=le===lf||le===cf||le===of}if(F){let le=L.texture.type,Me=le===ms||le===fr||le===co||le===da||le===rf||le===af,Re=ze.getClearColor(),Pe=ze.getClearAlpha(),Ge=Re.r,Ze=Re.g,Ie=Re.b;Me?(x[0]=Ge,x[1]=Ze,x[2]=Ie,x[3]=Pe,O.clearBufferuiv(O.COLOR,0,x)):(_[0]=Ge,_[1]=Ze,_[2]=Ie,_[3]=Pe,O.clearBufferiv(O.COLOR,0,_))}else G|=O.COLOR_BUFFER_BIT}N&&(G|=O.DEPTH_BUFFER_BIT),V&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ee.dispose(),ct.dispose(),Ne.dispose(),b.dispose(),B.dispose(),Q.dispose(),Ct.dispose(),U.dispose(),De.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ed),Y.removeEventListener("sessionend",td),er.stop()};function ie(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=It.autoReset,N=Te.enabled,V=Te.autoUpdate,G=Te.needsUpdate,F=Te.type;ge(),It.autoReset=E,Te.enabled=N,Te.autoUpdate=V,Te.needsUpdate=G,Te.type=F}function ye(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){let N=E.target;N.removeEventListener("dispose",Ye),Bt(N)}function Bt(E){mn(E),Ne.remove(E)}function mn(E){let N=Ne.get(E).programs;N!==void 0&&(N.forEach(function(V){De.releaseProgram(V)}),E.isShaderMaterial&&De.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,V,G,F,le){N===null&&(N=Ot);let Me=F.isMesh&&F.matrixWorld.determinant()<0,Re=cm(E,N,V,G,F);Oe.setMaterial(G,Me);let Pe=V.index,Ge=1;if(G.wireframe===!0){if(Pe=ae.getWireframeAttribute(V),Pe===void 0)return;Ge=2}let Ze=V.drawRange,Ie=V.attributes.position,ut=Ze.start*Ge,Rt=(Ze.start+Ze.count)*Ge;le!==null&&(ut=Math.max(ut,le.start*Ge),Rt=Math.min(Rt,(le.start+le.count)*Ge)),Pe!==null?(ut=Math.max(ut,0),Rt=Math.min(Rt,Pe.count)):Ie!=null&&(ut=Math.max(ut,0),Rt=Math.min(Rt,Ie.count));let Lt=Rt-ut;if(Lt<0||Lt===1/0)return;Ct.setup(F,G,Re,V,Pe);let Fn,pt=Ae;if(Pe!==null&&(Fn=ne.get(Pe),pt=rt,pt.setIndex(Fn)),F.isMesh)G.wireframe===!0?(Oe.setLineWidth(G.wireframeLinewidth*Gt()),pt.setMode(O.LINES)):pt.setMode(O.TRIANGLES);else if(F.isLine){let Ue=G.linewidth;Ue===void 0&&(Ue=1),Oe.setLineWidth(Ue*Gt()),F.isLineSegments?pt.setMode(O.LINES):F.isLineLoop?pt.setMode(O.LINE_LOOP):pt.setMode(O.LINE_STRIP)}else F.isPoints?pt.setMode(O.POINTS):F.isSprite&&pt.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)pt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))pt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ue=F._multiDrawStarts,ss=F._multiDrawCounts,mt=F._multiDrawCount,di=Pe?ne.get(Pe).bytesPerElement:1,kr=Ne.get(G).currentProgram.getUniforms();for(let Wn=0;Wn<mt;Wn++)kr.setValue(O,"_gl_DrawID",Wn),pt.render(Ue[Wn]/di,ss[Wn])}else if(F.isInstancedMesh)pt.renderInstances(ut,Lt,F.count);else if(V.isInstancedBufferGeometry){let Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ss=Math.min(V.instanceCount,Ue);pt.renderInstances(ut,Lt,ss)}else pt.render(ut,Lt)};function xt(E,N,V){E.transparent===!0&&E.side===us&&E.forceSinglePass===!1?(E.side=_n,E.needsUpdate=!0,fc(E,N,V),E.side=_i,E.needsUpdate=!0,fc(E,N,V),E.side=us):fc(E,N,V)}this.compile=function(E,N,V=null){V===null&&(V=E),u=ct.get(V),u.init(N),w.push(u),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),E!==V&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let G=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let le=F.material;if(le)if(Array.isArray(le))for(let Me=0;Me<le.length;Me++){let Re=le[Me];xt(Re,V,F),G.add(Re)}else xt(le,V,F),G.add(le)}),w.pop(),u=null,G},this.compileAsync=function(E,N,V=null){let G=this.compile(E,N,V);return new Promise(F=>{function le(){if(G.forEach(function(Me){Ne.get(Me).currentProgram.isReady()&&G.delete(Me)}),G.size===0){F(E);return}setTimeout(le,10)}it.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let fi=null;function is(E){fi&&fi(E)}function ed(){er.stop()}function td(){er.start()}let er=new Lp;er.setAnimationLoop(is),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(E){fi=E,Y.setAnimationLoop(E),E===null?er.stop():er.start()},Y.addEventListener("sessionstart",ed),Y.addEventListener("sessionend",td),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(g,E,N,L),u=ct.get(E,w.length),u.init(N),w.push(u),ke.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ee.setFromProjectionMatrix(ke),Le=this.localClippingEnabled,he=ce.init(this.clippingPlanes,Le),m=Ee.get(E,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){let le=g.xr.getDepthSensingMesh();le!==null&&sh(le,N,-1/0,g.sortObjects)}sh(E,N,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(pe,ue),ot=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ot&&ze.addToRenderList(m,E),this.info.render.frame++,he===!0&&ce.beginShadows();let V=u.state.shadowsArray;Te.render(V,E,N),he===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(u.setupLights(),N.isArrayCamera){let le=N.cameras;if(F.length>0)for(let Me=0,Re=le.length;Me<Re;Me++){let Pe=le[Me];id(G,F,E,Pe)}ot&&ze.render(E);for(let Me=0,Re=le.length;Me<Re;Me++){let Pe=le[Me];nd(m,E,Pe,Pe.viewport)}}else F.length>0&&id(G,F,E,N),ot&&ze.render(E),nd(m,E,N);L!==null&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(g,E,N),Ct.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(u=w[w.length-1],he===!0&&ce.setGlobalState(g.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function sh(E,N,V,G){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ee.intersectsSprite(E)){G&&et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ke);let Me=Q.update(E),Re=E.material;Re.visible&&m.push(E,Me,Re,V,et.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ee.intersectsObject(E))){let Me=Q.update(E),Re=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),et.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),et.copy(Me.boundingSphere.center)),et.applyMatrix4(E.matrixWorld).applyMatrix4(ke)),Array.isArray(Re)){let Pe=Me.groups;for(let Ge=0,Ze=Pe.length;Ge<Ze;Ge++){let Ie=Pe[Ge],ut=Re[Ie.materialIndex];ut&&ut.visible&&m.push(E,Me,ut,V,et.z,Ie)}}else Re.visible&&m.push(E,Me,Re,V,et.z,null)}}let le=E.children;for(let Me=0,Re=le.length;Me<Re;Me++)sh(le[Me],N,V,G)}function nd(E,N,V,G){let F=E.opaque,le=E.transmissive,Me=E.transparent;u.setupLightsView(V),he===!0&&ce.setGlobalState(g.clippingPlanes,V),G&&Oe.viewport(P.copy(G)),F.length>0&&uc(F,N,V),le.length>0&&uc(le,N,V),Me.length>0&&uc(Me,N,V),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function id(E,N,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new gs(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?bo:ms,minFilter:ur,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let le=u.state.transmissionRenderTarget[G.id],Me=G.viewport||P;le.setSize(Me.z,Me.w);let Re=g.getRenderTarget();g.setRenderTarget(le),g.getClearColor(z),j=g.getClearAlpha(),j<1&&g.setClearColor(16777215,.5),g.clear(),ot&&ze.render(V);let Pe=g.toneMapping;g.toneMapping=Bs;let Ge=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),he===!0&&ce.setGlobalState(g.clippingPlanes,G),uc(E,V,G),R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ie=0,ut=N.length;Ie<ut;Ie++){let Rt=N[Ie],Lt=Rt.object,Fn=Rt.geometry,pt=Rt.material,Ue=Rt.group;if(pt.side===us&&Lt.layers.test(G.layers)){let ss=pt.side;pt.side=_n,pt.needsUpdate=!0,sd(Lt,V,G,Fn,pt,Ue),pt.side=ss,pt.needsUpdate=!0,Ze=!0}}Ze===!0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le))}g.setRenderTarget(Re),g.setClearColor(z,j),Ge!==void 0&&(G.viewport=Ge),g.toneMapping=Pe}function uc(E,N,V){let G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,le=E.length;F<le;F++){let Me=E[F],Re=Me.object,Pe=Me.geometry,Ge=G===null?Me.material:G,Ze=Me.group;Re.layers.test(V.layers)&&sd(Re,N,V,Pe,Ge,Ze)}}function sd(E,N,V,G,F,le){E.onBeforeRender(g,N,V,G,F,le),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(g,N,V,G,E,le),F.transparent===!0&&F.side===us&&F.forceSinglePass===!1?(F.side=_n,F.needsUpdate=!0,g.renderBufferDirect(V,N,G,F,E,le),F.side=_i,F.needsUpdate=!0,g.renderBufferDirect(V,N,G,F,E,le),F.side=us):g.renderBufferDirect(V,N,G,F,E,le),E.onAfterRender(g,N,V,G,F,le)}function fc(E,N,V){N.isScene!==!0&&(N=Ot);let G=Ne.get(E),F=u.state.lights,le=u.state.shadowsArray,Me=F.state.version,Re=De.getParameters(E,F.state,le,N,V),Pe=De.getProgramCacheKey(Re),Ge=G.programs;G.environment=E.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(E.isMeshStandardMaterial?B:b).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",Ye),Ge=new Map,G.programs=Ge);let Ze=Ge.get(Pe);if(Ze!==void 0){if(G.currentProgram===Ze&&G.lightsStateVersion===Me)return ad(E,Re),Ze}else Re.uniforms=De.getUniforms(E),E.onBeforeCompile(Re,g),Ze=De.acquireProgram(Re,Pe),Ge.set(Pe,Ze),G.uniforms=Re.uniforms;let Ie=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),ad(E,Re),G.needsLights=hm(E),G.lightsStateVersion=Me,G.needsLights&&(Ie.ambientLightColor.value=F.state.ambient,Ie.lightProbe.value=F.state.probe,Ie.directionalLights.value=F.state.directional,Ie.directionalLightShadows.value=F.state.directionalShadow,Ie.spotLights.value=F.state.spot,Ie.spotLightShadows.value=F.state.spotShadow,Ie.rectAreaLights.value=F.state.rectArea,Ie.ltc_1.value=F.state.rectAreaLTC1,Ie.ltc_2.value=F.state.rectAreaLTC2,Ie.pointLights.value=F.state.point,Ie.pointLightShadows.value=F.state.pointShadow,Ie.hemisphereLights.value=F.state.hemi,Ie.directionalShadowMap.value=F.state.directionalShadowMap,Ie.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ie.spotShadowMap.value=F.state.spotShadowMap,Ie.spotLightMatrix.value=F.state.spotLightMatrix,Ie.spotLightMap.value=F.state.spotLightMap,Ie.pointShadowMap.value=F.state.pointShadowMap,Ie.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ze,G.uniformsList=null,Ze}function rd(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=ca.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function ad(E,N){let V=Ne.get(E);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function cm(E,N,V,G,F){N.isScene!==!0&&(N=Ot),R.resetTextureUnits();let le=N.fog,Me=G.isMeshStandardMaterial?N.environment:null,Re=L===null?g.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ma,Pe=(G.isMeshStandardMaterial?B:b).get(G.envMap||Me),Ge=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ze=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!V.morphAttributes.position,ut=!!V.morphAttributes.normal,Rt=!!V.morphAttributes.color,Lt=Bs;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Lt=g.toneMapping);let Fn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pt=Fn!==void 0?Fn.length:0,Ue=Ne.get(G),ss=u.state.lights;if(he===!0&&(Le===!0||E!==M)){let Qn=E===M&&G.id===S;ce.setState(G,E,Qn)}let mt=!1;G.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==ss.state.version||Ue.outputColorSpace!==Re||F.isBatchedMesh&&Ue.batching===!1||!F.isBatchedMesh&&Ue.batching===!0||F.isBatchedMesh&&Ue.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ue.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ue.instancing===!1||!F.isInstancedMesh&&Ue.instancing===!0||F.isSkinnedMesh&&Ue.skinning===!1||!F.isSkinnedMesh&&Ue.skinning===!0||F.isInstancedMesh&&Ue.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ue.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ue.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ue.instancingMorph===!1&&F.morphTexture!==null||Ue.envMap!==Pe||G.fog===!0&&Ue.fog!==le||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ce.numPlanes||Ue.numIntersection!==ce.numIntersection)||Ue.vertexAlphas!==Ge||Ue.vertexTangents!==Ze||Ue.morphTargets!==Ie||Ue.morphNormals!==ut||Ue.morphColors!==Rt||Ue.toneMapping!==Lt||Ue.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,Ue.__version=G.version);let di=Ue.currentProgram;mt===!0&&(di=fc(G,N,F));let kr=!1,Wn=!1,Za=!1,Dt=di.getUniforms(),Ni=Ue.uniforms;if(Oe.useProgram(di.program)&&(kr=!0,Wn=!0,Za=!0),G.id!==S&&(S=G.id,Wn=!0),kr||M!==E){Oe.buffers.depth.getReversed()?(ve.copy(E.projectionMatrix),Qm(ve),eg(ve),Dt.setValue(O,"projectionMatrix",ve)):Dt.setValue(O,"projectionMatrix",E.projectionMatrix),Dt.setValue(O,"viewMatrix",E.matrixWorldInverse);let Rs=Dt.map.cameraPosition;Rs!==void 0&&Rs.setValue(O,We.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&Dt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Dt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Wn=!0,Za=!0)}if(F.isSkinnedMesh){Dt.setOptional(O,F,"bindMatrix"),Dt.setOptional(O,F,"bindMatrixInverse");let Qn=F.skeleton;Qn&&(Qn.boneTexture===null&&Qn.computeBoneTexture(),Dt.setValue(O,"boneTexture",Qn.boneTexture,R))}F.isBatchedMesh&&(Dt.setOptional(O,F,"batchingTexture"),Dt.setValue(O,"batchingTexture",F._matricesTexture,R),Dt.setOptional(O,F,"batchingIdTexture"),Dt.setValue(O,"batchingIdTexture",F._indirectTexture,R),Dt.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&Dt.setValue(O,"batchingColorTexture",F._colorsTexture,R));let Ja=V.morphAttributes;if((Ja.position!==void 0||Ja.normal!==void 0||Ja.color!==void 0)&&Be.update(F,V,di),(Wn||Ue.receiveShadow!==F.receiveShadow)&&(Ue.receiveShadow=F.receiveShadow,Dt.setValue(O,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ni.envMap.value=Pe,Ni.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(Ni.envMapIntensity.value=N.environmentIntensity),Wn&&(Dt.setValue(O,"toneMappingExposure",g.toneMappingExposure),Ue.needsLights&&lm(Ni,Za),le&&G.fog===!0&&_e.refreshFogUniforms(Ni,le),_e.refreshMaterialUniforms(Ni,G,H,se,u.state.transmissionRenderTarget[E.id]),ca.upload(O,rd(Ue),Ni,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ca.upload(O,rd(Ue),Ni,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Dt.setValue(O,"center",F.center),Dt.setValue(O,"modelViewMatrix",F.modelViewMatrix),Dt.setValue(O,"normalMatrix",F.normalMatrix),Dt.setValue(O,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Qn=G.uniformsGroups;for(let Rs=0,Ps=Qn.length;Rs<Ps;Rs++){let od=Qn[Rs];U.update(od,di),U.bind(od,di)}}return di}function lm(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function hm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,N,V){Ne.get(E.texture).__webglTexture=N,Ne.get(E.depthTexture).__webglTexture=V;let G=Ne.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let V=Ne.get(E);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,V=0){L=E,A=N,T=V;let G=!0,F=null,le=!1,Me=!1;if(E){let Pe=Ne.get(E);if(Pe.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(O.FRAMEBUFFER,null),G=!1;else if(Pe.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Pe.__hasExternalTextures)R.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&Ne.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Ge=E.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Me=!0);let Ze=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ze[N])?F=Ze[N][V]:F=Ze[N],le=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?F=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Ze)?F=Ze[V]:F=Ze,P.copy(E.viewport),$.copy(E.scissor),k=E.scissorTest}else P.copy(we).multiplyScalar(H).floor(),$.copy(qe).multiplyScalar(H).floor(),k=wt;if(Oe.bindFramebuffer(O.FRAMEBUFFER,F)&&G&&Oe.drawBuffers(E,F),Oe.viewport(P),Oe.scissor($),Oe.setScissorTest(k),le){let Pe=Ne.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pe.__webglTexture,V)}else if(Me){let Pe=Ne.get(E.texture),Ge=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.__webglTexture,V||0,Ge)}S=-1},this.readRenderTargetPixels=function(E,N,V,G,F,le,Me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me]),Re){Oe.bindFramebuffer(O.FRAMEBUFFER,Re);try{let Pe=E.texture,Ge=Pe.format,Ze=Pe.type;if(!st.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-G&&V>=0&&V<=E.height-F&&O.readPixels(N,V,G,F,je.convert(Ge),je.convert(Ze),le)}finally{let Pe=L!==null?Ne.get(L).__webglFramebuffer:null;Oe.bindFramebuffer(O.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,N,V,G,F,le,Me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me]),Re){let Pe=E.texture,Ge=Pe.format,Ze=Pe.type;if(!st.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-G&&V>=0&&V<=E.height-F){Oe.bindFramebuffer(O.FRAMEBUFFER,Re);let Ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.bufferData(O.PIXEL_PACK_BUFFER,le.byteLength,O.STREAM_READ),O.readPixels(N,V,G,F,je.convert(Ge),je.convert(Ze),0);let ut=L!==null?Ne.get(L).__webglFramebuffer:null;Oe.bindFramebuffer(O.FRAMEBUFFER,ut);let Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await jm(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,le),O.deleteBuffer(Ie),O.deleteSync(Rt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,V=0){E.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let G=Math.pow(2,-V),F=Math.floor(E.image.width*G),le=Math.floor(E.image.height*G),Me=N!==null?N.x:0,Re=N!==null?N.y:0;R.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,Me,Re,F,le),Oe.unbindTexture()},this.copyTextureToTexture=function(E,N,V=null,G=null,F=0){E.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],N=arguments[2],F=arguments[3]||0,V=null);let le,Me,Re,Pe,Ge,Ze,Ie,ut,Rt,Lt=E.isCompressedTexture?E.mipmaps[F]:E.image;V!==null?(le=V.max.x-V.min.x,Me=V.max.y-V.min.y,Re=V.isBox3?V.max.z-V.min.z:1,Pe=V.min.x,Ge=V.min.y,Ze=V.isBox3?V.min.z:0):(le=Lt.width,Me=Lt.height,Re=Lt.depth||1,Pe=0,Ge=0,Ze=0),G!==null?(Ie=G.x,ut=G.y,Rt=G.z):(Ie=0,ut=0,Rt=0);let Fn=je.convert(N.format),pt=je.convert(N.type),Ue;N.isData3DTexture?(R.setTexture3D(N,0),Ue=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Ue=O.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Ue=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let ss=O.getParameter(O.UNPACK_ROW_LENGTH),mt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),di=O.getParameter(O.UNPACK_SKIP_PIXELS),kr=O.getParameter(O.UNPACK_SKIP_ROWS),Wn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Lt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Lt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Pe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ze);let Za=E.isDataArrayTexture||E.isData3DTexture,Dt=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Ni=Ne.get(E),Ja=Ne.get(N),Qn=Ne.get(Ni.__renderTarget),Rs=Ne.get(Ja.__renderTarget);Oe.bindFramebuffer(O.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Rs.__webglFramebuffer);for(let Ps=0;Ps<Re;Ps++)Za&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,F,Ze+Ps),E.isDepthTexture?(Dt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(N).__webglTexture,F,Rt+Ps),O.blitFramebuffer(Pe,Ge,le,Me,Ie,ut,le,Me,O.DEPTH_BUFFER_BIT,O.NEAREST)):Dt?O.copyTexSubImage3D(Ue,F,Ie,ut,Rt+Ps,Pe,Ge,le,Me):O.copyTexSubImage2D(Ue,F,Ie,ut,Rt+Ps,Pe,Ge,le,Me);Oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Dt?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ue,F,Ie,ut,Rt,le,Me,Re,Fn,pt,Lt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ue,F,Ie,ut,Rt,le,Me,Re,Fn,Lt.data):O.texSubImage3D(Ue,F,Ie,ut,Rt,le,Me,Re,Fn,pt,Lt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,Ie,ut,le,Me,Fn,pt,Lt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,Ie,ut,Lt.width,Lt.height,Fn,Lt.data):O.texSubImage2D(O.TEXTURE_2D,F,Ie,ut,le,Me,Fn,pt,Lt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ss),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,di),O.pixelStorei(O.UNPACK_SKIP_ROWS,kr),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wn),F===0&&N.generateMipmaps&&O.generateMipmap(Ue),Oe.unbindTexture()},this.copyTextureToTexture3D=function(E,N,V=null,G=null,F=0){return E.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,V,G,F)},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Oe.unbindTexture()},this.resetState=function(){A=0,T=0,L=null,Oe.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var sl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rl=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},al=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=Hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new D,fo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Oi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xa=class extends Hi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ea,to=new D,ta=new D,na=new D,ia=new Fe,no=new Fe,Op=new bt,Uc=new D,io=new D,Nc=new D,ap=new Fe,Nh=new Fe,op=new Fe,po=class extends un{constructor(e=new xa){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new al(t,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new fo(i,3,0,!1)),ea.setAttribute("uv",new fo(i,2,3,!1))}this.geometry=ea,this.material=e,this.center=new Fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),Op.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-na.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Fc(Uc.set(-.5,-.5,0),na,a,ta,s,r),Fc(io.set(.5,-.5,0),na,a,ta,s,r),Fc(Nc.set(.5,.5,0),na,a,ta,s,r),ap.set(0,0),Nh.set(1,0),op.set(1,1);let o=e.ray.intersectTriangle(Uc,io,Nc,!1,to);if(o===null&&(Fc(io.set(-.5,.5,0),na,a,ta,s,r),Nh.set(0,1),o=e.ray.intersectTriangle(Uc,Nc,io,!1,to),o===null))return;let c=e.ray.origin.distanceTo(to);c<e.near||c>e.far||t.push({distance:c,point:to.clone(),uv:zs.getInterpolation(to,Uc,io,Nc,ap,Nh,op,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fc(n,e,t,i,s,r){ia.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(no.x=r*ia.x-s*ia.y,no.y=s*ia.x+r*ia.y):no.copy(ia),n.copy(e),n.x+=no.x,n.y+=no.y,n.applyMatrix4(Op)}var ol=class extends On{constructor(e=null,t=1,i=1,s,r,a,o,c,l=An,h=An,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends Hi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cp=new bt,Hu=new lo,Oc=new ma,zc=new D,mo=class extends un{constructor(e=new Yt,t=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;cp.copy(s).invert(),Hu.copy(e.ray).applyMatrix4(cp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=d,_=p;x<_;x++){let m=l.getX(x);zc.fromBufferAttribute(f,m),lp(zc,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,_=p;x<_;x++)zc.fromBufferAttribute(f,x),lp(zc,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lp(n,e,t,i,s,r,a){let o=Hu.distanceSqToPoint(n);if(o<t){let c=new D;Hu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var cl=class extends On{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ll=class n extends Yt{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Tn(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,f=new D,d=new Fe,p=new D,x=new D,_=new D,m=0,u=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,p.x=u*1,p.y=-m,p.z=u*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,p.x=u*1,p.y=-m,p.z=u*0,x.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(x)}for(let y=0;y<=t;y++){let w=i+y*h*s,g=Math.sin(w),C=Math.cos(w);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*g,f.y=e[A].y,f.z=e[A].x*C,a.push(f.x,f.y,f.z),d.x=y/t,d.y=A/(e.length-1),o.push(d.x,d.y);let T=c[3*A+0]*g,L=c[3*A+1],S=c[3*A+0]*C;l.push(T,L,S)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let g=w+y*e.length,C=g,A=g+e.length,T=g+e.length+1,L=g+1;r.push(C,A,L),r.push(T,L,A)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var hl=class n extends Yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new D,h=new Fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=i+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_a=class n extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],x=0,_=[],m=i/2,u=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2));function y(){let g=new D,C=new D,A=0,T=(t-e)/i;for(let L=0;L<=r;L++){let S=[],M=L/r,P=M*(t-e)+e;for(let $=0;$<=s;$++){let k=$/s,z=k*c+o,j=Math.sin(z),Z=Math.cos(z);C.x=P*j,C.y=-M*i+m,C.z=P*Z,f.push(C.x,C.y,C.z),g.set(j,T,Z).normalize(),d.push(g.x,g.y,g.z),p.push(k,1-M),S.push(x++)}_.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let M=_[S][L],P=_[S+1][L],$=_[S+1][L+1],k=_[S][L+1];(e>0||S!==0)&&(h.push(M,P,k),A+=3),(t>0||S!==r-1)&&(h.push(P,$,k),A+=3)}l.addGroup(u,A,0),u+=A}function w(g){let C=x,A=new Fe,T=new D,L=0,S=g===!0?e:t,M=g===!0?1:-1;for(let $=1;$<=s;$++)f.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),x++;let P=x;for(let $=0;$<=s;$++){let z=$/s*c+o,j=Math.cos(z),Z=Math.sin(z);T.x=S*Z,T.y=m*M,T.z=S*j,f.push(T.x,T.y,T.z),d.push(0,M,0),A.x=j*.5+.5,A.y=Z*.5*M+.5,p.push(A.x,A.y),x++}for(let $=0;$<s;$++){let k=C+$,z=P+$;g===!0?h.push(z,z+1,k):h.push(z+1,z,k),L+=3}l.addGroup(u,L,g===!0?1:2),u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ul=class n extends _a{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var go=class n extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new D,d=new D,p=[],x=[],_=[],m=[];for(let u=0;u<=i;u++){let y=[],w=u/i,g=0;u===0&&a===0?g=.5/t:u===i&&c===Math.PI&&(g=-.5/t);for(let C=0;C<=t;C++){let A=C/t;f.x=-e*Math.cos(s+A*r)*Math.sin(a+w*o),f.y=e*Math.cos(a+w*o),f.z=e*Math.sin(s+A*r)*Math.sin(a+w*o),x.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(A+g,1-w),y.push(l++)}h.push(y)}for(let u=0;u<i;u++)for(let y=0;y<t;y++){let w=h[u][y+1],g=h[u][y],C=h[u+1][y],A=h[u+1][y+1];(u!==0||a>0)&&p.push(w,g,A),(u!==i-1||c<Math.PI)&&p.push(g,C,A)}this.setIndex(p),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xo=class n extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new D,f=new D,d=new D;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let _=x/s*r,m=p/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let _=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,u=(s+1)*(p-1)+x,y=(s+1)*p+x;a.push(_,m,y),a.push(m,u,y)}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ti=class extends Hi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vo=class extends Hi{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function kc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Y_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ya=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vu=class extends ya{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fd:r=e,o=2*t-i;break;case dd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fd:a=e,c=2*i-t;break;case dd:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),_=x*x,m=_*x,u=-d*m+2*d*_-d*x,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*x+1,w=(-1-p)*m+(1.5+p)*_+.5*x,g=p*m-p*_;for(let C=0;C!==o;++C)r[C]=u*a[h+C]+y*a[l+C]+w*a[c+C]+g*a[f+C];return r}},Gu=class extends ya{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},$u=class extends ya{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kc(t,this.TimeBufferType),this.values=kc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:kc(e.times,Array),values:kc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wc:t=this.InterpolantFactoryMethodDiscrete;break;case bu:t=this.InterpolantFactoryMethodLinear;break;case ah:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wc;case this.InterpolantFactoryMethodLinear:return bu;case this.InterpolantFactoryMethodSmooth:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Y_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ah,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*i,d=f-i,p=f+i;for(let x=0;x!==i;++x){let _=t[f+x];if(_!==t[d+x]||_!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=bu;var mr=class extends yi{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Wc;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wu=class extends yi{};Wu.prototype.ValueTypeName="color";var Xu=class extends yi{};Xu.prototype.ValueTypeName="number";var qu=class extends ya{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Gs.slerpFlat(r,0,a,l-o,a,l,c);return r}},fl=class extends yi{InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}};fl.prototype.ValueTypeName="quaternion";fl.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends yi{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Wc;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yu=class extends yi{};Yu.prototype.ValueTypeName="vector";var Zu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},Z_=new Zu,Ju=class{constructor(e){this.manager=e!==void 0?e:Z_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ju.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},dl=class extends _o{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fh=new bt,hp=new D,up=new D,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(up),t.updateMatrixWorld(),Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var fp=new bt,so=new D,Oh=new D,Ku=class extends pl{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),so.setFromMatrixPosition(e.matrixWorld),i.position.copy(so),Oh.copy(i.position),Oh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Oh),i.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),fp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fp)}},yo=class extends _o{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ju=class extends pl{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ml=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=dp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function dp(){return performance.now()}var ff="\\[\\]\\.:\\/",J_=new RegExp("["+ff+"]","g"),df="[^"+ff+"]",K_="[^"+ff.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",df),Q_=/(WCOD+)?/.source.replace("WCOD",K_),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",df),ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",df),ny=new RegExp("^"+j_+Q_+ey+ty+"$"),iy=["material","materials","bones","map"],Qu=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J_,"")}static parseTrackName(e){let t=ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);iy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Qu;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var pp=new bt,gl=class{constructor(e,t,i=0,s=1/0){this.ray=new lo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(e,t=!0,i=[]){return ef(e,this,i,t),i.sort(mp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ef(e[s],this,i,t);return i.sort(mp),i}};function mp(n,e){return n.distance-e.distance}function ef(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ef(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function kp(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Yt,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,f=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=zp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][d]);let x=zp(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function zp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new qt(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,p=h.count;d<p;d++)for(let x=0;x<t;x++){let _=h.getComponent(d,x);o.setComponent(d+f,x,_)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var de=n=>document.getElementById(n),xe=(n,e,t)=>Math.max(e,Math.min(t,n)),Ml=(n,e,t)=>n+(e-n)*t,Ca=new URLSearchParams(location.search),Mn=new il({antialias:!0,powerPreference:"high-performance"});Mn.shadowMap.enabled=!0;Mn.shadowMap.type=tf;Mn.outputColorSpace=En;Mn.toneMapping=nf;Mn.toneMappingExposure=1.02;de("app").appendChild(Mn.domElement);var es=new rl;es.background=new Ke(14217446);es.fog=new sl(15135972,80,170);var Xt=new vn(58,1,.1,120);es.add(new dl(16774888,12114120,1.72));var e0=new Mo(12574975,.55);e0.position.set(-12,9,14);es.add(e0);var t0=new yo(16751196,55,34,1.6);t0.position.set(0,7,-13);es.add(t0);var ts=new Mo(16771272,2);ts.position.set(7,14,8);ts.castShadow=!0;ts.shadow.mapSize.set(1536,1536);ts.shadow.camera.left=-15;ts.shadow.camera.right=15;ts.shadow.camera.top=14;ts.shadow.camera.bottom=-14;ts.shadow.bias=-4e-4;es.add(ts);var n0=new yo(16763256,26,18,1.8);n0.position.set(0,4.8,-2);es.add(n0);var Ta=new Map,i0=(()=>{let n=new Uint8Array([90,150,205,255]),e=new ol(n,4,1,vl);return e.minFilter=e.magFilter=An,e.needsUpdate=!0,e})(),Cf=!1;function Eo(n,e={}){let t=["toon",n,e.emissive||0,e.ei??.5,e.opacity??1].join("|");return Ta.has(t)||Ta.set(t,new vo({color:n,gradientMap:i0,emissive:e.emissive||0,emissiveIntensity:e.ei??.5,transparent:e.opacity!==void 0,opacity:e.opacity??1})),Ta.get(t)}function ka(n,e={}){let t=[n,e.rough??.78,e.metal??0,e.emissive||0,e.ei??.5,e.opacity??1,e.side||0,e.map?e.map.uuid:""].join("|");return Ta.has(t)||Ta.set(t,new ti({color:n,map:e.map||null,side:e.side||_i,roughness:e.rough??.78,metalness:e.metal??0,emissive:e.emissive||0,emissiveIntensity:e.ei??.5,transparent:e.opacity!==void 0,opacity:e.opacity??1,depthWrite:e.opacity===void 0||e.opacity>.85})),Ta.get(t)}var fn={box:new pr(1,1,1),sph:new go(.5,9,7),sphLo:new go(.5,8,6),cyl:new _a(.5,.5,1,9),cone:new ul(.5,1,9),torus:new xo(.5,.12,6,14)};function Mi(n,e,t,i,s,r,a,o,c,l={}){let h=new ht(e,l.material||(Cf?Eo(t,l):ka(t,l)));return h.position.set(i,s,r),h.scale.set(a,o,c),l.rx&&(h.rotation.x=l.rx),l.ry&&(h.rotation.y=l.ry),l.rz&&(h.rotation.z=l.rz),h.castShadow=l.cast!==!1,h.receiveShadow=l.recv!==!1,n.add(h),l.name&&(h.name=l.name),l.data&&(h.userData=l.data),h}var I=(n,e,t,i,s,r,a,o,c)=>Mi(n,fn.box,o,s,r,a,e,t,i,c),J=(n,e,t,i,s,r,a={})=>Mi(n,fn.sphLo,r,t,i,s,e*2,e*2*(a.sy||1),e*2,a),W=(n,e,t,i,s,r,a,o)=>Mi(n,fn.cyl,a,i,s,r,e*2,t,e*2,o),Zn=(n,e,t,i,s,r,a,o)=>Mi(n,fn.cone,a,i,s,r,e*2,t,e*2,o);function bi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new cl(i);return s.colorSpace=En,s.anisotropy=2,s}function $n(n,e=1,t="#fff7e6",i="#5b3218"){let s=Math.min(960,Math.max(384,[...n].length*42+48)),r=bi(s,96,(o,c,l)=>{o.fillStyle=t,o.beginPath(),o.roundRect(6,10,c-12,l-20,32),o.fill(),o.strokeStyle="#d99a4e",o.lineWidth=5,o.stroke(),o.fillStyle=i,o.font="900 40px 'PingFang TC','Microsoft JhengHei',sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(n,c/2,l/2+2)}),a=new po(new xa({map:r,transparent:!0,depthWrite:!1}));return a.scale.set(2.2*e*s/384,.55*e,1),a}function ai(n,e,t,i,s){let r=bi(640,160,(a,o,c)=>{a.fillStyle=i,a.fillRect(0,0,o,c),a.strokeStyle="#f6c453",a.lineWidth=9,a.strokeRect(11,11,o-22,c-22),a.fillStyle=s,a.font="900 74px 'PingFang TC','Microsoft JhengHei',sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(n,o/2,c/2+3)});return new ht(new zn(e,t),new ti({map:r,roughness:.65,emissive:3349e3,emissiveIntensity:.35}))}var js=new Set(Object.values(fn)),pf=new Map;function ry(n){if(!pf.has(n)){let t=n.startsWith("toon")?new vo({vertexColors:!0,gradientMap:i0}):new ti({vertexColors:!0,roughness:n==="gloss"?.3:n==="mid"?.55:n==="metal"?.35:.82,metalness:n==="metal"?.55:0});pf.set(n,t)}return pf.get(n)}function ay(n){return!n||n.map||n.transparent||n.side!==_i||n.emissive&&n.emissiveIntensity>0&&n.emissive.getHex()!==0?null:n.isMeshToonMaterial?"toon":n.isMeshBasicMaterial?"basic":n.isMeshStandardMaterial?n.metalness>=.3?"metal":n.roughness<.42?"gloss":n.roughness<.68?"mid":"matte":null}function oy(n,e,t,i){let s=n.clone().applyMatrix4(e);s.index&&(s=s.toNonIndexed());for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);if(i){let r=s.attributes.position.count,a=new Float32Array(r*3),o=t.color;for(let c=0;c<r;c++)a[c*3]=o.r,a[c*3+1]=o.g,a[c*3+2]=o.b;s.setAttribute("color",new qt(a,3))}return s}function Uf(n,e,t,i,s){e.forEach((r,a)=>{let o=kp(r.geos,!1);if(r.geos.forEach(l=>l.dispose()),!o){r.fallback&&r.fallback.forEach(l=>n.add(l));return}let c=new ht(o,r.material);c.castShadow=i,c.receiveShadow=s,t&&(c.userData=t),n.add(c)})}function Nf(n,e,t,i,s){let r=ay(i),a=r?"vc:"+r:"mat:"+i.uuid;n.has(a)||n.set(a,{geos:[],fallback:[],material:r?r==="basic"?new Yn({vertexColors:!0}):ry(r):i});let o=n.get(a);o.geos.push(oy(e,t,i,r)),s&&o.fallback.push(s)}function ii(n,e){n.updateMatrixWorld(!0);let t=new bt().copy(n.matrixWorld).invert(),i=new Map,s=[];return n.traverse(r=>{!r.isMesh||r.name==="dyn"||r.geometry.attributes.uv&&(Nf(i,r.geometry,new bt().multiplyMatrices(t,r.matrixWorld),r.material,null),s.push(r))}),s.forEach(r=>{r.parent&&r.parent.remove(r),js.has(r.geometry)||r.geometry.dispose()}),Uf(n,i,e,!1,!0),n}function Xe(n,e,t,i,s,r,a={}){let o=e.map(h=>new Fe(Math.max(.001,h[0]),h[1])),c=new ll(o,a.seg||10);return Mi(n,c,r,t,i,s,a.sx||1,a.sy||1,a.sz||1,a)}function Ve(n,e,t,i,s,r,a,o={}){let c=new xo(e,t,4,11);return Mi(n,c,a,i,s,r,1,1,1,o)}function Wi(n,e,t,i,s=.42,r=16777215){Xe(n,[[.02,0],[s*.55,0],[s*.72,.035],[s,.1],[s*.97,.13],[s*.7,.075],[s*.45,.055],[.02,.05]],e,t,i,r,{rough:.28}),Ve(n,s*.93,.014,e,t+.115,i,14263361,{rx:Math.PI/2,rough:.3,metal:.35,cast:!1})}function s0(n,e,t,i,s=.46,r=16777215,a=3112299){Xe(n,[[.03,0],[s*.48,0],[s*.52,.06],[s*.78,s*.42],[s,s*.72],[s*.96,s*.76],[s*.78,s*.5],[s*.55,.14],[.03,.12]],e,t,i,r,{rough:.25}),Ve(n,s*.985,.022,e,t+s*.74,i,a,{rx:Math.PI/2,rough:.3,cast:!1}),Ve(n,s*.82,.012,e,t+s*.52,i,a,{rx:Math.PI/2,cast:!1})}function ys(n,e,t,i,s=14260827,r=!1){if(r){Xe(n,[[.03,0],[.2,0],[.23,.04],[.27,.62],[.29,.66],[.26,.66],[.22,.08],[.03,.06]],e,t,i,14677247,{opacity:.3,rough:.08,cast:!1}),Xe(n,[[.02,.05],[.19,.05],[.235,.58],[.02,.58]],e,t,i,s,{rough:.35}),Xe(n,[[.02,.5],[.225,.5],[.235,.62],[.02,.62]],e,t,i,16774108,{rough:.5});for(let a=0;a<2;a++)I(n,.15,.15,.15,e-.08+a*.17,t+.42+a*.14,i-.03+a*.05,16777215,{rx:.5,ry:.4,rz:.3,opacity:.82,rough:.15,cast:!1});W(n,.032,.72,e+.13,t+.78,i,15224687,{rz:-.22}),W(n,.045,.1,e+.2,t+1.08,i,16748456,{rz:-.22})}else Wi(n,e,t,i,.36),Xe(n,[[.03,.06],[.2,.06],[.24,.12],[.3,.42],[.32,.48],[.29,.48],[.24,.16],[.03,.13]],e,t,i,16777215,{rough:.22}),W(n,.265,.035,e,t+.44,i,s,{rough:.28,cast:!1}),Ve(n,.16,.035,e+.36,t+.3,i,16777215,{rough:.25}),J(n,.11,e-.07,t+.48,i+.03,16774108,{sy:.28,cast:!1}),J(n,.07,e+.1,t+.49,i-.05,16777215,{sy:.25,cast:!1}),W(n,.018,.62,e+.28,t+.52,i+.24,12634320,{rz:1.15,rx:.25,metal:.65,rough:.25,cast:!1}),J(n,.07,e+.52,t+.43,i+.31,14147302,{sy:.35,metal:.6,rough:.25,cast:!1})}function xr(n,e,t,i,s=2060127,r=7029795){let a=new Se;a.position.set(e,0,t),a.rotation.y=i,a.scale.set(1,.88,1),n.add(a);for(let[h,f]of[[-.31,-.27],[.31,-.27],[-.31,.28],[.31,.28]]){let d=Xe(a,[[.055,0],[.045,.08],[.06,.42],[.075,.58]],h,0,f,r,{rough:.55});d.rotation.z=-h*.1,d.rotation.x=f*.08,W(a,.062,.055,h*1.03,.028,f*1.03,11569733,{metal:.6,rough:.3,cast:!1})}for(let h of[-.27,.28])W(a,.032,.58,0,.2,h,r,{rz:Math.PI/2,rough:.55});for(let h of[-.31,.31])W(a,.03,.5,h,.3,0,r,{rx:Math.PI/2,rough:.55});I(a,.84,.1,.78,0,.56,0,r,{rough:.5});let o=J(a,.46,0,.65,.02,s,{sy:.3,rough:.68});o.scale.z=.82,Ve(a,.43,.018,0,.67,.02,16172115,{rx:Math.PI/2,cast:!1}).scale.z=.82;for(let h of[-.2,0,.2])J(a,.032,h,.735,.02,1332013,{sy:.45,cast:!1});for(let h of[-1,1]){let f=Xe(a,[[.06,0],[.05,.5],[.065,.95]],.34*h,.58,-.36,r,{rough:.5});f.rotation.x=-.09,J(a,.075,.34*h,1.56,-.44,r,{rough:.5})}let c=I(a,.82,.17,.09,0,1.5,-.43,r,{rx:-.09,rough:.48});I(a,.68,.09,.045,0,1.5,-.38,9067060,{rx:-.09,cast:!1});for(let h=-1;h<=1;h++)I(a,.11,.62,.055,.22*h,1.12,-.4,r,{rx:-.09,rough:.52});let l=J(a,.34,0,1.14,-.34,s,{sy:1.05,rough:.68});l.scale.z=.28;for(let h of[.98,1.14,1.3])J(a,.028,0,h,-.24,16172115,{cast:!1});return a}function Vl(n,e,t,i=1,s=12082232){let r=new Se;r.position.set(e,0,t),r.scale.setScalar(i),n.add(r),Xe(r,[[.03,0],[.34,0],[.4,.08],[.34,.58],[.42,.66],[.44,.74],[.36,.74],[.3,.62]],0,0,0,s,{rough:.72}),Ve(r,.42,.035,0,.72,0,14256735,{rx:Math.PI/2,rough:.7}),W(r,.34,.06,0,.7,0,4861468,{rough:1});for(let a=0;a<13;a++){let o=a/13*Math.PI*2,c=.75+a*37%4*.14;W(r,.018,c*.62,Math.cos(o)*.16,.95+c*.2,Math.sin(o)*.16,4160058,{rz:Math.cos(o)*.55,rx:-Math.sin(o)*.55,cast:!1});let l=J(r,.17,Math.cos(o)*.4,1.3+a*29%4*.16,Math.sin(o)*.4,a%3?4169315:7323507,{sy:1.7,rough:.75});l.scale.z=.22,l.rotation.set(-Math.sin(o)*.8,o,Math.cos(o)*.8)}return J(r,.22,0,1.58,0,5617783,{sy:1.25,rough:.75}),r}function mf(n,e,t,i,s,r=16775142,a=9){for(let o=0;o<a;o++){let c=o/a*Math.PI*2;J(n,s*.16,e+Math.cos(c)*s*.78,t,i+Math.sin(c)*s*.78,r,{sy:.82,rough:.55,cast:!1}),Zn(n,s*.1,s*.2,e+Math.cos(c)*s*.78,t+s*.14,i+Math.sin(c)*s*.78,r,{cast:!1})}}function gf(n,e,t,i,s=1){J(n,.085*s,e,t,i,13178938,{rough:.18}),J(n,.03*s,e-.03*s,t+.045*s,i+.055*s,16777215,{cast:!1}),W(n,.012*s,.17*s,e+.05*s,t+.11*s,i,5995066,{rz:-.5,cast:!1})}function $s(n,e,t,i,s,r=1,a=0){let o=new Se;if(o.position.set(t,i,s),o.rotation.y=a,o.scale.setScalar(r),n.add(o),e==="cake"||e==="strawberry"||e==="matcha"){Wi(o,0,0,0,.34);let c=e==="matcha"?10472058:16769966,l=e==="strawberry"?16761553:e==="matcha"?15267288:16775142,h=(f,d,p)=>{let x=Mi(o,new _a(.3,.3,f,20,1,!1,-.62,1.24),p,0,d,0,1,1,1,{rough:.6});return x.rotation.y=Math.PI/2,x};h(.13,.12,c),h(.07,.22,l),h(.045,.275,15228285),h(.13,.36,c),h(.08,.465,l),I(o,.09,.42,.42,-.27,.29,0,l,{rough:.55});for(let f=0;f<4;f++)J(o,.045,-.31,.44-f*.09,-.15+f*.1,l,{sy:1.5,cast:!1});if(mf(o,.02,.54,0,.22,l,7),e==="strawberry"){J(o,.11,.02,.66,0,14753123,{sy:1.25,rough:.3}),Zn(o,.07,.1,.02,.8,0,4169315,{cast:!1});for(let f=0;f<7;f++)J(o,.014,-.05+f%3*.05,.6+Math.floor(f/3)*.08,.09,16774084,{cast:!1})}else gf(o,.02,.66,0,1)}else if(e==="eggtart"){Wi(o,0,0,0,.34),Xe(o,[[.03,.03],[.2,.03],[.28,.2],[.31,.26],[.27,.27],[.21,.1],[.03,.08]],0,0,0,13213803,{rough:.62,seg:24});for(let c=0;c<18;c++){let l=c/18*Math.PI*2;I(o,.035,.2,.06,Math.cos(l)*.285,.16,Math.sin(l)*.285,14723678,{ry:-l,rz:Math.cos(l)*.18,rx:-Math.sin(l)*.18,cast:!1})}Ve(o,.29,.035,0,.27,0,14260805,{rx:Math.PI/2,rough:.6}),W(o,.255,.045,0,.285,0,16234291,{rough:.22}),J(o,.16,0,.31,0,16763213,{sy:.28,rough:.2,cast:!1});for(let c=0;c<6;c++)J(o,.035,-.14+c%3*.13,.325,-.08+Math.floor(c/3)*.15,12151326,{sy:.3,cast:!1})}else if(e==="pudding")ys(o,0,0,0,16172115,!1),Xe(o,[[.03,.42],[.2,.42],[.24,.68],[.18,.8],[.03,.84]],0,0,0,16765286,{rough:.32}),W(o,.19,.035,0,.82,0,10242578,{rough:.18,cast:!1}),mf(o,0,.88,0,.13,16775142,7),gf(o,0,1,0,.85);else if(e==="roll"){Wi(o,0,0,0,.36);let c=W(o,.27,.62,0,.32,0,15908984,{rz:Math.PI/2,rough:.62});for(let l of[-.32,.32])W(o,.245,.025,l,.32,0,16774108,{rz:Math.PI/2,rough:.55,cast:!1}),Ve(o,.16,.035,l*1.02,.32,0,15228285,{ry:Math.PI/2,cast:!1}),Ve(o,.07,.03,l*1.03,.32,0,16775142,{ry:Math.PI/2,cast:!1});mf(o,0,.62,0,.2,16775142,7),gf(o,0,.76,0,.9)}else{Xe(o,[[.03,0],[.2,0],[.24,.05],[.29,.55],[.3,.6],[.27,.6],[.22,.08],[.03,.05]],0,0,0,14677247,{opacity:.3,rough:.08,cast:!1}),Xe(o,[[.02,.04],[.19,.04],[.25,.5],[.02,.5]],0,0,0,16758062,{rough:.4});for(let c=0;c<8;c++)J(o,.045,-.13+c%4*.09,.54,-.08+Math.floor(c/4)*.15,c%2?16747069:16774084,{cast:!1});J(o,.09,.08,.62,0,16748456,{sy:.6,cast:!1}),W(o,.03,.6,-.12,.72,0,3120783,{rz:.25})}return o}function Ff(n,e,t,i,s=1){let r=new Se;r.position.set(e,t,i),r.scale.setScalar(s),n.add(r),Xe(r,[[.03,0],[.42,0],[.5,.1],[.54,.55],[.5,1],[.38,1.18],[.16,1.26],[.03,1.28]],0,0,0,14147302,{metal:.72,rough:.24,seg:20});for(let a of[.16,.58,1.02])Ve(r,.535-(a>.9?.06:0),.028,0,a,0,10135476,{rx:Math.PI/2,metal:.7,rough:.25});Xe(r,[[.03,1.24],[.34,1.24],[.38,1.34],[.2,1.44],[.03,1.46]],0,0,0,12174543,{metal:.7,rough:.28}),J(r,.09,0,1.52,0,7029795,{rough:.45});for(let a of[-1,1])Ve(r,.17,.035,.56*a,.82,0,7029795,{ry:Math.PI/2,rough:.5});return W(r,.07,.34,0,.42,.58,11569733,{rx:Math.PI/2,metal:.65,rough:.28}),W(r,.045,.24,0,.28,.72,9071157,{metal:.65,rough:.28}),I(r,.3,.06,.08,0,.62,.62,13193026,{rx:-.35}),ys(r,0,-.02,.78,14260827,!1),W(r,.14,.06,.34,.92,.47,16777215,{rx:Math.PI/2,rough:.3}),Ve(r,.14,.025,.34,.92,.51,11569733,{metal:.6,rough:.3,cast:!1}),I(r,.025,.1,.02,.34,.95,.53,13178938,{rz:-.6,cast:!1}),W(r,.035,.62,-.38,.62,.42,14260827,{rough:.2,cast:!1}),W(r,.05,.68,-.38,.62,.42,14677247,{opacity:.28,rough:.08,cast:!1}),r}function Of(n,e,t,i,s=1,r=!1){let a=new Se;a.position.set(e,t,i),a.scale.setScalar(s),n.add(a);for(let c=0;c<4;c++){let l=c*.27;Xe(a,[[.03,l],[.5,l],[.56,l+.08],[.56,l+.22],[.5,l+.27],[.03,l+.27]],0,0,0,c%2?14203274:13213803,{rough:.78,seg:20}),Ve(a,.565,.032,0,l+.1,0,10253375,{rx:Math.PI/2,rough:.8}),Ve(a,.565,.026,0,l+.23,0,12159566,{rx:Math.PI/2,rough:.8});for(let h=0;h<12;h++){let f=h/12*Math.PI*2;I(a,.035,.17,.025,Math.cos(f)*.565,l+.15,Math.sin(f)*.565,10910788,{ry:-f,cast:!1})}}let o=1.08;if(r){W(a,.5,.05,0,o+.02,0,16774108,{rough:.7});for(let l=0;l<5;l++){let h=l/5*Math.PI*2,f=Math.cos(h)*.27,d=Math.sin(h)*.27;J(a,.17,f,o+.16,d,16777215,{sy:.78,rough:.55});for(let p=0;p<5;p++)Zn(a,.045,.1,f+Math.cos(p*1.26)*.07,o+.3,d+Math.sin(p*1.26)*.07,16775142,{cast:!1});J(a,.045,f,o+.32,d,16758725,{cast:!1})}let c=new Se;c.position.set(.72,o+.08,.25),c.rotation.z=-.55,a.add(c),Xe(c,[[.03,0],[.5,0],[.56,.08],[.42,.24],[.16,.34],[.03,.36]],0,0,0,14203274,{rough:.78}),Ve(c,.14,.03,0,.4,0,9067060,{rx:Math.PI/2})}else{Xe(a,[[.03,o],[.52,o],[.58,o+.09],[.44,o+.27],[.17,o+.38],[.03,o+.4]],0,0,0,14203274,{rough:.78}),Ve(a,.15,.032,0,o+.44,0,9067060,{rx:Math.PI/2});for(let c=0;c<10;c++){let l=c/10*Math.PI*2;I(a,.04,.2,.03,Math.cos(l)*.48,o+.16,Math.sin(l)*.48,10910788,{ry:-l,rz:Math.cos(l)*.35,rx:-Math.sin(l)*.35,cast:!1})}}return a}function r0(n,e,t,i,s=0,r=1){let a=new Se;a.position.set(e,t,i),a.scale.setScalar(r),n.add(a),W(a,.018,.42,0,.42,0,10135476,{metal:.65,rough:.3}),Ve(a,.09,.018,0,.2,0,10135476,{metal:.65,rough:.3});let o=J(a,.36,0,-.18,0,[12077618,10894634,13197114,10238502][s%4],{sy:1.32,rough:.34});o.scale.z=.72;for(let c=0;c<4;c++)Ve(a,.31-c*.025,.028,0,.08-c*.17,.02,15245419,{rx:Math.PI/2,rough:.28,cast:!1}).scale.z=.72;for(let c=0;c<3;c++)I(a,.42,.035,.05,0,-.02-c*.18,.24,8072474,{rz:.18,cast:!1});return J(a,.16,-.12,.12,.18,16763274,{sy:.55,rough:.22,cast:!1}),W(a,.045,.34,.16,-.58,.05,16774108,{rz:.35,rough:.5}),J(a,.09,.23,-.74,.05,16774108,{rough:.5}),a}function Sa(n,e=new Set){let t=new Map,i=[];for(let s of[...n.children])!s.isMesh||e.has(s)||!s.geometry.attributes.uv||(s.updateMatrix(),Nf(t,s.geometry,s.matrix,s.material,null),i.push(s));return i.forEach(s=>{n.remove(s),js.has(s.geometry)||s.geometry.dispose()}),Uf(n,t,null,!1,!1),n}var a0=bi(256,256,(n,e,t)=>{let i=n.createRadialGradient(128,128,8,128,128,128);i.addColorStop(0,"rgba(255,170,90,.55)"),i.addColorStop(1,"rgba(255,170,90,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)}),o0=[],xf=new Map;function Cr(n,e,t,i,s,r=.8){let a=Math.round(r*20)/20;xf.has(a)||xf.set(a,new xa({map:a0,transparent:!0,opacity:a,depthWrite:!1,blending:la}));let o=new po(xf.get(a));return o.position.set(n,e,t),o.scale.set(i,s,1),K.add(o),o}var K=new Se;es.add(K);var Cl=bi(1024,1024,(n,e,t)=>{n.fillStyle="#e8cfae",n.fillRect(0,0,e,t);for(let s=0;s<8;s++)for(let r=0;r<2;r++){let a=r*512+s%2*256-128,o=s*128,c=n.createLinearGradient(a,o,a,o+128);c.addColorStop(0,["#f2ddba","#eed3ac","#f6e5c4","#ead0a8"][(s+r)%4]),c.addColorStop(1,"#e2c69c"),n.fillStyle=c,n.fillRect(a,o,512,128),n.strokeStyle="rgba(150,105,70,.35)",n.lineWidth=4,n.strokeRect(a+2,o+2,508,124);for(let l=0;l<26;l++){n.strokeStyle=`rgba(90,52,24,${.08+Math.random()*.14})`,n.lineWidth=1+Math.random()*2,n.beginPath();let h=o+10+Math.random()*108;n.moveTo(a+8,h),n.bezierCurveTo(a+160,h+6,a+330,h-6,a+504,h+3),n.stroke()}n.beginPath(),n.ellipse(a+90+Math.random()*330,o+30+Math.random()*68,14,7,.4,0,Math.PI*2),n.strokeStyle="rgba(80,46,20,.35)",n.stroke()}let i=n.createRadialGradient(512,512,240,512,512,760);i.addColorStop(0,"rgba(255,214,150,.10)"),i.addColorStop(1,"rgba(40,18,8,.20)"),n.fillStyle=i,n.fillRect(0,0,e,t)});Cl.wrapS=Cl.wrapT=ki;Cl.repeat.set(3.5,3.25);var Gl=new ht(new zn(28,26),new ti({map:Cl,roughness:.48,metalness:.06}));Gl.rotation.x=-Math.PI/2;Gl.position.z=.8;Gl.receiveShadow=!0;K.add(Gl);I(K,27.6,.03,6.4,0,.018,-6.6,12903122,{cast:!1});I(K,18.5,.03,8.6,0,.02,2,16246988,{cast:!1});for(let n of[-4,0,4])I(K,1.5,.035,8.8,n,.028,1.9,15397858,{cast:!1});I(K,17,.035,1.5,0,.028,1.7,15397858,{cast:!1});I(K,28,10,.35,0,5,-9.6,15982530);I(K,.35,1.7,24,-13.8,.85,.2,15257518);I(K,.35,1.7,24,13.8,.85,.2,15257518);I(K,28,.12,7,0,-.05,12.5,9080728,{cast:!1});I(K,27,1.5,.42,0,.75,-9.55,3112299);I(K,.42,1.5,19,-13.55,.75,-.5,3112299);I(K,.42,1.5,19,13.55,.75,-.5,3112299);var c0=ai("喵記茶餐廳",10.5,1.7,"#7b241c","#ffe9a8");c0.position.set(0,5,-9.35);K.add(c0);var l0=ai("M E O W   K E E",4.7,.66,"#14532d","#fff3c4");l0.position.set(0,3.98,-9.28);K.add(l0);var $l=new Se;K.add($l);$l.visible=!1;var ws=new Se;K.add(ws);for(let n of[-11,-5.6,5.6,11]){let e=new Se;e.position.set(n,3.15,-9.32),ws.add(e),I(e,.16,.62,.1,0,0,0,9071157,{metal:.6,rough:.3}),W(e,.035,.42,0,.08,.22,11569733,{rx:Math.PI/2,metal:.65,rough:.28}),Xe(e,[[.03,.02],[.3,.02],[.36,.14],[.2,.34],[.06,.4]],0,.12,.42,2060127,{rough:.32,metal:.18}),Ve(e,.35,.025,0,.14,.42,14263361,{rx:Math.PI/2,metal:.65,rough:.25});let t=J(e,.14,0,.16,.42,16767370,{emissive:16758861,ei:1.5,cast:!1,sy:1.15});t.name="dyn",o0.push(t),ws.add(Cr(n,3.32,-8.75,1.9,1.9,.42))}for(let n of[-8.4,-2.8,2.8,8.4])W(ws,.42,.09,n,6.55,-9.34,16774108,{rx:Math.PI/2,emissive:16763256,ei:.8,cast:!1}),Ve(ws,.42,.035,n,6.55,-9.28,14263361,{metal:.6,rough:.3,cast:!1});ii(ws);ws.traverse(n=>{n.isMesh&&n.name!=="dyn"&&(n.name="dyn")});for(let n of[-11.3,11.3]){let e=ai(n<0?"今日推介":"餐牌 MENU",2.3,1.25,"#fff7e6","#7b241c");e.position.set(n,3.55,-9.3),K.add(e)}{let n=new Se;n.position.set(12.2,4.7,-9.3),K.add(n),W(n,.58,.14,0,0,0,7029795,{rx:Math.PI/2,rough:.5}),W(n,.5,.16,0,0,.02,16775142,{rx:Math.PI/2,rough:.35}),Ve(n,.54,.045,0,0,.08,14263361,{metal:.55,rough:.3});for(let e=0;e<12;e++){let t=e/12*Math.PI*2;I(n,.035,e%3?.09:.15,.03,Math.sin(t)*.4,Math.cos(t)*.4,.11,5976600,{rz:-t,cast:!1})}I(n,.045,.3,.03,.07,.1,.12,3355443,{rz:-.7,cast:!1}),I(n,.035,.42,.03,-.1,.14,.12,13178938,{rz:.55,cast:!1}),J(n,.06,0,0,.13,14263361,{cast:!1})}for(let[n,e]of[[-12.9,-2.5],[12.9,-2.5]])Vl(K,n,e,1.05);var kn=new Se;K.add(kn);for(let n of[-8.9,8.9]){I(kn,.62,.35,.62,n,.18,8.7,5976600),I(kn,.5,3.1,.5,n,1.9,8.7,8070172),I(kn,.66,.22,.66,n,3.55,8.7,16172115),W(kn,.03,.4,n,3.85,8.7,7029795);let e=J(kn,.4,n,4.25,8.7,15224655,{emissive:13183530,ei:.55,sy:1.12});e.scale.z=.85;for(let t=0;t<6;t++)Ve(kn,.4,.018,n,3.95+t*.13,8.7,12131356,{rx:Math.PI/2,cast:!1});W(kn,.16,.09,n,4.72,8.7,16172115),W(kn,.16,.09,n,3.8,8.7,16172115),kn.add(Cr(n,4.25,8.9,1.8,1.8,.4))}ii(kn);kn.traverse(n=>{n.isMesh&&(n.name="dyn")});var h0=ai("歡迎光臨",3.4,.8,"#c94f42","#ffffff");h0.name="dyn";h0.rotation.x=-Math.PI/2;h0.scale.set(.57,.72,1);K.add(h0);var ni=new Se;K.add(ni);for(let n of[-13.75,13.75]){I(ni,.32,5.6,15,n,3.6,-2.2,15785148),I(ni,.36,.5,15,n,6.55,-2.2,3112299);for(let e=0;e<3;e++){let t=-7.2+e*4.6;I(ni,.1,2.5,3.1,n+(n<0?.2:-.2),4.15,t,9067060),I(ni,.08,2.25,2.85,n+(n<0?.24:-.24),4.15,t,16769971,{emissive:16763256,ei:.55,cast:!1}),I(ni,.09,2.25,.09,n+(n<0?.27:-.27),4.15,t,9067060,{cast:!1}),I(ni,.09,.09,2.85,n+(n<0?.27:-.27),4.15,t,9067060,{cast:!1})}for(let e=0;e<2;e++){let t=-4.9+e*5.2,i=ai(e?"菠蘿油":"絲襪奶茶",1.5,1.7,e?"#fff0d6":"#e6f4ea",e?"#b45309":"#14532d");i.position.set(n+(n<0?.24:-.24),2.65,t),i.rotation.y=n<0?Math.PI/2:-Math.PI/2,ni.add(i)}}var Ba=new Se;K.add(Ba);for(let n of[-5.1,.4,3.9])for(let e of[-8,8])I(Ba,.42,.3,14,e,6.55,-1.8,8079905);ii(ni);ni.traverse(n=>{n.isMesh&&(n.name="dyn")});ii(Ba);Ba.traverse(n=>{n.isMesh&&(n.name="dyn")});var u0=[{id:"tea",name:"\u{1F9CB} 水吧",x:-9,color:3120783,stations:[{id:"milktea",name:"港式奶茶",price:18,icon:"\u{1F9CB}",cycle:10,openCost:40},{id:"coffee",name:"鴛鴦咖啡",price:38,icon:"\u2615",cycle:8,openCost:4500}]},{id:"bun",name:"\u{1F35E} 包餅房",x:-6,color:14722136,stations:[{id:"pinebun",name:"菠蘿油",price:20,icon:"\u{1F35E}",cycle:9,openCost:200},{id:"eggtart",name:"酥皮蛋撻",price:22,icon:"\u{1F967}",cycle:8,openCost:450}]},{id:"noodle",name:"\u{1F35C} 麵檔",x:-3,color:4886745,stations:[{id:"noodle",name:"餐蛋麵",price:42,icon:"\u{1F35C}",cycle:14,openCost:900},{id:"cartnoodle",name:"車仔麵",price:50,icon:"\u{1F372}",cycle:15,openCost:1700}]},{id:"siumei",name:"\u{1F356} 燒味廚房",x:0,color:13193026,stations:[{id:"siumei",name:"燒味飯",price:58,icon:"\u{1F356}",cycle:16,openCost:3200},{id:"porkchop",name:"焗豬扒飯",price:88,icon:"\u{1F9C0}",cycle:20,openCost:45e3}]},{id:"dessert",name:"\u{1F367} 甜品吧",x:3,color:14701194,stations:[{id:"dessert",name:"楊枝甘露",price:55,icon:"\u{1F367}",cycle:12,openCost:7e3},{id:"redbean",name:"紅豆冰",price:56,icon:"\u{1F379}",cycle:9,openCost:65e3}]},{id:"toast",name:"\u{1F95E} 西多沙嗲",x:6,color:12730636,stations:[{id:"frenchtoast",name:"西多士",price:42,icon:"\u{1F95E}",cycle:10,openCost:11e3},{id:"satay",name:"沙嗲牛肉麵",price:68,icon:"\u{1F35D}",cycle:16,openCost:14e3}]},{id:"wonton",name:"\u{1F95F} 雲吞咖喱",x:9,color:8080311,stations:[{id:"wonton",name:"雲吞麵",price:60,icon:"\u{1F95F}",cycle:14,openCost:2e4},{id:"curry",name:"咖喱牛腩飯",price:80,icon:"\u{1F35B}",cycle:18,openCost:3e4}]}],re=[],f0=[],d0=.55;function Xi(n,e,t,i,s,r=1){let a=new Se;if(a.position.set(t,i,s),a.scale.setScalar(r*d0),n.add(a),e.includes("奶茶"))Wi(a,0,0,0,.4),ys(a,0,.05,0,13204285,!0),$s(a,"eggtart",.52,.02,.28,.62,.5);else if(e.includes("咖啡"))ys(a,0,0,0,5977112,!1),W(a,.2,.05,.52,.03,.3,16777215,{rough:.3}),J(a,.15,.52,.09,.3,14198618,{sy:.5,rough:.6,cast:!1});else if(e.includes("菠蘿")){Wi(a,0,0,0,.5);let o=J(a,.4,0,.3,0,15776094,{sy:.72,rough:.58});o.scale.z=.92;for(let l=-2;l<=2;l++)Ve(a,.36-Math.abs(l)*.045,.02,0,.42-Math.abs(l)*.045,l*.13,12877614,{rx:Math.PI/2,rough:.65,cast:!1}).scale.z=.92,I(a,.035,.05,.62,l*.14,.58-Math.abs(l)*.05,0,12877614,{cast:!1});let c=I(a,.52,.13,.42,0,.34,.3,16773299,{rx:.16,rough:.35});J(a,.16,.18,.3,.48,16774857,{sy:.45,rough:.3,cast:!1});for(let l=0;l<9;l++)J(a,.028,-.28+l%3*.26,.56+l*13%3*.035,-.2+Math.floor(l/3)*.18,16771512,{cast:!1})}else if(e.includes("蛋撻"))$s(a,"eggtart",-.24,0,0,1.05,.3),$s(a,"eggtart",.34,0,.22,.9,-.4),ys(a,-.05,0,-.52,13204285,!0);else if(e.includes("麵")){s0(a,0,0,0,.52,16777215,e.includes("雲吞")?2450411:13193026),W(a,.45,.05,0,.36,0,15245629,{rough:.22,cast:!1});for(let o=0;o<5;o++)Ve(a,.3-o*.035,.032,o%2?.05:-.04,.42+o*.045,(o%3-1)*.05,16242548,{rx:Math.PI/2+(o-2)*.08,rough:.5,cast:!1});for(let o=0;o<6;o++)W(a,.016,.5,-.3+o*.12,.62,-.1+o%2*.16,16507786,{rz:.5-o%3*.4,rx:.3,cast:!1});if(e.includes("雲吞"))for(let o=0;o<4;o++){let c=-.28+o%2*.5,l=-.18+Math.floor(o/2)*.36;J(a,.16,c,.46,l,16774108,{sy:.62,rough:.55}),Zn(a,.1,.18,c,.58,l,16771529,{cast:!1}),J(a,.06,c,.52,l+.1,16758725,{cast:!1})}else{J(a,.24,-.18,.44,.12,16777215,{sy:.3,rough:.45}),J(a,.13,-.18,.52,.12,16752412,{sy:.55,rough:.25});for(let o=0;o<3;o++)I(a,.34,.07,.26,.24,.44+o*.07,-.14+o*.05,15239802,{ry:.25*o,rough:.5});I(a,.3,.025,.22,.24,.68,-.04,15902298,{ry:.5,cast:!1})}for(let o=0;o<8;o++)I(a,.09,.025,.045,-.34+o%4*.2,.5,-.3+Math.floor(o/4)*.55,5025616,{ry:o*.7,cast:!1});for(let o of[-.045,.045])W(a,.022,.95,.42+o,.62,.1,9067060,{rz:1.05,rx:.18,rough:.5});W(a,.16,.3,-.62,.15,.42,16777215,{rough:.3}),W(a,.13,.04,-.62,.31,.42,13204285,{cast:!1})}else{Wi(a,0,0,0,.56);let o=J(a,.44,-.05,.2,0,16777215,{sy:.52,rough:.72});o.scale.z=.9;for(let c=0;c<16;c++)J(a,.045,-.38+c%5*.17,.38+c*17%3*.04,-.26+Math.floor(c/5)*.22,16775920,{sy:.6,rough:.75,cast:!1});if(e.includes("焗")){J(a,.42,.05,.42,0,14241584,{sy:.42,rough:.32}).scale.z=.88;for(let c=0;c<6;c++)J(a,.11,-.3+c%3*.28,.56,-.18+Math.floor(c/3)*.34,16765286,{sy:.4,rough:.35,cast:!1});I(a,.5,.06,.4,.02,.5,.05,15245419,{ry:.3,rough:.45});for(let c=0;c<9;c++)J(a,.045,-.36+c%5*.18,.6,-.28+Math.floor(c/5)*.4,5025616,{cast:!1})}else{for(let c=0;c<5;c++){let l=I(a,.16,.3,.42,-.34+c*.17,.48,-.05,10894634,{rz:-.28,rough:.34});I(a,.17,.07,.43,-.34+c*.17,.62,-.05,15245419,{rz:-.28,rough:.26,cast:!1}),I(a,.17,.045,.43,-.34+c*.17,.36,-.05,16774108,{rz:-.28,cast:!1})}J(a,.15,.4,.34,.3,8046415,{sy:.6,rough:.6}),J(a,.11,.48,.42,.18,5617783,{sy:.7,cast:!1}),W(a,.14,.09,.42,.1,-.38,16777215,{rough:.3}),W(a,.11,.04,.42,.16,-.38,9062941,{cast:!1})}for(let c of[-.045,.045])W(a,.022,.9,.5+c,.4,.32,9067060,{rz:1.1,rx:.3,rough:.5})}return ii(a),a}var mkTraditional=['港式奶茶','少甜港式奶茶','香滑絲襪奶茶','錫蘭港式奶茶','濃滑淡奶茶','金裝茶膽奶茶','招牌絲襪奶茶','炭焙絲襪奶茶','金牌港式奶茶'];
function mkBays(){

const track=new Yn({color:0x261d14}),fill=new Yn({color:0xffc025});
const pos=[0,3,-1,1,-2,2,-3,-6,4,7,-4,-5,5,6];
for(const [i,s] of re.entries()){
s.x=s.cookX=pos[i]*1.15;s.z=-5.55;s.staged=[];s.onPass=0;
s.cookZ=-6.97;
s.ring.removeFromParent();K.add(s.ring);s.ring.position.set(s.x,1.82,s.z);
s.bar.removeFromParent();K.add(s.bar);s.bar.position.set(s.x,1.86,-4.39);
s.bar.rotation.x=-.82;
s.bar.scale.set(1.17,2.6,1);
s.bar.children[0].material=track;s.barFill.material=fill;
s.bar.traverse(o=>{if(o.isMesh)o.name='dyn'});
s.display=mkDishMesh(K,s,s.x,1.83,s.z,1.16);
s.display.traverse(o=>{if(o.isMesh){o.name='dyn';o.userData.station=s}});
s.face=mkFoodKey(s);
}
}
function mkTeaTables(){
for(let i=0;i<mkTraditional.length;i++)yn[0][i][0]=mkTraditional[i];
}
function mkTeaRules(){lc.milktea.forEach((v,i)=>v[0]=mkTraditional[i])}
function mkFoodKey(s){
if(s.id==='siumei'&&s.name.includes('燒鵝'))return 15;
return s.idx??re.indexOf(s);
}
function mkIcon(s){
const k=mkFoodKey(s);
return '<i aria-hidden="true" class="mk-dish" style="background-position:'+(100*(k%4)/3)+'% '+(100*Math.floor(k/4)/3)+'%"></i>';
}
function mkThumb(s){
return '<div class="upIcon mk-food-icon">'+mkIcon(s)+'</div>';
}

// Models are built in table units. Batch the small ceramic, crust and topping meshes on creation.
function mkDishOnTable(table,s,i,total){
if(table.places){
const place=table.places[i%table.places.length],t=place.t;
const index=Math.floor(i/table.places.length),slot=place.slots[index%place.slots.length];
const [u,v]=mkSeatSlots(t.type)[slot],k=Math.floor(index/place.slots.length);
const angle=Math.atan2(v,u),r=t.type==='large'?.74:t.type==='bar'?.14:.34;
const a=t.type==='large'?Math.cos(angle)*r:u*.81,b=t.type==='large'?Math.sin(angle)*r:Math.sign(v)*r;
const lateral=(k===0?0:k===1?1:-1)*.233,pt=mkFurnPos(t.x,t.z,t.rot,[a+Math.sin(angle)*lateral,b-Math.cos(angle)*lateral]);
if(k>=3){const holder=new Se;return holder}
return mkDishMesh(K,s,pt.x,1.06,pt.z,total===1?.63:.385);
}
const xy=total===1?[0,.07]:total===2?[(i-.5)*.71,.1]:total<=4?[(i%2-.5)*.7,.27-.54*(i>>1)]:[(i%3-1)*.47,.23-.46*(i/3|0)];
return mkDishMesh(K,s,table.x+xy[0],1.06,table.z+xy[1],total===1?.99:total===2?.74:total<=4?.61:.52);
}
function mkDishMesh(parent,s,x,y,z,scale){
const a=new Se,k=mkFoodKey(s),white=0xfff4dd,green=0x16684d,brown=0x963e17,honey=0xf9a322,cream=0xffdf89;
a.position.set(x,y,z);a.scale.setScalar(scale*.55);parent.add(a);
const dot=(x,y,z,r,col,sy=1)=>J(a,r,x,y,z,col,{sy,cast:false,rough:.42});
const cyl=(x,y,z,r,h,col)=>W(a,r,h,x,y,z,col,{rough:.36,cast:false});
const box=(x,y,z,w,h,d,col,ry=0,rx=0)=>I(a,w,h,d,x,y,z,col,{ry,rx,cast:false,rough:.5});
const ring=(h,r,width,col)=>Ve(a,r,width,0,h,0,col,{rx:Math.PI/2,cast:false});
const plate=(rim=green)=>{cyl(0,.035,0,.49,.06,white);ring(.078,.47,.025,white);ring(.092,.444,.012,rim)};
const bowl=(rim,liquid)=>{
Xe(a,[[.01,0],[.27,0],[.44,.14],[.49,.32],[.5,.39],[.46,.4],[.45,.36]],0,0,0,white,{seg:22});
ring(.37,.486,.022,rim);ring(.27,.47,.013,rim);cyl(0,.354,0,.46,.045,liquid);
};
const greens=(x,z,y)=>{for(let i=0;i<3;i++){const l=dot(x+.04*i,y,z+i*.105,.091,[0x4a9421,0x73aa1f,0x245a25][i],.6);l.scale.x=.25;l.rotation.y=-.38}};
if(k<2){
const rim=k?0xb33124:green;
plate(rim);
Xe(a,[[.01,.07],[.205,.07],[.235,.15],[.29,.41],[.302,.495],[.279,.5],[.268,.46]],0,.01,0,k?rim:white,{seg:24,rough:.24});
ring(.507,.289,.014,white);ring(.441,.29,.015,rim);ring(.393,.281,.009,rim);
cyl(0,.478,0,.277,.018,k?0x662815:0xb96229);
Ve(a,.117,.033,.315,.318,0,k?rim:white,{rough:.3});
for(let i=0;i<5;i++)dot(-.19+i*.05,.493,-.1-i*.022,.018,0xf3b465,.25);
}else if(k===2){
plate(green);dot(0,.176,0,.403,0xc5641e,.29);
box(0,.265,.135,.56,.09,.53,0xffdf51,-.14,-.05);
dot(0,.342,-.04,.417,0xb9510e,.54);
for(let u=-2;u<=2;u++)for(let j=-2;j<=2;j++){
const r=u*u+j*j;if(r>5)continue;
const crust=dot(u*.144,.547-.024*r,j*.144-.04,.102,(u+j)%2?0xfbb22d:0xd87914,.64);
crust.rotation.y=.72;
}
}else if(k===3){
cyl(0,.116,0,.32,.21,brown);cyl(0,.207,0,.375,.095,0xf8a42a);
for(let i=0;i<24;i++){const r=i*Math.PI/12;dot(.376*Math.cos(r),.213,.376*Math.sin(r),.058,i%2?0xb65516:0xe28a24,1.48)}
cyl(0,.262,0,.324,.038,0xffc71d);dot(-.102,.285,.09,.057,cream,.06);
}else if([4,5,11,12].includes(k)){
bowl(k===4?0xcb4024:k===5?0x0e8070:0x25478b,k===11?0xa25314:0xd99324);
for(let i=0;i<6;i++)Ve(a,.205,.02,.175*Math.cos(i*1.05),.387+i*.004,.175*Math.sin(i*1.05),0xffd258,{rx:Math.PI/2+.08,cast:false});
greens(.19,-.26,.46);
if(k===4){
for(let i=0;i<2;i++)box(-.19,.469+.045*i,-.1+.14*i,.36,.081,.22,0xc56753,-.44,.13);
dot(.134,.473,.15,.221,white,.2);dot(.137,.521,.144,.123,0xff9e08,.61);
}else for(let i=0;i<5;i++){
const px=-.07+.229*Math.cos(1.26*i),pz=.04+.212*Math.sin(1.26*i);
if(k===11)box(px,.48,pz,.21,.113,.17,i%2?brown:0x713314,i*.58,.14);
else{dot(px,.5,pz,.115,k===12?0xffcb6b:i===2?brown:white,.83);if(k===12)dot(px-.04,.57,pz,.065,cream,.85)}
}
}else if(k===9){
const j=3,v=0,rim=[0xe89406,0x812368,0x134d37,0xbe2f34][j],tone=[0xffb219,0x9a327a,0xedca95,0x972a36][j];
Xe(a,[[.02,.01],[.183,.01],[.221,.56],[.236,.68],[.01,.68]],0,0,0,tone,{seg:18,rough:.29});
cyl(0,.68,0,.247,.065,rim);ring(.04,.185,.015,white);
if(v===1||j===3)cyl(0,.58,0,.226,.116,j===2?0x8cb561:white);
for(let i=0;i<12;i++)dot(.168*Math.cos(i*2.4),.07+.032*(i%4),.168*Math.sin(i*2.4),.046,[0xec7513,0x511249,0xb78043,0x622126][j]);
if(v===2){dot(0,.719,0,.212,white,.82);for(let i=0;i<5;i++)dot(.105*Math.cos(i*1.25),.85,.105*Math.sin(i*1.25),.048,tone)}
else W(a,.029,.31,.07,.81,0,rim,{rz:-.20});
dot(0,.39,.205,.085,j===1?white:rim,.97).scale.z=.027;
}else if(k===8){
bowl(0xe38b16,0xf49c1f);
for(let i=0;i<8;i++)box(.26*Math.cos(i*.785),.432,.26*Math.sin(i*.785),.146,.122,.133,i<3?0xff8265:0xffba12,i*.3,.12);
greens(-.04,-.04,.505);
}else if(k===10){
plate(0xbd842b);box(0,.192,0,.61,.226,.57,0xbc5f17,-.28);box(0,.32,0,.595,.044,.559,honey,-.28);box(0,.372,0,.22,.067,.18,0xffef95,-.18);
}else{
plate(k===7?brown:0x325875);dot(-.065,.13,0,.365,white,.43);
if(k===7){
box(0,.254,0,.6,.15,.56,0xb54219,-.12);
for(let i=0;i<5;i++)box(-.24+i*.12,.349,.01,.12,.06,.5,i%2?0xf19421:0xffbe55,-.12);
}else if(k===13){
dot(.11,.195,.075,.335,0xc47712,.26);
for(let i=0;i<6;i++)box(.105+.22*Math.cos(i),.304,.06+.22*Math.sin(i),.154,.121,.154,i%2?0x763010:0xf1a72e,i*.7);
}else{
for(let i=0;i<5;i++){box(-.3+i*.114,.26,0,.146,.157,.48,0x862011,-.32,.09);box(-.3+i*.114,.338,0,.083,.046,.426,0xd95831,-.32,.09)}
greens(.28,-.18,.216);
}
}
return ii(a);
}
function mkAnchor(){
const b=new po(new xa({visible:false}));b.visible=false;return b;
}
// Room levelling only changes the playable floor, never furniture size or coordinates.
var mkRoomStep=0,mkHall=null,mkHallKey='',mkPassBody,mkTill;
function mkEdge(step=mkRoomStep){return 4+Math.min(7,Math.max(0,step))*.5}
function mkFitsFloor(b,edge){
return b.fx0>=-edge&&b.fx1<=edge&&b.fz0>=-2.4&&b.fz1<=edge&&
!(b.fx1> -1.15&&b.fx0<1.15&&b.fz1>edge-1.1);
}
function mkEnterRoom(shop){

const boxes=pn.map(a=>Jo(a.type,a.x,a.z,a.rot));
let tier=0;
while(tier<7&&boxes.some(b=>!mkFitsFloor(b,mkEdge(tier))))tier++;
const bonus=Number.isInteger(shop.roomBonus)?xe(shop.roomBonus,0,7):0;
shop.roomBonus=Math.max(bonus,tier-He);
mkRoomStep=Math.min(7,He+shop.roomBonus);
mkRoomSync();
}
function mkRoomNotice(){
if(isDispatch62()){
 const cap=dispatch62().max,next=dispatch62(Math.min(8,$e.length+Number(He===1||He===4)),Ft,He+1).max;
 return '接單上限 '+cap+(cap===next?'':' → '+next)+' 單'
}
const a=mkEdge(),b=mkEdge(mkRoomStep+1);
return a===b?'用餐區已達最大面積':'用餐區 '+(2*a)+' × '+(a+2.4).toFixed(1)+' → '+(2*b)+' × '+(b+2.4).toFixed(1)+' 格';
}
function mkRoomSync(){
const edge=mkEdge();
const lane=Et.find(b=>b.label==='counter');

const last=Math.max(0,...re.filter(s=>s.unlocked).map(s=>Math.abs(s.x)));
const half=Math.max(edge+.32,last+.84);
mkPassEnds(half);
mkPassBody.scale.x=(half*2)/21;
mkTill.position.x=half-.74;
mkTill.visible=!re.some(s=>s.unlocked&&Math.abs(s.x-mkTill.position.x)<1.08);
if(window.__floorOverlay){
const o=window.__floorOverlay;
o.scale.set((2*edge+.65)/18.6,(edge+3.91)/9.6,1);o.position.set(0,.062,(edge-3.26)/2);
o.material.map?.repeat.set((2*edge+.65)/3.1,(edge+3.91)/3.2);
}
if(window.__floorOverlay)window.__floorOverlay.visible=Ji>0&&!mkLook();
const hash=[edge,half,mkLook(),Ki,Ji,mkWorld?.current].join('/');
if(mkHallKey===hash)return;
mkHallKey=hash;
for(let i=Et.length-1;i>=0;i--)if(Et[i].roomEdge)Et.splice(i,1);
lane.x0=-half-.13;lane.x1=half+.13;
const rail=edge+.46;for(const o of [Rn.group,ql,mkBossStep]){o.position.x=-2.58;o.position.z=rail+.89}Rn.group.position.y=.117;
const bossZone=Et.find(o=>o.label==='boss');
if(bossZone)Object.assign(bossZone,{x0:-3.18,x1:-1.98,z0:rail+.29,z1:rail+1.49});
h0.position.set(0,.092,rail-.55);
for(const side of [-1,1]){
const x=side*rail;
Et.push({roomEdge:true,label:'roomRail',x0:x-.13,x1:x+.13,z0:-1.68,z1:rail+.11});
Et.push({roomEdge:true,label:'roomGate',x0:Math.min(side*1.39,x),x1:Math.max(side*1.39,x),z0:rail-.12,z1:rail+.12});
}
if(!de('mk-fit')){Oo();Xf()}
if(mkHall){
K.remove(mkHall);mkHall.traverse(o=>{if(o.isMesh&&!js.has(o.geometry))o.geometry.dispose()});
}
const g=mkHall=new Se();K.add(g);
const [jade,wood,trim,cream]=mkDressShop(g,rail,mkTrip.decorate(g,rail,Ki));
const block=(w,h,d,x,y,z,col)=>I(g,w,h,d,x,y,z,col,{cast:false,rough:.74});

if(!Ji){
const front=rail-.09,span=front+3.76;
for(let i=0;i<Math.ceil(span/.54);i++){
const thick=Math.min(.54,span-i*.54);
block(2*rail,.022,thick-.009,0,.048,-3.76+i*.54+thick/2,[0xf3d3a7,0xebcb9d,0xf2d2a6][i%3]);
}
}
for(const side of [-1,1]){
const x=side*rail,depth=rail+1.62,mid=rail-depth/2;
block(.22,.83,depth,x,.44,mid,jade);
block(.3,.085,depth,x,.88,mid,wood);
block(.255,.047,depth,x,.75,mid,trim);
for(let z=-1.36;z<rail-.12;z+=.46)block(.245,.41,.405,x,.43,z,mkLook()?wood:jade);
const width=rail-1.39,cx=side*(1.39+width/2);
block(width,.45,.23,cx,.245,rail,jade);
block(width,.09,.29,cx,.505,rail,wood);
block(width,.035,.25,cx,.36,rail,trim);
for(const [sx,z,h] of [[x,-1.6,1.23],[x,rail,.79],[side*1.4,rail,.72]]){
block(.36,h,.36,sx,h/2,z,wood);block(.39,.07,.39,sx,h,z,trim);
block(.265,.15,.265,sx,h+.105,z,cream);
}

if(half<9.75){
const w=10.6-half;
block(w,2.67,.14,side*(half+w/2),1.37,-5.07,jade);
for(let z=.28;z<2.7;z+=.23)block(w,.032,.16,side*(half+w/2),z,-5.067,mkLook()?wood:0x368174);
block(.17,2.78,.19,side*half,1.4,-5.08,wood);
block(w,.095,.23,side*(half+w/2),2.72,-5.065,trim);
}
}
block(2.67,.033,.24,0,.048,rail,wood);
block(2.19,.03,.8,0,.061,rail-.55,0x9e3723);
for(const z of [rail-.88,rail-.225])block(2.04,.008,.027,0,.082,z,trim);
mkHostDesk(g,rail);
ii(g);
}

var mkLastW=0,mkLastH=0,mkFrameKey='',mkAuto=true;
function mkFrame(){
const w=innerWidth,h=innerHeight,aspect=w/h,wide=aspect>1;
const angle=wide?.78:.72, fov=wide?43:40, tangent=Math.tan(fov*Math.PI/360);
const z0=wide?-1.08:mkRoomStep<3?-.86:-.19,y0=.72,cos=Math.cos(angle),sin=Math.sin(angle);
const bottom=(document.body.classList.contains('mk-starter')?Math.min(196,h*.28):84)/h;
let distance=16;
function fit(x,y,z,margin=0){
const depth=sin*(z-z0)+cos*(y-y0),up=sin*(y-y0)-cos*(z-z0);
const free=up>0?.5-Math.min(.29,(margin+12)/h):Math.max(.12,.5-bottom);
distance=Math.max(distance,depth+Math.abs(x)/(aspect*tangent*.94),depth+Math.abs(up)/(2*tangent*free));
}
for(const a of pn){
const r=Jo(a.type,a.x,a.z,a.rot);
for(const x of [r.fx0,r.fx1])for(const z of [r.fz0,r.fz1])fit(x,1.08,z,52);
}
for(const s of re)if(s.unlocked)fit(Math.abs(s.x)+.82,2.1,-6,wide?59:91);
fit(0,.5,Math.min(mkEdge()+.3,5.2));fit(0,3.3,-8.4,40);
const framed=mkEdge();
fit(framed+.63,.52,framed+.46);
mkAuto=true;
return [0,angle,Math.min(62,distance+1.2),0,y0,z0,fov];
}
// Keep a small pool per station so picking up a tray never rebuilds the counter.
function mkStageFood(s){
const n=s.unlocked?s.onPass:0;
if(s.shown===n)return;
s.shown=n;
for(let i=0;i<Math.max(n,s.staged.length);i++){
const plate=s.staged[i]??(s.staged[i]=mkDishMesh(K,s,s.x,1.24,-4.31,1));
plate.visible=i<n;
if(!plate.visible)continue;
const cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols),r=Math.floor(i/cols);
const dx=(i%cols-(Math.min(cols,n-r*cols)-1)/2)*.95/cols;
plate.position.set(s.x+dx,1.24,-4.35+.91*(r-(rows-1)/2)/rows);
plate.scale.setScalar(Math.min(.75/cols,.64/rows));
}
}
function mkShowFood(){
if(!mkCoach)return;
const key=mkRoomStep+":"+re.map(s=>s.unlocked?1:0).join('');
if(mkFrameKey!==key){
mkRoomSync();
if(mkFrameKey&&Ws==='overview'&&mkAuto)Dr('overview');
mkFrameKey=key;
}
for(const s of re){
if(s.unlocked&&s.face!==mkFoodKey(s)){
for(const old of [s.display,...s.staged]){
K.remove(old);old.traverse(o=>{if(o.isMesh&&!js.has(o.geometry))o.geometry.dispose()});
}
s.staged=[];s.shown=-1;
s.display=mkDishMesh(K,s,s.x,1.83,s.z,1.16);s.face=mkFoodKey(s);
}
mkStageFood(s);s.trivet.visible=s.unlocked;s.pad.visible=!!(s.unlocked&&s.onPass);s.bar.visible=false;
s.display.position.y=1.83+(s.tapPulse>0?.19*Math.sin(s.tapPulse*Math.PI):0);s.display.visible=s.unlocked;s.ring.visible=s.tapPulse>0&&s.unlocked}
}
var mkTools,mkBell;
function mkPass(){
const jade=0x105145,deep=0x073834,mint=0x85b8a0,wood=0x71391f,oak=0xac592c,
brass=0xe29f45,porcelain=0xffefd0,lip=0xffcf73,ruby=0xa52c1d,black=0x342220;
const bake=o=>{ii(o);o.traverse(n=>{if(n.isMesh)n.name='dyn'})};
const slab=(o,w,h,d,x,y,z,c)=>I(o,w,h,d,x,y,z,c,{cast:false});
const rail=(o,w,h,d,y,z,c)=>slab(o,w,h,d,0,y,z,c);
const glaze={rough:.26,cast:false},metal={metal:.32,rough:.32,cast:false};
const band=(o,r,x,y,z,c)=>Ve(o,r,.022,x,y,z,c,{rx:Math.PI/2,cast:false});
const enamel=(o,r,h,x,y,z,c)=>W(o,r,h,x,y,z,c,glaze);
const g=mkPassBody=new Se;g.position.z=-.66;K.add(g);

rail(g,21,1.67,1.53,.84,-4.93,deep);
rail(g,21.16,.18,1.62,1.68,-4.93,wood);
rail(g,21.18,.035,1.64,1.698,-4.93,brass);
rail(g,21.22,.078,1.68,1.763,-4.93,jade);
rail(g,21.19,.028,.05,1.801,-5.72,lip);
rail(g,21.19,.028,.05,1.801,-4.12,lip);
rail(g,21,.97,.93,.54,-3.69,deep);
rail(g,21.12,.15,.95,.96,-3.69,wood);
rail(g,21.16,.044,.98,1.052,-3.69,brass);
rail(g,21.26,.145,1.16,1.149,-3.69,0xffedcf);
rail(g,21.19,.025,.025,1.22,-3.18,brass);
rail(g,21.19,.025,.025,1.22,-3.26,oak);
rail(g,21,.06,.08,.202,-3.2,brass);
for(let i=-23;i<=23;i++)slab(g,.386,.585,.08,i*.448,.555,-3.206,jade);
for(let i=-10;i<=10;i++){
slab(g,.017,.007,.86,i,1.222,-3.71,0xd9bf96);
slab(g,.016,.006,1.52,i,1.804,-4.93,0x377969);
}
bake(g);
const tag=ai('喵 記   ·   出 餐',3.06,.63,'#073c38','#ffe7a7');
tag.position.set(0,.57,-3.798);K.add(tag);

rail(K,21,.1,2.45,.96,-6.84,0x895132);
rail(K,21,2.28,.09,2.04,-9.07,0xfff0d2);
for(let i=-17;i<=17;i++)for(let row=0;row<3;row++){
const c=row===2?0x549786:(i+row)%2?0xa8cfc0:0xd9d8b1;
slab(K,.579,.42,.03,i*.6,1.34+.445*row,-9.01,c);
}
rail(K,21,.12,.52,2.46,-8.9,wood);
rail(K,21,.038,.055,2.395,-8.665,lip);
rail(K,21,.61,.41,2.82,-8.96,jade);
rail(K,21,.07,.47,3.13,-8.95,wood);
for(let i=-6;i<=6;i++)for(const d of [-1,1]){
const x=i*1.6+d*.393;
slab(K,.735,.535,.055,x,2.816,-8.747,deep);
slab(K,.616,.434,.06,x,2.816,-8.704,mint);
for(const k of [-1,0,1])slab(K,.02,.423,.012,x+k*.131,2.816,-8.666,0xa3c2ac);
slab(K,.04,.155,.05,x-d*.304,2.79,-8.644,lip);
}

mkTools=[new Se,new Se];const [left,right]=mkTools;K.add(...mkTools);
for(let i=0;i<4;i++){
const y=.024+i*.104;
Xe(left,[[.01,0],[.18,.01],[.295,.14],[.31,.207],[.28,.206],[.2,.122],[.01,.07]],.19,y,.07,porcelain,glaze);
band(left,.306,.19,y+.174,.07,i%2?ruby:jade);
}
enamel(left,.186,.47,-.32,.235,-.15,0xf3cd86);
for(const y of [.04,.39,.46])band(left,.18,-.32,y,-.15,ruby);
for(let i=0;i<7;i++)W(left,.022,.6,-.32+(i-3)*.039,.64+i%3*.034,-.15+(i%2)*.075,i%2?wood:ruby,{rz:(3-i)*.073,cast:false});
enamel(right,.46,.049,0,.035,.03,wood);band(right,.41,0,.065,.03,brass);
Xe(right,[[.01,.06],[.22,.06],[.33,.225],[.293,.405],[.18,.508],[.03,.514]],0,0,0,0xe4e4cc,glaze);
Ve(right,.166,.036,.32,.32,0,wood,glaze);
W(right,.091,.36,-.322,.33,0,0xd9debb,{rz:.91,...glaze});
band(right,.295,0,.39,0,jade);
W(right,.205,.054,0,.521,0,jade,glaze);J(right,.088,0,.59,0,brass,metal);
mkTools.forEach(bake);
const bell=mkBell=new Se;K.add(bell);
enamel(bell,.34,.075,0,.04,0,wood);band(bell,.279,0,.09,0,ruby);
J(bell,.255,0,.125,0,brass,{sy:.9,...metal});band(bell,.243,0,.137,0,lip);
enamel(bell,.031,.092,0,.369,0,black);enamel(bell,.079,.036,0,.416,0,ruby);
bake(bell);


const tile=(round)=>{
const map=bi(192,192,ctx=>{
ctx.translate(96,96);
const rim=(r,c)=>{
ctx.fillStyle=c;ctx.beginPath();
if(round)ctx.arc(0,0,r,0,2*Math.PI);
else ctx.roundRect(-r,-r,r*2,r*2,20);
ctx.fill();
};
if(round){rim(96,'#321e14');rim(92,'#f7c96e');rim(86,'#a93620');rim(79,'#ffecb4')}
else{rim(96,'#9b622d');rim(91,'#fff2be');rim(87,'#1a6d60');rim(80,'#338679')}
const shadow=ctx.createRadialGradient(0,4,14,0,0,87);
shadow.addColorStop(0,'#321209aa');shadow.addColorStop(1,'#32120900');rim(86,shadow);
});
return new Yn({map,transparent:true,depthWrite:false});
};
const prep=tile(true),ready=tile(false),geo=new zn(1.106,1.106);
for(const s of re){
const flat=(m,y,z)=>{
const mesh=new ht(geo,m);mesh.position.set(s.x,y,z);mesh.name='dyn';mesh.rotation.x=-Math.PI/2;
mesh.visible=false;K.add(mesh);return mesh;
};
s.trivet=flat(prep,1.814,s.z);s.pad=flat(ready,1.233,-4.35);s.trivet.scale.setScalar(.75);s.pad.scale.setScalar(.91);
s.ring.scale.setScalar(.63);s.ring.position.y=1.842;
}
}
function mkPassEnds(half){
mkBell.position.set(.77-half,1.231,-4.34);
mkBell.visible=!re.some(s=>s.unlocked&&Math.abs(s.x-mkBell.position.x)<1.04);
mkTools.forEach((tool,i)=>{
tool.position.set((i?1:-1)*(half-.78),1.81,-5.57);
tool.visible=!re.some(s=>s.unlocked&&Math.abs(s.x-tool.position.x)<1.18);
});
}
// Use the same snapshot as the status panel. Only the label moves with the camera.
function mkPrepTimers(layer,point){
const timers=new Map;
return ()=>{
const compact=point(.575,1.83,-4.93).x-point(-.575,1.83,-4.93).x<24;
for(const s of re){
let el=timers.get(s);
const sec=s.nextSecs;
const queued=!!(crew70?.enabled()&&s.wait60&&!s.busy&&!hands65.working()&&!hands65.brewing());
if(!s.unlocked||!queued&&(!s.busy||!sec||!K0(s))){if(el&&(!el.hidden||el.textContent||el.dataset.queue)){el.hidden=el.disabled=true;el.textContent='';el.dataset.queue='';el.dataset.gold='false';el.removeAttribute('aria-label')}continue}
if(!el){
el=document.createElement('button');el.type='button';el.className='mk-prep';
el.onclick=()=>{if(!el.hidden&&(el.classList.contains('idle70')||gold64(s,K0(s))))Q0(s)};

el.dataset.slot=s.idx;el.id='mk-timer-'+s.idx;layer.append(el);timers.set(s,el);
}
const p=point(s.x,1.83,-4.93),r=point(s.x+.575,1.83,-4.93),l=point(s.x-.575,1.83,-4.93);
const width=Math.min(39,r.x-l.x-4);
el.hidden=p.off||p.y<45||p.y>innerHeight-40||width<14;
if(el.hidden)continue;
const units=compact||width<(sec>=10?26:18)?(sec>=10&&width<19?'':'s'):'秒';
if(el.dataset.unit!==units)el.dataset.unit=units;
el.classList.toggle('idle70',queued);
el.classList.toggle('batch70',!queued&&s.busy>1);
if(queued){el.textContent='幫手';el.dataset.queue='';el.dataset.gold='wait';el.disabled=false;el.setAttribute('aria-label','接手 '+s.name);el.style.left=p.x+'px';el.style.top=p.y+'px';el.style.width=Math.max(26,width)+'px';el.style.fontSize='11px';continue}
const gold=gold64(s,K0(s));
if(el.dataset.gold!==String(gold)){
 el.dataset.gold=String(gold);el.disabled=!gold;
 if(gold)el.setAttribute('aria-label',s.name+' · 即刻出餐');else el.removeAttribute('aria-label')
}
el.classList.toggle('bulk63',groupMeal63(s.idx));el.classList.toggle('self66',hands65.working()&&hands65.station()===s);
const queue=s.wait60?(width<25?'+' : '等')+s.wait60:'';
if(el.dataset.queue!==queue)el.dataset.queue=queue;
const text=crew70?.enabled()&&s.busy>1&&width>=31?sec+'s×'+s.busy:sec+units;
if(el.textContent!==text)el.textContent=text;
el.style.left=p.x+'px';el.style.top=p.y+'px';el.style.width=width+'px';
el.style.fontSize=(width<21?10:width<29?11:13)+'px';
}
};
}

function mkDishList(g){
return [...new Set(g.items)].map(s=>({s,n:g.items.filter(i=>i===s).length,done:(g.billItems||[]).filter(i=>i.idx===s.idx).length}));
}
function mkPromotions(layer,point){
const list=new Map,bar=document.createElement('div');
bar.id='mk-rise';bar.hidden=true;
bar.innerHTML='<div><b></b><small></small></div><button type="button"></button><button type="button" aria-label="收起晉升">×</button>';
const [buy,cancel]=bar.querySelectorAll('button'),badge=bar.querySelector('b');
layer.append(bar);
let quote;
function close(){quote?.b.classList.remove('choose');bar.hidden=true;quote=null}
cancel.onclick=close;
document.addEventListener('pointerdown',e=>{if(quote&&!bar.contains(e.target))close()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function price(){
const {name,p,r,cost}=quote;
const title=name+' Lv.'+team3.level(p)+' → '+team3.level({...p,rank:r+1});
if(badge.textContent!==title)badge.textContent=title;
const diff=Math.max(0,Math.ceil(cost-q));
const text='晉升 $'+cost+(diff?'\n差 $'+diff:'');
if(buy.textContent!==text)buy.textContent=text;
if(buy.disabled!==!!diff)buy.disabled=!!diff;
}
buy.onclick=()=>{
if(!quote)return;
const {s,p,r,name}=quote;
close();
if(mkWorld.rise(s,p,r))X(name+' 已晉升至 Lv.'+team3.level(p))
};
return ()=>{
const marks=[],flow=de('mk-flow');
const live=(Ws==='overview'||Ws==='kitchen')&&de('mk-coach').hidden&&layer.offsetWidth>0;
let valid=false;
for(const s of re){
const p=live&&s.unlocked&&team3.at(s.id);
const g=p&&team3.next(p);
let b=list.get(s.id);
if(!g?.ready){if(b&&!b.hidden)b.hidden=true;continue}
const pos=s.chef.group.position;const {x,y,off}=point(pos.x,2.84,pos.z);
if(off||x<16||x>innerWidth-16||y<48||y>innerHeight-85){if(b&&!b.hidden)b.hidden=true;continue}
const name=team3.cats[p.id].name,r=p.rank,cost=g.cost;
if(!b){
b=document.createElement('button');b.type='button';b.className='mk-up';b.innerHTML='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M1 8L8 1L15 8H10V15H6V8Z"/></svg>';
list.set(s.id,b);layer.append(b)
}
const title=s.name+' · '+name+' 晉升 $'+cost;
if(b.title!==title||b.chef!==p||b.station!==s){
b.chef=p;b.station=s;b.title=title;b.setAttribute('aria-label',title);
b.onclick=()=>{
if(team3.at(s.id)!==p||p.rank!==r||!team3.next(p)?.ready)return close();
close();quote={s,p,r,cost,name,b};b.classList.add('choose');
bar.querySelector('.mk-dish')?.remove();
bar.insertAdjacentHTML('afterbegin',mkIcon(s));
bar.querySelector('small').textContent=['速度額外 +12%','每 3 輪多煮 1 份 · 塞單可加爐','品質額外 +10 點','每 2 輪可多煮 1 份'][r];
price();bar.hidden=false
}
}
if(quote&&quote.s===s&&quote.p===p&&quote.r===r)valid=true;
b.classList.toggle('poor',q<cost);
marks.push({b,x,y})
}
if(quote)valid?price():close();
layer.classList.toggle('mk-rising',!!marks.length);
if(!marks.length){if(flow?.dataset.room)flow.removeAttribute('data-room');return}
marks.sort((a,b)=>a.x-b.x);
let low=innerHeight;
marks.forEach(({b,x,y},i)=>{
const tight=x-marks[i-1]?.x<26||marks[i+1]?.x-x<26;
const h=tight?(innerHeight<410?20:24):26;
y-=h+(tight&&i%2?h+2:0);
low=Math.min(low,y);
if(b.hidden)b.hidden=false;
const css='left:'+(x-h/2)+'px;top:'+y+'px;width:'+h+'px;height:'+h+'px';
if(css!==b.layout)b.style.cssText=b.layout=css
});
if(flow){
const gap=low-flow.getBoundingClientRect().top;
const room=innerHeight<=500||gap<62?'small':gap<128?'slim':'all';
if(flow.dataset.room!==room)flow.dataset.room=room
}
}
}

// MK owner's shifts run only on this floor. Neither a save nor an idle forecast
// can keep a worker off payroll. A successful action actually takes over a task.
const hands65=(()=>{
 let goldAt=-1e6,chain=0,at=-1e6,hold=false,post=-1,floor=false,restUntil=-1e6,priorityUntil=-1e6,firstPass=false;
 let ownJob=null,relieved=null,cooked=0,sent=0,saved=0,notice=-1e6;
 const local=()=>!!mkWorld&&mkWorld.current===0&&mkWorld.here522()?.mode60==='house';
 const live=()=>local()&&!mkTutor.active()&&!mkWorld.sleeping&&!Zi&&!business60?.hold;
 const open=j=>j?.type==='serve'&&!j.ship&&j.table?.customer===j.cust&&!!j.cust?.bubble;
 const eligible=j=>open(j)&&!!j.snap?.cooked;
 function ready(pass=false){
  if(!live())return [];
  const list=In.filter(eligible);
  for(const w of $e)if((!pass||!w.tray.visible)&&eligible(w.task)){list.push(w.task);if(eligible(w.task.side))list.push(w.task.side)}
  return list.sort((a,b)=>a.readyAt-b.readyAt)
 }
 function matches(j){
  if(!eligible(j))return [];
  const by=new Map([[j.cust,j]]);
  for(const k of [...ready(),...In]){
   if(open(k)&&k.station===j.station&&!by.has(k.cust)&&(k.snap?.menu??k.station.price)===j.snap.menu)by.set(k.cust,k)
  }
  return [...by.values()]
 }
 const tpost=()=>re[post]??re[0];
 const working=()=>!!ownJob&&!ownJob.snap.cooked&&In.includes(ownJob);
 const candidate=s=>{
 if(!live()||working()||brewing())return null;
 const a=In.filter(j=>open(j)&&j.station===s&&!j.snap?.cooked&&!j.snap?.brew65&&!j.snap?.tapCount);
 return a.find(crew70.waiting)||a.find(j=>[0,6].includes(s.idx)?mkTimeLeft(j.snap)>.45&&j.snap.progress<.9:mkTimeLeft(j.snap)>=1.8&&j.snap.progress<.65)
 };
 const tea=()=>candidate(tpost()),roast=()=>candidate(re[6]);
 const streak=()=>nn>=at&&nn-at<=10?chain:0;
 function win(j,delivery=false){
  const k=crew70.skill(delivery?1:0);
  if(delivery)j.snap.handService70=15+(k>=1?15:0)+(k>=3?15:0);
  else j.snap.handCook70=j.snap.grade68!=null&&!j.snap.hand67?0:(k>=2?30:15);

  if(delivery||j.snap.handCook70)mkCost71.mark(crew70,j);
  chain=Math.min(5,streak()+1);at=nn;
  const tip=Math.min(chain+1,9-(j.snap.tip65||0));
  j.snap.tip65=Math.min(9,(j.snap.tip65||0)+tip);
  stat61.open(mkWorld.here522()).manual=true;
  return {combo:chain,tip,bonus:delivery?j.snap.handService70:j.snap.handCook70}
 }
 function pour(j){
  if(!live()||working()||brewing()||(j?.station===re[0]||j?.station===re[6])||!open(j)||!In.includes(j)||j.station!==tpost()||j.snap?.brew65||j.snap?.tapCount||j.snap?.cooked||j.snap?.progress>=1||!crew70.begin(j,"owner"))return false;
  const z=j.snap,before=z.progress,s=j.station,own=post===s.idx;
  if(own){
   // This serving no longer earns the staff member XP or skill bonuses.
   ownJob=j;relieved=z.relay70;z.cat=null;z.rate=Math.max(10,z.rate);
   cooked++;
  }else z.rate+=8;
  z.brew65=true;z.progress=Math.min(1,before+(own?(s.chefHired?.35:.23):.20));
  const result=win(j);
  mkPulse(s,z.progress>=1,(z.progress-before)*z.cookDur,2);
  if(z.progress>=1)mkDone(j,s);
  mkFlow.invalidate();return result
 }
 function send(j,to=j?.cust,second=false){
  if(brewing()||!ready().includes(j))return false;
  const match=matches(j).find(k=>k.cust===to);
  if(!match)return false;
  // When another identical serving is already ready, deliver that ticket.
  // Otherwise exchange the destinations, preserving both outstanding amounts.
  if(match!==j&&match.snap?.cooked)return send(match,to,second);
  const idx=In.indexOf(j),w=$e.find(w=>w.task===j||w.task?.side===j);
  if(idx>=0)In.splice(idx,1);
  else if(w){
   const other=w.task===j?j.side:w.task;
   delete w.task.side;
   if(other){
    if(w.tray.visible&&w.food?.children?.length===2){
     const gone=w.food.children[w.task===j?0:1];gone.visible=false;
     w.food.children[w.task===j?1:0].position.x=0
    }
    w.task=other
   }else{
    w.cb=null;w.path=[];w.dest=null;w.task=null;w.state='idle';w.tray.visible=false;
    if(w.food){w.tray.remove(w.food);w.food.traverse(o=>{if(o.isMesh&&!js.has(o.geometry))o.geometry.dispose()});w.food=null}
   }
  }else return false;
  if(match!==j){
   [j.cust,match.cust]=[match.cust,j.cust];
   [j.table,match.table]=[match.table,j.table];
  }
  sent++;if(floor){restUntil=nn+4;priorityUntil=nn+10}
  const result=win(j,true);
  j.pickedAt??=nn;j.menu=j.snap.menu;j.rate=j.snap.rate;
  Ly({task:j,tray:{visible:false}});mkFlow.invalidate();gt('coin');
  Un('✓ '+j.station.name,j.table.x,2.45,j.table.z,'#12634c');
  if(!second&&crew70.skill(1)>=2){
   const extra=ready().find(k=>k.cust===j.cust);
   if(extra){const more=send(extra,extra.cust,true);if(more)return {...more,double:true}}
  }
  return result
 }
 const resting=w=>floor&&w!=null&&w===$e[$e.length-1]&&$e.length>1&&w.state==='idle'&&nn<restUntil&&local();
 function skip(j){
  if(hold&&j===hold)return true;
  if(!floor||!eligible(j)||nn-j.readyAt>=1.8||!local())return false;
  if(firstPass){firstPass=false;priorityUntil=nn+10}
  if(nn>=priorityUntil)return false;
  return j===In.find(eligible)
 }
 function payroll(dt,standard){
  if((post<0&&!floor)||!local())return standard;
  let cut=0;
  if(wr()&&resting($e[$e.length-1]))cut+=uM()/wr();
  const j=brewing()?brew.j:working()?ownJob:null;
  const z=j?.snap,p=z&&team3.person(z.relay70);
  if(j&&post===j.station.idx&&p?.post&&p.site===0&&!crew70.taskFor(p)&&
    (z.work67||0)<4&&(!brew||nn-brew.worked<=1.25)){
   const share=Math.min(dt,4-(z.work67||0));z.work67=(z.work67||0)+share;
   if(dt>0)cut+=za(station3(p.post))*share/dt
  }
  const actual=Math.max(0,standard-cut/60);
  saved+=(standard-actual)*dt;return actual
 }
 function shift(k,f){
  if(brewing()||!local()||!Number.isInteger(k)||k!==-1&&!re[k]?.unlocked)return false;
  if(!!f!==floor){firstPass=!!f;priorityUntil=restUntil=-1e6}
  floor=!!f;post=k;return true
 }
 const state=()=>({post,floor,cooked,sent,saved});
 const label=()=>post>=0?(floor?'兩邊頂':'頂廚房'):(floor?'頂樓面':'頂更');
 const beats=tapRule67();
  let brew=null;
 function brewing(j){
  if(brew&&(!live()||!open(brew.j)||!In.includes(brew.j)||brew.j.snap?.cooked||performance.now()-brew.last>(brew.roast?30000:20000)||performance.now()-brew.t>(brew.roast?75000:44000)))brew=null;
  return !!brew&&(!j||brew.j===j)
 }
 function make(j,step,value){
  const time=performance.now();
  if(step==='start'){
   if(brewing()||!j||j!==candidate(re[0])||j.station!==re[0])return false;
   // The request stays with this ticket, including across cancels and restores.
   crew70.begin(j,"hand");const z=j.snap;
   if(![0,1,2].includes(z.taste68))z.taste68=Math.abs(Math.floor((j.placed??nn)*997))%3;
   brew={j,t:time,last:time,pulls:[],milk:null,amount:null,tilt:null,worked:-1e6,targets:teaPlan68(z.taste68)};
   return brew.targets
  }
  if(!j||!brewing(j)||brew.roast)return false;
  const b=brew,plan=b.targets;
  if(step==='cancel'){brew=null;return true}
  let hit=null;
  if(step==='pull'&&b.pulls.length<2&&(!b.pulls.length||time-b.last>=145)&&Number.isFinite(value)&&value>=.16&&value<=1){
   hit=plan.hit(0,value);b.pulls.push(hit)
  }
  else if(step==='milk'&&b.pulls.length===2&&b.milk===null)b.milk=time;
  else if(step==='stop'&&b.milk!==null&&b.amount===null){
   const ms=time-b.milk;
   if(ms<110){b.milk=null;return false}
   b.amount=Math.min(1,ms/plan.milkMs);hit=plan.hit(1,b.amount)
  }
  else if(step==='aim'&&b.amount!==null&&b.tilt===null&&b.aim==null)b.aim=time;
  else if(step==='tilt'&&b.aim!=null&&b.tilt===null){
   if(time-b.aim<165){b.aim=null;return false}
   b.tilt=time;b.x=plan.aim(time-b.aim);hit=plan.hit(2,b.x)
  }
  else if(step==='finish'&&b.tilt!==null&&time-b.tilt>=600){
   brew=null;
   const z=j.snap,s=j.station,own=post===0;
   const stars=+b.pulls.every(Boolean)+Number(plan.hit(1,b.amount))+Number(plan.hit(2,b.x));
   const quality=[4,7,11,14][stars];
   z.cat=null;cooked++;
   z.rate=Math.max(0,z.rate||0)+quality;
   z.brew65=true;z.hand67=stars>=2;z.grade68=stars;
   const result=win(j);
   mkDone(j,s);mkFlow.invalidate();gt('coin');
   return {...result,stars,quality,extra:teaExtra68(z,z.menu),pair:stars>=2?pair69.stamp(mkWorld.here522(),0,re.filter(x=>x.unlocked).length,crew70.skill(0)===3):''}
  }else return false;
  b.last=time;b.worked=nn;
  return {hit,t:time,x:b.x,level:b.amount}
 }
 function bbq(j,step,v){
  const t=performance.now();
  if(step==='start'){
   if(!j||j!==roast()||!crew70.begin(j,"hand"))return false;
   const z=j.snap;
   if(!Number.isSafeInteger(z.cut69))z.cut69=Math.abs(Math.floor((j.placed??nn)*997)+Math.round(j.station.price));
   const r=roastModel69(j.station.name,z.cut69);brew={j,t,last:t,worked:-1e6,roast:r};
   return {state:r.state,target:r.target}
  }
  if(!j||!brewing(j)||!brew.roast)return false;
  if(step==='cancel'){brew=null;return true}
  const b=brew,r=b.roast.play(step,v);if(!r)return false;
  b.worked=nn;b.last=t;
  if(b.roast.state.step!==4)return r;
  const z=j.snap,s=j.station,award=b.roast.result(z.menu);
  brew=null;
  z.cat=null;cooked++;
  z.rate=Math.max(0,z.rate||0)+award.quality;z.brew65=true;z.hand67=award.stars>=2;z.grade68=award.stars;
  const earned=win(j);mkDone(j,s);mkFlow.invalidate();gt('coin');
  return {...r,...award,...earned,pair:award.stars>=3?pair69.stamp(mkWorld.here522(),6,re.filter(x=>x.unlocked).length,crew70.skill(0)===3):''}
 }
 function chime68(hit,n){
  const c=S0();if(!c)return;
  try{
   const a=c.createOscillator(),g=c.createGain(),t=c.currentTime;
   const hz=hit?[659,784,988,1175][n]:392;
   a.frequency.setValueAtTime(hz,t);a.frequency.exponentialRampToValueAtTime(hz*(hit?1.12:.92),t+.14);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.052,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.26);
   a.connect(g);g.connect(c.destination);a.start();a.stop(t+.27)
  }catch{}
 }
 function reset(){brew=null;firstPass=false;beats.reset();ownJob=relieved=null;hold=false;goldAt=at=restUntil=priorityUntil=notice=-1e6;chain=sent=cooked=saved=0;post=-1;floor=false}
 return {cup73:()=>crew70?.cup73.note(),tip71:()=>crew70?.shift.hint()||mkCost71.hint(crew70),unspent:()=>crew70.earned()-crew70.data().path.reduce((a,b)=>a+b),owns:j=>ownJob===j,take(j){if(!live()||!crew70.take(j))return false;ownJob=j;return true},working,left:()=>Math.ceil(Math.max(0,10-nn+at)),canGold:()=>nn-goldAt>=7,gold:()=>{goldAt=nn},live,local,tea,ready,pour,send,streak,icon:mkIcon,pause:v=>hold=v,held:j=>!!hold&&j===hold,reset,shift,state,label,skip,strike:beats.strike,make,bbq,roast,drink:()=>candidate(re[0]),duo:()=>local()?pair69.label(mkWorld.here522()).replace(!re[6].unlocked?/欠燒味.*/:/^$/,''):'',chime68,brewing,resting,payroll,matches,
  choose:()=>{if(live())business60.show('owner66')},station:tpost,
  list:()=>re.filter(s=>s.unlocked).map(s=>({name:s.name,idx:s.idx,icon:mkIcon(s),hired:s.chefHired})),
  rates:()=>({cook:re[post]?.chefHired?za(re[post]):0,floor:wr()?uM()/wr():0})}
})();

function mkLabels(){
const layer=document.createElement('div'),tags=new Map();
layer.id='mk-tickets';document.body.append(layer);
const pos=new D;
const point=(x,y,z)=>{
const p=pos.set(x,y,z).project(Xt);
return {x:Math.round((p.x+1)*innerWidth/2),y:Math.round((1-p.y)*innerHeight/2),off:p.z>1||p.z< -1};
};
const updateHost=mkHostLabel(layer,point),hands=handsView65(layer,point,tags,hands65);
const badges=mkPromotions(layer,point),updateTimers=mkPrepTimers(layer,point);
return ()=>{
if(!mkWorld)return;
badges();updateTimers();updateHost();hands();
if(ql.visible&&Ws==='overview'&&hands65.live()){
 const tag=point(ql.position.x,ql.position.y,ql.position.z);
 const left=innerWidth<650?7:innerWidth*.5-128;
 if(tag.y>innerHeight-161&&tag.x>left-94&&tag.x<left+468)ql.visible=false
}
const passY=mkFlow.placePass(point)||point(0,1.24,-3.8).y;
const live=new Set,boxes=[],tiny=cn.length>4||innerWidth<357;
for(const g of Xs){
if(!g.bubble||g.table?.customer!==g||g.table.state==='dirty'||g.state==='leave')continue;
const last=g.table.places.at(-1).t;
const pt=point((g.table.x+last.x)/2,g.table.places.length>1?3.06:g.table.seat.z<g.table.z?3.3:2.28,(g.table.z+last.z)/2);
if(pt.off||pt.x<0||pt.x>innerWidth||pt.y<83||pt.y>innerHeight-61)continue;
live.add(g);
let b=tags.get(g);
if(!b){
b=document.createElement('button');b.className='mk-order';
b.onclick=()=>{if(g.table?.customer===g)mkDescribe(g.table)};
tags.set(g,b);layer.append(b);
}
const promise61=fine60.clock61(g);
const sig=promise61+mkTableName(g.table)+g.items.map(s=>s.name).join('/')+'-'+g.servedCount+'-'+tiny;
if(sig!==b.dataset.key){
const items=mkDishList(g);b.dataset.key=sig;
const title=mkTableName(g.table)+' '+g.party+'位　'+items.map(a=>a.s.name+' ×'+a.n+'（已上 '+a.done+'）').join('、');
b.title=title+(promise61?' · 貴賓承諾 '+promise61:'');b.setAttribute('aria-label',b.title);
b.style.setProperty('--side',(tiny?24:32)+'px');
const group=g.table.places.length>1?'拼':g.table.places[0].t.book.length>1?'搭':'';
b.innerHTML='<em>'+(g.terms?.f60?.v?'★':g.terms?.meal60?'常':group)+g.party+'位'+(promise61?'<br>'+promise61:'')+'</em>'+items.slice(0,3).map(a=>'<span'+(a.n===a.done?' class="served"':'')+'>'+mkIcon(a.s)+(a.n>1?'<b>'+(a.done?a.done+'/':'×')+a.n+'</b>':'')+'</span>').join('')+(items.length>3?'<em>+'+(items.length-3)+'</em>':'');
}
b.hidden=false;const w=b.offsetWidth,h=b.offsetHeight;
const x=xe(pt.x,4+w/2,innerWidth-4-w/2);
let y=pt.y;
for(let k=0;k<boxes.length;k++){
const clash=boxes.find(o=>Math.abs(o.x-x)<(w+o.w)/2+2&&y-h<o.y+6&&y>o.y-o.h-6);
if(!clash)break;y=clash.y-clash.h-7;
}
if((Ws==='overview'||Ws==='kitchen')&&y-h<passY+3){
y=passY+h+3;
for(let k=0;k<boxes.length;k++){
const clash=boxes.find(o=>Math.abs(o.x-x)<(w+o.w)/2+2&&y-h<o.y+6&&y>o.y-o.h-6);
if(!clash)break;y=clash.y+h+7;
}
}
b.hidden=y-h<60||y>innerHeight-56;if(b.hidden)continue;b.style.left=x+'px';b.style.top=y+'px';boxes.push({x,y,w,h});
}
for(const [g,b] of tags)if(!live.has(g)){b.remove();tags.delete(g)}
}
}

u0.forEach((n,e)=>{n.x=[0,3,-3,-6,6,-9,9][e];let t=new Se;t.position.set(n.x,0,-7.15),t.scale.x=.84,K.add(t),I(t,3.45,.08,3.5,0,.04,0,n.color,{cast:!1}),I(t,3.45,1.05,.75,0,.55,1.15,16247506),I(t,3.6,.16,.95,0,1.14,1.15,9067060),I(t,3.45,.9,.6,0,.48,-1.25,14206894),I(t,3.6,.14,.8,0,.99,-1.25,7044236,{metal:.35,rough:.4});let i=ai(n.name,2.7,.72,"#fff7e6","#5b3218");i.visible=false;if(e===5||e===6)for(let s=0;s<2;s++){let r=-.33+s*.66,a=[16172115,15224687,8046415,4886745][s];Xe(t,[[.03,1.06],[.16,1.06],[.18,1.14],[.18,1.42],[.09,1.54],[.07,1.62]],r,0,-1.28,a,{rough:.28}),W(t,.075,.09,r,1.66,-1.28,7029795,{rough:.5}),I(t,.2,.2,.03,r,1.3,-1.08,16775142,{cast:!1}),I(t,.14,.045,.035,r,1.34,-1.07,a,{cast:!1})}if(e===3){W(t,.035,2.4,0,2.42,-1.35,10135476,{rz:Math.PI/2,metal:.6,rough:.3});for(let s=0;s<3;s++)r0(t,-.9+s*.9,2.05,-1.35,s,.92)}if(e===1&&(Of(t,1.15,1.06,-1.2,.72,!0),$s(t,"cake",-1.15,1.06,-1.2,.85,.4)),e===0&&(Ff(t,-1.12,1.06,-1.18,.78),Xe(t,[[.03,1.06],[.3,1.06],[.36,1.2],[.3,1.62],[.14,1.76],[.03,1.78]],1.2,0,-1.15,9067060,{rough:.5}),Ve(t,.2,.035,1.52,1.45,-1.15,7029795,{ry:Math.PI/2}),W(t,.05,.3,1.2,1.86,-1.15,7029795),J(t,.09,1.2,2.04,-1.15,16172115)),e===2){Xe(t,[[.03,1.04],[.52,1.04],[.62,1.16],[.64,1.62],[.58,1.7],[.03,1.7]],0,0,-1.2,10135476,{metal:.62,rough:.32,seg:20}),Ve(t,.62,.04,0,1.7,-1.2,14147302,{rx:Math.PI/2,metal:.65,rough:.28}),W(t,.56,.05,0,1.68,-1.2,15245629,{rough:.2,cast:!1});for(let s of[-1,1])Ve(t,.16,.032,.66*s,1.45,-1.2,7029795,{ry:Math.PI/2});W(t,.025,.8,.3,1.95,-1.2,10135476,{rz:.6,metal:.6,rough:.3}),J(t,.14,.52,1.68,-1.2,14147302,{sy:.45,metal:.6,rough:.3});for(let s of[-.95,.95]){W(t,.3,.3,s,1.2,-1.2,12634320,{metal:.55,rough:.35});for(let r=0;r<5;r++)Ve(t,.28,.014,s,1.1+r*.06,-1.2,9082789,{rx:Math.PI/2,cast:!1});W(t,.025,.55,s,1.55,-1.2,9067060,{rz:s*.3})}}n.stations.forEach((s,r)=>{let a=r?.86:-.86,o={...s,zone:n,x:n.x+a*.84,z:-6,cookX:n.x+a*.84,cookZ:-7.75,level:1,basePrice:s.price,evo:0,busy:0,group:t},c=Ve(t,.62,.045,a,1.26,1.15,16172115,{rx:Math.PI/2,emissive:13404701,ei:1.1,cast:!1});c.name="dyn",o.ring=c;let h=$n(`${s.icon} ${s.name} Lv1 $${s.price}`,.68);h.position.set(a,2.08,1.25),t.add(h),o.label=h;h.visible=false;let f=new Se;f.position.set(a,1.72,1.62),t.add(f),I(f,.9,.13,.05,0,0,0,3811872,{cast:!1}),o.barFill=I(f,.84,.09,.06,-.42,0,.01,8046415,{cast:!1}),o.barFill.name="dyn",o.barFill.scale.x=.001,o.bar=f,f.visible=!1,re.push(o)})});mkBays();mkPass();{let n=new Se;mkTill=n,n.position.set(9.9,1.23,-4.31),K.add(n),I(n,.95,.32,.8,0,.16,0,3359061,{rough:.45}),I(n,.85,.5,.68,0,.55,-.05,4674921,{rough:.42}),I(n,.78,.08,.5,0,.34,.18,1976635,{rx:.28});for(let e=0;e<3;e++)for(let t=0;t<5;t++)I(n,.11,.045,.09,-.28+t*.14,.4+e*.075,.3-e*.045,[16777215,16172115,8046415,15224687,10474728][t],{rx:.28,cast:!1});I(n,.7,.5,.07,0,1.05,-.3,1976635,{rx:-.22}),I(n,.6,.4,.04,0,1.06,-.26,12577023,{emissive:7321561,ei:.65,rx:-.22,cast:!1}),I(n,.42,.07,.03,0,1.14,-.23,1332013,{rx:-.22,cast:!1}),I(n,.3,.06,.03,-.05,1,-.22,16777215,{rx:-.22,cast:!1}),W(n,.09,.5,.55,.95,-.28,16777215,{rz:Math.PI/2,rough:.6}),I(n,.34,.55,.02,.55,.62,-.1,16777215,{rx:.18,cast:!1}),I(n,.8,.06,.1,0,.1,.43,10135476,{metal:.5,rough:.35}),J(n,.05,0,.1,.5,16172115,{cast:!1});ii(n);n.traverse(o=>{if(o.isMesh)o.name="dyn"})}function m0(n,e,t,i,s,r,a){let o=new Se;o.position.set(n,0,e),K.add(o),I(o,t,.06,i,0,.03,0,s,{cast:!1});let c=1.55,l=.22;I(o,t,c,l,0,c/2,-i/2,15983560),I(o,l,c,i,-t/2,c/2,0,15983560),I(o,l,c,i,t/2,c/2,0,15983560),I(o,t*.34,c,l,-t*.33,c/2,i/2,15983560),I(o,t*.34,c,l,t*.33,c/2,i/2,15983560),I(o,t,.14,l+.06,0,c+.05,-i/2,13193026);let h=ai(r,Math.min(3.4,t*.82),.78,a,"#ffffff");return h.position.set(0,2.25,-i/2+.15),h.name="dyn",o.userData.sideSign=h,o.add(h),o}var at=m0(-11.4,3.4,4.4,6.4,12575722,"\u{1F6BB} 洗手間","#2563eb");for(let n=0;n<2;n++){let e=-1.9+n*2.1;I(at,1.5,1.35,.14,-1.35,.68,e+.85,8369865),I(at,.06,1.1,.7,-.62,.55,e+.5,6004149),J(at,.05,-.58,.75,e+.25,14147302,{metal:.6,rough:.3,cast:!1}),Xe(at,[[.03,0],[.3,0],[.24,.18],[.3,.42],[.46,.55],[.48,.66],[.4,.68],[.3,.55],[.03,.5]],-1.35,0,e+.05,16777215,{rough:.2,seg:18}),Ve(at,.42,.055,-1.35,.7,e+.05,15267064,{rx:Math.PI/2,rough:.25}).scale.z=1.15;let t=W(at,.44,.06,-1.35,1.02,e-.42,16777215,{rx:1.25,rough:.25});t.scale.z=1.12,W(at,.3,.04,-1.35,.68,e+.08,10474728,{rough:.15,cast:!1}),I(at,.9,.72,.34,-1.35,.98,e-.68,16777215,{rough:.22}),I(at,.96,.1,.4,-1.35,1.38,e-.68,15267064,{rough:.22}),W(at,.09,.06,-1.35,1.46,e-.68,14147302,{metal:.65,rough:.25,cast:!1}),W(at,.07,.55,-1.35,.3,e-.55,10135476,{metal:.55,rough:.35}),W(at,.16,.34,-.68,.95,e-.35,16777215,{rx:Math.PI/2,rough:.65}),I(at,.26,.42,.02,-.68,.62,e-.16,16777215,{cast:!1}),W(at,.3,.55,-.72,.28,e+.55,6583435,{rough:.5}),W(at,.32,.07,-.72,.58,e+.55,4674921)}for(let n=0;n<2;n++){let e=-1.6+n*1.9;I(at,1,.72,.9,1.45,.38,e,9067060,{rough:.55}),I(at,.86,.5,.04,1,.42,e,7029795),J(at,.045,.96,.45,e,16172115,{cast:!1}),I(at,1.12,.12,.98,1.45,.8,e,16777215,{rough:.25}),Xe(at,[[.03,.78],[.3,.78],[.42,.9],[.44,.98],[.38,.99],[.28,.88],[.03,.85]],1.42,0,e,16777215,{rough:.18,seg:18}),W(at,.07,.04,1.42,.88,e,10135476,{metal:.65,rough:.25,cast:!1}),W(at,.045,.42,1.82,1.08,e,14147302,{metal:.7,rough:.22}),W(at,.04,.42,1.64,1.28,e,14147302,{rz:Math.PI/2,metal:.7,rough:.22}),W(at,.035,.16,1.45,1.2,e,14147302,{metal:.7,rough:.22});for(let t of[-.24,.24])W(at,.04,.16,1.82,1,e+t,14147302,{metal:.7,rough:.22}),I(at,.2,.045,.06,1.82,1.1,e+t,14147302,{metal:.7,rough:.22,cast:!1}),I(at,.06,.045,.2,1.82,1.1,e+t,14147302,{metal:.7,rough:.22,cast:!1});I(at,.09,1.1,.92,2.06,1.78,e,7029795),I(at,.05,.98,.8,2.02,1.78,e,12577023,{emissive:7321561,ei:.4,cast:!1}),I(at,.2,.3,.14,1.78,1.02,e+.34,8046415,{rough:.4}),W(at,.035,.12,1.78,1.22,e+.34,3359061,{cast:!1})}Vl(at,1.5,2.2,.8,3112299);var g0=$n("\u{1F6BB} 洗手間",.85,"#dbeafe","#1e40af");g0.position.set(-11.4,3.15,3.4);K.add(g0);var Wl=new Se;Wl.position.set(-11.4,2.72,6.85);K.add(Wl);I(Wl,1.9,.2,.06,0,0,0,3811872,{cast:!1});var To=I(Wl,1.8,.14,.07,-.9,0,.01,8046415,{cast:!1});To.name="dyn";var Rl=$n("\u2728 乾淨",.62,"#ecfdf5","#14532d");Rl.position.set(-11.4,3.05,6.85);K.add(Rl);var rn=m0(11.4,3.4,4.4,6.4,14930872,"\u{1F4E6} 倉庫\xB7休息","#7b4a21");for(let n=0;n<3;n++)for(let e=0;e<3;e++){let t=-1.35+e*1.05,i=.36+n*.68,s=[14203274,13213803,15257518][(n+e)%3];I(rn,.95,.62,.8,t,i,-2.35,s,{ry:(n+e)*.05,rough:.8});for(let r of[-.2,0,.2])I(rn,.97,.07,.82,t,i+r,-2.35,10910788,{ry:(n+e)*.05,cast:!1});I(rn,.4,.26,.03,t,i,-1.93,16775142,{ry:(n+e)*.05,cast:!1}),I(rn,.3,.06,.035,t,i+.05,-1.92,13193026,{ry:(n+e)*.05,cast:!1})}for(let n=0;n<4;n++){let e=-2.2+n*1.05,t=[16172115,15224687,8046415,4886745][n];Xe(rn,[[.03,0],[.28,0],[.34,.2],[.36,.45],[.34,.7],[.28,.88],[.03,.9]],1.55,0,e,t,{rough:.55,seg:16});for(let i of[.18,.45,.72])Ve(rn,.355,.028,1.55,i,e,7029795,{rx:Math.PI/2,rough:.6});W(rn,.27,.06,1.55,.92,e,9067060,{rough:.6}),J(rn,.07,1.55,.98,e,7029795,{cast:!1})}{let n=new Se;n.position.set(-.7,0,1.9),rn.add(n),I(n,2.3,.42,1,0,.38,0,2060127,{rough:.68});for(let e of[-.56,.56]){let t=J(n,.52,e,.62,-.02,3116918,{sy:.42,rough:.7});t.scale.z=.85;let i=J(n,.5,e,1.02,.38,3116918,{sy:.95,rough:.7});i.scale.z=.36}for(let e of[-1.12,1.12]){I(n,.3,.72,1.02,e,.62,0,2060127,{rough:.68});let t=J(n,.3,e,.98,0,3116918,{sy:.55,rough:.7});t.scale.z=1.6}I(n,.55,.55,.16,-.75,.85,.28,16172115,{rz:.18,rough:.7}),I(n,.5,.5,.15,.8,.82,.3,15224687,{rz:-.14,rough:.7});for(let[e,t]of[[-1,-.4],[1,-.4],[-1,.4],[1,.4]])W(n,.05,.2,e,.1,t,7029795)}{let n=new Se;n.position.set(1.35,0,1.9),rn.add(n),W(n,.52,.08,0,.56,0,9067060,{rough:.5}),Ve(n,.52,.03,0,.6,0,14263361,{rx:Math.PI/2,metal:.4,rough:.35}),Xe(n,[[.03,0],[.34,0],[.16,.12],[.1,.42],[.2,.52]],0,0,0,7029795,{rough:.5}),ys(n,-.18,.6,.1,13204285,!1),$s(n,"eggtart",.26,.6,-.14,.72,.4)}for(let n=0;n<3;n++){let e=-1.6+n*.75;I(rn,.62,1.7,.5,e,.92,.55,6583435,{rough:.45,metal:.25}),I(rn,.52,1.56,.04,e,.94,.82,8228515,{rough:.42,metal:.25});for(let t=0;t<4;t++)I(rn,.34,.035,.03,e,1.52-t*.09,.85,4674921,{cast:!1});I(rn,.05,.3,.05,e+.2,.95,.86,14147302,{metal:.65,rough:.25,cast:!1}),I(rn,.2,.14,.03,e,1.72,.85,16172115,{cast:!1});for(let t of[-.24,.24])I(rn,.08,.14,.42,e+t,.07,.55,4674921)}var x0=$n("\u{1F4E6} 倉庫 \xB7 員工休息",.85,"#fff7e6","#7b4a21");x0.position.set(11.4,3.15,3.4);K.add(x0);var cn=[];function qo(n,e,t,i=.7){let s=bi(n,e,t);return new ti({map:s,roughness:i,metalness:.04})}var Uo=qo(512,512,(n,e,t)=>{for(let i=0;i<8;i++)for(let s=0;s<8;s++)n.fillStyle=(i+s)%2?"#dff3ea":"#f7ead2",n.fillRect(s*64,i*64,64,64),n.strokeStyle="rgba(47,125,107,.35)",n.lineWidth=3,n.strokeRect(s*64+2,i*64+2,60,60),n.fillStyle="rgba(255,255,255,.28)",n.fillRect(s*64+6,i*64+6,52,14)},.32);Uo.map.wrapS=Uo.map.wrapT=ki;Uo.map.repeat.set(6,1.2);var No=new ht(new zn(27.6,2.6),Uo);No.position.set(0,2.55,-9.4);No.receiveShadow=!0;K.add(No);var cy=qo(512,512,(n,e,t)=>{n.fillStyle="#fffaf0",n.fillRect(0,0,e,t);for(let i=0;i<34;i++)n.strokeStyle=`rgba(190,160,130,${.12+Math.random()*.2})`,n.lineWidth=1+Math.random()*2.5,n.beginPath(),n.moveTo(Math.random()*e,0),n.bezierCurveTo(Math.random()*e,t*.35,Math.random()*e,t*.65,Math.random()*e,t),n.stroke()},.22),Bp=qo(512,512,(n,e,t)=>{n.fillStyle="#5fae94",n.fillRect(0,0,e,t);for(let i=0;i<2600;i++)n.fillStyle=`rgba(${10+Math.random()*40},${90+Math.random()*60},${75+Math.random()*45},.25)`,n.fillRect(Math.random()*e,Math.random()*t,3,3);n.strokeStyle="rgba(255,230,180,.5)",n.lineWidth=3,n.setLineDash([10,8]);for(let i=1;i<4;i++)n.beginPath(),n.moveTo(i*128,0),n.lineTo(i*128,t),n.stroke()},.62);function ly(n,e){return qo(640,800,(t,i,s)=>{t.fillStyle="#fff7e6",t.fillRect(0,0,i,s),t.fillStyle="#7b241c",t.fillRect(0,0,i,118),t.fillStyle="#ffe9a8",t.font="900 58px 'PingFang TC','Microsoft JhengHei',sans-serif",t.textAlign="center",t.fillText(n,i/2,80),t.textAlign="left",e.forEach((r,a)=>{let o=205+a*108;t.fillStyle="#5b3218",t.font="900 46px 'PingFang TC','Microsoft JhengHei',sans-serif",t.fillText(r[0],52,o),t.fillStyle="#b45309",t.textAlign="right",t.fillText(r[1],i-52,o),t.textAlign="left",t.strokeStyle="rgba(180,120,60,.35)",t.setLineDash([4,8]),t.beginPath(),t.moveTo(52,o+34),t.lineTo(i-52,o+34),t.stroke(),t.setLineDash([])}),t.strokeStyle="#d99a4e",t.lineWidth=12,t.strokeRect(10,10,i-20,s-20)},.55)}[[-12.1,"今日推介",[["絲襪奶茶","$22"],["菠蘿油","$20"],["燒味飯","$58"],["楊枝甘露","$38"]]],[12.1,"餐牌 MENU",[["餐蛋麵","$42"],["雲吞麵","$48"],["蛋撻","$16"],["鴛鴦","$24"]]]].forEach(([n,e,t])=>{let i=new ht(new zn(2.5,3.1),ly(e,t));i.position.set(n,3.35,-9.28),K.add(i),I(K,2.7,3.3,.1,n,3.6,-9.42,7029795)});function hy(n,e,t){return qo(512,640,(i,s,r)=>{let a=i.createLinearGradient(0,0,0,r);a.addColorStop(0,t),a.addColorStop(1,"#fff7e6"),i.fillStyle=a,i.fillRect(0,0,s,r),i.font="220px sans-serif",i.textAlign="center",i.fillText(n,s/2,300),i.fillStyle="#5b3218",i.font="900 62px 'PingFang TC','Microsoft JhengHei',sans-serif",i.fillText(e,s/2,470),i.fillStyle="#c94f42",i.font="900 40px sans-serif",i.fillText("MEOW KEE",s/2,555),i.strokeStyle="#ffffff",i.lineWidth=16,i.strokeRect(12,12,s-24,r-24)},.6)}[[-9.7,"\u{1F431}","貓店長推介","#ffd6e7"],[9.7,"\u{1F9CB}","即拉即飲","#bfe8d8"]].forEach(([n,e,t,i])=>{let s=new ht(new zn(1.9,2.4),hy(e,t,i));s.position.set(n,3.7,-9.33),K.add(s)});var v0=ai("\u2728 喵記 \u2728",5.2,1.05,"#2a1030","#ff8fd0");v0.position.set(0,6.05,-9.3);v0.visible=false;var uy=a0;Cr(0,6.05,-8.9,8,2.4,.7);var fy=new Yn({map:uy,transparent:!0,opacity:.27,depthWrite:!1,blending:la});for(let[n,e]of[[-3.6,.4],[0,.4],[3.6,.4],[-3.6,3.9],[0,3.9],[3.6,3.9],[-8.4,-5.1],[0,-5.1],[8.4,-5.1],[0,7.2]]){let t=new ht(new zn(4.6,4.6),fy);t.rotation.x=-Math.PI/2,t.position.set(n,.055,e),t.renderOrder=1,K.add(t)}var Xl=new ht(new zn(26,17),new Yn({color:16769203,transparent:!0,opacity:.03,depthWrite:!1}));Xl.rotation.x=-Math.PI/2;Xl.position.set(0,.045,1.2);Xl.renderOrder=1;K.add(Xl);(function(){let e=new Se;e.position.set(-8.3,0,7.5),e.rotation.y=.5,K.add(e),I(e,3.2,1,1.1,0,.52,0,8079905,{rough:.55});for(let r=0;r<3;r++)I(e,.9,.72,.05,-1.02+r*1.02,.52,.57,5977112),J(e,.05,-.68+r*1.02,.52,.62,16172115,{cast:!1});I(e,3.35,.14,1.25,0,1.08,0,16172115,{metal:.35,rough:.35});for(let[r,a]of[[-1.55,-.5],[1.55,-.5],[-1.55,.5],[1.55,.5]])W(e,.045,1.25,r,1.75,a,11569733,{metal:.65,rough:.28});I(e,3.25,.08,.5,0,2.42,-.32,8079905,{rough:.5}),I(e,3.35,.06,.55,0,2.49,-.32,16172115,{metal:.35,rough:.35});let t=I(e,3.1,1.15,1,0,1.72,0,12577023,{opacity:.2,rough:.08,cast:!1});t.name="dyn";let i=[["cake","strawberry","matcha","eggtart","roll"],["pudding","mango","eggtart","strawberry","cake"]];for(let r=0;r<2;r++){I(e,3,.06,.92,0,1.26+r*.58,0,16777215,{rough:.3}),I(e,3,.035,.05,0,1.3+r*.58,.47,14263361,{metal:.45,rough:.3,cast:!1});for(let a=0;a<5;a++){let o=-1.2+a*.6;$s(e,i[r][a],o,1.3+r*.58,.08,.64,(a-2)*.18),I(e,.34,.16,.025,o,1.38+r*.58,.5,16775142,{rx:-.25,cast:!1}),I(e,.22,.045,.03,o,1.4+r*.58,.51,13193026,{rx:-.25,cast:!1})}}W(e,.03,2.7,0,2.28,.42,16769203,{rz:Math.PI/2,emissive:16763256,ei:1.2,cast:!1});let s=$n("\u{1F370} 今日甜品",.8);s.position.set(0,2.95,0),s.userData.caseKey="desserts",e.add(s)})();(function(){let e=new Se;e.position.set(8.3,0,7.5),e.rotation.y=-.5,K.add(e),I(e,3.2,1,1.1,0,.52,0,9383727,{rough:.55});for(let s=0;s<3;s++)I(e,.9,.72,.05,-1.02+s*1.02,.52,.57,7216927),J(e,.05,-.68+s*1.02,.52,.62,16172115,{cast:!1});I(e,3.35,.14,1.25,0,1.08,0,16172115,{metal:.35,rough:.35});for(let[s,r]of[[-1.55,-.5],[1.55,-.5],[-1.55,.5],[1.55,.5]])W(e,.045,1.4,s,1.82,r,11569733,{metal:.65,rough:.28});I(e,3.25,.1,1.15,0,2.56,0,9383727),W(e,.03,2.7,0,2.44,.42,16763274,{rz:Math.PI/2,emissive:16751165,ei:1.3,cast:!1});let t=I(e,3.1,1.3,1,0,1.8,0,16769203,{opacity:.18,rough:.1,cast:!1});t.name="dyn",W(e,.04,2.9,0,2.35,0,10135476,{rz:Math.PI/2,metal:.6,rough:.3});for(let s=0;s<4;s++)r0(e,-1.15+s*.77,2.18,0,s,.8);I(e,2.9,.07,.8,0,1.18,0,14147302,{metal:.5,rough:.3});for(let s=0;s<4;s++)Xi(e,"燒味飯",-1.15+s*.77,1.22,.05,.82);let i=$n("\u{1F356} 明爐燒味",.8,"#ffe9e0","#7b241c");i.position.set(0,2.95,0),i.userData.caseKey="roasts",e.add(i),Cr(8.3,1.9,7.9,3.6,2.2,.5)})();var Bn=new Se;K.add(Bn);for(let n of[-1.6,5.9]){for(let e=0;e<=16;e++){let t=-8+e,i=4.55-Math.sin(e/16*Math.PI)*.55;J(Bn,.085,t,i,n,[16767370,16758725,11004093,10474728][e%4],{emissive:16763256,ei:1.1,cast:!1})}W(Bn,.018,16.4,0,4.62,n,4861474,{rz:Math.PI/2,cast:!1})}for(let n of[-6.4,-3.2,3.2,6.4]){W(Bn,.025,.7,n,5.85,6.6,4861474);let e=J(Bn,.27,n,5.5,6.6,15224655,{emissive:13183530,ei:.55,sy:1.15});e.scale.z=.85;for(let t=0;t<5;t++)Ve(Bn,.265-Math.abs(t-2)*.035,.014,n,5.27+t*.12,6.6,12131356,{rx:Math.PI/2,cast:!1}).scale.z=.85;W(Bn,.13,.08,n,5.85,6.6,16172115),W(Bn,.13,.08,n,5.17,6.6,16172115);for(let t=0;t<5;t++)W(Bn,.012,.34,n-.08+t*.04,4.97,6.6,16172115,{cast:!1});Bn.add(Cr(n,5.5,6.75,1.3,1.3,.35))}ii(Bn);Bn.traverse(n=>{n.isMesh&&(n.name="dyn")});for(let[n,e]of[[-10.7,8.5],[10.7,8.5],[-12.9,7.8],[12.9,7.8]])Vl(K,n,e,1.15);var Pl=new Yt,dy=new Float32Array(720),_0=[];for(let n=0;n<240;n++)_0.push({x:(Math.random()-.5)*22,y:.6+Math.random()*4.4,z:-2+Math.random()*10,o:Math.random()*6.28});Pl.setAttribute("position",new qt(dy,3));var Fo=new mo(Pl,new va({color:16769203,size:.042,transparent:!0,opacity:.33,depthWrite:!1,blending:la}));Fo.name="dyn";K.add(Fo);var Il=[],zf=[],kf=[],Kt=new Se;K.add(Kt);var Jn=new Se;K.add(Jn);var Ao=1;(function(){let e=new Map,t=(u,y)=>{let w=u+y;if(e.has(w))return e.get(w);let g=bi(512,512,(C,A,T)=>{C.fillStyle=u,C.fillRect(0,0,A,T);for(let L=0;L<16;L++)for(let S=-1;S<5;S++){let M=S*128+L%2*64,P=L*32;C.fillStyle=`rgba(255,255,255,${.03+(L+S)%3*.025})`,C.fillRect(M+3,P+3,122,26),C.strokeStyle=y,C.lineWidth=4,C.strokeRect(M+2,P+2,124,28)}});return e.set(w,g),g},i=bi(512,512,(u,y,w)=>{u.fillStyle="#d8cfc0",u.fillRect(0,0,y,w);for(let g=0;g<4;g++)for(let C=0;C<4;C++)u.fillStyle=(g+C)%2?"#e2d9ca":"#cfc4b2",u.fillRect(C*128,g*128,128,128),u.strokeStyle="rgba(120,105,85,.55)",u.lineWidth=5,u.strokeRect(C*128+3,g*128+3,122,122),u.fillStyle="rgba(255,255,255,.18)",u.fillRect(C*128+8,g*128+8,112,18)});i.wrapS=i.wrapT=ki,i.repeat.set(16,1.4);let s=bi(512,512,(u,y,w)=>{u.fillStyle="#8fca7a",u.fillRect(0,0,y,w);for(let g=0;g<2600;g++){u.strokeStyle=`rgba(${50+Math.random()*60},${140+Math.random()*70},70,.5)`,u.lineWidth=2;let C=Math.random()*y,A=Math.random()*w;u.beginPath(),u.moveTo(C,A),u.lineTo(C+3,A-8-Math.random()*7),u.stroke()}for(let g=0;g<26;g++)u.fillStyle=["#fff3c4","#ffb7c5","#ffffff"][g%3],u.beginPath(),u.arc(Math.random()*y,Math.random()*w,4,0,Math.PI*2),u.fill()});s.wrapS=s.wrapT=ki,s.repeat.set(10,4);let r=bi(512,256,(u,y,w)=>{u.fillStyle="#59616e",u.fillRect(0,0,y,w);for(let g=0;g<1800;g++)u.fillStyle=`rgba(255,255,255,${Math.random()*.09})`,u.fillRect(Math.random()*y,Math.random()*w,2,2)});r.wrapS=r.wrapT=ki,r.repeat.set(12,1);let a=new Map,o=(u,y,w,g,C,A,T,L=.85,S=K)=>{let M=T.uuid+"|"+L;a.has(M)||a.set(M,new ti({map:T,roughness:L}));let P=new ht(fn.box,a.get(M));return P.scale.set(u,y,w),P.position.set(g,C,A),P.receiveShadow=!0,S.add(P),P};o(96,.18,72,0,-.2,8,s,.95),o(96,.16,3.9,0,-.03,11.15,i,.9),I(K,96,.22,.42,0,.02,13.2,12169376,{cast:!1}),o(96,.14,6.6,0,-.04,16.55,r,.94),I(K,96,.22,.42,0,.02,19.95,12169376,{cast:!1}),o(96,.16,2.2,0,-.03,21.1,i,.9),o(96,.15,12,0,-.05,28.2,s,.95),I(K,7,.05,11,-15,.04,28,15260078,{cast:!1}),I(K,26,.05,2.4,8,.04,25.2,15260078,{cast:!1});for(let u=-11;u<=11;u++)u%2===0&&I(K,2.2,.035,.24,u*3.6,.05,16.55,16765286,{cast:!1});for(let u=0;u<6;u++)I(K,.72,.04,5.6,-19.5+u*1.35,.055,16.55,16777215,{cast:!1});I(K,6.8,.04,.42,-16.2,.055,13.85,16777215,{cast:!1});for(let u of[-28,-7,7,28])W(K,.42,.06,u,.06,14.6,4674921,{cast:!1}),Ve(K,.34,.035,u,.1,14.6,9741240,{rx:Math.PI/2,cast:!1});let c=t("#f0b49a","rgba(120,55,35,.55)");for(let u of[-14.15,14.15])o(.85,7.4,1.1,u,3.7,8.9,c,.85,Kt);o(29.2,.55,1,0,7.02,8.9,c,.85,Kt);for(let u=0;u<14;u++){let y=-13+u*2;I(Jn,1.92,.1,.82,y,4.58,9.55,u%2?16774108:3112299,{rx:.3,rough:.7})}I(Jn,28.4,.13,.13,0,4.42,9.92,1332013),ii(Jn),Jn.traverse(u=>{u.isMesh&&(u.name="dyn",u.material=u.material.clone(),u.material.transparent=!0)});for(let u of[-14.15,14.15]){o(.95,7.6,18.6,u,3.8,-.4,c,.85,Kt);for(let y=0;y<5;y++)I(Kt,.98,.16,18.6,u,1.2+y*1.45,-.4,12082232,{cast:!1});for(let y=0;y<2;y++)for(let w=0;w<4;w++){let g=-6.5+w*4.1,C=3.1+y*2.7,A=u+(u<0?-.52:.52);I(Kt,.1,1.5,1.35,A,C,g,16775142,{rough:.55}),I(Kt,.08,1.28,1.12,A+(u<0?-.03:.03),C,g,(w+y)%2?16767370:10474728,{emissive:(w+y)%2?13404701:6266564,ei:.4,cast:!1}),I(Kt,.09,1.28,.07,A+(u<0?-.05:.05),C,g,16775142,{cast:!1})}}o(29.4,.55,3.6,0,7.72,-8.1,t("#a85a3e","rgba(90,40,25,.5)"),.9,Kt),I(Kt,27.6,.26,3.1,0,8.05,-8.1,15260098,{rough:.9});for(let u of[-14.15,14.15])I(Kt,.95,.5,18.6,u,7.72,-.4,11033150,{rough:.9});for(let[u,y]of[[-9,-8.1],[7,-8.3],[11,-7.9]]){I(Kt,2.2,1,1.6,u,8.7,y,14147302,{metal:.35,rough:.45}),W(Kt,.42,.18,u-.45,9.28,y,6583435,{metal:.5,rough:.4}),W(Kt,.42,.18,u+.45,9.28,y,6583435,{metal:.5,rough:.4});for(let w=0;w<4;w++)I(Kt,1.9,.07,.05,u,8.45+w*.2,y+.82,9741240,{cast:!1})}ii(Kt),Kt.traverse(u=>{u.isMesh&&(u.name="dyn")});function l(u,y,w,g,C,A,T,L,S,M){let P=new Se;P.position.set(u,0,y),K.add(P);let $=t(A,"rgba(90,45,30,.45)"),k=$.uuid+"|.88";a.has(k)||a.set(k,new ti({map:$,roughness:.88}));let z=new ht(fn.box,a.get(k));z.scale.set(w,C,g),z.position.y=C/2,z.castShadow=z.receiveShadow=!0,P.add(z),I(P,w+.7,.55,g+.7,0,C+.25,0,T,{rough:.8}),I(P,w-.6,.3,g-.6,0,C+.62,0,15260098,{rough:.9}),I(P,w+.3,.42,g+.3,0,.21,0,7035474,{rough:.85}),I(P,w*.92,2.5,.35,0,1.25,g/2+.12,M,{rough:.6}),I(P,w*.72,1.65,.12,0,1.08,g/2+.34,12577023,{emissive:9422824,ei:.38,cast:!1});for(let se=-2;se<=2;se++)I(P,.09,1.65,.08,se*w*.16,1.08,g/2+.42,5981746,{cast:!1});let j=ai(L,Math.min(w*.86,7.4),1.05,S,"#ffffff");j.position.set(0,3.15,g/2+.34),P.add(j);for(let se=0;se<Math.floor(w/1.7);se++)I(P,1.58,.13,1.75,-w/2+1+se*1.7,2.48,g/2+.85,se%2?16774108:T,{rx:.34,rough:.72});let Z=Math.max(1,Math.round((C-3.8)/2.55));for(let se=0;se<Z;se++){let H=4.55+se*2.55;I(P,w+.25,.22,.3,0,H-1.18,g/2+.12,T,{cast:!1});for(let pe=0;pe<4;pe++){let ue=-w/2+1.55+pe*(w-3.1)/3;I(P,1.25,1.55,.14,ue,H,g/2+.1,16775142,{rough:.55}),I(P,1.02,1.32,.1,ue,H,g/2+.19,(pe+se)%3?10474728:16767370,{emissive:(pe+se)%3?6266564:13404701,ei:.42,cast:!1}),I(P,.07,1.32,.06,ue,H,g/2+.26,16775142,{cast:!1}),I(P,1.02,.07,.06,ue,H,g/2+.26,16775142,{cast:!1}),I(P,1.42,.13,.3,ue,H-.84,g/2+.2,16775142,{rough:.55});for(let we of[-.78,.78]){I(P,.3,1.42,.07,ue+we,H,g/2+.16,T,{rough:.65});for(let qe=0;qe<4;qe++)I(P,.24,.05,.04,ue+we,H-.48+qe*.32,g/2+.21,16775142,{cast:!1})}if(I(P,.34,1.2,.04,ue-.3,H+.05,g/2+.25,16775142,{cast:!1}),I(P,.34,1.2,.04,ue+.3,H+.05,g/2+.25,16771564,{cast:!1}),(pe+se)%2===0){I(P,1.15,.72,.62,ue,H-1.18,g/2+.48,14147302,{metal:.35,rough:.45}),W(P,.27,.1,ue-.24,H-1.18,g/2+.82,6583435,{rx:Math.PI/2,metal:.5,rough:.4,cast:!1});for(let we=0;we<3;we++)I(P,.42,.05,.04,ue+.28,H-1.34+we*.16,g/2+.81,9741240,{cast:!1})}if(se===0&&pe%2===1){I(P,1.55,.14,.85,ue,H-.92,g/2+.62,T);for(let we=0;we<6;we++)W(P,.025,.62,ue-.65+we*.26,H-.55,g/2+1,5981746,{cast:!1});W(P,.025,1.35,ue,H-.24,g/2+1,5981746,{rz:Math.PI/2,cast:!1}),J(P,.3,ue+.42,H-.62,g/2+.72,5617783,{sy:.8,rough:.8})}}}return I(P,1.7,.85,1.25,-w/4,C+1.15,-g/5,14147302,{metal:.35,rough:.45}),W(P,.34,.16,-w/4,C+1.64,-g/5,6583435,{metal:.5,rough:.4}),P}l(-22,-1.5,11.5,15,9.6,"#d98a63",3112299,"\u{1F35E} 喵喵麵包","#b45309",9067060),l(22.5,-4.5,11.5,14,11.2,"#c9a2c8",10190553,"\u{1F48A} 健康藥房","#2563eb",4674921),l(-33.5,-3,10,13,13,"#a8c8b8",1332013,"\u{1F4DA} 街坊書店","#14532d",5981746),l(33.5,-4,10,13,8.2,"#e8b4a0",13193026,"\u{1F6D2} 便利店","#c94f42",8079905),l(-19,-17,13,8,14.5,"#b8c4d8",4674921,"\u{1F3E0} 喵星大廈","#475569",6583435),l(19,-17.5,13,8,12.4,"#e3c39a",9584654,"\u{1F3E0} 幸福大廈","#92400e",8079905);function h(u,y,w=1,g=!1){let C=new Se;C.position.set(u,0,y),C.scale.setScalar(w),K.add(C),W(C,.62,.22,0,.11,0,9075302,{rough:.9}),W(C,.5,.08,0,.25,0,5981746,{rough:1}),Xe(C,[[.03,0],[.3,0],[.22,.5],[.17,1.6],[.24,2.2]],0,.2,0,8079905,{rough:.9});for(let T of[.6,2.4,4.2])W(C,.09,1.25,Math.cos(T)*.42,2.55,Math.sin(T)*.42,8079905,{rz:Math.cos(T)*.65,rx:-Math.sin(T)*.65,rough:.9});let A=g?[16758725,16763350,16752568]:[4169315,5617783,3116887,8046415];[[0,3.65,0,1.35],[-.85,3.15,.25,.95],[.85,3.25,-.2,1],[.15,4.35,-.35,.9],[-.35,3,-.65,.8],[.55,3.05,.65,.82]].forEach(([T,L,S,M],P)=>J(C,M,T,L,S,A[P%A.length],{sy:.86,rough:.85}));for(let T=0;T<10;T++){let L=T*2.4;J(C,.16,Math.cos(L)*1.05,3.25+T*37%5*.28,Math.sin(L)*1.05,g?16773365:9426580,{cast:!1,rough:.85})}for(let T of[.4,2.2,4,5.6])W(C,.09,.75,Math.cos(T)*.34,.32,Math.sin(T)*.34,8079905,{rz:Math.cos(T)*.8,rx:-Math.sin(T)*.8,rough:.9});for(let T=0;T<7;T++){let L=T*.9+.4;J(C,.3,Math.cos(L)*.95,3.05+T*31%4*.34,Math.sin(L)*.95,g?16763350:7323507,{sy:.78,rough:.88})}return C}[[-27,11,.95,0],[-16.5,11.2,1.05,1],[16.5,11.2,1.05,0],[27,11,.95,1],[-24,24.5,1.25,0],[-8,29.5,1.15,1],[10,27.5,1.3,0],[24,25,1.15,1],[31,30,1.25,0],[-32,29,1.2,1]].forEach(([u,y,w,g])=>h(u,y,w,!!g));function f(u,y,w,g=0){let C=new Se;C.position.set(u,0,y),C.rotation.y=g,K.add(C),I(C,w,.72,.72,0,.38,0,3116887,{rough:.9});for(let A=0;A<Math.max(3,Math.round(w*1.4));A++)J(C,.42,-w/2+.4+A*(w-.8)/Math.max(1,Math.round(w*1.4)-1),.82,0,A%2?5617783:4169315,{sy:.72,rough:.9});for(let A=0;A<Math.round(w*2);A++)J(C,.09,-w/2+.3+A*.45,.92,.3,[16758725,16774084,16777215][A%3],{cast:!1})}f(-10.5,9.55,7),f(10.5,9.55,7),f(-15.5,21.9,17),f(15.5,21.9,17),f(-29,27,11,Math.PI/2),f(29,27,11,Math.PI/2),f(2,32.6,34);function d(u,y,w=0){let g=new Se;g.position.set(u,0,y),g.rotation.y=w,K.add(g);for(let C=0;C<3;C++)I(g,2.3,.11,.3,0,.58,-.34+C*.34,10906175,{rough:.65});for(let C=0;C<2;C++)I(g,2.3,.26,.09,0,.95+C*.36,-.58-C*.05,10906175,{rx:-.16,rough:.65});for(let C of[-.95,.95])I(g,.14,.58,.85,C,.3,0,3359061,{metal:.4,rough:.45}),I(g,.14,.85,.12,C,.78,-.55,3359061,{rx:-.16,metal:.4,rough:.45}),I(g,.14,.1,.8,C,.82,.02,9067060,{rough:.6})}d(-11,10.9),d(11,10.9),d(-19,23.4,.4),d(18,24.2,-.35),d(3,30.8,Math.PI);function p(u,y,w=1){let g=new Se;g.position.set(u,0,y),K.add(g),Xe(g,[[.03,0],[.34,0],[.24,.25],[.13,.6]],0,0,0,3359061,{metal:.45,rough:.45}),W(g,.075,4.4,0,2.55,0,4674921,{metal:.5,rough:.4}),W(g,.055,1.5,.68*w,4.78,0,4674921,{rz:Math.PI/2,metal:.5,rough:.4}),Xe(g,[[.03,4.48],[.3,4.48],[.38,4.66],[.2,4.9],[.05,4.96]],1.38*w,0,0,3359061,{metal:.45,rough:.4});let C=J(g,.21,1.38*w,4.55,0,16767370,{emissive:16758861,ei:1.5,cast:!1});C.name="dyn",o0.push(C),Cr(u+1.38*w,4.55,y+.25,2.7,2.7,.5)}p(-13.5,12.35,1),p(13.5,12.35,-1),p(-25,20.4,1),p(25,20.4,-1),p(-4,22.3,1),(function(){let y=new Se;y.position.set(-17.5,0,11.15),K.add(y);for(let C of[-1.65,1.65])W(y,.07,2.65,C,1.32,-.55,2450411,{metal:.45,rough:.4});I(y,3.8,.16,1.55,0,2.72,-.1,2450411,{rough:.5}),I(y,3.9,.1,.24,0,2.62,.68,16172115);let w=I(y,3.45,1.85,.06,0,1.35,-.58,12577023,{opacity:.3,rough:.08,cast:!1});w.name="dyn";for(let C of[-1.72,1.72]){let A=I(y,.06,1.85,1.05,C,1.35,-.08,12577023,{opacity:.26,rough:.08,cast:!1});A.name="dyn"}W(y,.06,3.1,2.25,1.55,.25,4674921,{metal:.5,rough:.4});let g=ai("\u{1F68C} 巴士站",1.55,.78,"#2563eb","#ffffff");g.position.set(2.25,3.15,.25),y.add(g),I(y,.95,1.25,.07,-1.15,1.45,-.48,16775142);for(let C=0;C<4;C++)I(y,.72,.09,.03,-1.15,1.82-C*.26,-.43,[2450411,13193026,3120783,16172115][C],{cast:!1})})();function x(u,y,w){let g=new Se;g.position.set(u,0,y),g.rotation.y=w,K.add(g),W(g,.09,4.1,0,2.05,0,3359061,{metal:.45,rough:.45}),W(g,.06,2.5,1.18,4.02,0,3359061,{rz:Math.PI/2,metal:.45,rough:.45}),I(g,.52,1.35,.42,2.35,3.42,0,2042167,{rough:.5});let C=[15680580,16172115,2278750],A=[];C.forEach((T,L)=>{let S=J(g,.17,2.35,3.82-L*.4,.24,T,{emissive:T,ei:.15,cast:!1});S.name="dyn",A.push(S),Ve(g,.19,.035,2.35,3.82-L*.4,.25,1120295,{cast:!1})}),I(g,.62,.62,.3,0,2.25,.18,2042167),J(g,.15,0,2.25,.36,2278750,{emissive:2278750,ei:1.2,cast:!1}).name="dyn",Il.push({lamps:A,phase:Il.length*2.7})}x(-12.3,12.7,Math.PI),x(-20.6,20.2,0),(function(){let y=new Se;y.position.set(14,0,29.5),K.add(y),Xe(y,[[.03,0],[2.15,0],[2.35,.35],[2.2,.72],[1.95,.78],[1.8,.45],[.03,.42]],0,0,0,14208960,{rough:.7,seg:24}),W(y,1.82,.1,0,.62,0,8246268,{emissive:3718648,ei:.35,rough:.15,cast:!1}),Xe(y,[[.03,.55],[.34,.55],[.2,1],[.34,1.35],[.75,1.5],[.82,1.68],[.62,1.72],[.3,1.55]],0,0,0,15260098,{rough:.65}),W(y,.62,.07,0,1.66,0,8246268,{emissive:3718648,ei:.4,cast:!1});for(let w=0;w<10;w++){let g=w/10*Math.PI*2;W(y,.025,1,Math.cos(g)*.72,1.25,Math.sin(g)*.72,12577023,{rz:Math.cos(g)*.45,rx:-Math.sin(g)*.45,opacity:.65,cast:!1})}J(y,.34,0,2.05,0,16758725,{sy:.85,rough:.6}),Zn(y,.2,.45,-.2,2.42,0,16758725,{rz:.25}),Zn(y,.2,.45,.2,2.42,0,16758725,{rz:-.25})})(),(function(){let y=new Se;y.position.set(-24,0,28.5),K.add(y),I(y,5.6,.08,4.4,0,.05,0,15914130,{cast:!1}),I(y,.55,2.3,.55,-1.6,1.15,-.8,15224687),I(y,1.5,.18,1.4,-1.6,2.35,-.8,16172115);let w=I(y,.85,.16,3.4,-1.6,.95,.75,4886745,{rx:.62,rough:.45});for(let g of[-2.25,-.95])W(y,.06,2.2,g,1.1,-1.45,6583435,{metal:.45,rough:.4});for(let g=0;g<4;g++)W(y,.04,.72,-1.6,.45+g*.48,-1.45,14147302,{rz:Math.PI/2,metal:.5,rough:.35,cast:!1});for(let g of[.75,2.25])W(y,.06,2.35,g,1.18,-.7,3120783,{metal:.4,rough:.45});W(y,.05,1.75,1.5,2.32,-.7,3120783,{rz:Math.PI/2,metal:.4,rough:.45});for(let g of[1.05,1.95]){for(let C of[-.2,.2])W(y,.02,1.05,g+C,1.78,-.7,6583435,{cast:!1});I(y,.55,.09,.42,g,1.2,-.7,16172115,{rough:.55})}})();function _(u,y,w,g,C,A){let T=new Se,L=u==="bus",S=L?6.4:3.5,M=L?1.85:1.65,P=L?2.25:1.25;J(T,1,0,.72,0,y,{sy:.62,rough:.35}).scale.set(S/2,.72,M/2),I(T,S*.92,.5,M*.92,0,.48,0,y,{rough:.38});let k=I(T,L?S*.86:S*.48,L?1.15:.72,M*.88,L?0:-.12,L?1.55:1.22,0,L?y:3359061,{rough:.38});I(T,L?S*.8:S*.42,L?.72:.5,M*.92,L?0:-.12,L?1.72:1.28,0,12577023,{emissive:7321561,ei:.35,rough:.18,cast:!1});for(let z=0;z<(L?5:2);z++)I(T,.07,L?.72:.5,M*.95,L?-2.35+z*1.18:-.62+z*1.05,L?1.72:1.28,0,y,{cast:!1});if(I(T,S*.94,.16,M*.96,0,L?2.28:1.62,0,16775142,{rough:.5}),L){let z=ai("\u{1F68C} 喵星巴士",3.6,.72,"#14532d","#ffe9a8");z.position.set(0,1.05,M/2+.06),T.add(z),I(T,S*.9,.28,M*.98,0,.78,0,16172115,{cast:!1})}for(let z of[-S*.34,S*.34])for(let j of[-M/2,M/2])W(T,.38,.22,z,.38,j,2042167,{rx:Math.PI/2,rough:.6}),W(T,.19,.24,z,.38,j,14147302,{rx:Math.PI/2,metal:.55,rough:.3,cast:!1}),W(T,.07,.26,z,.38,j,16172115,{rx:Math.PI/2,cast:!1});for(let z of[-M*.3,M*.3])J(T,.14,S/2-.02,.72,z,16767370,{emissive:16758861,ei:1.4,cast:!1}),J(T,.11,-S/2+.02,.72,z,15680580,{emissive:14427686,ei:1.1,cast:!1});for(let z of[-S*.34,S*.34])for(let j of[-M/2-.02,M/2+.02])Ve(T,.46,.07,z,.42,j,3359061,{cast:!1});I(T,.18,.22,M*.9,S/2+.05,.42,0,4674921,{rough:.45}),I(T,.18,.22,M*.9,-S/2-.05,.42,0,4674921,{rough:.45});for(let z of[-M/2-.14,M/2+.14])W(T,.03,.3,S*.18,1.28,z*.92,3359061,{rx:Math.PI/2,cast:!1}),I(T,.08,.22,.16,S*.18,1.34,z,3359061,{rough:.4});I(T,S*.7,.07,M*.5,0,L?2.38:1.7,0,L?16172115:16777215,{cast:!1}),T.position.set(A,0,w),T.rotation.y=g>0?0:Math.PI,K.add(T),ii(T),T.traverse(z=>{z.isMesh&&(z.name="dyn",z.castShadow=!1)}),zf.push({g:T,dir:g,speed:C,lane:w})}_("car",15224687,14.85,1,5.2,-24),_("car",4886745,14.85,1,6.1,8),_("bus",3120783,18.15,-1,4.4,18),_("car",16172115,18.15,-1,5.8,-12);function m(u,y,w,g,C,A){let T=new Se;T.position.set(u,0,y),J(T,.34,0,.62,0,C,{sy:1.12,rough:.7}),J(T,.4,0,1.28,0,g,{sy:.92,rough:.7});for(let S of[-1,1]){let M=Zn(T,.2,.34,.24*S,1.66,0,g,{rz:-.15*S});M.scale.z=.55,J(T,.11,.3*S,1.24,.34,16758725,{sy:.55,cast:!1}),W(T,.09,.5,.3*S,.72,0,C,{rz:.35*S}),J(T,.12,.42*S,.48,0,g)}for(let S of[-1,1])J(T,.075,.14*S,1.34,.36,2363686,{sy:1.35,cast:!1});J(T,.055,0,1.2,.4,15228285,{cast:!1});for(let S of[-1,1])W(T,.1,.42,.14*S,.22,0,4674921),J(T,.13,.14*S,.05,.08,3355443,{sy:.55});let L=new Se;L.position.set(0,.55,-.3),T.add(L);for(let S=0;S<4;S++)J(L,.1,S*.05,.16+S*.17,-S*.1,S%2?12088115:g);T.rotation.y=w>0?Math.PI/2:-Math.PI/2,K.add(T),ii(T),T.traverse(S=>{S.isMesh&&(S.name="dyn",S.castShadow=!1)}),kf.push({g:T,dir:w,speed:A,z:y,phase:Math.random()*6.28})}m(-20,10.55,1,15906937,15224687,1.15),m(14,10.45,-1,16777215,2450411,1.3),m(-6,20.9,1,10135476,8046415,1),m(22,21.15,-1,16758725,8141549,1.2),m(-13,26.2,1,16167531,3112299,.9)})();function py(n,e){for(let t of zf)t.g.position.x+=t.dir*t.speed*n,t.g.position.y=Math.sin(e*9+t.lane)*.018,t.g.position.x>42&&(t.g.position.x=-42),t.g.position.x<-42&&(t.g.position.x=42);for(let t of kf)t.g.position.x+=t.dir*t.speed*n,t.g.position.y=Math.abs(Math.sin(e*7+t.phase))*.07,t.g.rotation.z=Math.sin(e*7+t.phase)*.035,t.g.position.x>36&&(t.dir=-1,t.g.rotation.y=-Math.PI/2),t.g.position.x<-36&&(t.dir=1,t.g.rotation.y=Math.PI/2);for(let t of Il){let i=(e+t.phase)%9,s=i<3.6?2:i<4.6?1:0;t.active!==s&&(t.active=s,t.lamps.forEach((r,a)=>{r.material=ka([15680580,16172115,2278750][a],{emissive:[15680580,16172115,2278750][a],ei:a===s?1.8:.12})}))}}(function(){K.updateMatrixWorld(!0);let e=new Map,t=[];K.traverse(r=>{!r.isMesh||r.name==="dyn"||!r.geometry.attributes.position||!r.geometry.attributes.normal||!r.geometry.attributes.uv||(Nf(e,r.geometry,r.matrixWorld,r.material,null),t.push(r))}),t.forEach(r=>{r.parent&&r.parent.remove(r),js.has(r.geometry)||r.geometry.dispose()});let i=new Set(K.children);Uf(K,e,null,!1,!0),K.children.forEach(r=>{i.has(r)||(r.name="static-merged",r.receiveShadow=!r.material.transparent)});let s=new Yn({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1});cn.forEach(r=>{let a=new ht(fn.box,s);a.scale.set(2.6,1.6,2.6),a.position.set(r.x,.8,r.z),a.userData.table=r,a.name="dyn",a.visible=!1,K.add(a),r.proxy=a}),re.forEach(r=>{let a=new ht(fn.box,s);a.scale.set(1.14,2.65,4.7),a.position.set(r.x,1.33,-5.47),a.userData.station=r,a.name="dyn",a.visible=!1,K.add(a),r.proxy=a})})();var vf=new Map;function my(n={}){let e=JSON.stringify([n.eyeL,n.eyeR,n.mouth,n.stripes,n.spot,n.human,n.blush??1]);if(vf.has(e))return vf.get(e);let t=bi(512,448,(i,s,r)=>{i.clearRect(0,0,s,r);let a=(l,h,f,d)=>{i.save(),i.translate(l,h),i.scale(d,1),i.beginPath(),i.ellipse(0,0,46,58,0,0,Math.PI*2),i.fillStyle="#ffffff",i.fill(),i.clip();let p=i.createRadialGradient(0,-18,6,0,6,62);p.addColorStop(0,"#ffffff"),p.addColorStop(.25,f),p.addColorStop(1,"#1c1030"),i.beginPath(),i.ellipse(0,4,39,50,0,0,Math.PI*2),i.fillStyle=p,i.fill(),i.beginPath(),i.ellipse(0,2,18,30,0,0,Math.PI*2),i.fillStyle="#14081f",i.fill(),i.beginPath(),i.ellipse(-15,-24,15,20,-.4,0,Math.PI*2),i.fillStyle="rgba(255,255,255,.98)",i.fill(),i.beginPath(),i.arc(17,22,9,0,Math.PI*2),i.fillStyle="rgba(255,255,255,.9)",i.fill(),i.beginPath(),i.arc(24,-8,5,0,Math.PI*2),i.fillStyle="rgba(255,255,255,.85)",i.fill(),i.restore(),i.save(),i.translate(l,h),i.scale(d,1),i.beginPath(),i.ellipse(0,-4,49,60,0,Math.PI*1.05,Math.PI*1.95),i.strokeStyle="#5b3a42",i.lineWidth=9,i.lineCap="round",i.stroke(),i.beginPath(),i.moveTo(38,-30),i.quadraticCurveTo(56,-42,62,-56),i.strokeStyle="#5b3a42",i.lineWidth=7,i.stroke(),i.beginPath(),i.ellipse(0,8,50,62,0,Math.PI*.18,Math.PI*.72),i.strokeStyle="rgba(90,40,60,.55)",i.lineWidth=6,i.stroke(),i.restore(),i.beginPath(),i.moveTo(l-42*d,h-96),i.quadraticCurveTo(l,h-112,l+42*d,h-94),i.strokeStyle="rgba(120,80,70,.4)",i.lineWidth=6,i.lineCap="round",i.stroke()};a(142,200,n.eyeL||"#7a4a21",1),a(370,200,n.eyeR||n.eyeL||"#7a4a21",-1);let o=n.blush??.9;for(let l of[88,424]){let h=i.createRadialGradient(l,300,4,l,300,58);h.addColorStop(0,`rgba(255,120,150,${.62*o})`),h.addColorStop(1,"rgba(255,120,150,0)"),i.beginPath(),i.ellipse(l,300,58,34,0,0,Math.PI*2),i.fillStyle=h,i.fill(),i.strokeStyle=`rgba(240,90,120,${.5*o})`,i.lineWidth=5,i.lineCap="round";for(let f=-1;f<=1;f++)i.beginPath(),i.moveTo(l-24+f*22,292),i.lineTo(l-12+f*22,308),i.stroke()}i.fillStyle="#e85d7d",n.human?(i.beginPath(),i.ellipse(256,292,7,11,.2,0,Math.PI*2),i.fillStyle="rgba(200,120,90,.8)",i.fill()):(i.beginPath(),i.moveTo(238,282),i.quadraticCurveTo(256,268,274,282),i.quadraticCurveTo(268,300,256,302),i.quadraticCurveTo(244,300,238,282),i.fill()),i.strokeStyle="#8a3b4d",i.lineWidth=8,i.lineCap="round";let c=n.mouth||"cat";if(c==="cat"?(i.beginPath(),i.arc(232,306,24,Math.PI*.08,Math.PI*.92),i.stroke(),i.beginPath(),i.arc(280,306,24,Math.PI*.08,Math.PI*.92),i.stroke()):c==="open"?(i.beginPath(),i.ellipse(256,326,30,24,0,0,Math.PI*2),i.fillStyle="#7c2d3e",i.fill(),i.beginPath(),i.ellipse(256,340,19,11,0,0,Math.PI*2),i.fillStyle="#ff8fa8",i.fill()):(i.beginPath(),i.arc(256,300,34,Math.PI*.15,Math.PI*.85),i.stroke()),n.stripes){i.strokeStyle="rgba(150,90,40,.8)",i.lineWidth=13,i.lineCap="round";for(let l=-1;l<=1;l++)i.beginPath(),i.moveTo(256+l*52,26),i.quadraticCurveTo(256+l*58,66,256+l*50,96),i.stroke()}if(n.spot&&(i.beginPath(),i.ellipse(408,92,62,48,.4,0,Math.PI*2),i.fillStyle=n.spot,i.globalAlpha=.75,i.fill(),i.globalAlpha=1),!n.human){i.fillStyle="rgba(120,70,50,.55)";for(let l of[-1,1])for(let h=0;h<3;h++)i.beginPath(),i.arc(256+l*(58+h*22),306+h%2*12,4,0,Math.PI*2),i.fill()}});return vf.set(e,t),t}function gy(n){let e=new zn(1.22,1.06,14,1),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s);t.setZ(s,.65-r*r/1.3)}e.computeVertexNormals();let i=new ht(e,new Yn({map:my(n),transparent:!0,depthWrite:!1}));return i.position.set(0,-.02,.02),i.renderOrder=3,i}var xy=new Yn({color:3809584,side:_n});function vy(n,e=1.045){let t=new ht(n.geometry,xy);return t.scale.copy(n.scale).multiplyScalar(e),t.position.copy(n.position),t.rotation.copy(n.rotation),n.parent.add(t),t}function Ha(n={}){Cf=!0;let e=new Se,t=n.fur??15906937,i=n.outfit??3112299,s=new Se;e.add(s);let r=new Se,a=new Se;r.position.set(-.17,.34,0),a.position.set(.17,.34,0),s.add(r,a),W(r,.14,.34,0,-.15,0,n.pants??9085880),W(a,.14,.34,0,-.15,0,n.pants??9085880),J(r,.18,0,-.34,.09,7035474,{sy:.55}),J(a,.18,0,-.34,.09,7035474,{sy:.55});let o=J(s,.5,0,.78,0,i,{sy:.95});o.scale.z=.92;let c=J(s,.38,0,.74,.3,n.apron??16775142,{sy:.95});c.scale.z=.52;let l=Mi(s,fn.torus,n.collar??16777215,0,1.16,.06,.46,.46,.46,{rx:Math.PI/2.35});for(let g=0;g<3;g++)J(s,.04,0,1.02-g*.18,.48,16172115,{cast:!1});I(s,.26,.2,.05,.22,.62,.44,n.apron??16775142),I(s,.68,.11,.54,0,.46,0,n.belt??11569512),n.stripe&&I(s,.62,.14,.08,0,1,.44,n.stripe);function h(g){let C=new Se;return C.position.set(.46*g,1.02,0),s.add(C),W(C,.15,.28,.06*g,-.11,0,i,{rz:.3*g}),W(C,.115,.32,.14*g,-.34,0,n.skin??t,{rz:.3*g}),J(C,.17,.21*g,-.52,.05,n.skin??t),C}let f=h(-1),d=h(1),p=new Se;p.position.set(0,1.62,0),s.add(p);let x=J(p,.68,0,0,0,n.skin??t,{sy:.92});x.scale.z=.94,vy(x,1.025),p.add(gy(n));let _=n.ears==="none";if(_){let g=n.hair??3811872,C=J(p,.63,0,.3,-.22,g,{sy:.82});C.scale.z=.94;for(let A=-2;A<=2;A++){let T=Zn(p,.16,.42,.24*A,.55,.4,g,{rx:Math.PI,rz:.12*A});T.scale.z=.42}for(let A of[-1,1]){let T=W(p,.13,.62,.56*A,-.12,.08,g);T.scale.z=.6,J(p,.13,.58*A,-.02,.02,n.skin??16767411)}if(n.ponytail){let A=W(p,.16,.85,.34,.18,-.48,g,{rz:.5,rx:.35});J(p,.15,.3,.58,-.3,15224687)}n.bun&&(J(p,.26,0,.72,-.18,g),J(p,.1,.18,.78,-.05,16172115))}else{for(let g of[-1,1]){let C=Zn(p,.34,.52,.38*g,.52,-.03,t,{rz:-.16*g});C.scale.z=.55;let A=Zn(p,.19,.34,.38*g,.5,.09,16758725,{rz:-.16*g});A.scale.z=.4,n.foldEar&&g<0&&(C.rotation.z=.95,A.rotation.z=.95,C.position.y=.48,A.position.y=.45);let T=Zn(p,.2,.48,.56*g,-.18,.08,t,{rz:1.25*g});T.scale.z=.5}for(let g=-1;g<=1;g++){let C=Zn(p,.16,.42,.2*g,.58,.3,n.tuft??t,{rz:-.35*g,rx:.35});C.scale.z=.45}n.ahoge&&Mi(p,fn.torus,t,.05,.72,.05,.3,.3,.3,{rz:.7}).scale.set(.32,.55,.32)}Zn(p,.055,.15,.13,-.42,.5,16777215,{rx:Math.PI,cast:!1});let m=null;if(n.tail!==!1&&!_){m=new Se,m.position.set(0,.52,-.42),s.add(m);for(let g=0;g<5;g++)J(m,.17-g*.014,Math.sin(g*.75)*.16,g*.22,-g*.15,g%2?n.tailStripe??12088115:t)}let u=null;if(n.hat==="chef"&&(u=new Se,u.position.set(0,.52,0),p.add(u),W(u,.44,.3,0,.1,0,16777215),W(u,.45,.12,0,-.02,0,n.hatColor??13193026),J(u,.5,0,.4,0,16777215,{sy:.74}),J(u,.34,-.3,.34,.12,16777215,{sy:.7}),J(u,.34,.3,.34,.12,16777215,{sy:.7})),n.hat==="cap"){u=new Se,u.position.set(0,.5,0),p.add(u);let g=J(u,.6,0,0,0,n.hatColor??2450411,{sy:.55});I(u,.66,.07,.46,0,-.1,.58,n.hatColor??2450411),J(u,.09,0,.3,0,16777215)}if(n.hat==="bow"&&(u=new Se,u.position.set(.4,.56,.2),p.add(u),J(u,.22,-.17,0,0,15224687,{sy:.68}),J(u,.22,.17,0,0,15224687,{sy:.68}),J(u,.13,0,0,.08,16765286)),n.glasses){for(let g of[-1,1])Mi(p,fn.torus,3355443,.24*g,.1,.56,.4,.4,.4,{cast:!1});I(p,.24,.05,.04,0,.13,.57,3355443,{cast:!1})}if(n.earring)for(let g of[-1,1])J(p,.06,.58*g,-.16,.06,16172115,{cast:!1});let y=null;n.scarf&&(y=Mi(s,fn.torus,n.scarf,0,1.2,.05,.64,.64,.64,{rx:Math.PI/2.25}),I(s,.18,.36,.06,.18,.92,.46,n.scarf,{rz:.12})),n.bowtie&&(J(s,.12,-.12,1.14,.46,13193026,{sy:.7}),J(s,.12,.12,1.14,.46,13193026,{sy:.7}),J(s,.07,0,1.14,.5,16172115)),n.bell&&(J(s,.14,0,1.1,.5,16172115,{emissive:13404701,ei:.45}),I(s,.3,.18,.04,-.26,.88,.46,16774084),I(s,.26,.05,.05,-.26,.92,.47,13193026,{cast:!1})),n.backpack&&(I(s,.54,.64,.26,0,.82,-.46,15895464),I(s,.44,.26,.1,0,.62,-.62,16765286)),n.camera&&(I(s,.36,.24,.16,0,.88,.48,6583435),W(s,.1,.1,0,.88,.6,10474728,{rx:Math.PI/2,cast:!1}));let w=new ht(new hl(.62,20),new Yn({color:2758152,transparent:!0,opacity:.34,depthWrite:!1}));if(w.rotation.x=-Math.PI/2,w.position.y=.025,w.renderOrder=1,e.add(w),u){for(let g of[...u.children])g.position.add(u.position),p.add(g);p.remove(u),u=null}if(n.hero)s.userData.uniform=s.children.filter(g=>g.isMesh&&g.position.z>.25&&g.position.y!==1.1);return Sa(s,new Set([o,l,y,...s.userData.uniform||[]].filter(Boolean))),Sa(p),[f,d].forEach(g=>Sa(g,n.hero?new Set([g.children[0]]):new Set)),Sa(r),Sa(a),m&&Sa(m),e.traverse(g=>{g.isMesh&&(g.castShadow=!1)}),e.scale.setScalar(n.scale||1),Cf=!1,{group:e,body:s,head:p,armL:f,armR:d,legL:r,legR:a,tail:m,torso:o,belly:c,collar:l,scarfMesh:y,phase:Math.random()*6.28,baseY:0}}function Si(n,e,t="idle",i=1){let s=n.phase;t==="walk"?(n.body.position.y=Math.abs(Math.sin(e*9*i+s))*.09,n.body.rotation.z=Math.sin(e*9*i+s)*.045,n.body.rotation.x=.06+Math.sin(e*18*i+s)*.02,n.head.position.y=1.62+Math.abs(Math.sin(e*9*i+s))*.045,n.legL.rotation.x=Math.sin(e*9*i+s)*.65,n.legR.rotation.x=-Math.sin(e*9*i+s)*.65,n.armL.rotation.x=-Math.sin(e*9*i+s)*.55,n.armR.rotation.x=Math.sin(e*9*i+s)*.55,n.head.rotation.y=Math.sin(e*2+s)*.06):t==="cook"?(n.body.position.y=Math.abs(Math.sin(e*7+s))*.05,n.armL.rotation.x=-.9+Math.sin(e*7+s)*.45,n.armR.rotation.x=-.9-Math.sin(e*7+s)*.45,n.legL.rotation.x=n.legR.rotation.x=0,n.head.rotation.x=.12):t==="serve"?(n.body.position.y=Math.abs(Math.sin(e*9+s))*.08,n.armR.rotation.x=-1.25,n.armL.rotation.x=Math.sin(e*9+s)*.4,n.legL.rotation.x=Math.sin(e*9+s)*.6,n.legR.rotation.x=-Math.sin(e*9+s)*.6):t==="eat"?(n.body.position.y=0,n.head.rotation.x=.22+Math.sin(e*3.2+s)*.08,n.armR.rotation.x=-1.05+Math.sin(e*3.2+s)*.35,n.armL.rotation.x=-.55,n.legL.rotation.x=-1.25,n.legR.rotation.x=-1.25):t==="sit"?(n.body.position.y=-.18,n.legL.rotation.x=-1.25,n.legR.rotation.x=-1.25,n.armL.rotation.x=-.35,n.armR.rotation.x=-.35,n.head.rotation.y=Math.sin(e*1.4+s)*.16):(n.body.position.y=Math.sin(e*2.2+s)*.035,n.head.position.y=1.62+Math.sin(e*2.2+s)*.03,n.body.rotation.x=Math.sin(e*1.7+s)*.015,n.body.rotation.z=Math.sin(e*1.7+s)*.018,n.armL.rotation.x=Math.sin(e*2+s)*.12,n.armR.rotation.x=_y(n,e),n.legL.rotation.x=n.legR.rotation.x=0,n.head.rotation.y=Math.sin(e*1.3+s)*.1,n.head.rotation.x=0),n.tail&&(n.tail.rotation.y=Math.sin(e*2.6+s)*.35)}function _y(n,e){return n.wave?-2.35+Math.sin(e*6+n.phase)*.35:-Math.sin(e*2+n.phase)*.12}var Rn=Ha({hero:!0,fur:16167531,outfit:3112299,apron:16775142,stripes:!0,foldEar:!0,bell:!0,scarf:13193026,ahoge:!0,eyeL:"#d97706",eyeR:"#059669",mouth:"cat",scale:.66});Rn.group.position.set(-3.6,0,6.9);Rn.group.rotation.y=.45;Rn.wave=!0;K.add(Rn.group);var ql=$n("\u{1F451} 阿喵老闆",.9,"#fff3c4","#7b241c");ql.position.set(-3.6,1.85,6.9);K.add(ql);var mkBossStep=W(K,.62,.05,-3.6,.03,6.9,16172115,{emissive:13404701,ei:.35,cast:!1});var Hp=[15906937,16777215,10135476,4937059,14260827,9133628,16173472,16758725],Vp=["#059669","#2563eb","#7c3aed","#d97706","#e11d63","#0891b2","#65a30d","#db2777"];re.forEach((n,e)=>{let t=Ha({fur:Hp[e%Hp.length],outfit:n.zone.color,hat:"chef",hatColor:n.zone.color,scarf:n.zone.color,stripes:e%3===0,spot:e%4===1?"rgba(107,68,35,.8)":null,glasses:e===2,eyeL:Vp[e%Vp.length],mouth:e%3===0?"open":e%3===1?"smile":"cat",scale:.56});t.group.position.set(n.cookX,1.02,n.cookZ),t.group.rotation.y=0,t.group.traverse(i=>{i.isMesh&&(i.userData.station=n)}),K.add(t.group),n.chef=t,f0.push(t)});var Ft=0,tn=0,He=0,an=0,Vt=!1,_f=0,ln=0,Kn=0,zt={flyer:{endsAt:0,cdUntil:0},social:{endsAt:0,cdUntil:0},bus:{endsAt:0,cdUntil:0}},Ci=!1,bn={serve:!1,upgrade:!1,decor:!1},vr=!0,So=null,y0=0,yf=0,bl=0,si=[],nn=0;function Yl(){return Date.now()<y0}function M0(){return .1}// Sequence index is the only saved state. Completed v0.5.10 campaigns resume at 11.
function mkMilestones(){
const labels={
guests:['🍽️','已結帳客人','位','各店親營時埋單嘅客人，按人頭計。'],
upgrades:['⬆️','檔口升級','次','合計各店開檔、升級餐品同晉升廚師次數。'],
sales:['💰','親營生意額','$','各店埋單金額，未扣開支。代管收入同獎金唔計。'],
stalls:['🍜','營業檔口','檔','各店已開嘅檔口。同款喺唔同分店分開計。'],
junior:['👨‍🍳','初級廚師','位','晉升至 Lv.5 或以上，後備都計。'],
room:['🏮','單店擴建','級','以擴建等級最高嗰間舖計。'],
sites:['🏪','集團店舖','間','喺分店頁睇開舖條件，總店都計。'],
skilled:['👨‍🍳','熟練廚師','位','晉升至 Lv.10 或以上，後備都計。'],
central:['🏙️','中環生意額','$','親自喺中環分店做生意，代管收入唔計。'],
fit:['🧰','設備投資','級','合計各店冷藏設備、出餐通道同店面翻新等級。'],
star:['🌟','星級大廚','位','晉升至 Lv.20，後備都計。'],
craft:['📜','專精大廚','位','星級大廚完成至少一級快手或調味專精。'],
owned:['🔑','自置舖位','間','喺分店頁買入舖位，租用中嘅舖唔計。'],
master:['🏅','專精滿級','位','快手或調味專精升到第 3 級。'],
senior:['👨‍🍳','資深廚師','位','晉升至 Lv.15 或以上，後備都計。']
};
const stages=['街坊小店','開枝散葉','全港有名','連鎖招牌','名廚雲集','茶餐廳大亨'];
const goals=[
['guests',10,200],['upgrades',5,300],['sales',3500,400],['guests',100,500],['stalls',4,550],['junior',2,700],
['sales',18000,850],['guests',300,1000],['room',2,1250],['sales',45000,1600],['sites',2,2000],['skilled',3,2200],
['central',25000,2500],['sites',3,2800],['fit',6,3200],['guests',900,3600],['star',1,4200],['sites',4,4800],
['sales',350000,6000],['room',6,7500],['craft',1,9000],['sites',5,11000],['guests',3000,14000],['sites',6,18000],
['owned',1,22000],['stalls',40,27000],['sites',7,34000],['master',2,42000],['senior',20,55000],['sites',8,70000],
['guests',10000,90000],['owned',3,120000],['sites',9,160000],['fit',50,210000],['sites',10,280000],['owned',10,500000]
];
return goals.map(([key,target,reward],idx)=>{
const [icon,name,unit,tip]=labels[key];
const fmt=n=>unit==='$'?'$'+n.toLocaleString():n.toLocaleString()+' '+unit;
return {key,name,icon,target,reward,tip,fmt,stage:stages[Math.floor(idx/6)],cur:()=>mkWorld?.goalCount(key)||0};
});
}
// A read-only view of live and parked shops. Never collect a new snapshot while
// the loader is still assigning the active shop or from the HUD paint path.
function mkGoalCount(world,key){
const all=world.shops;
const sum=fn=>all.reduce((n,s,i)=>n+fn(s,i===world.current),0);
const whole=n=>Number.isFinite(n)?Math.max(0,Math.floor(n)):0;
switch(key){
case 'guests':return sum((s,here)=>whole(here?kt:s.raw?.served));
case 'upgrades':return sum((s,here)=>whole(here?ln:s.raw?.upgradesDone));
case 'sales':return whole(sum(s=>s.activeSales));
case 'central':return whole(all[1]?.activeSales);
case 'stalls':return sum((s,here)=>(here?re:s.raw?.stations||[]).filter(a=>a.unlocked).length);
case 'room':return Math.max(...all.map((s,i)=>whole(i===world.current?He:s.raw?.expansionLv)));
case 'sites':return all.length;
case 'fit':return sum(s=>(s.fit||[]).reduce((n,x)=>n+x,0));
case 'owned':return sum(s=>s.freehold?1:0);
default:{
const rank={junior:1,skilled:2,senior:3,star:4}[key];
return team3.data().people.filter(p=>rank?p.rank>=rank:p.craft>=(key==='master'?3:1)).length;
}
}
}
function mkGoalPill(){
const g=Zl();
if(!g)return '🏆 全港 10 店自置';
const done=g.cur();
if(done>=g.target)return '🏆 領 $'+g.reward.toLocaleString();
const compact=n=>n>=10000?Math.floor(n/1000)/10+'萬':n.toLocaleString();
return '🎯 '+g.name+' '+compact(done)+'/'+compact(g.target);
}
function mkGoalCard(){
const g=Zl(),next=Yo[Di+1],title='<div class="upSection">🏆 里程碑 · '+(g?g.stage:'全港 10 店自置')+' · '+Math.min(Di+1,Yo.length)+'/'+Yo.length+'</div>';
if(!g)return title+'<div class="upRow afford"><div class="upInfo"><b>茶餐廳大亨</b><small>由旺角到海港城，10 間舖全部都係你嘅。所有里程碑獎金已領取。</small></div></div>';
const count=Math.min(g.target,g.cur()),ok=count===g.target;
return title+'<div class="upRow mk-goal'+(ok?' afford':'')+'"><div class="upInfo"><b>'+g.icon+' '+g.name+' · '+g.fmt(g.target)+'</b><small>'+g.tip+'</small>'+
'<progress aria-label="'+g.name+'" max="'+g.target+'" value="'+count+'" style="display:block;width:100%;height:10px;margin-top:6px;accent-color:#137961"></progress>'+
'<small>'+(ok?'已達標':'仲差 '+g.fmt(g.target-count))+' · 獎金 $'+g.reward.toLocaleString()+'</small>'+
(next?'<small>下個目標　'+next.name+' '+next.fmt(next.target)+'</small>':'')+
'</div><button class="upBtn" data-upaction="milestone" '+(ok?'>領獎':'disabled>進行中')+'</button></div>';
}
var Yo=[...mkMilestones()],Di=0;function Zl(){return Yo[Di]||null}function Ms(){let n=Zl();return!!n&&n.cur()>=n.target}function Bf(){let n=Zl();return!n||!Ms()?!1:!mkAmount(q+n.reward)?(X("集團現金已達上限，請先使用部分現金再領獎。"),!1):(Di++,mkWorld.hqReward521(n.reward),gt("claim"),Dn(5),Nn(.5),mkWorld?.save(),X(`\u{1F3C6} 里程碑完成\uFF1A${n.name}\uFF0C領咗 $${n.reward}`),Ui(),!0)}function yy(){return Math.round(q)}function Rr(){let n=nn;for(;si.length&&si[0].t<n-300;)si.shift();let e=Math.max(15,Math.min(60,mkWorld?.salesWindow??n));return Math.round(si.filter(t=>t.t>=n-60).reduce((t,i)=>t+i.amt,0)/e*60)}function b0(){let n=0;return(mkWorld?.canCheckIn())&&n++,kt>=10&&!bn.serve&&n++,ln>=3&&!bn.upgrade&&n++,pn.length>=1&&!bn.decor&&n++,Ms()&&n++,n}function Ui(){let n=de("goalPill");if(!n)return;n.textContent=mkGoalPill(),n.classList.toggle("claimable",Ms());if(mkWorld&&window.meowCompany)business60.paint();let t=de("incomePill");if(t){const label=mkNetStamp(mkWorld?.perMin());if(t.textContent!==label)t.textContent=label}let i=de("manageBadge");if(i){let s=b0();i.textContent=s,i.classList.toggle("show",s>0)}}function S0(){if(!vr)return null;try{return So||(So=new(window.AudioContext||window.webkitAudioContext)),So.state==="suspended"&&So.resume(),So}catch{return null}}function gt(n){let e=S0();if(!e)return;({coin:[1320,1760],upgrade:[660,880,1320],click:[880],claim:[784,988,1175,1568],error:[220],patrol:[523,659,784],tap:[990,1480],hire:[587,880,1175]}[n]||[880]).forEach((i,s)=>{let r=e.createOscillator(),a=e.createGain();r.type="sine",r.frequency.value=i;let o=e.currentTime+s*.07;a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(n==="coin"?.05:.09,o+.02),a.gain.exponentialRampToValueAtTime(1e-4,o+.22),r.connect(a).connect(e.destination),r.start(o),r.stop(o+.25)})}function Hf(){let n=Date.now();return n<yf?(X(`\u{1F451} 巡店冷卻中\uFF0C仲有 ${Math.ceil((yf-n)/1e3)} 秒`),gt("error"),!1):(y0=n+2e4,yf=n+6e4,gt("patrol"),window.__parity&&(v.rep=xe(v.rep+1,0,100)),Nn(.15),X("\u{1F451} 阿喵老闆巡店\uFF0120秒內煮食快20%\u3001客人俾多10%小費"),Un("\u{1F451} 巡店中",-3.55,3,6.75,"#7b241c"),Ui(),!0)}var Hn=new Set([0]),Vn=new Set([0]),Cs=0,Rf=.08,Vf=3.2;function Yi(n=Date.now()){let e=1;for(let t of ci)n<zt[t.id].endsAt&&(e*=t.mult);return Math.min(Vf,e)}function Ra(){return(Yi()-1)*.15}function My(){return Yi()>1}function by(){let n=Date.now();return Math.max(0,...ci.map(e=>Math.ceil((zt[e.id].endsAt-n)/1e3)))}function Sy(){let n=Date.now(),e=ci.filter(t=>n<zt[t.id].endsAt);return e.length?e.map(t=>t.name).join("+"):""}function Gf(){let n=Rr()/60,e=xe(5.6-$e.length*.35-He*.35,3.4,5.6),t=re.filter(r=>r.unlocked!==!1),i=t.length?t.reduce((r,a)=>r+a.price,0)/t.length:20,s=window.__parity?Math.min(1.5,__parity.incomeMult(null)):1;return Math.max(n,1/e*i*.85*s,1)}function Ll(n){return Math.max(n.base,Math.round(Gf()*n.dur*Rf/10)*10)}function Gp(n){let e=Yi(),t=Date.now(),i=t<zt[n.id].endsAt,s=i?e:Math.min(Vf,e*n.mult),r=(s/e-1)*.08,a=((s-1)*.15-(e-1)*.15)*(1+r),o=i?(e-1)*.08+(e-1)*.15*(1+(e-1)*.08):0;return Math.max(.01,i?o:r+a)}function w0(n){let e=Gf(),t=Ll(n),i=e*n.dur*Gp(n);return{cost:t,extra:Math.round(i),paybackSec:i>0?Math.round(t/(e*Gp(n))):0}}function E0(n){let e=Date.now(),t=zt[n.id];if(e<t.cdUntil&&e>=t.endsAt)return X(`\u{1F4E3} ${n.name} 冷卻中\uFF0C仲有 ${Math.ceil((t.cdUntil-e)/1e3)} 秒`),gt("error"),!1;if(t.endsAt-e>n.dur*1e3)return X(`\u{1F4E3} ${n.name} 已排滿\uFF08最多儲 2 倍時間\uFF09\uFF0C等佢播完先再落`),gt("error"),!1;let i=Ll(n);if(!en(i,n.name))return!1;let s=e>=t.endsAt;return t.endsAt=Math.max(e,t.endsAt)+n.dur*1e3,t.cdUntil=t.endsAt+n.cd*1e3,s&&n.rep&&window.__parity&&(v.rep=xe(v.rep+n.rep,0,100)),s&&Nn(({flyer:.8,social:2.5,bus:5}[n.id]||1)*(1-dt/160)),X(`\u{1F4E3} ${n.name} 出咗街\uFF01客流 x${Yi().toFixed(1)} \xB7 賬單 +${Math.round(Ra()*100)}%${s&&n.rep?` \xB7 口碑 +${n.rep}`:""}`),Un(`\u{1F4E3} ${n.name}`,0,3.8,7,"#14532d"),St(),!0}var $e=[];function Pr(){return 3.1*(1+(mkWorld?.tier(1)||0)*.06+Ft*.08+(window.__parity?v.reno[0]*.05:0))}function Jl(){let n=$e.length,e=Ha({fur:[16167531,13621475,15906937,16758725,10135476,16173472][n%6],outfit:2450411,apron:16777215,hat:n%2?"bow":"cap",hatColor:2450411,glasses:n===0,bowtie:!0,eyeL:["#2563eb","#e11d63","#059669","#db2777","#7c3aed","#d97706"][n%6],mouth:n%2?"open":"smile",scale:.54}),t=[[-2,-2.1],[0,-2.1],[2,-2.1],[-4.2,-2.1],[4.2,-2.1],[0,-1.15]],[i,s]=t[n%t.length];e.group.position.set(i,0,s),K.add(e.group);let r=new Se;r.position.set(.35,1.075,.26),r.scale.setScalar(.67),e.body.add(r),W(r,.42,.06,0,0,0,12634320,{metal:.5,rough:.35}),r.visible=!1;let a={char:e,x:i,z:s,idx:n,state:"idle",task:null,path:[],cb:null,tray:r,food:null,speed:Pr()};if(isDispatch62())e.group.visible=false;return $e.push(a),mkWorld&&mkStand(a),a}for(let n=0;n<3;n++)Jl();Ca.get("lineup")&&(Rn.group.visible=!1,ql.visible=!1,[{fur:16167531,outfit:3112299,stripes:!0,foldEar:!0,bell:!0,scarf:13193026,ahoge:!0,eyeL:"#d97706",eyeR:"#059669",mouth:"cat",scale:1.14},{fur:16777215,outfit:3120783,hat:"chef",hatColor:3120783,scarf:3120783,eyeL:"#059669",mouth:"open"},{fur:16758725,outfit:14722136,hat:"chef",hatColor:14722136,scarf:14722136,hat2:1,eyeL:"#db2777",mouth:"smile"},{fur:16777215,outfit:2450411,apron:16777215,hat:"bow",bowtie:!0,eyeL:"#e11d63",mouth:"open"},{ears:"none",human:!0,skin:16767411,hair:3811872,outfit:6333946,backpack:!0,eyeL:"#2563eb",mouth:"open"},{ears:"none",human:!0,skin:16769986,hair:7025680,outfit:15224687,ponytail:!0,earring:!0,eyeL:"#db2777",mouth:"smile"},{fur:10135476,outfit:8046415,glasses:!0,eyeL:"#65a30d",mouth:"cat"}].forEach((e,t)=>{let i=Ha({...e,scale:(e.scale||.98)*.58});i.group.position.set(-6.6+t*2.2,0,5.6),K.add(i.group),i.wave=t===0;let s=$n(["\u{1F451} 阿喵老闆","\u{1F9CB} 茶水喵","\u{1F35E} 甜甜喵","\u{1F37D}\uFE0F 樓面喵","\u{1F392} 學生客","\u{1F484} OL 客","\u{1F475} 婆婆客"][t],.72);s.position.set(-6.6+t*2.2,1.85,5.6),K.add(s),(window.__lineup=window.__lineup||[]).push(i)}));var Dl=new Yt,wy=new Float32Array(540),T0=[];for(let n=0;n<180;n++){let e=re[n%re.length];T0.push({x:e.x+(Math.random()-.5)*.7,z:-6+(Math.random()-.5)*.4,o:Math.random()})}Dl.setAttribute("position",new qt(wy,3));var Ul=new mo(Dl,new va({color:16777215,size:.104,transparent:!0,opacity:.33,depthWrite:!1}));K.add(Ul);var El=[];function Un(n,e,t,i,s="#7b241c"){let r=$n(n,.72,"#fff3c4",s);r.position.set(e,t,i),K.add(r),El.push({s:r,t:0})}var q=500,kt=0,dt=0,A0=0,Va=0,Nl=[{name:"懷舊冰室制服",outfit:3112299,scarf:13193026},{name:"夜市霓虹外套",outfit:8141549,scarf:2282478},{name:"傳奇主廚禮服",outfit:16777215,scarf:16172115},{name:"櫻花祭和服",outfit:16758725,scarf:15224687}],Xs=[],In=[],Cn=100,Mf=9,Ei=null;function Kl(n){Cn=xe(n,0,100),To.scale.x=Math.max(.02,1.8*Cn/100),To.position.x=-.9+To.scale.x/2,To.material=ka(Cn>55?8046415:16172115);let e=Rl.material.map;Rl.material.map=$n(Cn>55?"\u2728 乾淨":"\u{1F9F9} 待清潔",.62,Cn>55?"#ecfdf5":"#fff7e6",Cn>55?"#14532d":"#92400e").material.map,e&&e.dispose();let t=de("clean");t&&(t.textContent=(Cn>55?"\u{1F6BB} 乾淨 ":"\u{1F9F9} 待清潔 ")+Math.round(Cn)+"%")}function C0(){if(Ei||mkWorld?.here522?.().mode60==='ship')return!1;let n=Ha({fur:13621475,outfit:6583435,eyeL:"#0891b2",mouth:"smile",scale:.54});n.group.position.set(0,0,9.3),K.add(n.group);let e={char:n,path:[],cb:null,speed:2.2,state:"toToilet",timer:0};return Ei=e,bs(e,[[-11.4,4.6]],()=>{e.state="inToilet",e.timer=3.2,n.group.rotation.y=Math.PI}),!0}function R0(){In.some(n=>n.type==="clean")||$e.some(n=>n.task&&n.task.type==="clean")||(In.unshift({type:"clean"}),X("\u{1F9F9} 洗手間待清潔\uFF0C樓面會去處理"))}var $p=[{ears:"none",human:!0,skin:16767411,hair:3811872,outfit:6333946,backpack:!0,eyeL:"#2563eb",mouth:"open"},{ears:"none",human:!0,skin:16769986,hair:7025680,outfit:15224687,ponytail:!0,earring:!0,eyeL:"#db2777",mouth:"smile"},{fur:10135476,outfit:8046415,glasses:!0,eyeL:"#65a30d",mouth:"cat"},{fur:15906937,outfit:16172115,hat:"cap",hatColor:15224687,camera:!0,eyeL:"#d97706",mouth:"open"},{ears:"none",human:!0,skin:15910043,hair:10135476,outfit:10980346,bun:!0,glasses:!0,eyeL:"#7c3aed",mouth:"smile"},{fur:16758725,outfit:3120783,hat:"bow",eyeL:"#e11d63",mouth:"cat"}],Pf=[[0,"冷清無人知"],[10,"有街坊識"],[30,"小有名氣"],[50,"人氣店"],[70,"排隊名店"],[90,"網紅店"],[100,"人氣爆棚"]];function Mr(n=dt){let e=Pf[0];for(let t of Pf)n>=t[0]&&(e=t);return e}function Fl(n=dt){return Pf.find(e=>e[0]>n)||null}function Ri(){return (1+xe(dt,0,100)*.008)*(mkWorld?.policy521().flow??1)}var Wp="";function mkHome67(){return !!mkWorld&&mkWorld.current===0&&mkWorld.here522()?.mode60==='house'}
function dayView67(){return mkDay67.at(mkWorld.here522(),dt)}
function pace67(){return mkHome67()&&!mkTutor.active()?mkDay67.pace(dayView67(),dt,mkWorld.door.length):mkDistrict.pace(mkWorld?.current,mkWorld?.period)}
function headline67(){
 const m=dayView67();
 return m.rest?m.next.name+'前 '+mkDay67.timer(m.left):m.clock+' '+m.label+(m.left<=45?' · '+m.left+'秒':'')
}

function Ir(){let n=de("pop"),i=mkHome67()?headline67():(mkWorld?mkDemand.names[mkWorld.period]+" · ":"")+"名氣 "+Math.floor(dt);if(n&&i!==Wp){Wp=i;n.textContent=i;n.title=(mkHome67()?'名氣 '+Math.floor(dt)+' · ':'')+Mr()[1]+" · 客流 +"+Math.round((Ri()-1)*100)+"%"}}function Nn(n){let e=Mr()[1];dt=xe(dt+n,0,100),Ir();let t=Mr()[1];return n>0&&t!==e&&(X(`\u{1F525} 名氣升級\uFF1A${t}\uFF08${Math.floor(dt)}/100\uFF09\xB7 客流+${Math.round((Ri()-1)*100)}%`),gt("claim")),dt}function Zo(n){return dt=xe(Number.isFinite(+n)?+n:0,0,100),Ir(),dt}function tt(n){if(!mkAmount(n))return mkCashError();let e=n>q;q=n;let t=de("money");t.textContent="$"+Math.floor(q).toLocaleString(),e&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")),typeof St=="function"&&St()}function X(n){de("toast").textContent=n,de("toast").classList.add("show"),clearTimeout(X._t),X._t=setTimeout(()=>de("toast").classList.remove("show"),2600)}var Et=[];cn.forEach(n=>Et.push({x0:n.x-.92,x1:n.x+.92,z0:n.z-1.55,z1:n.z+.92,label:"table"+n.id}));Et.push({x0:-10.7,x1:10.7,z0:-4.25,z1:-3.77,label:"counter"});Et.push({x0:-10.4,x1:10.4,z0:-8.9,z1:-5.35,label:"kitchen"});Et.push({x0:-10.1,x1:-6.5,z0:6.55,z1:8.45,label:"dessertCase"});Et.push({x0:6.5,x1:10.1,z0:6.55,z1:8.45,label:"roastCase"});for(let n of[-11.4,11.4])Et.push({x0:n-2.2,x1:n+2.2,z0:.05,z1:.35,label:"roomBack"}),Et.push({x0:n-2.35,x1:n-2.05,z0:.2,z1:6.6,label:"roomSide"}),Et.push({x0:n+2.05,x1:n+2.35,z0:.2,z1:6.6,label:"roomSide"}),Et.push({x0:n-2.2,x1:n-.75,z0:6.45,z1:6.75,label:"roomFront"}),Et.push({x0:n+.75,x1:n+2.2,z0:6.45,z1:6.75,label:"roomFront"});for(let[n,e]of[[-8.6,7.6],[8.6,7.6],[-12.9,-2.5],[12.9,-2.5]])Et.push({x0:n-.55,x1:n+.55,z0:e-.55,z1:e+.55,label:"plant"});Et.push({x0:-4.25,x1:-2.95,z0:6.25,z1:7.55,label:"boss"});var fe={x0:-13.5,x1:13.5,z0:-9.5,z1:10.5,cell:.45};fe.nx=Math.floor((fe.x1-fe.x0)/fe.cell)+1;fe.nz=Math.floor((fe.z1-fe.z0)/fe.cell)+1;var Ey=.34;function jl(n,e,t=Ey){return Et.some(i=>n>i.x0-t&&n<i.x1+t&&e>i.z0-t&&e<i.z1+t)}var qi=new Uint8Array(fe.nx*fe.nz);function Ty(){for(let n=0;n<fe.nz;n++)for(let e=0;e<fe.nx;e++)qi[n*fe.nx+e]=jl(fe.x0+e*fe.cell,fe.z0+n*fe.cell)?1:0}Ty();function Ol(n,e){if(!qi[e*fe.nx+n])return[n,e];for(let t=1;t<14;t++)for(let i=-t;i<=t;i++)for(let s=-t;s<=t;s++){let r=n+s,a=e+i;if(!(r<0||a<0||r>=fe.nx||a>=fe.nz)&&!qi[a*fe.nx+r])return[r,a]}return[n,e]}function Xp(n,e,t,i){let s=Math.hypot(t-n,i-e),r=Math.max(1,Math.ceil(s/.16));for(let a=1;a<r;a++){let o=a/r;if(jl(n+(t-n)*o,e+(i-e)*o))return!1}return!0}function P0(n,e,t,i){if(Xp(n,e,t,i)&&!jl(t,i))return[{x:t,z:i}];let[s,r]=Ol(xe(Math.round((n-fe.x0)/fe.cell),0,fe.nx-1),xe(Math.round((e-fe.z0)/fe.cell),0,fe.nz-1)),[a,o]=Ol(xe(Math.round((t-fe.x0)/fe.cell),0,fe.nx-1),xe(Math.round((i-fe.z0)/fe.cell),0,fe.nz-1)),c=fe.nx*fe.nz,l=new Float32Array(c).fill(1e9),h=new Int32Array(c).fill(-1),f=new Uint8Array(c),d=r*fe.nx+s,p=o*fe.nx+a;l[d]=0;let x=[[Math.hypot(a-s,o-r),d]];for(;x.length;){let A=0;for(let M=1;M<x.length;M++)x[M][0]<x[A][0]&&(A=M);let[,T]=x.splice(A,1)[0];if(f[T])continue;if(f[T]=1,T===p)break;let L=T%fe.nx,S=T/fe.nx|0;for(let M=-1;M<=1;M++)for(let P=-1;P<=1;P++){if(!P&&!M)continue;let $=L+P,k=S+M;if($<0||k<0||$>=fe.nx||k>=fe.nz)continue;let z=k*fe.nx+$;if(qi[z]||f[z]||P&&M&&(qi[S*fe.nx+$]||qi[k*fe.nx+L]))continue;let j=l[T]+Math.hypot(P,M);j<l[z]&&(l[z]=j,h[z]=T,x.push([j+Math.hypot(a-$,o-k),z]))}}if(h[p]===-1&&p!==d)return[{x:t,z:i}];let _=[],m=p;for(;m!==-1;)_.push(m),m=h[m];_.reverse();let u=_.map(A=>({x:fe.x0+A%fe.nx*fe.cell,z:fe.z0+(A/fe.nx|0)*fe.cell}));u.push({x:t,z:i});let y=[],w=n,g=e,C=0;for(;C<u.length;){let A=u.length-1;for(;A>C&&!Xp(w,g,u[A].x,u[A].z);)A--;y.push(u[A]),w=u[A].x,g=u[A].z,C=A+1}return y}var Co={checks:0,hits:0,examples:[]};function Ay(n=!0){let e=[...Xs,...$e,...Ei?[Ei]:[]];for(let t of e){let{x:i,z:s}=t.char.group.position;if(!n||!t.path||!t.path.length){t._prev={x:i,z:s};continue}let r=t._prev?t._prev.x:i,a=t._prev?t._prev.z:s,o=Math.max(1,Math.ceil(Math.hypot(i-r,s-a)/.12));for(let c=1;c<=o;c++){let l=r+(i-r)*c/o,h=a+(s-a)*c/o;Co.checks++;for(let f of Et)if(l>f.x0-.22&&l<f.x1+.22&&h>f.z0-.22&&h<f.z1+.22){Co.hits++,Co.examples.length<8&&Co.examples.push({x:+l.toFixed(2),z:+h.toFixed(2),label:f.label});break}}t._prev={x:i,z:s}}}window.__collisionStats=Co;window.__findPath=P0;window.__obstacles=Et;var dn={
wood:{name:"木枱雙椅",icon:"🪑",price:120,w:1.9,d:2.6,seat:true,capacity:2,desc:"2 位 · 相鄰可拼枱"},
table:{name:"圓枱",icon:"🍽️",price:180,w:1.9,d:2.6,seat:true,capacity:4,desc:"4 位 · 可搭枱"},
booth:{name:"卡位",icon:"🛋️",price:420,w:2.7,d:2.7,seat:true,capacity:4,desc:"4 位 · 唔搭枱，客人較易加餸"},
bar:{name:"吧位",icon:"☕",price:85,w:1.35,d:1.95,seat:true,capacity:1,desc:"1 位 · 只招呼單人客"},
large:{name:"大圓枱",icon:"🥢",price:680,w:3.8,d:3.8,seat:true,capacity:6,desc:"6 位 · 可搭枱"},
long:{name:"長枱",icon:"🍜",price:880,w:4.6,d:2.9,seat:true,capacity:8,desc:"8 位 · 可搭枱"},
chair:{name:"椅",icon:"\u{1FA91}",price:60,w:.95,d:.95,desc:"+1% 收入"},plant:{name:"盆栽",icon:"\u{1FAB4}",price:90,w:.95,d:.95,desc:"+1% 收入"},counter:{name:"飲品櫃",icon:"🍸",price:350,w:2.7,d:1.05,desc:"+1% 收入"},dessert:{name:"甜品櫃",icon:"\u{1F370}",price:480,w:2.5,d:1.15,desc:"+1% 收入"},floor:{name:"地板款",icon:"\u{1FAB5}",price:250,style:"floor",desc:"換地板"},wall:{name:"牆身款",icon:"\u{1F3A8}",price:250,style:"wall",desc:"換牆身"}},Zi=!1,Ce=null,$t=null,jt=null,Cy=1,pn=[],Ti={},Ji=0,Ki=0,qs=new Se;K.add(qs);var Ht=Ve(K,.9,.05,0,.07,0,2278750,{rx:Math.PI/2,emissive:1483594,ei:.9,cast:!1});Ht.name="dyn";Ht.visible=!1;function Ai(){let n=0;for(let e of pn)dn[e.type].seat||(n+=1);return Math.min(8,n+(Ji?1:0)+(Ki?1:0))}function Jo(n,e,t,i){let s=dn[n],r=i%2===1,a=r?s.d:s.w,o=r?s.w:s.d,c=e,l=t,h=a,f=o;return s.seat&&(r?h=a-.64:f=o-.64,i===0?l=t-.32:i===1?c=e-.32:i===2?l=t+.32:c=e+.32,n==="wood"&&(r?f-=.23:h-=.23)),{x0:c-h/2,x1:c+h/2,z0:l-f/2,z1:l+f/2,fx0:e-a/2,fx1:e+a/2,fz0:t-o/2,fz1:t+o/2}}
function mkSeatSlots(type){
switch(type){
case 'bar':return [[0,.67]];
case 'wood':return [[0,1.22],[0,-1.22]];
case 'table':return [[-.49,1.06],[.49,1.06],[-.49,-1.06],[.49,-1.06]];
case 'booth':return [[-.62,1.08],[.62,1.08],[-.62,-.98],[.62,-.98]];
case 'large':return [0,1,-1,3,2,-2].map(i=>[Math.sin(i*Math.PI/3)*1.51,Math.cos(i*Math.PI/3)*1.51]);
case 'long':return [1,-1].flatMap(z=>[-.52,.52,-1.56,1.56].map(x=>[x,z*1.19]));
default:return [[0,1.22]];
}
}
function mkFurnPos(x,z,rot,[u,v]){
const [dx,dz]=rot===1?[v,-u]:rot===2?[-u,-v]:rot===3?[-v,u]:[u,v];
return {x:x+dx,z:z+dz};
}
function mkSeatPoint(type,x,z,rot,slot=0){
const seats=mkSeatSlots(type);
return mkFurnPos(x,z,rot,seats[slot]||seats[0]);
}
function Io(type,x,z,rot){

const at={wood:[.62,1.28],bar:[1.03,.5],table:[1.33,.27],booth:[1.71,.42],large:[2.17,.35],long:[2.59,.22]};
return {seat:mkSeatPoint(type,x,z,rot),servePos:mkFurnPos(x,z,rot,at[type]||[1.35,.55])};
}
function mkDiningFurniture(type){
const g=new Se,teal=0x26735f,deep=0x153f39,honey=0xebac63,cream=0xffefd8,gold=0xd9a252,red=0xb6573a,dark=0x78432c;
const block=(w,h,d,x,y,z,c)=>I(g,w,h,d,x,y,z,c,{rough:.48,cast:false});
const disk=(r,h,x,y,z,c)=>W(g,r,h,x,y,z,c,{seg:24,rough:.38,cast:false});
const pedestal=x=>Xe(g,[[.02,.05],[.38,.05],[.41,.1],[.22,.18],[.12,.7],[.25,.92],[.02,.92]],x,0,0,deep,{seg:14,rough:.42});
const seats=mkSeatSlots(type);
if(type==='bar'){
block(1.13,.88,.82,0,.48,-.31,teal);
for(let x=-.48;x<.55;x+=.16)block(.04,.74,.025,x,.48,.11,deep);
block(1.3,.05,1.02,0,.94,-.32,gold);block(1.31,.1,1.05,0,1.014,-.32,cream);
disk(.29,.05,0,.08,.67,dark);disk(.063,.54,0,.34,.67,deep);
disk(.37,.08,0,.57,.67,gold);disk(.365,.1,0,.65,.67,red);
block(.23,.19,.15,-.41,1.16,-.59,teal);block(.15,.1,.025,-.41,1.29,-.59,cream);
}else if(type==='long'){
for(const x of [-1.45,1.45])pedestal(x);
block(4.43,.12,1.46,0,.925,0,dark);block(4.45,.08,1.49,0,1.018,0,honey);
for(const z of [-.52,-.25,.25,.52])block(4.42,.009,.015,0,1.06,z,0xc98241);
block(4.33,.012,.32,0,1.061,0,teal);
for(const x of [-1.97,1.97])block(.043,.018,.32,x,1.067,0,gold);
}else if(type==='booth'){
pedestal(0);
for(const side of [-1,1]){
block(2.61,.51,.72,0,.34,side*1.02,deep);
block(2.61,.81,.19,0,.93,side*1.29,teal);
block(2.63,.06,.2,0,1.355,side*1.29,gold);
for(const x of [-.62,.62]){
block(1.23,.14,.67,x,.64,side*1.02,0x459685);
block(1.23,.56,.13,x,1.02,side*1.16,0x398373);
J(g,.044,x,1.06,side*1.094,gold,{cast:false});
}
}
block(2.33,.06,1.2,0,.925,0,gold);block(2.31,.1,1.19,0,1.007,0,cream);
}else{
const r=type==='large'?1.13:.79;
pedestal(0);
disk(r,.115,0,.93,0,gold);disk(r-.01,.08,0,1.017,0,cream);
if(type==='large'){
disk(.57,.04,0,1.086,0,teal);disk(.52,.012,0,1.111,0,0xa7d6b7);
}
}
if(type!=='bar'){
for(const [i,[x,z]] of seats.entries()){
if(type!=='booth'){
const angle=type==='large'?Math.atan2(-x,-z):z>0?Math.PI:0;
xr(g,x,z,angle,(i+Number(z>0))%2?teal:red,dark);
}
const px=type==='large'?x*.55:type==='table'?x*.64:x;
const pz=type==='large'?z*.55:Math.sign(z)*(type==='booth'?.36:.41);
disk(.19,.01,px,1.065,pz,gold);disk(.172,.012,px,1.076,pz,0xfffbf4);
if(type==='long'||type==='booth'){
for(const u of [.265,.297])block(.014,.013,.32,px+u,1.072,pz,dark);
}
}
const y=type==='large'?1.12:1.07;
for(const x of [-.095,.095]){
disk(.078,.16,x,y+.08,0,x<0?red:teal);
disk(.064,.04,x,y+.175,0,gold);
}
}
ii(g);g.traverse(o=>{if(o.isMesh)o.name='dyn'});return g;
}
function I0(n){if(n==="wood")return mkWood();let e=new Se;if(dn[n].seat)return mkDiningFurniture(n);
else if(n==="chair")xr(e,0,0,Math.PI,16172115,14203274),I(e,.5,.06,.42,0,.72,.02,15224687,{rough:.7});else if(n==="plant"){Vl(e,0,0,1.25,3112299);for(let t=0;t<6;t++){let i=t/6*Math.PI*2;J(e,.09,Math.cos(i)*.42,1.75+t*29%3*.14,Math.sin(i)*.42,[16758725,16765286,15224687][t%3],{cast:!1})}}else if(n==="counter"){I(e,2.6,1.02,.95,0,.52,0,3112299,{rough:.55});for(let t=0;t<4;t++)I(e,.52,.78,.05,-.95+t*.63,.52,.5,2060127),J(e,.045,-.78+t*.63,.52,.55,16172115,{cast:!1});I(e,2.8,.15,1.12,0,1.1,0,16775920,{rough:.22}),I(e,2.8,.06,.08,0,1.02,.56,14263361,{metal:.5,rough:.3}),Ff(e,-.85,1.18,-.08,.6);for(let[t,i,s]of[[.05,13204285,!0],[.62,5977112,!1]]){let r=new Se;r.position.set(t,1.18,t<.3?.18:.1),r.scale.setScalar(.55),e.add(r),ys(r,0,0,0,i,s)}$s(e,"cake",1.05,1.18,-.12,.62,.4);for(let t of[-.75,0,.75])W(e,.3,.09,t,.66,.82,15902631,{rough:.6}),W(e,.06,.62,t,.32,.82,7029795),W(e,.24,.05,t,.04,.82,9067060)}else if(n==="dessert"){I(e,2.4,1,1.05,0,.52,0,8079905,{rough:.55});for(let r=0;r<3;r++)I(e,.68,.72,.05,-.76+r*.76,.52,.55,5977112),J(e,.045,-.52+r*.76,.52,.6,16172115,{cast:!1});I(e,2.55,.14,1.18,0,1.08,0,16172115,{metal:.35,rough:.35});for(let[r,a]of[[-1.15,-.45],[1.15,-.45],[-1.15,.45],[1.15,.45]])W(e,.04,1.15,r,1.7,a,11569733,{metal:.65,rough:.28});I(e,2.45,.08,.95,0,2.32,0,8079905,{rough:.5});let t=I(e,2.3,1.05,.92,0,1.68,0,12577023,{opacity:.2,rough:.08,cast:!1});t.name="dyn";let i=[["cake","strawberry","eggtart","roll"],["pudding","mango","matcha","eggtart"]];for(let r=0;r<2;r++){I(e,2.2,.06,.85,0,1.24+r*.54,0,16777215,{rough:.3});for(let a=0;a<4;a++){let o=-.84+a*.56;$s(e,i[r][a],o,1.28+r*.54,.05,.88,(a-1.5)*.16),I(e,.3,.14,.025,o,1.34+r*.54,.46,16775142,{rx:-.25,cast:!1})}}W(e,.028,2.1,0,2.2,.4,16769203,{rz:Math.PI/2,emissive:16763256,ei:1.2,cast:!1});let s=$n("\u{1F370} 甜品",.72);s.position.set(0,2.72,0),e.add(s)}return ii(e),e.traverse(t=>{t.isMesh&&(t.name="dyn")}),e}function Oo(){mkWalkMap=mkNextFloor=null;for(let n=0;n<fe.nz;n++)for(let e=0;e<fe.nx;e++)qi[n*fe.nx+e]=jl(fe.x0+e*fe.cell,fe.z0+n*fe.cell)?1:0}function Ry(n,e,t,i){let[s,r]=Ol(xe(Math.round((n-fe.x0)/fe.cell),0,fe.nx-1),xe(Math.round((e-fe.z0)/fe.cell),0,fe.nz-1)),[a,o]=Ol(xe(Math.round((t-fe.x0)/fe.cell),0,fe.nx-1),xe(Math.round((i-fe.z0)/fe.cell),0,fe.nz-1)),c=new Uint8Array(fe.nx*fe.nz),l=[r*fe.nx+s];for(c[l[0]]=1;l.length;){let h=l.pop();if(h===o*fe.nx+a)return!0;let f=h%fe.nx,d=h/fe.nx|0;for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++){if(!x&&!p)continue;let _=f+x,m=d+p;if(_<0||m<0||_>=fe.nx||m>=fe.nz)continue;let u=m*fe.nx+_;qi[u]||c[u]||x&&p&&(qi[d*fe.nx+_]||qi[m*fe.nx+f])||(c[u]=1,l.push(u))}}return!1}function Lr(n,e,t,i,s=null){if(!Object.hasOwn(dn,n)||dn[n].style||!Number.isFinite(e)||!Number.isFinite(t))return{ok:!1,why:"傢俬類型唔正確"};let r=Jo(n,e,t,i);if(r.fx0<-8.75||r.fx1>8.75||r.fz0<-2.75||r.fz1>7.55)return{ok:!1,why:"超出用餐區"};if(r.fx1>-1.35&&r.fx0<1.35&&r.fz1>5.7)return{ok:!1,why:"唔可以擋門口"};for(let d of Et)if(!(s&&d.decorId===s)&&r.x0<d.x1-.04&&r.x1>d.x0+.04&&r.z0<d.z1-.04&&r.z1>d.z0+.04)return{ok:!1,why:"同其他傢俬重疊"};let a=[...Xs,...$e,...Ei?[Ei]:[]];for(let d of a){let p=d.char.group.position;if(p.x>r.fx0-.3&&p.x<r.fx1+.3&&p.z>r.fz0-.3&&p.z<r.fz1+.3)return{ok:!1,why:"有人企緊喺度"}}let o={x0:r.x0,x1:r.x1,z0:r.z0,z1:r.z1,label:"decorTmp"},c=s?Et.filter(d=>d.decorId===s):[];c.forEach(d=>Et.splice(Et.indexOf(d),1)),Et.push(o),Oo();let l=!0,h="",f=[[0,9.3,0,-2.55],[0,9.3,-6,-2.55],[0,9.3,6,-2.55],[0,9.3,-11.4,5.2]];for(let d of cn)s&&d.decorId===s||f.push([0,9.3,d.seat.x,d.seat.z],[0,-2.55,d.servePos.x,d.servePos.z]);if(dn[n].seat){let d=Io(n,e,t,i);f.push([0,9.3,d.seat.x,d.seat.z],[0,-2.55,d.servePos.x,d.servePos.z])}for(let d of f){if(d[2]>r.fx0-.25&&d[2]<r.fx1+.25&&d[3]>r.fz0-.25&&d[3]<r.fz1+.25&&!(dn[n].seat&&Math.abs(d[2]-Io(n,e,t,i).seat.x)<.01&&Math.abs(d[3]-Io(n,e,t,i).seat.z)<.01)){l=!1,h="會擋住座位/送餐位";break}if(!Ry(...d)){l=!1,h="會擋住行路去廚房/枱位";break}}return Et.splice(Et.indexOf(o),1),c.forEach(d=>Et.push(d)),Oo(),{ok:l,why:h}}function Ko(){let n={v:2,items:pn.map(e=>({type:e.type,x:e.x,z:e.z,rot:e.rot})),inventory:{...Ti},floorStyle:Ji,wallStyle:Ki};return"MKDECOR1."+btoa(JSON.stringify(n)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function jo(n){return mkReadLayout(n)}function Pa(){let n=[null,12575698,16173524,15260872],e=[null,16173524,12575698,16639626];if(!window.__floorOverlay){let i=new ht(new zn(18.6,9.6),new ti({transparent:!0,opacity:.78,roughness:.5}));i.rotation.x=-Math.PI/2,i.position.set(0,.042,1.9),i.receiveShadow=!0,i.name="dyn",K.add(i),window.__floorOverlay=i}let t=window.__floorOverlay;t.visible=Ji>0,t.visible&&(t.material.color.set(n[Ji]),t.material.map=bi(256,256,(i,s,r)=>{i.clearRect(0,0,s,r);for(let a=0;a<4;a++)for(let o=0;o<4;o++)(a+o)%2&&(i.fillStyle="rgba(255,255,255,.55)",i.fillRect(o*64,a*64,64,64));i.strokeStyle="rgba(120,80,50,.35)";for(let a=0;a<=4;a++)i.beginPath(),i.moveTo(a*64,0),i.lineTo(a*64,r),i.stroke(),i.beginPath(),i.moveTo(0,a*64),i.lineTo(s,a*64),i.stroke()}),t.material.map.wrapS=t.material.map.wrapT=ki,t.material.map.repeat.set(6,3),t.material.needsUpdate=!0),typeof No<"u"&&(No.material=Ki===0?Uo:new ti({color:e[Ki],roughness:.6}))}function L0(n,e,t,i){let s="decor"+Cy++,r=I0(n);r.position.set(e,0,t),r.rotation.y=i*Math.PI/2,qs.add(r);let a=new ht(fn.box,new Yn({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})),o=dn[n],c=i%2===1;a.scale.set(c?o.d:o.w,2.2,c?o.w:o.d),a.position.set(e,1.1,t),a.userData.decorId=s,n==="dessert"&&(a.userData.caseKey="desserts"),a.name="dyn",a.visible=!1,qs.add(a);let l=Jo(n,e,t,i),h={x0:l.x0,x1:l.x1,z0:l.z0,z1:l.z1,label:"decor:"+n,decorId:s};Et.push(h),Oo();let f={id:s,type:n,x:e,z:t,rot:i,group:r,proxy:a,obstacle:h,table:null};if(o.seat){let d=Io(n,e,t,i),p={id:cn.length,x:e,z:t,group:r,state:"free",customer:null,food:null,dirty:null,seat:d.seat,servePos:d.servePos,decorId:s};p.type=n,p.rot=i,p.capacity=o.capacity,f.table=p,p.proxy=a,a.userData.table=p,cn.push(p)}return pn.push(f),Xf(),hn(),f}function $f(n,e=!0){if(n.table&&(n.table.state!=="free"||n.table.customer))return{ok:!1,why:"有客人用緊呢張枱\uFF0C等佢走先收起"};if(qs.remove(n.group),qs.remove(n.proxy),n.group.traverse(t=>{t.isMesh&&!js.has(t.geometry)&&t.geometry.dispose()}),Et.splice(Et.indexOf(n.obstacle),1),Oo(),n.table){let t=cn.indexOf(n.table);t>=0&&cn.splice(t,1)}return pn.splice(pn.indexOf(n),1),e&&(Ti[n.type]=(Ti[n.type]||0)+1),$t===n&&($t=null),Xf(),hn(),{ok:!0}}function Wf(n,e,t,i){let s=Lr(n.type,e,t,i,n.id);if(!s.ok)return s;n.x=e,n.z=t,n.rot=i,n.group.position.set(e,0,t),n.group.rotation.y=i*Math.PI/2;let r=dn[n.type],a=i%2===1;n.proxy.scale.set(a?r.d:r.w,2.2,a?r.w:r.d),n.proxy.position.set(e,1.1,t);let o=Jo(n.type,e,t,i);if(Object.assign(n.obstacle,{x0:o.x0,x1:o.x1,z0:o.z0,z1:o.z1}),Oo(),n.table){let c=Io(n.type,e,t,i);n.table.x=e,n.table.z=t,n.table.seat=c.seat,n.table.servePos=c.servePos}return Xf(),hn(),{ok:!0}}function Xf(){let n=[...Xs,...$e,...Ei?[Ei]:[]];for(let e of n)if(e.path&&e.path.length&&e.dest&&e.cb){let t=e.cb;bs(e,[e.dest],t)}}function Py(n){if(!Ce)return;Ce.group.traverse(t=>{t.isMesh&&t.material&&t.material.emissive&&(t.material.emissive.set(n?1483594:14427686),t.material.emissiveIntensity=.45)});let e=Jo(Ce.type,Ce.x,Ce.z,Ce.rot);Ht.visible=!0,Ht.position.set(Ce.x,.07,Ce.z),Ht.scale.set((e.fx1-e.fx0)/1.8,1,(e.fz1-e.fz0)/1.8),Ht.material=ka(n?2278750:15680580,{emissive:n?1483594:14427686,ei:.9,cast:!1})}function D0(n){ec(),$t=null;let e=null;e:for(let i of[6.1,5.2,1.7,-1.6,3.7])for(let s of[3.6,-3.6,0,-6,6,-2,2])if(Lr(n,s,i,0).ok){e=[s,i];break e}e||(e=[3.6,6.1]);let t=I0(n);t.traverse(i=>{i.isMesh&&(i.material=i.material.clone(),i.material.transparent=!0,i.material.opacity=.72)}),t.position.set(e[0],0,e[1]),qs.add(t),Ce={type:n,x:e[0],z:e[1],rot:0,group:t},Qo(),hn()}function Qo(){if(!Ce)return;Ce.group.position.set(Ce.x,0,Ce.z),Ce.group.rotation.y=Ce.rot*Math.PI/2;let n=Lr(Ce.type,Ce.x,Ce.z,Ce.rot);Ce.valid=n.ok,Ce.why=n.why,Py(n.ok),hn()}function ec(){Ce&&(qs.remove(Ce.group),Ce.group.traverse(n=>{n.isMesh&&(js.has(n.geometry)||n.geometry.dispose(),n.material.dispose?.())}),Ce=null,Ht.visible=!1),hn()}function U0(){if(!Ce)return{ok:!1,why:"未揀傢俬"};let{type:n,x:e,z:t,rot:i}=Ce,s=dn[n],r=Lr(n,e,t,i);if(!r.ok)return X("\u274C 放唔到\uFF1A"+r.why),{ok:!1,why:r.why};let a=Ti[n]||0;if(a>0)Ti[n]=a-1;else{if(q<s.price)return X(`未夠錢\uFF1A${s.name} 要 $${s.price}\uFF0C仲差 $${s.price-Math.round(q)}`),{ok:!1,why:"未夠錢"};tt(q-s.price)}qs.remove(Ce.group),Ce=null,Ht.visible=!1;let o=L0(n,e,t,i);return $t=o,X(`\u{1F6CB}\uFE0F 放好 ${s.icon} ${s.name}${s.seat?"\uFF0C客人會坐呢度":""}${Ai()?" \xB7 品質 +"+Ai()+"\uFF08售價+"+Ai()+"%\uFF09":""}`),Un(s.icon+" "+s.name,e,2.6,t,"#14532d"),hn(),{ok:!0,item:o}}function N0(n){let e=dn[n];return q<e.price?(X(`未夠錢\uFF1A${e.name} 要 $${e.price}\uFF0C仲差 $${e.price-Math.round(q)}`),{ok:!1,why:"未夠錢"}):(tt(q-e.price),n==="floor"?Ji=(Ji+1)%4:Ki=(Ki+1)%4,Pa(),hn(),X(n==="floor"?"\u{1FAB5} 地板換咗新款":"\u{1F3A8} 牆身換咗新款"),{ok:!0})}function hn(){let n=de("decorCatalog");if(!n)return;n.innerHTML="";for(let[o,c]of Object.entries(dn)){let l=document.createElement("button");l.className="decorItem"+(Ce&&Ce.type===o?" sel":"");let h=Ti[o]||0;l.innerHTML=`<b>${c.icon} ${c.name}</b><span>${c.style?"$"+c.price+" 換款":h>0?"已收起 \xD7"+h+" 免費放":"$"+c.price} \xB7 ${c.desc}</span>`,l.onclick=()=>{c.style?N0(o):D0(o)},n.appendChild(l)}let e=de("decorTools"),t=de("decorMsg"),i=de("decorConfirm"),s=de("decorStore"),r=Ce||$t;if(e.classList.toggle("show",!!r),Ce){let o=dn[Ce.type],c=Ti[Ce.type]||0;t.textContent=Ce.valid?`\u{1F7E2} ${o.icon}${o.name} 放得\uFF0C拖去想要嘅位`:`\u{1F534} 放唔到\uFF1A${Ce.why}`,t.classList.toggle("bad",!Ce.valid),i.textContent=c>0?"\u2705 放低\uFF08用收起嗰件\uFF09":`\u2705 買同放低 $${o.price}`,i.disabled=!Ce.valid||c===0&&q<o.price,s.style.display="none"}else if($t){let o=dn[$t.type];t.textContent=`已揀 ${o.icon}${o.name}\uFF1A拖動移位`,t.classList.remove("bad"),i.textContent="\u2705 完成",i.disabled=!1,s.style.display=""}de("decorInfo").textContent=`枱位 ${cn.length} \xB7 佈置品質 +${Ai()}\uFF08售價+${Ai()}%\uFF09\xB7 拖動傢俬放位`;let a=de("decorBtn");a&&a.classList.toggle("on",Zi)}function tc(n){if(!mkEditor)return;if(n)mkEditor.open();else mkEditor.close()}Pa();// One floor for customers and staff. Each part of a dining set has its own
var mkWalkMap,mkNextFloor;
const mkJoining=new Set();
function mkWalkBuild(pad=.39,preview=false,draft=null){
const furniture=draft?draft.map(o=>({...o,table:dn[o.type].seat?o:null})):pn;
const tables=draft?draft.filter(o=>dn[o.type].seat):cn;
const enclosed=new Set();
const W=209,H=110,N=W*H,origin=-3.285,blocks=[],solid=new Uint8Array(N),queue=new Int32Array(N);
const X=i=>(i%W-104)/8,Z=i=>Math.floor(i/W)/8+origin;
const pos=(x,z)=>Math.round((z-origin)*8)*W+104+Math.round(x*8);
const pt=i=>({x:X(i),z:Z(i)});
function box(x,y,z,t,owner,slot){
const a=x-pad,b=y+pad,c=z-pad,d=t+pad;
blocks.push([a,b,c,d,owner,slot]);
const l=Math.max(0,Math.ceil(a*8+104)),r=Math.min(W-1,Math.floor(b*8+104));
for(let j=Math.max(0,Math.ceil((c-origin)*8));j<H&&j/8+origin<=d;j++)
if(l<=r)solid.fill(1,j*W+l,j*W+r+1);
}
for(const b of Et)if(!b.decorId&&b.z1>origin-pad)box(b.x0,b.x1,b.z0,b.z1);
const rail=mkEdge()+.46;
box(1.68,3.40,rail+.19,rail+1.13);

for(const o of furniture){
const rect=(w,h,u=0,v=0,slot=-1)=>{
const p=mkFurnPos(o.x,o.z,o.rot,[u,v]);
if(o.rot%2)[w,h]=[h,w];
box(p.x-w,p.x+w,p.z-h,p.z+h,o.table,slot);
};
if(o.type==='wood'||o.type==='table'){
if(o.type==='wood')rect(.84,.69);
else rect(.80,.80);
for(const [i,[x,z]] of mkSeatSlots(o.type).entries())rect(.46,.497,x,z+Math.sign(z)*.04,i);
for(const b of furniture)if(b!==o&&mkJoins(o,b)&&(o.rot%2?o.z<b.z:o.x<b.x)&&
o.table.book?.some(a=>a.extras&&(preview||!mkJoining.has(a.extras))&&a.places.some(({t})=>t===b.table))){
const x=(o.x+b.x)/2,z=(o.z+b.z)/2,u=o.rot%2?.67:.52,v=o.rot%2?.52:.67;
box(x-u,x+u,z-v,z+v);
}
}else if(o.type==='booth'){
rect(1.18,.62);
for(const [i,[x,z]] of mkSeatSlots(o.type).entries())rect(.66,.381,Math.sign(x)*.66,Math.sign(z)*1.02,i);
}else if(o.type==='large'||o.type==='long'){
if(o.type==='large')rect(1.14,1.14);else rect(2.23,.75);
for(const [i,[x,z]] of mkSeatSlots(o.type).entries()){
if(o.type==='large'&&Math.abs(x)>.1)rect(.625,.625,x,z,i);
else rect(.46,.50,x,z+Math.sign(z)*.035,i);
}
}else if(o.type==='bar')rect(.66,.53,0,-.32),rect(.38,.38,0,.67,0);
else if(o.type==='chair')rect(.46,.53);
else if(o.type==='counter')rect(1.4,.60,0,.02),rect(1.08,.32,0,.82);
else rect(dn[o.type].w/2,dn[o.type].d/2);
}
function free(x,z,y,t,chair,slot){
const dx=y-x,dz=t-z;
for(let [a,b,c,d,owner,k] of blocks){


if(chair&&k>=0&&owner!==chair){const e=Math.max(0,pad-.27);a+=e;b-=e;c+=e;d-=e}
if(chair&&owner===chair&&k===-1){a+=pad-.04;b-=pad-.04;c+=pad-.04;d-=pad-.04}
if(x<a&&y<a||x>b&&y>b||z<c&&t<c||z>d&&t>d)continue;
if(chair&&owner===chair&&slot===k)continue;
if(!dx||!dz)return false;
if(Math.max(((dx>0?a:b)-x)/dx,((dz>0?c:d)-z)/dz)<=Math.min(((dx>0?b:a)-x)/dx,((dz>0?d:c)-z)/dz))return false;
}
return true;
}


const steps=[1,-1,W,-W,W+1,W-1,-W+1,-W-1];
function flood(list){
const next=new Int32Array(N).fill(-1),cost=new Float32Array(N);
let n=0;
for(const i of list)if(next[i]===-1&&!solid[i]){next[i]=i;queue[n++]=i}
for(let k=0;k<n;k++){
const i=queue[k],x=i%W;
for(const s of steps){
const j=i+s;
if(solid[j]||next[j]===undefined||Math.abs(j%W-x)>1)continue;
const diag=Math.abs(s)>1&&Math.abs(s)!==W;
if(diag&&(solid[i+(j%W-x)]||solid[j-(j%W-x)]))continue;
const d=cost[i]+(diag?1.414214:1);
if(next[j]!==-1&&cost[j]<=d+.0001)continue;
if(next[j]===-1)queue[n++]=j;
next[j]=i;cost[j]=d;
}
}
return {next,cost,n};
}
const street=pos(0,9.35),home=flood([street]),nodes=queue.slice(0,home.n);
function nearest(x,z){
const i=pos(x,z);
if(home.next[i]>=0&&Math.abs(X(i)-x)<.07)return i;
let best=Infinity,at=street;
for(let k=0;k<nodes.length;k++){
const j=nodes[k],d=(X(j)-x)**2+(Z(j)-z)**2;
if(d<best){best=d;at=j}
}
return at;
}
const sides=new Map(),seats=new Map(),fields=new Map();
let blocked=0;
for(const t of tables){
const ends=new Set(),fallback=new Set();
for(const [a,b,c,d,owner,k] of blocks){
if(owner!==t)continue;

function spot(x,z){
const i=pos(x,z);if(!(home.next[i]>=0))return;
fallback.add(i);
if(k===-1)ends.add(i);
}
for(let x=a+.055;x<b;x+=.21){spot(x,c-.075);spot(x,d+.075)}
for(let z=c+.055;z<d;z+=.21){spot(a-.075,z);spot(b+.075,z)}
}

const reach={wood:1.94,table:2.04,bar:1.72,long:2.7,large:2.50,booth:2.13}[t.type];
for(const i of fallback)if(Math.hypot(X(i)-t.x,Z(i)-t.z)<=reach)ends.add(i);
if(!ends.size)for(const i of fallback)ends.add(i);
if(!ends.size){blocked++;enclosed.add(t);ends.add(nearest(t.x,t.z))}
sides.set(t,[...ends]);
}
function seatSide(t,k){
const key=tables.indexOf(t)*10+k;
if(seats.has(key))return seats.get(key);
const s=mkSeatPoint(t.type,t.x,t.z,t.rot,k);
const mind=nearest(s.x,s.z);
let dest=mind,best=Infinity,screened=true;
const center=pos(s.x,s.z);
for(let v=-11;v<=11;v++)for(let u=-11;u<=11;u++){
const i=center+v*W+u;if(!(home.next[i]>=0))continue;
const x=X(i),z=Z(i),dx=x-s.x,dz=z-s.z,d=Math.hypot(dx,dz);
if(d>1.42||!free(x,z,s.x,s.z,t,k))continue;

const angle=t.type==='large'?Math.atan2(s.x-t.x,s.z-t.z):t.rot*Math.PI/2;
const rear=Math.abs(dx*Math.sin(angle)+dz*Math.cos(angle));
const score=d+rear*.74+home.cost[i]*.015;
if(score<best){best=score;dest=i;screened=false}
}
const result={...pt(dest),screened,i:dest,cost:home.cost[dest]*.125};seats.set(key,result);return result;
}
function field(x,z,table){
const goals=table?.places?table.places.flatMap(({t})=>sides.get(t)||[]):[];
if(!goals.length)goals.push(nearest(x,z));
const key=goals.join(',');
let f=fields.get(key);
if(!f){
f=goals.length===1&&goals[0]===street?home:flood(goals);
if(fields.size>38)fields.delete(fields.keys().next().value);
fields.set(key,f);
}
return f;
}
function plan(p,x,z,table){
const start=nearest(p.x,p.z),direct=!table?.places&&nearest(x,z);
if(direct!==false&&free(p.x,p.z,X(direct),Z(direct)))return [pt(direct)];
const {next}=field(x,z,table);
const points=[start];
let i=start;
while(next[i]>=0&&i!==next[i]&&points.length<N){i=next[i];points.push(i)}
const path=[];
let last=p;
for(let j=0;j<points.length;){
let a=points.length-1;
while(a>j&&!free(last.x,last.z,X(points[a]),Z(points[a])))a--;
last=pt(points[a]);path.push(last);j=a+1;
}
return path;
}
function cost(p,x,z,table){
return field(x,z,table).cost[nearest(p.x,p.z)]/8;
}
function safe(p){
const i=nearest(p.x,p.z);
return Math.hypot(X(i)-p.x,Z(i)-p.z)<=.14&&free(p.x,p.z,X(i),Z(i));
}
return {plan,cost,nearest,X,Z,safe,pad,blocked,enclosed,free,seatSide};
}

function mkBridge(a,add){
const g=a.extras;if(!g||a.places.length<2)return;
mkNextFloor=null;
if(add){
mkJoining.add(g);
for(const m of g.children)if(m.isMesh)m.visible=false;
}else if(!mkJoining.delete(g))mkWalkMap=null;
}
function mkUnfold(){
if(!mkJoining.size||!mkWalkMap)return;
const m=mkNextFloor??=mkWalkBuild(.39,true);
if(m.blocked>mkWalkMap.blocked||!$e.every(w=>m.safe(w.char.group.position)))return;
for(const g of [...Xs,...(Ei?[Ei]:[])]){
if(g.sitMove||g.path?.length&&!m.safe(g.char.group.position))return;
}
for(const g of mkJoining)for(const m of g.children)if(m.isMesh)m.visible=true;
mkJoining.clear();mkWalkMap=m;mkNextFloor=null;
}
function mkStand(w){
const m=mkWalkMap??=mkWalkBuild();
if(w.walkMap===m)return m;
w.walkMap=m;
const p=w.char.group.position;
if(!m.safe(p)){

const slot=m.nearest((w.idx%8-3.5)*.92,-3.05);
p.x=m.X(slot);p.z=m.Z(slot);w._prev=null;
}
return m;
}
function mkWalkTo(w,goal,cb){
const table=w.tray.visible||w.task?.type==='clear'?w.task?.table:null;
const m=mkStand(w),p=w.char.group.position;
w.path=m.plan(p,goal[0],goal[1],table);
w.cb=cb;w.dest=goal;w.state=w.state==='idle'&&!w.task?'idle':'walk';
}
function mkGuestTo(n,goal,cb){
const m=mkWalkMap??=mkWalkBuild(),p=n.char.group.position;
n.walkMap=m;n.dest=goal;
if(!n.table||n.state==='leave'){
n.path=m.plan(p,...goal);n.cb=cb;return;
}
const {t,slots}=n.table.places[0],a=m.seatSide(t,slots[0]);
n.path=m.plan(p,a.x,a.z);n.arrive=cb;
n.cb=()=>mkSeatMove(n,a,false,cb);
}
function mkSeatMove(n,side,leaving,done){
const seat=n.table.seat,g=n.char.group;
n.sitMove={seat,side,leaving,done,scale:g.scale.x,elapsed:0,
duration:side.screened?.29:Math.max(.34,Math.hypot(side.x-seat.x,side.z-seat.z)/3.2)};
}
function mkGetUp(n,goal,cb){
const {t,slots}=n.table.places[0],m=mkWalkMap??=mkWalkBuild();
n.char.group.position.y=.53;
mkSeatMove(n,m.seatSide(t,slots[0]),true,()=>mkGuestTo(n,goal,cb));
}
function mkGuestStep(n,dt,time,pose){
const a=n.sitMove;
if(a){
const b=n.char.group,s=a.seat,c=a.side;
a.elapsed+=dt;
const frac=Math.min(1,a.elapsed/a.duration),f=a.leaving?1-frac:frac;
const t=c.screened?+(f>=.5):f*f*(3-2*f);
b.position.set(c.x+(s.x-c.x)*t,.53*t+(c.screened?0:.16*Math.sin(f*Math.PI)),c.z+(s.z-c.z)*t);
if(c.screened)b.scale.setScalar(a.scale*Math.min(1,Math.abs(f-.5)*2.5));
const yaw=Math.atan2(n.table.x-s.x,n.table.z-s.z),d=yaw-b.rotation.y;
b.rotation.y+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-12*dt));
Si(n.char,time,t>.54?'sit':'walk');
if(frac>=1){n.sitMove=null;b.scale.setScalar(a.scale);a.done()}
return true;
}
if(n.path?.length&&n.walkMap!==mkWalkMap)mkGuestTo(n,n.dest,n.state==='enter'?n.arrive:n.cb);
return mkMoveStep(n,dt,time,pose);
}
function mkMoveStep(n,dt,time,pose){
if(!n.path?.length)return false;
const o=n.char.group,p=o.position;
let left=n.speed*dt;
while(n.path.length){
const a=n.path[0],dx=a.x-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz);
if(d>.0001){
const yaw=Math.atan2(dx,dz)-o.rotation.y;
o.rotation.y+=Math.atan2(Math.sin(yaw),Math.cos(yaw))*(1-Math.exp(-12*Math.min(left,d)/n.speed));
}
if(d>left+1e-8){p.x+=left*dx/d;p.z+=left*dz/d;break}
p.x=a.x;p.z=a.z;left=Math.max(0,left-d);n.path.shift();
}
Si(n.char,time,pose);
if(!n.path.length&&n.cb){const cb=n.cb;n.cb=null;cb()}
return true;
}

function bs(n,e,t){return (n.tray?mkWalkTo:mkGuestTo)(n,e[e.length-1],t)}function qf(n,e,t,i){return mkGuestStep(n,e,t,i||"walk")}var bf=.15;
const mkSeatOffer={booth:[2,8],large:[5,5],long:[7,6]};
function mkTablePct(t,n){
const v=mkSeatOffer[t];
return v&&n>=v[0]&&n<=dn[t].capacity?v[1]:0;
}
function mkTablePerk(t,n){
const r=mkTablePct(t,n);
return r?dn[t].name+' +'+r+'%':'';
}
function Yf(){let n=mkArrival(arguments[0]);if(!n)return!1;let e=$p[Math.floor(Math.random()*$p.length)],t=Ha({...e,scale:.54});t.group.position.set(0,0,9.3),K.add(t.group);let i=re.filter(r=>r.unlocked!==!1),s={char:t,look:$p.indexOf(e),table:n,state:"enter",path:[],cb:null,speed:2.15,timer:0,waitT:0,station:i[0]};return window.__cp25?(s.party=n.party,s.items=mkFirstOrder(s),s.servedCount=0,s.billItems=[],s.eatPlan=mkTutor.active()?4:__cp25.eatPlan(s)*(mkWorld?.here522?.().mode60==="house"?.80:1)*(mkHome67()?dayView67().r.eat:1),s.station=s.items[0]):(s.party=1,s.items=[i[Math.floor(Math.random()*i.length)]],s.servedCount=0,s.billItems=[],s.station=s.items[0]),s.terms={...mkWorld?.terms521(),meal60:!!s.meal60},s.offerType=n.type,mkSetGuest(n,s),Xs.push(s),bs(s,[[n.seat.x,n.seat.z]],()=>{s.state="order",mkGather(s),t.group.position.set(n.seat.x,.53,n.seat.z),t.group.rotation.y=Math.atan2(n.x-n.seat.x,n.z-n.seat.z),s.bubble=mkAnchor(),s.bubble.position.set(n.x,2.15,n.z),K.add(s.bubble),s.items.forEach(r=>In.push(mkFlow.order({type:"serve",cust:s,station:r,table:n})))}),!0}function Ly(n){mkFlow.served(n.task);let{cust:e,table:t,station:i}=n.task;n.tray.visible=!1,n.food&&(n.tray.remove(n.food),n.food.traverse(c=>{c.isMesh&&!js.has(c.geometry)&&c.geometry.dispose()}),n.food=null);let s=e.servedCount||0,r=[[-.28,-.18],[.28,-.18],[-.28,.22],[.28,.22],[0,-.34],[0,.38]][s%6],a=mkDishOnTable(t,i,s,e.items.length);t.foods=t.foods||[],t.foods.push(a),t.food=a,e.servedCount=(e.servedCount||0)+1,e.billItems=e.billItems||[],e.billItems.push({id:i.id,price:n.task.menu??i.price,idx:i.idx,grade68:n.task.snap?.grade68,hand67:!!n.task.snap?.hand67,tip65:n.task.snap?.tip65||0,chef70:n.task.snap?.handCook70||0,serve70:n.task.snap?.handService70||0,care72:n.task.snap?.care72||0,quality:n.task.rate??0,equip:i.equip,trait:-1}),i.sold=(i.sold||0)+1,e.servedCount>=e.items.length?e.bubble&&(K.remove(e.bubble),e.bubble.material.map?.dispose(),e.bubble.material.dispose(),e.bubble=null):window.__cp25&&__cp25.refreshBubble(e),e.state="eat";let o=e.eatPlan||4;e.servedCount===1?e.timer=o:e.timer=Math.max(e.timer||0,o*(e.servedCount<e.items.length?.45:.22));if(e.terms?.f60?.service61&&e.terms.f60.d&&e.offerType==="booth"&&e.servedCount===e.items.length)e.timer=Math.max(e.timer,15);n.task=null,n.state="idle"}
function mkRunnerStep(w,dt,t,pose){
if(w===$e[0])mkUnfold();
if(!w.path.length)mkStand(w);
else if(w.walkMap!==mkWalkMap)mkWalkTo(w,w.dest,w.cb);
w.char.armL.rotation.z=.44;
w.char.armR.rotation.z=w.tray.visible?-.68:-.44;
w.char.armR.scale.y=w.tray.visible?.75:1;
return mkMoveStep(w,crew70?crew70.shift.run(w,dt):dt,t,pose);
}
function Dy(n,e,t){if(hands65.held(n.task)||hands65.held(n.task?.side))return;if(!mkRunnerStep(n,e,t,n.tray.visible?"serve":"walk"))if(n.state==="cleaningToilet")Si(n.char,t,"cook"),n.timer-=e,n.timer<=0&&(Kl(100),Un("\u2728 洗手間乾淨晒",-11.4,2.6,5.2,"#14532d"),n.task=null,n.state="idle");else if(n.state==="clearing"){if(Si(n.char,t,"cook"),n.timer-=e,n.timer<=0){let i=n.task.table;i.dirty&&(K.remove(i.dirty),i.dirty.traverse(s=>{s.isMesh&&!js.has(s.geometry)&&s.geometry.dispose()}),i.dirty=null),mkClearSeat(i),n.task=null,n.state="idle",Un("\u2728 執好枱",i.x,2.2,i.z,"#14532d")}}else Si(n.char,t,"idle")}function Uy(n,e,t){if(n.state==="eat"&&n.servedCount<n.items.length)n.finishDelay=(n.finishDelay||0)+e;if(!qf(n,e,t,"walk")){if(n.state==="order"||n.state==="wait"){if(Si(n.char,t,"sit"),n.waitT+=e,n.bubble){let i=1+Math.min(.25,n.waitT*.02);n.bubble.scale.set(1.45*i,.36*i,1),n.bubble.position.y=2.15+Math.sin(t*3)*.05}}else if(n.state==="eat"&&(Si(n.char,t,"eat"),n.timer-=e,n.timer<=0&&(n.servedCount||0)>=(n.items?n.items.length:1))){const rows61=[],pair61=n.terms?.meal60&&n.waitT+(n.finishDelay||0)<=25?new Set(n.items.slice(0,2).map(x=>x.idx)):null;
let food71=0,tip71=0,tips65=0,i=0,s=null,r=n.billItems&&n.billItems.length?n.billItems:[n.station],combo=new Set(r.map(o=>o.idx)).size>=2,seatPct=mkTablePct(n.offerType,n.party);for(let o of r){let c=window.__parity&&__parity.paymentCalc?__parity.paymentCalc({station:o,quality:o.quality}):null,l=c?c.total:o.price;l=Math.round(l*(n.terms?.price??1)*100)/100;if(combo)l=Math.round(l*108)/100;if(seatPct)l=Math.round(l*(100+seatPct))/100;if(pair61?.delete(o.idx))l=Math.round(l*125)/100;
const charge71=mkHome67()?mkCost71.line71(n.terms,o,c,l):null;
 if(charge71){food71+=charge71.food;tip71+=charge71.bonus}
 const pairGain69=mkHome67()?pair69.extra(mkWorld.here522(),charge71?o.price:l):0;
 const ownerGain70=mkHome67()?Math.round((charge71?o.price:l)*(([15,30].includes(o.chef70)?o.chef70:0)+([15,30,45].includes(o.serve70)?o.serve70:0)))/100:0;if(o.tip65>0&&o.tip65<=9){const bonus=Math.round(l*o.tip65)/100;tips65+=bonus;l+=bonus}if(o.hand67===true)l+=o.idx===0?teaExtra68(o,o.price):o.idx===6?roastPrice69(o.grade68,o.price):0;
 l+=pairGain69+ownerGain70+(charge71?.bonus||0);i+=l,rows61.push({amt:l,idx:o.idx}),(!s||c.qualityAmt+c.tipAmt>s.qualityAmt+s.tipAmt)&&(s=c)}
if(n.terms?.f60)i=Math.round(i*fine60.bill(n)*100)/100;
if(tips65){if(Number.isFinite(n.terms?.food))n.terms.foodTotal=Math.max(0,i-tips65)*n.terms.food;Un('連擊小費 +$'+tips65.toFixed(2),n.table.x,2.8,n.table.z,'#12634c')}
if(mkHome67()&&Number.isFinite(n.terms?.base71)){
 n.terms.foodTotal=Math.round(food71*100)/100;
 if(tip71>0){n.tip71=tip71;Un('全枱小費 +'+mkDollars(tip71),n.table.x,2.95,n.table.z,'#127550')}
}
mkReceipt61(rows61,i);
const credited=mkWorld?.record(i,combo,n)??i;if(window.__parity&&__parity.onPay(n,i,s),Kn+=i,gt("coin"),Ui(),tt(q+credited),kt+=n.party,Nn(.16*(1-dt/140)*(.75+(s?s.quality:0)/40)+(n.waitT<20?.01:0)),Un((seatPct?mkTablePerk(n.offerType,n.party)+" · $":combo?"套餐入帳 $":"入帳 $")+(+credited.toFixed(2)),n.table.x,2,n.table.z),s&&(s.qualityAmt>0||s.tipAmt>0)&&Un(`${s.stars?"\u2B50".repeat(s.stars)+" ":""}品質加成 +$${s.qualityAmt}${s.tipAmt?` \xB7 小費 +$${s.tipAmt}`:""}`,n.table.x,1.45,n.table.z,"#b45309"),n.table.foods&&n.table.foods.length){let o=new Se;K.add(o),n.table.foods.forEach(c=>o.attach(c)),n.table.dirty=o,n.table.foods=[],n.table.food=null}else n.table.food&&(n.table.dirty=n.table.food,n.table.food=null);n.state="leave";let a=n.table;mkEndParty(a),mkGetUp(n,[0,9.4],()=>{K.remove(n.char.group),n.char.group.traverse(o=>{o.isMesh&&!js.has(o.geometry)&&o.geometry.dispose()}),Xs.splice(Xs.indexOf(n),1)}),In.push({type:"clear",table:a})}}}var te={target:new D(0,1.6,-3.4),az:.12,pol:1.32,dist:17.5,fov:50,tAz:.12,tPol:1.32,tDist:17.5,tFov:50,tTarget:new D(0,1.6,-3.4)},Ws="street",ns=()=>innerWidth>innerHeight;function Ny(){return ns()?[.62,.92,43,0,.4,4.6,42]:[.46,.98,50,0,.4,5.2,50]}function qp(){return ns()?[.12,1.32,17.5,0,1.6,-3.4,50]:[.05,1.3,18,0,1.7,-3.4,54]}function Fy(){return mkFrame()}function Oy(){return ns()?[0,1.02,16.5,0,1,-5.2,50]:[0,1.08,20.5,0,1,-5,62]}function zy(){return [.388,1.36,ns()?5.6:4.72,-2.58,.97,mkEdge()+1.35,ns()?44:39]}var Yp={street:{az:.95,pol:[.68,1.2],dist:[16,66]},immersive:{az:.32,pol:[1.12,1.42],dist:[13,20]},overview:{az:.42,pol:[.72,1.18],dist:[15,62]},kitchen:{az:.5,pol:[.78,1.22],dist:[12,23]},boss:{az:.5,pol:[1,1.42],dist:[4.4,9]},toilet:{az:.5,pol:[.8,1.25],dist:[9,19]},dining:{az:.45,pol:[.78,1.2],dist:[14,25]},lineup:{az:.5,pol:[.9,1.35],dist:[9,18]},roasts:{az:.6,pol:[.85,1.4],dist:[3.8,12]},desserts:{az:.6,pol:[.85,1.4],dist:[3.8,9]},chair:{az:.6,pol:[.85,1.4],dist:[3.8,9]},lamp:{az:.6,pol:[.85,1.4],dist:[3.8,9]},tablefood:{az:.6,pol:[.85,1.4],dist:[3.8,9]}};function F0(){return Yp[Ws]||Yp.overview}function ky(n){if(mkBossStep&&mkWorld){const owner=!v.serviceCount&&re.filter(s=>s.unlocked).length===1&&!He;mkBossStep.visible=Rn.group.visible=!owner||Va>0||n==="boss";ql.visible=!owner&&n!=="boss"}Ba.visible=!1,ni.visible=["immersive","boss","lamp"].includes(n),$l.visible=!1,ws.visible=!0,Bn.visible=n==="street",Kt.visible=n==="street",Jn.visible=n==="street",kn.visible=["street","immersive","boss"].includes(n)}var If=null;function Dr(n){n==="home"&&(n="overview"),typeof Zi<"u"&&Zi&&n!=="overview"&&tc(!1),Ws=n;let e=n==="street"?Ny():n==="immersive"?qp():n==="overview"?Fy():n==="kitchen"?Oy():n==="boss"?zy():{toilet:[-.3,1,14,-10.6,.7,3.2,52],dining:[.3,1.02,19,0,.7,1.8,50],lineup:[0,1.12,13.5,0,1.15,5.6,52],roasts:mkCaseLens(-1),desserts:mkCaseLens(1),chair:[-.55,1.05,5.6,-5.4,.8,3.9,52],lamp:[.3,1.15,6.2,5.6,3.2,-9,52],tablefood:[-.45,1.1,5.4,-1.8,1,.4,52]}[n]||qp();te.tAz=e[0],te.tPol=e[1],te.tDist=e[2],te.tTarget.set(e[3],e[4],e[5]),te.tFov=e[6]||52,If=te.tTarget.clone(),document.body.classList.toggle("immersive",n==="immersive"),ky(n),document.querySelectorAll("[data-view]").forEach(i=>i.classList.toggle("on",i.dataset.view===n));let t=de("card");t&&t.classList.remove("show")}document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>Dr(n.dataset.view));var Pn=new Map,Ia=0,Lo=0,O0=0,oi=Mn.domElement;oi.style.touchAction="none";var vs=new gl;function Zf(n,e){let t=oi.getBoundingClientRect(),i=new Fe((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);vs.setFromCamera(i,Xt);let s=new D;return vs.ray.intersectPlane(new xi(new D(0,1,0),0),s)?s:null}var wa=n=>Math.round(n/.45)*.45;oi.addEventListener("pointerdown",n=>{try{oi.setPointerCapture(n.pointerId)}catch{}if(Pn.size===0&&(Ia=0,O0=performance.now()),Pn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Pn.size===2){let e=[...Pn.values()];if(Lo=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),Ia=999,jt&&jt.item){let t=jt.item;t.group.position.set(jt.orig.x,0,jt.orig.z),Ht.position.set(t.x,.07,t.z),hn()}jt=null}if(Zi&&Pn.size===1){let e=Zf(n.clientX,n.clientY);if(Ce&&e)Ce.x=wa(e.x),Ce.z=wa(e.z),jt={placing:!0},Qo();else{let t=oi.getBoundingClientRect(),i=new Fe((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1);vs.setFromCamera(i,Xt);let s=vs.intersectObjects(pn.map(r=>r.proxy),!1)[0];if(s){let r=pn.find(o=>o.id===s.object.userData.decorId);$t=r,jt={item:r,orig:{x:r.x,z:r.z,rot:r.rot},dx:e?r.x-e.x:0,dz:e?r.z-e.z:0},Ht.visible=!0,Ht.position.set(r.x,.07,r.z);let a=Jo(r.type,r.x,r.z,r.rot);Ht.scale.set((a.fx1-a.fx0)/1.8,1,(a.fz1-a.fz0)/1.8),Ht.material=ka(2278750,{emissive:1483594,ei:.9,cast:!1})}else $t=null,Ht.visible=!1;hn()}}});oi.addEventListener("pointermove",n=>{if(!Pn.has(n.pointerId))return;if(Ws==="overview"&&Ia>6)mkAuto=false;let e=Pn.get(n.pointerId),t=n.clientX-e.x,i=n.clientY-e.y;if(Pn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Pn.size===1){if(Ia+=Math.abs(t)+Math.abs(i),Zi&&jt){let l=Zf(n.clientX,n.clientY);if(l&&jt.placing&&Ce)Ce.x=wa(l.x),Ce.z=wa(l.z),Qo();else if(l&&jt.item){let h=jt.item;h.group.position.set(wa(l.x+jt.dx),0,wa(l.z+jt.dz)),Ht.position.set(h.group.position.x,.07,h.group.position.z);let f=Lr(h.type,h.group.position.x,h.group.position.z,h.rot,h.id);Ht.material=ka(f.ok?2278750:15680580,{emissive:f.ok?1483594:14427686,ei:.9,cast:!1});let d=de("decorMsg");d&&(d.textContent=f.ok?"\u{1F7E2} 放得\uFF0C鬆手確定":"\u{1F534} 放唔到\uFF1A"+f.why,d.classList.toggle("bad",!f.ok))}return}let s=2*te.tDist*Math.tan(te.tFov*Math.PI/360)/Math.max(innerHeight,1),r=new D;Xt.getWorldDirection(r);let a=new D().crossVectors(r,new D(0,1,0)).normalize(),o=new D().crossVectors(a,r).normalize();te.tTarget.addScaledVector(a,-t*s).addScaledVector(o,i*s);let c=Ws==="street"?{x:20,y:[-9,9],z:[-8,22]}:{x:17,y:[-9,9],z:[-11,15]};te.tTarget.x=xe(te.tTarget.x,-c.x,c.x),te.tTarget.y=xe(te.tTarget.y,c.y[0],c.y[1]),te.tTarget.z=xe(te.tTarget.z,c.z[0],c.z[1])}else if(Pn.size===2){let s=[...Pn.values()],r=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y);if(Lo){let a=F0();te.tDist=xe(te.tDist*Lo/Math.max(r,1),a.dist[0],a.dist[1])}Lo=r,Ia+=10}});let mkHoldTimer,mkDidHold=false;
function mkHoldStop(){clearTimeout(mkHoldTimer)}
oi.addEventListener('pointerdown',e=>{
 mkHoldStop();mkDidHold=false;
 if(e.button!==0||Zi||Pn.size!==1)return;
 const id=e.pointerId,site=mkWorld?.current;
 function tick(){
  if(document.hidden||Pn.size!==1||!Pn.has(id)||Ia>=9||Zi||mkWorld?.sleeping||mkWorld?.current!==site||document.querySelectorAll('dialog[open]').length||de('upgradePanel').classList.contains('show'))return;
  if(!Q0(stall,true))return;
  mkDidHold=true;mkHoldTimer=setTimeout(tick,mkHome67()?236:200)
 }
 const stall=By(e.clientX,e.clientY,true);
 if(stall&&(K0(stall)||crew70?.enabled()&&stall.wait60))mkHoldTimer=setTimeout(tick,325)
});
oi.addEventListener('lostpointercapture',mkHoldStop);
window.addEventListener('blur',mkHoldStop);
document.addEventListener('visibilitychange',mkHoldStop);
function z0(n,e=!1){mkHoldStop();let t=!mkDidHold&&!e&&Ia<9&&performance.now()-O0<450&&Pn.size===1,i=Pn.size>1;if(Pn.delete(n.pointerId),i){Ia=999,Lo=0;return}if(Zi){if(jt&&jt.item){let s=jt.item,r=jt.orig,a=s.group.position.x,o=s.group.position.z;if(a!==r.x||o!==r.z){let c=Wf(s,a,o,s.rot);c.ok?X("\u{1F6CB}\uFE0F 移好位"):(s.group.position.set(r.x,0,r.z),X("\u274C 移唔到\uFF1A"+c.why))}Ht.position.set(s.x,.07,s.z),hn()}jt=null;return}t&&By(n.clientX,n.clientY)}oi.addEventListener("pointerup",n=>z0(n));oi.addEventListener("pointercancel",n=>z0(n,!0));oi.addEventListener("wheel",n=>{mkAuto=false;n.preventDefault();let e=F0(),t=te.tDist;te.tDist=xe(te.tDist*(1+Math.sign(n.deltaY)*.08),e.dist[0],e.dist[1]);let i=Zf(n.clientX,n.clientY);i&&te.tDist<t&&te.tTarget.lerp(new D(i.x,te.tTarget.y,i.z),.12)},{passive:!1});function By(n,e,probe=false){let t=oi.getBoundingClientRect(),i=new Fe((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);vs.setFromCamera(i,Xt);if(mkCases?.active){if(!probe)mkCases.tap();return}let s=[...mkCases?.targets||[],...pn.filter(p=>p.type==="dessert").map(p=>p.proxy),...re.filter(a=>a.unlocked).map(a=>a.proxy),...cn.map(a=>a.proxy),Rn.group,at,rn].filter(Boolean),r=vs.intersectObjects(s,!0);for(let a of r){let o=a.object;for(;o;){if(o.userData.caseKey){if(!probe)mkCases.enter(o.userData.caseKey,true);return}if(o.userData.station){let c=o.userData.station;
if(o.userData.worker70!=null&&crew70?.enabled()){
 const who=team3.person(o.userData.worker70);
 if(who)c=crew70.here(who)||c
}
if(probe)return c;Q0(c);return}if(o.userData.table){if(probe)return;let c=o.userData.table;if(c.state==="reserved"&&c.customer){mkDescribe(c);return}if(c.state==="dirty"){let l=In.findIndex(h=>h.type==="clear"&&h.table.places.some(p=>p.t===c));if(l>0){let[h]=In.splice(l,1);In.unshift(h)}X(`\u{1F9F9} ${c.id+1} 號枱優先執枱`),gt("click")}Ea(`\u{1F37D}\uFE0F ${c.id+1} 號枱`,c.state==="free"?"空枱\uFF0C等客入座":c.state==="dirty"?"已優先排執枱":"客人用餐中");return}o=o.parent}}if(probe)return;if(vs.intersectObject(at,!0).length){Ea("\u{1F6BB} 洗手間",`清潔度 ${Math.round(Cn)}%${Cn<=55?" \xB7 樓面會嚟清潔":" \xB7 乾淨企理"}`);return}if(vs.intersectObject(rn,!0).length){Ea("\u{1F4E6} 倉庫 \xB7 員工休息角","食材存貨同員工休息位\uFF0C令間舖似真舖頭");return}Rn.group.visible&&vs.intersectObject(Rn.group,!0).length&&(Hf(),Ea("\u{1F451} 阿喵老闆巡店","20秒煮快20%\u3001小費+10% \xB7 冷卻60秒 \xB7 商店可以換衫"))}function Ea(n,e,t){de("cardTitle").textContent=n,de("cardBody").innerHTML=e;let i=de("cardAction");t?(i.textContent=t.label,i.disabled=!!t.disabled,i.classList.add("show"),i.classList.toggle("affordable",!t.disabled),i.classList.toggle("unaffordable",!!t.disabled),i.onclick=t.onclick):(i.classList.remove("show"),i.onclick=null),de("card").classList.add("show"),clearTimeout(Ea._t);let s=de("hint");s&&(s.style.opacity=t?"0":"1"),t||(Ea._t=setTimeout(()=>de("card").classList.remove("show"),3400))}var Hy=["港式奶茶","絲襪奶茶","金茶王奶茶","限定聯名奶茶"];function Gn(n){return Math.round(n.basePrice*4*Math.pow(1.65,n.level-1)/2)*2}function Ga(n){return Math.max(.42,(1-(n.level-1)*.09)*(1-tn*.04))}function on(n){return 3*Ga(n)}function $a(n){return Math.round(n.basePrice*(1+.28*n.level))}function k0(n){if(n.id&&typeof lc!=="undefined"&&lc[n.id]&&n.step!==undefined)return lc[n.id][n.hidden>0?6+n.hidden:n.step][0]+(n.cycle>1?" Lv."+n.cycle:"");return n.basePrice===18&&n.zone.id==="tea"?Hy[Math.min(3,Math.floor((n.level-1)/2))]:n.name}function hi(n){n.name=k0(n);let e=n.label.material.map;n.label.material.map=$n(n.unlocked===!1?`\u{1F512} ${n.icon} ${n.name} $${n.openCost.toLocaleString()}`:crew70?.enabled()?`${n.icon} ${n.name} · $${n.price}`:n.chefHired===!1?`\u{1F451}老闆頂住 ${n.icon}${n.name} $${n.price}`:`${n.icon} ${n.name} · ${team3?.cats[n.cat]?.name||"廚師"} Lv.${n.chefLvl}`,.68).material.map,e&&e.dispose()}var Vy=!1,Qt=0;function B0(){return de("hint").textContent}function Es(){mkCoach?.refresh()}function Dn(){Es()}function H0(){return[...re].sort((n,e)=>Gn(n)-Gn(e))[0]}var vt="stations",_r=null;function V0(){return mkReadyStalls().length}function Ur(){return($e.length*.55+re.filter(n=>n.unlocked!==!1&&n.chefHired!==!1).reduce((n,e)=>n+.8*(e.trait===3?.85:1),0)+(window.__parity&&v.autoLv||0)*.7)/5}function Ts(){if(window.__parity&&v.reserveOn===!1)return 0;let n=re.filter(t=>t.unlocked!==!1),e=n.length?Math.min(...n.map(t=>Gn(t))):0;const shop=mkWorld?.here522?.(),fixed=shop?mkWorld.policy521().fixed:0;
 const due=(shop?.dueRent||0)+(v.chefDebt||0)+(v.accrued3||0);
 return Math.ceil(Math.min(25000,Math.max(200,Ur()*90+e*.25))+fixed*1.5+due)}function G0(n){let e=Qi().options.filter(t=>["evo","open","openHire"].includes(t.kind)&&t.delta>0&&q-t.cost>=n);return e.length?re[e[0].idx]:null}function St(){let n=de("upgrade");if(!n||!re.length)return;let s=V0(),i=s>0;n.childNodes[0].textContent="🍜\n檔口";n.title=s?"可開檔或進化 "+s+" 檔":"睇餐品、開檔同進化條件";let r=de("upgradeBadge");r.textContent=s,r.classList.toggle("show",s>0),n.classList.toggle("affordable",i),n.classList.toggle("unaffordable",!i),re.forEach(a=>{a.ring&&(a.ring.visible=a.unlocked&&!!a.busy)}),typeof Es=="function"&&Es(),de("upgradePanel").classList.contains("show")&&As(!0)}function wo(n,e,t,i,s,r,a,o,c){let l=a?"":`<small>仲差 $${r-Math.round(q)}</small>`;return`<div class="upRow${a?" afford":""}${c?" flash":""}" ${o.row||""}>
<div class="upIcon">${n}</div>
<div class="upInfo"><b>${e}</b>${t?`<span class="lv">Lv${t}</span>`:""}<small>${i}</small></div>
<button class="upBtn${a?" affordable":""}" ${o.btn} ${a?"":"disabled"}>${s}<small>$${r.toLocaleString()}</small>${l}</button></div>`}function zo(){return Math.round(400*Math.pow(1.8,Math.max(0,$e.length-3))/10)*10}function ko(){return Math.round(300*Math.pow(1.7,Ft)/10)*10}function Lf(){return Math.round(350*Math.pow(1.7,tn)/10)*10}function Bo(){return[1500,4e3,9e3][He]||0}function Wy(){return an===0?800:1200*an}var ci=[{id:"flyer",icon:"\u{1F4C4}",name:"派傳單",dur:120,mult:1.6,rep:0,cd:180,base:100},{id:"social",icon:"\u{1F4F1}",name:"社交媒體推廣",dur:600,mult:2.2,rep:2,cd:900,base:600},{id:"bus",icon:"\u{1F68C}",name:"巴士車身廣告",dur:1800,mult:3.5,rep:5,cd:3600,base:5e3}],$0=[{icon:"\u{1F3EE}",name:"懷舊冰室",cost:0,floor:0,wall:0,desc:"原裝港式茶餐廳"},{icon:"\u{1F303}",name:"夜市霓虹",cost:800,floor:2,wall:2,desc:"深色地板 + 霓虹牆身"},{icon:"\u{1F338}",name:"櫻花祭",cost:800,floor:1,wall:1,desc:"粉櫻地板牆身"},{icon:"\u{1F384}",name:"聖誕小鎮",cost:1e3,floor:3,wall:3,desc:"節日紅綠配色"}],Ro=[0,600,900,600];function Sf(n,e,t,i,s,r,a){let o=t>=i;return`<div class="upRow${o&&!r?" afford":""}"><div class="upIcon">${n}</div>
<div class="upInfo"><b>${e}</b><small>進度 ${Math.min(t,i)} / ${i} \xB7 獎勵 $${s}</small></div>
<button class="upBtn" data-upaction="${a}" ${o&&!r?"":"disabled"}>${r?"\u2705 已領":o?"\u{1F381} 領獎":"未完成"}</button></div>`}var Nr={};function Zp(n,e){let t=n.querySelector&&n.querySelector("[data-paction],[data-upaction],[data-upstation]");return t?t.dataset.paction?"p:"+t.dataset.paction:t.dataset.upaction?"u:"+t.dataset.upaction:"s:"+t.dataset.upstation:n.dataset&&n.dataset.uprow!==void 0?"row:"+n.dataset.uprow:"x:"+e+":"+(n.textContent||"").slice(0,32)}function Xy(n){n.querySelectorAll("[data-upstation]").forEach(e=>e.onclick=()=>Pi(re[+e.dataset.upstation])),n.querySelectorAll("[data-upaction]").forEach(e=>e.onclick=()=>ic(e.dataset.upaction,e.dataset.rank)),n.querySelectorAll("[data-paction]").forEach(e=>e.onclick=()=>Js(e.dataset.paction)),n._scrollBound||(n._scrollBound=!0,n.addEventListener("scroll",()=>{Nr[vt]=n.scrollTop},{passive:!0}))}function W0(n,e){let t=de("upList"),i=document.createElement("template");i.innerHTML=n;mkOrganize(i);let s=[...i.content.children],r=new Map;[...t.children].forEach((c,l)=>{let h=Zp(c,l);r.has(h)||r.set(h,c)});let a=new Set,o=s.map((c,l)=>{let h=r.get(Zp(c,l));if(h&&!a.has(h)){if(a.add(h),h.outerHTML!==c.outerHTML){let f=h.querySelector("textarea"),d=f&&document.activeElement===f,p=f?f.value:null,x=d?[f.selectionStart,f.selectionEnd]:null;if([...h.attributes].forEach(_=>{c.hasAttribute(_.name)||h.removeAttribute(_.name)}),[...c.attributes].forEach(_=>h.setAttribute(_.name,_.value)),h.innerHTML=c.innerHTML,p!==null){let _=h.querySelector("textarea");if(_&&(_.value=p,d)){_.focus();try{_.setSelectionRange(x[0],x[1])}catch{}}}}return h}return c});return[...t.children].forEach(c=>{o.includes(c)||c.remove()}),o.forEach((c,l)=>{let h=t.children[l];h!==c&&t.insertBefore(c,h||null)}),Xy(t),t.scrollTop=e,Nr[vt]=e,requestAnimationFrame(()=>{de("upgradePanel").classList.contains("show")&&e>0&&t.scrollTop===0&&(t.scrollTop=e)}),t}function As(n,e){let t=de("upList"),i=n?t.scrollTop:mkLastTab!==vt?0:Nr[vt]||0;de("upMoney").textContent="$"+Math.round(q).toLocaleString(),document.querySelectorAll("[data-uptab]").forEach(o=>o.classList.toggle("on",o.dataset.uptab===vt));let s={stations:["\u{1F35C} 餐廳升級","揀檔口升級 \xB7 價錢升\u3001煮得快啲"],manage:["\u{1F3EE} 經營","員工\u3001廣告\u3001經理\u3001擴建\u3001佈置"],daily:["\u{1F3AF} 日常","今日目標同簽到\uFF0C領獎勵"],shop:["🎁 獎勵","加速券同季節獎勵"]};de("upTitle").textContent=s[vt][0],de("upSub").textContent=s[vt][1];let r=de("upRecommend");r.style.display="none";let a="";if(vt==="stations")a="";else if(vt==="manage")a+=mkStaffRows(),a+=`<div class="upSection">\u{1F4E3} 廣告\uFF08客流上限 x${Vf} \xB7 而家 x${Yi().toFixed(1)} \xB7 賬單 +${Math.round(Ra()*100)}%\uFF09</div>`,ci.forEach(o=>{let c=Date.now(),l=zt[o.id],h=w0(o),f=c<l.endsAt,d=!f&&c<l.cdUntil,p=l.endsAt-c>o.dur*1e3,x=f?`進行中\uFF0C仲有 ${Math.ceil((l.endsAt-c)/1e3)} 秒\uFF08再買延長\uFF0C最多儲 2 倍\uFF09`:d?`冷卻中\uFF0C仲有 ${Math.ceil((l.cdUntil-c)/1e3)} 秒`:"",_=`${o.dur>=60?Math.round(o.dur/60)+"分鐘":o.dur+"秒"} 客流 ×${Math.min(o.mult,Vf)}${o.rep?` · 口碑 +${o.rep}`:""} · 冷卻 ${Math.round(o.cd/60)} 分鐘<br>${f?"續買只延長時間":Yi()>=Vf?"目前廣告客流已達上限":Yi()>1?"疊加後客流 ×"+Math.min(Vf,Yi()*o.mult).toFixed(2):isDispatch62()?"打包同騎手有空檔先推廣":"有空枱、夠人手時效果最好"}${x?`<br>${x}`:""}`;a+=wo(o.icon,o.name,0,_,d?"\u23F3 冷卻":p?"已排滿":"\u{1F4E3} 落廣告",h.cost,q>=h.cost&&!d&&!p,{btn:`data-upaction="ad:${o.id}"`})}),a+='<div class="upSection">\u{1F3EE} 擴建同經理</div>',a+=mkExpansionRow(),a+=isDispatch62()?'<div class="upRow afford"><div class="upIcon">🛵</div><div class="upInfo"><b>外賣派送</b><small>睇訂單、打包進度同騎手狀態</small></div><button class="upBtn affordable" data-upaction="decor">睇派送</button></div>':`<div class="upRow afford"><div class="upIcon">\u{1F6CB}\uFE0F</div>
<div class="upInfo"><b>買傢俬\u30FB自己佈置</b><small>枱位 ${cn.length} \xB7 佈置品質 +${Ai()}\uFF08售價+${Ai()}%\uFF09 \xB7 拖動擺位</small></div>
<button class="upBtn affordable" data-upaction="decor">\u{1F6CB}\uFE0F 去佈置</button></div>`;else if(vt==="daily"){a+=`<div class="upSection">\u{1F3AF} 今日目標\uFF08已服務 ${kt} 位 \xB7 總收入 $${Kn.toLocaleString()}\uFF09</div>`,a+=Sf("\u{1F37D}\uFE0F","服務 10 位客人",kt,10,200,bn.serve,"goal:serve"),a+=Sf("\u2B06\uFE0F","升級檔口 3 次",ln,3,250,bn.upgrade,"goal:upgrade"),a+=Sf("\u{1F6CB}\uFE0F","佈置 1 件傢俬",pn.length,1,150,bn.decor,"goal:decor");{a+=mkGoalCard()}a+=`<div class="upSection">\u{1F4BE} 存檔碼\uFF08離開前匯出\uFF0C下次貼返入嚟繼續\uFF09</div>
<div class="upRow"><div class="upIcon">\u{1F4BE}</div>
<div class="upInfo"><b>成間舖存檔碼</b><small>錢\u3001檔口等級\u3001員工\u3001佈置\u3001里程碑一次過保存</small>
<textarea id="saveCode" rows="2" style="width:100%;margin-top:6px;border:2px solid #e8d9c2;border-radius:10px;padding:6px;font:800 11px inherit" placeholder="匯出後複製保存\uFF1B貼上存檔碼再撳匯入"></textarea></div>
<div style="display:flex;flex-direction:column;gap:6px"><button class="upBtn" data-upaction="saveExport">\u{1F4CB} 匯出</button>
<button class="upBtn" data-upaction="saveImport">\u{1F4E5} 匯入</button></div></div>`}else a+=mkShelf(false)+mkShelf(true);W0(a+(e||""),i)}function en(n,e){if(!mkAmount(n))return mkCashError();return q<n?(X(`未夠錢\uFF1A${e} 要 $${n.toLocaleString()}\uFF0C仲差 $${n-Math.round(q)}\u3002客人食完俾錢就會有`),!1):(tt(q-n),!0)}
var mkTrial, mkRugs, mkCostumes, mkLooks;
function mkLook(){return mkTrial??Cs}
function mkLookItems(){
return mkLooks??=[[
['',0,'還原自選地板同牆身','🏮','#126453,#e3b064'],
['茶水',2,'霓虹貓燈牌 · 星光花磚','🌃','#34306f,#fa72b4'],
['烘焙',2,'滿開櫻樹 · 青海波花磚','🌸','#ad4e75,#ffbebc'],
['全部',1,'雪松彩燈 · 金線格紋','🎄','#145447,#e5563d']
],[
['',0,'原裝圍裙 · 紅領巾','👕','#136d57,#df573d'],
['粉麵',3,'霓虹耳機 · 螢光拉鏈','🎧','#5334a3,#29e5e6'],
['熱廚',3,'金邊高帽 · 雙排扣','👨‍🍳','#875539,#f4cf70'],
['甜品',3,'垂櫻髮簪 · 紫藤腰帶','👘','#ac3970,#f9a1c3']
]];
}
function mkLookInfo(theme,i){
const [type,pct,detail,icon,palette]=mkLookItems()[theme?0:1][i];
return {type,pct,detail,icon,palette,name:(theme?$0:Nl)[i].name,cost:theme?$0[i].cost:Ro[i],owned:theme?Vn:Hn,active:i===(theme?Cs:Va)};
}
function mkLookTime(s){
if(!(Cs||Va))return 1;
const type=mkFoodType(s),data=mkLookItems(),a=data[0][Cs],b=data[1][Va];
return (a[0]===type||a[0]==='全部'?1-a[1]/100:1)*(b[0]===type?1-b[1]/100:1);
}
function mkShelf(theme){
let html='<div class="upSection">'+(theme?'全店主題':'主角服裝')+' · 本店畀錢，所有分店共用</div>';
for(let i=0;i<4;i++){
const a=mkLookInfo(theme,i),id=(theme?'theme:':'outfit:')+i,bought=a.owned.has(i),gap=Math.ceil(a.cost-q);
html+=`<article class="mk-look" data-on="${+a.active}">
<button data-upaction="try:${id}" style="background:linear-gradient(140deg,${a.palette})" aria-label="預覽${a.name}"><span>${a.icon}</span>預覽</button>
<div><b>${a.name}</b><small>${a.detail}</small><strong>${a.pct?a.type+'製作時間 −'+a.pct+'%':'原裝 · 無加成'}</strong></div>
<button data-upaction="${id}" ${a.active||!bought&&gap>0?'disabled':''}>${a.active?'✓ 使用中':bought?'換上':'買入 $'+a.cost+ (gap>0?'<small>差 $'+gap+'</small>':'')}</button>
</article>`;
}
return html+'<p class="mk-look-help">撳圖免費預覽。服裝、主題各用一款，換上後只影響現場新開煮嘅餐品。'+(theme?'換返懷舊冰室就見到原有裝修。':'')+'</p>';
}
function mkBuyLook(key,commit){
if(!/^(theme|outfit):[0-3]$/.test(key)||de('mk-fit'))return false;
const t=key[0]==='t',i=+key.slice(-1),a=mkLookInfo(t,i),price=a.owned.has(i)?0:a.cost;
if(a.active||q<price)return false;
if(!commit(()=>{
if(price)tt(q-price);
a.owned.add(i);
if(t){Cs=i;mkRoomSync()}else nc(i);
}))return false;
Ys();Dr(t?'overview':'boss');St();X('換上咗'+a.name);return true;
}
function mkFitLook(key){
if(de('mk-fit')||!/^(theme|outfit):[0-3]$/.test(key))return;
const t=key[0]==='t',i=+key.slice(-1),view=Ws,d=document.createElement('dialog');
d.id='mk-fit';d.innerHTML='<button>'+mkLookInfo(t,i).name+' · 返回商店</button>';
document.body.append(d);
function back(){
mkTrial=undefined;mkRoomSync();mkWear(Va);Dr(view);
document.body.classList.remove('mk-fitting');d.remove();
}
d.onclick=()=>d.close();d.onclose=back;
d.oncancel=e=>{e.stopPropagation()};
d.showModal();document.body.classList.add('mk-fitting');
if(t){mkTrial=i;mkRoomSync()}else mkWear(i);
Dr(t?'overview':'boss');
}

function mkTile(t,c){
const box=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
box(0,0,512,512,['','#393560','#ffdfcf','#efdabe'][t]);
const arc=(x,y,r,k,w=4)=>{
c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();
};
if(t===1){
for(let x=0;x<=512;x+=256)for(let y=0;y<=512;y+=256){
c.save();c.translate(x,y);c.rotate(Math.PI/4);
for(const i of [0,1]){
c.strokeStyle=i?'#886eae':'#548bad';c.lineWidth=5;
const w=157+19*i;c.strokeRect(-w,-w,2*w,2*w);
}
box(-16,-16,32,32,'#f2a3ab');c.restore();
}
}else if(t===2){
for(let y=-64;y<=576;y+=64)for(let x=y%128?0:-128;x<641;x+=256){
c.beginPath();c.arc(x,y,126,0,Math.PI*2);c.fillStyle=y%128?'#ffd7c7':'#ffe2d4';c.fill();
for(let j=20;j<128;j+=34)arc(x,y,j,'#fff4d7',6);
}
for(const [x,y] of [[110,92],[388,324],[301,407]]){
for(let k=0;k<5;k++){
const a=k*Math.PI*.4;c.fillStyle='#ec9d9a';c.beginPath();c.ellipse(x+23*Math.sin(a),y-23*Math.cos(a),12,19,a,0,7);c.fill();
}
arc(x,y,6,'#fff9e1',9);
}
}else for(let k=0;k<2;k++){
for(const x of [48,304]){
box(x,0,65,512,'#aa564838');box(x+85,0,22,512,'#23635344');
box(x+76,0,5,512,'#fff3c9');box(x+169,0,7,512,'#c78c4d');
}
c.translate(512,0);c.rotate(Math.PI/2);
}
}
function mkBloom(g,x,y,z,r,a){
for(let k=0;k<5;k++)J(g,r*.52,x+r*.68*Math.sin(k*1.257),y+r*.68*Math.cos(k*1.257),z,a,{sy:1.05});
J(g,r*.42,x,y,z+r*.36,0xffc747);
}
function mkDressShop(g,r,base){
const t=mkLook();
if(!t)return base;
const sky=0x40fff2,rose=0xff4997,gold=0xffc454,milk=0xfff9e3;
const colors=[null,[0x30275e,0x63448d,sky,rose],[0xbc5064,0x8b3f4c,0xffbd8d,milk],[0x12604d,0x972e35,gold,milk]][t];
const [jade,wood,trim,lantern]=colors;
mkRugs??=[];
const mat=mkRugs[t]??=new ti({map:bi(512,512,c=>mkTile(t,c)),roughness:.78});
mat.map.wrapS=mat.map.wrapT=ki;mat.map.repeat.set((2*r-.22)/3.3,(r+3.66)/3.3);
const m=new ht(new zn(2*r-.22,r+3.66),mat);
m.rotation.x=-Math.PI/2;m.position.set(0,.067,(r-3.86)/2);m.name='dyn';m.receiveShadow=true;g.add(m);
const lit=k=>({emissive:k,ei:.58});

const w=mkPassBody.scale.x*21;
I(g,w,.004,1.49,0,1.807,-5.59,jade);
I(g,w,.08,.08,0,1.742,-4.72,trim);
I(g,w,.89,.04,0,.539,-3.847,wood);
I(g,w,.08,.06,0,.92,-3.838,trim);
for(let x=-9.45;x<9.46;x+=1.05){
const y=8.55+.49*Math.cos(2.01*x);
W(g,.026,9.9-y,x,(9.9+y)*.5,-9.11,trim);
const shade=[lantern,t===3?0xee3f4c:trim][Math.abs(Math.round(x/1.05))%2];
if(t===2)mkBloom(g,x,y,-9.078,.31,shade);
else J(g,.198,x,y,-9.08,shade,{sy:1.26,...lit(shade)});
}
for(const side of [-1,1]){
const p=new Se();p.position.set(side*(r+.26),0,-1.23);g.add(p);
const globe=(x,y,z,k)=>J(p,.09,x,y,z,k,lit(k));
for(let z=-.65,j=0;z<r-.64;z+=.74,j++){
const k=[trim,lantern,t===1?rose:jade][j%3];
J(g,.079,r*side,.988,z,k,lit(k));
}
if(t===1){
const k=side<0?rose:sky;
W(p,.069,1.6,0,1.12,0,jade);
W(p,.62,.15,0,2,0,jade,{rx:1.57});
Ve(p,.58,.048,0,2,.085,k,lit(k));
for(const a of [-1,1]){
Zn(p,.225,.48,a*.35,2.5,0,k,{rz:-.37*a,...lit(k)});
J(p,.075,a*.205,2.03,.1,milk,{sy:1.5,...lit(milk)});
for(const y of [1.81,1.91])I(p,.27,.031,.03,a*.46,y,.14,k,lit(k));
}
globe(0,1.88,.108,gold);
I(g,.095,.04,r+1.52,r*side,.923,(r-1.52)/2,k,lit(k));
}else if(t===2){
W(p,.105,1.95,0,1.04,0,wood);
for(let j=-1;j<=1;j++){
W(p,.066,1,j*.25,1.89,0,wood,{rz:-j*.62});
const x=j*.51,y=j===0?2.59:2.21;
J(p,.53,x,y,0,j?0xf18aa3:0xffadbd,{sy:.82});
J(p,.45,x,y+.21,.06,j?0xffb4bb:0xffe2db,{sy:.73});
mkBloom(p,x,y,.48,.21,j?0xffd6cc:0xf56e9a);
}
W(p,.012,.4,0,1.96,.39,wood);
J(p,.2,0,1.67,.39,lantern,{sy:1.18,...lit(gold)});
for(const y of [1.452,1.89])W(p,.09,.054,0,y,.39,jade);
}else{
W(p,.15,1.32,0,.71,0,wood);
for(let j=0;j<3;j++){
const a=.85-.155*j,b=1.38+.51*j;
Zn(p,a,1.34,0,b,0,j%2?0x167359:jade);
Zn(p,a*.78,1.07,0,b+.18,0,milk);
for(let u=0;u<7;u++)globe(Math.cos(u*.89)*a*.82,b-.445,Math.sin(u*.89)*a*.82,u%2?0xff4248:gold);
}
for(let j=0;j<5;j++)Zn(p,.125,.34,.129*Math.sin(j*1.257),3.16+.129*Math.cos(j*1.257),0,gold,{rz:-j*1.257,...lit(gold)});
}
}
return colors;
}

function mkSuit(i){
Rn.body.userData.uniform.forEach(o=>o.visible=!i);
mkCostumes??=[];
mkCostumes.forEach(([b,h])=>b.visible=h.visible=false);
if(!i)return;
if(mkCostumes[i]){mkCostumes[i].forEach(g=>g.visible=true);return}
const b=new Se(),h=new Se(),{outfit:k,scarf:l}=Nl[i],dark=0x302244,gold=0xffbd34;
J(b,.414,0,.74,.328,k,{sy:.95}).scale.z=.55;
if(i===1){
for(const a of [-1,1]){
W(h,.222,.19,a*.661,-.015,.06,dark,{rz:1.57});
W(h,.166,.202,a*.665,-.015,.06,l,{rz:1.57,emissive:l});
W(h,.238,.052,a*.66,-.015,.06,l,{rz:1.57,emissive:l});
I(b,.055,.425,.044,.22*a,.747,.558,l,{rz:-.21*a});
}
Ve(h,.69,.047,0,0,.054,l);
I(b,.049,.48,.039,0,.76,.614,l);
I(b,.1,.1,.05,0,.78,.622,gold);
}else if(i===2){
W(h,.41,.51,0,.75,0,k);W(h,.43,.09,0,.631,0,gold);
for(let j=0;j<6;j++)J(h,.231,.31*Math.cos(j*1.047),1,.31*Math.sin(j*1.047),k);
J(h,.33,0,1.066,0,k,{sy:.62});
for(let j=0;j<3;j++)for(const a of [-1,1])J(b,.044,.195*a,1-j*.18,.563,dark);
I(b,.038,.51,.04,.105,.75,.589,gold);
}else{
mkBloom(h,-.46,.35,.456,.257,l);
for(let j=0;j<5;j++)J(h,.044,-.681,.195-.093*j,.44,gold);
mkBloom(h,-.683,-.305,.443,.122,k);
for(const a of [-1,1])I(b,.115,.49,.043,.119*a,.893,.605,0xfff0d5,{rz:-.65*a});
I(b,.77,.185,.18,0,.615,.519,0x683269);
I(b,.78,.035,.188,0,.615,.522,gold);
mkBloom(b,.187,.615,.619,.096,l);
}
ii(b);ii(h);Rn.body.add(b);Rn.head.add(h);mkCostumes[i]=[b,h];
}

function nc(n){Cs=Vn.has(Cs)?Cs:0;Va=Hn.has(n)?n:0;mkWear(Va)}function mkWear(n){mkSuit(n);let e=Nl[n];Rn.torso.material=Eo(e.outfit),[Rn.armL,Rn.armR].forEach(t=>{t.children[0]&&(t.children[0].material=Eo(e.outfit))}),Rn.scarfMesh&&(Rn.scarfMesh.material=Eo(e.scarf)),Rn.collar&&(Rn.collar.material=Eo(e.scarf))}function ic(n){if(n==="hire"){if($e.length>=6||!en(zo(),"聘請樓面"))return;Jl(),Dn(3),X(`\u{1F37D}\uFE0F 新樓面報到\uFF01而家 ${$e.length} 位`)}else if(n==="waiterTrain"){if(Ft>=5||!en(ko(),"訓練樓面"))return;Ft++,$e.forEach(e=>e.speed=Pr()),X(`\u{1F3C3} 樓面訓練 Lv${Ft}\uFF1A行快咗`)}else if(n==="expansion"){if(He>=3||!en(Bo(),"擴建店舖"))return;He++,X(`\u{1F3EE} 擴建完成 Lv${He}\uFF1A客人嚟密啲\u3001每份收入 +5%`),Un(`\u{1F3EE} 擴建 Lv${He}`,0,3.6,2,"#7b241c")}else if(n==="manager"){if(an>=2||!en(Wy(),"經理"))return;an++,Vt=!0,X(`\u{1F9D1}\u200D\u{1F4BC} 經理 Lv${an} 上任\uFF0C自動升級開咗`)}else if(n==="managerToggle")Vt=!Vt,X(Vt?"\u{1F916} 經理自動升級\uFF1A開":"\u23F8\uFE0F 經理自動升級\uFF1A閂");else if(n==="decor"){Ys();if(isDispatch62())return business60.show();tc(!0);return}else if(n.startsWith("ad:")){let e=ci.find(t=>t.id===n.slice(3));e&&E0(e)}else if(n==="milestone")Bf();else if(n==="saveExport"){let e=de("saveCode");if(e){e.value=sc(),e.focus(),e.select();try{navigator.clipboard&&navigator.clipboard.writeText(e.value)}catch{}}X("\u{1F4BE} 存檔碼已匯出\uFF0C複製保存好")}else if(n==="saveImport"){mkPage.restore(de("saveCode")?.value)}else if(n==="checkin"){mkWorld.claimDaily()}else if(n.startsWith("goal:")){let e=n.slice(5),t={serve:[kt>=10,200],upgrade:[ln>=3,250],decor:[pn.length>=1,150]};if(!t[e]||bn[e]||!t[e][0])return;bn[e]=!0,mkWorld.hqReward521(t[e][1]),Dn(4),X(`\u{1F3AF} 今日目標完成\uFF0C領咗 $${t[e][1]}`)}else if(n.startsWith("try:"))return mkFitLook(n.slice(4));else if(/^(outfit|theme):/.test(n))return mkWorld.wear(n);St()}function Pt(n,e,t,i=0){return n=Number(n),Number.isFinite(n)?xe(n,e,t):i}function oe(n,e,t,i=0){return Math.round(Pt(n,e,t,i))}function Gi(n,e){let t={};if(n&&typeof n=="object"&&!Array.isArray(n))for(let[i,s]of Object.entries(n)){let r=+i;Number.isInteger(r)&&r>=0&&r<e&&s&&(t[r]=!0)}return t}function La(n){let e=new Set([0]);if(Array.isArray(n))for(let t of n)Number.isInteger(t)&&t>=0&&t<=3&&e.add(t);return e}function Jf(n){let e={serve:!1,upgrade:!1,decor:!1};if(n&&typeof n=="object")for(let t of Object.keys(e))e[t]=!!n[t];return e}function X0(n){for(n=oe(n,1,6,3);$e.length<n;)Jl();for(;$e.length>n;){let e=$e[$e.length-1];e.task?.side&&(In.unshift(e.task.side),delete e.task.side),e.task&&In.unshift(e.task),e.cooking&&e.task&&e.task.station&&(e.task.station.busy=Math.max(0,e.task.station.busy-1)),K.remove(e.char.group),$e.pop()}$e.forEach((e,t)=>{e.idx=t,e.speed=Pr()})}function sc(){let n={v:1,money:Math.round(q),served:kt,earnedTotal:Kn,upgradesDone:ln,popularity:+dt.toFixed(2),levels:re.map(e=>e.level),waiters:$e.length,waiterTrain:Ft,chefTrain:tn,expansionLv:He,managerLv:an,managerOn:Vt,checkinClaimed:Ci,goalClaimed:bn,milestoneIdx:Di,outfitIdx:Va,ownedOutfits:[...Hn],ownedThemes:[...Vn],themeIdx:Cs,decor:Ko()};return"MKSAVE1."+btoa(unescape(encodeURIComponent(JSON.stringify(n))))}function Fr(n){try{if(!n||!n.trim().startsWith("MKSAVE1."))return{ok:!1,why:"唔係存檔碼"};let e=JSON.parse(decodeURIComponent(escape(atob(n.trim().slice(8)))));return!e||e.v!==1||!Array.isArray(e.levels)||e.levels.length!==re.length?{ok:!1,why:"存檔碼損壞"}:(re.forEach((t,i)=>{let s=oe(e.levels[i],1,30,1);t.level=s,t.evoStep!==void 0&&(t.evoStep=xe(s-1,0,8),t.cycle=1,t.unlocked=i===0||s>1,t.chefHired===void 0&&(t.chefHired=t.unlocked),t.chef&&(t.chef.group.visible=t.unlocked&&t.chefHired)),t.price=$a({...t,level:t.level-1}),hi(t),t.chef&&t.chef.group.scale.setScalar(.56*(1+Math.min(.12,(t.level-1)*.03)))}),kt=oe(e.served,0,1e7),Kn=oe(e.earnedTotal,0,1e9),ln=oe(e.upgradesDone,0,1e6),Ft=oe(e.waiterTrain,0,5),tn=oe(e.chefTrain,0,5),He=oe(e.expansionLv,0,3),an=oe(e.managerLv,0,2),Vt=!!e.managerOn&&an>0,X0(e.waiters),Ci=!!e.checkinClaimed,Object.assign(bn,Jf(e.goalClaimed)),Di=oe(e.milestoneIdx,0,Yo.length),Hn.clear(),La(e.ownedOutfits).forEach(t=>Hn.add(t)),Vn.clear(),La(e.ownedThemes).forEach(t=>Vn.add(t)),typeof e.decor=="string"&&jo(e.decor),Cs=oe(e.themeIdx,0,3),nc(oe(e.outfitIdx,0,3)),Zo(e.popularity!==void 0?Pt(e.popularity,0,100):100*(1-Math.exp(-kt/900))),si.length=0,tt(Pt(e.money,0,1e9,500)),Ui(),St(),{ok:!0})}catch{return{ok:!1,why:"存檔碼損壞"}}}function ui(n,e){mkPart=1;Nr[e||"stations"]=0;if(Zi&&tc(!1),de("card").classList.remove("show"),vt=e||"stations",_r=n||null,de("upgradePanel").classList.add("show"),As(!1),n){let t=re.indexOf(n),i=document.querySelector(`[data-uprow="${t}"]`);i&&setTimeout(()=>{i.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>{Nr[vt]=de("upList").scrollTop},450)},60),setTimeout(()=>{_r===n&&(_r=null,de("upgradePanel").classList.contains("show")&&As(!0))},2600)}}function Ys(){de("upgradePanel").classList.remove("show");_r=null;desk3?.leave()}function qy(n){ui(n)}function Pi(n,e){let t=Gn(n);if(q<t)return e||(X(`未夠錢\uFF1A升級 ${n.name} 要 $${t}\uFF0C仲差 $${t-Math.round(q)}\u3002客人食完俾錢就會有`),ui(n)),!1;let i=n.price;return tt(q-t),n.level++,n.price=$a({...n,level:n.level-1}),n.zone.id==="tea"&&n.basePrice===18&&(A0=Math.min(3,Math.floor((n.level-1)/2))),hi(n),Vy=!0,ln++,Dn(1),gt("upgrade"),X(e?`\u{1F9D1}\u200D\u{1F4BC} 經理幫你升級 ${n.name} Lv${n.level}\uFF0C每份 $${i} \u2192 $${n.price}`:`\u{1F389} 升級成功\uFF01${n.name} Lv${n.level}\uFF0C每份 $${i} \u2192 $${n.price}`),Un(`\u2B06\uFE0F Lv${n.level} $${n.price}`,n.x,3.3,-6.2,"#7b241c"),Un("\u2728\u2728\u2728",n.x,2.7,-6.2,"#b45309"),n.chef&&n.chef.group.scale.setScalar(.56*(1+Math.min(.12,(n.level-1)*.03))),St(),!0}de("upgrade").onclick=()=>{de("upgradePanel").classList.contains("show")&&vt==="stations"?Ys():ui(null,"stations")};de("manageBtn").onclick=()=>{de("upgradePanel").classList.contains("show")&&vt==="manage"?Ys():ui(null,"manage")};de("upClose").onclick=()=>Ys();document.querySelectorAll("[data-uptab]").forEach(n=>n.onclick=()=>{Nr[vt]=de("upList").scrollTop,vt=n.dataset.uptab,As(!1)});de("outfit").onclick=()=>mkPage.show();de("decorBtn").onclick=()=>mkWorld?.here522?.().mode60==="ship"?business60.show():tc(!Zi);de("decorConfirm").onclick=()=>{Ce?U0():($t=null,Ht.visible=!1,hn())};de("decorCancel").onclick=()=>{Ce?ec():($t=null,Ht.visible=!1,hn())};de("decorRotate").onclick=()=>{if(Ce)Ce.rot=(Ce.rot+1)%4,Qo();else if($t){let n=$t,e=Wf(n,n.x,n.z,(n.rot+1)%4);e.ok?X("\u{1F504} 轉好方向"):X("\u274C 轉唔到\uFF1A"+e.why),hn()}};de("decorStore").onclick=()=>{if(!$t)return;let n=$f($t,!0);n.ok?(Ht.visible=!1,X("\u{1F4E6} 收起咗\uFF0C下次免費放返"),hn()):X("\u274C 收唔起\uFF1A"+n.why)};de("decorExport").onclick=async()=>{let n=Ko(),e=de("decorCode");e.value=n,e.focus(),e.select();try{await navigator.clipboard.writeText(n),X("\u{1F4CB} 佈置碼已複製\uFF0C貼去安全地方保存")}catch{X("\u{1F4CB} 佈置碼已顯示\uFF0C請手動複製保存")}};de("decorImport").onclick=()=>{let n=jo(de("decorCode").value);n.ok?X(`\u{1F4E5} 已還原佈置\uFF1A${n.placed} 件${n.skipped?`\uFF0C${n.skipped} 件放唔到已跳過`:""}`):X("\u274C 匯入唔到\uFF1A"+n.why)};var wi="auto";de("quality").onclick=()=>{wi=wi==="auto"?"eco":"auto",de("quality").textContent=wi==="auto"?"\u2699\uFE0F":"\u{1F343}",q0(),X(wi==="auto"?"流暢優先\uFF1A跟裝置更新率\uFF0C自動調解像度":"省電模式\uFF1A降低解像度同陰影")};function q0(){let n=wi==="eco"?1:Math.min(devicePixelRatio||1,1.85);Mn.setPixelRatio(n),ts.castShadow=wi!=="eco",typeof Ul<"u"&&(Ul.visible=wi!=="eco"),typeof Fo<"u"&&(Fo.visible=wi!=="eco"),zl()}var Jp=ns();function zl(){let n=innerWidth,e=innerHeight;Mn.setSize(n,e);Xt.aspect=n/e;Xt.updateProjectionMatrix();if(n!==mkLastW||e!==mkLastH){mkLastW=n;mkLastH=e;Jp=ns();document.body.classList.toggle("landscape",Jp);if(Ws==="overview"||Ws==="kitchen")Dr(Ws)}}addEventListener("resize",zl);document.body.classList.toggle("landscape",ns());q0();Kl(100);var Po=16,wf=0,Ef=0,Sl=0;function Yy(n){if(Po=Po*.94+n*1e3*.06,wf+=n,Ef++,Sl+=n,Sl>=.5&&(de("fps").textContent=Math.round(Ef/Sl)+" fps",Ef=0,Sl=0),wi!=="auto"||wf<1.2)return;wf=0;let e=Mn.getPixelRatio(),t=Math.min(devicePixelRatio||1,1.85);Po>21&&e>1?(Mn.setPixelRatio(Math.max(1,e-.35)),zl()):Po<10.5&&e<t&&(Mn.setPixelRatio(Math.min(t,e+.25)),zl())}re.forEach(hi);tt(q);St();Dr(Ca.get("view")||"street");te.az=te.tAz;te.pol=te.tPol;te.dist=te.tDist;te.fov=te.tFov;te.target.copy(te.tTarget);Es();if(Ca.get("outfit")){let n=xe(+Ca.get("outfit")-1,0,3);Hn.add(n),nc(n),Dr("boss")}if(Ca.get("rich")){tt(5200);for(let n=0;n<4;n++)Yf()}addEventListener("pointerdown",()=>S0(),{once:!0});{let n=de("soundBtn");n&&(n.onclick=()=>{vr=!vr,n.textContent=vr?"\u{1F50A}":"\u{1F507}",X(vr?"\u{1F50A} 聲效開":"\u{1F507} 聲效閂"),vr&&gt("click")});let e=de("goalPill");e&&(e.onclick=()=>{Ms()?Bf():ui(null,"daily")});let t=de("patrolBtn");t&&(t.onclick=()=>Hf())}Ui();setInterval(Ui,3e3);function Ho(){return window.__parity?Math.min(88,55+v.reno[2]*6+v.reno[5]*3):55}function rc(){let n=window.__parity?v.rep:55;return xe(1-(n-55)*.003,.88,1.15)}function Y0(n,e){if(Zi||mkWorld?.sleeping)return;if(business60?.hold){nn-=n;return}if(mkWorld&&mkTutor.hold()){nn-=n;return}mkWorld?.step(n);if(mkWorld)business60.tick(mkWorld.here522(),n);mkCoach?.tick(n);bill3(n);if(dt>0&&(dt=xe(dt-dt*35e-6*n-(window.__parity&&v.rep<=35?.001*n:0),0,100)),window.__parity&&v.rep>=75&&(dt=xe(dt+6e-4*n,0,100)),Ir(),window.__parity){let s=Ho();v.rep=xe(v.rep+xe((s-v.rep)*n/433,-n*.08,n*.08),0,100),Cn<=55&&(v.rep=xe(v.rep-n*.01,0,100)),cn.filter(r=>r.state==="dirty").length>=4&&(v.rep=xe(v.rep-n*.008,0,100))}if(bf-=n,bf<=0){let s=Yf(),r=xe(5.6-$e.length*.35-He*.35,3.4,5.6);bf=r*(.85+Math.random()*.3)*rc()/Yi()/Ri()/mkTraffic()/Math.max(.15,pace67())/(1+(window.__parity?v.reno[3]*.04:0))}mkManager(n);if(py(n,e),mkKitchen(n),Iy(),$e.forEach(s=>Dy(s,n,e)),[...Xs].forEach(s=>Uy(s,n,e)),mkWorld?.finishMinute(n),mkWorld&&mkFlow.paint(),Ay(!0),Mf-=n,Mf<=0&&(C0(),Mf=16+Math.random()*10),Ei){let s=Ei;qf(s,n,e,"walk")||(Si(s.char,e,"idle"),s.state==="inToilet"&&(s.timer-=n,s.timer<=0&&(Kl(Cn-34),Cn<=55&&R0(),s.state="leave",bs(s,[[0,9.4]],()=>{K.remove(s.char.group),Ei=null}))))}re.forEach(s=>{s.tapPulse>0&&(s.tapPulse=Math.max(0,s.tapPulse-n*3),s.ring&&s.ring.scale.setScalar(.62+s.tapPulse*.19))}),f0.forEach((s,r)=>{s.group.visible&&Si(s,e,crew70?.enabled()&&s.group.userData.mode70||(re[r].busy?"cook":"idle"))}),Si(Rn,e,"idle"),window.__lineup&&window.__lineup.forEach(s=>Si(s,e,"idle")),ql.position.y=(Va===2?2.27:1.94)+Math.sin(e*2)*.05;let t=Dl.attributes.position.array;T0.forEach((s,r)=>{let a=(e*.22+s.o)%1;t[r*3]=s.x+Math.sin(a*6+r)*.12,t[r*3+1]=re[r%re.length].busy&&r<70?1.91+a*.52:-4,t[r*3+2]=s.z}),Dl.attributes.position.needsUpdate=!0;let i=Pl.attributes.position.array;_0.forEach((s,r)=>{i[r*3]=s.x+Math.sin(e*.24+s.o)*.5,i[r*3+1]=s.y+Math.sin(e*.37+s.o*2)*.28,i[r*3+2]=s.z+Math.cos(e*.19+s.o)*.4}),Pl.attributes.position.needsUpdate=!0,Fo.material.opacity=wi==="eco"?.22:.55,Ul.material.opacity=wi==="eco"?.18:.42;for(let s=El.length-1;s>=0;s--){let r=El[s];r.t+=n,r.s.position.y+=n*.75,r.s.material.opacity=1-r.t/1.8,r.t>1.8&&(K.remove(r.s),r.s.material.map?.dispose(),r.s.material.dispose(),El.splice(s,1))}}function Zy(n){if(Zi)return nn;let e=xe(+n||0,0,3600);for(;e>0;){let t=Math.min(.1,e);nn+=t,Y0(t,nn),e-=t}return Ui(),nn}var Jy=new ml;
function mkStep62(delta,rate=1){
 const elapsed=Math.min(delta,rate>1?.3:1)*rate;
 if(!(elapsed>=0&&Number.isFinite(elapsed)))return;
 const pieces=Math.max(1,Math.min(20,Math.ceil(elapsed/.1-1e-8)));
 const part=elapsed/pieces;
 for(let j=0;j<pieces;j++){
   if(document.hidden||Zi||mkWorld?.sleeping||business60?.hold)break;
   nn+=part;Y0(part,nn)
 }
}
function Z0(){requestAnimationFrame(Z0);if(document.hidden||Zi||mkWorld?.sleeping||business60?.picking66){Jy.getDelta();return}let n=+Ca.get("ts")||1,e=Jy.getDelta(),t=Math.min(e,n>1?.3:.05)*n;if(hands65.brewing()){mkStep62(e,n);return}let i=nn+t;Yy(Math.min(e,.1));let s=1-Math.pow(.0015,t);te.az=Ml(te.az,te.tAz,s),te.pol=Ml(te.pol,te.tPol,s),te.dist=Ml(te.dist,te.tDist,s),te.target.lerp(te.tTarget,s),te.fov=Ml(te.fov,te.tFov,s),Math.abs(Xt.fov-te.fov)>.01&&(Xt.fov=te.fov,Xt.updateProjectionMatrix());let r=Ws==="immersive"?Math.sin(i*.22)*.008:0,a=te.az+r,o=te.target.x+(Ws==="immersive"?Math.sin(i*.16)*.07:0);if(Xt.position.set(o+Math.sin(a)*Math.sin(te.pol)*te.dist,te.target.y+Math.cos(te.pol)*te.dist,te.target.z+Math.cos(a)*Math.sin(te.pol)*te.dist),Xt.lookAt(o,te.target.y,te.target.z),Ws==="street"){let c=xe(.16+.84*(te.pol-.92)/.3,.16,1)*xe((te.dist-20)/10,.3,1);if(Math.abs(c-Ao)>.01){Ao=c,Jn.visible=Ao>.04,Jn.userData.meshes||(Jn.userData.meshes=[],Jn.traverse(l=>{l.isMesh&&Jn.userData.meshes.push(l)}));for(let l of Jn.userData.meshes)l.material.opacity=Ao}}mkStep62(e,n),mkShowFood(),Mn.render(es,Xt),mkCoach?.follow();mkCases?.tick()}Z0();var yn=[[["港式奶茶",18],["少甜配方",20],["珍珠奶茶",26],["錫蘭茶底",28],["椰果奶茶",32],["芝士奶蓋",38],["芒果椰椰",42],["黑糖珍珠鮮奶",45],["限定聯名款",58]],[["鴛鴦",38],["少甜鴛鴦",40],["凍鴛鴦",44],["咖啡奶蓋",48],["特濃鴛鴦",52],["手沖鴛鴦",60],["限定鴛鴦",68]],[["菠蘿油",20],["菠蘿蛋",24],["菠蘿油配熱牛奶",32],["培根菠蘿蛋",38],["芝士培根菠蘿包",44],["黑松露炒蛋菠蘿包",52],["金箔菠蘿油",62]],[["酥皮蛋撻",22],["牛油皮蛋撻",26],["葡撻",32],["流心芝士撻",40],["燕窩蛋撻",50],["五星級蛋撻",58]],[["餐蛋麵",42],["餐蛋麵加底",50],["沙嗲餐蛋麵",58],["五香肉丁餐蛋麵",66],["瑞士雞翼餐蛋麵",78],["龍蝦湯餐蛋麵",98],["和牛餐蛋麵",118]],[["車仔麵",50],["五餸車仔麵",62],["秘製腩汁車仔麵",72],["鮑汁車仔麵",86],["海鮮車仔麵",102],["滿漢車仔麵",128]],[["叉燒飯",58],["雙拼飯",68],["燒鵝飯",82],["脆皮燒肉飯",88],["三寶飯",98],["明爐燒鵝髀飯",118],["金牌燒味拼盤",128]],[["焗豬扒飯",88],["芝士焗豬扒飯",98],["秘製茄汁焗豬扒飯",105],["黑松露焗豬扒飯",118],["金牌焗豬扒飯",128]],[["楊枝甘露",55],["加芒果肉楊枝甘露",62],["椰汁楊枝甘露",68],["燕窩楊枝甘露",82],["金箔楊枝甘露",88]],[["紅豆冰",56],["椰汁紅豆冰",59],["雪糕紅豆冰",62],["芒果紅豆冰",65],["限定紅豆冰",68]],[["西多士",42],["咖央西多士",48],["阿華田脆脆西多",54],["芝士流心西多",62],["黑松露西多士",72]],[["沙嗲牛肉麵",68],["沙嗲牛肉麵加底",76],["雙倍牛肉沙嗲麵",88],["沙嗲牛筋腩麵",98],["和牛沙嗲麵",112],["龍蝦沙嗲麵",128]],[["雲吞麵",60],["鮮蝦雲吞麵",68],["蟹籽雲吞麵",78],["鮑魚雲吞麵",95],["龍蝦雲吞麵",115],["滿漢雲吞麵",128]],[["咖喱牛腩飯",80],["咖喱牛筋腩飯",92],["咖喱羊腩飯",105],["咖喱海鮮飯",115],["和牛咖喱飯",128]]],Ln=[["拉茶",["茶水學徒","拉茶師傅","拉茶大師","傳奇拉茶王"],"招牌絲襪奶茶"],["鴛鴦",["水吧學徒","鴛鴦師傅","鴛鴦大師","傳奇水吧王"],"限定鴛鴦"],["酥皮",["包餅學徒","酥皮師傅","菠蘿油大師","傳奇包餅王"],"金箔菠蘿油"],["蛋撻",["撻皮學徒","蛋撻師傅","葡撻大師","傳奇蛋撻王"],"五星級蛋撻"],["餐蛋麵",["麵檔學徒","餐蛋麵師傅","餐蛋麵大師","傳奇麵王"],"和牛餐蛋麵"],["車仔麵",["車仔學徒","腩汁師傅","車仔麵大師","傳奇車仔王"],"滿漢車仔麵"],["燒味",["燒味學徒","燒味師傅","明爐大師","傳奇燒味王"],"金牌燒味拼盤"],["焗飯",["焗飯學徒","焗飯師傅","焗豬扒大師","傳奇焗飯王"],"金牌焗豬扒飯"],["甜品",["甜品學徒","楊枝師傅","甜品大師","傳奇甜品王"],"金箔楊枝甘露"],["紅豆冰",["冰室學徒","紅豆冰師傅","紅豆冰大師","傳奇冰室王"],"限定紅豆冰"],["西多士",["多士學徒","西多師傅","西多士大師","傳奇多士王"],"黑松露西多士"],["沙嗲",["沙嗲學徒","沙嗲師傅","沙嗲大師","傳奇沙嗲王"],"龍蝦沙嗲麵"],["雲吞",["雲吞學徒","雲吞師傅","雲吞大師","傳奇雲吞王"],"滿漢雲吞麵"],["咖喱",["咖喱學徒","咖喱師傅","咖喱大師","傳奇咖喱王"],"和牛咖喱飯"]],Ky=[["\u26A1","快手","出餐快6%"],["\u{1F497}","親切","小費機會+10%\u3001小費金額+20%"],["\u{1F50D}","細心","品質+4\uFF08售價+4%\uFF09"],["\u{1FA99}","節儉","人工-15%"]],J0=[["\u{1F9F1}","地板",["格仔磚","木地板","人字拼","大理石"],[450,2e3,1e4],"樓面行快+5%/級"],["\u{1FA91}","枱椅",["膠枱膠凳","綠卡位","豪華卡位","大理石枱"],[600,2600,15e3],"賬單+3%/級"],["\u{1F5BC}\uFE0F","牆身",["油漆牆","木牆裙","畫框牆","特色牆"],[500,2200,13e3],"口碑目標+6/級"],["\u{1F4A1}","燈光",["光管燈","綠罩燈","黃銅燈","水晶燈"],[550,2400,14e3],"客流+4%/級"],["\u{1F6CE}\uFE0F","櫃檯",["木櫃檯","雲石櫃檯","金邊櫃檯","旗艦櫃檯"],[700,3e3,18e3],"出餐快3%/級"],["\u{1FAB4}","綠植",["盆栽","花牆","庭園角","溫室"],[400,1800,9e3],"口碑目標+3/級\u3001賬單+1%/級"]],br=[["蘭姨","\u{1F475}",0],["小葵","\u{1F392}",2],["的士強","\u{1F695}",5],["嘉欣","\u{1F4BC}",1],["波叔","\u26BD",6],["阿May","\u{1F4F8}",8],["阿晴","\u{1F497}",10],["陳生","\u{1F3A9}",13]],yr=[["\u{1F431}","茶水阿姐",6e3,"全店+12%"],["\u{1F63A}","包師傅大舊",18e3,"包餅+30%"],["\u{1F63B}","經理花姐",3e4,"離線收益+40%"],["\u{1F640}","麵檔強哥",45e3,"麵檔+30%"],["\u{1F63C}","燒味明哥",9e4,"燒味+30%"],["\u{1F451}","喵總",3e5,"全店+25%"]],xs=[["第一啖奶茶","服務1位",1,"served",30],["小試牛刀","賺$1,000",1e3,"earn",150],["三檔齊開","開3檔",3,"unlocked",300],["品種研發家","進化4步",4,"evo",800],["擴充業務","擴建2次",2,"exp",1200],["生意興隆","賺$50,000",5e4,"earn",4e3],["全餐牌制霸","開14檔",14,"unlocked",3e4],["傳說級手勢","進化9步",9,"evo",3e4]],Vo=[["\u{1F381}","新手開業禮包","HK$23 測試","現金$500+加速券x3"],["\u{1F6AB}","去廣告+離線加倍","HK$38 測試","離線x2"],["\u{1F451}","管家訂閱","HK$28/月 測試","管家Lv3-5 30日"],["\u26A1","加速券x5","HK$15 測試","20分鐘收入x2"],["\u{1F39F}\uFE0F","季節通行證","HK$38 測試","進階獎勵軌道"]],Go=[["\u{1F980}","避風塘炒蟹飯"],["\u{1F344}","黑松露滑蛋多士"],["\u{1F36B}","阿華田脆脆西多"],["\u{1F35C}","鮑汁撈麵"],["\u{1F969}","和牛沙嗲麵"],["\u{1F99E}","龍蝦湯通粉"],["\u{1F373}","海膽炒蛋多士"],["\u{1F36E}","燕窩燉蛋白"],["\u{1F9CB}","金箔絲襪奶茶"]],v={rep:55,reno:[0,0,0,0,0,0],regulars:br.map(()=>0),special:0,specialClaimed:!1,eventIdx:0,eventDone:0,ach:{},collection:new Set,checkinDay:0,shopOwned:{},passPts:0,passClaimed:{},vipSpend:0,tokens:1,boostUntil:0,stars:0,city:0,runEarn:0,managers:{},autoLv:0,autoXp:0,autoSubUntil:0,delivery:null,deliveryDone:0,rushUntil:0,rd:{},tree:0,socks:0,wagePaid:0,challenge:null,eventReadyAt:0,reserveOn:!0};mkTeaTables();re.forEach((n,e)=>{n.idx=e,n.unlocked=e===0,n.openedAt=e===0?0:null,n.chefHired=!1,n.evoStep=0,n.cycleSec=n.cycle,n.cycle=1,n.chef&&(n.chef.group.visible=n.unlocked&&n.chefHired),n.chefLvl=1,n.mastery=0,n.chefStage=0,n.trait=e%4,n.morale=70,n.price=yn[e][0][1],n.name=yn[e][0][0],v.collection.add(e+":0"),n.label&&hi(n)});var jy=[[0,260,650,750,900,1350,1560,1800,5020],[0,540,890,1100,1410,3060,3520],[0,520,1280,1480,1710,2890,3800],[0,630,1090,2050,2590,2980],[0,1290,1780,2220,3860,7810,8990],[0,1950,2500,4720,5850,10660],[0,1740,2960,3410,4050,9380,10790],[0,4780,6220,12060,13870],[0,2e3,2380,6060,6970],[0,1660,2410,3100,3570],[0,1430,1910,3430,4250],[0,2550,4930,6640,10520,14150],[0,2330,4090,9120,14150,16280],[0,4780,7930,9500,13100]],Qy=[31700,34300,28900,21900,92200,94800,105700,84400,43400,26400,29800,94800,94800,84400],ac=n=>{let e=yn[n.idx];if(n.evoStep<e.length-1)return jy[n.idx][n.evoStep+1];let t=[0,1,1.6,2.6,4.2][Math.min(4,n.cycle)]||4.2*Math.pow(1.6,n.cycle-4);return Math.round(Qy[n.idx]*t/100)*100},kl=n=>Math.round(180*Math.pow(1.65,n.chefLvl-1)*(1+n.idx*.25)/10)*10,Ql=n=>[{lvl:3,m:25},{lvl:6,m:100},{lvl:10,m:250}][n.chefStage]||null;function eh(n){let e=1;Date.now()<v.boostUntil&&(e*=2),Date.now()<v.rushUntil&&(e*=1.25),e*=1+v.reno[1]*.03+v.reno[5]*.01+Object.keys(v.rd).length*.012+v.stars*.005,v.managers[0]&&(e*=1.12),v.managers[5]&&(e*=1.25);let t=n&&n.station;return t&&(t.idx===v.special&&(e*=1.15),v.managers[1]&&(t.idx===2||t.idx===3)&&(e*=1.3),v.managers[3]&&(t.idx===4||t.idx===5)&&(e*=1.3),v.managers[4]&&(t.idx===6||t.idx===7)&&(e*=1.3)),Math.min(e,4)}window.__parity={P:v,incomeMult:eh,onCook(n){n.mastery%10===0&&(v.passPts+=1)},onPay(n,e,t){v.runEarn+=e;let i=n.waitT||0,s=t?t.quality:n.quality||0;v.rep=xe(v.rep+(i<25?.06:i<45?0:-.3)+s*.004,0,100);mkFriendVisit(n,s);mkPaidExtras(n)}};Ga=function(n){if(n.chefHired===!1)return 1/.45;let e=1-Math.min(.34,(n.chefLvl-1)*.03+n.chefStage*.02+tn*.04);return n.trait===0&&(e*=.94),e*=n.morale>=80?.96:n.morale<=35?1.06:1,e*=1-v.reno[4]*.03,Math.max(.38,e)};on=function(n){let e=xe((n.cycleSec||n.cycle||10)*.32,1.9,6.4)/.85;return n.chefHired===!1?e/.45:e*Ga(n)};Pi=function(n,e){if(!n||re[n.idx]!==n||!n.unlocked&&!mkAmount(n.openCost))return mkCashError();if(!n.unlocked)return q<n.openCost?(e||(X(`未夠錢開檔\uFF1A${n.name} 要 $${n.openCost.toLocaleString()}\uFF0C仲差 $${n.openCost-Math.round(q)}`),ui(n)),!1):(tt(q-n.openCost),n.unlocked=!0,n.openedAt=nn,Nn(.8),n.chef&&(n.chef.group.visible=!!n.chefHired),ln++,Dn(4),v.collection.add(n.idx+":0"),X(n.chefHired?`\u{1F389} 開咗新檔口\uFF1A${n.icon} ${n.name}\uFF01`:`\u{1F389} 開咗新檔口\uFF1A${n.icon} ${n.name}\uFF01未請廚師\uFF0C老闆頂住\uFF08約60%速度\uFF09\u2014 撳檔口請 ${Ln[n.idx][1][0]} $${Tt(n).toLocaleString()}`),gt("upgrade"),hi(n),St(),!0);let t=ac(n);if(q<t)return e||(X(`未夠錢進化\uFF1A${n.name} 要 $${t.toLocaleString()}\uFF0C仲差 $${t-Math.round(q)}`),ui(n)),!1;tt(q-t);let i=yn[n.idx];return n.evoStep<i.length-1?n.evoStep++:n.cycle++,n.level=n.evoStep+1+(n.cycle-1),n.price=n.cycle>1?Math.round(i[i.length-1][1]*1.9*Math.pow(1.15,n.cycle-2)):i[n.evoStep][1],n.name=i[n.evoStep][0]+(n.cycle>1?" Lv."+n.cycle:""),v.collection.add(n.idx+":"+n.evoStep),ln++,Dn(2),v.passPts+=5,Nn(.25),e&&v.autoXp++,gt("upgrade"),X(`\u{1F389} 品種進化\uFF01${n.icon} ${n.name}\uFF0C每份 $${n.price}`),Un(`\u2B06\uFE0F ${n.name} $${n.price}`,n.x,3.3,-6.2,"#7b241c"),hi(n),St(),!0};Gn=function(n){return n.unlocked?ac(n):n.openCost};$a=function(n){let e=yn[n.idx];return n.evoStep<e.length-1?e[n.evoStep+1][1]:Math.round(e[e.length-1][1]*1.9*Math.pow(1.15,Math.max(0,n.cycle-1)))};k0=function(n){return n.name};function Tt(n){return Math.max(120,Math.round(n.openCost*.6/10)*10)}function oc(n){let t=n.chefHired!==!1?2+(n.chefStage||0)*4+Math.min(6,Math.max(0,(n.chefLvl||1)-1))+Math.min(4,Math.floor((n.mastery||0)/50))+(n.trait===2?4:0)+((n.morale??70)>=80?2:(n.morale??70)<=35?-2:0):0,i=Ai();return{chef:t,decor:i,total:xe(t+i,0,25)}}function At(n){return n?oc(n).total:0}function Da(n){let e=typeof n=="number"?n:At(n);return e>=20?5:e>=15?4:e>=10?3:e>=5?2:e>=1?1:0}function eM(n){if(!window.__parity)return 1;let e=br.findIndex(t=>t[2]===n.idx);return e>=0?Math.min(5,1+Math.floor(v.regulars[e]/5)):1}function ji(n,e,t){e=e??At(n);let i=t===void 0?n.chefHired!==!1:t;return xe(.05+e*.01+(i&&n.trait===1?.1:0)+(eM(n)-1)*.02,0,.6)}function Sr(n,e,t){e=e??At(n);let i=t===void 0?n.chefHired!==!1:t;return(.1+e*.005)*(i&&n.trait===1?1.2:1)}function Qs(n,e={}){let t=n.station||n,i=e.quality??n.quality??At(t),s=(1+He*.05+Ra())*eh({station:t}),r=t.price*s,a=Math.round(r*i/100),o=Yl()?Math.round(r*M0()):0,c=Math.round(r)+a+o,h=(e.roll??Math.random())<ji(t,i)?Math.max(1,Math.round(c*Sr(t,i))):0;return{base:t.price,quality:i,stars:Da(i),otherMult:+s.toFixed(4),subtotal:Math.round(r),qualityAmt:a,patrolAmt:o,tipAmt:h,tipChance:+ji(t,i).toFixed(3),tipRate:+Sr(t,i).toFixed(3),total:c+h}}function Tl(n){let e=At(n);return`品質 +${e}%\uFF08售價+${e}%\u3001小費機會${Math.round(ji(n,e)*100)}%\uFF09${Da(e)?" "+"\u2B50".repeat(Da(e)):""}`}function Zs(n,e){return offer3(n,e)}function j0(n){return Math.max(5,15-2*(n.tapCount||0))}
let mkLastBell=-1,mkPulseLabel,mkPulseStop;
function mkPulse(s,done,saved,presses,perfect=false,beat=null){
 if(!s.unlocked)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced)s.tapPulse=beat?.burst?1.34:1;
 const e=S0();
 if(e){
  const note=[523,587,659,784,880,988,1047,1175][Math.min(7,presses-1)];
  (done?[1047,1568]:beat?.burst?[784,1047,1318]:[note]).forEach((hz,k)=>{
   const a=e.createOscillator(),g=e.createGain(),t=e.currentTime+k*.065;
   a.frequency.value=hz;a.type=done?'sine':'triangle';
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.095,t+.009);
   g.gain.exponentialRampToValueAtTime(.0001,t+(done?.27:.11));
   a.connect(g).connect(e.destination);a.start(t);a.stop(t+.3)
  })
 }
 if(!mkPulseLabel){
  mkPulseLabel=document.createElement('div');mkPulseLabel.id='mk-tap-fx';
  mkPulseLabel.setAttribute('aria-hidden','true');document.body.append(mkPulseLabel)
 }
 const p=new D(s.x,2.5,s.z).project(Xt),el=mkPulseLabel;
 el.hidden=false;el.dataset.done=done?'1':'0';el.dataset.burst=beat?.burst?'1':'0';
 el.textContent=perfect?'★ 品質 +15':done?'✓ 出餐':saved<.05?'⚡ < 0.1 秒':'⚡ −'+saved.toFixed(1)+' 秒';
 if(beat&&!done){
 const n=beat.streak;
 el.textContent=(beat.burst?'🔥 爆發 ': '⚡ ')+n+' 連撳'+(saved>=.05?'  −'+saved.toFixed(1)+'s':'');
 if(beat.burst&&!reduced&&navigator.vibrate&&navigator.userActivation?.isActive)try{navigator.vibrate(15)}catch{}
}
el.style.left=xe((p.x+1)*innerWidth/2,78,innerWidth-78)+'px';
 el.style.top=xe((1-p.y)*innerHeight/2,57,innerHeight-50)+'px';
 if(!reduced&&el.animate){
  el.getAnimations?.().forEach(a=>a.cancel());
  el.animate([{transform:'translate(-50%,-50%) scale(.86)'},{transform:'translate(-50%,-85%) scale(1.06)',offset:.23},{transform:'translate(-50%,-125%)',opacity:0}],{duration:600,easing:'ease-out'})
 }
 clearTimeout(mkPulseStop);mkPulseStop=setTimeout(()=>{el.hidden=true},600)
}
function gold64(s,e){
 if(!e||(crew70?.enabled()?e.task.snap.cat==null:!s.chefHired)||e.tapCount||hands65.brewing(e.task)||e.task.snap.brew65||mkTutor.active())return false;
 const p=e.task.snap.progress;
 return hands65.live()?hands65.canGold()&&p>=.87&&p<.99:p>=.65&&p<.9
}
function Q0(n,held67=false){if(!n.unlocked)return!1;let e=K0(n);if(!e&&crew70?.enabled()){
 const j=In.find(a=>a.type==='serve'&&a.station===n&&crew70.waiting(a));
 if(j&&hands65.take(j))e=K0(n)
}if(!e)return!1;let t=e.cookT/e.cookDur,perfect=gold64(n,e),home=hands65.local()&&!mkTutor.active(),i=perfect?100*(1-t):home?6:j0(e),left=mkTimeLeft(e.task.snap);
let beat;
if(home){
 if(!hands65.live()||hands65.brewing()||e.task.snap.brew65)return false;
 if(!perfect){
  beat=hands65.strike(nn,n,e.task.snap,held67,crew70.skill(0)>=1);
  if(!beat)return false;i=beat.power;
 }
}if(perfect&&hands65.live())hands65.gold();if(perfect)e.task.snap.rate=(e.task.snap.rate||0)+15;e.cookT=perfect?e.cookDur:Math.min(e.cookDur,e.cookT+e.cookDur*i/100),e.tapCount=(e.tapCount||0)+1;if(home&&(perfect||e.tapCount===3))mkCost71.mark(crew70,e.task);if(mkWorld)stat61.open(mkWorld.here522()).manual=true;mkTutor.tap(n);let s=e.cookT/e.cookDur;return n.bar.visible=!0,n.barFill.scale.x=Math.max(.001,.84*s),n.barFill.position.x=-.42+n.barFill.scale.x/2,mkPulse(n,s>=1,s===1?left:left-mkTimeLeft(e.task.snap),e.tapCount,perfect,beat),mkFlow.paint(true),{perfect,before:+t.toFixed(4),after:+s.toFixed(4),power:Math.round(i),tapCount:e.tapCount}}function ft(n){let e=Math.abs(n);return(n<0?"-$":"$")+(e>=100?Math.round(e).toLocaleString():e.toFixed(1))}function Ua(n,e){if(!(e>0))return"現金上未回本";let t=n/e;return t<1?`回本約${Math.max(5,Math.round(t*60))}秒`:t<90?`回本約${t<10?t.toFixed(1):Math.round(t)}分鐘`:`回本約${(t/60).toFixed(1)}小時`}function Ii(n,e,t){let i=e===void 0?n.chefHired!==!1:e,s=t??n.chefLvl??1,r=i?2+(n.chefStage||0)*4+Math.min(6,Math.max(0,s-1))+Math.min(4,Math.floor((n.mastery||0)/50))+(n.trait===2?4:0)+((n.morale??70)>=80?2:(n.morale??70)<=35?-2:0):0;return xe(r+Ai(),0,25)}function Or(n,e,t){let i=e===void 0?n.chefHired!==!1:e,s=xe((n.cycleSec||n.cycle||10)*.32,1.9,6.4)/.85;if(!i)return s/.45;let r=t??n.chefLvl??1,a=1-Math.min(.34,(r-1)*.03+(n.chefStage||0)*.02+tn*.04);return n.trait===0&&(a*=.94),a*=(n.morale??70)>=80?.96:(n.morale??70)<=35?1.06:1,window.__parity&&(a*=1-v.reno[4]*.03),s*Math.max(.38,a)}function Li(n){return .8*(n.trait===3?.85:1)/5*60}function tM(n){let e=1+He*.05;return window.__parity&&(e*=1+v.reno[1]*.03+v.reno[5]*.01+Object.keys(v.rd).length*.012+v.stars*.005,v.managers[0]&&(e*=1.12),v.managers[5]&&(e*=1.25),n.idx===v.special&&(e*=1.15),v.managers[1]&&(n.idx===2||n.idx===3)&&(e*=1.3),v.managers[3]&&(n.idx===4||n.idx===5)&&(e*=1.3),v.managers[4]&&(n.idx===6||n.idx===7)&&(e*=1.3)),Math.min(e,4)}function ri(n,e,t,i){let s=e*tM(n);return(Math.round(s)+Math.round(s*t/100))*(1+ji(n,t,i)*Sr(n,t,i))}function Wa(){return 60/xe(5.6-$e.length*.35-He*.35,3.4,5.6)*Yi()*Ri()*(1+(window.__parity?v.reno[3]*.04:0))/rc()}function Xa(n,e=180){let t=si.filter(s=>s.idx===n.idx&&s.t>=nn-e),i=Math.min(e,Math.max(0,nn-(n.openedAt??0)));return i<20?{count:t.length,span:i,revPerMin:null,dishesPerMin:null}:{count:t.length,span:i,revPerMin:t.reduce((s,r)=>s+r.amt,0)/i*60,dishesPerMin:t.length/i*60}}function nM(n){let e=si.filter(i=>i.t>=nn-180);if(nn<90||e.length<10||!(n>0))return 1;let t=e.length/Math.min(180,nn)*60;return xe(t/n,.5,1.3)}var Do={demand:"客流\uFF08名氣/廣告未夠\uFF09",waiter:"樓面等煮",seat:"座位",kitchen:"廚房平行位"};function $i(n={}){let e=re.filter(x=>x.unlocked||x===n.addStation),t=x=>n.hireIdx===x.idx?!0:void 0,i=x=>n.trainIdx===x.idx?(x.chefLvl||1)+1:void 0,s=x=>Or(x,t(x),i(x)),r=x=>ri(x,x.price,Ii(x,t(x),i(x)),t(x)),a=e.reduce((x,_)=>x+s(_),0)/Math.max(1,e.length),o=e.reduce((x,_)=>x+r(_),0)/Math.max(1,e.length),c=n.demandOverride??Wa(),l=$e.length*60/(16/(1+Ft*.08+(window.__parity?v.reno[0]*.05:0))+a),h=cn.length*60/(48+a),f=e.reduce((x,_)=>x+120/s(_),0),d=Math.min(c,l,h,f),p=d===c?"demand":d===l?"waiter":d===h?"seat":"kitchen";return{list:e,avgCook:a,avgE:o,demand:c,waiterCap:l,seatCap:h,kitchenCap:f,rawS:d,S:d*(n.cal||1),binding:p}}function qa(n,e){let t=At(n),i=ri(n,n.price,t),s=on(n),r=120/s,a=i*r,o=n.unlocked&&n.chefHired?Li(n):0,c=Xa(n),l=e&&n.unlocked?e.S/Math.max(1,e.list.length):0,h=n.unlocked&&c.count>=3&&c.revPerMin!==null,f=n.unlocked?h?c.revPerMin:l*i:0;return{q:t,E:i,cook:s,capDishes:r,capRev:a,wage:o,netCap:a-o,trailing:c,modelRate:l,actualRev:f,actualLabel:h?"實際\uFF08近3分鐘\uFF09":"估計實際",netActual:f-o}}function Qi(n={}){let e=$i(n),t=n.cal??nM(e.rawS),i={...e,S:e.rawS*t},s=Math.max(1,i.list.length),r=c=>{let l=Xa(c);return l.count>=5&&l.span>=60?l.dishesPerMin:i.S/s},a=i.binding==="demand",o=[];for(let c of re){let l=At(c),h=ri(c,c.price,l);if(c.unlocked){let f=r(c),d=ri(c,$a(c),l);if(o.push({kind:"evo",idx:c.idx,label:`進化 ${c.icon}${c.name}`,cost:ac(c),delta:f*(d-h),reason:`每份期望收入 ${ft(h)}\u2192${ft(d)}\uFF08含品質/推介/期望小費\uFF09\uFF0C乘而家實際約${f.toFixed(1)}份/分\uFF1B唔靠新增客流都即刻賺到`}),c.chefHired){let p=$i({...n,trainIdx:c.idx,cal:t}),x=Ii(c,!0,(c.chefLvl||1)+1),_=ri(c,c.price,x,!0),m=f*(_-h),u=(p.S-i.S)*p.avgE;o.push({kind:"train",idx:c.idx,label:`培訓廚師 ${c.icon}${c.name}`,cost:kl(c),delta:m+u,speedDelta:u,qualityDelta:m,reason:u<1?`客流未塞爆\uFF0C速度價值已扣到近乎0\uFF1B主要靠品質+${Math.max(0,x-l)}%\uFF08${ft(m)}/分\uFF09`:`品質+${Math.max(0,x-l)}%\uFF08${ft(m)}/分\uFF09兼出餐快\uFF0C樽頸${Do[i.binding]}約放行多${(p.S-i.S).toFixed(1)}份/分`})}else{let p=$i({...n,hireIdx:c.idx,cal:t}),x=Ii(c,!0),_=ri(c,c.price,x,!0),m=f*(_-h),u=(p.S-i.S)*p.avgE,y=Li(c);o.push({kind:"hire",idx:c.idx,label:`請廚師 ${c.icon}${c.name}`,cost:Tt(c),delta:m+u-y,speedDelta:u,qualityDelta:m,wage:y,reason:u<1?`客流未塞爆\uFF08樽頸係${Do[i.binding]}\uFF09\uFF0C快咗都唔會多客\uFF0C速度價值已扣到近乎0\uFF1B只計品質 ${ft(m)}/分\uFF0C扣人工 ${ft(y)}/分\uFF0C仲可以培訓/進化廚師`:`老闆約60%速度塞住${Do[i.binding]}\uFF0C請人約出多${(p.S-i.S).toFixed(1)}份/分\uFF08速度值 ${ft(u)}/分\uFF09\uFF0C品質再加 ${ft(m)}/分\uFF0C扣人工 ${ft(y)}/分`})}}else{let f=$i({...n,addStation:c,cal:t}),d=f.S*f.avgE-i.S*i.avgE;o.push({kind:"open",idx:c.idx,label:`開檔 ${c.icon}${c.name}`,cost:c.openCost,delta:d,reason:`新檔會分走舊檔客人\uFF0C已扣蠶食${d<0?"\uFF1B未請廚師仲拖慢樓面等煮\uFF0C連廚師一齊計先合理":""}`});let p=$i({...n,addStation:c,hireIdx:c.idx,cal:t}),x=Li(c);o.push({kind:"openHire",idx:c.idx,label:`開檔+請廚師 ${c.icon}${c.name}`,cost:c.openCost+Tt(c),delta:p.S*p.avgE-i.S*i.avgE-x,wage:x,reason:`開檔連廚師一齊計\uFF0C已扣分客同人工 ${ft(x)}/分\uFF1B餐牌豐富亦幫名氣`})}}return o.sort((c,l)=>l.delta/l.cost-c.delta/c.cost||l.delta-c.delta),o.forEach((c,l)=>{c.rank=l+1,c.paybackMin=c.delta>0?c.cost/c.delta:null,c.roiPer100=c.delta/c.cost*100}),{options:o,base:i,cal:t,demandCapped:a}}function Ya(n={}){let e=Qi(n),t=e.options.filter(s=>q>=s.cost&&s.delta>0),i=t[0]||e.options[0];return{...e,rec:i,affordable:!!t[0]}}function cc(n){if(!n)return!1;let e=re[n.idx];return n.kind==="evo"||n.kind==="open"?Pi(e):n.kind==="hire"?Zs(e):n.kind==="train"?Js("chefTrain:"+n.idx):n.kind==="openHire"?q<n.cost?(X(`未夠錢開檔+請廚師\uFF1A要 $${n.cost.toLocaleString()}\uFF0C仲差 $${n.cost-Math.round(q)}`),!1):Pi(e,!0)?Zs(e):!1:!1}function Aa(n,e){return n?n.delta>0?`約 <strong class="gain">+${ft(n.delta)}/分</strong> \xB7 ${Ua(n.cost,n.delta)} \xB7 ROI排名 #${n.rank}/${e}\uFF08每$100成本 +${ft(n.roiPer100)}/分\uFF09`:`約 <strong>${ft(n.delta)}/分</strong> \xB7 現金上未回本 \xB7 ROI排名 #${n.rank}/${e}`:""}function Kp(n){return`\u{1F9ED} 而家樽頸\uFF1A${Do[n.binding]}\uFF0C約${n.S.toFixed(1)}份/分\uFF08客流${n.demand.toFixed(1)} \xB7 座位${n.seatCap.toFixed(1)} \xB7 樓面等煮${n.waiterCap.toFixed(1)} \xB7 廚房平行${n.kitchenCap.toFixed(1)}\uFF09\u2014 理論上限唔等於實際收入\uFF0C排名已按樽頸同分客扣減`}function Tf(n,e,t,i){let s=qa(n,i);if(!n.unlocked){let r=Ii(n,!0),o=ri(n,n.price,r,!0)*120/Or(n,!0),c=Li(n);return`\u{1F4B0} 未開檔 \xB7 請廚師後理論上限 ${ft(o)}/分 \xB7 廚師人工 -${ft(c)}/分 \xB7 淨上限 ${ft(o-c)}/分\uFF08未扣樓面\uFF09<br>\u{1F513} 開檔${Aa(e.get("open:"+n.idx),t)}<br>\u{1F513}\u{1F468}\u200D\u{1F373} 連廚師開${Aa(e.get("openHire:"+n.idx),t)}`}return`\u{1F4B0} ${s.actualLabel} <strong>${ft(s.actualRev)}/分</strong> \xB7 理論上限 ${ft(s.capRev)}/分 \xB7 廚師人工 ${s.wage?"-"+ft(s.wage):"$0\uFF08老闆頂\uFF09"}/分 \xB7 淨約 <strong>${ft(s.netActual)}/分</strong>\uFF08未扣樓面\uFF09<br>\u2B06\uFE0F 進化${Aa(e.get("evo:"+n.idx),t)}`}window.__cp17={chefHireCost:Tt,qualityParts:oc,qualityPoints:At,qualityStars:Da,tipChance:ji,tipRate:Sr,roiRanking:Qi,roiRecommendation:Ya,stationEcon:qa,systemModel:$i,demandPerMin:Wa,trailingStation:Xa,expectedDish:ri,cookSecondsFor:Or,qualityPointsFor:Ii,chefWagePerMin:Li,popularityTier:Mr,gainPopularity:Nn,setPopularity:Zo,paymentCalc:Qs,hireChef:Zs,tapStation:Q0,cookingDish:K0,tapPower:j0,qualityText:Tl,popularityFlow:Ri,waiterSpeedCalc:Pr,managerHire(n){let e=re.filter(t=>t.unlocked&&!t.chefHired&&q-Tt(t)>=n).sort((t,i)=>Tt(t)-Tt(i));return e.length?Zs(e[0],!0):!1}};Object.assign(window.__parity,{qualityPoints:At,qualityStars:Da,paymentCalc:Qs,tipChance:ji});var wl=de("upTabs");if(wl&&!wl.querySelector('[data-uptab="chefs"]')){let n=document.createElement("button");n.dataset.uptab="chefs",n.textContent="\u{1F468}\u200D\u{1F373} 廚師",wl.appendChild(n);let e=document.createElement("button");e.dataset.uptab="more",e.textContent="\u{1F4D6} 更多",wl.appendChild(e),[n,e].forEach(t=>t.onclick=()=>{Nr[vt]=de("upList").scrollTop,vt=t.dataset.uptab,As(!1)})}function nt(n,e,t,i,s,r,a){return`<div class="upRow${r?"":" afford"}${a?" flash":""}"${String(s).startsWith("evo:")?` data-uprow="${String(s).slice(4)}"`:""}><div class="upIcon">${n}</div><div class="upInfo"><b>${e}</b><small>${t}</small></div><button class="upBtn" data-paction="${s}" ${r?"disabled":""}>${i}</button></div>`}function Na(n){let e="";if(n==="stations"){let t=Qi(),i=new Map(t.options.map(s=>[s.kind+":"+s.idx,s]));e+='<div class="upSection">\u{1F35C} 14 檔全餐牌 \xB7 先睇錢\uFF1A實際收入\u3001人工\u3001淨額\u3001回本排名</div>',e+=`<div class="upSection">${Kp(t.base)}</div>`,[...re].sort((s,r)=>s.openCost-r.openCost).forEach(s=>{let r=yn[s.idx];if(e+=nt(s.icon,`${s.name} ${s.unlocked?"":"\u{1F512}未開檔"}`,`${Tf(s,i,t.options.length,t.base)}<br>${s.zone.name} \xB7 進化 ${s.evoStep+1}/${r.length} 步 \xB7 每份 $${s.price} \u2192 $${$a(s)} \xB7 出餐約 ${on(s).toFixed(1)}秒${s.unlocked&&!s.chefHired?"\uFF08\u{1F451}老闆頂住約60%速度\uFF09":""} \xB7 ${s.unlocked?Tl(s):"開檔後請廚師先有品質加成"} \xB7 廚師 ${s.chefHired?Ln[s.idx][1][s.chefStage]+" Lv"+s.chefLvl:"未請"}`,s.unlocked?`\u2B06\uFE0F 進化 $${ac(s).toLocaleString()}`:`\u{1F513} 開檔 $${s.openCost.toLocaleString()}`,"evo:"+s.idx,q<Gn(s),s===_r),s.unlocked&&!s.chefHired){let a=i.get("hire:"+s.idx);e+=nt("\u{1F468}\u200D\u{1F373}",`請廚師\uFF1A${Ln[s.idx][1][0]} \xB7 ${s.name}`,`\u{1F468}\u200D\u{1F373} 聘請${Aa(a,t.options.length)}<br>${a?a.reason:""}<br>而家\u{1F451}老闆頂住約60%速度\uFF1B請咗回復正常速度\uFF0C可以培訓/進化\uFF0C人工 ${ft(Li(s))}/分${s.trait===3?"\uFF08節儉-15%\uFF09":""}`,`\u{1F468}\u200D\u{1F373} 聘請 $${Tt(s).toLocaleString()}`,"chefHire:"+s.idx,q<Tt(s))}})}if(n==="chefs"){let t=Qi(),i=new Map(t.options.map(s=>[s.kind+":"+s.idx,s]));e+='<div class="upSection">\u{1F468}\u200D\u{1F373} 廚師要聘請先上工\uFF08開檔唔送廚師\uFF09\xB7 先睇錢\uFF1A收入\u3001人工\u3001淨額\u3001回本排名</div>',e+=`<div class="upSection">${Kp(t.base)}</div>`,[...re].sort((s,r)=>s.openCost-r.openCost).forEach(s=>{let r=Ln[s.idx],a=Ql(s),o=Ky[s.trait],c=a&&s.chefHired&&s.chefLvl>=a.lvl&&s.mastery>=a.m;if(!s.unlocked){e+=nt("\u{1F512}",`${r[1][0]} \xB7 ${s.name}`,`未開檔 \u2014 開檔 $${s.openCost.toLocaleString()} 之後\uFF0C再請廚師 $${Tt(s).toLocaleString()}\uFF08開檔唔送廚師\uFF09`,"\u{1F512} 未開檔","chefHire:"+s.idx,!0);return}if(!s.chefHired){let h=i.get("hire:"+s.idx);e+=nt("\u{1F451}",`未請廚師 \xB7 ${s.name}\uFF08老闆頂住\uFF09`,`${Tf(s,i,t.options.length,t.base)}<br>\u{1F468}\u200D\u{1F373} 聘請${Aa(h,t.options.length)}<br>${h?h.reason:""}<br>出餐只有約60%速度\uFF08約 ${on(s).toFixed(1)}秒\uFF09\xB7 ${Tl(s)}\uFF08只有佈置加成\uFF09\xB7 請 ${r[1][0]} 後回復正常速度\uFF0C先可以培訓/進化\uFF1B人工 ${ft(Li(s))}/分${s.trait===3?"\uFF08節儉-15%\uFF09":""} \xB7 ${o[0]}${o[1]}\uFF08${o[2]}\uFF09`,`\u{1F468}\u200D\u{1F373} 聘請 $${Tt(s).toLocaleString()}`,"chefHire:"+s.idx,q<Tt(s));return}let l=i.get("train:"+s.idx);e+=nt("\u{1F468}\u200D\u{1F373}",`${r[1][s.chefStage]} \xB7 ${s.name}`,`${Tf(s,i,t.options.length,t.base)}<br>\u{1F393} 培訓${Aa(l,t.options.length)}<br>${l?l.reason:""}<br>專長 ${r[0]} \xB7 招牌 ${r[2]} \xB7 培訓 Lv${s.chefLvl} \xB7 熟練度 ${s.mastery} \xB7 出餐約 ${on(s).toFixed(1)}秒 \xB7 ${Tl(s)}<br>${o[0]}${o[1]}\uFF08${o[2]}\uFF09\xB7 士氣 ${Math.round(s.morale)} ${s.morale>=80?"\u{1F60A} 品質+2\u3001出餐快4%":s.morale<=35?"\u{1F61F} 品質-2\u3001出餐慢6%":"\u{1F610}"}${a?` \xB7 進化要培訓Lv${a.lvl}+熟練${a.m}`:" \xB7 已傳奇"}`,`\u{1F393} 培訓 $${kl(s).toLocaleString()}`,"chefTrain:"+s.idx,q<kl(s)),a&&(e+=nt("\u2B50",`廚師進化 \u2192 ${r[1][s.chefStage+1]}`,"品質+4\uFF08售價+4%\u3001小費機會+4%\uFF09\xB7 出餐快2%",c?"\u2B50 進化":"未達標","chefEvo:"+s.idx,!c))})}if(n==="manage"){let t=Ho();e+=`<div class="upSection">名氣 ${Math.floor(dt)}/100 · ${Mr()[1]} · 客流 ${mkHostPct(Ri())}</div><p class="mk-explain-front">識你間舖嘅人愈多，客人嚟得愈密。開檔、招呼客人同賣廣告可以提升名氣，滿分增加 80% 客流。撳門口「接待」睇實際人數。</p>`,e+=`<div class="upSection">口碑 ${Math.round(v.rep)}/100 · 客流 ${mkHostPct(1/rc())}</div>`,e+=nt("💬","客人點評你間舖",`快上餐、保持清潔有幫助。口碑會慢慢靠近 ${t} 分，裝修牆身、加綠植可以提高目標。口碑仲會影響餐價。`,"睇口碑","repInfo",!1),e+=`<div class="upSection">\u{1F3A8} 裝修 6 軌\xB7 已付人工 $${Math.round(v.wagePaid)}</div>`,J0.forEach((s,r)=>{let a=v.reno[r],o=a<3?s[3][a]:0;e+=nt(s[0],`${s[1]} Lv${a} ${s[2][a]}`,a<3?`下一級 ${s[2][a+1]} \xB7 ${r===0&&isDispatch62()?"打包基本速度 +5%":s[4]}`:"已最高級",a<3?`\u2B06\uFE0F $${o.toLocaleString()}`:"\u2705 最高","reno:"+r,a>=3||q<o)}),e+=`<div class="upSection">\u{1F9D1}\u200D\u{1F4BC} 經理團隊 + 自動管家 Lv${v.autoLv}\uFF08XP ${v.autoXp}\uFF0C最高 Lv5\uFF09</div>`,yr.forEach((s,r)=>e+=nt(s[0],s[1],s[3],v.managers[r]?"\u2705 已聘":`聘請 $${s[2].toLocaleString()}`,"mgr:"+r,!!v.managers[r]||q<s[2])),e+=mkAutoRows(),e+=nt("\u2B50",`分店\u30FB星星 ${v.stars} \xB7 城市 ${["旺角","銅鑼灣","尖沙咀","沙田","元朗","荃灣","將軍澳"][v.city]}`,`本輪賺 $${Math.round(v.runEarn).toLocaleString()} \xB7 $2,500 起可開分店攞星\uFF08永久+0.5%/星\uFF09\xB7 佈置/裝修/主題保留\uFF0C檔口同現金重置`,"\u2B50 開分店","branch",v.runEarn<2500)}if(n==="daily"){let t=re[v.special];e+='<div class="upSection">\u{1F31F} 今日推介\u30FB街坊小事\u30FB外賣\u30FB挑戰\u30FB節日\u30FB研發</div>',e+=nt("\u{1F31F}",`今日推介\uFF1A${t.icon} ${t.name}`,"今日呢檔餐價 +5%\uFF08自動生效\uFF0C唔使領先有\uFF09\uFF0C領獎額外 $150",v.specialClaimed?"\u2705 已領":"\u{1F381} 領推介獎 $150","special",v.specialClaimed);let i=Math.max(0,Math.ceil((v.eventReadyAt-Date.now())/1e3));e+=nt("\u{1F3D8}\uFE0F","街坊小事","食評家/排長龍/食材漲價/停電\uFF0C二選一影響口碑同現金\uFF0845秒冷卻\uFF09",i?`\u23F3 冷卻 ${i}秒`:"\u{1F3B2} 處理小事","event",i>0),e+=nt("\u{1F6F5}",v.delivery?`銷量獎\uFF1A${re[v.delivery.idx].name} ${v.delivery.got}/${v.delivery.need}`:"每日銷量獎",v.delivery?'埋單計份數 · 完成 +$'+v.delivery.reward:'賣出指定餐品 3 份，埋單時派獎金',v.delivery?"進行中":"\u{1F6F5} 接單","delivery",!!v.delivery),e+=nt("\u{1F3C6}",v.challenge?`挑戰訂單\uFF1A${re[v.challenge.idx].name} ${v.challenge.got}/${v.challenge.need}`:"挑戰訂單\uFF08手動\uFF09",v.challenge?'埋單計份數 · 完成 +$'+v.challenge.reward:'賣出指定餐品 5 份，埋單時派獎金',v.challenge?'進行中':'🏆 接挑戰',"challenge",!!v.challenge),e+=nt("\u{1F384}",`聖誕活動 \xB7 樹 Lv${v.tree} \xB7 聖誕襪 ${v.socks}`,"服務客人儲襪\uFF0C佈置聖誕樹解鎖主題",v.tree>=5?"\u2705 滿級":"\u{1F384} 佈置 $200","tree",v.tree>=5||q<200),e+=nt("\u{1F9E6}",`聖誕襪 x${v.socks}`,"服務客人儲襪\uFF0C50隻換 $100 現金",v.socks>=50?"\u{1F9E6} 換 $100":"未夠50隻","socks",v.socks<50),Go.forEach((s,r)=>e+=nt(s[0],`研發\uFF1A${s[1]}`,"招牌菜永久收入+約1.2%",v.rd[r]?"\u2705 已研發":"\u{1F52C} 研發 $2,500","rd:"+r,!!v.rd[r]||q<2500)),e+=`<div class="upSection">\u{1F4C5} 七日簽到\uFF08已簽 ${v.checkinDay} 日\uFF09</div>`,e+=mkDailyRow()}if(n==="shop"&&(e+=mkWorld.shopRows518()),n==="more"){e+=mkFriends(),e+='<div class="upSection">\u{1F3C6} 成就</div>';let t={served:kt,earn:v.runEarn,unlocked:re.filter(i=>i.unlocked).length,evo:Math.max(...re.map(i=>i.evoStep+1)),exp:He};xs.forEach((i,s)=>e+=nt("\u{1F3C6}",i[0],`${i[1]} \xB7 進度 ${Math.min(t[i[3]],i[2])}/${i[2]} \xB7 獎 $${i[4]}`,v.ach[s]?"\u2705 已領":"\u{1F381} 領獎","ach:"+s,v.ach[s]||t[i[3]]<i[2])),e+=`<div class="upSection">\u{1F4D6} 食物圖鑑 ${v.collection.size}/86</div>`,re.forEach(i=>{let s=yn[i.idx].filter((r,a)=>v.collection.has(i.idx+":"+a)).length;e+=nt(i.icon,i.name,`已收集品種 ${s}/${yn[i.idx].length}\uFF1A`+yn[i.idx].map((r,a)=>v.collection.has(i.idx+":"+a)?r[0]:"\uFF1F\uFF1F\uFF1F").join(" \u2192 "),s>=yn[i.idx].length?"\u2705 齊":"未齊","dex:"+i.idx,s<yn[i.idx].length)})}return e}function Js(n){let[e,t]=String(n).split(":"),i=+t,s=Number.isInteger(i)&&i>=0;if(e==="evo")return s&&re[i]?Pi(re[i]):!1;if(e==="chefHire"){let r=re[i];if(!r)return;if(!r.unlocked){X(`未開檔\uFF1A先開 ${r.name} 檔\uFF08$${r.openCost.toLocaleString()}\uFF09\uFF0C開檔唔送廚師\uFF0C之後再請`);return}Zs(r)}else if(e==="chefTrain"){let r=re[i];if(!r||!r.unlocked){X("未開檔\uFF0C廚師未上工");return}if(!r.chefHired){X(`未請廚師\uFF1A請咗 ${Ln[i][1][0]}\uFF08$${Tt(r).toLocaleString()}\uFF09先可以培訓`);return}let a=kl(r);if(!en(a,"培訓廚師"))return;r.chefLvl++,r.morale=xe(r.morale+8,0,100),Dn(2),X(`\u{1F393} ${Ln[i][1][r.chefStage]} 培訓 Lv${r.chefLvl}\uFF1A出餐約 ${on(r).toFixed(1)}秒`),gt("upgrade")}else if(e==="chefEvo"){let r=re[i];if(!r)return;if(!r.chefHired){X("未請廚師\uFF0C唔可以進化");return}let a=Ql(r);if(!a||r.chefLvl<a.lvl||r.mastery<a.m){X("未達標\uFF1A要培訓等級+熟練度");return}r.chefStage++,X(`\u2B50 廚師進化\uFF1A${Ln[i][1][r.chefStage]}\uFF01品質+4\uFF08售價+4%\uFF09\uFF0C招牌 ${Ln[i][2]}`),gt("claim"),hi(r)}else if(e==="reno"){let r=J0[i];if(!r)return;let a=v.reno[i];if(a>=3||!en(r[3][a],"裝修"))return;v.reno[i]++,i===0&&(Ji=Math.min(3,v.reno[0]),Pa(),$e.forEach(o=>o.speed=Pr())),i===2&&(Ki=Math.min(3,v.reno[2]),Pa()),X(`\u{1F3A8} 裝修 ${r[1]} Lv${v.reno[i]} ${r[2][v.reno[i]]}`)}else if(e==="mgr"){if(!yr[i]||v.managers[i]||!en(yr[i][2],"聘請經理"))return;v.managers[i]=!0,X(`\u{1F9D1}\u200D\u{1F4BC} ${yr[i][1]} 上任`)}else if(e==="autoUp"){if(v.autoLv>=5){X("自動管家已最高級");return}let r=[800,2e3,5e3,12e3,3e4][v.autoLv];if(!en(r,"自動管家"))return;v.autoLv++,an=Math.min(2,v.autoLv),Vt=!0,mkBuyDelay=mkPace().buy,_f=0,X("管家 Lv."+v.autoLv+" · 每 "+mkPace().buy+" 秒檢查投資")}else if(e==="autoToggle")Vt=!Vt,X(Vt?"\u{1F916} 自動管家\uFF1A開":"\u23F8\uFE0F 自動管家\uFF1A閂");else if(e==="branch"){if(v.runEarn<2500)return;let r=Math.max(1,Math.floor(Math.sqrt(v.runEarn/2500)));v.stars+=r,v.city=Math.min(6,v.city+1),v.runEarn=0,re.forEach((a,o)=>{a.unlocked=o===0,a.chefHired=!1,a.evoStep=0,a.cycle=1,a.level=1,a.chefLvl=1,a.chefStage=0,a.mastery=0,a.price=yn[o][0][1],a.name=yn[o][0][0],a.chef&&(a.chef.group.visible=a.unlocked&&a.chefHired),hi(a)}),v.delivery=null,v.challenge=null,dt*=.4,Ir(),si.length=0,re.forEach(a=>a.openedAt=a.unlocked?nn:null);for(let a of Object.keys(zt))zt[a].endsAt=0,zt[a].cdUntil=0;He=0,tt(500),Vt=!1,Qt=1,Es(),X(`\u2B50 開分店去${["旺角","銅鑼灣","尖沙咀","沙田","元朗","荃灣","將軍澳"][v.city]}\uFF01星星 +${r}\uFF0C永久收入 +${(v.stars*.5).toFixed(1)}% \xB7 新店冇廚師\uFF0C老闆頂住\uFF0C要親手重新請\uFF08管家已暫停\uFF0C請完可再開\uFF09`),gt("claim")}else if(e==="special"){if(v.specialClaimed)return;v.specialClaimed=!0,mkWorld.hqReward521(150),v.passPts+=10,X("\u{1F31F} 今日推介獎勵 $150")}else if(e==="event"){let r=Math.ceil((v.eventReadyAt-Date.now())/1e3);if(r>0){X(`\u{1F3D8}\uFE0F 街坊小事冷卻中\uFF0C仲有 ${r} 秒`);return}v.eventReadyAt=Date.now()+45e3,v.eventDone++,Math.random()<.6?(v.rep=xe(v.rep+4,0,100),mkWorld.hqReward521(200),Nn(.4),X("\u{1F3D8}\uFE0F 街坊小事處理得好\uFF1A口碑+4\uFF0C現金+$200")):(v.rep=xe(v.rep-2,0,100),X("\u{1F3D8}\uFE0F 街坊小事\uFF1A口碑-2\uFF0C下次小心啲")),gt("claim")}else if(e==="delivery"){if(v.delivery)return;let r=re.filter(o=>o.unlocked),a=r[Math.floor(Math.random()*r.length)];v.delivery={idx:a.idx,need:3,got:0,reward:300+a.price*4},X(`\u{1F6F5} 銷量獎\uFF1A賣 3 份 ${a.name}`)}else if(e==="challenge"){if(v.challenge)return;let r=re.filter(o=>o.unlocked),a=r[Math.floor(Math.random()*r.length)];v.challenge={idx:a.idx,need:5,got:0,reward:500+a.price*6},X(`\u{1F3C6} 挑戰訂單\uFF1A賣 5 份 ${a.name}`)}else if(e==="tree"){if(v.tree>=5||!en(200,"佈置聖誕樹"))return;v.tree++,v.socks+=10,v.tree>=5?(Vn.add(3),X("\u{1F384} 聖誕樹滿級\uFF0C解鎖聖誕小鎮主題\uFF01")):X(`\u{1F384} 聖誕樹 Lv${v.tree}`)}else if(e==="rd"){if(!Go[i]||v.rd[i]||!en(2500,"研發"))return;v.rd[i]=!0,X(`\u{1F52C} 研發完成\uFF1A${Go[i][1]}`)}else if(e==="checkin7"){mkWorld.claimDaily()}else if(e==="shop"){return false}else if(["boost","exchange518","pass","morePass518","viewPass518","viewBoost518"].includes(e))return mkWorld.shopBuy518(e,t);else if(e==="socks"){if(v.socks<50)return;v.socks-=50,mkWorld.hqReward521(100),X("\u{1F9E6} 50隻聖誕襪換咗 $100"),gt("claim")}else if(e==="rBay"){if(s&&re[i])return ui(re[i],"stations")}else if(e==="regular"){if(!mkFriendTreat(i))return}else if(e==="ach"){if(!xs[i]||v.ach[i]||{served:kt,earn:v.runEarn,unlocked:re.filter(a=>a.unlocked).length,evo:Math.max(...re.map(a=>a.evoStep+1)),exp:He}[xs[i][3]]<xs[i][2])return;v.ach[i]=!0,mkWorld.hqReward521(xs[i][4]),X(`\u{1F3C6} 成就 ${xs[i][0]} +$${xs[i][4]}`),gt("claim")}else e==="dex"?re[i]&&X(`\u{1F4D6} ${re[i].name} 圖鑑齊晒`):e==="repInfo"?X(`\u{1F4AC} 口碑 ${Math.round(v.rep)}/100\uFF0C目標 ${Ho()}\uFF1A巡店\u3001請熟客\u3001落廣告都可以加快回復`):e==="reserveToggle"&&(v.reserveOn=v.reserveOn===!1,X(v.reserveOn?`\u{1F6DF} 經理現金儲備開\uFF1A唔會使到低過 $${Ts().toLocaleString()}`:"\u{1F6DF} 經理現金儲備閂\uFF1A經理可以使晒啲錢"));St()}var iM=As;As=function(n){
if(vt==="chefs"&&desk3){
for(const t of de("upTabs").children)t.classList.toggle("on",t.dataset.uptab==="chefs");
desk3.refresh();return
}
desk3?.leave();
if(vt==="more"){de("upMoney").textContent="$"+Math.round(q).toLocaleString(),document.querySelectorAll("[data-uptab]").forEach(t=>t.classList.toggle("on",t.dataset.uptab===vt)),de("upTitle").textContent=vt==="chefs"?"\u{1F468}\u200D\u{1F373} 廚師":"\u{1F4D6} 熟客\u30FB成就\u30FB圖鑑",de("upSub").textContent=vt==="chefs"?"出餐速度\u3001培訓\u3001熟練度\u3001進化稱號":"同 2D 版同步嘅長線系統",de("upSub").textContent="喵記茶餐廳",de("upRecommend").style.display="none";let e=de("upList");W0(Na(vt),n?e.scrollTop:0);return}iM(n,Na(vt))};setInterval(()=>{if(document.hidden||Zi||mkWorld?.sleeping)return;re.forEach(e=>{e.unlocked&&e.chefHired&&(e.morale=xe(e.morale+(Math.random()<.5?.4:-.3),20,100))}),Math.random()<.02&&Date.now()>v.rushUntil&&(v.rushUntil=Date.now()+6e4,X("🔥 繁忙時段！60 秒餐費 ×2，同加速券唔疊加")),v.socks+=kt>0?1:0},5e3);var sM=Fr;sc=function(){let n={v:2,money:Math.round(q),served:kt,earnedTotal:Kn,upgradesDone:ln,popularity:+dt.toFixed(2),stations:re.map(e=>({unlocked:e.unlocked,chefHired:!!e.chefHired,evoStep:e.evoStep,cycle:e.cycle,chefLvl:e.chefLvl,mastery:e.mastery,chefStage:e.chefStage,morale:e.morale})),waiters:$e.length,waiterTrain:Ft,chefTrain:tn,expansionLv:He,managerLv:an,managerOn:Vt,checkinClaimed:Ci,goalClaimed:bn,milestoneIdx:Di,outfitIdx:Va,ownedOutfits:[...Hn],ownedThemes:[...Vn],themeIdx:Cs,decor:Ko(),ads:Object.fromEntries(ci.map(e=>[e.id,[Math.max(0,Math.ceil((zt[e.id].endsAt-Date.now())/1e3)),Math.max(0,Math.ceil((zt[e.id].cdUntil-Date.now())/1e3))]])),P:{...v,collection:[...v.collection]}};return"MKSAVE2."+btoa(unescape(encodeURIComponent(JSON.stringify(n))))};Fr=function(n){try{if(n&&n.trim().startsWith("MKSAVE1."))return sM(n);if(!n||!n.trim().startsWith("MKSAVE2."))return{ok:!1,why:"唔係存檔碼"};let e=JSON.parse(decodeURIComponent(escape(atob(n.trim().slice(8)))));if(!e||e.v!==2||!Array.isArray(e.stations)||e.stations.length!==14)return{ok:!1,why:"存檔碼損壞"};e.stations.forEach((i,s)=>{let r=re[s],a=yn[s];i=i&&typeof i=="object"?i:{},r.unlocked=s===0?!0:!!i.unlocked,r.chefHired=i.chefHired===void 0?r.unlocked:!!i.chefHired,r.evoStep=oe(i.evoStep,0,a.length-1),r.cycle=oe(i.cycle,1,20,1),r.chefLvl=oe(i.chefLvl,1,30,1),r.mastery=oe(i.mastery,0,1e5),r.chefStage=oe(i.chefStage,0,3),r.morale=oe(i.morale,0,100,70),r.level=r.evoStep+1+(r.cycle-1),r.price=r.cycle>1?Math.round(a[a.length-1][1]*1.9*Math.pow(1.15,r.cycle-2)):a[r.evoStep][1],r.name=a[r.evoStep][0]+(r.cycle>1?" Lv."+r.cycle:""),r.chef&&(r.chef.group.visible=r.unlocked&&r.chefHired),hi(r)});let t=e.P&&typeof e.P=="object"&&!Array.isArray(e.P)?e.P:{};return v.rep=Pt(t.rep,0,100,55),v.reno=Array.from({length:6},(i,s)=>oe(Array.isArray(t.reno)?t.reno[s]:0,0,3)),v.regulars=Array.from({length:8},(i,s)=>oe(Array.isArray(t.regulars)?t.regulars[s]:0,0,9999)),v.special=oe(t.special,0,13),v.specialClaimed=!!t.specialClaimed,v.eventIdx=oe(t.eventIdx,0,99),v.eventDone=oe(t.eventDone,0,1e6),v.eventReadyAt=Pt(t.eventReadyAt,0,Date.now()+6e4),v.ach=Gi(t.ach,xs.length),v.collection=new Set((Array.isArray(t.collection)?t.collection:[]).filter(i=>typeof i=="string"&&/^(1[0-3]|[0-9]):[0-8]$/.test(i)).slice(0,200)),re.forEach(i=>v.collection.add(i.idx+":"+i.evoStep)),v.checkinDay=oe(t.checkinDay,0,7),v.shopOwned=Gi(t.shopOwned,Vo.length),v.passPts=oe(t.passPts,0,1e6),v.passClaimed=Gi(t.passClaimed,5),v.vipSpend=oe(t.vipSpend,0,1e6),v.tokens=oe(t.tokens,0,999),v.boostUntil=Pt(t.boostUntil,0,Date.now()+36e5),v.rushUntil=Pt(t.rushUntil,0,Date.now()+36e5),v.stars=oe(t.stars,0,1e4),v.city=oe(t.city,0,6),v.runEarn=Pt(t.runEarn,0,1e9),v.managers=Gi(t.managers,yr.length),v.autoLv=oe(t.autoLv,0,5),v.autoXp=oe(t.autoXp,0,1e6),v.autoSubUntil=Pt(t.autoSubUntil,0,Date.now()+366*864e5),v.delivery=null,v.challenge=null,v.deliveryDone=oe(t.deliveryDone,0,1e6),v.rd=Gi(t.rd,Go.length),v.tree=oe(t.tree,0,5),v.socks=oe(t.socks,0,1e6),v.wagePaid=Pt(t.wagePaid,0,1e9),v.reserveOn=t.reserveOn!==!1,kt=oe(e.served,0,1e7),Kn=oe(e.earnedTotal,0,1e9),ln=oe(e.upgradesDone,0,1e6),Ft=oe(e.waiterTrain,0,5),tn=oe(e.chefTrain,0,5),He=oe(e.expansionLv,0,3),an=oe(e.managerLv,0,2),Vt=!!e.managerOn&&(an>0||v.autoLv>0),X0(e.waiters),Ci=!!e.checkinClaimed,Object.assign(bn,Jf(e.goalClaimed)),Di=oe(e.milestoneIdx,0,Yo.length),Hn.clear(),La(e.ownedOutfits).forEach(i=>Hn.add(i)),Vn.clear(),La(e.ownedThemes).forEach(i=>Vn.add(i)),typeof e.decor=="string"&&jo(e.decor),ci.forEach(i=>{let s=e.ads&&Array.isArray(e.ads[i.id])?e.ads[i.id]:[0,0],r=oe(s[0],0,i.dur*2),a=oe(s[1],0,i.dur*2+i.cd);zt[i.id].endsAt=r?Date.now()+r*1e3:0,zt[i.id].cdUntil=a?Date.now()+a*1e3:0}),Cs=oe(e.themeIdx,0,3),nc(oe(e.outfitIdx,0,3)),re.forEach(i=>i.openedAt=i.unlocked?nn:null),Zo(e.popularity!==void 0?Pt(e.popularity,0,100):100*(1-Math.exp(-kt/900))),si.length=0,tt(Pt(e.money,0,1e9,500)),Ui(),St(),Es(),{ok:!0}}catch{return{ok:!1,why:"存檔碼損壞"}}};St();Ui();Ir();window.__proto3d={get state(){return{money:q,served:kt,elapsed:Math.round(nn),waiterPos:$e.map(n=>({x:+n.char.group.position.x.toFixed(2),z:+n.char.group.position.z.toFixed(2),state:n.state})),eventReadyIn:Math.max(0,Math.ceil((v.eventReadyAt-Date.now())/1e3)),toiletClean:Cn,landscape:ns(),view:Ws,tablesCount:cn.length,stations:re.length,drawCalls:Mn.info.render.calls,triangles:Mn.info.render.triangles,customers:Xs.length,propDetail:1,street:{vehicles:zf.length,walkers:kf.length,trafficLights:Il.length},waiters:$e.map(n=>n.state),tables:cn.map(n=>n.state),teaEvo:A0,outfitIdx:Va,frameEMA:Po,stationLevels:re.map(n=>n.level),parity:{stations:re.length,unlocked:re.filter(n=>n.unlocked).length,rep:v.rep,reno:[...v.reno],stars:v.stars,collection:v.collection.size,chefLvls:re.map(n=>n.chefLvl),evoSteps:re.map(n=>n.evoStep),cookSecs:re.map(n=>+on(n).toFixed(2)),chefHired:re.map(n=>!!n.chefHired),quality:re.map(n=>At(n)),tipChances:re.map(n=>+ji(n).toFixed(3)),hireCosts:re.map(n=>Tt(n))},stationPrices:re.map(n=>n.price),cheapest:(()=>{let n=H0();return{name:n.name,cost:Gn(n)}})(),guideStep:Qt,guideHint:document.getElementById("hint")?.textContent||"",rep:window.__parity?+v.rep.toFixed(2):null,repTarget:Ho(),reserve:Ts(),queue:In.length,milestoneIdx:Di,milestoneDone:Ms(),incomePerMin:Rr(),popularity:{value:+dt.toFixed(2),tier:Mr()[1],next:Fl(),flow:+Ri().toFixed(3)},econ:(()=>{let n=Qi();return{demand:+n.base.demand.toFixed(2),seatCap:+n.base.seatCap.toFixed(2),waiterCap:+n.base.waiterCap.toFixed(2),kitchenCap:+n.base.kitchenCap.toFixed(2),S:+n.base.S.toFixed(2),binding:n.base.binding,cal:+n.cal.toFixed(3),ranking:n.options.map(e=>({kind:e.kind,idx:e.idx,label:e.label,cost:e.cost,delta:+e.delta.toFixed(2),paybackMin:e.paybackMin?+e.paybackMin.toFixed(1):null,rank:e.rank,roiPer100:+e.roiPer100.toFixed(2),reason:e.reason}))}})(),patrolActive:Yl(),claimable:b0(),soundOn:vr,upgradePanel:{open:de("upgradePanel").classList.contains("show"),tab:vt,affordable:V0(),badge:de("upgradeBadge").textContent,badgeShown:de("upgradeBadge").classList.contains("show"),waiters:$e.length,waiterTrain:Ft,chefTrain:tn,expansionLv:He,managerLv:an,managerOn:Vt,ad:{active:My(),name:Sy(),remaining:by(),flowMult:+Yi().toFixed(2),billBonus:+Ra().toFixed(3),K:Rf,costs:Object.fromEntries(ci.map(n=>[n.id,Ll(n)])),state:Object.fromEntries(ci.map(n=>[n.id,{remain:Math.max(0,Math.ceil((zt[n.id].endsAt-Date.now())/1e3)),cdRemain:Math.max(0,Math.ceil((zt[n.id].cdUntil-Date.now())/1e3))}]))},upgradesDone:ln,earnedTotal:Kn,checkinClaimed:Ci,goalClaimed:{...bn},ownedOutfits:[...Hn],ownedThemes:[...Vn],themeIdx:Cs,foodScale:d0},decor:{mode:Zi,items:pn.map(n=>({id:n.id,type:n.type,x:n.x,z:n.z,rot:n.rot})),inventory:{...Ti},bonus:Ai(),floorStyle:Ji,wallStyle:Ki,placing:Ce?{type:Ce.type,x:Ce.x,z:Ce.z,rot:Ce.rot,valid:Ce.valid,why:Ce.why}:null,selected:$t?$t.id:null},occluders:{beams:Ba.visible,shell:ni.visible,pendants:$l.visible,sconces:ws.visible,strings:Bn.visible,front:Kt.visible,entrance:kn.visible,awning:Jn.visible,awningOpacity:Ao},camera:{az:te.az,pol:te.pol,dist:te.dist,tAz:te.tAz,tPol:te.tPol,tDist:te.tDist,fov:te.fov,tFov:te.tFov,pos:Xt.position.toArray(),target:te.target.toArray(),tTarget:te.tTarget.toArray(),pointers:Pn.size},canvas:{w:oi.clientWidth,h:oi.clientHeight,vw:innerWidth,vh:innerHeight}}},spawnCustomer:Yf,setView:Dr,useToilet:C0,cam:te,stations:re,advance:Zy,advanceGuide:Dn,refreshGuide:Es,projectPoint(n,e,t){let i=new D(n,e,t).project(Xt);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight,ndc:[i.x,i.y,i.z]}},upgradeStation:Pi,showStationCard:qy,openUpgradePanel:ui,closeUpgradePanel:Ys,upgradeAction:ic,upgradeCost:Gn,cookFactor:Ga,setMoney:tt,refreshUpgradeUI:St,snapCam(){te.az=te.tAz,te.pol=te.tPol,te.dist=te.tDist,te.fov=te.tFov,Xt.fov=te.fov,Xt.updateProjectionMatrix(),te.target.copy(te.tTarget),Xt.position.set(te.target.x+Math.sin(te.az)*Math.sin(te.pol)*te.dist,te.target.y+Math.cos(te.pol)*te.dist,te.target.z+Math.cos(te.az)*Math.sin(te.pol)*te.dist),Xt.lookAt(te.target),Xt.updateMatrixWorld(!0)},queueCleaning:R0,setClean:Kl,decor:{setMode:tc,startPlacing:D0,confirm:U0,cancel:ec,validate:Lr,move:Wf,remove:$f,buyStyle:N0,exportCode:Ko,importCode:jo,items:()=>pn,select:n=>($t=pn.find(e=>e.id===n)||null,hn(),$t),setPlacing:(n,e,t)=>{Ce&&(Ce.x=n,Ce.z=e,t!==void 0&&(Ce.rot=t),Qo())}},startPatrol:Hf,claimMilestone:Bf,exportSaveCode:sc,importSaveCode:Fr,parityAction:Js,paritySections:Na,P:v,cp17:window.__cp17,econ:{roiRanking:Qi,roiRecommendation:Ya,stationEcon:qa,systemModel:$i,demandPerMin:Wa,trailingStation:Xa,expectedDish:ri,cookSecondsFor:Or,qualityPointsFor:Ii,chefWagePerMin:Li,doRoiAction:cc},popularityApi:{get:()=>dt,set:Zo,gain:Nn,tier:Mr,next:Fl,flow:Ri},tapStation:Q0,evoCost:ac,qualityPoints:At,paymentCalc:Qs,hireChef:Zs,chefHireCost:Tt,ads:{ADS:ci,AD_K:Rf,adCost:Ll,adEstimate:w0,adFlowMult:Yi,adBillBonus:Ra,buyAd:E0,incomePerSecEst:Gf,adState:zt},rep:{target:Ho,flowFactor:rc},managerReserve:Ts,wagePerSec:Ur,guideText:B0,upgrade:()=>de("upgrade").click(),outfit:()=>de("outfit").click(),renderer:Mn,scene:es,camera:Xt};setTimeout(()=>{Ws==="street"&&Qt>=4&&X("\u{1F3D9}\uFE0F 街景\uFF1A拖動睇社區 \xB7 雙指拉近餐廳 \xB7 撳檔口升級")},900);var em={milktea:0,pinebun:1,eggtart:2,noodle:3,cartnoodle:4,siumei:5,coffee:6,dessert:7,frenchtoast:8,satay:9,wonton:10,curry:11,porkchop:12,redbean:13},$o={milktea:4,pinebun:4,eggtart:5,noodle:6,cartnoodle:6,siumei:7,coffee:8,dessert:10,frenchtoast:11,satay:11,wonton:11,curry:15,porkchop:17,redbean:15},rM={milktea:150,pinebun:300,eggtart:450,noodle:700,cartnoodle:1e3,siumei:1500,coffee:1900,dessert:2600,frenchtoast:3600,satay:4800,wonton:6200,curry:8200,porkchop:10500,redbean:14e3},lc={milktea:[["港式奶茶",18,0],["少甜配方",21,320],["珍珠奶茶",25,590],["錫蘭茶底",29,770],["椰果奶茶",34,1180],["芝士奶蓋",39,1420],["芒果椰椰",45,1980],["黑糖珍珠鮮奶",51,2310],["限定聯名款",58,3040]],pinebun:[["菠蘿油",20,0],["菠蘿蛋",25,610],["菠蘿油配熱牛奶",31,1010],["培根菠蘿蛋",38,1510],["芝士培根菠蘿包",45,1870],["黑松露炒蛋菠蘿包",53,2550],["金箔菠蘿油",62,3350]],eggtart:[["酥皮蛋撻",22,0],["牛油皮蛋撻",26,760],["葡撻",30,1290],["流心芝士撻",36,1840],["燕窩蛋撻",42,2490],["抹茶蛋撻",49,3320],["五星級蛋撻",58,4540]],noodle:[["餐蛋麵",42,0],["餐蛋麵加底",50,1070],["沙嗲餐蛋麵",59,1610],["五香肉丁餐蛋麵",69,2270],["瑞士雞翼餐蛋麵",81,3290],["龍蝦湯餐蛋麵",97,5120],["和牛餐蛋麵",118,7730]],cartnoodle:[["車仔麵",50,0],["五餸車仔麵",58,1090],["秘製腩汁車仔麵",68,1820],["鮑汁車仔麵",80,2550],["海鮮車仔麵",94,3570],["牛雜車仔麵",109,5090],["滿漢車仔麵",128,7260]],siumei:[["叉燒飯",58,0],["雙拼飯",68,1520],["燒鵝飯",79,2190],["脆皮燒肉飯",90,2760],["三寶飯",102,3620],["明爐燒鵝髀飯",115,4620],["金牌燒味拼盤",128,5380]],coffee:[["鴛鴦",38,0],["少甜鴛鴦",42,1530],["凍鴛鴦",46,2e3],["咖啡奶蓋",51,3030],["特濃鴛鴦",56,3660],["手沖鴛鴦",62,5080],["限定鴛鴦",68,5900]],dessert:[["楊枝甘露",55,0],["加芒果肉楊枝甘露",59,1520],["椰汁楊枝甘露",64,2630],["燕窩楊枝甘露",70,3330],["榴槤楊枝甘露",75,4170],["雪糕楊枝甘露",81,4900],["金箔楊枝甘露",88,5530]],frenchtoast:[["西多士",42,0],["咖央西多士",46,1610],["阿華田脆脆西多",50,2800],["芝士流心西多",55,3570],["煉奶西多士",60,4510],["雪糕西多士",66,5530],["黑松露西多士",72,6640]],satay:[["沙嗲牛肉麵",68,0],["沙嗲牛肉麵加底",76,1980],["雙倍牛肉沙嗲麵",84,3210],["沙嗲牛筋腩麵",93,4230],["和牛沙嗲麵",104,5280],["沙嗲肥牛麵",115,6530],["龍蝦沙嗲麵",128,8250]],wonton:[["雲吞麵",60,0],["鮮蝦雲吞麵",68,2570],["蟹籽雲吞麵",77,4140],["鮑魚雲吞麵",88,5890],["龍蝦雲吞麵",99,7930],["瑤柱雲吞麵",113,10050],["滿漢雲吞麵",128,12460]],curry:[["咖喱牛腩飯",80,0],["咖喱牛筋腩飯",87,2550],["咖喱羊腩飯",94,4440],["咖喱海鮮飯",101,5660],["咖喱牛脷飯",109,6480],["咖喱龍蝦飯",118,7710],["和牛咖喱飯",128,9360]],porkchop:[["焗豬扒飯",88,0],["芝士焗豬扒飯",94,2490],["秘製茄汁焗豬扒飯",100,4040],["黑松露焗豬扒飯",106,4660],["咖喱焗豬扒飯",113,6020],["龍蝦焗豬扒飯",120,7110],["金牌焗豬扒飯",128,7920]],redbean:[["紅豆冰",56,0],["椰汁紅豆冰",58,1880],["雪糕紅豆冰",60,3040],["芒果紅豆冰",62,3490],["芋圓紅豆冰",64,3960],["燕窩紅豆冰",66,4450],["限定紅豆冰",68,4940]]},aM=[0,15,40,90,180,450,1e3,2500,6e3],Wo=[["旺角",0],["中環",.03],["尖沙咀",.06],["沙田",.1],["元朗",.15],["荃灣",.2],["將軍澳",.28],["銅鑼灣",.31],["西貢",.34],["海港城",.38]],oM=[800,3500,1e4,24e3,6e4,18e4,5e5],cM=["街坊小店","打通新區","全新裝修","霓虹招牌","豪華卡位","米芝蓮推介","二樓雅座","天台花園"],jp=[[8,3,6e4],[10,4,132e3],[12,5,29e4],[14,6,64e4],[14,7,14e5],[14,7,31e5]],Xo=[["集團辦公室",3e4,1,"全店基本收入 +2%（加成愈高，實際增幅愈細）"],["中央廚房",12e4,1,"全部人工 \u22125%"],["品牌商標",35e4,2,"口碑目標 +5\u3001廣告 \u221210%"]],tm=["ache","baosifu","fajie","keung","ming","meowboss","zhen","deliveryking","fai","sugar","curryking"];yr.push(["\u{1F9CB}","水吧珍姐",12e4,"港式奶茶\uFF0B西多士 +30%"],["\u{1F6F5}","外賣達人強仔",18e4,"銷量獎金 +50%"],["\u{1F35C}","麵檔輝哥",2e5,"沙嗲牛肉麵\uFF0B雲吞麵 +30%"],["\u{1F63B}","甜品師傅糖糖",25e4,"楊枝甘露\uFF0B紅豆冰 +30%"],["\u{1F63C}","咖喱王阿咖",3e5,"咖喱牛腩飯\uFF0B焗豬扒飯 +30%"]);var lM={baosifu:["pinebun","eggtart"],keung:["noodle","cartnoodle"],ming:["siumei","coffee"],zhen:["milktea","frenchtoast"],fai:["satay","wonton"],sugar:["dessert","redbean"],curryking:["curry","porkchop"]},Df=n=>!!v.managers[tm.indexOf(n)];v.group||(v.group={fund:0,stage:0,sealed:[],prestiges:0,peakNetMin:0});v.autoSpent===void 0&&(v.autoSpent=0);v.autoSalaryPaid===void 0&&(v.autoSalaryPaid=0);v.serviceCount===void 0&&(v.serviceCount=1);v.regularVisits===void 0&&(v.regularVisits=0);mkTeaRules();re.forEach(n=>{if(!n.id){let t=n.zone.stations,i=re.filter(s=>s.zone===n.zone);n.id=t[i.indexOf(n)].id}n.order=em[n.id];const [seconds,...prices]=({"milktea":[10,18,21,25,29,34,39,45],"pinebun":[9,20,25,31,38,45,53,62],"eggtart":[8,22,27,33,40,48,56,65],"noodle":[13,42,50,59,69,81,97,118],"cartnoodle":[13,50,58,68,80,94,109,128],"siumei":[13,58,68,79,90,102,115,134],"coffee":[8,61,72,83,95,107,121,141],"dessert":[8,64,76,87,100,112,127,148],"frenchtoast":[8,67,80,91,105,118,133,155],"satay":[8,71,84,96,110,124,139,162],"wonton":[8,75,88,101,115,130,146,170],"curry":[8,80,92,106,121,136,153,178],"porkchop":[8,88,97,111,127,143,160,187],"redbean":[8,92,102,116,133,150,168,196]})[n.id];n.cycleSec=seconds;prices.forEach((p,i)=>lc[n.id][i][1]=p);let e=yn[n.idx].length;n.step===void 0&&(n.id==="milktea"&&(n.evoStep||0)>6?(n.step=6,n.hidden=Math.min(2,n.evoStep-6)):(n.step=xe(Math.round((n.evoStep||0)/Math.max(1,e-1)*6),0,6),n.hidden=0)),n.sold===void 0&&(n.sold=0),n.spdLvl===void 0&&(n.spdLvl=xe((n.chefLvl||1)-1,0,19)),n.qualLvl===void 0&&(n.qualLvl=xe((n.chefLvl||1)-1,0,12)),n.equip===void 0&&(n.equip=0),Ks(n)});
function prestigePrice61(n,p,c=n.cycle){
 if(c<=1)return p;
 if(n.legacy61)return Math.round(p*1.9*Math.pow(1.15,c-2));
 return Math.round(p*1.35*(c>=3?1.25:1)*(c>=4?1.20:1)*Math.pow(1.15,Math.max(0,c-4)));
}
function Ks(n){let e=lc[n.id],t=n.hidden>0?6+n.hidden:n.step;n.evoStep=t,n.price=prestigePrice61(n,e[t][1]),n.name=e[t][0]+(n.cycle>1?" Lv."+n.cycle:""),n.level=t+1+(n.cycle-1),n.chefLvl=n.chefHired?Math.min(20,1+Math.max(n.spdLvl,n.qualLvl)):1,n.label&&hi(n)}var hM=n=>n.step+(n.hidden||0)+Math.max(0,n.cycle-1);function nm(n,e){return Math.round(aM[e]*(1+n.order*.04))}function zr(n){let e=lc[n.id];if(n.step<6){let o=n.step+1,c=nm(n,o);return{kind:"tier",to:o,cost:e[o][2],name:e[o][0],price:e[o][1],task:{soldNeed:c,sold:n.sold||0,done:(n.sold||0)>=c,text:`賣${e[n.step][0]} ${Math.min(n.sold||0,c)}/${c} 份`}}}let t=e[6][1],s=60/n.cycleSec*t*1.02*((n.legacy61?1.9:1.35)*Math.pow(1.015,7)-Math.pow(1.015,6)),r=Math.round(s*(n.legacy61?45:55)*Math.pow(n.legacy61?2.2:1.75,Math.max(0,n.cycle-1))/100)*100,a=n.hidden>0?6+n.hidden:6;return{kind:"cycle",to:n.cycle+1,cost:r,name:e[a][0]+" Lv."+(n.cycle+1),price:prestigePrice61(n,e[a][1],n.cycle+1),task:null}}function Kf(n){let e=lc[n.id];if(e.length<=7||n.step<6||n.hidden>=e.length-7)return null;let t=7+n.hidden,i=nm(n,t),s=At(n)>=10,r=t<8||(v.regularVisits||0)>=30;return{kind:"hidden",to:t,cost:e[t][2],task:{soldNeed:i,sold:n.sold||0,done:(n.sold||0)>=i&&s&&r,text:`賣 ${Math.min(n.sold||0,i)}/${i} 份 \xB7 品質\u226510\uFF08而家${At(n)}\uFF09`+(t>=8?` \xB7 熟客到訪\u226530\uFF08而家${v.regularVisits||0}\uFF09`:"")}}}function im(n){let e=q>=n.cost,t=!n.task||n.task.done;return e&&t?"":e&&!t?`錢已夠\uFF0C任務未完成\uFF1A${n.task.text}`:!e&&t?`任務完成\uFF0C仲差 $${(n.cost-Math.round(q)).toLocaleString()}`:`仲差 $${(n.cost-Math.round(q)).toLocaleString()} \xB7 任務\uFF1A${n.task.text}`}oc=function(n){let z=n.quality??(team3&&n.chefHired?team3.effects(n.id).quality:0);return{base:z?2:0,train:Math.max(0,z-2),evo:0,mastery:0,trait:0,raw:z,chef:z,decor:0,total:z}};At=function(n){return n?oc(n).total:0};var _s=n=>oc(n).raw;ji=function(n,e,t){return e=e??At(n),xe(.1+e*.01+(n?(eM(n)-1)*.02:0),0,.6)};window.__cp17.tipChance=window.__parity.tipChance=ji;Sr=function(n,e,t){e=e??At(n);return .1*(1+e*.02)};var Ss=()=>Date.now()<v.boostUntil||Date.now()<v.rushUntil?2:1;function sm(level=He){let n=(1+Math.min(v.stars,100)*.005)*Math.pow(1.12,level)*(1+Wo[v.city][1])*(1+v.reno[1]*.03+v.reno[5]*.01)*(v.group.stage>=1?1.02:1)*(1+Object.keys(v.rd).length*.012)*(1+xe((v.rep-50)*.001,-.03,.05));return Df("ache")&&(n*=1.12),Df("meowboss")&&(n*=1.25),1+(n-1)/(1+Math.max(0,n-1)/.8)}function th(n,e={}){let t=sm()*(1+.02*(mkWorld?.tier(2)||0));for(let[i,s]of Object.entries(lM))Df(i)&&s.includes(n.id)&&(t*=1.3);return n.idx===v.special&&(t*=1.05),t*=1+(n.equip||0)*.06,t*=1+Math.min(8,Ai())/100,t*=1+Ra(),e.noTemp||(t*=Ss()),t}eh=function(n){let e=n&&n.station;return e?th(e):sm()*Ss()};window.__parity.incomeMult=eh;Qs=function(n,e={}){let t=n.station||n,i=e.quality??n.quality??At(t),s=th(t,e.noTemp?{noTemp:!0}:{}),r=t.price*s,a=Math.round(r*i)/100,o=Yl()?Math.round(r*M0()):0,c=Math.round(r)+a+o,h=(e.roll??Math.random())<ji(t,i)?Math.max(1,Math.round(c*Sr(t,i))):0;return{base:t.price,quality:i,stars:Da(i),otherMult:+s.toFixed(4),tempMult:e.noTemp?1:Ss(),subtotal:Math.round(r),qualityAmt:a,patrolAmt:o,tipAmt:h,tipChance:+ji(t,i).toFixed(3),tipRate:+Sr(t,i).toFixed(3),total:c+h}};var Fa=(n,e)=>Qs(n,{noTemp:e,roll:1}).total;function li(n,e={}){if(crew70?.enabled()&&e.hired==null)return crew70.estimate(n);let active=e.hired??n.chefHired,t=active&&n.chefHired?boost3(n).speed:1;return mkLookTime(n)*mkCookSeconds(n,t,active&&!(v.chefDebt>Math.max(20,Ur()*30)))}on=function(n){return li(n)};Ga=function(n){return li(n)/n.cycleSec};Or=function(n,e,t){return li(n,{hired:e,spdLvl:t})};Ii=function(n,e,t){return (e??n.chefHired)?(n.chefHired?At(n):2):0};var hc=n=>mkSlots(n)*mkBatch(n),Oa=(n,e)=>{let t=e==="quality"?n.qualLvl||0:n.spdLvl||0;return Math.max(10,Math.round(90*Math.pow(rM[n.id]/150,.55)*Math.pow(1.15,t)/10)*10)},za=(n,e)=>(e!==void 0?e>0:n.chefHired)?(crew70?.payFactor()??1)*(team3?team3.wage(n.id):26)*(v.group.stage>=2?.95:1):0;Li=function(n){return za(n)};Tt=function(){return team3?team3.price():120};var nh=()=>crew70?.local()?1:1+Number(!!v.serviceCount||re.filter(x=>x.unlocked).length>=2||He>0)+(He>=2?1:0)+(He>=5?1:0),Bl=()=>crew70?.local()?crew70.floorCap():xe(8-nh(),0,6),wr=()=>Math.min(v.serviceCount||0,Bl(),crew70?.local()?crew70.dutyLimit():8),Hl=()=>Math.max(0,(v.serviceCount||0)-wr());function Er(){let n=xe(nh()+wr(),1,8);for(;$e.length<n;)Jl();for(;$e.length>n;){let e=$e[$e.length-1];e.task?.side&&(In.unshift(e.task.side),delete e.task.side),e.task&&In.unshift(e.task),e.cooking&&e.task&&e.task.station&&(e.task.station.busy=Math.max(0,e.task.station.busy-1)),K.remove(e.char.group),$e.pop()}$e.forEach((e,t)=>{e.idx=t,e.speed=Pr()})}var uM=()=>(crew70?.payFactor()??1)*wr()*(42+4*Math.max(0,Ft))*(v.group.stage>=2?.95:1);Ur=function(){return(re.filter(e=>e.unlocked&&e.chefHired).reduce((e,t)=>e+za(t),0)+uM()+market63.pay(mkWorld?.here522?.()))/60};var fM=()=>mkButler[v.autoLv]?.fee||0;var dM=Nn;Nn=function(n){let e=n>0?n*Math.max(.02,1-dt/115):n;return dM(e)};var pM=n=>n<=1?2:n===2?2.6:n<=4?2.75:3.35;function rm(){return 60/xe(5.6-$e.length*.35-He*.35,3.4,5.6)*Yi()*Ri()*mkTraffic()*pace67()*(1+v.reno[3]*.04)/rc()}Wa=function(){return rm()};function shipAdvice61(lines,option){
 const shop=mkWorld.here522(),wide=shop.service60===1,far=wide?.74:0;
 const nearRate=shipRate61(false),farRate=shipRate61(true);
 const count=1.58*(1-far)+3*far;
 const rate=((1-far)*1.58*nearRate.mult+far*3*farRate.mult)/count;
 const fee=((1-far)*nearRate.fee+far*farRate.fee-(market63.own(shop)?(1-far)*market63.saved(false)+far*market63.saved(true):0))/count+2;
 const menu=lines.filter(x=>x.st===option.addStation||mkWorld.onSale(x.st));
 const demand=Math.max(.4,Ri()*Yi()*(1+v.reno[3]*.04)*mkDistrict.pace(mkWorld.current,mkWorld.period)/rc())
 *Math.min(1.65,.57+.117*menu.length+.033*He)*60*market63.plan(shop).traffic/(wide?6.2:4.5);
 
 const speed=menu.reduce((a,x)=>a+x.capMin,0);
 const prep=menu.reduce((a,x)=>a+x.cook,0)/Math.max(1,menu.length);
 const {pack,ride,work}=courier62.capacity(dispatch62(),far,prep,shop.detour62);
 const limit=Math.min(demand,pack,ride,work)*count,served=Math.min(limit,.89*speed);
 const terms=mkWorld.terms521(),byStation={};
 let rev=0;
 for(const x of menu){
  const units=speed?served*x.capMin/speed:0,unit=x.pay*terms.price*rate*market63.price;
  byStation[x.st.idx]={demand:limit*x.capMin/Math.max(1,speed),servings:units,revMin:units*unit,theoRevMin:x.capMin*unit,capMin:x.capMin};
  rev+=units*unit
 }
 const wage=lines.reduce((sum,x)=>sum+x.wage,uM()+market63.pay(shop));
 const bump=option.addStation&&lines.length>3&&lines.length<=10?.01/terms.price:0;
 const net=rev*(mkWorld.retained()-bump-market63.plan(shop).fee+terms.food*(1-1/market63.price))-served*(fee+(shop.detour62?.46:0))-wage-mkWorld.policy521().fixed;
 const bottleneck=served<limit?'kitchen':demand<=Math.min(pack,ride,work)?'demand':'waiter';
 return {revMin:rev,wageMin:wage,netMin:net,byStation,demandCust:demand,seatCust:work,servedCust:served/count,dishes:count,demandServ:limit,totalCap:speed,bottleneck,cal:1,openCount:menu.length,demand:limit,seatCap:work*count,waiterCap:Math.min(pack,ride)*count,kitchenCap:speed,S:served,binding:bottleneck}
}
function Tr(n={}){let e=re.filter(u=>u.unlocked||u===n.addStation),t=e.map(u=>{let y=n.hireIdx===u.idx?!0:u.chefHired,w=n.priceIdx===u.idx?n.price:u.price,g=n.qualIdx===u.idx?Ii(u,!0,(u.qualLvl||0)+1):n.hireIdx===u.idx?Ii(u,!0,0):At(u),C=li(u,{hired:y,spdLvl:n.spdIdx===u.idx?(u.spdLvl||0)+1:void 0}),A=mkSlots(u,y)*mkBatch(u),T=w*th(u,{noTemp:!0})*(1+g/100),L=y?za(u,!u.chefHired?1:n.spdIdx===u.idx||n.qualIdx===u.idx?Math.min(20,1+Math.max((u.spdLvl||0)+(n.spdIdx===u.idx?1:0),(u.qualLvl||0)+(n.qualIdx===u.idx?1:0))):void 0):0;return{st:u,pay:T,cook:C,par:A,capMin:A*60/C,weight:Math.sqrt(Math.max(1,T))*(team3?.effects(u.id).draw||1),wage:L}});if(mkWorld?.here522?.()?.mode60==='ship')return shipAdvice61(t,n);
let dining57=window.mkDemand?mkDiningEstimate(e):null,i=rm()*(dining57?.fit??1),s=cn.length*60/(dining57?.cycle??47),r=Math.min(i,s),a=dining57?.items??pM(e.length),o=t.length?t.reduce((u,y)=>u+y.cook,0)/t.length:10,c=$e.length*60/(e.length===1?11.6:8.7)*(Pr()/3.1),l=Math.min(r*a,c),h=t.reduce((u,y)=>u+y.weight,0)||1,f=t.reduce((u,y)=>u+y.capMin,0),d=xe(1.02-Math.max(0,l-18)*.012,.58,.98),p=0,x=uM(),_={};for(let u of t){let y=l*u.weight/h,w=Math.min(y,u.capMin),g=w*u.pay*d*(e.length>1?1.055:1);_[u.st.idx]={demand:y,servings:w,revMin:g,theoRevMin:u.capMin*u.pay,capMin:u.capMin},p+=g,x+=u.wage}let m=s<i*.92?"seat":f<l*.92?"kitchen":"demand";return{revMin:p,wageMin:x,netMin:p*(mkWorld?.retained()??1)-x,byStation:_,demandCust:i,seatCust:s,servedCust:r,dishes:a,demandServ:l,totalCap:f,bottleneck:m,cal:d,openCount:e.length,demand:l,seatCap:s*a,waiterCap:c,kitchenCap:f,S:Math.min(l,f),binding:m==="seat"?"seat":m}}$i=function(n={}){return Tr(n)};qa=function(n,e){e=e||Tr();let t=e.byStation[n.idx],i=on(n),s=hc(n)*60/i,r=Fa(n),a=Fa(n,!0),o=n.unlocked&&n.chefHired?za(n):0,c=Xa(n),l=t?t.revMin*Ss():0;return{q:At(n),E:r,perServing:r,perServingBase:a,cook:i,capDishes:s,capRev:s*r,wage:o,netCap:s*r-o,trailing:c,actualRev:l,actualLabel:"估計實際"+(Ss()>1?"\uFF08限時\xD72已計\uFF09":""),netActual:l-o,theoRevMin:t?t.theoRevMin*Ss():s*r}};ri=function(n,e,t,i){return e*th(n,{noTemp:!0})*(1+(t??At(n))/100)};function Ar(){let n=Tr(),e=[],t=(i,s,r,a,o,c={})=>{let l=Tr(o),h=l.netMin-n.netMin;e.push({kind:i,idx:s.idx,label:r,cost:a,delta:h,afterNet:l.netMin,baseNet:n.netMin,reason:c.reason||"",taskBlocked:!!c.taskBlocked,...c})};for(let i of re)if(i.unlocked){let s=zr(i);t("evo",i,`食物進化 ${i.icon}${s.name}`,s.cost,{priceIdx:i.idx,price:s.price},{taskBlocked:!!(s.task&&!s.task.done),reason:s.task&&!s.task.done?`任務未完成\uFF1A${s.task.text}\uFF08經理唔會買\uFF09`:`每份 $${i.price}\u2192$${s.price}\uFF0C全店淨增量已扣分客/人工`})}else t("open",i,`開檔 ${i.icon}${i.name}`,i.openCost,{addStation:i},{reason:"新檔分走舊檔客人\uFF08期望份數封頂\uFF09\uFF0C已扣蠶食\uFF1B未請廚師老闆頂住"});return e.sort((i,s)=>(s.delta>.01&&!s.taskBlocked)-(i.delta>.01&&!i.taskBlocked)||s.delta/s.cost-i.delta/i.cost||s.delta-i.delta),e.forEach((i,s)=>{i.rank=s+1,i.paybackMin=i.delta>.01?i.cost/i.delta:null,i.roiPer100=i.delta/i.cost*100}),{options:e,base:n,cal:n.cal,demandCapped:n.bottleneck==="demand"}}Qi=function(){return Ar()};Ya=function(){let n=Ar(),e=n.options.filter(t=>q>=t.cost&&t.delta>.01&&!t.taskBlocked);return{...n,rec:e[0]||n.options.find(t=>!t.taskBlocked)||n.options[0],affordable:!!e[0]}};cc=function(n){if(!n)return!1;let e=re[n.idx];return n.kind==="evo"||n.kind==="open"?Pi(e):n.kind==="hire"?Zs(e):n.kind==="trainSpeed"?Js("chefSpeed:"+n.idx):n.kind==="trainQuality"?Js("chefQuality:"+n.idx):n.kind==="openHire"?q<n.cost?(X(`未夠錢開檔+請廚師\uFF1A要 $${n.cost.toLocaleString()}\uFF0C仲差 $${n.cost-Math.round(q)}`),!1):Pi(e,!0)?Zs(e):!1:!1};G0=function(n){let e=Ar().options.filter(t=>t.delta>.01&&!t.taskBlocked&&q-t.cost>=n);return e.length?{...e[0],station:re[e[0].idx]}:null};Pi=function(n,e){if(!n||re[n.idx]!==n||!n.unlocked&&!mkAmount(n.openCost))return mkCashError();if(!n.unlocked)return q<n.openCost?(e||(X(`未夠錢開檔\uFF1A${n.name} 要 $${n.openCost.toLocaleString()}\uFF0C仲差 $${n.openCost-Math.round(q)}`),ui(n)),!1):(tt(q-n.openCost),n.unlocked=!0,n.openedAt=nn,Nn(.8),n.chef&&(n.chef.group.visible=!!n.chefHired),ln++,v.collection.add(n.idx+":0"),Ks(n),X(crew70?.enabled()?`已開 ${n.name} · 全隊自動派工`:`\u{1F389} 開咗新檔口\uFF1A${n.icon} ${n.name}\uFF01未請廚師\uFF0C老闆頂住\uFF08約60%速度\uFF09\u2014 請廚師 $${Tt(n).toLocaleString()}`),gt("upgrade"),St(),!0);let t=zr(n);if(!mkAmount(t.cost))return mkCashError();return t.task&&!t.task.done?(e||X(`\u{1F512} 任務未完成\uFF1A${t.task.text}\u3002${q>=t.cost?"錢已夠\uFF0C賣夠份數先進化到\u3002":""}`),!1):q<t.cost?(e||(X(`未夠錢進化\uFF1A${t.name} 要 $${t.cost.toLocaleString()}\uFF0C仲差 $${t.cost-Math.round(q)}`),ui(n)),!1):(tt(q-t.cost),t.kind==="tier"?n.step=t.to:n.cycle=t.to,ln++,v.passPts+=5,Nn(.25),e&&(v.autoXp++,v.autoSpent+=t.cost),Ks(n),v.collection.add(n.idx+":"+n.evoStep),gt("upgrade"),X(`\u{1F389} 食物進化\uFF01${n.icon} ${n.name}\uFF0C每份 $${n.price}`),Un(`\u2B06\uFE0F ${n.name} $${n.price}`,n.x,3.3,-6.2,"#7b241c"),St(),!0)};Gn=function(n){return n.unlocked?zr(n).cost:n.openCost};$a=function(n){return zr(n).price};function Al(n,e,t){return t?false:offer3(n)}var Qp=()=>Math.floor(Math.sqrt(Math.max(0,v.runEarn)/25e3));function jf(){let n=v.group.prestiges,e=n<jp.length?jp[n]:[14,7,Math.round(31e5*Math.pow(2.2,n-5))],t=re.filter(i=>i.unlocked).length;return{needStalls:e[0],needExp:e[1],needEarn:e[2],open:t,exp:He,earn:v.runEarn,gain:Qp(),ok:Qp()>=1&&t>=e[0]&&He>=e[1]&&v.runEarn>=e[2]}}var Qf=()=>v.group.sealed.reduce((n,e)=>n+e.baseline*.06,0),ih=()=>{let n=Xo[v.group.stage];return n?Math.max(5e4,n[1]*1.25):6e5};function am(){return Math.max(0,Rr()/Ss()*(mkWorld?.retained()??1)-Ur()*60,Tr().netMin)}function mM(){mkPage.show();return false}var gM=Js;Js=function(n){let[e,t]=String(n).split(":"),i=+t,s=re[i];if(["chefSpeed","chefQuality","chefTrain","chefGo","chefHire","chefEvo"].includes(e))return offer3(s);if(e==="chefSpeed")return s?Al(s,"speed"):!1;if(e==="chefQuality")return s?Al(s,"quality"):!1;if(e==="chefTrain")return s?Al(s,_s(s)<25&&(s.qualLvl||0)<12?"quality":"speed"):!1;if(e==="chefGo")return vt="chefs",_r=s||null,As(!1),!0;if(e==="hidden"){if(!s)return!1;let a=Kf(s);return a?a.task.done?q<a.cost?(X(`未夠錢解鎖隱藏品種\uFF1A要 $${a.cost.toLocaleString()}\uFF0C仲差 $${a.cost-Math.round(q)}`),!1):(tt(q-a.cost),s.hidden++,Ks(s),v.collection.add(s.idx+":"+s.evoStep),ln++,X(`\u{1F31F} 隱藏品種解鎖\uFF1A${s.icon} ${s.name}\uFF0C每份 $${s.price}`),gt("claim"),St(),!0):(X(`\u{1F31F} 隱藏品種\uFF1F\uFF08可選\uFF0C唔阻 Lv.2\uFF09任務未完成\uFF1A${a.task.text}`),!1):(X("\u{1F31F} 隱藏品種未出現\uFF1A先進化到品種 7/7"),!1)}if(e==="branch")return mM();if(e==="fundGoal"){let a=Xo[v.group.stage];return a?v.group.prestiges<a[2]?(X(`\u{1F3E2} ${a[0]} 要開 ${a[2]} 間分店\uFF08而家 ${v.group.prestiges}\uFF09`),!1):v.group.fund<a[1]?(X(`\u{1F3E2} 集團基金未夠\uFF1A${a[0]} 要 $${a[1].toLocaleString()}\uFF0C而家 $${Math.round(v.group.fund).toLocaleString()}`),!1):(v.group.fund-=a[1],v.group.stage++,X(`\u{1F3E2} 集團目標完成\uFF1A${a[0]}\uFF01${a[3]}`),gt("claim"),St(),!0):!1}if(e==="fundContribute"){if(v.group.prestiges<1)return X("\u{1F3E2} 開咗分店先可以注資集團基金"),!1;if(!Xo[v.group.stage])return X("\u{1F3E2} 集團目標第一期已完成\uFF0C唔使再注資"),!1;let o=Math.max(0,ih()-v.group.fund),c=Math.min(Math.floor(q*.1),o);return c<=0?(X("\u{1F3E2} 基金已滿或者現金不足"),!1):(tt(q-c),v.group.fund+=c,X(`\u{1F3E2} 注資集團基金 $${c.toLocaleString()}\uFF08單向\uFF0C唔可以拎返嚟買檔\uFF09`),St(),!0)}if(e==="sealed"){let a=v.group.sealed[i];return a&&X(`\u{1F3EA} 託管舊舖\uFF08${a.city}\uFF09\uFF1A基準 $${a.baseline.toLocaleString()}/分 \u2192 基金 +$${Math.round(a.baseline*.06)}/分 \xB7 只可參觀\uFF0C唔可以切換經營`),!0}if(e==="chefEvo"&&s){let a=Ql(s),o=Math.min(20,1+Math.max(s.spdLvl||0,s.qualLvl||0));if(!s.chefHired)return X("未請廚師\uFF0C唔可以進化"),!1;if(!a||o<a.lvl||s.mastery<a.m)return X(`未達標\uFF1A要培訓 Lv${a?a.lvl:"-"}\uFF08而家${o}\uFF09+熟練度 ${a?a.m:"-"}\uFF08而家${s.mastery}\uFF09`),!1;let c=Math.round((700+s.order*420)*[1,2.8,6.5][s.chefStage]/10)*10;if(!en(c,"廚師進化"))return!1;let l=At(s);return s.chefStage++,s.morale=xe(s.morale+10,0,100),X(`\u2B50 廚師進化\uFF1A${Ln[i][1][s.chefStage]}\uFF01品質 +${At(s)-l} 點\uFF08有效值\uFF0C封頂+25%\uFF09\uFF0C慕名點單 +10%\uFF08另計\uFF09`),gt("claim"),hi(s),St(),!0}let r=gM(n);return e==="mgr"&&v.managers[i]&&tm[i]==="fajie"&&X("\u{1F63B} 經理花姐上任，本店離線有盈利多收 40%"),r};Bo=function(){return oM[He]||0};zo=function(){return Math.round(200*Math.pow(1.9,v.serviceCount||0))};ko=function(){return Math.round(350*Math.pow(1.4,Ft))};var xM=ic;ic=function(n,rank){
 if(crew70?.enabled()&&['roster70','skills70','gear70'].includes(n)){de("upgradePanel").classList.remove("show");return business60.show(n)}
 if(n==="hire"){
 if(crew70?.local()&&v.serviceCount>=Bl()){X('本店樓面位已滿 · '+crew70.limits().floorHint);return false}if((v.serviceCount||0)>=Bl()){X(isDispatch62()?'打包組已滿':`\u{1F37D}\uFE0F 當值樓面已滿\uFF08${wr()}/${Bl()}\uFF0C後備 ${Hl()} 位唔使出糧\uFF09\uFF1B擴建後免費幫手多咗\uFF0C當值位會調整`);return}if(!en(zo(),isDispatch62()?"打包組招聘":"聘請樓面"))return;v.serviceCount++,crew70?.local()&&crew70.addFloor(),Er(),Dn(3),X(isDispatch62()?'打包組增員 · '+dispatch62().desks+' 個打包位 · '+dispatch62().fleet+' 位騎手':`\u{1F37D}\uFE0F 新樓面報到\uFF01當值 ${wr()} 位\uFF08後備 ${Hl()} 位\uFF09`),St();return}if(n==="waiterTrain"){if(Ft>=19){X(isDispatch62()?"打包訓練已滿級":"\u{1F3C3} 樓面訓練已滿級");return}if(!en(ko(),isDispatch62()?"訓練打包":"訓練樓面"))return;Ft++,$e.forEach(e=>e.speed=Pr()),X(isDispatch62()?'打包 Lv.'+(Ft+1)+' · 2 份需 '+dispatch62().pack.toFixed(1)+' 秒 · 每位 '+mkPay62(Ft)+'／分':`\u{1F3C3} 樓面訓練 Lv${Ft+1}\uFF1A行快咗\uFF0C人工 $${42+4*Ft}/分/位\uFF08只計當值\uFF09`),St();return}if(n==="chefTrain")return mkWorld.trainKitchen(rank===undefined?tn:Number(rank));if(n==='expansion'){mkPage.show('expand');return}return xM(n)};var Af=Na;Na=function(n){if(n==="stations"||n==="chefs")return mkStationRows();if(n==="manage"){let e=Af(n);e+=nt("🏪","集團分店","每間舖自己交租、出糧同買食材。總部出資開新舖。","分店管理","branch",false),e+=`<div class="upSection">\u{1F37D}\uFE0F 樓面當值/後備\uFF1A當值 ${wr()} 位\uFF08出糧\uFF09\xB7 後備 ${Hl()} 位\uFF08唔使出糧\u3001唔上樓面\u3001自動補位\uFF09\xB7 家人幫手 ${nh()} 位 \xB7 人工合計 $${Math.round(Ur()*60)}/分 \xB7 管家累計人工 $${Math.round(v.autoSalaryPaid).toLocaleString()} \xB7 管家自動使咗 $${Math.round(v.autoSpent).toLocaleString()}</div>`;return e}if(n==="more"){let e=Af(n);return e=e.replace(/食物圖鑑 \d+\/86/,"食物圖鑑\uFF087檔+隱藏\uFF09"),e}return Af(n)};function _M(){return mkDemand.sample(mkWorld.period)}
function yM(n){return mkDemand.order(n.party,re.filter(mkWorld.onSale),Date.now()<v.rushUntil,v.special,s=>Math.sqrt(Math.max(1,Fa(s,true)))*team3.effects(s.id).draw,mkWorld.period,n.table?.type,re.some(s=>mkWorld.onSale(s)&&['noodle','cartnoodle','siumei','porkchop','satay','wonton','curry'].includes(s.id))?mkBacklog():null)}
function MM(n){return xe((2.1+n.items.length*3.1/Math.sqrt(n.party||1))*(.85+Math.random()*.35),4,24)}function om(n){const parts=new Map;for(const food of n.items)parts.set(food,(parts.get(food)||0)+1);return [...parts].map(([f,k])=>f.icon+(k>1?"×"+k:"")).join(" ")+"  "+n.servedCount+"/"+n.items.length+(n.party>1?" 👥"+n.party:"")}function bM(n){if(n.bubble)n.bubble.userData.invalidate=true}window.__cp25={parallel:hc,orderItems:yM,partySize:_M,eatPlan:MM,bubbleText:om,refreshBubble:bM,nextPlan:zr,hiddenPlan:Kf,lockCopy:im,lineCost:Oa,trainLine:Al,branchGate:jf,fundRate:Qf,fundCap:ih,service:{base:nh,cap:Bl,onDuty:wr,reserve:Hl,sync:Er},tempMult:Ss,perServing:Fa,econ:Tr,roi:Ar,paths:lc,order:em,goals:Xo};setInterval(()=>{if(document.hidden||Zi||mkWorld?.sleeping)return;let n=am();n>(v.group.peakNetMin||0)&&(v.group.peakNetMin=n);let e=Qf();if(e>0)v.group.fund=Math.min(ih(),v.group.fund+e*5/60);},5e3);var SM=Fr;sc=function(){let n={v:3,team:team3?.data(),money:+q.toFixed(5),served:kt,earnedTotal:Kn,upgradesDone:ln,popularity:+dt.toFixed(2),stations:re.map(e=>({id:e.id,unlocked:e.unlocked,chefHired:!!e.chefHired,step:e.step,hidden:e.hidden,cycle:e.cycle,legacy61:!!e.legacy61,spdLvl:e.spdLvl,qualLvl:e.qualLvl,sold:e.sold||0,equip:e.equip||0,mastery:e.mastery,chefStage:e.chefStage,morale:e.morale,trait:e.trait})),waiters:$e.length,serviceCount:v.serviceCount,waiterTrain:Ft,chefTrain:tn,expansionLv:He,managerLv:an,managerOn:Vt,checkinClaimed:Ci,goalClaimed:bn,milestoneIdx:Di,outfitIdx:Va,ownedOutfits:[...Hn],ownedThemes:[...Vn],themeIdx:Cs,decor:Ko(),ads:Object.fromEntries(ci.map(e=>[e.id,[Math.max(0,Math.ceil((zt[e.id].endsAt-Date.now())/1e3)),Math.max(0,Math.ceil((zt[e.id].cdUntil-Date.now())/1e3))]])),P:{...v,collection:[...v.collection]}};return"MKSAVE3."+btoa(unescape(encodeURIComponent(JSON.stringify(n))))};Fr=function(n){try{let e=(n||"").trim();if(e.startsWith("MKSAVE1.")||e.startsWith("MKSAVE2.")){let r=SM(n);return r.ok&&(re.forEach(a=>{let o=yn[a.idx].length;a.id==="milktea"&&(a.evoStep||0)>6?(a.step=6,a.hidden=Math.min(2,a.evoStep-6)):(a.step=xe(Math.round((a.evoStep||0)/Math.max(1,o-1)*6),0,6),a.hidden=0),a.spdLvl=xe((a.chefLvl||1)-1,0,19),a.qualLvl=xe((a.chefLvl||1)-1,0,12),a.sold=a.sold||0,a.equip=a.equip||0,Ks(a)}),He=xe(He,0,7),v.serviceCount===void 0&&(v.serviceCount=Math.max(0,$e.length-2)),v.group||(v.group={fund:0,stage:0,sealed:[],prestiges:v.city||0,peakNetMin:0}),Er(),team3.load(null,legacy3()),St()),r}if(!e.startsWith("MKSAVE3."))return{ok:!1,why:"唔係存檔碼"};let t=JSON.parse(decodeURIComponent(escape(atob(e.slice(8)))));if(!t||t.v!==3||!Array.isArray(t.stations)||![14,17].includes(t.stations.length))return{ok:!1,why:"存檔碼損壞"};re.forEach((o,a)=>{let r=t.stations[a];r=r&&typeof r=="object"?r:{},o.unlocked=o.id==="milktea"?!0:!!r.unlocked,o.chefHired=!!r.chefHired,o.step=oe(r.step,0,6),o.hidden=oe(r.hidden,0,o.id==="milktea"?2:0),o.cycle=oe(r.cycle,1,20,1),o.legacy61=o.cycle>1&&r.legacy61!==false,o.spdLvl=oe(r.spdLvl,0,19),o.qualLvl=oe(r.qualLvl,0,12),o.sold=oe(r.sold,0,1e7),o.equip=oe(r.equip,0,3),o.mastery=oe(r.mastery,0,1e5),o.chefStage=oe(r.chefStage,0,3),o.morale=oe(r.morale,0,100,70),o.trait=oe(r.trait,0,3,o.trait),o.chef&&(o.chef.group.visible=o.unlocked&&o.chefHired),Ks(o)});let i=t.P&&typeof t.P=="object"&&!Array.isArray(t.P)?t.P:{};v.rep=Pt(i.rep,0,100,55),v.reno=Array.from({length:6},(r,a)=>oe(Array.isArray(i.reno)?i.reno[a]:0,0,3)),v.regulars=Array.from({length:8},(r,a)=>oe(Array.isArray(i.regulars)?i.regulars[a]:0,0,9999)),v.special=oe(i.special,0,re.length-1),v.specialClaimed=!!i.specialClaimed,v.eventDone=oe(i.eventDone,0,1e6),v.eventReadyAt=Pt(i.eventReadyAt,0,Date.now()+6e4),v.ach=Gi(i.ach,xs.length),v.collection=new Set((Array.isArray(i.collection)?i.collection:[]).filter(r=>typeof r=="string"&&/^(1[0-3]|[0-9]):[0-8]$/.test(r)).slice(0,200)),re.forEach(r=>v.collection.add(r.idx+":"+r.evoStep)),v.checkinDay=oe(i.checkinDay,0,7),v.shopOwned=Gi(i.shopOwned,Vo.length),v.passPts=oe(i.passPts,0,1e6),v.passClaimed=Gi(i.passClaimed,5),v.vipSpend=oe(i.vipSpend,0,1e6),v.tokens=oe(i.tokens,0,99),v.boostUntil=Pt(i.boostUntil,0,Date.now()+72e5),v.rushUntil=Pt(i.rushUntil,0,Date.now()+36e5),v.stars=oe(i.stars,0,1e4),v.city=oe(i.city,0,9),v.runEarn=Pt(i.runEarn,0,1e9),v.managers=Gi(i.managers,yr.length),v.autoLv=oe(i.autoLv,0,5),v.autoXp=oe(i.autoXp,0,1e6),v.autoSubUntil=Pt(i.autoSubUntil,0,Date.now()+366*864e5),v.autoSpent=Pt(i.autoSpent,0,1e9),v.autoSalaryPaid=Pt(i.autoSalaryPaid,0,1e9),v.delivery=null,v.challenge=null,v.deliveryDone=oe(i.deliveryDone,0,1e6),v.rd=Gi(i.rd,Go.length),v.tree=oe(i.tree,0,5),v.socks=oe(i.socks,0,1e6),v.wagePaid=Pt(i.wagePaid,0,1e9),v.reserveOn=i.reserveOn!==!1,v.regularVisits=oe(i.regularVisits,0,1e6);v.chefDebt=Pt(i.chefDebt,0,1e8);v.accrued3=Pt(i.accrued3,0,1e6);clear3();team3.load(t.team,legacy3());let s=i.group&&typeof i.group=="object"?i.group:{};return v.group={fund:Pt(s.fund,0,6e5),stage:oe(s.stage,0,3),prestiges:oe(s.prestiges,0,99),peakNetMin:Pt(s.peakNetMin,0,9e3),sealed:(Array.isArray(s.sealed)?s.sealed:[]).slice(0,12).map(r=>({city:Wo.some(a=>a[0]===(r&&r.city))?r.city:"旺角",baseline:Pt(r&&r.baseline,0,9e3),stalls:oe(r&&r.stalls,0,re.length),stars:oe(r&&r.stars,0,1e3)}))},kt=oe(t.served,0,1e7),Kn=oe(t.earnedTotal,0,1e9),ln=oe(t.upgradesDone,0,1e6),Ft=oe(t.waiterTrain,0,19),tn=oe(t.chefTrain,0,5),He=oe(t.expansionLv,0,7),an=oe(t.managerLv,0,2),v.serviceCount=oe(t.serviceCount,0,6,1),Vt=!!t.managerOn&&(an>0||v.autoLv>0),Er(),Ci=!!t.checkinClaimed,Object.assign(bn,Jf(t.goalClaimed)),Di=oe(t.milestoneIdx,0,Yo.length),Hn.clear(),La(t.ownedOutfits).forEach(r=>Hn.add(r)),Vn.clear(),La(t.ownedThemes).forEach(r=>Vn.add(r)),mkLoadFloor(t.decor),ci.forEach(r=>{let a=t.ads&&Array.isArray(t.ads[r.id])?t.ads[r.id]:[0,0],o=oe(a[0],0,r.dur*2),c=oe(a[1],0,r.dur*2+r.cd);zt[r.id].endsAt=o?Date.now()+o*1e3:0,zt[r.id].cdUntil=c?Date.now()+c*1e3:0}),Cs=oe(t.themeIdx,0,3),nc(oe(t.outfitIdx,0,3)),re.forEach(r=>r.openedAt=r.unlocked?nn:null),Zo(Pt(t.popularity,0,100)),si.length=0,tt(Pt(t.money,0,1e12,500)),Ui(),St(),Es(),{ok:!0}}catch{return{ok:!1,why:"存檔碼損壞"}}};Object.assign(window.__proto3d,{upgradeStation:Pi,upgradeAction:ic,upgradeCost:Gn,cookFactor:Ga,exportSaveCode:sc,importSaveCode:Fr,parityAction:Js,paritySections:Na,managerReserve:Ts,wagePerSec:Ur,qualityPoints:At,paymentCalc:Qs,cp25:window.__cp25,evoCost:n=>zr(n).cost});window.__proto3d.econ={roiRanking:Qi,roiRecommendation:Ya,stationEcon:qa,systemModel:$i,demandPerMin:Wa,trailingStation:Xa,expectedDish:ri,cookSecondsFor:Or,qualityPointsFor:Ii,chefWagePerMin:Li,doRoiAction:cc};Object.assign(window.__cp17,{qualityPoints:At,paymentCalc:Qs,roiRanking:Qi,roiRecommendation:Ya,stationEcon:qa,systemModel:$i,demandPerMin:Wa,expectedDish:ri,cookSecondsFor:Or,qualityPointsFor:Ii,chefWagePerMin:Li,popularityFlow:Ri});Object.assign(window.__parity,{qualityPoints:At,paymentCalc:Qs});var team3,desk3,chefModels3,shift3=0;
function station3(k){return re.find(s=>s.id===k)}
function legacy3(){return re.filter(s=>s.chefHired&&s.unlocked).map(s=>({id:s.order,post:s.id,xp:s.mastery,level:1+Math.max(s.spdLvl||0,s.qualLvl||0)}))}
function sync3(k,p,lv){
const s=station3(k);if(!s)return;
const redraw=s.chefHired!==!!p||s.chefLvl!==lv||s.cat!==p?.id;
s.cat=p?.id;s.chefHired=!!p;s.mastery=p?.xp||0;s.spdLvl=Math.max(0,lv-1);
s.qualLvl=Math.min(12,s.spdLvl);s.chefStage=Math.min(3,p?.rank||0);
s.chefLvl=lv||1;s.trait=-1;s.morale=70;
if(redraw&&s.chef)dress3(s,p);
if(redraw&&s.label)hi(s)
}
function after3(k,id,action,count=1){if(crew70?.enabled())crew70.syncJobs();
const s=station3(k);
if(s?.chefHired){if(s.idx===0)Dn(1);if(s.idx===2)Dn(3)}
if(action==='promote'){ln+=count;v.passPts+=5*count}
gt(action==='hire'?'hire':'upgrade');St();Ui();store3()
}
function offer3(n,auto=false){
if(!n?.unlocked)return false;
if(auto)return fill3(n);
desk3?.show(n.id,crew70?.enabled()&&!crew70.room()&&!team3.at(n.id)?'list':undefined);return false
}
function boost3(s){
return team3?team3.effects(s.id,team3.at(s.id),In.filter(a=>a.type==='serve'&&a.station===s&&!a.snap?.cooked).length):{speed:1,quality:0,draw:1}
}
function bill3(seconds){
if(!team3||document.hidden||!kt)return;
v.accrued3=(v.accrued3||0)+hands65.payroll(seconds,Ur())*seconds;
shift3+=seconds;
if(shift3<5-1e-7)return;
shift3=Math.max(0,shift3-5);
const due=v.accrued3+(v.chefDebt||0);v.accrued3=0;
const paid=Math.max(0,Math.min(q,due));
v.chefDebt=Math.max(0,due-paid);
if(paid>0){tt(q-paid);v.wagePaid+=paid;mkWorld?.paidWages(paid)}
}
function store3(){mkWorld?.save()}
function mkTeamList(){desk3.show(null,'list')}
function mkAssignment(key,site){
const s=station3(key),r=site===mkWorld.current?null:mkWorld.menuAt(site,key);
const name=r?lc[key][r.hidden>0?6+r.hidden:r.step][0]+(r.cycle>1?' Lv.'+r.cycle:''):s.name;
return mkIcon({idx:s.idx,id:key,name})+name+' · '+mkFoodType(key);
}
var crew70;
function setup70(){
 return createKitchen70({
  team:team3,stations:re,hands:hands65,world:()=>mkWorld,lesson:()=>mkTutor.active(),
  runners:()=>$e,tables:()=>cn.length,servers:()=>$e.length,paid:()=>v.serviceCount||0,staffed:wr,spare:Hl,
  tell:X,spend:n=>tt(q-n),cash:()=>q,time:()=>nn,floorSync:Er,
  changed(){St();Ui();mkFlow.invalidate()},tempo:()=>Yl()?.8:1,
  jobs:()=>In,seconds:(s,t,h)=>mkLookTime(s)*mkCookSeconds(s,t,h&&!(v.chefDebt>Math.max(20,Ur()*30))),
  start:mkStart,done:mkDone,x:p=>chefModels3.get(p.id)?.group.position.x??station3(p.post).cookX,
  cheer71(j){Un('全枱小費 +'+(j.cust.terms.lead72?30:25)+'%',j.table.x,2.65,j.table.z,'#995100')},rework71(s){Un('補火 +1.5秒',s.x,2.55,-5.9,'#b45309')},batch(s,n){Un(n+' 份同煮',s.x,2.55,-5.9,'#b45309')},
  gold(){if(goldHint64)return;for(const s of re)if(s.busy&&gold64(s,K0(s))){goldHint64=true;X('撳金色秒數，即刻出餐！');break}},
  walk(p,s,dt,work){
   const m=chefModels3.get(p.id)?.group;if(!m)return;
   const pos=m.position,d=s.cookX-pos.x,walk=Math.abs(d)>.035;
   pos.x+=Math.sign(d)*Math.min(Math.abs(d),dt*6.5);
   const lane=walk?s.cookZ-.28-(p.id%2)*.27:s.cookZ;
   pos.z+=Math.sign(lane-pos.z)*Math.min(Math.abs(lane-pos.z),dt*3.8);
   m.rotation.y=walk?Math.sign(d)*1.15:0;
   m.userData.mode70=walk?'walk':work?'cook':'idle'
  },price:s=>mkWorld.policy521().price*s.price*th(s,{noTemp:true})/(1+Ra())/(s.idx===v.special?1.05:1),special:s=>s.idx===v.special?1.65:1,icon:mkIcon,money:mkDollars,hr:()=>Ur()*60
 })
}

function init3(){
chefModels3=new Map();for(const s of re)s.original3=s.chef;
team3=createMeowTeam({ownerShift:hands65.local,pool:()=>crew70?.local()?crew70:null,site:()=>mkWorld?.current??0,open:k=>station3(k)?.unlocked,spend:amt=>{if(!mkAmount(amt)||q<amt)return false;tt(q-amt);return true},now:()=>Date.now(),mirror:sync3,message:X});
team3.load(null,legacy3());
const host={site:()=>mkWorld?.current??0,income:()=>nn>=90&&si.length?Rr()*(mkWorld?.retained()??1):null,cash:()=>q,open:k=>station3(k)?.unlocked,label:k=>station3(k).name,pool:()=>crew70?.local()?crew70:null,discount:()=>(crew70?.payFactor()??1)*(v.group.stage>=2?.95:1),
seconds:k=>on(station3(k)),debt:()=>v.chefDebt||0,total:()=>Ur()*60,after:after3,notice:X};
host.branch=i=>MKRules.sites[i].name;
host.food=mkAssignment;
host.enter=()=>ui(null,'chefs');
host.sheet72=k=>{de('upgradePanel').classList.remove('show');business60.show(k)};
host.panel=de('upgradePanel');
host.banner=(title,subtitle,balance)=>{
de('upTitle').textContent=title;
de('upSub').textContent=subtitle;
de('upMoney').textContent=balance;
de('upRecommend').style.display='none';
de('upTabs').querySelector('[data-uptab="daily"]').classList.toggle('mk-pending',b0()>0);
};
desk3=meowDesk(team3,host);
window.meow={team:team3,desk:desk3,host};
const tab=document.querySelector('[data-uptab="chefs"]');if(tab){tab.textContent='🐾 招聘中心';tab.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();mkTeamList()},true)}
Object.assign(window.__proto3d,{hireChef:offer3,chefHireCost:Tt});
Object.assign(window.__cp17,{hireChef:offer3,chefHireCost:Tt,managerHire:limit=>{const s=re.find(r=>r.unlocked&&mkWorld.onSale(r)&&!r.chefHired&&q>=limit+team3.price());return s?fill3(s):false}});
}

function dress3(s,p){

if(s.chef.group.userData.post===s.id||s.chef.group.userData.post==null){
s.chef.group.visible=false;K.remove(s.chef.group)
}
if(!p){s.chef=s.original3;f0[s.idx]=s.chef;s.chef.group.visible=false;return}
const c=team3.cats[p.id],colors=[0x188371,0xc55437,0x345590,0x8f4636,0xaa5791];
let char=chefModels3.get(p.id);
if(!char){
char=Ha({fur:parseInt(c.fur.slice(1),16),outfit:colors[c.team],hat:'chef',hatColor:colors[c.team],scarf:colors[c.team],stripes:p.id%3===0,spot:p.id%4===0?'rgba(116,63,22,.45)':null,glasses:c.skill===5,eyeL:Vp[p.id%Vp.length],mouth:p.id%3===0?'open':p.id%3===1?'smile':'cat',scale:.56});
chefModels3.set(p.id,char);
}
if(!crew70?.enabled()||char.group.userData.post!==s.id){
char.group.position.set(s.cookX,1.02,s.cookZ);char.group.rotation.y=0;char.group.userData.mode70='idle'}
char.group.userData.post=s.id;char.group.userData.cat=c.id;
char.group.traverse(o=>{if(o.isMesh){o.userData.station=s;o.userData.worker70=c.id}});
K.add(char.group);char.group.visible=s.unlocked;
s.chef=char;f0[s.idx]=char;
}
function fill3(s){if(crew70?.local()&&!crew70.room())return false;
if(!s?.unlocked||team3.at(s.id)||document.querySelector('#upgradePanel.show.mk-crew'))return false;
const list=team3.roll().filter(i=>!crew70?.enabled()||team3.market71.stars(i)<4),id=list.find(i=>team3.match(i,s.id))??list[0];
if(id==null)return false;
if(!team3.hire(s.id,id))return false;
v.autoXp++;X('管家聘請咗'+team3.cats[id].name+' · '+s.name);after3(s.id,id,'hire');return true
}
function clear3(){

In.length=0;
mkWipeBookings();for(const g of Xs){K.remove(g.char.group);mkReleaseMesh(g.char.group);if(g.bubble){K.remove(g.bubble);g.bubble.material.dispose()}}
Xs.length=0;
for(const w of $e){
w.path=[];w.cb=null;w.task=null;w.state='idle';w.cooking=false;w.cookT=0;
if(w.food){w.tray.remove(w.food);w.food=null}w.tray.visible=false;
}
for(const t of cn){
if(t.dirty)K.remove(t.dirty);if(t.food)K.remove(t.food);
for(const f of t.foods||[])K.remove(f);
Object.assign(t,{dirty:null,food:null,foods:[],customer:null,state:'free'});
}
for(const s of re){s.busy=0;if(s.bar)s.bar.visible=false}
shift3=0;bf=.15;
}

const mkDistrict=(()=>{
const rows=[
['街坊早市','朝早多單人客，留位畀街坊搭枱。',[1,1,1,1]],
['寫字樓午市','午市 94% 一兩人客，等位只等 20 秒。備好飲品配餐。',[.98,1.38,.93,.74],[66,28,4,2],[0,1,4,11],.1,.85],
['海旁旅行團','下午茶同晚市六成四人或以上，預留拼枱。',[.74,.95,1.2,1.13],[12,17,11,24,11,14,4,7],[3,8,9,10],.58,.48],
['河畔家庭客','晚市三四人多，備卡位。',[.95,.87,1,1.3],[8,16,27,31,9,6,2,1],[2,3,7,10],.44,.26],
['舊墟早茶','早餐多包點熱飲。',[1.34,.96,.91,.78],[52,38,6,4],[0,2,3],.9,.72],
['工廈飯鐘','午晚市大枱熱食。',[.77,1.31,.63,1.25],[12,19,16,24,10,11,3,5],[5,6,7,13],.04,.79],
['晨運小聚','早餐下午茶多輕食。',[1.19,.87,1.14,.91],[36,56,6,2],[1,2,9,10],.8,.86],
['購物夜市','晚市多粉麵配飲品。',[.71,1.04,.98,1.39],[15,34,30,13,4,2,1,1],[1,4,5,12],.13,.87],
['碼頭船客','午晚市四成五至八人客。',[.69,1.14,.83,1.19],[10,17,13,20,9,13,7,11],[5,6,12,13],.09,.64],
['海景下午茶','下午茶多甜點雙人客。',[.8,.98,1.43,.94],[15,51,16,11,3,2,1,1],[1,3,8,9],.95,.92]];
const r=i=>rows[i]||rows[0],pace=(i,k)=>r(i)[2][['breakfast','lunch','tea','dinner'].indexOf(k)]||1,average=i=>r(i)[2].reduce((a,b)=>a+b)/4,peak=(i,k)=>pace(i,k)>=1.1?r(i):null;
return {name:i=>r(i)[0],tip:i=>r(i)[1],pace,average,peak};
})();globalThis.mkDemand=(()=>{
const names={breakfast:'早餐',lunch:'午餐',tea:'下午茶',dinner:'晚餐'};
const keys=Object.keys(names);

const odds={
breakfast:[600,280,70,30,10,10,0,0],
lunch:[420,310,130,90,20,20,5,5],
tea:[350,390,130,80,20,20,5,5],
dinner:[180,300,180,190,60,50,20,20]
};
const drinks=new Set(['milktea','coffee','redbean']);
const sides=new Set(['pinebun','eggtart','dessert','frenchtoast']);
const share=[0,0,.20,.60,1.20,1.80,2.40,3.08,4];
function period(seconds=0){return keys[Math.floor(Math.max(0,seconds)/180)%4]}
function sample(key){const a=mkDistrict.peak(mkWorld?.current,key);if(a){let n=100*Math.random();return 1+a[3].findIndex(w=>(n-=w)<0)}
let roll=Math.random()*1000,size=1;
for(const value of odds[key]||odds.breakfast){if(roll<value)return size;roll-=value;size++}
return 8;
}
function order(party,unlocked,rush,special,weight,key,type,load){const market=mkHome67()?dayView67().r:null;const area=mkDistrict.peak(mkWorld?.current,key);
if(!unlocked.length)return [];
const n=Math.max(1,Math.min(8,Math.floor(party)||1)),items=[];
const cups=[],light=[],mains=[],weights=new Map(),queued=new Map();
for(const s of unlocked){
(drinks.has(s.id)?cups:sides.has(s.id)?light:mains).push(s);
queued.set(s,load?.(s)||0);
weights.set(s,(market?.fav.includes(s.idx)?1.65:area?.[4].includes(s.idx)?1.9:1)*(Number(weight?.(s))||1)*(special>=0&&s.idx===special?2.2:1));
}
function add(pool){

const mass=pool.map(s=>weights.get(s)*(items.includes(s)?.55:1)/(load?1+Math.max(0,queued.get(s)-1)*.65:1));
let roll=Math.random()*mass.reduce((sum,w)=>sum+w,0);
for(let i=0;i<pool.length;i++)if((roll-=mass[i])<0){const s=pool[i];queued.set(s,queued.get(s)+1);return items.push(s)}
items.push(pool[0]);
}
if(!mains.length&&!light.length){
for(let i=0;i<n;i++)add(cups);
return items;
}
const kid=n>=3&&Math.random()<(key==='dinner'?.35:.12);
const snacks=area?.[5]??{breakfast:.55,lunch:.12,tea:.78,dinner:.11}[key]??.25;
const drinkChance=Math.min(1,(!mains.length&&light.length>=2?2.04:2.4)*cups.length/unlocked.length);
for(let i=0;i<n;i++){
const child=kid&&i===n-1;if(area&&cups.length&&Math.random()<area[6]){add(!mains.length||light.length&&Math.random()<snacks?light:mains);add(cups);continue;}

if(!mains.length&&cups.length&&Math.random()<(light.length===1?.50:.35)){
add(Math.random()<(light.length===1?.72:.55)?cups:light);continue;
}


let bias=0;
if(load&&light.length&&mains.length){
const lag=Math.min(...mains.map(s=>queued.get(s)))-Math.min(...light.map(s=>queued.get(s)));
bias=Math.min(.78,Math.max(0,lag-1)*.24);
}
add(!mains.length||light.length&&(child||Math.random()<snacks+bias*(1-snacks))?light:mains);
if(Math.random()<(child?.55:(market?.second??.98))){
const side=light.filter(s=>s!==items[items.length-1]);
if(cups.length&&(!side.length||Math.random()<drinkChance*(market?.cup??1)))add(cups);
else if(side.length)add(side);
}
}


if(n>1&&light.length){
const slots=Math.ceil(n/2)+1;
const factor={breakfast:.84,lunch:.70,tea:1.22,dinner:1.24}[key]??1;
const chance=(share[n]*factor*(mains.length?1:.76)+(type==='booth'?.16:0)+(rush?.12:0))/slots;
for(let i=0;i<slots;i++)if(Math.random()<chance)add(light);
}
return items;
}

function profile(max,menu,capacity){
let fit=0,total=0;
for(const mix of Object.keys(odds).map(k=>{const i=mkWorld?.current,r=mkDistrict.peak(i,k);return odds[k].map((w,j)=>(r?(r[3][j]||0)*10:w)*mkDistrict.pace(i,k)/mkDistrict.average(i))}))for(let i=0;i<max;i++){
fit+=mix[i]/4000;total+=mix[i]*(i+1)/4000;
}
const size=total/(fit||1);
const bakery=menu.filter(s=>sides.has(s.id)).length;
const only=menu.every(s=>drinks.has(s.id));
const lite=menu.every(s=>drinks.has(s.id)||sides.has(s.id));
const items=only?size:size*(lite?bakery===1?1.5:1.65:1.98)+(bakery?Math.max(0,size-1)*.25:0);
return {fit:Math.min(1,fit),items,cycle:Math.max(28,33+items*4-Math.min(5,capacity))};
}
return {names,period,sample,order,profile};
})();

function mkJoins(a,b){
if(a.type!=='wood'||b.type!=='wood'||(a.rot%2)!==(b.rot%2))return false;
const u=a.rot%2?'z':'x',v=u==='x'?'z':'x';
return Math.abs(a[u]-b[u])<=2.65&&Math.abs(a[v]-b[v])<=.35;
}
function mkChairCount(t){return dn[t.type].capacity}
function mkClusters(tables,size){
const out=[];
for(const t of tables){
if(size===1){out.push([t]);continue}
if(t.type!=='wood')continue;
const u=t.rot%2?'z':'x',chain=[t];
while(chain.length<size){
const last=chain.at(-1),next=tables.find(b=>b[u]>last[u]&&mkJoins(last,b));
if(!next)break;
chain.push(next);
}
if(chain.length===size)out.push(chain);
}
return out;
}
function mkDiningEstimate(menu){
const seats=cn.map(t=>mkChairCount(t)),single=Math.max(0,...seats);
let size=single;
for(let i=4;i>=2&&i*2>single;i--)if(mkClusters(cn,i).length){size=2*i;break}
return mkDemand.profile(size,menu,seats.reduce((a,b)=>a+b,0)/Math.max(1,seats.length));
}
function mkOptions(tables,n,share,preferred){
const opts=[];
for(const t of tables){
const max=mkChairCount(t),b=t.book||[];
if(max<n||b.length&&(b.length>=2||!share||t.type==='booth'||!b[0].share||b[0].state==='dirty'||b[0].places.length!==1))continue;
const used=new Set(b.flatMap(a=>a.places[0].slots));
const slots=Array.from({length:max},(_,i)=>i).filter(j=>!used.has(j));
if(slots.length<n)continue;

const link=t.type==='wood'&&tables.some(u=>u!==t&&!u.book?.length&&mkJoins(u,t));
const cost=(slots.length-n)*10+(b.length?-2:0)+(link?1:0)+(t.type==='booth'?(n<3?4:-1):0);
opts.push({cost,places:[{t,slots:slots.slice(0,n)}]});
}
if(n>2){
for(const row of mkClusters(tables.filter(t=>!t.book?.length),Math.ceil(n/2))){
opts.push({cost:(n%2)*10+3,places:row.map((t,i)=>({t,slots:i*2+1<n?[0,1]:[0]}))});
}
}
if(preferred)for(const opt of opts)if(opt.places[0].t.id===preferred)opt.cost-=1000;
return opts.sort((a,b)=>a.cost-b.cost);
}
function mkAllocate(items,rows){
const list=items.filter(a=>dn[a.type].seat).map((a,i)=>({...a,index:i,book:[]}));
if(!list.length)return null;
const jobs=rows.map((o,i)=>({o,i})).sort((a,b)=>b.o.party-a.o.party||Number(a.o.share)-Number(b.o.share));
const res=[];let budget=1600;
function attempt(i){
if(i===jobs.length)return true;
if(--budget<0)return false;
const {o,i:index}=jobs[i];
for(const choice of mkOptions(list,o.party,o.share,cn[o.seat]?.decorId)){
const entry={share:o.share,places:choice.places};
for(const p of entry.places)p.t.book.push(entry);
res[index]=entry.places.map(p=>({seat:p.t.index,slots:p.slots}));
if(attempt(i+1))return true;
for(const p of entry.places)p.t.book.pop();
if(budget<0)break;
}
return false;
}
return attempt(0)?res:null;
}
function mkLiveRows(){
return Xs.filter(g=>g.state!=='leave'&&g.table?.customer===g).map(g=>({seat:cn.indexOf(g.table.places[0].t),party:g.party,share:g.table.share}));
}
function mkSeatIssue(items){
const rows=mkLiveRows();
if(!rows.length)return '';
return mkAllocate(items,rows)?'':'未夠位安置 '+rows.length+' 組客（最大組 '+Math.max(...rows.map(r=>r.party))+' 人），請加大枱或拼木枱。';
}
function mkSyncSeat(t){
const first=t.book?.find(k=>k.state==='reserved');
t.customer=first?.customer||null;
t.state=first?'reserved':t.book?.length?'dirty':'free';
}
function mkTicket(places,share){
const {t,slots}=places[0];
const a={type:t.type,places,share,servePos:t.servePos,state:'reserved',seat:mkSeatPoint(t.type,t.x,t.z,t.rot,slots[0]),x:t.x,z:t.z,id:t.id};
for(const p of places){(p.t.book??=[]).push(a);mkSyncSeat(p.t)}
return a;
}
function mkTableName(t){
const row=t.places.map(p=>cn.indexOf(p.t)+1);
if(row.length>1)return row.join('+')+' 拼枱';
const a=t.places[0].t;
return row[0]+' 號枱'+(a.book?.length>1?' · 搭枱 '+(a.book.indexOf(t)?'B':'A'):'');
}
function mkPatience(n){return n>=7?72:n>4?51:n>=3?39:34}
function mkWaited(g){return Math.floor(Math.max(0,(g.patience||mkPatience(g.n))-g.ttl)+1e-6)}
function mkArrival(retry){if(mkWorld&&(mkWorld.here522().mode60==='ship'||mkWorld.here522().pending60))return null;
if(!window.mkDemand||!mkWorld||mkTutor.wait())return null;
const l=mkWorld.lesson,key=mkWorld.period,door=mkWorld.door;
const guided=window.mkSlot==='cases'||l&&!l.skip&&!l.done&&(!l.first&&!l.paid||!l.combo&&!l.tasting&&re[2].unlocked);
const mk=mkHome67()&&!guided?dayView67():null;
if(!retry&&!mk?.rest&&door.length<(mk?mkDay67.cap:12)){
const n=guided?1:fine60.party(mkDemand.sample(key)),share=!fine60.active()&&!guided&&n<=4&&Math.random()<(key==='dinner'?.48:.72);
const possible=cn.some(t=>mkChairCount(t)>=n)||n>2&&mkClusters(cn,Math.ceil(n/2)).length;
if(possible){
const entry={n,share,ttl:mkPatience(n)};if(mk)entry.ttl=entry.patience=mkDay67.patience(mk,n);if(mkWorld.current===1&&key==='lunch'&&n<=2)entry.ttl=entry.patience=20;
if(n>=7&&!mk){const next=door.findIndex(p=>p.n<n);door.splice(next<0?door.length:next,0,entry)}
else door.push(entry);
mkHostEvent('new',n);
}else mkHostEvent('oversize',n);
}
if(!door.length)return null;
const {choice,i}=mkDoorPlan(door);if(!choice)return null;
const {n,share}=door[i],t=mkTicket(choice.places,share);
mkHostEvent('in',n);
t.party=n;door.splice(i,1);return t;
}
function mkBestSeat(options){
if(!options.length)return;
const m=mkWalkMap??=mkWalkBuild();
let best=null,rank=Infinity;
for(const option of options){
if(best&&option.cost>best.cost&&rank<100)break;
const places=option.places;
for(const a of places.length>1?[places[0],places.at(-1)]:[places[0]]){
const t=a.t;
const used=new Set((t.book||[]).flatMap(p=>p.places.filter(b=>b.t===t).flatMap(b=>b.slots)));
for(let k=0;k<mkChairCount(t);k++){
if(used.has(k))continue;
const side=m.seatSide(t,k),value=(side.screened?1000:0)+side.cost;
if(value>=rank)continue;
const slots=[k,...a.slots.filter(x=>x!==k)].slice(0,a.slots.length);
const row=(a===places[0]?places:places.slice().reverse()).map(p=>p===a?{t,slots}:p);
best={cost:option.cost,places:row};rank=value;
}
}
if(rank<100)break;
}
return best||options[0];
}
function mkDoorPlan(door){
if(!door.length)return {reason:'empty'};
const lines=re.filter(mkWorld.onSale);
const waiting=Xs.reduce((sum,g)=>sum+(g.state==='leave'?0:g.items.length-g.servedCount),0);
const load=Math.min(lines.length*1.9+1,$e.length*2.3+2);

if(waiting>=load)return {reason:'load',waiting};
let open=cn,reserved=false;
for(let i=0;i<door.length;i++){
const {n,share}=door[i];
const choice=mkBestSeat(fine60.seats(mkOptions(open,n,share)));
if(choice){
if(waiting>0&&n>=4&&waiting>load*.66){if(mkHome67()&&mkWaited(door[i])<12)continue;return {reason:'large',waiting}};
return {choice,i,waiting};
}


if(!reserved&&n>=3){
const single=open.filter(t=>mkChairCount(t)>=n).sort((a,b)=>mkChairCount(a)-mkChairCount(b)||(a.book?.length||0)-(b.book?.length||0));
const row=single.length?[single[0]]:mkClusters(open,Math.ceil(n/2))[0];
if(row){open=open.filter(t=>!row.includes(t));reserved=true}
}
}
return {reason:'seat',waiting};
}
function mkSetGuest(a,g){if(g.f60&&g.terms)g.terms.f60=g.f60;
a.customer=g;
for(const p of a.places)mkSyncSeat(p.t);
}
function mkClearSeat(a){
a.state='free';a.customer=null;
for(const p of a.places){p.t.book=p.t.book.filter(k=>k!==a);mkSyncSeat(p.t)}
}
function mkDropGroup(a){mkBridge(a,false);
if(a.extras){K.remove(a.extras);mkReleaseMesh(a.extras);a.extras=null}
}
function mkEndParty(a){
a.state='dirty';mkDropGroup(a);
for(const p of a.places)mkSyncSeat(p.t);
}
function mkGather(g){
const a=g.table;
if(a.extras)return;
let j=0;
const group=a.extras=new Se;K.add(group);fine60.dress(g,group);
for(const [i,{t,slots}] of a.places.entries()){
if(i){
const prev=a.places[i-1].t;
I(group,t.rot%2?1.32:Math.abs(t.x-prev.x)-1.66,.09,t.rot%2?Math.abs(t.z-prev.z)-1.66:1.32,(prev.x+t.x)/2,.98,(prev.z+t.z)/2,0xe6a55e);
}
for(const slot of slots){
if(!j++)continue;
const pt=mkSeatPoint(t.type,t.x,t.z,t.rot,slot);
const cat=Ha({...$p[(g.look+j)%$p.length],scale:.49});
cat.group.rotation.y=Math.atan2(t.x-pt.x,t.z-pt.z);cat.group.position.set(pt.x,.53,pt.z);
Si(cat,0,'sit');group.add(cat.group);
}
}
mkBridge(a,true);
}
function mkReleaseMesh(group){
group.traverse(m=>{if(m.isMesh&&!js.has(m.geometry))m.geometry.dispose()});
}
function mkWipeBookings(){
const seen=new Set();
for(const t of cn){
for(const a of t.book||[])if(!seen.has(a)){
seen.add(a);mkDropGroup(a);
if(a.dirty){K.remove(a.dirty);mkReleaseMesh(a.dirty)}
for(const food of a.foods||[]){K.remove(food);mkReleaseMesh(food)}
}
t.book=[];
}
}
function mkReserveSaved(o){
const legacy=!o.places;
const data=legacy?[{seat:o.seat,slots:Array.from({length:Math.min(o.party,mkChairCount(cn[o.seat]))},(_,i)=>i)}]:o.places;
if(!Array.isArray(data)||!data.length||data.length>4||data[0].seat!==o.seat)throw Error('Bad reservation');
const seen=new Set();let count=0;
const places=data.map(({seat,slots},i)=>{
const t=cn[seat],b=t?.book||[];
if(!Number.isInteger(seat)||!t||seen.has(t)||!Array.isArray(slots)||!slots.length||new Set(slots).size!==slots.length||
slots.some(k=>!Number.isInteger(k)||k<0||k>=mkChairCount(t))||
i&&!mkJoins(cn[data[i-1].seat],t)||b.length&&(b.length>1||!o.share||!b[0].share||t.type==='booth'||data.length>1||
b[0].places.length>1||slots.some(k=>b[0].places[0].slots.includes(k))))throw Error('Seat conflict');
seen.add(t);count+=slots.length;return {t,slots};
});
if(count!==o.party&&!(count===2&&o.party===3&&places[0].t.type==='wood'&&(legacy||o.oldParty)))throw Error('Bad party size');
const a=mkTicket(places,!!o.share);a.oldParty=count!==o.party;return a;
}

function mkBacklog(){
const jobs=new Map();
for(const j of In)if(j.type==='serve'&&!j.snap?.cooked)jobs.set(j.station,(jobs.get(j.station)||0)+1);
for(const g of Xs)if(g.state==='enter')for(const s of g.items)jobs.set(s,(jobs.get(s)||0)+1);
return s=>(jobs.get(s)||0)/mkSlots(s);
}

const mkHostLogs=new WeakMap;
function mkHostLog(shop){
let data=mkHostLogs.get(shop);
if(!data){data={t:0,events:[]};mkHostLogs.set(shop,data)}
return data;
}
function mkHostTick(shop,sec){
const log=mkHostLog(shop);
log.t+=sec;
while(log.events.length&&log.events[0].at<=log.t-60)log.events.shift();
}
function mkHostEvent(type,n){
const log=mkWorld.frontLog;
log.events.push({type,n,at:log.t});
}
function mkHostCounts(){
const log=mkWorld.frontLog,counts={new:0,in:0,left:0,oversize:0};
for(const item of log.events)counts[item.type]+=item.n;
return {...counts,seconds:Math.min(60,Math.floor(log.t+1e-6)),total:counts.new+counts.oversize};
}
function mkHostAdvice(plan,door,dirty){
if(mkTutor.active()&&(mkTutor.hold()||mkTutor.wait()))return ['跟阿喵完成教學','呢一步會暫停迎客。閂咗接待處，跟提示繼續。'];
if(!cn.length)return ['未有枱可以招呼客人','去佈置擺返枱凳，先可以帶客入座。','frontLayout','佈置枱凳'];
if(!door.length){
if(mkHome67()&&dayView67().rest)return ['轉場整理中','暫停派籌，趁而家升級檔口。下一輪自動開市。','orders','下個時段'];
if(dirty&&!cn.some(t=>t.state==='free'))return ['等樓面執枱',dirty+' 張枱待清理，執好就可以再安排。','floor','睇樓面人手'];
const z=mkHostCounts();
if(z.oversize)return ['有大組客坐唔落','試吓並排擺同方向木枱，或者加長枱。','frontLayout','睇佈置'];
if(cn.every(t=>t.state!=='free'))return ['暫時冇人等位','所有枱都用緊，留意翻枱情況。','orders','睇即時餐單'];
return ['暫時冇人等位','想多啲人嚟？有空枱、出餐順先值得賣廣告。','frontPromo','睇推廣'];
}
if(plan.reason==='load'||plan.reason==='large'){
const scan=mkFlow.scan();
const hint=scan.blocked||scan.f.slow?'有餐等緊樓面，先睇送餐。':scan.k.slow?'先幫「'+scan.slowest.s.name+'」加速。':'包括入座中嘅預留餐。送完會再帶位。';
return [plan.reason==='large'?'等多幾份上枱先接大組客':'餐單積壓，暫緩帶位','仲有 '+plan.waiting+' 份未上枱。'+hint,'pace','睇出餐速度'];
}
if(plan.choice)return ['準備帶 '+door[plan.i].n+' 位入座','有合適枱位，接待會自動安排。','orders','睇即時餐單'];
if(dirty)return ['等樓面執枱',dirty+' 張枱待清理，執好就可以再安排。','floor','睇樓面人手'];
const biggest=Math.max(...door.map(p=>p.n));
return cn.some(t=>t.state==='free')?
['空枱未必啱人數','最大一組有 '+biggest+' 位。木枱可拼枱，卡位唔搭枱。','frontLayout','睇佈置']:
['等緊合適枱位','客人用完餐、樓面執好枱就可以再帶位。','orders','睇即時餐單'];
}
function mkHostPct(k){
const diff=+((k-1)*100).toFixed(1);
return (diff>0?'+':'')+diff+'%';
}
function mkHostPanel(C,action,store){
const door=C.door,counts=mkHostCounts(),plan=mkDoorPlan(door);
const sum=door.reduce((a,b)=>a+b.n,0),longest=Math.max(0,...door.map(mkWaited));
const dirty=cn.filter(t=>t.state==='dirty').length,free=cn.filter(t=>t.state==='free').length;
const [title,why,op,cta]=mkHostAdvice(plan,door,dirty);
const queue=door.slice(0,6).map(g=>'<span class="'+(g.ttl<=8?'urgent':'')+'">'+g.n+' 位<b>'+mkWaited(g)+' 秒</b></span>').join('');
const stat=(name,n)=>'<div><span>'+name+'</span><strong>'+n+'</strong> 位</div>';
return '<div class="mh-front">'+(mkHome67()?mkDay67.strip(dayView67(),Math.floor(dt)):'')+
'<div class="mk-bar"><h3>'+store.name+'</h3><b>'+(mkHome67()&&dayView67().rest?'轉場':mkDemand.names[C.period])+' · '+free+'／'+cn.length+' 張空枱</b></div>'+
'<article class="mh-turn"><div><strong>'+door.length+' 組等位</strong>　'+sum+' 位'+(door.length?' · 最耐 '+longest+' 秒':'')+'</div>'+
'<h3>'+title+'</h3><p>'+why+'</p>'+
(queue?'<div class="mh-line" aria-label="各組人數同已等時間">'+queue+'</div>'+(door.length>6?'<p>另有 '+(door.length-6)+' 組等位 · 即時餐單睇全部</p>':''):'')+
(op&&!mkTutor.active()?action(op,cta):'')+'</article>'+
'<article><div class="mk-bar"><h3>客流</h3><b>本店近 '+Math.max(1,counts.seconds)+' 秒</b></div>'+
'<div class="mh-count">'+stat('到店',counts.total)+stat('已帶位',counts.in)+stat('等唔切',counts.left)+'</div>'+
(counts.oversize?'<p>到店客人中有 '+counts.oversize+' 位因為冇合適枱型而未入隊。</p>':'')+
'<p>按人頭計，帶位包括之前排緊隊嘅客。'+(door.length>=(mkHome67()?mkDay67.cap:12)?'門口已滿 '+door.length+' 組，暫停派籌。':'')+'</p></article>'+
'<article class="mh-explain"><h3>名氣同口碑點影響客流？</h3>'+
'<div>名氣 '+Math.floor(dt)+'/100<b>客流 '+mkHostPct(Ri())+'</b></div><p>幾多人識你間店。開檔、做好服務同賣廣告都會提升名氣，滿分令來客頻率增加 80%。</p>'+
'<div>口碑 '+Math.round(v.rep)+'/100<b>客流 '+mkHostPct(1/rc())+'</b></div><p>客人點評你間店。55 分係客流基準，口碑亦影響餐價。快上餐、保持清潔有幫助。</p>'+
(Yi()>1?'<div>廣告生效中<b>客流 '+mkHostPct(Yi())+'</b></div>':'')+
'<p>以上影響來客頻率。實際坐到幾多位，仲要睇枱型同出餐速度。</p>'+
(mkTutor.active()?'':'<div class="mk-pair">'+action('frontPromo','推廣名氣','quiet')+action('orders','即時餐單','quiet')+'</div>')+'</article></div>';
}

function mkHostDesk(g,rail){
const desk=new Se;desk.position.set(2.54,0,rail+.66);g.add(desk);
const green=0x115343,teal=0x1c7463,brass=0xe8b359,wood=0x853b25,ivory=0xffefc9;
const box=(w,h,d,x,y,z,c)=>I(desk,w,h,d,x,y,z,c,{cast:false,rough:.65});
box(1.54,.16,.76,0,.13,0,wood);
box(1.43,.86,.7,0,.61,0,green);
for(let i=-5;i<=5;i++)box(.072,.7,.045,i*.12,.6,.36,teal);
for(const x of [-.69,.69])box(.055,.84,.058,x,.595,.355,brass);
for(const y of [.22,.98])box(1.52,.038,.778,0,y,0,brass);
box(1.72,.11,.94,0,1.054,0,wood);
box(1.66,.035,.884,0,1.126,0,0xc4763e);

box(.89,.044,.575,-.24,1.16,.02,green);
for(const x of [-.44,-.042]){
box(.37,.04,.514,x,1.19,.02,ivory);
for(let i=0;i<4;i++)box(.264,.007,.013,x,1.214,i*.09-.113,i===0?0xb94230:0x9c8767);
}
I(desk,.63,.044,.048,-.11,1.244,.12,0xc53924,{ry:-.32,cast:false});

W(desk,.239,.07,.51,1.18,0,green,{cast:false});
Xe(desk,[[.001,0],[.209,0],[.2,.046],[.16,.133],[.102,.18],[.01,.206]],.51,1.212,0,brass,{cast:false});
W(desk,.047,.093,.51,1.443,0,wood,{cast:false});
W(desk,.09,.038,.51,1.495,0,brass,{cast:false});
}
function mkHostLabel(layer,point){
const b=document.createElement('button');b.id='mk-front';b.type='button';b.hidden=true;
b.onclick=()=>mkPage.show('front');
layer.append(b);
let sig='';
return ()=>{
const p=point(2.54,.2,mkEdge()+1.56);
const hidden=mkWorld?.here522?.().mode60==='ship'||mkTutor.active()||Zi||p.off||p.y<112||p.y>innerHeight-96||p.x<30||p.x>innerWidth-30||Ws==='kitchen'||Ws==='boss';
if(b.hidden!==hidden)b.hidden=hidden;if(hidden)return;
const door=mkWorld.door,n=door.length,urgent=door.some(g=>g.ttl<=8);
const key=[p.x,p.y,innerWidth,n,urgent].join('/');
if(key===sig)return;sig=key;
b.style.left=xe(p.x,49,innerWidth-49)+'px';b.style.top=p.y+'px';
b.classList.toggle('urgent',urgent);
b.textContent='接待 · '+(n?n+'組':'客流')+' ›';
b.setAttribute('aria-label','門口接待，'+n+' 組等位，查看客流');
};
}

const mkTutor=(()=>{
let step=0,paused=false,reading=0;
function active(){
if(window.mkSlot&&window.mkSlot!=='story')return false;
const l=mkWorld?.lesson;
return !!l&&!l.skip&&!l.done;
}
function clear(){
step=0;paused=false;reading=0;
document.body.classList.remove('mk-guided');
delete document.body.dataset.lesson;
}


function resume(shop,shops){
clear();
if(!active())return;
const l=shop.lesson;
if(shops>1||re.filter(s=>s.unlocked).length>2||!re[0].unlocked){l.done=true;return}
const guests=Xs.filter(g=>g.state!=='leave'&&g.table?.customer===g);
const tea=guests.find(g=>g.firstTea);
const mixed=guests.some(g=>new Set(g.items).size>1);
if(shop.activeSales>0)l.paid=true;
if(!l.welcome&&(l.paid||l.first||guests.length||re[0].chefHired||re[2].unlocked)){
l.welcome=true;
if(l.paid)l.sawCash=true;
}
if(!l.paid)l.first=!!tea;
if(!l.combo)l.tasting=mixed;
if(l.paid||tea?.servedCount)l.sawOrder=l.boosted=true;
}
function showLesson(show,finish){
const l=mkWorld.lesson,tea=re[0],bun=re[2],first=Xs.find(g=>g.firstTea);
const save=()=>{mkCoach.refresh();mkWorld.save()};
function card(n,title,body,button,action,stop=true){
if(step!==n||paused!==stop)mkFlow.paint(true);
step=n;paused=stop;
if(document.body.dataset.lesson!=n)document.body.dataset.lesson=n;
show(n,title,body,button,action);
}
if(!l.welcome)return card(1,'第一單，沖杯奶茶','客人坐低就會自己落單。','開門迎客',()=>{l.welcome=true;bf=.05;save()});
if(!l.paid){
 const job=K0(tea);
 if(job&&!l.boosted)return card(3,'撳奶茶，加快沖茶！','撳廚房黃色 ⚡ 奶茶圖案。','🫖 撳奶茶',()=>Q0(tea));
 if(job)return card(3,'快咗喇！','連撳或長按都得，連續 5 下有爆發！',null,null,false);
 if(first?.servedCount||l.boosted)return card(3,'樓面會幫你送餐','客人飲完就會自動畀錢。',null,null,false);
 return card(1,'客人入座中','見到黃色奶茶就撳一下。',null,null,false)
}
if(!tea.chefHired){
 const fee=team3.price();
 if(q<fee)return card(5,'繼續賣奶茶','仲差 $'+Math.ceil(fee-q)+' 就可以請人。',null,null,false);
 return card(5,'第一杯賣出喇！','請廚師會自動快啲。想慳錢？揀「自己沖」。','去招聘',()=>desk3.show(tea.id))
}
return card(10,'一位廚師，成間舖幫手','廚師自己轉檔。撳「頂更」可以自己煮、調更同升設備。送夠 10 份學技能。','開舖試吓',()=>finish(false))
}
function opened(page){
if(active()&&(step===2&&page==='orders'||step===9&&page==='pace'))reading=step;
}
function closed(){
if(!active()||!reading)return;
const l=mkWorld.lesson;
if(reading===2)l.sawOrder=true;
if(reading===9)l.sawPace=true;
reading=0;mkCoach.refresh();mkWorld.save();
}
function note(){
if(!active())return '';
if(reading===2)return '<aside class="mk-explain"><b>先睇呢張單</b>港式奶茶 × 1，即係一杯。數字係份數，唔係人數。睇完撳右上角 ×，返去沖茶。</aside>';
if(reading===9)return '<aside class="mk-explain"><b>睇清楚邊度慢</b>「待取」即係煮好咗。「塞滿」就要先清出餐口，之後可以去「經營」→「員工訓練」加派樓面。空閒就等下一單。睇完撳 ×。</aside>';
return '';
}
return {active,clear,resume,showLesson,opened,closed,note,get step(){return step},
hold:()=>mkReadingHelp?.open||paused&&active(),
tap(s){if(active()&&!mkWorld.lesson.paid&&s===re[0]){mkWorld.lesson.sawOrder=mkWorld.lesson.boosted=true;mkCoach.refresh()}},
wait(){
if(!active())return false;
const l=mkWorld.lesson;
if(!l.paid)return !!l.first;
return re[2].unlocked&&!l.combo&&!!l.tasting;
}
};
})();

var mkReadingHelp,mkOpenHelp;
function mkHelpBook(dialog,book,close,live){
const topics=[['經營','總部同分店點分錢？','左上係本店現金，請人、升級同租金由本店支付。總部負責開店同買舖，每間分店可以申請一次 $1,500 周轉。喺分店領取里程碑、簽到同通行證獎金會入總部。'],['經營','點解分店會蝕錢？','親自經營頭 90 秒免固定租。轉店後代管照交租，離線唔會倒扣。旺角受保護，分店結業仍保留員工同佈置，可以喺「分店」重開。'],
['新手','跳過教學之後，點樣重溫？','撳上面「新手」就可以逐步翻睇開舖流程。返到店內，賺到嘅錢、請咗嘅人同加咗嘅枱都會保留。睇幫助唔會重新開舖。','教學 回顧 重玩 重新'],
['新手','點樣開門同落單？','喺旺角跟阿喵撳「開門迎客」。客人自己入座、揀餐，廚房自動開工。已跳過教學就直接開門，唔使等個掣。'],
['新手','枱上嘅圖案同數字點睇？','奶茶 ×2 係兩杯，1/2 代表已送到一杯。剔號表示嗰款已上齊。撳枱上圖案查單，撳左上角時段睇「即時餐單」。','客人 點餐 訂單 叫餐'],
['新手','點樣加速沖奶茶？','撳廚房煮緊嘅餐就會加速。可以連撳或長按。秒數係下一份仲要煮幾耐，橙色數字係等煮，藍色係待取。兩份一齊煮就顯示最快嗰份。左上角餐品圖用嚟睇速度，撳嗰度唔會加速。','點擊 連撳 手動 時間 倒數 秒數'],
['新手','旺角幾時轉市？','左上角睇時間，撳入去睇下個市。早餐、午市、下午茶各 5 分鐘，晚市 6 分鐘。轉場 1 分鐘停派新籌，手上客單照做。名氣達 90，午市同晚市有短暫爆紅，最多等 48 組。','時間 排隊 等位 時鐘'],
['新手','旺角點頂更？','撳下方「頂更」，揀一個檔口或自己送餐，亦可以兩樣都做。奶茶檔撳「親手沖茶」。燒味檔撳「斬料」。其他檔按住做餐，綠色放手，有廚師加 35 個百分點，冇廚師加 23 個百分點。自己煮嗰份廚師唔加經驗。轉店或重新入遊戲會交返員工。','頂替 廚師 樓面 頂更 自動 省人工'],
['新手','頂更點計人工？','接手做餐，該檔廚師冇煮緊其他餐，先會暫停計薪。頂樓面送啱餐，一位樓面最多休息 4 秒，當值有薪先慳到錢。免薪家人唔會計多份收入。','人工 慳錢'],
['新手','旺角街坊盃','旺角送滿 200 份後，撳「頂更 → 旺角街坊盃」。每市一次，60 秒內用真實堂食單計分。撳左上分數可開 12 秒雙倍分，唔會加倍收錢。銀、金牌解鎖投資，唔參加照樣經營。','比賽 挑戰 投資 雙倍'],
['新手','自動輪休同趕單','旺角送滿 200 份後開放。撳「頂更 → 人手」安排小休或趕單。廚師做完手上嗰批、樓面送完手上嗰轉先休息。當值小休照出糧，轉去後備先停薪。','人手 體力 心情 疲勞 回氣'],
['新手','設備點保養？','送滿 200 份先按用量收保養費。由一至三級按每份餐牌原價收 1%、2%、3%。用滿 40 份可去「頂更 → 設備」自己保養，8 秒內新開批次較慢，換 80 份半價。代管按正常保養費估算。','設備 保養 食材'],
['新手','師傅圖鑑同領班','喺「頂更 → 圖鑑」集齊唔同手藝換招聘券。旺角送滿 400 份後，當值廚師 Lv.10、做滿 180 份、技能 Lv.2，可用 $18,000 培訓。每位只需培訓一次，揀一位領班當值。','領班 收集 廚師 圖鑑'],
['新手','旺角廚師星級同技能','星級固定，影響速度、品質同人工。升職同技能分開。去「廚師 → 廚師名單 → 詳情」，做滿 30、180、620 份可逐級升技能。400 份後下一批有機會出四星，1,200 份後下一批有機會出五星。星級同技能升級效果暫限旺角茶餐廳。','星級 名廚 傳奇 招聘 技能'],
['新手','點賺全枱小費？','旺角送滿 200 份後，親手送餐、手作達標、同一份撳 3 次或撳金色秒數，埋單加 25% 小費。原本每 15 秒一次，熟客茶卡可縮短冷卻，每張單限一次。','幫手 打賞 小費'],
['新手','旺角點派工同加人？','撳「頂更 → 人手」。當值廚師全店共用，會按專長、路程同排隊情況揀單，等夠 13 秒先做最舊嗰單。可以指定一檔優先。後備免薪，保留等級。每檔最多一個優先人選。','廚師 當值 自動 派工'],
['新手','幾時有新更位？','廚師第 2 至 5 位要送滿 40、200、450、900 份，同時開到 2、4、6、8 檔。樓面有一位免費家人。受薪第 2 位要 5 張枱或送滿 80 份，第 3、4 位要 200、500 份。管理大師滿級各多一個位。','廚房 樓面 人手 名額'],
['新手','點樣同時煮幾份？','先請廚師，去「頂更 → 設備」升級，每檔最多一批四份。只合併有客叫嘅同款餐，同一批可以送去唔同枱。手作單會獨立做。','批量 設備 同煮'],
['新手','點解鎖老闆技能？','旺角累計送出 10、40、100、200、400、800 份，各得一點。廚神加強手作、樓面加強拖送、管理減人工同加人手。可混搭，亦可免費重配。','技能 樓面 廚神 管理'],
['新手','點樣斬叉燒同賺拍檔加價？','旺角開燒味檔後，有單撳「斬料」。撳虛線斬三刀，拖飯入碟，再將四件燒味拖去輪廓上，跟箭嘴一筆淋汁。每步一星。兩、三、四星加價 10%、20%、30%，最多 $40。','燒味 叉燒飯 手作 斬料'],
['秘笈','招牌拍檔有咩用？','兩星奶茶或三星燒味令下 4 至 8 份餐加 10%（跟已開檔數）。開咗燒味檔後，親手沖到兩星奶茶同整到三星燒味飯，兩份相隔唔超過 90 秒，次序不限。改為之後埋單嘅 8 份餐各加 20%，開到八檔就有 12 份，廚神滿級加至 30%（按餐牌原價計），員工做都計。用完可以再挑戰。','招牌拍檔 奶茶 燒味 加價'],
['新手','旺角點沖茶同送餐？','奶茶單未加速前，撳「親手沖茶」。上掃到綠區再掃落，兩次都準得一星。再按客人口味落奶，入綠區放手。最後按住斟茶，壺嘴對準杯心先放手。每步一星，零至三星品質 +4／7／11／14。兩星加價 22%，三星 30%（四捨五入，最多 $9）。失手照出餐。離開就交返廚房。連撳、親手做、金色出餐每份只可揀一樣。拖餐去綠圈或發光餐單。放錯交返樓面。','親自 沖茶 拖拉 送餐'],
['新手','連擊有咩用？','沖啱茶或送啱餐，10 秒內再成功就連擊。小費由該份餐價 2% 升到 6%，同一份最多 9%，埋單先收。唔操作照常營業。','連擊 小費'],
['新手','請咗廚師，我仲可以做咩？','等廚師自己煮到倒數變金色，撳金色秒數或餐品就即刻出餐，嗰份品質加 15 點。之前已經撳過加速，嗰份就唔會變金色。錯過唔扣錢。旺角堂食每次完美出餐後，隔 7 秒先會再有金色機會。','金色 完美 出餐 加速'],
['新手','點解送咗餐，現金仲未加？','同一組客要上齊餐、食完先埋單。收款會扣食材費同租金。撳左上角「淨額」睇今分鐘嘅實際收支。','收錢 收入 結帳 賺錢'],
['新手','點請第一位廚師？','撳「去招聘」，或者「檔口」→「廚師」。先揀檔口，再揀人撳「聘請」。入職費扣一次，當值另計人工。後備唔扣人工。','招募 員工 請人 人手'],
['新手','點開菠蘿油檔同升級餐品？','教學中直接撳「開檔」。平時撳「檔口」→「可購買」。旺角開咗檔，全店廚師都可以幫手。進化要夠現金，有啲餐仲要賣夠指定份數。','解鎖 隱藏款'],
['新手','兩杯奶茶有冇套餐加成？','冇。同一組客叫兩款或以上先加 8%，例如奶茶加菠蘿油。搭枱嘅客分開落單，唔會夾埋計。','組合 套餐 8%'],
['新手','點擺枱，點解確認唔到？','撳「佈置」，揀傢俬再拖去綠框位置。避開入口同其他傢俬，要留夠座位畀店內客人。確認先扣錢，取消會還原。','裝修 搬位 木枱 座位'],
['新手','邊度睇出餐速度？','撳左上角餐品圖。先睇係廚房定樓面慢，再睇每檔啲餐排緊隊、煮緊、待取定送緊。平均出餐時間由落單計到煮好，唔包送餐。','餐牌 進度'],
['新手','做完教學，下一步做咩？','先招呼夠 10 位客人埋單，撳「領 $200」攞第一份獎金。按人頭計，唔使等 10 張單。之後去「檔口」→「日常」→「里程碑」睇下一個目標。','任務 目標 獎勵'],
['出餐','「待取」同「送緊」有咩分別？','出餐口嘅紅色小數字係待取總份數，冇數字即係冇餐等攞。樓面行緊過去攞都算待取，放上托盤先叫送緊。客人收到餐先算上枱。','傳菜 送餐 托盤'],
['出餐','廚房慢，應該加速邊一檔？','先幫紅色「慢」嗰檔。排隊滿 6 秒，或者落單後 14 秒都未整好就會提示。若果經常係同一檔慢，睇吓有冇廚師當值。','排隊 積單 卡住'],
['出餐','出餐口塞滿，點解再撳都冇用？','煮好嘅餐未攞走，新一份就可能要等。去「經營」→「員工訓練」聘請或訓練樓面。偶爾有一兩份待取，可以先等樓面行過去。','待取 樓面慢 送餐 塞單'],
['出餐','有空枱，點解門口仲有人等？','大組客要夠位先入得，卡位唔搭枱。店內未上嘅餐太多，亦會暫緩入座。先睇有冇積單，再決定要唔要加大枱。','等位 門口 候位 入座'],
['出餐','展示櫃點樣幫手加速？','撳下面「今日甜品」或者「明爐燒味」轉櫃。有單煮緊時，連撳玻璃櫃就可以加速。顯示「等單」就等客人落單，唔使不停撳。','試玩 展櫃'],
['秘笈','兩檔同時忙，點撳最抵？','旺角同一檔每 5 下有爆發。想即刻出餐就留返金色秒數，唔好先撳。','連撳 加速 免費'],
['秘笈','幾時撳「巡店」最抵？','見到有幾份餐排緊隊就撳。之後 20 秒內開始整嘅餐，製作時間縮短 20%。已經煮緊嗰份可以用手撳加速。由撳巡店起計，60 秒後先可以再用。','老闆 加速 冷卻'],
['秘笈','點幫奶茶檔揀廚師？','搵有茶水專長嘅廚師。專長配啱檔口，製作速度加 8%。有啲技能仲要配對先發動，入「廚師」睇詳情先決定。','配對 招聘'],
['秘笈','點樣減少等餐時間？','廚師晉升到 Lv.10，同檔有至少兩份排隊，最早嗰份等滿 6 秒，有位就會加開一爐煮多一份。樓面最多兩位會提早去出餐口等，隨時可以轉去處理煮好嘅餐或執枱。','繁忙支援 塞單 倒數 候餐 人手'],
['秘笈','點樣一轉送兩份餐？','樓面升到 Lv.5，同一張單有兩份同款餐，就有機會一轉拎晒。廚師升到 Lv.10 每三輪可雙份同煮，Lv.20 每兩輪一次。冇同款單可以儲起一次。','訓練 雙份 出餐 升級'],
['秘笈','點擺先至唔使兜路？','喺枱凳外面留一格闊嘅通道，由入口通去出餐口。橙框代表樓面行唔到枱邊，試吓轉枱方向或者搬走隔籬件傢俬。木枱拼埋後，中間唔可以當通道。','卡位 佈置 行路 穿枱 通道 樓面'],
['秘笈','點用兩張木枱接四位客？','去「佈置」將兩張木枱轉到同一方向，再並排擺到出現綠線。兩張都空置就可以拼枱，晚市接家庭客特別有用。','拼枱 搭枱 併枱 餐桌'],
['秘笈','想儲錢開分店，管家成日使晒？','喺「分店」撳「資金調動」上繳總部。上繳後唔可以撤回，管家亦用唔到。「經營」→「自動管家」亦可以開啟現金儲備。','自動購買 預算 周轉'],
['經營','客流、名氣、口碑有咩分別？','名氣係幾多人識你，滿分令來客頻率加 80%。口碑係客人對你嘅評價，影響來客頻率同餐價。客流就係實際有幾多人嚟。撳門口「接待」睇本店最近一分鐘到店、帶位同等唔切離開嘅人數。','接待處 排隊 推廣 人氣 人流 到店'],
['經營','接待處啲數點計？','門口即時顯示有幾組等位，撳入去可以睇每組有幾多人、等咗幾耐。到店包括即刻坐唔落嘅大組客，帶位同離開就按發生時間計，所以三個數未必相加啱啱好。只計親自經營時間，重開遊戲重新統計。','門口 等位 客流 流失'],
['經營','外賣店點請人？','喺「經營」→「員工訓練」睇下一位人手。打包員可以同時處理多一張單，調度員可以多派一位騎手。訓練縮短打包時間，同時增加受薪員工嘅人工。備餐慢就去「檔口」請廚師。','打包 配送 騎手 人工 樓面 調度'],
['經營','店舖投資升級啲咩？','撳「經營」→「店舖投資」，或者「分店」→「店舖投資」。每間店獨立升級，可以慳食材、加快樓面送餐或者提高餐價。先睇下一級效果同價錢，再決定投資邊項。','投資 擴建 廚房 樓面'],
['經營','廚師頭上嘅箭嘴有咩用？','廚師儲夠經驗，就可以撳箭嘴睇價錢同能力變化。確認先會扣錢。想比較全隊就去「檔口」→「廚師」。','訓練 升級 晉升'],
['經營','點買同點用加速券？','「檔口」→「商店」→「加速券」用 8 張招聘券換 1 張，每日限換一次。廚師每煮 100 份賺 1 張招聘券。撳「用 1 張」先開始計時，本店 20 分鐘餐費雙倍，唔會煮快啲，亦唔同繁忙時段疊加。','加速卷 收入 雙倍 兌換'],
['經營','免費通行證有咩獎勵？','「檔口」→「商店」→「通行證」各店共用。首五級合共 $5,900、6 張招聘券同 1 張加速券。200 分後每多 400 分有 3 張招聘券。','獎品 領獎 積分 通行証'],
['經營','點試主題同服裝？','撳「檔口」→「商店」→「主題」或者「服裝」，可以先預覽再買。買一次所有分店共用。同時用一款主題同一套衫，換裝後新開工嘅餐先有相應加成。','商店 試身 外觀 換衫'],
['經營','熟客有咩用？','「檔口」→「收藏」→「熟客」睇佢鍾意食咩。好感升級會提高嗰檔收小費嘅機會。Lv.3 起同單叫啱老友套餐會額外加好感。Lv.5 起熟客首份餐 15 秒內上枱可以加 0.1 口碑。','老友 回頭客 請食'],
['秘笈','卡位、大圓枱同長枱點樣加錢？','圓枱每位最平。親自經營時，卡位同組 2–4 人埋單 +8%，大圓枱 5–6 人 +5%，長枱 7–8 人 +6%。按入座時嘅枱款計，搭枱分單計，套餐加成之後再計。分店託管估算唔包枱位加成。','座位 佈置 枱位 搭枱 加成'],
['經營','淨額點計？點解未有數？','左上角顯示本店最近 3 個完整分鐘嘅平均淨額，每分鐘更新。未夠 3 分鐘就用已完成嘅 1 或 2 分鐘。收款扣食材、租金、管家抽成同已付人工，唔計購物、獎勵或代管。新店同舊版升級後先統計 1 分鐘。撳「淨額」可以即刻睇今分鐘收支。','平均 入帳 收支明細 統計 收入 賺錢'],
['經營','點解生意好，現金反而少咗？','去「分店」→「收支明細」對數。除咗食材同租金，仲要出糧。開咗自動管家會抽成同買嘢，可以去「經營」→「自動管家」睇最近五筆開支，或者暫停。','人工 虧損 淨額 扣錢'],
['經營','訓練同晉升有咩唔同？','「經營」→「員工訓練」可以提升全店廚房或樓面效率。個別廚師靠出餐累積經驗，喺「檔口」→「廚師」晉升。一鍵升級只會將本店合資格嘅當值廚師各升一階。','人手 升職 後備 專精'],
['經營','外賣同挑戰點解仲未計數？','去「檔口」→「日常」→「外賣挑戰」睇指定餐品。客人埋單先計，唔使自己送外賣。同一張單有兩份啱嘅餐就計兩份。','訂單 獎金'],
['經營','點樣開中環分店？','旺角要有 3 檔、2 位廚師，親營收款 $10,000。撳店名睇進度，預至少 $30,000 開舖，另加 $5,000 畀新店周轉。','解鎖 擴張 其他區'],
['經營','離線點解冇收入？','代管要有當值廚師，扣晒成本後有盈利先會賺錢。離開滿 1 分鐘，按代管淨收入嘅 2% 計算，最多計 4 小時。','離開 自動 賺錢'],
['存檔','換手機點樣保留間舖？','遊戲每 15 秒自動儲存，進度跟瀏覽器。換機或者清資料前，去「分店」→「存檔與私隱」匯出備份。喺新機同一頁貼上完整存檔碼，確認前先備份現有進度。','備份 匯入 還原 換機'],
['經營','每分鐘做幾多單先夠？','入店撳左上角路線。近 3 分鐘按平均每單收入扣食材、包裝、運費同抽成，再計要接幾多單先夠交足租同出糧。未有完整一分鐘數據，要等結算。','打和 淨額 成本 收支'],
['經營','外賣點解會自動拒單？','盡量接單會接到滿額。優先準時會估算現有工序，當廚房或者打包太忙，就先婉拒新單。午市跨區運費平 $5，其他時間街坊運費平 $2，跟接單時段收費。','速送 準時 跨區 運費'],
['經營','點樣改做外賣或者高級冰室？','第 2 間起可揀外賣，第 3 間起可揀冰室。開舖前揀，之後可撳左上角路線 → 轉型。首次免費，再轉 $350。等本店清單先轉。','轉型 定位'],
['經營','外賣點樣賺錢？','廚房完成後自動包裝、派車，送達先入帳。做街坊單路程短，跨區單量大。撳「派送」睇限時。遲送會減收，運費照扣。','配送 包裝'],
['經營','外賣平台同車隊點揀？','純外賣店送滿 5 單，撳「派送」→「接單設定」。蕉急送單多，抽 12%。虎飽飽單少，抽 5%。滿 10 單可請車隊，每分鐘 $58。','接單 騎手 車隊 平台'],
['經營','點樣接公司團餐？','送滿 15 單，保持熱廚或粉麵在售。撳「派送」接單，長按指定餐點。55 秒內送到多賺 $50。唔接唔扣錢。','外賣 獎金 團餐'],
['經營','冰室點樣做得好？','下午茶要有茶水同包點或甜品，晚宴要有茶水同主菜。留空位或者用卡位，睇住貴賓枱嘅星號，準時先有好評。','貴賓 高級'],
['經營','點幫廚？','有訂單先撳餐品。長按可連續幫手，同一份餐第一次加速最明顯。倒數係呢份餐嘅時間，下面嘅數字顯示排緊隊嘅份數。','加速 廚師 排單'],
['存檔','三條路線會分開存檔嗎？','同一條主線，每間舖可以唔同定位。首次開啟會嘗試讀取同一瀏覽器嘅舊版正式存檔。','模式 重設']
];
const tabs=['全部',...new Set(topics.map(t=>t[0]))];
book.innerHTML='<div class="mh-tools"><input type="search" autocomplete="off" aria-label="搜尋幫助" placeholder="搜尋問題，例如「塞滿」、「請人」"><nav aria-label="幫助分類">'+tabs.map(t=>'<button type="button">'+t+'</button>').join('')+'</nav></div><div class="mh-list"><aside><b></b><p></p></aside><small role="status"></small><section>'+topics.map(([group,title,body])=>'<details><summary>'+title+'</summary><p>'+body+'</p></details>').join('')+'</section></div>';
const input=book.querySelector('input'),list=book.querySelector('.mh-list'),note=list.querySelector('aside');
const count=list.querySelector('small'),buttons=[...book.querySelectorAll('nav button')],rows=[...list.querySelectorAll('details')];
const norm=s=>s.toLowerCase().replace(/\s+/g,'').replace(/[桌台檯]/g,'枱').replace(/厨/g,'廚').replace(/师/g,'師').replace(/钱/g,'錢').replace(/档/g,'檔').replace(/单/g,'單');
const index=topics.map(item=>norm(item.join(' ')));
function filter(tab){
const query=norm(input.value);
buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(tabs[i]===tab)));
let hits=0;
rows.forEach((row,i)=>{
const match=(tab==='全部'||topics[i][0]===tab)&&index[i].includes(query);
row.hidden=!match;
row.open=match&&!!query&&!hits;
if(match)hits++;
});
note.hidden=!!query||tab!=='全部';
count.textContent=!hits?'搵唔到相關問題，試吓「奶茶」、「樓面」或者「存檔」。':query?'搵到 '+hits+' 條問題':tab==='新手'?'新手教學 · 沖茶、收錢、請人':tab==='秘笈'?'阿喵教路 · 撳問題睇秘笈':tab==='全部'?'常見問題':'關於'+tab;
list.scrollTop=0;
}
input.oninput=()=>filter('全部');
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();input.blur()}};
buttons.forEach((b,i)=>b.onclick=()=>{input.value='';filter(tabs[i])});
close.onclick=()=>dialog.close();
return function open(){
if(dialog.open)return;
let title='第一次開舖？',desc='阿喵會帶你做第一單。想翻睇步驟，撳「新手」。';
if(live){
if(mkCases?.active){
title='展示櫃點玩？';desc='撳下面兩個掣轉櫃。有餐煮緊，連撳玻璃櫃可以加速。'+(window.mkSlot==='cases'?'呢度係示範，唔會存檔。':'');
}else if(mkTutor.active()){
title='新手教學';
const info=de('mk-coach');
title+='　'+info.querySelector('b').textContent;
desc=info.querySelector('span').textContent;
}else{
[title,desc]=mkFlow.summary(mkFlow.scan());
if(title==='暫時冇餐要出'&&!mkWorld.door.length)desc='等客人落單就得。想睇點樣配廚師、拼枱同儲錢，撳「秘笈」。';
}
}

if(live&&!mkTutor.active()){
const chain=document.querySelector('#mk-chain[open]'),isUp=de('upgradePanel').classList.contains('show');
const topic=chain?(chain.querySelector('.mn-summary')?'淨額點計':chain.querySelector('.mh-front')?'客流、名氣':chain.querySelector('.mk-fit-card')?'店舖投資':''):
document.querySelector('#mk-layout[open]')?'卡位、大圓枱':
!isUp?'':vt==='shop'?['','點買同點用','點試主題','點試主題','免費通行證'][mkPart]:
vt==='more'&&mkPart===1?'熟客有咩用':vt==='chefs'?'廚師頭上':
vt==='manage'?(mkPart===1&&isDispatch62()?'外賣店點請人':mkPart===4?'客流、名氣':[1,5,6].includes(mkPart)?'店舖投資':''):'';
const hit=topic&&topics.find(row=>row[1].startsWith(topic));
if(hit){title=hit[1];desc=hit[2]}
}
note.querySelector('b').textContent=title;
note.querySelector('p').textContent=desc;
input.value='';filter('全部');
dialog.showModal();close.focus({preventScroll:true});
};
}
function mkInstallHelp(){
const button=document.createElement('button');
button.id='mk-help';button.type='button';button.setAttribute('aria-haspopup','dialog');
button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.7 2.5Q12 12.5 12 14m0 3v.1"/></svg>幫助';
const dlg=mkReadingHelp=document.createElement('dialog');
dlg.id='mk-book';dlg.className='mk-book';dlg.setAttribute('aria-labelledby','mh-title');
dlg.innerHTML='<header><h2 id="mh-title">幫助・經營秘笈</h2><button id="mk-help-close">返回</button></header><div class="mk-manual"></div>';
document.body.append(button,dlg);
mkOpenHelp=mkHelpBook(dlg,dlg.querySelector('.mk-manual'),de('mk-help-close'),true);
button.onclick=mkOpenHelp;
dlg.addEventListener('keydown',e=>e.stopPropagation());


for(const previous of [de('upClose'),de('ml-cancel'),document.querySelector('#mk-chain header [data-mk=close]')]){
const btn=document.createElement('button');btn.className='mh-sub';btn.type='button';
btn.textContent='?';btn.setAttribute('aria-label','幫助');btn.setAttribute('aria-haspopup','dialog');
btn.onclick=mkOpenHelp;previous.before(btn);
}
}

var mkEditor,mkCoach;
function mkWood(){
const g=new Se;
const honey=0xe6a55e,edge=0x955237;
for(const x of [-.62,.62])for(const z of [-.43,.43])I(g,.115,.91,.115,x,.48,z,edge);
I(g,1.65,.13,1.33,0,.91,0,edge);
I(g,1.68,.08,1.37,0,.997,0,honey);
for(const z of [-.45,0,.45])I(g,1.63,.008,.013,0,1.04,z,0xc48346);
I(g,.4,.21,.24,-.52,1.15,-.39,0x397d62);
I(g,.29,.105,.04,-.52,1.3,-.39,0xfff4d3);
W(g,.1,.19,.61,1.14,-.38,0x9c3525);W(g,.1,.045,.61,1.25,-.38,0xffde76);
xr(g,0,1.22,Math.PI,0xe97949,0x81402a);xr(g,0,-1.22,0,0x409780,0x81402a);
return g;
}
function mkStarter(floorStyle=0,wallStyle=0,commercial=0){
const items=[[-2.5,0],[2.5,0],[-2.5,2.5],...(commercial?[[2.5,2.5]]:[])].map(([x,z],i)=>({type:'wood',x,z,rot:[1,3,1,3][i]}));
return 'MKDECOR1.'+btoa(JSON.stringify({v:2,items,inventory:{},floorStyle,wallStyle}));
}
function mkDecode(code){
const obj=JSON.parse(atob(code.slice(9).replace(/-/g,'+').replace(/_/g,'/')));
if(![1,2].includes(obj.v)||!Array.isArray(obj.items)||obj.items.length>128)throw Error('Floor plan');
if(obj.v===1){
obj.items=[-.3,3.7].flatMap(z=>[-6,-2,2,6].map(x=>({type:'table',x,z,rot:0}))).concat(obj.items);
}
if(!obj.items.some(o=>dn[o.type]?.seat)&&mkWorld?.here522?.().mode60!=='ship')throw Error('Missing seats');
for(const a of obj.items){
if(!Object.hasOwn(dn,a.type)||dn[a.type].style||!Number.isFinite(a.x)||!Number.isFinite(a.z)||Math.abs(a.x)>10||Math.abs(a.z)>9||![0,1,2,3].includes(a.rot))throw Error('Invalid furniture');
}
return obj;
}
function mkLoadFloor(code){
const data=mkDecode(code||'MKDECOR1.'+btoa('{"v":1,"items":[]}'));
for(const it of [...pn])if(!$f(it,false).ok)throw Error('Busy plan');
Ti={};
for(const t of Object.keys(dn)){
const n=data.inventory?.[t];if(Number.isSafeInteger(n)&&n>0&&n<=10000)Ti[t]=n;
}
Ji=oe(data.floorStyle,0,3);Ki=oe(data.wallStyle,0,3);
for(const a of data.items)L0(a.type,a.x,a.z,a.rot);
Pa();Oo();hn();return {ok:true,count:pn.length};
}
function mkReadLayout(code){

try{
if(!mkEditor||cn.some(t=>t.state!=='free'))throw Error();
const data=mkDecode(code);mkEditor.open(data);return {ok:true,count:data.items.length};
}catch{return {ok:false,why:'有客人用緊或佈置碼唔正確'}}
}
var mkSampleCount=0;function mkFirstOrder(s){if(window.mkSlot==="cases"){s.party=1;return [[re[8],re[6]],[re[6]],[re[8]]][mkSampleCount++%3]}
const l=mkWorld?.lesson;
if(l&&!l.first&&!l.paid&&!l.skip&&!l.done){
s.firstTea=true;s.party=1;l.first=true;return [re[0]];
}
if(l&&!l.skip&&!l.done&&!l.combo&&!l.tasting&&re[2].unlocked){
l.tasting=true;return [re[0],re[2]];
}
return fine60.order(s,business60.combo(s,__cp25.orderItems(s)));
}
function mkDescribe(t){
if(mkTutor.active()&&!mkWorld.lesson.sawOrder&&!mkWorld.lesson.paid){mkPage.show('orders');return}
if(t.book){const groups=t.book.filter(a=>a.state==='reserved');if(groups.length>1){Ea((cn.indexOf(t)+1)+' 號枱 · 分開落單',groups.map(a=>'<p><b>'+mkTableName(a)+'　'+a.customer.party+' 位</b><br>'+mkDishList(a.customer).map(i=>i.s.name+' ×'+i.n+'（已上 '+i.done+'）').join('、')+'</p>').join(''));return}t=groups[0]||t}
const guest=t.customer;
if(!guest)return;
const items=mkDishList(guest).map(({s,n,done})=>'<div class="mk-itemline">'+mkIcon(s)+'<b>'+s.name+' ×'+n+'</b><span>已上 '+done+'</span></div>');
fine60.card(guest,mkTableName(t)+'　'+guest.party+' 位　·　已上 '+guest.servedCount+'/'+guest.items.length,fine60.detail(guest)+(guest.terms?.meal60?'<p>常餐 · 25 秒內齊餐，常餐部分多收 25%</p>':'')+items.join(''));
}
function mkMakeCoach(){
const root=document.createElement('aside');root.id='mk-coach';root.setAttribute('aria-live','polite');root.hidden=true;
root.innerHTML='<div><small></small><b></b><span></span></div><button id="mk-next"></button><button id="mk-skip">跳過</button>';
document.body.append(root);
const previewFit=document.createElement('button');
previewFit.id='mk-fit-lesson';previewFit.textContent='睇店舖投資';
previewFit.onclick=()=>{if(mkTutor.active()&&mkTutor.step===10)mkPage.show('fit')};
root.insertBefore(previewFit,de('mk-next'));
const next=de('mk-next'),skip=de('mk-skip'),tag=root.querySelector('small'),head=root.querySelector('b'),line=root.querySelector('span');
let last='',run,was=0,highlight;
const pot=document.createElement('button');pot.id='mk-pot';pot.hidden=true;
document.body.append(pot);

let pinned=null,lastPress=-Infinity;
pot.onpointerdown=()=>{pinned=highlight;lastPress=performance.now()};
pot.onclick=()=>{if(highlight)Q0(highlight)};
const followTags=mkLabels();
function follow(){
followTags();
if(!highlight||root.hidden||Ws!=='overview'){pot.hidden=true;return}
const p=new D(highlight.x,2.36,highlight.z).project(Xt);
const x=(p.x+1)*innerWidth/2,y=(1-p.y)*innerHeight/2;
pot.hidden=p.z>1||x<2||x>innerWidth-2||y<100||y>innerHeight-235;
if(!pot.hidden){
pot.style.left=xe(x,64,innerWidth-64)+'px';pot.style.top=y+'px';
const r=pot.getBoundingClientRect(),bar=de('mk-flow').getBoundingClientRect();
if(r.left<bar.right&&r.top<bar.bottom+6)pot.style.top=(bar.bottom+6+r.height)+'px';
}
}
function show(n,a,b,label,fn){
run=fn;const key=[n,a,b,label].join('|');
if(last===key&&!root.hidden)return;last=key;
root.hidden=false;Qt=n-1;root.dataset.step=n;
tag.textContent=mkTutor.active()?(n===10?'開張大吉':'阿喵教路　'+(n===1?1:n===3?2:3)+' / 3'):n===6?'旺角總店　✦　開張大吉':'阿喵教路　 '+n+' / 5';
head.textContent=a;line.textContent=b;skip.hidden=mkTutor.active()?n===10:n===6;skip.textContent=mkTutor.active()&&n===5&&hands65.local()?'自己沖':'跳過';
next.hidden=!label;next.textContent=label||'';if(label==='🫖 撳奶茶')next.innerHTML=mkIcon(re[0])+' 撳奶茶加速';de('hint').textContent=a+' '+b;
}
function refresh(){
if(!mkWorld||Zi)return;
if(was!==re.filter(s=>s.unlocked).length){Er();was=re.filter(s=>s.unlocked).length}
const owner=!v.serviceCount&&was===1&&!He;
mkBossStep.visible=Rn.group.visible=!owner||Va>0||Ws==="boss";ql.visible=!owner&&Ws!=="boss";
const l=mkWorld.lesson,tea=re[0],bun=re[2];
if(!l||l.skip||l.done){if(document.body.classList.contains('mk-guided'))mkTutor.clear();highlight=null;pot.hidden=true;root.hidden=true;Qt=8;document.body.classList.remove('mk-starter');return}
document.body.classList.add('mk-starter');
const held=pinned?.unlocked&&performance.now()-lastPress<450?pinned:null;
highlight=held||[bun,tea].find(s=>s.unlocked&&K0(s))||(!l.paid?tea:null);
const active=highlight&&K0(highlight);
if(highlight){
const label=(active?'⚡ ':'')+(highlight===tea&&!l.boosted?'撳奶茶':highlight===tea?'奶茶檔':'菠蘿油')+(held&&!active?' · 等單':'');
if(pot.dataset.label!==label){pot.dataset.label=label;pot.innerHTML=mkIcon(highlight)+'<span>'+label+'</span>'}pot.setAttribute('aria-disabled',String(!active));
}
if(mkTutor.active()){
if(!document.body.classList.contains('mk-guided'))document.body.classList.add('mk-guided');
if(!active){highlight=null;pot.hidden=true}
return mkTutor.showLesson(show,finish);
}
if(!l.paid){
const guest=Xs.find(g=>g.firstTea),job=K0(tea);
if(guest?.servedCount)return show(1,'奶茶送到喇！','等客人飲完自動埋單，留意左上角現金。');
if(job?.task.cust===guest)return show(1,'第一杯港式奶茶','撳奶茶檔可以加速，整好就會送到枱。','加速沖茶',()=>{if(K0(tea))Q0(tea)});
if(guest?.state==='order')return show(1,'沖好喇，送緊去！','老闆會自動送餐同收錢。');
return show(1,'旺角開張，第一位街坊嚟喇！','阿喵，留杯奶茶畀我呀！等佢坐低落單，老闆就會沖茶。');
}
if(!tea.chefHired)return show(2,'請隻喵幫手沖茶','揀一位奶茶檔廚師。茶水專長有加成，亦要留意每分鐘人工。','去招聘',()=>desk3.show(tea.id));
if(!bun.unlocked){
const cost=bun.openCost;
if(q<cost)return show(3,'儲錢開菠蘿油檔','仲差 $'+Math.ceil(cost-q)+'，撳奶茶檔幫手加速。',K0(tea)?'加速沖茶':'',()=>{if(K0(tea))Q0(tea)});
return show(3,'加款菠蘿油','有茶又有包，客人就可以叫套餐。','開檔 $'+cost,()=>{if(!bun.unlocked&&q>=cost){Pi(bun);refresh();mkWorld.save()}});
}
if(!l.combo){
const target=[bun,tea].find(s=>K0(s));
return show(4,'等第一份套餐埋單','同一組叫兩款唔同餐品，埋單多收 8%。',target?(target===tea?'加速沖茶':'加速整包'):'',()=>{if(target&&K0(target))Q0(target)});
}
if(cn.length<4){
const price=(Ti.wood||0)>0?0:dn.wood.price;
return show(5,'套餐多收咗 8%！',q<price?'添張木枱仲差 $'+Math.ceil(price-q)+'，繼續做生意。':'加到 4 張枱。拖去想擺嘅位，確認先扣錢。','去佈置',()=>mkEditor.open(null,'wood'));
}
show(6,'四張枱，可以接多枱客喇！','之後撳「佈置」可以搬枱、轉方向同添置傢俬。','自己經營',()=>finish(false));
}
function finish(skipped){
const l=mkWorld.lesson;if(!l)return;
if(skipped)l.skip=true;else l.done=true;
refresh();mkWorld.save();
}
next.onclick=()=>{run?.();refresh()};skip.onclick=()=>{
 if(mkTutor.active()&&mkTutor.step===5&&hands65.local()){
  finish(false);hands65.shift(0,false);X('有單撳「親手沖茶」· 唔撳照樣出餐')
 }else finish(true)
};
de('mk-team').addEventListener('close',()=>{refresh();mkWorld.save()});
let elapsed=0;return {refresh,follow,tick(n){if((elapsed+=n)>.18){elapsed=0;refresh()}}};
}
function mkIssue(items,fitOnly=false){

const blocks=Et.filter(b=>!b.decorId);
const boxes=items.map(a=>Jo(a.type,a.x,a.z,a.rot));
const moved=items.map(a=>!pn.some(it=>it.id===a.id&&it.x===a.x&&it.z===a.z&&it.rot===a.rot));
const inside=(p,b,r)=>p.x>b.x0-r&&p.x<b.x1+r&&p.z>b.z0-r&&p.z<b.z1+r;
const points=[];
for(const [i,a] of items.entries()){
const b=boxes[i];
if(moved[i]){
const edge=mkEdge();
if(b.fx0< -edge||b.fx1>edge||b.fz0< -2.4||b.fz1>edge)return edge<7.5?'呢度未開放，擴建後先可以擺':'請擺喺用餐區入面';
if(!mkFitsFloor(b,edge))return '留番門口俾客人出入';
if(blocks.some(o=>b.fx0<o.x1&&b.fx1>o.x0&&b.fz0<o.z1&&b.fz1>o.z0))return '呢度係櫃位，請移開少少';
}
for(let j=0;j<i;j++){
const d=boxes[j];
if((moved[i]||moved[j])&&b.fx0<d.fx1+.07&&b.fx1>d.fx0-.07&&b.fz0<d.fz1+.07&&b.fz1>d.fz0-.07)return '傢俬重疊，請移開少少';
}
}
for(const [i,a] of items.entries()){
if(dn[a.type].seat){
const {seat,servePos}=Io(a.type,a.x,a.z,a.rot);
if([seat,servePos].some(p=>(moved[i]&&blocks.some(k=>inside(p,k,.33)))||boxes.some((d,j)=>i!==j&&(moved[i]||moved[j])&&inside(p,d,.37))))return '留位俾客人坐低同樓面送餐';
points.push(seat,servePos);
}
}
if(fitOnly)return '';

const old=Et.slice();
try{
Et.splice(0,Et.length,...blocks,...boxes);Oo();
const mustReach=[[0,-2.55],[-6,-2.55],[6,-2.55],[-11.4,5.2],...points.map(p=>[p.x,p.z])];
if(mustReach.some(([x,z])=>!Ry(0,9.3,x,z)))return '行唔到座位或廚房，請留條通道';
}finally{Et.splice(0,Et.length,...old);Oo()}
return '';
}
function mkResetSeats(items){
const edge=mkEdge();
const seating=a=>dn[a.type].seat||a.type==='chair';
const fixed=items.filter(a=>!seating(a));
const seats=items.filter(a=>dn[a.type].seat);
const chairs=items.filter(a=>a.type==='chair');
if(!seats.length)return null;
const corners=[[-2.5,0],[2.5,0],[-2.5,2.5],[2.5,2.5]];
const sides=[],grid=[];
for(let z=-1;z<=edge-1;z+=2.5)for(let x=2.5;x<=edge-1.3;x+=3)sides.push([-x,z],[x,z]);
for(let z=-1;z<=edge-.5;z+=.5)for(let x=-edge+.5;x<=edge-.5;x+=.5)grid.push([x,z]);
const wall=grid.slice().sort(([x,z],[u,v])=>Math.abs(u)-Math.abs(x)||z-v);
const near=grid.slice().sort(([x,z],[u,v])=>z-v||Math.abs(u)-Math.abs(x));

for(const mode of [0,1,2]){
const placed=fixed.slice(),moves=new Map();
const tables=mode===0?seats:seats.slice().sort((a,b)=>dn[b.type].w*dn[b.type].d-dn[a.type].w*dn[a.type].d);
const priority=mode===0&&seats.length<=4?corners:mode===2?[]:sides;
const spots=[...priority,...(mode===1?wall:near)];
let trials=0;
for(const a of [...tables,...chairs]){
let found=false;
const stool=a.type==='chair';
search:for(const [x,z] of stool?wall:spots){
const facing=x<=0?1:3;
for(const rot of stool?[0]:mode===2?[0,2,facing,4-facing]:[facing,4-facing,0,2]){
if(++trials>6500)break search;
if(!mkFitsFloor(Jo(a.type,x,z,rot),edge))continue;
const b={...a,x,z,rot};
placed.push(b);
if(!mkIssue(placed,true)){moves.set(a.id,b);found=true;break search}
placed.pop();
}
}
if(!found)break;
}
if(placed.length!==items.length)continue;
const out=items.map(a=>moves.get(a.id)||a);
if(!mkIssue(out))return out;
}
return null;
}
function mkPlanIcon(key){
const back='<rect x="-10" y="-24" width="20" height="10" rx="4" fill="#388971"/><rect x="-10" y="14" width="20" height="10" rx="4" fill="#e27b4d"/>';
const cup='<circle r="5" fill="#fffbea"/><circle r="2.3" fill="#a55529" stroke="none"/>';
const chairs=()=>mkSeatSlots(key).map(([x,z])=>'<rect x="-7" y="-5" width="14" height="10" rx="3" fill="'+(z<0?'#388971':'#e27b4d')+'" transform="translate('+(20*x)+' '+(20*z)+') rotate('+(key==='large'?-Math.atan2(x,z)*180/Math.PI:0)+')"/>').join('');
switch(key){
case 'wood':return back+'<rect x="-17" y="-13" width="34" height="26" rx="4" fill="#edb369"/><path d="M-16 -7H16M-16 7H16" stroke="#cb874d"/>'+cup;
case 'table':return chairs()+'<circle r="16" fill="#fff5df"/><circle r="12" stroke="#dfac58" fill="none"/>'+cup;
case 'booth':return '<rect x="-25" y="-26" width="50" height="13" rx="4" fill="#1f826c"/><rect x="-23" y="-11" width="46" height="22" rx="5" fill="#ffe1ab"/><rect x="-25" y="13" width="50" height="13" rx="4" fill="#1f826c"/><path d="M0 -25v11M0 14v11"/>'+cup;
case 'bar':return '<rect x="-13" y="-17" width="26" height="20" rx="3" fill="#36826f"/><circle cy="-7" r="5" fill="#ffe5aa"/><circle cy="12" r="7" fill="#e27b4d"/>';
case 'large':return chairs()+'<circle r="22" fill="#fff5df"/><circle r="11" fill="#a4d7bf"/>'+cup;
case 'long':return chairs()+'<rect x="-44" y="-15" width="88" height="30" rx="4" fill="#edb369"/><path d="M-43 0h86" stroke="#1f826c" stroke-width="6"/>'+cup;
case 'chair':return '<rect x="-8" y="-8" width="16" height="16" rx="4" fill="#deb35c"/><path d="M-7 -4H7"/>';
case 'plant':return '<circle r="9" fill="#b25f38"/><path d="M0 3Q-17 2 -8 -7Q-1 -7 0 0Q1 -13 8 -8Q14 0 0 3Q7 5 0 10Q-6 6 0 3" fill="#43905b" stroke="#19614b"/>';
case 'counter':return '<rect x="-26" y="-10" width="52" height="20" rx="4" fill="#33877b"/><rect x="-21" y="-5" width="13" height="11" fill="#ffe8bd"/>'+cup;
default:return '<rect x="-24" y="-11" width="48" height="22" rx="3" fill="#96d6d8"/><path d="M-16 0h32" stroke="#db725e" stroke-width="10" stroke-dasharray="8 4"/>';
}
}
function mkMakeEditor(){
const dialog=document.createElement('dialog');dialog.id='mk-layout';dialog.lang='zh-Hant';dialog.setAttribute('aria-label','自由佈置');
dialog.innerHTML=`<header><div><small id="ml-site"></small><h2>自由佈置</h2></div><button id="ml-cancel">取消</button></header>
<section><div class="ml-caption"><strong id="ml-count"></strong><button id="ml-clear">全部清空</button><button id="ml-snap" aria-pressed="true">✓ 貼齊格仔</button></div>
<svg id="ml-map" viewBox="0 0 320 240" aria-label="按住傢俬拖動，或者揀好再撳空位">
<defs><pattern id="ml-tile" width="20" height="20" patternUnits="userSpaceOnUse"><rect id="ml-ground" width="20" height="20" fill="#fff4d9"/><path d="M0 10H20M10 0V20" stroke="#e7dbbd" stroke-width=".6"/><path d="M0 20V0H20" fill="none" stroke="#dcc9a5" stroke-width="1.6"/></pattern>
<pattern id="ml-line" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#efcd9a"/><path d="M0 0V7" stroke="#fce6bb" stroke-width="5"/></pattern></defs>
<rect width="320" height="240" rx="14" fill="#186254"/><rect x="10" y="22" width="300" height="198" rx="3" fill="url(#ml-tile)"/>
<path fill="url(#ml-line)" d="M10 201h20v19H10zM290 201h20v19h-20zM75 195h26v25H75z"/>
<path id="ml-later" fill-rule="evenodd" fill="url(#ml-line)"/>
<g id="ml-door"><rect x="137" y="-22" width="46" height="22" fill="#b9e0c8"/>
<path d="M160 -3v-15m-5 6 5-6 5 6" fill="none" stroke="#25745e" stroke-width="2.5"/></g>
<g text-anchor="middle" font-weight="700" font-size="11" fill="#fff7d5"><text x="160" y="15">廚房　·　出餐口</text><text x="160" y="234">入　口</text></g>
<g id="ml-pieces" stroke-linejoin="round" stroke="#74452b" stroke-width="1.35"></g>
<g id="ml-links" stroke="#08765a" stroke-linecap="round" stroke-width="4" pointer-events="none"></g></svg>
<div id="ml-status" role="status"></div>
<div class="ml-tools"><button id="ml-undo">↶ 上一步</button><button id="ml-turn">↻ 旋轉</button><button id="ml-put">收起</button></div>
<div class="ml-caption"><b>添置座位</b><small id="ml-value"></small></div><div id="ml-benefit"></div>
<div id="ml-shop"></div>
<div class="ml-caption"><b>裝飾</b><small>唔加座位，每件售價 +1%</small></div>
<div id="ml-decor"></div>
<div class="ml-style"><button id="ml-reset">自動排齊</button><button id="ml-floor"></button><button id="ml-wall"></button></div>
</section><footer><div><small>可用現金</small><b id="ml-cash"></b></div><button id="ml-apply"></button></footer>`;
document.body.append(dialog);
const map=de('ml-map'),parts=de('ml-pieces'),msg=de('ml-status'),confirm=de('ml-apply'),storeBtn=de('ml-put'),shelf=de('ml-shop');
const keys=Object.keys(dn).filter(t=>!dn[t].style);
let d,selected,stock,gesture,seq,snap=true,history,initial,changed;
const copy=o=>JSON.parse(JSON.stringify(o));
const item=()=>d.items.find(o=>o.id===selected);
const remember=()=>{history.push([copy(d),selected]);if(history.length>40)history.shift()};
const amount=t=>stock[t]-d.items.filter(o=>o.type===t).length;
const charge=()=>{
let cost=(d.wall!==Ki?dn.wall.price:0)+(d.floor!==Ji?dn.floor.price:0);
for(const t of keys)cost+=Math.max(0,-amount(t))*dn[t].price;
return cost;
};

function seatPreview(t){
const a=dn[t],value=de('ml-value'),benefit=de('ml-benefit');
if(!a?.seat){
value.textContent='只計本店親營嘅訂單';
benefit.textContent='同組客人數達標，埋單有加成。搭枱分開計。';
return;
}
const rate=a.price/a.capacity,v=mkSeatOffer[t];
value.textContent=a.name+' · 每位成本 '+(Number.isInteger(rate)?'':'約')+'$'+Math.round(rate)+' · '+a.w+'×'+a.d+' 格';
benefit.textContent=v?'親營時，同組 '+v[0]+'–'+a.capacity+' 人埋單 +'+v[1]+'% · '+(t==='booth'?'唔搭枱，較易加餸':'搭枱分單計')
:{wood:'同向並排見綠線就可拼枱，最多四張坐八人。',table:'每位最平，兩組客都肯搭枱就可共用。',bar:'只接單人客，慳位之餘可以留大枱俾多人客。'}[t];
}
function caption(s,bad=false){msg.textContent=s;msg.dataset.bad=String(bad)}

let compact=new Set();
function draw(issue){
de('ml-ground').setAttribute('fill',['#fff4d9','#c9e7d1','#ffded2','#ead7af'][d.floor]);
map.children[1].setAttribute('fill',['#186254','#a34f49','#357784','#825f42'][d.wall]);

const e=mkEdge(),x=160-20*e,y=70+20*e;
de('ml-later').setAttribute('d','M10 22H310V220H10Z M'+x+' 22H'+(320-x)+'V'+y+'H'+x+'Z');
de('ml-door').setAttribute('transform','translate(0 '+y+')');
const wood=d.items.filter(a=>a.type==='wood');
const links=[];
for(const [i,a] of wood.entries())for(const b of wood.slice(0,i)){
if(issue||!mkJoins(a,b))continue;
const dx=b.x-a.x,dz=b.z-a.z,trim=16/Math.max(1,Math.hypot(dx,dz));
links.push('<path d="M'+(160+a.x*20+dx*trim)+' '+(70+a.z*20+dz*trim)+' L'+(160+b.x*20-dx*trim)+' '+(70+b.z*20-dz*trim)+'"/>');
}
de('ml-links').innerHTML=links.join('');
parts.innerHTML=d.items.slice().sort((a,b)=>Number(a.id===selected)-Number(b.id===selected)).map(a=>{
const c=dn[a.type],w=c.w*20,h=c.d*20,active=a.id===selected;
const tight=!issue&&compact.has(a.id);
const edge=issue?'#cd3722':tight?'#bd5a12':'#08765a';
return '<g data-id="'+a.id+'" transform="translate('+(160+a.x*20)+' '+(70+a.z*20)+') rotate('+(-90*a.rot)+')"><rect x="'+(-w/2-2)+'" y="'+(-h/2-2)+'" width="'+(w+4)+'" height="'+(h+4)+'" rx="6" stroke="'+(active||tight?edge:'none')+'" stroke-width="2.4" fill="'+(tight?'#ffdb96':active?(issue?'#ffcfbf':'#91e1b5'):'transparent')+'"/>'+mkPlanIcon(a.type)+(a.busy?'<circle cx="-13" cy="-17" r="4.4" fill="#225345" stroke="#fff4da"/>':'')+'</g>';
}).join('');
}
function paint(){
const a=item(),issue=mkIssue(d.items),cost=charge(),n=d.items.filter(o=>dn[o.type].seat).length;
const total=d.items.reduce((s,o)=>s+(dn[o.type].capacity||0),0);
const seatError=n&&!issue?mkSeatIssue(d.items):'';
changed=JSON.stringify(d)!==initial;
compact=new Set();
if(n&&!issue&&!gesture)for(const t of mkWalkBuild(.39,false,d.items).enclosed)compact.add(t.id);
seatPreview(a?.type);draw(issue);de('ml-count').textContent=n+' 張枱 · '+total+' 位';
de('ml-cash').textContent='$'+Math.floor(q).toLocaleString('en-US');
de('ml-clear').disabled=!d.items.length;de('ml-reset').disabled=!n;confirm.disabled=!!issue||cost>q||!n||!!seatError;
confirm.textContent=!n?'仲要擺 1 張枱':seatError?'請調整座位':cost>q?'尚欠 $'+Math.ceil(cost-q):!changed?'返回餐廳':cost?'確認佈置　$'+cost.toLocaleString('en-US'):'儲存佈置';
de('ml-turn').disabled=!a;de('ml-undo').disabled=history.length===0;
storeBtn.textContent=a?.busy?'有客使用':a&&amount(a.type)<0?'移除':'收起';
storeBtn.disabled=!a||a.busy||(!d.cleared&&dn[a.type].seat&&n<=1);
caption(issue||seatError||(compact.size?'橙框嘅枱太密，樓面行唔到枱邊。試吓留一格通道。':'')||(!d.items.length?'已清空，從下面揀傢俬，再拖去想擺嘅位置。':a?dn[a.type].name+' · '+(a.busy?'有客使用，可以連客搬位':dn[a.type].seat?(amount(a.type)<0?'拖去想擺嘅位置，確認佈置先扣錢':dn[a.type].desc):'裝飾可提升售價，合計上限 8%'):mkRoomStep<7?'斜紋區待擴建，撳傢俬就可以搬位。':'揀一件傢俬拖動，或者撳下面添置。'),!!(issue||seatError));
for(const t of keys){
const b=de('ml-add-'+t);b.querySelector('small').textContent=amount(t)>0?'庫存 ×'+amount(t):'$'+dn[t].price;
b.classList.toggle('active',a?.type===t);
}
for(const k of ['floor','wall']){
if(mkLook()){de('ml-'+k).textContent=k==='floor'?'主題地板':'主題牆身';continue}
const fee=d[k]!== (k==='floor'?Ji:Ki)?' +$250':'';
de('ml-'+k).textContent=(k==='floor'?'地板':'牆身')+' · '+['原木','薄荷','蜜桃','琥珀'][d[k]]+fee;
}
}
function add(t){
if(d.items.length>=120||mkIssue(d.items)){caption('請先處理紅色位置',true);return}
const a={type:t,x:0,z:0,rot:mkRoomStep<3&&dn[t].seat?3:0,id:'draft'+seq++};
function fits(x,z){a.x=x;a.z=z;return !mkIssue([...d.items,a])}
let ok=[[2.5,2.5],[4,4],[-4,4],[0,0],[-6,2],[6,2],[-6,5],[6,5]].some(p=>fits(...p));
if(!ok)outer:for(let z=-1;z<=6;z+=.5)for(let x=-6.5;x<=6.5;x+=.5)if(fits(x,z)){ok=true;break outer}
if(!ok&&(d.cleared||dn[t].seat)){
outer:for(let rot=0;rot<4;rot++){a.rot=rot;for(let z=-1.5;z<=7;z+=.5)for(let x=-7;x<=7;x+=.5)if(fits(x,z)){ok=true;break outer}}
}
if(!ok){seatPreview(t);caption('冇合適空位，試吓先搬開其他傢俬。',true);return}
remember();d.items.push(a);selected=a.id;paint();
}
for(const t of keys){
const b=document.createElement('button');b.id='ml-add-'+t;
const title={wood:'木枱',chair:'單椅',dessert:'甜品櫃'}[t]||dn[t].name;
const view=t==='long'?'-48 -34 96 68':t==='large'?'-39 -39 78 78':'-28 -27 56 54';

const v=mkSeatOffer[t],rule=v?v[0]+'–'+dn[t].capacity+' 人 +'+v[1]+'%':{wood:'可拼枱、搭枱',table:'搭枱 · 每位最平',bar:'單人客 · 慳位'}[t];
b.innerHTML='<svg viewBox="'+view+'" width="34" height="34" stroke="#74452b" stroke-width="1.5" aria-hidden="true">'+mkPlanIcon(t)+'</svg><span>'+title+(rule?' · '+dn[t].capacity+'位':'')+'</span>'+(rule?'<em>'+rule+'</em>':'')+'<small></small>';
b.onclick=()=>add(t);(dn[t].seat?shelf:de('ml-decor')).append(b);
}
de('ml-snap').onclick=e=>{snap=!snap;e.currentTarget.textContent=snap?'✓ 貼齊格仔':'自由移動';e.currentTarget.setAttribute('aria-pressed',snap)};
de('ml-clear').onclick=()=>{
if(gesture||!d.items.length)return;
remember();d.items=[];d.cleared=true;selected=null;paint();
};
de('ml-reset').onclick=()=>{
if(gesture)return;
const plan=mkResetSeats(d.items);
if(!plan){caption('空位不足，請先移開裝飾或收起部分傢俬。',true);return}
const moved=plan.some((a,i)=>a.x!==d.items[i].x||a.z!==d.items[i].z||a.rot!==d.items[i].rot);
if(!moved){caption('枱凳已經排好，毋須重設。');return}
remember();d.items=plan;selected=null;paint();
caption('枱凳已排好，儲存先會生效。撳「上一步」可還原。');
};
de('ml-undo').onclick=()=>{if(history.length){[d,selected]=history.pop();paint()}};
de('ml-turn').onclick=()=>{if(item()){remember();item().rot=(item().rot+1)%4;paint()}};
storeBtn.onclick=()=>{if(!storeBtn.disabled&&item()){remember();d.items.splice(d.items.indexOf(item()),1);selected=null;paint()}};
for(const k of ['floor','wall'])de('ml-'+k).onclick=()=>{if(mkLook())return caption('去商店換返懷舊冰室，就可以自選地板同牆身');remember();d[k]=(d[k]+1)%4;paint()};
function point(e){
const p=map.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
const xy=p.matrixTransform(map.getScreenCTM().inverse());return [(xy.x-160)/20,(xy.y-70)/20];
}
function move(e,up){
if(!gesture||e.pointerId!==gesture.id||!item())return;
const g=gesture,[px,pz]=point(e);
if(!g.moving&&(g.hit||!up)&&Math.hypot(px-g.x,pz-g.z)<.18)return;
if(!g.moving){remember();g.moving=true}
const round=x=>snap?Math.round(x*2)/2:Math.round(x*10)/10;
item().x=round(Math.max(-7.4,Math.min(7.4,px+g.dx)));
item().z=round(Math.max(-2.2,Math.min(7.3,pz+g.dz)));
const error=mkIssue(d.items);draw(error);caption(error||'綠框位置可以擺低',!!error);
}
map.onpointerdown=e=>{
if(gesture||e.button!==0)return;
const hit=e.target.closest('[data-id]')?.dataset.id;
if(hit)selected=hit;
if(!item())return;
map.setPointerCapture(e.pointerId);
const [x,z]=point(e);
gesture={x,z,id:e.pointerId,hit,dx:hit?item().x-x:0,dz:hit?item().z-z:0};
paint();
};
map.onpointermove=e=>move(e,false);
map.onpointerup=e=>{
if(gesture?.id!==e.pointerId)return;move(e,true);
const error=gesture.moving&&mkIssue(d.items);
if(error)[d,selected]=history.pop();
gesture=null;paint();if(error)caption(error+'，已放返原位。',true);
};
map.onpointercancel=map.onlostpointercapture=e=>{
if(gesture?.id!==e.pointerId)return;
if(gesture.moving)[d,selected]=history.pop();
gesture=null;paint();
};


let pressed=null;
dialog.addEventListener('touchstart',e=>{
const b=e.target.closest('button'),t=e.touches[0];
pressed=b&&!b.disabled&&e.touches.length===1?{b,x:t.clientX,y:t.clientY}:null;
},{passive:true});
dialog.addEventListener('touchcancel',()=>{pressed=null});
dialog.addEventListener('touchend',e=>{
const start=pressed;pressed=null;
if(!start||!e.cancelable||e.touches.length||e.target.closest('button')!==start.b)return;
const t=e.changedTouches[0];
if(Math.hypot(t.clientX-start.x,t.clientY-start.y)>10)return;
e.preventDefault();start.b.click();
},{passive:false});
function open(template,preselect){if(mkWorld.here522().mode60==='ship'||mkWorld.here522().pending60){X('外賣店使用打包工作枱。轉回堂食會還原原有佈置。');return}
if(dialog.open||mkWorld.sleeping)return;
Ys();Zi=true;gesture=null;seq=0;history=[];selected=null;
d={floor:Ji,wall:Ki,items:pn.map(({id,x,z,type,rot,table})=>({id,x,z,type,rot,busy:!!table&&table.state!=='free'}))};
stock=Object.fromEntries(keys.map(t=>[t,(Ti[t]||0)+pn.filter(o=>o.type===t).length]));
initial=JSON.stringify(d);
if(template&&d.items.every(a=>!a.busy)){remember();d.items=template.items.map(({type,x,z,rot})=>({type,x,z,rot,id:'draft'+seq++}))}
de('ml-site').textContent=de('chainName').textContent+' · '+(2*mkEdge())+' × '+(mkEdge()+2.4).toFixed(1)+' 格 · 暫停營業';
dialog.showModal();dialog.querySelector('section').scrollTop=0;paint();
if(preselect&&cn.length<4)add(preselect);
}
function close(){
gesture=null;Zi=false;if(dialog.open)dialog.close();Jy.getDelta();Es();
}
dialog.oncancel=e=>{e.preventDefault();close()};de('ml-cancel').onclick=close;
confirm.onclick=()=>{
if(gesture||!Zi)return;
if(!changed){close();return}
if(!d.items.some(a=>dn[a.type].seat)||mkIssue(d.items)||mkSeatIssue(d.items)||charge()>q){paint();return}
const inventory=Object.fromEntries(keys.map(t=>[t,Math.max(0,amount(t))]).filter(([,n])=>n));
const total=charge();
if(mkWorld.layout({...d,inventory},total)){
close();if(Ws==='overview')Dr('overview');X('佈置已儲存 · '+cn.length+' 張枱'+(total?' · −$'+total:''));
}else if(dialog.open)caption('儲存失敗，已還原原有佈置。',true);
};
return {open,close};
}

var mkCases;
function mkCaseLens(side){
const dist=Math.max(innerWidth>innerHeight?5.1:6.65,4.35*innerHeight/innerWidth);
return [.5*side,1.22,dist,-8.3*side,1.24,7.5,52];
}
function mkShowcases(){
const sample=window.mkSlot==='cases',targets=[];
const root=document.createElement('section');root.id='mk-cases';root.hidden=true;
root.setAttribute('aria-label','展示櫃');
const back=sample?'<b>展示櫃試玩 <small>不存檔</small></b><a href="?v=073">主選單</a>':'<b id="mc-branch"></b><button id="mc-back">返回餐廳</button>';
root.innerHTML='<header>'+back+'</header><div class="mc-body"><div class="mc-info"><div id="mc-icon"></div><div><b id="mc-name"></b><div id="mc-wait"></div></div><strong id="mc-time"></strong><button id="mc-open">檔口詳情</button></div><div class="mc-track"><i></i></div><span id="mc-tip"></span></div><nav aria-label="切換展示櫃"></nav>';
document.body.append(root);
const help=document.createElement('button');help.type='button';help.id='mc-help';help.textContent='?';
help.setAttribute('aria-label','幫助');help.setAttribute('aria-haspopup','dialog');help.onclick=mkOpenHelp;
root.querySelector('header').lastElementChild.before(help);
const nav=root.querySelector('nav'),bar=root.querySelector('.mc-track i');
const cases=[{s:re.find(s=>s.id==='dessert'),key:'desserts',name:'今日甜品',x:-8.3,az:.5},{s:re.find(s=>s.id==='siumei'),key:'roasts',name:'明爐燒味',x:8.3,az:-.5}];
const signs=[Wl,Rl,g0,x0,at.userData.sideSign,rn.userData.sideSign];
let prev,wasVisible;
const set=(id,v)=>{if(de(id).textContent!==v)de(id).textContent=v};
let focus,last=-1,flash=0;
function paint(){
if(!focus)return;
for(const c of cases){
const hot=!!K0(c.s);
if(hot!==c.hot){
c.hot=hot;c.btn.classList.toggle('mc-hot',hot);
c.btn.setAttribute('aria-label',c.name+(hot?'，可以加速':'，暫時冇嘢煮緊'));
}
}
const s=focus.s,job=K0(s),progress=job?job.cookT/job.cookDur:0;
if(s.name!==de('mc-name').textContent){de('mc-icon').innerHTML=mkIcon(s);set('mc-name',s.name)}
root.classList.toggle('mc-locked',!s.unlocked);
if(!s.unlocked){
set('mc-wait','未開檔 · $'+s.openCost.toLocaleString('en-US'));
return;
}
bar.style.transform='scaleX('+progress+')';
const seats=[];let waiting=0,ready=0,moving=0;
for(const t of mkTickets())for(const line of t.items)if(line.idx===s.idx&&line.delivered<line.num){
seats.push(t.seat);waiting+=line.num-line.delivered;ready+=line.ready;moving+=line.moving;
}
set('mc-wait',waiting?seats.join('、')+' 號枱 · 等緊 '+waiting+' 份':'未有落單');
set('mc-time',job?mkClock(job.cookDur-job.cookT)+' 秒':ready?'待送':moving?'送緊':'等單');
if(!job||performance.now()>flash)set('mc-tip',job?'連撳玻璃櫃，幫手加速出餐':waiting?'樓面會自動送餐':cases.some(c=>c.hot)?'另一個櫃有單，可以撳下面轉櫃':'等客人落單再撳櫃');
}
function select(c){
focus=c;flash=0;last=-1;
for(const entry of cases)entry.btn.setAttribute('aria-pressed',String(entry===c));
Dr(c.key);__proto3d.snapCam();paint();
}
function enter(key,boost=false){
const c=cases.find(o=>o.key===key);if(!c||Zi||mkWorld.sleeping)return;
if(!focus){
prev={view:Ws,az:te.tAz,pol:te.tPol,dist:te.tDist,target:te.tTarget.clone(),fov:te.tFov,auto:mkAuto,w:innerWidth,h:innerHeight};
wasVisible=signs.map(o=>o.visible);signs.forEach(o=>o.visible=false);
Ys();root.hidden=false;document.body.classList.add('mk-case-open');
if(!sample)set('mc-branch',de('chainName').textContent+' · 展示櫃');
}
select(c);if(boost)accelerate();
}
function close(){
if(!focus||sample)return;
focus=null;root.hidden=true;document.body.classList.remove('mk-case-open');
signs.forEach((o,i)=>o.visible=wasVisible[i]);
Dr(prev.view);
if(prev.w===innerWidth&&prev.h===innerHeight){
te.tAz=prev.az;te.tPol=prev.pol;te.tDist=prev.dist;te.tTarget.copy(prev.target);te.tFov=prev.fov;mkAuto=prev.auto;
}
__proto3d.snapCam();
}
K.traverse(o=>{if(o.isSprite&&o.userData.caseKey)targets.push(o)});
for(const c of cases){
const hit=new ht(fn.box,new Yn({colorWrite:false,depthWrite:false}));
hit.scale.set(3.46,3.18,1.34);hit.position.set(c.x,1.56,7.5);hit.rotation.y=c.az;
hit.updateMatrixWorld(true);hit.userData.caseKey=c.key;c.hit=hit;targets.push(hit);
const b=document.createElement('button');b.textContent=c.name;c.btn=b;b.onclick=()=>select(c);nav.append(b);
if(!sample){
const view=document.createElement('button');view.textContent=c.name;view.dataset.case=c.key;
view.onclick=()=>enter(c.key);de('mk-views').insertBefore(view,document.querySelector('[data-view="boss"]'));
}
}
function accelerate(){
const result=Q0(focus.s);
if(result){flash=performance.now()+450;set('mc-tip','⚡ 加速 +'+result.power+'%');paint()}
}
function tap(){
if(vs.intersectObject(focus.hit,false).length||targets.some(o=>o.isSprite&&o.userData.caseKey===focus.key&&vs.intersectObject(o,false).length))accelerate();
}
if(sample){Zy(11);enter('desserts')}
else{
de('mc-back').onclick=close;
de('mc-open').onclick=()=>{if(!focus||focus.s.unlocked)return;const s=focus.s;close();ui(s);const row=document.querySelector('[data-uprow="'+s.idx+'"]');if(row){row.classList.add('mc-target');setTimeout(()=>row.classList.remove('mc-target'),3000)}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
}
window.addEventListener('resize',()=>{if(focus)select(focus)});
return {targets,enter,tap,get active(){return !!focus},tick(){
if(!focus)return;
const now=performance.now();if(now-last>80||last<0){last=now;paint()}
}};
}

const mkButler=[
{buy:2.6,hire:2.5,fee:0}, {buy:2.6,hire:2.5,fee:.004},
{buy:2.6,hire:1.2,fee:.007},{buy:2,hire:1.2,fee:.01},
{buy:1.5,hire:1.2,fee:.014},{buy:1.2,hire:1.2,fee:.018}
];
function mkPace(){return mkButler[v.autoLv||an]||mkButler[0]}
var mkBuyDelay=2.6;
function mkAmount(n){return Number.isFinite(n)&&n>=0&&n<=1e12}
function mkCashError(){
console.warn('Skipped invalid transaction');
X('金額異常，已取消呢筆交易');
return false;
}
function mkManager(dt){
if(!Vt||!(an>0||v.autoLv>0)){mkBuyDelay=2.6;_f=0;return}
const cadence=mkPace();
if((an>0||v.autoLv>0)&&(_f-=dt)<=1e-8){
_f=cadence.hire;
const before=q,staff=re.filter(s=>s.unlocked&&!s.chefHired&&mkWorld.onSale(s));
if(staff.length&&window.__cp17?.managerHire(Ts())){
const hired=staff.find(s=>team3.at(s.id));
if(hired){
v.autoSpent+=before-q;
mkWorld.logBuy('聘請'+team3.cats[team3.at(hired.id).id].name+' · '+hired.name,before-q)
}
}
}
mkBuyDelay=Math.min(mkBuyDelay,cadence.buy)-dt;
if(mkBuyDelay>1e-8)return;
mkBuyDelay=cadence.buy;
const reserve=Ts(),options=Ar().options.filter(o=>(!re[o.idx]?.unlocked||mkWorld.onSale(re[o.idx]))&&o.delta>.01&&!o.taskBlocked&&mkAmount(o.cost)&&q-o.cost>=reserve);
if(!options.length)return;
const offer=v.autoLv>=5?options[0]:options.sort((a,b)=>a.cost-b.cost)[0];
const s=re[offer.idx];
if(!s||offer.kind!==(s.unlocked?'evo':'open')||offer.cost!==(s.unlocked?zr(s).cost:s.openCost))return;

const before=q;
const old=s.price,from=s.name;
if(Pi(s,true)){
const open=offer.kind==='open';
if(open)v.autoSpent+=before-q;
mkWorld.logBuy(open?'開檔 · '+s.name:from+' → '+s.name+'（餐牌 +$'+(s.price-old)+'）',before-q);
}
}

function mkFriendSide(i){return [2,9,0,3,9,1,0,3][i]}
function mkFriendAdd(i,points){
const n=v.regulars[i],next=Math.min(9999,n+points);
v.regulars[i]=next;
return Math.min(4,Math.floor(next/5))>Math.floor(n/5);
}
function mkFriendVisit(party,quality){
if(party.regular)return;
const paid=party.billItems?.length?party.billItems:[party.station];
const dishes=new Set(paid.map(x=>x.idx));
const guests=br.map((x,i)=>i).filter(i=>dishes.has(br[i][2]));
if(!guests.length)return;
const combos=guests.filter(i=>v.regulars[i]>=10&&dishes.has(mkFriendSide(i)));
const pool=combos.length?combos:guests;

const draw=Math.random()*pool.length,i=Math.floor(draw),id=pool[i];
const [name,,idx]=br[id],combo=combos.length>0;
const best=Math.max(...paid.filter(x=>x.idx===idx).map(x=>Number.isFinite(x.quality)?x.quality:quality));
if(draw-i>=.35+best*.01+(combo?.2:0))return;
const fast=v.regulars[id]>=20&&Number.isFinite(party.waitT)&&party.waitT<=15;
const points=Math.min(9999-v.regulars[id],(best>=15?2:1)+Number(combo));
party.regular=name;
v.regularVisits=Math.min(1e6,(v.regularVisits||0)+1);
if(fast)v.rep=xe(v.rep+.1,0,100);
const promoted=mkFriendAdd(id,points);

mkFriendVisit.last={ledger:v.regulars,text:name+(combo?' · 老友套餐':'')+' 好感 +'+points+(fast?' · 快手上菜 口碑 +0.1':'')};
Nn(.04);
if(v.regularVisits===30)X('熟客到訪 30 次 · 達成隱藏奶茶嘅到訪條件');
else if(promoted)X(name+' 好感 +'+points+' · Lv.'+eM(re[idx])+'　'+re[idx].name+' 小費機會提升');
}
function mkFriendTreat(i){
if(!br[i]||v.regulars[i]>9997||!en(80,"請熟客食"))return false;
const promoted=mkFriendAdd(i,2);
v.rep=xe(v.rep+1,0,100);
Nn(.25);
X(br[i][0]+(promoted?' 升到 Lv.'+eM(re[br[i][2]]):' 好感 +2')+' · 口碑 +1');
return true;
}
function mkFriends(){
const visits=v.regularVisits||0;
const last=mkFriendVisit.last;
const open=de('upList')?.querySelector('.fr518 details[open]')?' open':'';
let html='<section class="fr518 intro"><strong>本店熟客到訪 '+visits+' 次</strong><span>隱藏奶茶 · 到訪條件 '+Math.min(visits,30)+'/30</span>'+
(last?.ledger===v.regulars?'<p>上次到訪　'+last.text+'</p>':'')+
'<p>堂食埋單或外賣準時送達，有最愛餐品就有機會遇到熟客。每單最多 1 位，每 5 點好感升 1 級。</p>'+
'<details'+open+'><summary>點加好感？升級有咩用？</summary>'+
'<p>熟客到訪，好感 +1。最愛餐品嘅品質達 15 就 +2。遇到機會由 35% 起，每點品質加 1 個百分點。</p>'+
'<p>最愛檔口嘅小費機會每級加 2 個百分點，總機會最高 60%。</p>'+
'<p>Lv.3 同一單叫齊指定兩款就係老友套餐。優先抽套餐熟客，揀中後遇到機會再加 20 個百分點，好感額外 +1。</p>'+
'<p>Lv.5 熟客到訪時，首份餐喺 15 秒內上枱，額外加 0.1 口碑。</p>'+
'<p>請食 $80　好感 +2、口碑 +1、名氣 +0.25，唔算到訪。</p></details></section>';
const lines=['朝早一杯，成日都夠精神。','放學最掛住呢一啖！','趕住交更，唔該快手啲。','開會之前要醒一醒神。','睇波前，梗係要食飽先。','等陣！影低張相先。','外脆內軟，熱辣辣最好食。','行過街口已經聞到香味。'];
br.forEach(([name,icon,idx],i)=>{
const dish=re[idx],side=re[mkFriendSide(i)],lv=eM(dish),pts=v.regulars[i];
const ready=dish.unlocked&&side.unlocked;
const step=lv===5?'已滿級':'差 '+(lv*5-pts)+' 點升級';
const tip=Math.round(ji(dish)*100);
const go=dish.unlocked&&!side.unlocked?side:dish;
html+='<article class="fr518"><div class="fr518Top"><b>'+icon+' '+name+'　Lv.'+lv+'</b><small>'+step+'</small></div>'+
'<div class="fr518Rail" aria-hidden="true"><i style="width:'+Math.min(100,pts*5)+'%"></i></div>'+
'<div>好感 '+pts+'　「'+lines[i]+'」</div>'+
'<div class="fr518Pair">'+mkIcon(dish)+'<div><b>最愛 '+dish.name+'</b><br>'+(dish.unlocked?'小費機會 '+tip+'%'+(lv>1?'（已計好感加成）':''):'未開檔')+'</div></div>'+
'<div class="fr518Pair">'+mkIcon(side)+'<div><b>Lv.3 老友套餐 · 配'+side.name+'</b><br>'+(lv<3?'未解鎖':!ready?'未齊檔口':'已解鎖 · 配齊額外 +1 好感')+'</div></div>'+
'<div>Lv.5 快手上菜 · '+(lv<5?'未解鎖':'已解鎖 · 15 秒內 +0.1 口碑')+'</div>'+
'<div class="fr518Btns"><button data-paction="regular:'+i+'" '+(q<80||pts>9997?'disabled':'')+'>請食 $80 · 好感 +2</button>'+
'<button data-paction="rBay:'+go.idx+'">睇'+go.name+'檔</button></div></article>';
});
return html;
}

function mkReceipt61(rows,total){
 const weight=rows.reduce((n,x)=>n+x.amt,0),cents=Math.round(total*100);
 let through=0,posted=0;
 for(const [j,x] of rows.entries()){
  through+=x.amt;
  const paid=j===rows.length-1?cents:Math.round(cents*(weight?through/weight:(j+1)/rows.length));
  si.push({t:nn,idx:x.idx,amt:(paid-posted)/100});posted=paid
 }
}
function mkPaidExtras(party){
const paid=party.billItems?.length?party.billItems:[party.station];
for(const key of ['delivery','challenge']){
const task=v[key];
if(!task)continue;
const count=paid.reduce((n,item)=>n+Number(item?.idx===task.idx),0);
if(!count)continue;
task.got=Math.min(task.need,task.got+count);
if(task.got<task.need)continue;
if(!mkAmount(q+task.reward)){X('現金已達上限，請先使用部分現金。');continue}
v[key]=null;
if(key==='delivery')v.deliveryDone++;
tt(q+task.reward);
X((key==='delivery'?'🛵 銷量獎':'🏆 挑戰訂單')+'完成 +$'+task.reward);
}
}
function mkRestoreExtra(key,o){
if(!o||typeof o!=='object'||!Number.isInteger(o.idx)||!re[o.idx]?.unlocked||
(o.endsAt&&o.endsAt<=Date.now()))return null;
if(!Number.isSafeInteger(o.need)||o.need<1)o.need=key==='delivery'?3:5;
if(!Number.isSafeInteger(o.got)||o.got<0)o.got=0;
if(!mkAmount(o.reward)||!o.reward)o.reward=key==='delivery'?300+re[o.idx].price*4:500+re[o.idx].price*6;
return o;
}
function mkBill(it){
const s=re[it.idx];
return {...it,id:s.id,trait:-1,price:mkAmount(it.price)&&it.price?it.price:s.price,
quality:mkAmount(it.quality)?it.quality:0,equip:mkAmount(it.equip)?it.equip:0};
}
function mkFixPlate(job){
const z=job.snap,s=re[job.idx];
if(!z)return null;
if(!mkAmount(z.menu)||!z.menu)z.menu=s.price;
if(!mkAmount(z.rate))z.rate=0;
return z;
}

const mkFlow=(()=>{
let recent=[],cooks=[],button,pass,focusBay='',next=0,last='';
function order(job,saved){
const known=Number.isFinite(saved?.age)&&saved.age>=0;
job.placed=nn-(known?saved.age:0);
if(job.table&&job.cust&&!Number.isFinite(job.cust.start73))job.cust.start73=job.placed;
if(saved?.partial||saved&&!known)job.partial=true;
if(job.snap?.cooked)job.readyAt=nn-(known&&Number.isFinite(saved.wait)?Math.min(saved.age,Math.max(0,saved.wait)):0);
return job;
}
function snapshot(job){
return {age:+(nn-job.placed).toFixed(4),wait:job.readyAt==null?null:+(nn-job.readyAt).toFixed(4),partial:!!job.partial};
}
function ready(job){
job.readyAt=nn;crew70?.cup73.ready(job);invalidate();
if(!job.partial&&Number.isFinite(job.placed)&&nn>=job.placed)cooks.push({s:job.station,at:nn,time:nn-job.placed});
}
function served(job){
if(job.partial||!Number.isFinite(job.placed)||!Number.isFinite(job.readyAt))return;
crew70?.cup73.served(job,nn);recent.push({at:nn,k:job.readyAt-job.placed,f:nn-job.readyAt,q:job.queuedFor,pick:job.pickedAt-job.readyAt});
}
function invalidate(){next=0}
function reset(){recent=[];cooks=[];invalidate();for(const s of re)s.onPass=0}

function scan(){
while(recent.length&&recent[0].at<nn-60)recent.shift();
while(cooks.length&&cooks[0].at<nn-60)cooks.shift();
const stalls=new Map();
for(const s of re)if(s.unlocked)stalls.set(s,{s,count:0,waiting:0,done:0,reserved:0,remaining:Infinity,moving:0,old:0,queue:0,total:0,n:0});
for(const p of cooks){
const a=stalls.get(p.s);
if(a){a.n++;a.total+=p.time}
}
let waiting=0,cooking=0,held=0,onWay=0,oldFloor=0,pickup=0;
for(const job of In){
if(job.type!=='serve'||!job.snap&&!fine60.canStart(job))continue;
const s=job.station;
const a=stalls.get(s);if(!a)continue;
if(job.snap?.cooked){
a.done++;held++;pickup=Math.max(pickup,nn-job.readyAt);continue;
}
const age=nn-job.placed;
a.count++;a.old=Math.max(a.old,age);
if(job.snap&&job.snap.crew70!=='waiting'){cooking++;if(job.snap.relief)a.relief=true;a.remaining=Math.min(a.remaining,mkTimeLeft(job.snap))}
else {waiting++;a.waiting++;a.queue=Math.max(a.queue,age)}
}
oldFloor=pickup;
mkClaimedPlates((plate,carried)=>{
const a=stalls.get(plate.station);
if(!a)return;
const age=nn-plate.readyAt;
if(carried){a.moving++;onWay++}
else{a.done++;a.reserved++;held++;pickup=Math.max(pickup,age)}
oldFloor=Math.max(oldFloor,age);
});


let blocked=0,oldKitchen=0,slowest=null,worst=0;
for(const a of stalls.values()){
oldKitchen=Math.max(oldKitchen,a.old);
a.mean=a.n?a.total/a.n:null;
a.active=a.count+a.done+a.moving;
const score=Math.max(a.queue/6,a.old/14);


if(!a.active)a.label='空閒';
else if(a.waiting&&a.done-a.reserved>=4){a.label='等取';blocked+=a.waiting;continue}
else if(score>=1)a.label='慢';
else if(a.waiting)a.label='排隊';
else if(!a.count)a.label=a.done?'待取':'送緊';
else if(a.n&&a.mean<=8&&a.old<=8)a.label='快';
else a.label='煮緊';
if(score>worst||(score>0&&score===worst&&a.waiting>slowest.waiting)){slowest=a;worst=score}
}
const kSlow=worst>=1,fSlow=pickup>=4||oldFloor>=9||blocked>0;
const kN=waiting+cooking,fN=held+onWay;
const k={count:kN,slow:kSlow,status:kSlow?'偏慢':blocked?'等取餐':!kN?'空閒':waiting?'排隊':'順暢',old:oldKitchen};
const f={count:fN,slow:fSlow,status:fSlow?'偏慢':!fN?'空閒':held?'待取':'送緊',old:oldFloor};
const n=recent.length;
if(n){
k.avg=recent.reduce((x,d)=>x+d.k,0)/n;f.avg=recent.reduce((x,d)=>x+d.f,0)/n;

if(recent.every(d=>Number.isFinite(d.q)&&d.q>=0&&d.q<=d.k&&d.pick>=0&&d.pick<=d.f)){
k.queue=recent.reduce((x,d)=>x+d.q,0)/n;f.pick=recent.reduce((x,d)=>x+d.pick,0)/n;
}
}
return {k,f,n,slowest,waiting,cooking,held,onWay,blocked,pickup,rows:[...stalls.values()]};
}
function summary(x){
const {k,f,slowest:a,blocked}=x;
if(blocked)return ['樓面未清到出餐口','有 '+blocked+' 份等緊騰出位置先可以煮。先處理送餐。'];
if(k.slow&&f.slow)return ['廚房同樓面都慢','先送走煮好嘅餐，再幫「'+a.s.name+'」加速。'];
if(f.slow)return ['慢喺樓面送餐',x.held?'有 '+x.held+' 份煮好等緊攞。'+(wr()<Bl()?'可以加派樓面。':Ft<19?'可以訓練樓面行快啲。':'樓面已滿級，留意送餐距離。'):'餐點已有人跟進，送到枱要耐啲。'];
if(k.slow)return ['慢喺「'+a.s.name+'」','呢檔仲有 '+a.count+' 份未煮好。'+(crew70?.enabled()?'撳圖案加速，或者去「頂更」安排優先煮。':a.s.chefHired?'可以撳檔口加速。':'老闆頂緊檔，可以加速或者請廚師。')];
if(!k.count&&!f.count)return ['暫時冇餐要出',mkWorld.door.length?'門口有客等位，留意枱位安排。':'等下一張單再睇。'];
return [x.waiting?'有餐排隊，暫時未算慢':'出餐順暢','暫時唔使加人，留意有冇餐等得太耐。'];
}
const rank={'慢':0,'等取':1,'排隊':2,'快':3,'煮緊':4,'待取':5,'送緊':6,'空閒':7};
const names=['奶茶','鴛鴦','菠蘿油','蛋撻','餐蛋麵','車仔麵','燒味','豬扒飯','甜品','紅豆冰','西多士','沙嗲麵','雲吞麵','咖喱飯'];
function tile(a){
const label=a.label==='等取'?'待取':a.label;
const name=a.s.name.length<=3?a.s.name:a.s.name==='咖啡奶蓋'?'奶蓋':names[a.s.idx];
const qty=a.waiting||({'待取':a.done,'送緊':a.moving})[label]||((a.count>1)?a.count:0);
const badge=a.waiting?'等':a.count>1?'煮':label;
const detail='煮緊 '+(a.count-a.waiting)+' · 等煮 '+a.waiting+' · 待取 '+a.done;
return '<span class="'+(groupMeal63(a.s.idx)?'bulk63':'')+'" data-bay="'+a.s.idx+'" data-pace="'+a.label+'" data-plates="'+(a.count&&a.done?a.done:'')+'" title="'+a.s.name+' · '+detail+'">'+
mkIcon(a.s)+'<span>'+name+'</span><span class="mk-meter"'+(a.s.nextSecs?'':' hidden')+'></span><em>'+badge+(qty?' '+qty:'')+'</em></span>';
}
function paint(force=false){
if(!button||(!force&&nn<next))return;
next=nn+.1;
const {k,f,rows,slowest,blocked,held,onWay}=scan();
for(const a of rows){
const s=a.s,sec=mkClock(a.remaining);
s.onPass=a.done;s.wait60=a.waiting;
if(sec!==s.nextSecs){
s.nextSecs=sec;
const clock=document.getElementById('mk-timer-'+s.idx);
if(clock){if(!sec){clock.hidden=clock.disabled=true;clock.textContent='';clock.dataset.queue='';clock.dataset.gold='false';clock.removeAttribute('aria-label')}else clock.textContent=sec+(clock.dataset.unit??'秒')}
const info=document.getElementById('mk-eta-'+s.idx);
if(info)info.textContent=sec?'下一份 '+sec+' 秒':'';
}
}
if(pass.dataset.count!==String(held)){
pass.dataset.count=held;pass.hidden=!held;
pass.textContent=String(held);pass.setAttribute('aria-label','出餐口待取 '+held+' 份');
}
const cap=innerWidth<370?5:6;
const shown=rows.length<=cap?rows:rows.slice().sort((a,b)=>Number(groupMeal63(b.s.idx))-Number(groupMeal63(a.s.idx))||(b===slowest)-(a===slowest)||rank[a.label]-rank[b.label]).slice(0,cap-1);
shown.sort((a,b)=>a.s.x-b.s.x);
const left=rows.length-shown.length;
const title=k.slow?'廚房慢 · '+slowest.s.name:blocked?'出餐口已滿':k.count?'廚房順暢':'廚房空閒';
const shop60=mkWorld.here522(),orders60=shop60?.ship60?.orders||[],floor=shop60?.mode60==='ship'?'包'+orders60.filter(a=>a.state==='pack').length+' 交'+orders60.filter(a=>a.state==='ready').length+' 送'+orders60.filter(a=>a.state==='ride').length:f.slow?'樓面慢':f.count?'樓面順暢':'樓面空閒';
const door=mkWorld.door;
const doorNote=door.length&&shown.length<=3?'<small class="mk-queue">等位 '+door.length+' 組<br>最耐 '+Math.max(...door.map(mkWaited))+' 秒</small>':'';
const h='<span class="mk-speed-head"><b class="'+(k.slow?'late':'')+'">'+title+'</b><b class="'+(f.slow?'late':'')+'">'+floor+' ›</b></span>'+
'<span class="mk-plates">'+shown.map(tile).join('')+doorNote+(left?'<strong>+'+left+'</strong>':'')+'</span>';
if(h!==last){
button.classList.toggle('few',shown.length<=2);button.innerHTML=h;last=h;
button.setAttribute('aria-label',title+'，'+floor+'。'+shown.map(a=>a.s.name+'煮緊'+(a.count-a.waiting)+'份，等煮'+a.waiting+'份，待取'+a.done+'份').join('，')+'。查看全部檔口');
}

const timers=button.querySelectorAll('.mk-meter');
shown.forEach((a,i)=>{
const sec=a.s.nextSecs,txt=sec?sec+'秒':'';
if(timers[i].textContent!==txt)timers[i].textContent=txt;
});
}
function placePass(point){
if(!pass||pass.dataset.count==='0')return;
const line=point(0,1.29,-4.31);
pass.hidden=line.off||line.y<48||line.y>innerHeight-54;
if(pass.hidden)return;

const edge=re.filter(s=>s.unlocked&&s.onPass).map(s=>point(s.x-.55,1.26,-4.31)).sort((a,b)=>a.x-b.x)[0]||line;
const low=edge.x<29;
const x=Math.min(innerWidth-15,Math.max(15,edge.x-14));
const y=low?point(0,.67,-3.79).y:edge.y;
pass.style.left=x+'px';pass.style.top=y+'px';
return Math.max(y+12,point(0,1.22,-3.80).y);
}
function board(action){
const x=scan(),door=mkWorld.door;
const wait=door.length?'門口 '+door.length+' 組等位 · 最耐 '+Math.max(...door.map(mkWaited))+' 秒':'門口暫時冇人等位';
const guided=mkTutor.active();
const items=x.rows.sort((a,b)=>(String(b.s.idx)===focusBay)-(String(a.s.idx)===focusBay)).map(a=>{
const text=[a.label==='等取'?'出餐口已滿':'',a.waiting?'等煮 '+a.waiting:'',a.count>a.waiting?'煮緊 '+(a.count-a.waiting)+(a.relief?' · 加爐中':''):'',a.done?'待取 '+a.done:'',a.moving?'送緊 '+a.moving:''].filter(Boolean).join(' · ')||'暫時冇單';
return '<button class="mk-stall-row" '+(guided?'disabled ':'')+(String(a.s.idx)===focusBay?'aria-current="true"':'')+' data-pace="'+a.label+'" data-mk="bay:'+a.s.idx+'">'+mkIcon(a.s)+
'<span><b>'+a.s.name+'</b><small>'+text+(a.count?'<br>已等最耐 '+Math.floor(a.old+.000001)+' 秒':'')+'</small><small id="mk-eta-'+a.s.idx+'">'+(mkClock(a.remaining)?'下一份 '+mkClock(a.remaining)+' 秒':'')+'</small></span><span><em>'+(a.label==='等取'?'塞滿':a.label)+'</em><small>'+(a.n?'平均 '+a.mean.toFixed(1)+' 秒':'未有平均')+'</small></span></button>';
}).join('');
return '<div class="mk-bar"><h3>各檔出餐</h3><b>'+(guided?'睇每檔狀態':'撳圖睇檔口')+'</b></div><div class="mk-pass-line">出餐口待取 <b>'+x.held+' 份</b>　樓面送緊 <b>'+x.onWay+' 份</b></div><p>平均時間由落單計到煮好，統計最近 60 秒。<br><b>'+wait+'</b></p>'+
'<section class="mk-bays">'+items+'</section>'+panel(action,x)+(guided?'':action('orders','即時餐單','quiet'));
}
function mount(){
button=document.createElement('button');button.id='mk-flow';button.type='button';
button.title='查看出餐速度同即時餐單';
button.onclick=e=>{
focusBay=e.target.closest('[data-bay]')?.dataset.bay??'';
if(mkWorld.here522().mode60==='ship')return business60.show();mkPage.show(mkTutor.active()&&!mkWorld.lesson.paid?'orders':'pace');
};
pass=document.createElement('div');pass.id='mk-pass-count';pass.hidden=true;
document.body.append(pass);
const hud=document.querySelector('.hud');hud.append(button);paint(true);
const offsetToast=()=>de('toast').style.top=Math.ceil(hud.getBoundingClientRect().bottom+8)+'px';
if(window.ResizeObserver)new ResizeObserver(offsetToast).observe(hud);
offsetToast();
}
function panel(action,x=scan()){
const {k,f,n,slowest:a}=x;
const [title,tip]=summary(x);
function lane(o,name,line,staff){
return '<div class="'+(o.slow?'slow':o.count?'go':'idle')+'"><b>'+name+'<em>'+o.status+'</em></b><span>'+staff+'</span><span>'+line+'</span><span>'+(o.count?'最耐 '+Math.floor(o.old)+' 秒':'暫時冇單')+'</span></div>';
}
const kitchen=k.slow&&!x.blocked;
const average=n?'近 60 秒上枱 '+n+' 份 · 每份平均<br>落單 → 煮好 <b>'+k.avg.toFixed(1)+' 秒</b>　煮好 → 上枱 <b>'+f.avg.toFixed(1)+' 秒</b>':'有餐上枱後會顯示兩段平均時間';
return '<article class="mk-pace"><h3>'+title+'</h3><p>'+tip+'</p><div class="mk-lanes">'+
lane(k,'廚房','排隊 '+x.waiting+' · 煮緊 '+x.cooking,crew70?.enabled()?'共用廚師 '+crew70.team().length+'／'+crew70.limits().cooks+' 人':'有廚師 '+x.rows.filter(r=>r.s.chefHired).length+'／'+x.rows.length+' 檔')+lane(f,'樓面','待取 '+x.held+' · 送緊 '+x.onWay,'忙緊 '+$e.filter(w=>w.state!=='idle').length+'／'+$e.length+' 人')+'</div>'+
'<p class="mk-mean">'+average+(Number.isFinite(k.queue)?'<br>排隊 '+k.queue.toFixed(1)+' 秒 · 製作 '+(k.avg-k.queue).toFixed(1)+' 秒<br>待取 '+f.pick.toFixed(1)+' 秒 · 送餐 '+(f.avg-f.pick).toFixed(1)+' 秒':'')+'</p>'+
(mkTutor.active()?'':f.slow?action('floor','睇樓面人手','quiet'):kitchen?action('stall:'+a.s.idx,'睇'+a.s.name+'檔','quiet'):'')+'</article>';
}
return {summary,order,snapshot,ready,served,reset,invalidate,scan,mount,paint,panel,board,placePass};
})();

function mkTrainingRate(level=tn){return 1+level*4/100}
function mkCookSeconds(s,speed,staffed){
const raw=1/Math.pow(1.015,Math.min(hM(s),18))/speed/(1+v.reno[4]*.03);
const factor=raw>=.48?raw:.38+.1/(1+(.48-raw)/.1);
return s.cycleSec*factor/(staffed?1.16:hands65.local()&&!mkTutor.active()?.88:.70)/mkTrainingRate();
}
var mkTrainingNote;
function mkTrainingSuccess(cost){
if(!de('upgradePanel').classList.contains('show')||vt!=='manage'){
X('廚師訓練 Lv.'+tn+' · 本店製作速度 +'+tn*4+'%');return;
}
const note=mkTrainingNote={level:tn,shop:mkWorld.current,cost};
As(true);
const row=de('upList').querySelector('.mk-training');
row?.animate?.([{backgroundColor:'#bbefd3'},{backgroundColor:getComputedStyle(row).backgroundColor}],{duration:850});
setTimeout(()=>{
if(mkTrainingNote!==note)return;
mkTrainingNote=null;
if(de('upgradePanel').classList.contains('show')&&vt==='manage')As(true);
},1800);
}
function mkTrainingRow(){
const full=tn>=5,cost=Lf(),canBuy=!full&&q>=cost;
const price=full?'已滿級':'⬆ 訓練<small>$'+cost.toLocaleString('en-US')+'</small>'+
(canBuy?'':'<small>差 $'+Math.ceil(cost-q).toLocaleString('en-US')+'</small>');
const note=mkTrainingNote;
const effect=note&&note.level===tn&&note.shop===mkWorld.current?
'✓ 已訓練 · −$'+note.cost.toLocaleString('en-US')+'<br><strong>本店製作速度 +'+tn*4+'%</strong>':
'本店全部檔口 · 製作速度<br><strong>+'+tn*4+'%'+(full?'':' → +'+(tn+1)*4+'%')+'</strong>';
return '<div class="upRow mk-training'+(canBuy?' afford':'')+'"><div class="upIcon">👨‍🍳</div>'+
'<div class="upInfo"><b>訓練廚師</b><span class="lv">Lv.'+tn+'/5</span><small role="status">'+effect+'</small></div>'+
'<button class="upBtn" data-upaction="chefTrain" data-rank="'+tn+'" '+(canBuy?'':'disabled')+'>'+price+'</button></div>';
}
function mkTraffic(count=re.filter(s=>mkWorld?mkWorld.onSale(s):s.unlocked).length){
return 1+Math.min(4,Math.max(0,count-1))*.055;
}
function mkSlots(s,active=s.chefHired){
return 1+Number(!!active&&s.equip>=2);
}
function mkBatch(s){
const p=team3?.at(s.id);
if(!p)return 1;
const twin=team3.cats[p.id].skill===0?.1:0;
return 1+twin+(1-twin)*(p.rank===4?.5:p.rank>=2?1/3:0);
}
function mkStart(job,s,duration,paired=false){
if(job.cust.firstTea)duration=3*mkLookTime(s)/mkTrainingRate();
if(Number.isFinite(job.placed))job.queuedFor=nn-job.placed;
job.snap={cat:s.cat??null,menu:s.price,rate:At(s),progress:0,cooked:false,
cookDur:duration,tapCount:0,paired};
}
function mkDone(job,s){
const z=job.snap;
if(z.tapCount&&!z.rang60&&nn-mkLastBell>.14){mkLastBell=nn;mkPulse(s,true,0,z.tapCount)}
z.cooked=true;z.progress=1;if(job.cust?.terms?.service72)crew70?.shift.done(z,s);mkFlow.ready(job);
if(z.cat!=null){
team3.finish(z.cat);
if(window.__parity)__parity.onCook({mastery:team3.person(z.cat)?.xp||1});
}
job.cust.quality=z.rate;
}
let goldHint64=false;
function mkKitchen(dt){if(crew70?.enabled())return crew70.kitchen(dt);if(mkWorld)fine60.priority();
for(const s of re){
if(!s.unlocked)continue;
const list=In.filter(j=>j.type==='serve'&&j.station===s);
const cooking=list.filter(j=>j.snap&&!j.snap.cooked);
for(const j of cooking){
const z=j.snap;
if(!(z.cookDur>0))z.cookDur=on(s);
z.progress=Math.min(hands65.brewing(j)?.98:1,z.progress+dt/z.cookDur);
if(z.progress>=1-1e-9)mkDone(j,s);
}
if(!goldHint64&&s.chefHired&&gold64(s,K0(s))){goldHint64=true;X('撳金色秒數，即刻出餐！')}
 const ready=list.filter(j=>j.snap?.cooked).length;
const active=cooking.filter(j=>!j.snap.cooked);
const next=list.filter(j=>!j.snap&&(fine60.canStart(j)||(j.placed=nn,false)));
const slots=mkSlots(s);

let mains=active.filter(j=>!j.snap.relief&&!(s.chefHired&&j.snap.progress>=.70&&hands65.brewing(j))).length;
while(next.length&&mains<slots&&ready+active.length<4){
const job=next.shift(),duration=on(s)*(.96+Math.random()*.08)*(Yl()?.8:1);
mkStart(job,s,duration);
const p=team3.at(s.id);
if(p){

const cadence=p.rank===4?2:p.rank>=2?3:0;
p.batches=Math.min(cadence,(p.batches||0)+1);
const pair=cadence&&p.batches===cadence;
if(next.length&&ready+active.length<3&&(pair||(team3.cats[p.id].skill===0&&Math.random()<.10))){
if(pair)p.batches=0;
const second=next.shift();
mkStart(second,s,duration,true);job.snap.paired=true;

const id=active.some(j=>j.snap.pairId===1)?2:1;
job.snap.pairId=second.snap.pairId=id;active.push(second);mains++;
Un('雙份同煮',s.x,2.55,-5.9,'#b45309');
}
}
active.push(job);mains++;
}


if(slots===1&&s.chefHired&&active.length&&active.length+ready<4&&next.length>=2
&&!active.some(j=>j.snap.relief)&&team3.at(s.id)?.rank>=2){
const oldest=next.reduce((a,b)=>a.placed<=b.placed?a:b);
if(Number.isFinite(oldest.placed)&&nn-oldest.placed>=6-1e-8){
mkStart(oldest,s,on(s)*(.96+Math.random()*.08)*(Yl()?.8:1));
oldest.snap.relief=true;active.push(oldest);
}
}
s.busy=active.length;s.bar.visible=!!active.length;
if(active.length){
const value=active.reduce((a,b)=>mkTimeLeft(a.snap)<=mkTimeLeft(b.snap)?a:b).snap.progress;
s.barFill.scale.x=Math.max(.001,.84*value);s.barFill.position.x=-.42+s.barFill.scale.x/2;
}
}
}
function mkShareTray(job){
if(job.side)return;
const i=In.findIndex(j=>j.cust===job.cust&&!hands65.skip(j)&&j.snap?.cooked&&(Ft>=4||j.station!==job.station));
if(i>=0)job.side=In.splice(i,1)[0];
}
function mkPick(w){
const job=w.task,s=job.station,t=job.table;
const claim=ticket=>Object.assign(ticket,{pickedAt:Number.isFinite(ticket.placed)?nn:null,cat:ticket.snap.cat,menu:ticket.snap.menu,rate:ticket.snap.rate,paired:ticket.snap.paired});
claim(job);
mkShareTray(job);
w.tray.visible=true;mkFlow.invalidate();
if(job.side){
claim(job.side);
w.food=new Se;w.tray.add(w.food);
mkDishMesh(w.food,s,-.20,.05,0,.56);
mkDishMesh(w.food,job.side.station,.20,.05,0,.56);
}else w.food=mkDishMesh(w.tray,s,0,.05,0,.8);
bs(w,[[t.servePos.x,t.servePos.z]],()=>{
const extra=w.task.side;Ly(w); if(extra){w.task=extra;Ly(w)}
});
}
function Iy(){
if(!In.length||mkWorld?.here522?.().mode60==='ship')return;
const free=$e.filter(w=>w.state==='idle'&&!hands65.resting(w)&&!crew70?.shift.unavailable(w));
while(free.length&&In.length){
let i=In.findIndex(j=>j.type==='clean'&&Cn<=55);
if(i<0&&cn.filter(t=>t.state==='free').length<2)i=In.findIndex(j=>j.type==='clear');
if(i<0)i=In.findIndex(j=>!j.ship&&!hands65.skip(j)&&(j.type!=='serve'||j.snap?.cooked));
if(i<0)return mkReturnIdle(free);

const job=In.splice(i,1)[0],goal=job.type==='serve'?{x:job.station.x,z:-3.15}:job.type==='clean'?{x:-11.4,z:5.2}:job.table.servePos;
let best=0,cost=Infinity;
for(let k=0;k<free.length;k++){
const w=free[k],p=w.char.group.position,d=mkStand(w).cost(p,goal.x,goal.z,job.type==='clear'?job.table:null);
if(d<cost){best=k;cost=d}
}
const w=free.splice(best,1)[0];w.task=job;w.state='busy';
if(job.type==='serve'){
if(Ft>=4)mkShareTray(job);
const target=job.station.x+((w.idx??0)%3-1)*.19;
bs(w,[[target,-3.15]],()=>mkPick(w));
}else if(job.type==='clean')bs(w,[[-11.4,5.2]],()=>{w.state='cleaningToilet';w.timer=2.4});
else bs(w,[[job.table.servePos.x,job.table.servePos.z]],()=>{w.state='clearing';w.timer=.7});
}
}
function mkTimeLeft(z){
if(!z||z.crew70==='waiting'||z.cooked||z.progress>=1||!Number.isFinite(z.cookDur)||z.cookDur<=0)return Infinity;
return (1-z.progress)*z.cookDur+(z.walk70||0);
}
function mkClock(seconds){
return Number.isFinite(seconds)?Math.max(1,Math.ceil(seconds-1e-8)):0;
}
function K0(s){
let front=null,left=Infinity;
for(const j of In)if(j.station===s){
const t=mkTimeLeft(j.snap);
if(t<left){front=j;left=t}
}
if(!front)return null;
const z=front.snap;
return {task:front,cookDur:z.cookDur,get cookT(){return z.progress*z.cookDur},set cookT(v){
z.progress=Math.min(1,v/z.cookDur);if(z.progress===1)z.rang60=true;
if(z.paired&&z.pairId)for(const j of In){
const mate=j.snap;
if(j.station===s&&mate?.paired&&mate.pairId===z.pairId&&!mate.cooked&&mate!==z){
mate.progress=z.progress;mate.boost67=z.boost67;mate.rang60=z.rang60;mate.tapCount=(z.tapCount||0)+1;
}
}
mkFlow.invalidate();
},get tapCount(){return z.tapCount||0},set tapCount(v){z.tapCount=v}};
}

function mkExpansionRow(){
const f=mkWorld?.fund();
if(!f||!f.total)return '<div class="upSection">店舖已擴建到最高等級</div>';
return '<div class="upRow"><div class="upIcon">🏮</div><div class="upInfo"><b>擴建店舖　Lv.'+He+' → '+(He+1)+'</b><small>每份基本收入約 +'+f.gain+'%<br>'+mkRoomNotice()+'<br>已儲 $'+f.paid.toLocaleString()+' / $'+f.total.toLocaleString()+'</small></div><button class="upBtn" data-upaction="expansion">儲款／擴建</button></div>';
}
function mkClaimedPlates(visit){
for(const w of $e){
const j=w.task;
if(j?.type!=='serve')continue;
visit(j,!!w.tray.visible);
if(j.side)visit(j.side,!!w.tray.visible);
}
}
function mkTickets(){
const waiting=In.filter(j=>j.type==='serve'),moving=[];
mkClaimedPlates((j,carried)=>(carried?moving:waiting).push(j));
return Xs.filter(g=>g.table?.customer===g&&g.state!=='leave'&&(g.bubble||g.state==='eat')&&g.table?.state!=='dirty').map(g=>{
const items=Array.from(new Set(g.items),s=>{
const pending=waiting.filter(j=>j.cust===g&&j.station===s);
const line={idx:s.idx,name:s.name,icon:s.icon,num:g.items.filter(x=>x===s).length,
delivered:(g.billItems||[]).filter(o=>o.idx===s.idx).length,
moving:moving.filter(j=>j.cust===g&&j.station===s).length,
ready:pending.filter(j=>j.snap?.cooked).length,
cooking:pending.filter(j=>j.snap&&!j.snap.cooked).length,
waiting:pending.filter(j=>!j.snap).length};
return line;
});
return {seat:cn.indexOf(g.table.places[0].t)+1,label:[mkTableName(g.table),mkTablePerk(g.offerType,g.party)].filter(Boolean).join(' · '),party:g.party||1,served:g.servedCount||0,total:g.items.length,items};
}).sort((a,b)=>a.seat-b.seat);
}

function mkReturnIdle(free=$e.filter(w=>w.state==='idle')){
if(!free.length)return;
let room=2-free.filter(w=>w.path?.length).length;
if(room<=0)return;
const soon=[];
for(const j of In){
const z=j.snap;
if(j.type!=='serve'||!z||z.cooked)continue;
const left=mkTimeLeft(z);
if(left<=3.5)soon.push({x:j.station.x,left});
}
soon.sort((a,b)=>a.left-b.left);
for(const {x,left} of soon){
let worker,dist=Infinity;
for(const w of free){
const p=w.char.group.position;
if(w.path?.length){
if(w.dest&&Math.abs(w.dest[0]-x)<.6){dist=0;break}
continue;
}
const d=Math.hypot(p.x-x,p.z+3.15);
if(d<dist){dist=d;worker=w}
}
if(dist<.68||!worker||left>dist/worker.speed+.6)continue;
bs(worker,[[x,-3.15]],()=>{worker.state='idle'});
worker.state='idle';
if(!--room)break;
}
}

function captureTables(){
const seated=[];
for(const g of Xs){
if(!g.table||g.table.customer!==g||g.state==='leave'||g.table.state==='dirty')continue;
const seat=cn.indexOf(g.table.places[0].t);if(seat<0)continue;
const pending=[],times=[];
for(const job of In)if(job.type==='serve'&&job.cust===g){pending.push({idx:job.station.idx,snap:job.snap||null});times.push(mkFlow.snapshot(job))}
for(const w of $e){
const job=w.task;if(job?.type!=='serve'||job.cust!==g)continue;
let snap=job.snap||null;

pending.push({idx:job.station.idx,snap});times.push(mkFlow.snapshot(job));
if(job.side){pending.push({idx:job.side.station.idx,snap:job.side.snap});times.push(mkFlow.snapshot(job.side))}
}
const bills=(g.billItems||[]).map(it=>({idx:it.idx,price:it.price,quality:it.quality||0,grade68:it.grade68,hand67:!!it.hand67,tip65:it.tip65||0,chef70:it.chef70||0,serve70:it.serve70||0,care72:it.care72||0,equip:it.equip||0}));
const items=g.items.map(s=>s.idx);
if(!bills.length&&!pending.length)items.forEach(idx=>{pending.push({idx,snap:null});times.push({age:0,wait:null,partial:false})});
if(bills.length+pending.length!==items.length)throw Error('Outstanding order missing');
seated.push({seat,age73:Number.isFinite(g.start73)?Math.max(0,nn-g.start73):null,terms:g.terms,finishDelay:g.finishDelay||0,offerType:g.offerType,places:g.table.places.map(p=>({seat:cn.indexOf(p.t),slots:p.slots})),share:g.table.share,oldParty:!!g.table.oldParty,firstTea:!!g.firstTea,look:g.look||0,party:g.party||1,items,bills,pending,times,wait:g.waitT||0,eat:g.eatPlan||4,timer:g.timer||0})
}
return seated;
}
function restoreTables(rows,keepFlow=false){for(const w of $e)mkStand(w);

if(!keepFlow)mkFlow.reset();else mkFlow.invalidate();

for(const o of rows){
if(!Number.isInteger(o.seat)||!cn[o.seat]||!Number.isInteger(o.party)||o.party<1||o.party>8||!Array.isArray(o.items)||!o.items.length||o.items.length>21||o.bills.length+o.pending.length!==o.items.length)throw Error('Bad table');
const table=mkReserveSaved(o);
const idxs=o.items.slice().sort().join(',');
if(o.bills.concat(o.pending).map(it=>it.idx).sort().join(',')!==idxs||!o.items.every(i=>Number.isInteger(i)&&re[i]?.unlocked))throw Error('Invalid dishes');
const look=Number.isInteger(o.look)&&$p[o.look]?o.look:0;
const char=Ha({...$p[look],scale:.54});K.add(char.group);
char.group.position.set(table.seat.x,.53,table.seat.z);
char.group.rotation.y=Math.atan2(table.x-table.seat.x,table.z-table.seat.z);
const g={char,look,start73:Number.isFinite(o.age73)&&o.age73>=0?nn-o.age73:null,terms:o.terms,finishDelay:o.finishDelay||0,firstTea:!!o.firstTea,table,state:o.bills.length?'eat':'order',path:[],cb:null,speed:2.15,timer:o.timer,waitT:o.wait,
offerType:o.offerType,station:re[o.items[0]],party:o.party,items:o.items.map(i=>re[i]),servedCount:o.bills.length,
billItems:o.bills.map(mkBill),eatPlan:o.eat};
mkSetGuest(table,g);Xs.push(g);mkGather(g);
table.foods=g.billItems.map((it,n)=>mkDishOnTable(table,re[it.idx],n,g.items.length));
table.food=table.foods.at(-1)||null;
if(o.pending.length){
g.bubble=mkAnchor();g.bubble.position.set(table.x,2.15,table.z);K.add(g.bubble);
for(const [i,job] of o.pending.entries()){
const clock=o.times?.[i]||(!o.bills.length&&!job.snap?.cooked?{age:o.wait}:{});
In.push(mkFlow.order({type:'serve',cust:g,station:re[job.idx],table,snap:mkFixPlate(job)},clock));
}
}
}
}

function mkParkTea(s,team,site){
const raw=s.raw;
if(raw.stations.length!==17)return false;
const parked=raw.stations.slice(14);
if(parked.map(a=>a.id).join('/')!=='mango/grape/jasmine')throw Error('Unknown archived stations');
const ids=new Set(parked.map(a=>a.id)),people=[],fractions={};
for(const p of team.people){
if(p.site===site&&ids.has(p.post)){
people.push({post:p.post,id:p.id});p.post=null;
}
}
for(const id of ids)if(s.fractions&&Object.hasOwn(s.fractions,id)){
fractions[id]=s.fractions[id];delete s.fractions[id];
}
const isTea=idx=>idx===14||idx===15||idx===16;
raw.stations=raw.stations.slice(0,14);
if(parked.some(a=>a.unlocked||a.sold||a.step)||people.length){
s.parkedTea05={stations:parked,people,fractions};
}
if(s.lesson)delete s.lesson.tastingIndex;
if(isTea(raw.P.special))raw.P.special=0;
for(const extra of [s.live?.delivery,s.live?.challenge,raw.P.delivery,raw.P.challenge]){
if(isTea(extra?.idx))extra.idx=0;
}


for(const t of s.scene){
t.items=t.items.map(i=>isTea(i)?0:i);
for(const item of [...t.bills,...t.pending])if(isTea(item.idx)){
item.idx=0;
if(item.snap)item.snap.cat=null;
}
}
return true;
}
const MK521=(()=>{
const leases=[
{name:'街坊細舖',extra:0,rent:145,flow:.85,max:3},
{name:'商場旺舖',extra:50000,rent:285,flow:1.14,max:5},
{name:'黃金地段',extra:150000,rent:510,flow:1.52,max:7}];
const styles=['抵食','標準','精品'],grades=['平價','日常','嚴選'];
const tests=[['旺角起家',0,0],['20 秒內送齊兩款或以上',12,160],['接待 4 人或以上客人',4,190],['接待 3 人或以上家庭客',7,220],['飲品連包點或甜點',12,260],['3 人或以上兼有熱食',5,300],['雙人餐有飲品同小食',6,320],['25 秒內送齊兩款或以上',15,350],['接待 4 人或以上客人',4,380],['25 秒內送齊兩款或以上',15,400]];
function condition(i,g){
 const f=g.items.map(s=>s.idx),n=g.party,side=f.some(x=>[0,1,9].includes(x))&&f.some(x=>[2,3,8,10].includes(x));
 switch(i){
 case 2:case 8:return n>=4;
 case 3:return n>=3;
 case 4:return side;
 case 5:return n>=3&&f.some(x=>[4,5,6,7,11,12,13].includes(x));
 case 6:return n===2&&side;
 default:return new Set(f).size>=2&&g.waitT+(g.finishDelay||0)<=(i===1?20:25);
 }}
function policy(s,i,tariff=s.tariff??1,grade=s.grade??1){
 const site=i?leases[s.shopType??0]:null;
 const price=[.88,1,1.18][tariff];
 const flow=(s.restructured?.78:site?.flow??1)*[1.27,1,grade===2?.9:.73][tariff]*[.82,1,1.12][grade];
 const cost=(i?.26:s.mode60==="ship"?.16:.08)+[-.055,0,.065][grade];
 return {price,flow,tariff,grade,cost,max:site?.max??7,fixed:s.freehold?0:s.restructured?110:site?.rent||0};
}
function check(s,i){
 const rows=s.results||[],minimum=tests[i][2],ship=s.mode60==='ship',fine=s.mode60==='fine',target=fine?6:ship?15:12,label=fine?'4 星以上好評':ship?'準時送達':'30 秒內齊餐或準時外賣';
 const count=rows.reduce((a,b)=>a+b.n,0),avg=rows.reduce((a,b)=>a+b.net,0)/(rows.length||1);
 const passed=rows.length===3&&count>=target&&avg>=minimum&&rows.every(r=>r.net>0);
 return {rows,label,target,count,minimum,avg,passed};
}
function signoff(s,i,net){
 if(!i)return;
 if(!s.waived){
 const rows=s.results??=[];
 rows.unshift({n:s.wins||0,net});rows.length=Math.min(3,rows.length);
 if(check(s,i).passed)s.certified=true;
 }
 s.waived=false;s.wins=0;
}
function loadStore(s,i){s.mode60??="house";s.service60??=0;remember63(s,i);
 s.shopType??=0;s.tariff??=1;s.grade??=1;s.grace??=0;s.till??=0;s.loan??=0;
 s.results??=[];s.closed??=false;
 if(s.profile)Object.assign(s.profile,{branch:!!i,fixed:policy(s,i).fixed,closed:s.closed});
}
return {leases,styles,grades,tests,check,condition,signoff,policy,loadStore};
})();
var mkWorld;

const mkDailyCash=[100,200,350,600,1000,1800,3500];
function mkLocalDate(){
const d=new Date(Date.now());
return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function mkDailyRow(){
const i=v.checkinDay,done=i>=mkDailyCash.length,ready=mkWorld?.canCheckIn();
const title=done?'已完成七日簽到':(ready?'第 '+(i+1)+' 日簽到':'下次簽到')+' · $'+mkDailyCash[i].toLocaleString('en-US');
const note=done?'七份獎勵已領齊':'每日可領一次，按裝置日期計。各分店共用。';
return nt('📅',title,note,done?'已完成':ready?'簽到':'今日已領','checkin7',!ready);
}
const stat61=(()=>{
 const fields=['sales','ship','shipGross','shipCost','fee','loss','late','full','hold','items','quick','sets','awards','vip','kept'];
 const open=s=>{const o=mkNetBook(s).open;return o.ch61??=Object.fromEntries(fields.map(k=>[k,0]))};
 function key(s){
   const posts=re.filter(r=>r.unlocked).map(r=>[r.idx,r.price,r.equip,r.cat,r.chefHired?1:0,team3.at(r.id)?.rank,team3.at(r.id)?.craft||0,team3.at(r.id)?.focus].join('.'));
   const plan=cn.map(t=>[t.type,t.x,t.z,t.rot].join('.'));
   const text=[s.mode60==='ship'?'ship63'+Number(!!s.detour62)+'.'+(s.platform63||0)+'.'+Number(!!s.fleet63):s.mode60,s.service60,s.guard61||false,s.combo60??'',s.tariff,s.grade,s.paused||[],s.fit||[],He,$e.length,Pr(),tn,posts,plan].join('/');
   const shift=crew70?.enabled()?[73,s.cup73?.own||[],crew70.shift.active(),crew70.shift.perk(),crew70.data().path,crew70.data().pick,crew70.team().map(p=>[p.id,p.post,p.stars71,p.ability71,p.xp>=30].join('.'))].join('/'):'';
   let code=0;for(let i=0;i<shift.length;i++)code=Math.imul(31,code)+shift.charCodeAt(i)|0;
   for(let i=0;i<text.length;i++)code=Math.imul(31,code)+text.charCodeAt(i)|0;
   return code
 }
 function pay(s,t,amt,food){
   const a=open(s),f=t?.terms||{},k=key(s);
   if(a.key==null)a.key=k;
   if(crew70?.enabled()&&crew70.shift.data().rush>0||k!==a.key||Ss()>1||Yl()||Ra()>.00001||f.f60?.pledge||mkTutor.active())a.manual=true;
   a.sales++;a.items+=t?.items?.length||1;
   if(t?.ship){
     a.cut63=(a.cut63||0)+(f.cut63||0);a.ship++;a.shipGross+=amt;a.shipCost+=food;a.fee+=+f.freight61||0;a.loss+=+f.loss61||0;
     if(!t.ontime)a.late++
   }else if(f.meal60){
     a.sets++;if(t.waitT+(t.finishDelay||0)<=25)a.quick++
   }else if(f.f60){
     if(s.fine60?.good60)a.awards++;
     if(f.f60.pledge){a.vip++;if(t.waitT+(t.finishDelay||0)<=f.f60.limit+1e-6)a.kept++}
   }
 }
 function close(s,b){
   if(b.skip61){b.skip61=false;return}const o=b.open,a=open(s);
   const row={...a,gross:o.gross,food:o.food,net:mkNetBalance(o),margin:o.gross-o.food-(o.care72||0),salary:o.wages,rent:o.rent,management:o.fee};
   row.clean=!!a.sales&&!a.manual&&a.key===key(s)&&!s.pending60&&!s.first60;
   b.samples61=[row,...rows(b)].slice(0,12)
 }
 function rows(b){
   if(!Array.isArray(b?.samples61))return [];
   return b.samples61.filter(r=>r&&[...fields,'gross','food','net','margin','salary','rent','management'].every(k=>Number.isFinite(r[k])&&Math.abs(r[k])<1e14))
 }
 function relevant(s,r){
   if(s.mode60!=='fine'||s.service60||r.chefHired||![4,5,6,7,11,12,13].includes(r.idx))return true;
   return !re.some(x=>[0,1,9].includes(x.idx)&&mkWorld.onSale(x))||!re.some(x=>[2,3,8,10].includes(x.idx)&&mkWorld.onSale(x))
 }
 function model(s){
   if(!crew70?.enabled()&&re.some(r=>mkWorld.onSale(r)&&!r.chefHired&&relevant(s,r)))return null;
   const k=key(s),recent=rows(s.net519).filter(x=>x.clean&&x.key===k);
   if(recent.length<3)return null;
   return {n:recent.length,margin:recent.reduce((n,x)=>n+x.margin,0)/recent.length}
 }
 function digest(s){
   const b=mkNetBook(s),r=rows(b).slice(0,3),cnt=r.length;
   if(!cnt)return '<p class="result60">首份經營分析仲有 '+Math.max(1,Math.ceil(60-b.elapsed))+' 秒。撳「收支明細」可查即時開支。</p>';
   const n=k=>r.reduce((t,x)=>t+x[k],0),amt=v=>(v<0?'−':'')+'$'+Math.abs(Math.round(v)).toLocaleString('en-US');
   const sales=n('sales'),ship=n('ship'),dine=sales-ship,profit=n('net'),late=n('late'),cost=n('food')+n('management')+n('gross')*(mkWorld.rates().rent||0);
   const detail=[];
   if(n('sets'))detail.push('常餐準時 '+n('quick')+' / '+n('sets')+' 枱');
   if(s.mode60==='fine'&&dine)detail.push('好評 '+n('awards')+' / '+dine+' 枱'+(n('vip')?'　貴賓守約 '+n('kept')+' / '+n('vip'):''));
   if(ship)detail.push('外賣準時 '+(ship-late)+' / '+ship+' 單　遲送少收 '+amt(n('loss')));
   const daily=n('gross')-cost;
   const remain=n('salary')+cnt*mkWorld.policy521().fixed;
   const per=sales&&daily>0?daily/sales:0;
   let tip='';
   if(late&&late/ship>=.15)tip=s.guard61?'遲送仍然多，試街坊速送，或者幫最慢嘅檔口加速。':'遲送偏多，試「優先準時」減少積單。';
   else if(n('sets')&&n('quick')<n('sets')*.7)tip='常餐經常超過 25 秒，試轉用出餐快嘅主打。';
   else if(s.mode60==='fine'&&dine&&n('awards')<dine*.6)tip=s.service60?'晚宴好評偏少，試擺卡位同留意甜品時間。':'試拉闊雙人枱間距，留意茶水檔排單。';
   else if(n('full')||n('hold'))tip='滿單 '+n('full')+' 次，主動婉拒 '+n('hold')+' 次。'+(late?'先處理遲送。':'睇下打包位同派車有冇積單。');
   else if(profit<0&&!s.grace)tip='未夠交租出糧，留意有冇閒置人手。';
   else if(s.grace>0)tip='仍有免租，期滿後再睇盈利。';
   const terms=per&&remain>0?' · 約 '+Math.ceil(remain/per/cnt-1e-7)+' 單／分打和'+(s.grace?'（計足租）':''):'';
   return '<div class="read61"><div>近 '+cnt+' 分鐘 · 已結算<b>淨額 '+amt(profit/cnt)+'／分</b></div>'+
    '<p>'+sales+' 單 · '+n('items')+' 份'+terms+'</p>'+
    (dine&&ship?'<p>扣食材及運費後，堂食 '+amt(n('margin')-n('shipGross')+n('shipCost'))+'，外賣 '+amt(n('shipGross')-n('shipCost'))+'。未扣人工同租金。</p>':'')+
    detail.map(x=>'<p>'+x+'</p>').join('')+(tip?'<small>'+tip+'</small>':'')+'</div>'
 }
 return {open,pay,close,model,digest,rows,relevant}
})();

function mkNetEmpty(){return {gross:0,food:0,rent:0,fee:0,wages:0}}
function mkNetRestore(s){
if(s.net519?.elapsed>0&&s.net519.open&&!s.net519.has61)s.net519.skip61=true;
const b=s.net519,ok=x=>Number.isFinite(x)&&Math.abs(x)<=1e14;
if(b?.open&&(!ok(b.open.care72)||b.open.care72<0))delete b.open.care72;
if(!(ok(b?.elapsed)&&b.elapsed>=0&&b.elapsed<60&&
Array.isArray(b.history)&&b.history.length<=3&&b.history.every(ok)&&
Object.keys(mkNetEmpty()).every(k=>ok(b.open?.[k])&&b.open[k]>=0))){
s.net519={elapsed:0,history:[],open:mkNetEmpty()};
}
return s.net519;
}
function mkNetBook(s){const b=s.net519||mkNetRestore(s);b.has61=true;return b}
function mkNetBalance(o){return o.gross-o.food-(o.care72||0)-o.rent-o.fee-o.wages}
function mkNetClose(book,seconds){
if(!(seconds>0&&Number.isFinite(seconds)))return;
book.elapsed+=seconds;
if(book.elapsed<60-1e-8)return;


const minutes=Math.floor((book.elapsed+1e-8)/60);
book.elapsed=Math.max(0,book.elapsed-minutes*60);
book.history.unshift(mkNetBalance(book.open));
for(let i=1;i<Math.min(4,minutes);i++)book.history.unshift(0);
if(book.history.length>3)book.history.length=3;
book.open=mkNetEmpty();

while(si.length&&si[0].t<nn-300)si.shift();
Ui();
}
function mkNetAverage(book){
const rows=book.history;
return rows.length?Math.round(rows.reduce((a,b)=>a+b,0)/rows.length):null;
}
function mkNetStamp(value){
if(value==null)return '淨額 統計中';
return '淨額 '+(value<0?'−':'')+'$'+Math.abs(value).toLocaleString('en-US')+'/分';
}
function mkNetPanel(book,store,row){
const closed=book.history,n=closed.length,o=book.open,total=mkNetBalance(o);
const left=Math.max(1,Math.ceil(60-book.elapsed-1e-8));
const signed=x=>(x<=-.005?'−':'')+mkDollars(Math.abs(x));
const bar=n?'<div class="mn-history">'+closed.map((x,i)=>
'<div>'+(i?i+1+' 分鐘前':'上一分鐘')+'<b>'+signed(x)+'</b></div>').join('')+'</div>':'';
return '<article class="mn-summary">'+
'<div class="mk-bar"><h3>'+store.name+'</h3><span>仲有 '+left+' 秒結算</span></div>'+
'<strong>'+mkNetStamp(mkNetAverage(book))+'</strong>'+
'<p>'+(n?'按最近 '+n+' 個完整分鐘平均，每分鐘更新一次。':'親自經營滿 1 分鐘先顯示淨額。')+'</p>'+bar+
'</article><article class="mn-open">'+
'<div class="mk-bar"><h3>今分鐘收支</h3><b>未結算</b></div>'+
row('餐品收款',signed(o.gross))+(o.host71?row('　已包全枱小費',signed(o.host71)):'')+(o.care72?row('設備保養',signed(-o.care72)):'')+row('食材',signed(-(o.food-(o.ch61?.fee||0)-(o.ch61?.cut63||0))))+(o.ch61?.cut63?row('平台抽成',signed(-o.ch61.cut63)):'')+(o.ch61?.fee?row('包裝及運費',signed(-o.ch61.fee)):'')+row('租金',signed(-o.rent))+
row(isDispatch62()?'已付人工連車隊':'已付廚師同樓面人工',signed(-o.wages))+
(o.fee||Vt&&v.autoLv>0?row('管家抽成',signed(-o.fee)):'')+
row('暫時淨額',signed(total))+(store.loan?row('貸款餘額 · 還款另扣',signed(store.loan)):'')+(o.repaid?row('另扣還款',signed(-o.repaid)):'')+
(mkHome67()?'<p>餐牌價超過 $32 嘅部分食材較貴，打賞同手作額外獎勵免食材費。每款成本喺「檔口」睇。</p>':'')+'<p>只計本店親自經營。首單前免人工，之後按實付計。分店固定租每 5 秒入帳，代管可以蝕錢，離線唔會倒扣。唔計開檔、升級、管家購物同獎勵。金額已四捨五入。</p></article>';
}

const fine60=(()=>{
const drinks=[0,1,9], sweets=[2,3,8,10], mains=[4,5,6,7,11,12,13];
const validTerms=f=>f&&[24,33,39,30].includes(f.limit)&&[-1,0,1,2].includes(f.quiet);
const high=s=>s?.mode60==='fine',state=()=>mkWorld?.here522?.();
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const score=s=>Number.isFinite(s.fine60?.score)?clamp(s.fine60.score,0,100):75;
function menu(s,live){
 const on=k=>live?mkWorld.onSale(re[k]):s.raw?.stations?.[k]?.unlocked&&!s.paused?.includes(k);
 const drink=drinks.filter(on),sweet=sweets.filter(on),hot=mains.filter(on),dinner=s.service60===1;
 return {drink,sweet,hot,dinner,missing:!drink.length?'茶水':dinner&&!hot.length?'熱廚或粉麵':!dinner&&!sweet.length?'包點或甜品':''}
}
function policy(s){
 const m=menu(s,false),r=score(s);
 const trust=.68+r*.004;
 return {demand:(m.dinner?.49:.65)*trust,spend:m.missing?1.17:(m.dinner?1.83:1.74)*(.72+r*.0035),cost:m.dinner?.425:.375};
}
function party(n){
 const s=state();if(!high(s))return n;
 if(s.service60===1)return Math.random()<.32?3:2;
 return Math.random()<.19?1:2;
}
function privacy(t){
 if(t.type==='booth')return 2;
 const d=cn.reduce((a,b)=>t===b?a:Math.min(a,Math.hypot(t.x-b.x,t.z-b.z)),Infinity);
 return d>=3?1:d<2.45?-1:0
}
function seats(opts){
 const s=state();if(!high(s))return opts;
 const dinner=s.service60===1;
 for(const o of opts){
  const t=o.places[0].t;
  if(dinner&&t.type==='booth')o.cost-=26;
  else if(!dinner&&mkChairCount(t)===2)o.cost-=8;
  o.cost-=privacy(t)*2
 }
 return opts.sort((a,b)=>a.cost-b.cost)
}
function hot61(m){return m.hot.filter(k=>re[k].chefHired)}
function order(g,raw){
 const s=state();
 if(!high(s)||mkTutor.active())return raw;
 const m=menu(s,true),n=g.party,st=s.fine60??={score:75,served:0,awards:0,last:'',admit:0};
 st.admit=(st.admit||0)+1;
 const vip=st.admit%3===0,f={service61:true,d:m.dinner,v:vip,full:!m.missing,quiet:privacy(g.table.places[0].t),limit:(m.dinner?33:24)+(n>2?6:0),extra:false};
 g.f60=f;
 if(m.missing)return raw;
 const out=[],pick=(a,count)=>{
 const first=Math.floor(Math.random()*a.length);
 for(let j=0;j<count;j++)out.push(re[a[(first+j)%a.length]])
 };
 pick(m.drink,Math.min(3,n));
 if(m.dinner){
 pick(m.hot,Math.ceil(n/2));
 if(m.sweet.length){f.extra=true;pick(m.sweet,1)}
 }else{
   const chefs=hot61(m);
   f.savory=vip&&n===2&&chefs.length>0;
   pick(m.sweet,Math.min(3,n)-(f.savory?1:0));
   if(f.savory)pick(chefs,1)
 }
 return out
}
function canStart(j){
 const g=j.cust,f=g?.terms?.f60;
 if(!validTerms(f)||!f.d||!f.extra||!sweets.includes(j.station.idx)||g.items.filter(t=>sweets.includes(t.idx)).length!==1)return true;
 return g.servedCount>=g.items.length-1
}
function priority(){
 if(!high(state())||In.length<2)return;
 let k=0;
 for(let i=0;i<In.length;i++)if(In[i].cust?.terms?.f60?.pledge){
  if(i!==k)In.splice(k,0,...In.splice(i,1));
  k++
 }
}
const elapsed=g=>(g.waitT||0)+(g.finishDelay||0);
function canPromise(g){
 const f=g?.terms?.f60;
 return validTerms(f)&&f.v&&f.full&&!f.pledge&&g.state!=='leave'&&g.servedCount<g.items.length&&elapsed(g)<f.limit/2
}
function card(g,title,items){
 if(!canPromise(g))return Ea(title,items);
 const f=g.terms.f60;
 Ea(title,items+'<p>插單會拖慢其他枱。由落單起 '+f.limit+' 秒內齊餐加 30%，逾時減 25%。過半時間唔再接受。</p>',{
  label:'承諾準時 · 優先做呢枱',onclick:()=>{
   de('card').classList.remove('show');
   if(!canPromise(g)||g.table?.customer!==g||!Xs.includes(g)||mkWorld.sleeping)return X('已過承諾時間，按原價結算');
   f.pledge=true;priority();mkWorld.save();
   X('已插單 · 仲有 '+Math.ceil(f.limit-elapsed(g))+' 秒')
  }
 });
}
function bill(g){
 const f=g?.terms?.f60;
 if(!validTerms(f))return 1;
 const s=state(),st=s.fine60??={score:75,served:0,awards:0,last:'',admit:0};
 const late=Math.max(0,elapsed(g)-f.limit-1e-6);
 const fit=f.d?g.offerType==='booth':mkChairCount(g.table.places[0].t)===2;
 const quality=g.billItems.reduce((a,b)=>a+(b.quality||0),0)/Math.max(1,g.billItems.length);
 const rating=clamp(Math.round((f.full?76:37)+(fit&&(!f.service61||!f.d)?8:f.d?0:-5)+(f.d?f.quiet:Math.min(f.quiet,1))*6+(f.extra?4:0)+Math.min(6,quality*.18)-(f.v?9:0)-late*2-(f.d&&!fit?4:0)),15,100);
 const rate=f.full?(f.d?1.64:f.service61?1.58:1.69)*(.57+rating*.0055)*(f.v&&(!f.service61||!f.d)&&rating>=85?1.22:1)*(f.pledge?(late?.75:1.30):1)*(!f.d&&!fit?.86:1):1.13;
 const stars=rating>=90?5:rating>=75?4:rating>=60?3:rating>=40?2:1;
 const reason=f.pledge?(late?'逾時 −25%':'準時 +30%'):!f.full?'缺套餐配搭':late>0?'遲 '+Math.ceil(late)+' 秒':f.quiet<0?'枱距太近':!fit?(f.d?'想坐卡位':'想坐雙人枱'):f.quiet>0?'私隱度高':'準時齊餐';
 st.score=clamp(Math.round(score(s)*.8+rating*.2),0,100);
 st.served=(st.served||0)+1;st.awards=(st.awards||0)+(stars>=4?1:0);
 st.good60=stars>=4;if(f.pledge){
    const v=st.vip61??={kept:0,missed:0};
    const key=late?'missed':'kept';v[key]=(Number.isSafeInteger(v[key])&&v[key]>=0?v[key]:0)+1;
 }
 st.last=(f.v?'貴賓':'客人')+' '+stars+' 星 · '+reason+' · ×'+rate.toFixed(2);
 if(f.v||stars<3)Un((f.v?'貴賓 ':'')+'★'+stars+' '+reason,g.table.x,2.55,g.table.z,stars>=4?'#866317':'#be4032');
 return rate
}
function dress(g,group){
 const f=g.terms?.f60;if(!f)return;
 const t=g.table.places[0].t;
 const p=new Se;group.add(p);p.position.set(t.x,1.06,t.z);
 W(p,.12,.02,0,.013,0,0xe4ad4f);
 W(p,.087,.14,0,.09,0,f.d?0x702e41:0x166153);
 W(p,.088,.013,0,.159,0,0xffdc8f);
 if(f.d){W(p,.048,.13,0,.23,0,0xffefd2);J(p,.038,0,.32,0,0xffb739,{sy:1.65})}
 else for(let i=-1;i<=1;i++)J(p,.068,.065*i,.21+.052*(1-Math.abs(i)),.023*i,0xec8497);
 if(f.v)Ve(p,.14,.014,0,.028,0,0xffce62,{rx:Math.PI/2})
}
function detail(g){
 const f=g.terms?.f60;
 if(!validTerms(f))return '';
 const time=Math.ceil(f.limit-g.waitT-(g.finishDelay||0));
 return '<p>'+(f.pledge?'已承諾 · ':f.v?'貴賓 · ':'')+(f.d?'晚宴':'下午茶')+' · '+(!f.full?'配搭不足，轉散點':f.extra?'飲品主菜後送甜品':f.savory?'鹹甜雙拼':'套餐')+' · '+(g.servedCount>=g.items.length?'已齊餐':time>0?'餘 '+time+' 秒':'已逾時')+'</p>'
}
function describe(s){
 const m=menu(s,s===state()),st=s.fine60;
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const v=st?.vip61,ok=count(v?.kept),late=count(v?.missed);
 const hint=m.dinner?'晚宴客偏好卡位，齊餐後會留座至少 15 秒。':hot61(m).length?'雙人貴賓叫鹹甜雙拼，配主菜同甜點。':'開粉麵或熱廚檔，安排廚師推貴賓鹹甜雙拼。';
 const prev=typeof st?.last==='string'?st.last.replace(/[<>&]/g,''):'';
 return '好評 '+count(st?.awards)+'／'+count(st?.served)+' 枱 · 滿意度 '+score(s)+'%'+(m.missing?' · 尚欠'+m.missing+'，暫收散點價':prev?' · '+prev:' · 每三枱有一枱貴賓')+'<br>'+hint+(ok+late?'<br>貴賓承諾 · 準時 '+ok+' 枱，逾時 '+late+' 枱':'')
}
function clock61(g){
 const f=g.terms?.f60;
 if(!f?.pledge||!validTerms(f))return '';
 const t=f.limit-elapsed(g);
 if(t< -1e-6)return '逾時';
 return g.servedCount===g.items.length?'準時':Math.max(0,Math.ceil(t))+'秒'
}
return {clock61,priority,card,order,policy,bill,describe,party,seats,dress,detail,canStart,active:()=>high(state())}
})();

const routesArt60=makeScene62(Se,I,W,J,ii,Ha,Si,ai,mkReleaseMesh,mkEdge,K,$e);
function shipRate61(far,mixed=false){
 const lunch=mkWorld?.period==='lunch';
 if(mixed)return {mult:1.16,fee:8};
 return far?{mult:lunch?1.26:1.17,fee:lunch?16:21}:{mult:lunch?1.16:1.19,fee:lunch?8:6}
}
function fleetTerms63(s,a){market63.terms(s,a)}
function dispatch62(n=$e.length,train=Ft,level=He){
 return market63.crew(courier62.make(n,Pr()/3.1+(train-Ft)*.08,level),mkWorld?.here522?.())
}
function courierPolicy61(s){
 const b=s.ship60?.orders||[],mixed=s.mode60==='house';
 const {max,desks,fleet}=mixed?{max:2,desks:1,fleet:1}:dispatch62();
 let delay=0;
 if(s.guard61&&b.length){
   const work=new Map();
   for(const j of In){
    if(j.type!=='serve'||j.snap?.cooked)continue;
    const r=j.station;
    work.set(r,(work.get(r)||0)+(j.snap?mkTimeLeft(j.snap):on(r))/Math.max(1,mkSlots(r)));
   }
   const back=b.filter(a=>a.state==='pack').reduce((n,a)=>n+Math.max(0,a.remain),0)/desks;
   for(const r of re)if(mkWorld.onSale(r))delay=Math.max(delay,(work.get(r)||0)+on(r));
   if(mixed)delay=Math.max(delay,back)+4.5/(Pr()/3.1);
   else{
     const road=b.reduce((n,a)=>n+(a.rider62?(a.rider62.phase==='road'?a.remain:a.rider62.left+a.ride+2):a.state==='ready'?a.ride+5.65:0),0)/fleet;
     const spec=dispatch62();
     delay=Math.max(road,Math.max(delay,back)+courier62.seconds(s.service60?3:2,spec.speed))
         +(!s.detour62&&s.ship60?.road62?.jam?(s.service60?8:4):0);
   }
 }
 return {max,desks,fleet,delay,paused:!!s.guard61&&b.length>0&&delay>=(mixed?27:s.service60?39:30)}
}
function groupMeal63(i){
 return !!mkWorld?.here522?.()?.ship60?.orders?.some(o=>o.bulk63&&o.state==='cook'&&o.lines[0]?.idx===i)
}
function ticket62(a,btn,areas,s){
 const rider=a.rider62,b=s.ship60;
 const status=a.state==='ride'?(a.traffic62==='jam'?'塞車':a.traffic62==='bypass'?'繞路':'在途')+' · '+Math.ceil(a.remain)+' 秒送達':
   rider?.phase==='out'?'已取餐 · 出門中':rider?.phase==='take'?'騎手拎緊餐':
   a.state==='ready'?(rider?'已上枱 · 騎手入店':'已上枱 · 等騎手'):
   a.state==='cook'?'備餐 '+a.lines.filter(l=>l.done).length+'/'+a.lines.length:
   a.packer62==null?'排隊等打包':'打包餘 '+Math.ceil(a.remain)+' 秒'+(rider?' · 騎手到店':'');
 const left=a.limit-a.age;
 const road=a.state==='ride'?a.remain:a.ride+(!a.legacy62&&b.road62?.jam&&!s.detour62?(a.far?8:4):0);
 const warn=road+(a.state==='ride'?0:rider?.phase==='out'?rider.left:rider?.phase==='take'?rider.left+2.25:4.25+(a.state==='pack'?a.remain:0))>left+1e-7;
 const pending=!rider&&a.state!=='ride'&&a.packer62==null;
 const label=a.bulk63?'公司團餐':(a.platform63==null?'':market63.plan(a).name+' · ')+(a.far?'跨區商廈':areas[mkWorld.current]);
 return '<div class="ticket60"><div><b>#'+a.id+' '+label+(a.grace62?' · 寬限 +15 秒':'')+'</b><small class="phase62">'+status+'</small><small>'+a.lines.map(p=>re[p.idx].name+(p.done?'✓':'')).join('、')+'</small><small>運費連包裝 $'+a.fee+(a.surcharge62?' ＋ 繞路 $'+a.surcharge62:'')+(a.platform63!=null?' · 抽 '+Math.round(market63.plan(a).fee*100)+'%':'')+'</small></div>'+
 '<span class="'+(warn?'late62':'')+'">'+(left<0?'逾時 '+Math.ceil(-left)+' 秒':(warn?'有機會遲<br>':'')+'限時餘 '+Math.ceil(left)+' 秒')+(pending?btn('rush:'+a.id,'優先'):'')+'</span></div>'
}

const ship60=(()=>{
 const group63={count:3,limit:55,bonus:50};
 function bulk(s){
   const b=s?.ship60;
   if(!b||s.mode60!=='ship'||s.closed||b.completed<15)return null;
   const m=b.catering63,a=b.orders.find(o=>o.bulk63);
   let idx,phase,id=0,won=false,done=0,left=group63.limit,until=0;
   if(a){
     phase='active';idx=a.lines[0].idx;id=a.id;
     done=a.lines.filter(p=>p.done).length;left=Math.max(0,Math.ceil(a.limit-a.age-1e-7))
   }else if(m?.queue){
     phase='queued';idx=m.idx
   }else if(s.pending60)return null;
   else if(m?.next>b.completed){
     until=m.next-b.completed;idx=m.idx;won=!!m.won;phase=until>9?'result':'cooldown'
   }else{
     const menu=re.filter(t=>mkWorld.onSale(t)&&['熱廚','粉麵'].includes(mkFoodType(t)));
     if(!menu.length)return null;
     phase='offer';idx=menu[(m?.turn||0)%menu.length].idx
   }
   return {...group63,phase,idx,dish:re[idx].name,id,done,left,won,until}
 }
 function launch63(s,b){
   const m=b.catering63,q=m?.queue;
   if(!q||s.mode60!=='ship'||b.orders.length>=dispatch62().max)return;
   const lines=Array.from({length:group63.count},(_,pos)=>({idx:m.idx,pos,base:q.base,done:false}));
   const a={id:++b.seq,state:'cook',bulk63:true,lines,far:false,age:0,zone:areas[mkWorld.current],
     mult61:q.mult,price:q.price,fee:q.fee,food:q.food};
   courier62.plan(a);a.limit=group63.limit;
   if(typeof fleetTerms63==='function')fleetTerms63(s,a);
   delete m.queue;b.orders.push(a);
   for(const p of lines)add(a,p)
 }
 function decide63(s,take){
   if(!s||s!==mkWorld.here522())return false;
   const offer=bulk(s);
   if(offer?.phase!=='offer')return false;
   return mkWorld.do522(()=>{
     const b=s.ship60,idx=offer.idx,turn=(b.catering63?.turn||0)+1;
     const m=b.catering63={turn,idx};
     if(!take){m.next=b.completed+6;return}
     const t=re[idx],terms=shipRate61(false),cost=mkWorld.terms521();
     m.queue={base:t.price*th(t,{noTemp:true}),mult:terms.mult,fee:terms.fee+2*group63.count,price:cost.price,food:cost.food};
     launch63(s,b)
   })
 }
 function settled63(s,b,a,late){
   if(s.mode60!=='ship')return;
   if(a.bulk63){
     const m=b.catering63;
     m.next=b.completed+12;m.won=!late;
     X(late?'公司餐遲到，今次冇獎金':'公司餐準時送到 · 獎金 +$'+group63.bonus)
   }else if(b.completed===(b.catering63?.next??15)&&bulk(s)?.phase==='offer')X('公司團餐邀請 · 撳「派送」')
 }

 const modes=['街坊速送','跨區拼單'],areas=['花園街','德輔道','廣東道','城門河','教育路','沙咀道','唐明街','告士打道','碼頭','海運大廈'];
 const book=s=>s.ship60??={orders:[],seq:0,next:1,completed:0,late:0,lost:0};
 function active(s){return s.mode60==='ship'||s.mode60==='house'&&s.service60===1}
 function add(a,line){
 const j=mkFlow.order({type:'serve',ship:a.id,pos:line.pos,cust:{ship:true,items:[],party:1},station:re[line.idx],snap:line.snap||null},line.clock);
 In.push(j)
 }
 function capture(s){
 const orders=s.ship60?.orders;if(!orders?.length)return;
 for(const j of In)if(j.ship){
 const a=orders.find(k=>k.id===j.ship),p=a?.lines[j.pos];if(!p)continue;
 p.snap=j.snap?{...j.snap}:null;p.clock=mkFlow.snapshot(j)
 }
 }
 function restore(s){
 courier62.restore(s);
 for(const a of s.ship60?.orders||[])if(a.state==='cook')for(const p of a.lines)if(!p.done)add(a,p)
 }
 function place(s,b){
 const menu=re.filter(mkWorld.onSale);if(!menu.length)return;
 const mixed=s.mode60==='house',far=!mixed&&s.service60===1&&Math.random()<.74;
 const count=far?3:Math.random()<.58?2:1;
 const terms=shipRate61(far,mixed),lines=[],fee=terms.fee+2*count;
 for(let i=0;i<count;i++){
 const score=r=>In.filter(j=>j.station===r&&!j.snap?.cooked).length+lines.filter(l=>l.idx===r.idx).length;
 const ranked=menu.map(r=>({r,p:score(r)+Math.random()*1.35-(i===0&&r.idx>=4?.46:0)})).sort((a,z)=>a.p-z.p);
 const t=ranked[0].r;
 lines.push({idx:t.idx,pos:i,base:t.price*th(t,{noTemp:true}),done:false})
 }
 const a={id:++b.seq,state:'cook',lines,far,zone:far?'跨區商廈':areas[mkWorld.current],age:0,ride:far?19:9,limit:far?58:38,
 mult61:terms.mult,price:mkWorld.policy521().price,fee,food:mkWorld.terms521().food};
 if(!mixed){
   courier62.plan(a);fleetTerms63(s,a);
   if(s.start62&&a.id<=20&&re.filter(r=>mkWorld.onSale(r)&&r.chefHired).length<3){
     a.grace62=15;a.limit+=a.grace62
   }
 }b.orders.push(a);for(const p of lines)add(a,p)
 }
 function settle(s,b,a){
 const late=a.age>a.limit+1e-7,miss=a.age>a.limit+20+1e-7;
 const base=a.lines.reduce((n,r)=>n+r.base*(1+Math.min(1,(r.quality||0)/100)),0)*a.price*(a.mult61??(a.far?1.26:1.16));
 const meal=base*Ss(),amount=money(meal*(miss?.54:late?.78:1))+(a.bulk63&&!late?group63.bonus:0),freight=a.fee+(a.surcharge62||0),cut63=market63.cut(a,amount),expense=money(meal*a.food+freight+cut63);
 const fake={ship:true,ontime:!late,terms:{foodTotal:expense,freight61:freight,cut63,loss61:Math.max(0,money(meal)-amount),far61:!!a.far},waitT:late?51:9,items:a.lines.map(l=>re[l.idx]),billItems:a.lines.map(l=>({idx:l.idx,quality:l.quality||0})),party:1};
 for(const p of a.lines){const t=re[p.idx];t.sold=(t.sold||0)+1}
 mkReceipt61(a.lines.map(r=>({idx:r.idx,amt:r.base*(1+Math.min(1,(r.quality||0)/100))})),amount);
 if(a.bulk63||s.mode60==='ship'&&(a.platform63!==(s.platform63||0)||a.fleet63!==market63.own(s)))stat61.open(s).manual=true;
 const net=mkWorld.record(amount,a.lines.length>=2,fake);tt(Math.max(0,q+net));Kn+=amount;kt++;
 v.runEarn+=amount;if(!late){fake.waitT=a.age;mkFriendVisit(fake,0)}mkPaidExtras(fake);v.rep=xe(v.rep+(late?-.35:.13),0,100);Nn(late?-.12:.15);
 b.completed++;if(late)b.late++;b.last={amount,late,expense};settled63(s,b,a,late);
 if(a.rider62){
   b.last.ride=a.ride;b.last.cut63=cut63;b.last.freight63=freight;b.last.platform63=a.platform63;b.last.group63=!!a.bulk63;b.last.id=a.id;b.last.age=Math.ceil(a.age-1e-7);b.last.traffic62=a.traffic62;
   if(b.completed===5)X('新平台「虎飽飽」· 去派送揀');
   if(b.completed===10)X('可以請自家車隊 · 去派送睇成本');
   const d=b.recent62??=[];
   d.push({far:!!a.far,delay:a.queue62||0,curb:a.curb62||0,extra:a.surcharge62||0,traffic:a.traffic62==='jam'||a.traffic62==='bypass',late});
   if(d.length>20)d.shift()
 }
 gt('coin');Un((late?'遲送 ':'送達 ')+ '$'+Math.round(amount),0,1.9,2.5,late?'#b24b31':'#096a52');Ui()
 }
 const money=n=>Math.round(n*100)/100;
 function tick(s,dt){
 const mixed=s.mode60==='house',enabled=active(s);
 if(!enabled&&!s.ship60?.orders?.length)return;
 const b=book(s),orders=b.orders;
 if(!mixed&&s.lease63>0)s.lease63=Math.max(0,s.lease63-dt);
 const radius=s.service60===1&&!mixed,capacity=mixed?2:dispatch62().max;
 if(!mixed)launch63(s,b);
 if(enabled&&!s.pending60&&(b.next-=dt)<=0){
 const appetite=Math.max(.4,Ri()*Yi()*(1+v.reno[3]*.04)*mkDistrict.pace(mkWorld.current,mkWorld.period)/rc());
 const scale=Math.min(1.65,.57+.117*re.filter(mkWorld.onSale).length+.033*He);
 b.next=(mixed?14:radius?6.2:4.5)*(.84+.32*Math.random())/(appetite*scale*(mixed?1:market63.plan(s).traffic));
 if(orders.length>=capacity){b.lost++;stat61.open(s).full++}
 else if(s.guard61&&courierPolicy61(s).paused){b.held61=(b.held61||0)+1;stat61.open(s).hold++}
 else place(s,b)
 }
 for(let i=In.length-1;i>=0;i--){
 const j=In[i];if(!j.ship||!j.snap?.cooked)continue;
 const a=orders.find(t=>t.id===j.ship),p=a?.lines[j.pos];if(p){p.done=true;p.quality=j.snap.rate;p.snap=null}
 In.splice(i,1)
 }
 if(!mixed){courier62.step(s,b,dt,dispatch62(),settle);launch63(s,b);return}
 let packing=0,riders=orders.filter(a=>a.state==='ride').length;
 const desks=mixed?1:Math.max(1,Math.ceil($e.length/2)),fleet=mixed?1:2+Math.floor($e.length/2);
 for(const a of orders.slice()){
 a.age+=dt;
 if(a.state==='cook'&&a.lines.every(p=>p.done)){a.state='pack';a.remain=(1.6+a.lines.length*1.45)/(Pr()/3.1)}
 if(a.state==='pack'){
 if(a.remain>0&&packing++<desks)a.remain-=dt;
 if(a.remain<=0&&riders<fleet){a.state='ride';a.remain=a.ride;riders++}
 }else if(a.state==='ride'){
 a.remain-=dt;
 if(a.remain<=0){orders.splice(orders.indexOf(a),1);settle(s,b,a)}
 }
 }
 }
 function expedite(s,id){
 const b=book(s),a=b.orders.find(a=>a.id===id);
 if(!a||a.state==='ride'||a.rider62)return;
 b.orders.splice(b.orders.indexOf(a),1);b.orders.unshift(a);
 In.sort((x,y)=>+(y.ship===id)-+(x.ship===id));mkFlow.invalidate()
 }
 function card(s,btn){
 const b=book(s);
 const policy=courierPolicy61(s);
 return (active(s)?'<h4>接單方式 · '+b.orders.length+' / '+policy.max+' 單</h4><div class="split">'+btn('cap:0','盡量接單',false,!s.guard61?'picked':'')+btn('cap:1','優先準時',false,s.guard61?'picked':'')+'</div>'+(s.guard61?'<p>'+(policy.paused?'暫緩接單，等廚房追返。':'繁忙時按排單同派送能力，減少接單。')+' 已婉拒 '+Number(b.held61||0)+' 單。</p>':''):'')+
 '<p class="result60">送達 '+b.completed+' 單　遲送 '+b.late+'　滿單拒接 '+b.lost+(b.last?'<br>上單收 $'+Number(b.last.amount)+'，食材及運費 $'+Number(b.last.expense)+(s.mode60==='ship'&&b.last.ride?'<br>全程 '+b.last.age+' 秒 · '+(b.last.traffic62==='bypass'?'繞路':b.last.traffic62==='jam'?'塞車':'車程')+' '+b.last.ride+' 秒':''):'')+'</p>'+
 (b.orders.length?b.orders.map(a=>s.mode60==='ship'?ticket62(a,btn,areas,s):'<div class="ticket60"><div><b>#'+a.id+' '+(a.far?'跨區商廈':areas[mkWorld.current])+' · '+(a.state==='cook'?'備餐':a.state==='pack'?a.remain>0?'包裝':'等車':'配送')+'</b><small>'+a.lines.map(p=>re[p.idx].name+(p.done?'✓':'')).join('、')+' · 運費連包裝 $'+a.fee+'</small></div><span>'+(a.limit<a.age?'已遲':(a.state!=='ride'&&a.limit-a.age<a.ride+5?'⚠ ':'')+'餘 '+Math.ceil(a.limit-a.age)+' 秒')+(a.state==='ride'?'':btn('rush:'+a.id,'優先'))+'</span></div>').join(''):'<p>等緊下一單，系統會自動接單。</p>')
 }
 return {tick,active,restore,capture,expedite,book,card,modes,bulk,tickets:(s,btn)=>book(s).orders.map(a=>ticket62(a,btn,areas,s)).join(""),accept:s=>decide63(s,true),skip:s=>decide63(s,false)}
})();

function routes63(i,s){
 const legacy=s?.oldRoutes63;
 return ['house','ship','fine'].filter((k,j)=>j<=i||Array.isArray(legacy)&&legacy.includes(k))
}
function mixed63(i,s){
 return i>=1||!!s?.oldRoutes63?.includes?.('mixed')
}
function remember63(s,i){
 if(!Array.isArray(s.oldRoutes63)){
  const modes=routes63(i);
  s.oldRoutes63=['ship','fine'].filter(k=>!modes.includes(k)&&(s.mode60===k||s.pending60===k));
  if(i===0&&s.mode60==='house'&&(s.service60===1||s.ship60?.orders?.length))s.oldRoutes63.push('mixed')
 }
 if(s.first60)s.first60=false
}
function unlock63(i){
 return i===1?'開中環分店時可揀純外賣廚房。':i===2?'開尖沙咀分店時可揀高級冰室。':''
}
const formats60={
house:['茶餐廳','傳統茶餐廳','街坊快餐','堂食兼外賣','港式奶茶 · 菠蘿油 · 餐蛋麵','靠搭枱同翻枱，多做幾轉生意。',2],
ship:['純外賣','純外賣廚房','街坊速送','跨區大單','港式奶茶 · 餐蛋麵 · 叉燒飯','唔設堂食。安排打包、派車，塞車可以繞路。',6],
fine:['冰室','高級冰室','雙人下午茶','貴賓晚宴','港式奶茶 · 蛋撻 · 餐蛋麵','不搭枱。套餐、私隱同上菜次序影響評價及收費。',3]};
function kit60(s,mode){
 s.fleet63=false;s.lease63=0;
 if(s.ship60){delete s.ship60.road62;delete s.ship60.recent62}
 
 const r=s.raw;s.mode60=mode;s.service60=0;s.tariff=s.grade=1;s.paused=[];
 const kit=mode==='fine'?[0,3,4]:mode==='ship'?[0,4,6]:[0,2,4];
 if(!s.kit60){for(const i of kit)r.stations[i].unlocked=true;s.kit60=true}
 if(mode==='ship'){
 if(r.P.city>0&&!s.ship60?.seq)s.start62=true;
 s.floor60=r.decor;r.decor='MKDECOR1.'+btoa(JSON.stringify({v:2,items:[],inventory:{},floorStyle:1,wallStyle:1}));
 }else if(s.floor60){r.decor=s.floor60;s.floor60=null}
}
business60=(()=>{
let dlg,hold=false,changed='',tab='main',notice='',paintTime=0;
const shop=()=>mkWorld.here522(),label=m=>formats60[m||'house'],cash=x=>'$'+Math.floor(x).toLocaleString(),fee=s=>s.converted60?350:0;
function btn(k,x,off=false,c=''){return '<button class="'+c+'" type="button" data-route="'+k+'" '+(off?'disabled':'')+'>'+x+'</button>'}
function card(m,selected){
 const f=label(m);return '<div class="routeCard">'+mkIcon(re[f[6]])+'<div><b>'+f[1]+'</b><small>'+f[5]+'</small><small>'+(selected?'現時定位':f[4])+'</small></div><strong>'+(selected?'✓':'›')+'</strong></div>'
}
function close(){
 hold=false;dlg.close();Jy.getDelta();paint()
}
function paint(){
 if(!dlg||!mkWorld||mkTutor.active()||!shop())return;
 const s=shop(),m=s.mode60||'house',f=label(m),b=de('goalPill'),z=s.ship60;
 const bid63=m==='ship'?ship60.bulk(s):null;
 const cup=crew70?.cup73,tag=cup?.pill(),round=cup?.live();
 b.classList.toggle('live73',!!round);b.classList.toggle('hot73',!!round&&(!round.used||round.hot>0));
 if(round&&round.score!==b.pts73&&round.score&&b.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 b.animate([{transform:'scale(1.05)',boxShadow:'0 0 0 3px #ffd36e'},{transform:'scale(1)'}],{duration:185})
}
b.pts73=round?.score;
const text=tag||(s.pending60?'轉型 · '+left66(s):bid63?.phase==='active'?'團餐 '+bid63.done+'/3 · '+(bid63.left?bid63.left+'秒':'逾時'):bid63?.phase==='queued'?'團餐 · 等空位':bid63?.phase==='offer'?'團餐 +$50 · '+(z.road62?.jam?'塞車':z.orders.length+'單'):m==='ship'?'🛵 '+(z?.orders.length||0)+' 單 · '+(z?.road62?.jam?'塞車'+Math.ceil(z.road62.left)+'秒':'暢通'):m==='fine'?'★ 冰室 '+(s.fine60?.score??75)+'分':s.service60?'堂食＋外賣 '+(z?.orders.length||0):'茶餐廳 · 路線');
 if(b.textContent!==text+' ›')b.textContent=text+' ›';b.setAttribute('aria-label',text+(round&&!round.used?'，開啟雙倍計分':'，經營分析及路線設定'));
 b.classList.toggle('blocked62',m==='ship'&&!!z?.road62?.jam);b.classList.remove('claimable');b.setAttribute('role','button');b.tabIndex=0;
}
function show(view='main',msg='',certId=-1){
 if(!mkWorld||Zi||mkWorld.sleeping||!dlg)return;
 const s=shop(),m=s.mode60||'house',f=label(m),ship=m==='ship',fine=m==='fine',routes=routes63(mkWorld.current,s);
 hold=true;tab=view;let body='';
 const choose=view==='change',focus=routes.includes(view)&&view!==m?formats60[view]:null;
 if(view==='cup73'&&crew70.cup73.available()){
 body=crew70.cup73.view(btn,certId)
 }else if(['owner66','roster70','gear70','skills70','reset70','book72'].includes(view)&&hands65.local()){
 body=bossSheet70(crew70,btn,view,certId)
 }else if(focus){
 const cost=fee(s);
 body='<h3>轉做'+focus[1]+'</h3><p>'+focus[5]+'</p><p>保留檔口、員工同傢俬。入外賣模式會收起枱凳，轉返堂食自動還原。清晒手上客單先轉型。餐價同食材回復標準，要重新通過本店考核。</p>'+
 btn('convert:'+view,'確認轉型 · '+(cost?cash(cost):'首次免費'),q<cost,'prime')+btn('back','返回');
 }else if(choose){
 body='<h3>本店可選玩法</h3><p>保留檔口、員工同傢俬。'+(fee(s)?'轉型費 $350。':'首次轉型免費。')+'</p>';
 for(const k of routes)body+=btn('select:'+k,card(k,k===m),k===m,'choose');
 body+=btn('back','返回')
 }else if(ship){
 const b=ship60.book(s),bulk=ship60.bulk(s);
 body=deliveryView63({s,b,view,btn,remaining:s.pending60?left66(s):'',crew:dispatch62(),
 menu:re.filter(t=>t.unlocked).map(t=>({idx:t.idx,name:t.name,icon:mkIcon(t),on:mkWorld.onSale(t),hired:t.chefHired})),
 dish:bulk?mkIcon(re[bulk.idx]):'',bulk,tickets:ship60.tickets(s,btn),analysis:view==='shop63'?stat61.digest(s):'',goal:mkGoalPill(),
 freight:[false,true].map(far=>{const p=shipRate61(far);return {...p,fee:p.fee-(market63.own(s)?market63.saved(far):0)}}),
 food:(100*mkWorld.terms521().food).toFixed(1),routeCount:routes.length});
 }else{
 const a=s.service60||0;
 body+=crew70.cup73.link(btn);body+='<h3>'+f[1]+'</h3>';if(hands65.local())body+=btn('owner66','老闆頂更 · 人手／設備／技能 ›');
 if(s.pending60)body+='<p>'+left66(s)+'。暫停接新單，完成後轉做'+label(s.pending60)[1]+'。留喺本店直到完成。</p>'+btn('cancel','取消轉型');
 else if(m==='house'&&!mixed63(mkWorld.current,s))body+='<p>旺角主打堂食。開中環分店時可揀外賣。</p>';
 else body+='<div class="split">'+[0,1].map(i=>btn('strategy:'+i,f[2+i],false,i===a?'picked':'')).join('')+'</div>';
 const hot61=mkWorld.period==='lunch',rt61=shipRate61(!!a);
 const point61=ship?(hot61?'午市 · 跨區商廈單運費減 $5':'非午市 · 街坊單運費減 $2'):fine?'套餐配搭同貴賓評分':'翻枱同常餐點賺錢';
 body+=stat61.digest(s);body+='<details class="rules61" '+(stat61.rows(s.net519).length?'':'open')+'><summary>'+point61+'</summary><p>'+(ship?(a?'跨區單 3 份，全程限 66 秒。亦會接街坊單。':'街坊單 1 至 2 份，全程限 46 秒。')+'現時'+(a?'跨區':'近區')+'售價 ×'+rt61.mult+'，運費 $'+rt61.fee+'，每份包裝 $2。遲送收 78%，遲過 20 秒收 54%。':fine?(a?'配飲品、主菜，餐後先上甜品。卡位有優勢。':'茶水配包點或甜品。雙人枱、寬敞位置有優勢。')+'每三枱有一枱貴賓。撳 ★ 餐單睇要求。':a?'同一個廚房兼接街坊外賣，最多兩單在途。廚房積單可切回快餐，做完手頭訂單。':'客人可搭枱、拼枱。快餐加快用餐，齊餐快先有更多位接客。')+'</p></details>';
 if(m==='house'){
 const tea=drink(),dishes=re.filter(r=>mkWorld.onSale(r)&&![0,1,9].includes(r.idx));
 if(tea&&dishes.length)body+='<h4>自選常餐 · 配'+tea.name+'</h4><p>揀一款主打。部分一至兩人客會點常餐，25 秒內齊餐多收 25%。當心同一檔積單。</p><div class="list">'+dishes.map(r=>btn('combo:'+r.idx,mkIcon(r)+r.name,false,main(s)===r?'listed':'')).join('')+'</div>';
 else body+='<p>要推常餐，餐牌要有飲品同食物。</p>'
 }
 if(fine)body+='<p class="result60">套餐食材成本 '+(100*mkWorld.terms521().food).toFixed(1)+'% · '+fine60.describe(s)+'</p>';
 if(ship||s.ship60?.orders.length||a&&!fine)body+=ship60.card(s,btn);
 if(ship)body+='<p>食材按未扣遲送嘅售價計 '+(100*mkWorld.terms521().food).toFixed(1)+'%。騎手入店自行取餐，送達先收款。</p>';
 body+='<h4>本店餐牌 · 撳菜名停售或復售</h4><div class="list">'+re.filter(r=>r.unlocked).map(r=>btn('list:'+r.idx,mkIcon(r)+r.name+(mkWorld.onSale(r)?'':' · 停'),false,mkWorld.onSale(r)?'listed':'')).join('')+'</div>';
 body+='<p>新訂單按最新選擇處理，已接訂單照原定條款完成。</p>';
 body+='<div class="split">'+btn('stalls','開檔及請廚師')+btn('ledger','收支明細')+btn('chain','開分店及資金')+(routes.length>1?btn('change','轉型',!!s.pending60||mkTutor.active()):btn('plan63','開舖計劃'))+'</div>'+btn('goals',mkGoalPill()+' ›');
 body+=btn('exit','繼續營業',false,'prime')
 }
 const offset=certId<0&&dlg.open&&view===changed?dlg.scrollTop:0;changed=view;
 dlg.innerHTML='<header><b>'+MKRules.sites[mkWorld.current].name+' · '+cash(q)+'</b><small>暫停營業</small>'+btn('exit','✕')+'</header><section>'+(msg?'<p class="result60">'+msg+'</p>':'')+body+'</section>';
 if(!dlg.open)dlg.showModal();dlg.scrollTop=offset;
}
function set(mode){
 const s=shop();if(!routes63(mkWorld.current,s).includes(mode))return false;
 if(mode===s.mode60||s.pending60||q<fee(s)||mkTutor.active())return false;
 return mkWorld.do522(()=>{s.pending60=mode})
}
function tick(s,dt){
 if(!s||!dlg)return;
 if(!s.kit60&&!mkTutor.active()){
 s.kit60=true;for(const idx of [2,4])if(!re[idx].unlocked){const st=re[idx];st.unlocked=true;st.openedAt=nn;hi(st);v.collection.add(idx+':0')}
 mkRoomSync();St();X('開業禮 · 菠蘿油同餐蛋麵檔已開放')
 }
 if(s.pending60&&!s.ship60?.orders.length&&!Xs.length&&!In.some(j=>j.type==='serve')&&!cn.some(t=>t.state!=='free')){
 const mode=s.pending60;
 if(!routes63(mkWorld.current,s).includes(mode)){s.pending60=null;return}
 if(q<fee(s)){s.pending60=null;X('轉型費不足，已恢復接單')}
 else if(mkWorld.do522(()=>{
 s.till=q-fee(s);s.pending60=null;delete s.market67;delete s.duo69;s.converted60=true;s.net519=undefined;s.door=[];s.scene=[];s.certified=false;s.results=[];s.wins=0;s.waived=true;
 kit60(s,mode);mkWorld.reload60()
 }))X('已轉型 · '+label(mode)[1]);return
 }
 ship60.tick(s,dt);routesArt60.tick(s,dt);
 if(nn>=paintTime){paintTime=nn+.25;paint()}
}
function sync(s){
 const hide=s.mode60==='ship';document.body.classList.toggle('ship60',hide);de('decorBtn').textContent=hide?'🛵 派送':'🛋️ 佈置';
 for(const w of $e)w.char.group.visible=!hide;
 routesArt60.sync(s);
}
function mount(){
 dlg=document.createElement('dialog');dlg.id='biz60';dlg.lang='zh-Hant';dlg.setAttribute('aria-label','本店經營路線');document.body.append(dlg);
 dlg.oncancel=e=>{e.preventDefault();close()};
 dlg.onclick=e=>{
 const b=e.target.closest('[data-route]');if(!b||b.disabled)return;const [k,x]=b.dataset.route.split(':'),s=shop();
 if(crew70.enabled()){
   const y=+b.dataset.route.split(':')[2],P=crew70;
   if(k==='back')return show('main');if(k==='cup73')return show('cup73');
   if(k==='plan73')return show('cup73','',+x);
   if(k==='install73')return show('cup73',P.cup73.buy(+x,y)?'投資成功 · 即時生效':'條件有變，未有扣款');
   if(k==='start73'){
    if(!P.cup73.begin(+x))return show('cup73','未能開始，請再試');
    close();X(P.cup73.rounds[+x][1]);return
   }
   if(k==='sheet70'&&['owner66','roster70','gear70','skills70','reset70','book72'].includes(x))return show(x);
   if(['schedule72','together72','rest72','rush72','tune72','stamp72','cert72','capt72','teach72'].includes(k))return P.shift.action(k,x,show);
   if(k==='desk70'){close();return x==='floor'?ui(null,'manage'):mkTeamList()}
   if(k==='duty70')return show('roster70',P.setShift(+x,!!y)?(y?'已轉後備，保留等級同經驗':'已經開工'):'更位有變，請再揀');
   if(k==='front70')return show('roster70',P.floorDuty(+x)?'已更新樓面當值人數':'未能調更');
   if(k==='favor70')return show('roster70',P.prefer(+x)?'優先次序已更新':'請揀營業中嘅檔口');
   if(k==='oven70')return show('gear70',P.gear(+x,y)?re[x].name+' · 下一批用新設備':'現金或設備有變');
   if(k==='learn70')return show('skills70',P.train(+x,y)?'學識新技能！':'未有足夠技能點');
   if(k==='reset70'&&tab==='reset70')return show('skills70',P.clear()?'技能點已退回':'未有改動')
  }
  if(k==='owner66'&&hands65.local()){
 const {post,floor}=hands65.state();
 if(x==='auto'){hands65.shift(-1,false);close();X('交返畀員工 · 照常營業');return}
 if(x==='go'){close();X(post===0?'有單撳「親手沖茶」':post===6?'有單撳「斬料」':post>=0?'按住做餐 · 入綠色放手':floor?'拖餐去綠圈，唔拖會自動送':'自動經營');return}
 if(x==='floor')hands65.shift(post,!floor);
 else if(/^-?\d+$/.test(x))hands65.shift(+x===post?-1:+x,floor);
 return show('owner66')
 }
 if(k==='tab63'&&s.mode60==='ship'&&['main','policy63','shop63'].includes(x))return show(x);
 if(k==='bid63'&&s.mode60==='ship'&&['accept','skip'].includes(x)){
   const ok=x==='accept'?ship60.accept(s):ship60.skip(s);
   if(ok&&x==='accept'){
     close();const t=ship60.bulk(s);
     X(t.phase==='queued'?'團餐已留位，開單先計時':'團餐 · 長按'+t.dish+'加快備餐');return
   }
   return show('main',ok?'':'未能接單')
 }
 if(k==='platform'||k==='fleet'){
   if(s.mode60!=='ship'||s.pending60||!['0','1'].includes(x))return;
   const b=ship60.book(s),fleet=k==='fleet';
   if(b.completed<(fleet?10:5))return;
   if(fleet&&s.lease63>0&&x==='0')return;
   if(fleet?market63.own(s)===!!+x:(s.platform63||0)===+x)return;
   const ok=mkWorld.do522(()=>{
     if(fleet){s.fleet63=x==='1';s.lease63=s.fleet63?60:0}
     else s.platform63=+x;
   });
   return show(s.mode60==='ship'?tab:'main',ok?'':'未能儲存操作')
 }
 if(k==='jobs'){dlg.querySelector('.ticket60')?.scrollIntoView({block:'start'});return}
 if(k==='exit')return close();
 if(k==='home')return mkReturnHome();
 if(k==='change'||k==='select')return show(x||'change');
 if(k==='start')return;
 if(k==='convert'){
 if(!routes63(mkWorld.current,s).includes(x))return;
 if(set(x)){close();X('轉型前會完成手上嘅訂單')}
 else show('main','未能完成，請檢查現金同存檔空間');return}
 if(k==='strategy'&&(!['0','1'].includes(x)||s.mode60==='house'&&x==='1'&&!mixed63(mkWorld.current,s)))return;
 if(k==='combo'){const pass=mkWorld.do522(()=>{s.combo60=+x});return show('main',pass?'':'未能儲存常餐')}
 if(k==='list'){const ok=mkWorld.change521('listing',mkWorld.current,+x);return show(s.mode60==='ship'?tab:'main',ok?'':'要保留最少一款餐品')}
 if(k==='strategy'||k==='rush'||k==='cancel'||k==='cap'||k==='detour'){
 const ok=mkWorld.do522(()=>{if(k==='detour')s.detour62=x==='1';else if(k==='cap')s.guard61=x==='1';else if(k==='strategy')s.service60=+x;else if(k==='rush')ship60.expedite(s,+x);else s.pending60=null});
 return show(s.mode60==='ship'?tab:'main',ok?'':'未能儲存操作')}
 close();
 if(k==='goals')return Ms()?Bf():ui(null,'daily');
 if(k==='packers')return ui(null,'manage');
 if(k==='plan63')return mkPage.show('road');
 if(k==='stalls')return ui(null,'stations');
 if(k==='chain'||k==='ledger')return mkPage.show(k==='chain'?'home':'ledger');
 };
 const b=de('goalPill');b.onclick=()=>{
 if(mkTutor.active())return ui(null,'daily');
 const c=crew70?.cup73;
 if(c?.fire()){paint();return}
 return show(c?.available()&&c.data().run?'cup73':'main')
 };
 b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}};
 sync(shop());paint()
}
function drink(){return [0,1,9].map(i=>re[i]).find(r=>r&&mkWorld.onSale(r))}
function main(s){return [s.combo60,4,...re.map(t=>t.idx)].map(i=>re[i]).find(r=>r&&![0,1,9].includes(r.idx)&&mkWorld.onSale(r))}
function combo(g,items){
 const s=shop();
 if(s.mode60!=='house'||mkTutor.active()||g.party>2||Math.random()>.48)return items;
 const d=drink(),m=main(s);if(!d||!m)return items;
 g.meal60=true;return [m,d,...items.slice(2)]
}
return {combo,tick,sync,set,show,close,mount,paint,get hold(){return hold},get picking66(){return hold&&['owner66','roster70','gear70','skills70','reset70','book72','cup73'].includes(tab)&&!!dlg?.open}}
})();

function createCompany(){
const free518=[[20,300,1],[50,600,1],[90,1000,2],[140,1500,2],[200,2500,0]];
const minutes518=20,price518=8;
function wallet518(){
const team=team3.data(),day=mkLocalDate(),now=Date.now();
const active=v.boostUntil>now,rush=v.rushUntil>now,limit=world.couponDay518>=day;
return {team,day,now,active,rush,limit,
use:!active&&!rush&&v.tokens>0,
exchange:!limit&&team.tickets>=price518&&v.tokens<99};
}
function reward518(i){
const repeat=i===free518.length;
if(!repeat&&!free518[i])return;
const count=Number.isSafeInteger(world.repeat518)&&world.repeat518>0?world.repeat518:0;
const [goal,amount,hire]=repeat?[600+400*count,0,3]:free518[i];
const paid=!repeat&&!!v.passClaimed[i],bonus=!repeat&&!!(world.bonus518&(1<<i));
const cash=paid?0:amount,tickets=bonus?0:hire,coupon=+(!bonus&&i===4);
const done=paid&&bonus,need=Math.max(0,goal-v.passPts);
const full=!mkAmount(q+cash)?'現金':team3.data().tickets+tickets>99?'招聘券':v.tokens+coupon>99?'加速券':'';
const gift=[cash?'$'+cash.toLocaleString('en-US'):'',tickets?'招聘券 ×'+tickets:'',coupon?'加速券 ×1':''].filter(Boolean).join(' ＋ ');
return {goal,cash,coupon,tickets,gift,done,need,full,repeat,count,
ready:!done&&!need&&!full,extra:paid&&!bonus};
}
function shopRows518(){
const {team,day,active,rush,limit,use,exchange}=wallet518();
const deadline=active?v.boostUntil:rush?v.rushUntil:0;
const secs=Math.max(0,Math.ceil((deadline-Date.now())/1000));
const left=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0');
const next=Array.from({length:6},(_,i)=>reward518(i)).find(r=>!r.done).goal;
const desc=active?'加倍中':rush?'繁忙時段已加倍':v.tokens?'用 1 張':'暫無存券';
const button=(key,txt,disabled=false)=>'<button data-paction="'+key+'"'+(disabled?' disabled':'')+'>'+txt+'</button>';
const gifts=Array.from({length:6},(_,i)=>{
const {goal,gift,done,need,full,repeat,count,ready,extra}=reward518(i);
const action=repeat?'morePass518:'+count:'pass:'+i;
const note=done?'已領取':need?'差 '+need+' 分':full?'先用部分'+full:extra?'補領':'領取';
return '<div class="s518gift'+(ready?' ready':'')+'"><div><small>'+goal+' 分'+(repeat?' · 之後每 400 分':'')+'</small><strong>'+(done?'已收齊獎勵':gift)+'</strong></div>'+button(action,note,!ready)+'</div>';
}).join('');
const tip=limit?'今日已換':v.tokens>=99?'加速券已滿':exchange?'換 1 張':'欠 '+(price518-team.tickets)+' 張';
return `<section class="s518" data-day518="${day}" data-end518="${deadline}">
<div class="s518hero">
<small>${siteName(world.current)} · 加速券剩 ${v.tokens} 張</small>
<h3>餐費 ×2 <span>${deadline?'餘 '+left:minutes518+' 分鐘'}</span></h3>
<p>只計本店堂食，唔加快煮食，繁忙加倍唔疊加。<br>轉店或離線照倒數，代管收入唔加倍。</p>
${button('boost:'+world.current,desc,!use)}
</div>
<div class="s518card">
<small>全分店共用 · 每日限換 1 張</small>
<h3>${price518} 張招聘券換 1 張加速券</h3>
<p>你有 <b>${team.tickets}</b> 張招聘券。兌換後可留低再用，每日按裝置時間凌晨 12 點重設。</p>
${button('exchange518:'+day,tip,!exchange)}
</div>
<div class="s518card">
<h3>點賺招聘券？</h3>
<p>各店廚師合計每煮 100 份送 1 張（${team.total%100}/100），開分店另送 2 張。可用嚟刷新招聘名單，最多儲 99 張。</p>
${button('viewPass518','去免費通行證領券 ›')}
</div>
</section><section class="s518">
<div class="s518hero">
<small>免費通行證 · 全分店累積 · 唔會重設</small>
<h3>${v.passPts} 分 <span>${v.passPts>=next?'有獎勵可領':'下一站 '+next+' 分'}</span></h3>
<p>進化餐品或晉升廚師，每次 +5 分。<br>廚師每煮 10 份 +1 分（代管唔計）。<br>領今日推介 +10 分。</p>
</div>
<div class="s518card">${gifts}</div>
<p>你有 ${team.tickets} 張招聘券、${v.tokens} 張加速券。</p>
${button('viewBoost518','兌換或使用加速券 ›')}
</section>`;
}

function shopBuy518(action,key){
if(action==='viewPass518'||action==='viewBoost518'){
de('mk-parts').querySelector('[data-part="'+(action==='viewPass518'?4:1)+'"]')?.click();
return true;
}
const {day,now,team,use,exchange}=wallet518();
let message,change;
if(action==='boost'){
if(!use||String(world.current)!==key)return false;
change=()=>{v.tokens--;v.boostUntil=now+minutes518*60000};
message=siteName(world.current)+' · 20 分鐘餐費 ×2';
}else if(action==='exchange518'){
if(!exchange||day!==key)return false;
change=()=>{team.tickets-=price518;v.tokens++;world.couponDay518=day};
message='已換加速券 1 張，按「用 1 張」先開始';
}else{
const repeat=action==='morePass518',i=repeat?5:Number(key);
if(!repeat&&(!/^[0-4]$/.test(key)||action!=='pass'))return false;
const r=reward518(i);
if(!r.ready||(repeat&&String(r.count)!==key))return false;
change=()=>{
if(repeat)world.repeat518=r.count+1;
else{v.passClaimed[i]=true;world.bonus518=(world.bonus518||0)|(1<<i)}
team.tickets+=r.tickets;v.tokens+=r.coupon;
if(r.cash)mkWorld.hqReward521(r.cash);
};
message='已領 '+r.gift;
}
const ok=transact(change);
if(ok){gt('claim');X(message)}
St();if(vt==='shop')As(true);
return ok;
}

setInterval(()=>{
if(vt!=='shop'||document.hidden||!de('upgradePanel')?.classList.contains('show'))return;
const node=de('upList')?.querySelector('[data-end518]:not([hidden])');
if(node&&!node.matches(':active')&&(+node.dataset.end518||node.dataset.day518!==mkLocalDate()))As(true);
},1000);


function canCheckIn(){
return v.checkinDay<mkDailyCash.length&&(!world.lastDay||world.lastDay<mkLocalDate());
}
function claimDaily(){
if(!canCheckIn())return false;
const reward=mkDailyCash[v.checkinDay];
if(!mkAmount(q+reward)){X('現金已達上限，請先使用部分現金再領獎。');return false}
if(!transact(()=>{world.lastDay=mkLocalDate();v.checkinDay++;mkWorld.hqReward521(reward)}))return false;
Dn(5);Ui();gt('claim');
X('第 '+v.checkinDay+' 日簽到 · +$'+reward.toLocaleString('en-US'));
return true;
}

const R=MKRules,initialRead=sc,initialLoad=Fr;
const key='mk.60.main.'+window.mkSlot+'.';
const encode=s=>'MKSAVE3.'+btoa(unescape(encodeURIComponent(JSON.stringify(s))));
const readRaw=()=>JSON.parse(decodeURIComponent(escape(atob(initialRead().slice(8)))));
const base=readRaw();
const globalFields=['goalClaimed','checkinClaimed','milestoneIdx','ownedThemes','ownedOutfits','themeIdx','outfitIdx'];
const perks=['collection','checkinDay','shopOwned','passPts','passClaimed','vipSpend','tokens','stars','ach','rd','tree','socks','group'];
const siteName=i=>R.sites[i].name;
const empty=()=>({schema:4,rest:R.limit,rev:0,current:0,hq:0,cash:q,time:Date.now(),team:team3.data(),shops:[{...R.fresh(),lesson:{}}],group:{},shared:{},lastDay:''});
let world=empty(),locked=false,sleeping=false,unwritable=false,groupClock=0,lastAway=0,ui=null,lastSave=0;
const shop=()=>world.shops[world.current];
const tier=id=>shop()?.fit?.[id]||0;
function onSale(st){return st.unlocked&&!(shop().paused||[]).includes(st.idx)}
function policy521(){const s=shop(),p=MK521.policy(s,world.current);if(s.mode60==='fine')p.flow*=fine60.policy(s).demand;else if(s.mode60==='house'&&s.service60)p.flow*=.67;return p}
function rates(){
 const i=world.current,s=shop(),p=policy521(),count=re.filter(s=>s.unlocked).length;
 const costs={branch:!!i,closed:!!s.closed,fixed:p.fixed,rent:i||s.freehold?0:.02,food:s.mode60==="fine"?fine60.policy(s).cost-(i?0:.15):Math.max(.025,(p.cost+Math.min(7,Math.max(0,count-3))*.01-.015*tier(0))/p.price)};
 if(!i&&s.mode60==='house')Object.assign(costs,mkCost71.mix(re.filter(onSale),costs.food,p.price,crew70?.skill(2)===3));
 return costs;
}
function terms521(){const r=rates();return {price:policy521().price,food:r.food,base71:r.base71,bulk71:r.bulk71,service72:!!crew70?.shift.active()}}
function init521(){
 world.hq??=0;
 world.shops.forEach((s,i)=>{if(i===world.current)s.till??=world.cash;MK521.loadStore(s,i)});
}
function margin521(i,s){
 return i?Math.ceil(100+MK521.policy(s,i).fixed+(s.profile?.floor||0)+(s.profile?.lines||[]).reduce((a,b)=>a+b.wage,0)):500;
}
function cash521(i,s){
 const p=MK521.policy(s,i);
 return {offBonus:!!s.raw.P.managers?.[2],till:i===world.current?q:s.till,shopType:s.shopType||0,closed:!!s.closed,restructured:!!s.restructured,loan:s.loan||0,rescue:!!s.rescue,supported:!!s.supported,grace:s.grace||0,policy:p,hold:margin521(i,s),certified:!!s.certified,report:MK521.check(s,i),wins:s.wins||0,waived:!!s.waived,due:s.arrears||0,reason:s.reason||'',cool:s.cool||0};
}
function hqReward521(reward){
 if(!mkAmount(reward))return false;
 if(!world.current)tt(q+reward);else world.hq+=reward;
 return true;
}
function change521(op,idx,x){
 if(locked||sleeping||Zi||!Number.isInteger(idx)||!world.shops[idx])return false;
 flush();
 const s=world.shops[idx],here=world.current===idx;
 if(op==='revive'){
 if(!idx||!s.closed)return false;
 const due=Math.ceil(s.arrears||0),fee=s.rescue?3500+due:0;
 if(world.hq<fee)return false;
 return transact(()=>{
 world.hq-=fee;
 s.closed=false;s.reason='';s.arrears=0;s.profile.closed=false;
 s.till=s.rescue?2500:1800;
 if(!s.rescue)s.loan+=1800+due;
 s.rescue=true;s.supported=true;s.grace=90;s.rentClock=0;
 s.net519=undefined;s.results=[];s.wins=0;s.waived=false;
 s.certified=false;s.raw.P.chefDebt=s.raw.P.accrued3=0;
 s.raw.managerOn=false;s.payClock=0;
 s.restructured=true;s.tariff=1;s.grade=1;
 enter(idx);
 });
 }
 if(!here||s.closed)return false;
 if(op==='listing'){if(!Number.isInteger(x)||!re[x]?.unlocked||mkTutor.active())return false;const paused=s.paused||[];if(!paused.includes(x)&&re.filter(onSale).length<=1)return false;return transact(()=>{s.paused=paused.includes(x)?paused.filter(j=>j!==x):paused.concat(x);Ui();St()})}
if(op==='price'||op==='grade'){if(s.mode60==='fine')return false;
 if(![0,1,2].includes(x))return false;
 return transact(()=>{s[op==='price'?'tariff':'grade']=x;Ui();St()});
 }
 if(op==='deposit'){
 const available=Math.floor(q-margin521(idx,s)),amount=x===0?available:x;
 if(s.loan||!(amount>0)||amount>available||![0,1000,5000,10000].includes(x)||!mkAmount(world.hq+amount))return false;
 return transact(()=>{tt(q-amount);world.hq+=amount});
 }
 if(op==='bridge'&&idx&&!s.supported&&world.hq>=1500)return transact(()=>{s.supported=true;world.hq-=1500;tt(q+1500)});
 if(op==='relief'&&!idx&&q<150&&!(s.cool>0))return transact(()=>{s.cool=240;tt(500);v.chefDebt=0;Vt=false});
 return false;
}
function suspend521(s,deficit,reason){
 s.fleet63=false;s.lease63=0;s.platform63=0;s.ship60=undefined;s.pending60=null;s.legacyGrace60=false;s.closed=true;s.profile.closed=true;s.till=0;
 s.arrears=Math.max(0,deficit);
 s.reason=reason;s.scene=[];s.door=[];s.live={};s.delay=0;
 s.raw.P.accrued3=0;s.raw.P.chefDebt=0;s.profile.management=0;
 s.raw.managerOn=false;s.dueRent=0;
}
function stop521(s){
 const i=world.current;
 if(!transact(()=>{
 suspend521(s,(s.dueRent||0)+(v.chefDebt||0)+(v.accrued3||0),'營運金唔夠交租或出糧');
 enter(0);
 }))return;
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 de('upgradePanel').classList.remove('show');
 mkPage.show('home');X(siteName(i)+' 已結業，已返回旺角。撳「翻身重開」可以保留傢俬同團隊。');
}
function rent521(seconds){
 const s=shop(),i=world.current;
 if(!i){s.cool=Math.max(0,(s.cool||0)-seconds);return}
 const covered=Math.min(s.grace,seconds),cost=policy521().fixed*(seconds-covered)/60;
 if(covered>1e-8)s.waived=true;
 s.grace=Math.max(0,s.grace-covered);
 if(s.grace<1e-7)s.grace=0;
 s.dueRent=(s.dueRent||0)+cost;s.rentClock=(s.rentClock||0)+seconds;
 if(s.rentClock<5-1e-7)return;
 s.rentClock=Math.max(0,s.rentClock-5);
 const paid=Math.min(s.dueRent,q);
 if(paid>0){tt(q-paid);s.activeRent+=paid;mkNetBook(s).open.rent+=paid;s.dueRent-=paid}
 if((s.dueRent>1e-6||v.chefDebt>1e-6)&&!(s.legacyGrace60&&s.grace>0))stop521(s);
}
function settle521(seconds,offline){
 let t=seconds;
 if(offline){lastAway=0;const credit=R.rest(world.rest,seconds);world.rest=credit.balance;t=credit.seconds}
 if(!(t>0))return 0;
 let sum=0;
 for(let i=0;i<world.shops.length;i++){
 if(!offline&&i===world.current)continue;
 const s=world.shops[i];
 if(s.closed||!s.profile)continue;
 const f=R.forecast(s.profile);
 if((offline||s.legacyGrace60&&s.grace>0)&&f.net<=0)continue;
 const elapsed63=t*(offline&&s.raw.P.managers?.[2]?1.4:1);
 if(s.mode60==='ship'&&s.lease63>0)s.lease63=Math.max(0,s.lease63-elapsed63);
 let delta=R.run(s,world.team,elapsed63);
 if(delta>0&&s.loan>0){const paid=Math.min(delta*.2,s.loan);s.loan-=paid;delta-=paid}
 if(delta<0&&s.till+delta<0){
 const deficit=-delta-s.till;
 sum-=s.till;
 suspend521(s,deficit+(s.dueRent||0)+(s.raw.P.accrued3||0)+(s.raw.P.chefDebt||0),'代管蝕清營運金');
 X(siteName(i)+' 代管蝕清，已結業。去分店頁重開。');
 }else{
 s.till+=delta;sum+=delta;
 if(offline&&world.current===i)world.cash=s.till;
 }
 }
 if(offline)lastAway=sum;
 return sum;
}
function retained(){const cost=rates();return 1-cost.rent-cost.food-(Vt&&v.autoLv>0?fM():0)}
function perMin(){return mkNetAverage(mkNetBook(shop()))}
function record(amount,combo,ticket){
const lesson=shop().lesson;
if(lesson&&!lesson.skip&&!lesson.done){
if(!lesson.paid)lesson.paid=true;
if(combo)lesson.combo=true;
}
const s=shop(),r=rates(),rent=amount*r.rent;
const upkeep=mkHome67()&&ticket?.terms?.service72?careBill72(ticket):0,food=ticket?.terms?.foodTotal??amount*(ticket?.terms?.food??r.food);
if(upkeep)s.activeCare72=(s.activeCare72||0)+upkeep;
if(world.current&&ticket&&(ticket.ship?ticket.ontime:ticket.terms?.f60?s.fine60?.good60:ticket.waitT+(ticket.finishDelay||0)<=30))s.wins=(s.wins||0)+1;
stat61.pay(s,ticket,amount,food);s.activeSales+=amount;
s.activeRent=(s.activeRent||0)+rent;s.activeFood=(s.activeFood||0)+food;
const fee=Vt&&v.autoLv>0?amount*fM():0;
v.autoSalaryPaid=(v.autoSalaryPaid||0)+fee;
const live=mkNetBook(s).open;
if(upkeep)live.care72=(live.care72||0)+upkeep;
if(ticket?.tip71)live.host71=(live.host71||0)+ticket.tip71;live.gross+=amount;live.rent+=rent;live.food+=food;live.fee+=fee;
const after=amount-rent-food-fee-upkeep,repay=Math.min(s.loan||0,Math.max(0,after)*.2);s.loan=(s.loan||0)-repay;live.repaid=(live.repaid||0)+repay;return after-repay;
}
function profile(){
const lines=[];
for(const s of re.filter(s=>s.unlocked&&s.chefHired)){
const member=team3.at(s.id);if(!member)continue;
const fx=team3.effects(s.id,member,0);
const seconds=mkCookSeconds(s,fx.speed,true);

const baseUnit=policy521().price*s.price*th(s,{noTemp:true})/(1+Ra())/(s.idx===v.special?1.05:1);
const unit=baseUnit*(1+fx.quality/100);
lines.push({key:s.id,paused:!onSale(s),cat:member.id,unit,vacantWeight:Math.sqrt(baseUnit),seconds,capacity:hc(s)*60/seconds,weight:Math.sqrt(unit)*fx.draw*(s.idx===v.special?1.65:1),wage:za(s)});
}
const floor=uM()+market63.pay(shop()),management=Vt&&v.autoLv>0?fM():0;
const mix=crew70?.enabled()?mix70(crew70,re.filter(onSale),lines):null;
const marketWeight=mix?lines.length:lines.reduce((n,l)=>n+(l.paused?0:l.weight),0)+re.filter(s=>onSale(s)&&!s.chefHired&&stat61.relevant(shop(),s)).reduce((n,s)=>n+Math.sqrt(s.price*th(s,{noTemp:true})/(1+Ra())/(s.idx===v.special?1.05:1)),0);
const a=shop(),ship=a.mode60==='ship',fine=a.mode60==='fine';
const dining=ship?{items:1.5,cycle:30,fit:1}:mkDiningEstimate(re.filter(onSale));
if(fine){const p=fine60.policy(a);for(const l of lines)l.unit*=p.spend;dining.items=a.service60?4.1:3.6;dining.cycle=a.service60?49:38}
if(a.mode60==='house'){dining.cycle=Math.max(25,dining.cycle*.86);if(lines.length>1)for(const l of lines)l.unit*=1.10}
return {...rates(),mode60:a.mode60,service60:a.service60,dining,mix70:mix,cost71:1,care72:crew70?.enabled()?crew70.shift.forecast(re.filter(onSale)):0,kitchen:3,platform63:a.platform63||0,fleet63:market63.own(a),expand62:He,detour62:!!a.detour62,history61:stat61.model(a),chefTrain:tn,management,walk:Pr()/3.1,lines,marketWeight,floor,servers:$e.length,seats:cn.length,arrivals:60/xe(5.6-$e.length*.35-He*.35,3.4,5.6)*Ri()*(1+v.reno[3]*.04)*mkTraffic()/rc()*mkDistrict.average(world.current)};
}
function collect(){init521();
const s=world.shops[world.current],r=readRaw();
r.P.city=world.current;
for(const k of globalFields){world.group[k]=r[k];delete r[k]}
for(const k of perks){world.shared[k]=r.P[k];delete r.P[k]}
world.cash=q;s.till=q;world.team=team3.data();
delete r.team;delete r.money;
r.P.delivery=null;r.P.challenge=null;
s.raw=r;s.scene=captureTables();s.profile=profile();s.guide=Qt;s.payClock=shift3;
s.salesLog=si.filter(row=>nn-row.t<=60).map(row=>({...row,t:row.t-nn}));
s.savedAt=Date.now();s.delay=bf;s.hygiene=Cn;
ship60.capture(s);s.live={delivery:saveExtra(v.delivery),challenge:saveExtra(v.challenge)};
return world;
}
function saveExtra(o){
if(!o||typeof o!=='object')return null;
const p={};for(const k of Object.keys(o))if(['string','number','boolean'].includes(typeof o[k]))p[k]=o[k];
return p;
}
function row(i){
const s=world.shops[i],r=R.clone(s.raw);
Object.assign(r,world.group,{team:world.team,money:world.cash});
Object.assign(r.P,world.shared,{city:i});
const elapsed=Math.max(0,(Date.now()-s.savedAt)/1000);
for(const a of Object.values(r.ads||{})){a[0]=Math.max(0,Math.ceil(a[0]-elapsed));a[1]=Math.max(0,Math.ceil(a[1]-elapsed))}
return r;
}
function enter(i,keepFlow=false){if(!keepFlow)hands65.reset();
world.current=i;world.cash=shop().till;
mkBuyDelay=2.6;_f=0;
const s=world.shops[i],raw=row(i);mkNetRestore(s);

if(!Number.isFinite(s.salesWindow)||s.salesWindow<0||s.salesWindow>60)s.salesWindow=s.salesLog?.length?60:0;
Qt=s.guide??0;_r=null;
if(Zi)tc(false);
const result=initialLoad(encode(raw));
if(!result.ok)throw Error(result.why);
world.team=team3.data();mkEnterRoom(s);
shift3=s.payClock||0;bf=s.delay??.15;Kl(s.hygiene??100);
for(const k of ['delivery','challenge'])v[k]=mkRestoreExtra(k,s.live?.[k]);
si.length=0;
for(const log of s.salesLog||[])si.push({...log,t:nn+log.t});
restoreTables(s.scene,keepFlow);crew70.arrive();ship60.restore(s);business60.sync(s);Qt=s.guide??0;
mkTutor.resume(s,world.shops.length);
de('card').classList.remove('show');de('upgradePanel').classList.remove('show');desk3?.leave(true);
de('chainName').textContent=siteName(i);de('chainName').dataset.site=String(i);
Ir();Es();Ui();St();Dr("overview");
}


let seen=null,stale=false;
const readPair=()=>[localStorage.getItem(key+'0'),localStorage.getItem(key+'1')];
function displaced(){
if(stale||!seen)return stale;
const current=readPair();
if(current[0]===seen[0]&&current[1]===seen[1])return false;
stale=true;sleeping=true;
const warning=document.createElement('dialog');
warning.id='mk-stale';warning.setAttribute('aria-labelledby','mk-stale-title');
warning.innerHTML='<h2 id="mk-stale-title">呢個分頁已暫停</h2><p>另一個分頁更新咗呢份存檔。為免覆蓋進度，請留喺最新嗰頁繼續玩。</p><p>想轉返呢度玩？先關閉另一頁，再讀取最新進度。</p><button id="mk-reload">讀取最新進度</button>';
warning.oncancel=e=>e.preventDefault();
warning.querySelector('button').onclick=()=>location.reload();
document.body.append(warning);warning.showModal();
return true;
}
window.addEventListener('storage',e=>{
if(e.key===key+'0'||e.key===key+'1'||e.key===null)try{displaced()}catch{}
});
function save(force=false){if(window.mkSlot==="cases")return true;
if(locked||stale||!mkWorld||sleeping&&!force)return false;
try{
collect();world.rev++;world.time=Math.max(world.time,Date.now());
R.validate(world);
try{
if(displaced())return false;
const value=R.writeSlot(localStorage,key,world);
if(seen)seen[world.rev%2]=value;
}catch(e){if(!null)throw e}
unwritable=false;lastSave=Date.now();
native('checkpoint',R.pack(world));return true;
}catch(e){
if(!unwritable)X('未能儲存，請先匯出集團存檔');
unwritable=true;console.warn('Checkpoint unavailable',String(e));return false;
}
}
function native(action,data){
null?.postMessage({action,data});
}
function exportCode(){return 'MKCHAIN6.'+btoa(unescape(encodeURIComponent(R.pack(collect()))))}
function transact(fn){
if(locked||sleeping)return false;
const prev=R.clone(collect());
locked=true;
try{
fn();collect();R.validate(world);
}catch(e){
console.warn('Rolled back shop update',String(e));world=prev;enter(prev.current);X('未能完成，已還原原有進度');return false;
}finally{locked=false}
if(!save()){world=prev;enter(prev.current);X('未能安全儲存，已取消呢次操作');return false}if(prev.current!==world.current)mkTrip.arrive(prev.current);return true
}
function refreshOldProfiles(){init521();
world.rest??=R.limit;
const destination=world.current;
const updated=world.shops.map((s,i)=>mkParkTea(s,world.team,i));
for(const [i,s] of world.shops.entries())if((i===0&&s.mode60==='house'&&s.profile.care72==null)||updated[i]||s.mode60==="ship"&&(s.profile.expand62==null||s.profile.platform63==null)||!s.profile.dining||s.profile.kitchen!==3||!s.profile.mix70&&s.profile.lines.some(l=>!(Number.isFinite(l.vacantWeight)&&l.vacantWeight>0))||(s.profile.chefTrain??0)!==(s.raw.chefTrain??0)){
enter(i);s.profile=profile();if(i===0&&s.mode60==='house')collect();
}
world.current=destination;
}
function receive(code){
let parsed;
try{
code=String(code||'').trim();
if(!code.startsWith('MKCHAIN6.')&&!code.startsWith('MKCHAIN4.')||code.length>3000000)throw Error('format');
parsed=R.unpack(decodeURIComponent(escape(atob(code.slice(9)))),code.startsWith('MKCHAIN4.'));if(!Number.isFinite(parsed.hq)||parsed.shops.some(s=>!Number.isFinite(s.till)||(s.paused&&(!Array.isArray(s.paused)||!s.raw.stations.some((r,k)=>r.unlocked&&!s.paused.includes(k))))||s.scene.some(g=>g.terms&&(![.88,1,1.18].includes(g.terms.price)||!(g.terms.food>=0&&g.terms.food<1)||!mkCost71.check(g.terms)))))throw Error('scope');
}catch{return {ok:false,why:'請使用完整集團存檔碼'}}
const done=transact(()=>{parsed.rev=world.rev;parsed.time=Date.now();world=parsed;refreshOldProfiles();enter(world.current)});
return {ok:done,why:done?'':'存檔無法讀取'}
}
function plan(){collect();return R.quote(world.shops,world.hq)}
function fund(kind='expand'){
const branch=kind==='branch',shop=world.shops[branch?world.shops.length-1:world.current],key=branch?'branchFund':'expansionFund';
const target=R.curve[world.shops.length];
const total=branch?0:(He>=policy521().max?0:Bo());
const paid=shop[key]||0,due=total-paid;
const reserve=Math.max(branch?(target?.[1]||0):100,Math.ceil(Ur()*60+(v.chefDebt||0)+(v.accrued3||0)));
const deposit=Math.max(0,Math.min(due,Math.ceil(total/4),Math.floor(q-reserve)));
return {key,total,paid,due,deposit,reserve,level:He,gain:total?((sm(He+1)/sm()-1)*100).toFixed(1):0,ready:!!total&&q>=due+reserve};
}
function budget(kind,op,level){
if(kind!=='expand'||sleeping||locked)return false;
const f=fund(kind),shop=world.shops[kind==='branch'?world.shops.length-1:world.current];
if(!f.total||f.level!==level)return false;
if(op==='add'&&f.deposit>0)return transact(()=>{
shop[f.key]=f.paid+f.deposit;tt(q-f.deposit);
});
if(op==='take'&&f.paid>0)return transact(()=>{
shop[f.key]=0;tt(q+f.paid);
});
if(op==='pay'&&kind==='expand'&&f.ready)return transact(()=>{
shop[f.key]=0;tt(q-f.due);He++;mkEnterRoom(shop);if(Ws==='overview')Dr('overview');Er();St();Ui();
});
return false;
}
function trainKitchen(expected){
if(locked||sleeping||Zi||tn>=5||expected!==tn)return false;
const cost=Lf();
if(!mkAmount(cost)||!mkAmount(q)||q<cost)return false;
const ok=transact(()=>{


const ratio=mkTrainingRate(tn)/mkTrainingRate(tn+1);
for(const job of In){
const z=job.snap;
if(job.type==='serve'&&z&&!z.cooked&&z.progress<1&&z.cookDur>0)z.cookDur*=ratio;
}
tn++;tt(q-cost);Ui();
});
if(ok)mkTrainingSuccess(cost);
return ok;
}
function improvement(id,level){
if(locked||sleeping||!Number.isInteger(id)||!R.upgrades[id]||tier(id)!==level)return false;
const price=R.upgrades[id].prices[level];
if(!price||q<price+fund().reserve)return false;
return transact(()=>{
const s=shop();s.fit??=[0,0,0];s.fit[id]++;
s.invested=(s.invested||0)+price;
tt(q-price);Er();St();Ui();
});
}
function buySite(i){
if(locked||sleeping||!Number.isInteger(i)||!world.shops[i]||world.shops[i].freehold)return false;
const price=R.sites[i].price;
if(world.hq<price||world.shops[i].closed)return false;
flush();
return transact(()=>{
const s=world.shops[i];s.freehold=true;s.profile.rent=0;s.profile.fixed=0;world.hq-=price;
});
}
function openNext(expected,type=0,mode='house'){if(!routes63(expected).includes(mode))return false;
if(locked||sleeping||expected!==world.shops.length)return false;
flush();
const gate=plan();
if(!gate.ready||![0,1,2].includes(type))return false;const outlay=gate.remaining+gate.reserve+MK521.leases[type].extra;if(world.hq<outlay)return false;
return transact(()=>{
const i=gate.index,s=R.fresh(),r=R.clone(base);
r.P.city=i;r.P.group=R.clone(world.shared.group);r.P.runEarn=0;
r.P.serviceCount=0;r.serviceCount=0;
r.decor=mkStarter((i+1)%3,i%3,type);r.expansionLv=type;
s.raw=r;kit60(s,mode);s.savedAt=Date.now();s.guide=8;s.lesson={skip:true,done:true};s.hygiene=100;
world.hq-=outlay;s.till=gate.reserve;s.shopType=type;s.grace=90;s.dayClock=i===1?150:i===2?325:0;MK521.loadStore(s,i);world.shops[i-1].branchFund=0;world.shops.push(s);
world.shared.group.prestiges=i;world.shared.group.sealed=[];world.shared.stars++;



for(let k=0;k<i;k++)if(world.shops[k].profile.lines.length){enter(k);world.shops[k].profile=profile()}
world.team.tickets=Math.min(99,world.team.tickets+2);
enter(i);
})
}
function visit(i){
if(world.current===i||!Number.isInteger(i)||!world.shops[i]||world.shops[i].closed)return false;
return transact(()=>enter(i))
}
function transfer(id,from){
const p=team3.person(id);
if(!p?.post||p.site!==from||!world.shops[from])return false;
const k=p.post;
return transact(()=>{
const s=world.shops[from],station=s.raw.stations.find(x=>x.id===k);
if(!station)throw Error('Bad station');
if(from===world.current){team3.move(id,null);if(crew70.enabled())crew70.syncJobs()}
else{
p.post=null;p.site=world.current;
station.chefHired=false;station.spdLvl=station.qualLvl=station.chefStage=station.mastery=0;
const line=s.profile.lines.find(l=>l.cat===id);
if(!line)throw Error('Missing chef profile');

if(!line.paused)s.profile.marketWeight+=line.vacantWeight-line.weight;
s.profile.history61=null;s.profile.lines=s.profile.lines.filter(l=>l!==line);
delete s.fractions[k];
}
})
}
function settle(seconds,offline){return settle521(seconds,offline)}
function step(dt){
if(locked||sleeping)return;
world.rest=Math.min(R.limit,world.rest+dt*R.refill);
const here=shop();
here.salesWindow=Math.min(60,(here.salesWindow||0)+dt);if(world.current===0&&here.mode60==='house'){
 pair69.step(here,dt);mkCost71.step(here,dt);if(!mkTutor.active()){if(mkDay67.step(here,dt))bf=.25;crew70?.cup73.step(dt)}
}else here.dayClock=((here.dayClock||0)+dt)%720;mkHostTick(here,dt);
if(here.door?.length){
for(const g of here.door){g.ttl-=dt;if(g.ttl<=0)mkHostEvent('left',g.n)}
if(here.door.some(g=>g.ttl<=0))here.door=here.door.filter(g=>g.ttl>0);
here.retry=(here.retry||0)-dt;
if(here.retry<=0){here.retry=1;Yf(true)}
}
if(world.shops.length<2)return;
groupClock+=dt;
if(groupClock>=5-1e-8){const n=groupClock;groupClock=0;settle(n,false)}
}
function flush(){if(groupClock>0){const n=groupClock;groupClock=0;settle(n,false)}}
function pause(){if(sleeping)return;flush();save(true);sleeping=true}
function resume(){
if(!sleeping||stale)return;
try{if(displaced())return}catch{}
sleeping=false;
const diff=(Date.now()-world.time)/1000;
if(diff>=60){settle(diff,true);enter(world.current);if(lastAway>0)X('離線代管淨賺 $'+Math.floor(lastAway).toLocaleString())}
save()
}
function start(){let d;try{seen=readPair();d=window.mkSlot==='story'?mkReadStory60(localStorage,seen):R.readSlots({getItem:k=>seen[+k.slice(-1)]},key)}catch{}
const fallback=R.clone(collect());
if(d){
try{world=d;refreshOldProfiles();let diff=(Date.now()-d.time)/1000;if(diff>=60)settle(diff,true);enter(d.current)}
catch(e){console.warn('Could not restore archive',e);world=fallback;enter(0);X('未能還原，請使用備份');unwritable=true;return}
}else{
collect();shop().first60=false;de('chainName').textContent=siteName(0);
}
save();
if(lastAway>=1)X('離線代管淨賺 $'+Math.floor(lastAway).toLocaleString());
}
function summary(){
collect();
return {shops:world.shops.map((s,i)=>({i,name:siteName(i),active:world.current===i,...cash521(i,s),mode60:s.mode60,service60:s.service60,
stalls:s.raw.stations.filter(o=>o.unlocked).length,staff:s.profile.lines.length,seats:s.profile.seats,servers:s.profile.servers,profile:R.forecast(s.profile),
managed:s.managedSales-s.managedPay-(s.managedFood||0)-(s.managedRent||0),
freehold:!!s.freehold,price:R.sites[i].price,fit:s.fit||[0,0,0],invested:s.invested||0,food:s.activeFood||0,care72:s.activeCare72||0,rent:s.activeRent||0,
foodRate:s.profile.food,rentRate:s.profile.rent,receipts:s.activeSales,wages:s.raw.P.wagePaid||0,guests:s.scene.length,level:s.raw.expansionLv})),
current:world.current,cash:q,hq:world.hq,rest:world.rest,lastAway,gate:R.quote(world.shops,world.hq),team:world.team.people.map(p=>({...p})),unwritable,lastSave}
}
return {here522:shop,do522:transact,reload60:()=>enter(world.current),start,save,plan,summary,terms521,policy521,onSale,hqReward521,change521,shopRows518,shopBuy518,canCheckIn,claimDaily,get salesWindow(){return shop()?.salesWindow??0},goalCount:key=>mkGoalCount(world,key),trainKitchen,fund,budget,orders:mkTickets,visit:i=>{flush();return visit(i)},openSecond:()=>openNext(1),openNext,improvement,buySite,tier,rates,retained,perMin,transfer:(id,from)=>{flush();return transfer(id,from)},
rise:(s,p,r)=>team3.at(s.id)===p&&p.rank===r&&team3.next(p)?.ready&&q>=team3.next(p).cost&&transact(()=>{
if(!team3.promote(p.id,r))throw Error('expired');
after3(s.id,p.id,'promote')
}),step,pause,resume,exportCode,receive,native,record,
get netBook(){return mkNetBook(shop())},
paidWages(x){mkNetBook(shop()).open.wages+=x},
finishMinute(seconds){if(!locked&&!sleeping){const here=shop(),book=mkNetBook(here);rent521(seconds);if(here!==shop())return;const close=book.elapsed+seconds>=60-1e-8;if(close)stat61.close(here,book);mkNetClose(book,seconds);if(close)MK521.signoff(here,world.current,book.history[0]);mkAlert521(here)}},
wear:key=>mkBuyLook(key,transact),get purchases(){return Array.isArray(shop().purchases)?shop().purchases.filter(p=>typeof p?.what==='string'&&mkAmount(p.cost)).slice(0,5):[]},
logBuy(what,cost){
if(!mkAmount(cost))return;
shop().purchases=[{what,cost},...this.purchases.slice(0,4)];
X('管家 · '+what+'　−$'+Math.round(cost).toLocaleString('en-US'))
},
get frontLog(){return mkHostLog(shop())},menuAt:(site,key)=>world.shops[site]?.raw?.stations.find(s=>s.id===key),get door(){return shop().door??=[]},get secondsLeft(){return mkHome67()?dayView67().left:Math.ceil(180-(shop()?.dayClock||0)%180)},
get period(){return mkDemand.period(shop()?.dayClock||0)},
get lesson(){return shop()?.lesson},
syncRoom:()=>mkEnterRoom(shop()),
layout:(draft,price)=>!sleeping&&Zi&&price>=0&&price<=q&&transact(()=>{
const s=shop(),items=draft.items.map(({type,x,z,rot})=>({type,x,z,rot}));
const plan=mkAllocate(draft.items,s.scene);
if(!plan||mkIssue(draft.items))throw Error('Invalid seating');
s.scene.forEach((g,i)=>{g.places=plan[i];g.seat=g.places[0].seat});
s.raw.decor='MKDECOR1.'+btoa(JSON.stringify({v:2,items,inventory:draft.inventory,floorStyle:draft.floor,wallStyle:draft.wall}));
s.till=q-price;world.cash=s.till;enter(world.current,true);

mkRoomSync();Ui();St()}),
get sleeping(){return sleeping},get current(){return world.current},get time(){return world.time}};
}

let last521='';
function mkAlert521(s){
 const id=mkWorld.current,tag=de('chainName');
 const fixed=mkWorld.policy521().fixed;
 const warn=id&&q<fixed+Ur()*60;
 const name=MKRules.sites[id].name;
 const label=warn?MKRules.sites[id].area+' ⚠':id&&s.grace>0?MKRules.sites[id].area+' 免租 '+Math.ceil(s.grace)+'秒':name;
 if(last521!==label||tag.textContent!==label){tag.textContent=label;last521=label;tag.classList.toggle('danger521',!!warn)}
}
function mkBooks521(C,action,money,signed){
 const chip=(v)=>'<b class="'+(v<0?'bad521':'good521')+'">'+signed(v)+'</b>';
 const pair=(title,value)=>'<div class="mk-stat"><span>'+title+'</span><b>'+value+'</b></div>';
 const proceed=(op,name,off=false)=>action(op,name,'',off);
 function wallet(s){
   const t=s.shops[s.current];
   return '<div class="wallet521"><span>'+t.name+' · 營運金<b>'+money(s.cash)+'</b></span><span>總部資金<b>'+money(s.hq)+'</b></span></div>';
 }
 function district(t){
  return '<div class="intro521"><b>'+mkDistrict.name(t.i)+'</b>　'+(t.mode60==='ship'?'睇住繁忙時段，留意包裝同準時率。':t.mode60==='fine'?'留意貴賓同枱距，準時上齊套餐。':mkDistrict.tip(t.i))+'</div>';
 }
 function health(t){
  const r=t.policy.fixed,lease=t.restructured?'重整舖':MK521.leases[t.shopType].name;
  const notice=t.i===0?'新手保障 · 旺角唔會結業':(t.freehold?'已買舖免租':lease+' · 租 '+money(r)+'/分'+(t.grace>0?' · 免租剩 '+Math.ceil(t.grace)+' 秒':''));
  return '<p class="cost521">'+notice+'</p>'+
   (t.i&&t.till<t.hold?'<p class="bad521">周轉告急 · 建議至少留 '+money(t.hold)+'。交唔起租或人工就會結業。</p>':'')+
   (t.loan>0?'<p>翻身貸款尚欠 '+money(t.loan)+' · 每單扣成本後還 20%，還清前唔可以上繳。</p>':'');
 }
 function card(t){
  if(t.closed)return '<article class="shut521"><h3>'+t.name+' · 已結業</h3><p>'+t.reason+'。停止收支，保留員工、設備同佈置。</p>'+proceed('recover:'+t.i,'翻身重開')+'</article>';
  if(!t.active)return '<article><div class="mk-bar"><h3>'+t.name+'</h3><b>'+money(t.till)+'</b></div><p>'+formats60[t.mode60][1]+' · 代管預計 '+chip(t.profile.net)+' / 分 · '+(t.i?'固定租 '+money(t.policy.fixed)+'/分':'總店保障')+'</p>'+action('visit:'+t.i,'前往'+t.name,'quiet')+'</article>';
  return '<article class="open521"><div class="mk-bar"><h3>'+t.name+'</h3><b>'+mkNetStamp(C.perMin())+'</b></div>'+health(t)+action('route60',formats60[t.mode60][1]+(routes63(t.i,C.here522()).length>1?' · 設定及轉型':' · 餐牌及收支'))+district(t)+
    '<div class="mk-pair">'+(t.mode60==='fine'?action('route60','套餐及評價'):action('pricing','定價及食材'))+action('bank','資金調動')+action('ledger','收支明細','quiet')+action('fit','店舖投資','quiet')+'</div></article>';
 }
 function qualify(t){
 if(!t.i||t.closed)return '';
 const r=t.report;
 return '<article><h3>'+t.name+' · '+formats60[t.mode60][1]+'考核</h3>'+(t.certified?'<p>✓ 服務及盈利已達標</p>':'<p>免租後親營，連續 3 個完整分鐘都要有盈利。</p>'+pair(r.label,r.count+' / '+r.target+' 單')+pair('平均淨額／分',chip(r.avg)+' / '+money(r.minimum))+'<p>已計 '+r.rows.length+' / 3 分鐘　'+(t.waived||t.grace?'今分鐘有免租，未計入':'今分鐘已完成 '+t.wins+' 單')+'</p>')+'</article>'
}
 function target(s){
   const g=s.gate,t=s.shops.at(-1);
   if(g.complete)return qualify(t)+'<article>十間舖已經全部開過。保持各店盈利，挑戰全港自置。</article>';
   const bar=(label,n,m,cash=false)=>pair(label,(cash?money(n):n)+' / '+(cash?money(m):m))+'<progress max="'+m+'" value="'+Math.min(n,m)+'"></progress>';
   return '<article><div class="mk-bar"><h3>下一站 · '+g.to+'</h3><b>'+(g.ready?'可以開業':'開店條件')+'</b></div>'+
     (unlock63(g.index)?'<p class="good521">'+unlock63(g.index)+'</p>':'')+
     bar('總部資金 · 包營運金',s.hq,g.fee+g.reserve,true)+bar(g.from+'親營收款',g.earned,g.sales,true)+
     (t.i?pair('分店定位',formats60[t.mode60][1]):pair('營業檔口　'+g.count+' / '+g.stalls,'廚師　'+g.staff+' / '+g.chefs))+
     (s.shops.some(a=>a.closed)?'<p class="bad521">先處理已結業分店，再繼續擴張。</p>':t.i&&!t.certified?'<p>仲要通過'+g.from+'地區考核。</p>':'')+
     (s.hq<g.fee+g.reserve?'<p>撳「資金調動」上繳盈餘，仲差 '+money(g.fee+g.reserve-s.hq)+'。</p>':'')+
     '<div class="mk-pair">'+proceed('offer','揀舖位')+action('road','全港路線','quiet')+'</div></article>'+qualify(t);
 }
 function locations(s){
   const g=s.gate;if(g.complete)return '';
   return '<div class="intro521"><b>'+g.to+' · '+mkDistrict.name(g.index)+'</b><br>'+mkDistrict.tip(g.index)+'</div>'+
    '<p>每個舖位都包 '+money(g.reserve)+' 營運金，開業後得 90 秒親營免租。轉去其他舖，代管照交租。'+(!g.ready?'開店條件未齊，可以先比較。':'')+'</p>'+
    MK521.leases.map((t,k)=>{
      const total=g.fee+t.extra+g.reserve;
      return '<article><div class="mk-bar"><h3>'+t.name+'</h3><b>'+money(total)+'</b></div>'+
      pair('固定租金／分',money(t.rent))+pair('堂食配套',(k?4:3)+' 張枱 · 擴建 Lv.'+k)+pair('同區客流倍率','×'+t.flow)+pair('最多擴建','Lv.'+t.max)+
      proceed('review:'+g.index+':'+k,s.hq<total?'總部差 '+money(total-s.hq):'選擇'+t.name,!g.ready||s.hq<total)+'</article>';
    }).join('')+action('home','返回分店','quiet');
 }
 function quote(s,sel){
   const g=s.gate,lease=MK521.leases[sel.type];
   if(g.index!==sel.index)return action('home','返回分店');
   const due=g.fee+lease.extra+g.reserve;
   return '<article><h3>'+g.to+' · '+lease.name+'</h3><p>揀一種玩法，舊店照常營業。</p>'+routes63(g.index).map(k=>action('format:'+k,(sel.mode===k?'✓ ':'')+formats60[k][1]+' · '+({house:'堂食翻枱',ship:'打包派送',fine:'套餐評價'})[k],sel.mode===k?'':'quiet')).join('')+
   '<p>'+formats60[sel.mode][4]+'</p>'+
   pair('租舖裝修 · 不退回',money(due-g.reserve))+pair('撥入新店營運金',money(g.reserve))+pair('總部餘額',money(s.hq-due))+
   '<p>固定租 '+money(lease.rent)+' / 分，營運金不足支付開支會結業。總部可額外支援一次 $1,500。</p>'+
   proceed('open','開'+formats60[sel.mode][0]+'　−'+money(due),!g.ready||s.hq<due)+action('offer','再揀舖位','quiet')+'</article>';
 }
 function bank(s,t){
   const n=Math.max(0,Math.floor(s.cash-t.hold));
   return '<article><h3>本店上繳總部</h3><p>總部支付開分店同買舖費用。上繳後唔可以自由提取。升級、出糧同交租用本店營運金。</p>'+health(t)+pair('保留周轉',money(t.hold))+
    (t.loan?'': '<div class="mk-pair">'+[1000,5000,10000,0].map(a=>proceed('deposit:'+t.i+':'+a,a?money(a):'全部 '+money(n),!n||a>n)).join('')+'</div>')+
    '</article><article><h3>應急支援</h3>'+
    (t.i?'<p>由總部撥 $1,500 入本店，每間分店限一次。</p>'+proceed('bridge:'+t.i,t.supported?'已經用過':s.hq<1500?'總部餘額不足':'確認撥款 $1,500',t.supported||s.hq<1500):'<p>旺角少過 $150 可以補到 $500，同時停用自動採購，4 分鐘後可以再申請。</p>'+proceed('relief:0',t.cool?'再等 '+Math.ceil(t.cool)+' 秒':'申請新手支援',t.cool||s.cash>=150))+'</article>';
 }
 function recovery(s,t){
   if(!t?.closed)return action('home','返回分店');
   const cost=t.rescue?3500+Math.ceil(t.due):0;
   return '<article><h3>'+t.name+' · 原址重整</h3><p>保留裝修、設備、廚師同餐品。未完成訂單取消，地區考核重新開始。</p>'+
    pair('重整租金／分',t.freehold?'免租':'$110')+pair('重整後客流','×0.78')+pair('親營免租','90 秒')+
    (cost?'<p>首次貸款已用。總部支付 '+money(cost)+' 結清欠款同重開，當中 $2,500 入舖，舊貸款繼續供。</p>':'<p>首次重開可以免息借 $1,800 加欠款 '+money(Math.ceil(t.due))+'。每單扣食材、抽成後還 20%，代管就按正淨額還 20%。</p>')+
    proceed('revive:'+t.i,cost>s.hq?'總部仲差 '+money(cost-s.hq):cost?'確認重開':'借款翻身 · 重開',cost>s.hq)+action('home','留喺原店','quiet')+'</article>';
 }
 function pricing(t){
  const p=t.policy;
  const choice=(op,titles,key)=>'<div class="pick521">'+titles.map((name,k)=>action(op+':'+t.i+':'+k,name,p[key]===k?'':'quiet',p[key]===k)).join('')+'</div>';
  return district(t)+'<article><h3>全店定價</h3><p>抵食減 12% 吸客，精品加 18% 但少人入嚟，嚴選食材可以留多啲客。</p>'+
   choice('price',MK521.styles,'tariff')+'<h3>食材等級</h3><p>平價食材慳成本，嚴選食材吸引更多客。改動即時生效，已入座訂單照原價。</p>'+
   choice('grade',MK521.grades,'grade')+pair('售價倍率','×'+p.price)+pair('舖位、餐價及食材客流','×'+p.flow.toFixed(2))+pair(t.i===0&&t.mode60==='house'?'每 $100 餐費估算食材':'每 $100 收款食材成本','$'+(100*t.foodRate).toFixed(2))+
   '<p>客少試吓減價，等位太長可以提高售價。撳左上角淨額睇實際收支。</p></article>';
 }
 return {wallet,card,target,locations,quote,bank,recovery,pricing,qualify};
}
function createChainPage(C){
const dlg=document.createElement('dialog');
dlg.id='mk-chain';dlg.lang='zh-Hant-HK';dlg.setAttribute('aria-labelledby','mk-title');
dlg.innerHTML='<header><div><small>喵記茶餐廳　/　集團經營</small><h2 id="mk-title">我的分店</h2></div><button type="button" data-mk="close" aria-label="關閉">×</button></header><main></main><footer><button data-mk="home">分店</button><button data-mk="cats">調職</button><button data-mk="privacy">存檔與私隱</button></footer>';
document.body.append(dlg);
const list=dlg.querySelector('main'),money=x=>'$'+Math.floor(x).toLocaleString('en-US');
const action=(op,str,css='',disabled=false)=>'<button type="button" class="'+css+'" data-mk="'+op+'" '+(disabled?'disabled':'')+'>'+str+'</button>';
let tab='home',timer,selected,info='';

function art(i){
const trim=i?'#ac4939':'#13705c',sky=i?'#f4ccb3':'#bde2d5';
return `<svg aria-hidden="true" viewBox="0 0 92 82" width="80" height="72">
<rect x="0" y="1" width="92" height="81" rx="16" fill="${sky}"/>
<circle cx="70" cy="17" r="10" fill="#ffedaa"/>
<path d="${i?'M0 56V31H10V17H19V33H27V9L36 22V31H52V26H63V47H80V30H92V62Z':'M0 59V26H8V13H25V30H33V21H48V36H68V24H84V39H92V62Z'}" fill="${trim}" opacity=".2"/>
<rect x="12" y="27" width="68" height="43" rx="2" fill="#fff6d8" stroke="#543c30" stroke-width="2"/>
<rect x="20" y="44" width="28" height="21" fill="${trim}"/><path d="M34 44V65M20 58H49" stroke="#fff6d8" stroke-width="2"/>
<path d="M54 70V45H72V70" fill="#a06b43"/><path d="M56 48H70V59H56Z" fill="#ffdc8b"/>
<rect x="22" y="14" width="48" height="16" rx="5" fill="${trim}" stroke="#fff2cf" stroke-width="2"/>
<text x="46" y="26" text-anchor="middle" style="font:bold 11px sans-serif" fill="#fff9eb">喵 記</text>
<path d="M13 30H79L85 42H7Z" fill="${trim}"/><path d="M22 30L18 42 M38 30L37 42 M54 30L55 42 M70 30L74 42" stroke="#fff4ca" stroke-width="8"/>
<path d="M8 70H84" stroke="#543c30" stroke-width="3" stroke-linecap="round"/></svg>`
}

const amount=n=>'$'+Math.round(n).toLocaleString('en-US');
const pct=n=>+(n*100).toFixed(2)+'%';
const signed=n=>(n<0?'−':'')+amount(Math.abs(n));
const u521=mkBooks521(C,action,money,signed);
function books(s,store){
const f=store.profile,group=s.shops.reduce((n,x)=>n+(x.active?0:x.profile.net),0);
const row=(label,c)=>'<div class="mk-stat"><span>'+label+'</span><b>'+c+'</b></div>';
const left=Math.floor(s.rest/60);
return mkNetPanel(C.netBook,store,row)+(mkTutor.active()?'':action('route60','睇近 3 分鐘表現 · 調整營業策略','quiet'))+(s.shops.length>1?'<article>'+row('其他分店代管預計淨額',signed(group)+'/分')+'</article>':'')+'<article><h3>轉店後 · 本店代管</h3>'+row('每分鐘收款',amount(f.gross))+row(store.i===0&&store.mode60==='house'?'食材、保養及租金':'食材、運費及租金',signed(-f.food-f.rent))+row('人手開支',signed(-f.pay))+row('每分鐘淨額',signed(f.net))+
'<p>'+(store.i&&Math.abs(f.net)<50?'接近打和，租金同人工要留足。':'')+(f.reason||(f.samples?'已參考最近 '+f.samples+' 個同配置營業分鐘。':'按當值人手同客流估算。齊人後累積 3 個無手動加速或臨時加成嘅營業分鐘，會參考實際表現。')+'代管要交正常租金。')+'</p></article>'+
'<article><h3>離線生意</h3>'+row('尚餘額度',Math.floor(left/60)+' 小時 '+left%60+' 分')+
row('按現時額度最多約',money(s.shops.reduce((a,b)=>a+Math.max(0,b.profile.net)*(b.offBonus?1.4:1),0)*s.rest*MKRules.away/60))+
row('今次離線入帳',money(s.lastAway))+
'<p>離線滿一分鐘按代管淨額 2% 計算，上限四小時。每玩一分鐘補十二分鐘額度。</p></article>';
}
let fitFrom=0;
de('upList').addEventListener('click',e=>{
if(vt!=='manage'||!e.target.closest('#mk-fit-entry'))return;
fitFrom=mkPart;show('fit');
});
dlg.addEventListener('close',()=>{
const part=fitFrom;fitFrom=0;
if(!part||tab!=='fit'||dlg.open)return;
ui(null,'manage');mkPart=part;As(false);
de('mk-fit-entry')?.focus({preventScroll:true});
});
function investments(store){
const reserve=C.fund().reserve,preview=mkTutor.active();
const notice=preview?'<aside class="mk-explain"><b>今次只睇，唔扣錢</b>只提升呢間舖。撳右上角 × 返教學，之後喺「經營」搵返。</aside>':'';
const free=Math.max(0,q-reserve),rates=C.rates();
const intro='<p>'+store.name+' · 已投入 '+money(store.invested)+'<br>預留 '+money(reserve)+' 周轉，仲有 <b>'+money(free)+'</b> 可用</p>';
return notice+intro+MKRules.upgrades.map((u,id)=>{
const n=store.fit[id],cost=u.prices[n],missing=cost?Math.ceil(cost+reserve-q):0;
const value=step=>id===0?pct(rates.food-.015*step):id===1?(Pr()+3.1*.06*step).toFixed(2):'+'+pct((n+step)*.02);
const line=id===1&&isDispatch62()?'打包 2 份 '+dispatch62().pack.toFixed(1)+(cost?' → '+(dispatch62().pack*Pr()/(Pr()+3.1*.06)).toFixed(1):'')+' 秒':
 ['食材成本率','樓面步速','基本餐價加成'][id]+' '+value(0)+(cost?' → '+value(1):'')+(id===1?' 格／秒':'');
const price=!cost?'<b>已升滿</b>':preview?'<small>下級 '+money(cost)+'</small>':action('upgrade:'+id+':'+n,'升級 '+money(cost),'',missing>0)+(missing>0?'<small>仲差 '+money(missing)+'</small>':'');
return '<article class="mk-fit-card"><div class="mk-bar"><h3>'+u.name+'</h3><b>Lv.'+n+' / 4</b></div><p>'+line+'</p><div class="mk-fit-price">'+price+'</div></article>'
}).join('')+(preview?action('close','返回教學','quiet'):(C.fund().total?action('expand','擴建儲款','quiet'):'')+action('sites','集團舖位 · 買入後免租','quiet'));
}
function render(reset=false){
const s=C.summary(),g=s.gate,store=s.shops[s.current];
dlg.querySelector('h2').textContent=({home:'我的分店',pricing:'定價及食材',bank:'資金調動',review:'確認開業',recover:'翻身重開',ledger:'收支明細',fit:'店舖投資',sites:'集團舖位',buy:'確認買入舖位',road:'開舖計劃',front:'門口接待',pace:'檔口速度',orders:'即時餐單',expand:'擴建儲款',branch:'開舖儲款',cats:'集團調職',privacy:'存檔與私隱',offer:g.to||'開業',recall:'調回後備',restore:'還原備份'})[tab];
for(const btn of dlg.querySelectorAll('footer button'))btn.setAttribute('aria-current',String(btn.dataset.mk===tab));
const warning=s.unwritable?'<p class="danger">儲存失敗，請先匯出備份。</p>':'';
let h=warning+u521.wallet(s);
if(tab==='home'){
h+=s.shops.filter(t=>t.closed).map(u521.card).join('');
if(!g.complete&&g.ready)h+=action('offer','揀舖位　·　開'+g.to);
h+=u521.card(store);
if(store.i&&store.i!==s.shops.length-1)h+=u521.qualify(store);
h+=s.shops.filter(t=>!t.closed&&!t.active).map(u521.card).join('');
h+=u521.target(s);
h+='<div class="mk-pair">'+action('orders','即時餐單','quiet')+action('hire','安排廚師','quiet')+action('manual','經營秘笈','quiet')+action('lobby','主選單','quiet')+'</div>';
}else if(tab==='bank'){h+=u521.bank(s,store)
}else if(tab==='pricing'){h+=u521.pricing(store);const rows=re.filter(s=>s.unlocked);h+='<article><h3>今日餐牌</h3><p>落架後唔接新單，舊單照送。廚師仍然出糧，可調返後備。最少要留一檔。</p>'+rows.map(a=>{const on=C.onSale(a);return '<div class="mk-bar line521"><b>'+mkIcon(a)+' '+a.name+'</b>'+action('listing:'+s.current+':'+a.idx,on?'暫停供應':'重新供應',on?'quiet':'',mkTutor.active()||on&&rows.filter(C.onSale).length===1)+'</div>'}).join('')+'</article>'
}else if(tab==='review'){h+=u521.quote(s,selected)
}else if(tab==='recover'){h+=u521.recovery(s,s.shops[selected])
}else if(tab==='ledger'){
h+=books(s,store);
}else if(tab==='fit'){
h+=investments(store);
}else if(tab==='sites'){
const assets=s.shops.filter(t=>t.freehold);
h+='<article><h3>自置舖位 '+assets.length+' / '+s.shops.length+'</h3><p>已投入 '+money(assets.reduce((a,t)=>a+t.price,0))+'。買入後親營同代管都免租，仍要支付食材同人工。</p></article>';
for(const shop of s.shops){
h+='<article><div class="mk-bar"><h3>'+shop.name+'</h3><b>'+(shop.freehold?'已自置':shop.i?'固定租 '+money(shop.policy.fixed)+'/分':'租金 '+pct(shop.rentRate))+'</b></div>'+
(shop.freehold?'':'<p>買入 '+money(shop.price)+' · 按代管估算每分鐘慳 '+amount(shop.profile.net>0?shop.profile.rent:0)+'</p>'+action('viewsite:'+shop.i,'查看買入條件','quiet'))+'</article>';
}
}else if(tab==='buy'){
const t=s.shops[selected],safety=0,short=Math.ceil(t.price-s.hq);
h+='<article><h3>'+t.name+'</h3><p>一次付清 '+money(t.price)+'，之後免租。此版本未有轉售功能。</p>'+
'<p>由總部付款。'+(short>0?'仲差 '+money(short):'買入後現金 '+money(s.hq-t.price))+'</p>'+
action('own:'+t.i,'確認買入　'+money(t.price),'',short>0||t.freehold||t.closed)+action('sites','暫時繼續租','quiet')+'</article>';
}else if(tab==='road'){
h+=u521.target(s);
h+='<article><h3>香港十店</h3><p>每次用最新一間店嘅營運成績解鎖下一間，已開嘅店會保留。</p>'+MKRules.sites.map((t,i)=>{
const plan=MKRules.curve[i];
return '<div class="mk-stat"><span>'+(i+1)+'　'+t.name+'</span><b>'+(s.shops[i]?(s.shops[i].closed?'已結業':'已開業'):money(plan[0]+plan[1])+' 起')+'</b></div>'+
'<p>'+mkDistrict.name(i)+(s.shops[i]?' · '+formats60[s.shops[i].mode60][1]:i===1?' · 可選純外賣廚房':i===2?' · 可選高級冰室':'')+'</p><p>'+(s.shops[i]?.mode60==='ship'?'留意打包同派送。':mkDistrict.tip(i))+'</p>'+(plan&&!s.shops[i]?'<p>'+MKRules.sites[i-1].area+' · '+(i===1?'3 檔 · 2 位廚師':'路線考核')+' · 親營 '+money(plan[3])+'</p>':'');
}).join('')+'</article>';
}else if(tab==='front'){h=mkHostPanel(C,action,store);
}else if(tab==='pace'){
h=mkTutor.note()+mkFlow.board(action);
}else if(tab==='orders'){
const tables=C.orders();
const left=C.secondsLeft;
h=(mkHome67()?mkDay67.strip(dayView67(),Math.floor(dt)):'')+'<div class="mk-bar"><h3>'+(mkHome67()&&dayView67().rest?'轉場':mkDemand.names[C.period])+' · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+'</h3><b>'+tables.length+' 組用餐 · '+C.door.length+' 組候位</b></div>';
if(!mkTutor.active())h+=action('front','門口接待 · 睇客流','quiet');
h+=mkTutor.note()+mkFlow.panel(action);
h+='<p>'+({breakfast:'早餐多單人客，吧位同木枱方便入座。',lunch:'午市趕時間，願意搭枱嘅客人可以分開落單。',tea:'下午茶多人叫小食，留意包點同甜品檔。',dinner:'晚市多家庭客，木枱並排可拼枱，卡位唔搭枱。'})[C.period]+'</p>';
if(C.door.length)h+='<p>候位　'+C.door.map(x=>x.n+'人等咗 '+mkWaited(x)+' 秒').join(' · ')+'</p>';
h+='<p>同一組叫兩款或以上，套餐 +8%。搭枱分開計。</p>';
const stages={waiting:'排隊',cooking:'製作中',ready:'待取',moving:'送緊',delivered:'已上枱'};
for(const t of tables){
h+='<article><div class="mk-bar"><h3>'+t.label+'　'+t.party+' 位</h3><b>'+(t.total===t.served?'用餐中':'已上 '+t.served+' / '+t.total)+' </b></div>';
for(const l of t.items){
h+='<div class="mk-line mk-ticketline"><b>'+mkIcon(re[l.idx])+' '+l.name+' × '+l.num+'</b><p>'+Object.keys(stages).filter(k=>l[k]).map(k=>stages[k]+' '+l[k]).join('　')+'</p></div>';
}
h+='</article>';
}
if(!tables.length)h+='<article>暫時未有落單嘅客人</article>';
}else if(tab==='expand'||tab==='branch'){
const f=C.fund(tab),expand=tab==='expand';
h+='<article><h3>'+(expand?store.name+'　Lv.'+f.level+' → '+(f.level+1):g.to)+'</h3>';
h+='<p>'+(expand?mkRoomNotice()+'<br>基本收入約 +'+f.gain+'%'+([1,4].includes(f.level)?' · 多一位家人幫手':''):'儲起嘅現金唔會用嚟自動升級，達標後可以補尾數開業。')+'</p>';
h+='<div class="mk-bar"><span>已儲起</span><b>'+money(f.paid)+' / '+money(f.total)+'</b></div><progress max="'+f.total+'" value="'+f.paid+'"></progress>';
h+='<p>要補 '+money(f.due)+'。預留 '+money(f.reserve)+' 周轉。未用嘅儲款可以隨時全數取回。</p>';
h+=action('add:'+tab+':'+f.level,f.deposit?'儲起 '+money(f.deposit):f.due?'周轉金不足':'已儲夠','',!f.deposit);
h+=action('take:'+tab+':'+f.level,'取回 '+money(f.paid),'quiet',!f.paid);
h+=(expand?action('pay:expand:'+f.level,'確認擴建　補付 '+money(f.due),'',!f.ready):action('offer',g.ready?'準備開業':'達標後可開業','',!g.ready))+'</article>';
h+=action('home','返回分店','quiet');
}else if(tab==='offer'){h+=u521.locations(s);
}else if(tab==='cats'){
h+='<p>將廚師調回後備，再去目標分店安排上班。保留經驗同職級，後備期間免人工。</p>'+action('hire',store.name+' · 招聘及安排上班');
for(const p of s.team){
const cat=team3.cats[p.id],name=cat.name;
h+='<article class="mk-member"><div><h3>'+name+'　Lv.'+team3.level(p)+'</h3><p>'+(p.post?MKRules.sites[p.site].area+' · '+station3(p.post).icon+' '+cat.specialty+'專長':'後備 · '+cat.specialty+'專長')+'</p></div>'+(p.post?action('choose:'+p.id+':'+p.site,'調回','quiet'):'')+'</article>';
}
if(!s.team.length)h+='<article><h3>第一位夥伴</h3><p>請廚師返嚟，離開餐廳後都有人出餐。</p></article>';
}else if(tab==='recall'){
h+='<article><h3>'+team3.cats[selected.id].name+' 轉做後備？</h3><p>'+s.shops[selected.site].name+' 會少一位當值廚師。未補人之前，嗰個檔口唔會有代管收入。</p>'+action('transfer','確認調回')+action('cats','取消','quiet')+'</article>';
}else if(tab==='privacy'){
h=warning+'<article><h3>本機存檔</h3><p>每 15 秒自動儲存。離線滿 1 分鐘後，按代管淨收入 2% 計算，額度最多 4 小時。每玩 1 分鐘補 12 分鐘額度。移除遊戲或清除瀏覽器資料前，請先匯出存檔。</p>'+action('export','匯出備份')+'<textarea aria-label="集團存檔碼" spellcheck="false" autocorrect="off" maxlength="3000000" placeholder="貼上 MKCHAIN6. 或舊版 MKCHAIN4. 存檔碼"></textarea>'+action('restore','用存檔碼還原','quiet')+'<p role="status"></p></article><article><h3>私隱說明</h3><p>呢個試玩版唔需要帳戶。進度存在本機，遊戲唔會向開發者傳送個人資料，亦冇廣告追蹤。匯出後由你決定將備份交俾邊個。清除網站資料或刪除 App 可移除本機進度，另外儲存嘅備份要分開刪除。</p></article>';
if(guideArchive())h+=action('exportGuide','匯出舊教學店備份','quiet');
}else if(tab==='restore'){
h='<article><h3>取代目前進度？</h3><p>還原會覆蓋現有現金、人手同所有分店。舊招聘版只可轉移當時經營中嘅一間舖到旺角，已封存嘅舊分店無法重建。</p>'+action('confirm','確認取代')+action('privacy','取消','quiet')+'</article>';
}
if(['ledger','road','fit','orders','sites','pricing','bank'].includes(tab))h+=action('home','返回分店','quiet');
if(info)h='<p role="status" class="danger">'+info+'</p>'+h;
const top=list.scrollTop;
if(list.dataset.content!==h){list.innerHTML=h;list.dataset.content=h}
list.scrollTop=reset?0:top;
}
function guideArchive(){}
function change(t,msg=''){if(t!=='fit')fitFrom=0;tab=t;info=msg;render(true)}
function show(first='home'){if(first==='orders'&&mkWorld.here522().mode60==='ship')return business60.show();
if(Zi)tc(false);
de('upgradePanel').classList.remove('show');de('card').classList.remove('show');
if(first==='orders'||first==='pace'){mkFlow.paint(true);mkTutor.opened(first)}
change(first);if(!dlg.open)dlg.showModal();
clearInterval(timer);timer=setInterval(()=>{if(dlg.open&&!C.sleeping&&['home','expand','branch','front','pace','orders','offer','ledger','road','fit','buy','sites','bank','review','recover'].includes(tab)&&!dlg.querySelector(':active'))render()},2000)
}
dlg.addEventListener('close',()=>{clearInterval(timer);mkTutor.closed()});
dlg.onclick=e=>{
const b=e.target.closest('button[data-mk]');if(!b||b.disabled)return;
const [op,x,y]=b.dataset.mk.split(':');
if(op==='format'){if(tab==='review'&&routes63(selected.index).includes(x)){selected.mode=x;change('review')}return}
if((op==='orders'||op==='pace')&&C.here522().mode60==='ship'){dlg.close();business60.show();return}
if(op==='route60'){dlg.close();business60.show();return}
if(op==='review'){selected={index:+x,type:+y,mode:"house"};change('review');return}
if(op==='recover'){selected=+x;change('recover');return}
if(['listing','price','grade','deposit','bridge','revive','relief'].includes(op)){
 if(op==='revive'&&(tab!=='recover'||selected!==+x))return;
 const ok=C.change521(op,+x,+y);
 if(!ok){change('home','狀態有變，請核對本店同總部資金。');return}
 if(op==='revive'){dlg.close();X('重新開業 · 親營免租 90 秒');return}
 info='';render();return
}
if(op==='manual'){mkOpenHelp();return}
if(op==='lobby'){if(!C.save()){change('privacy','未能儲存，請先匯出進度。');return}mkReturnHome();return}
if(op==='close'){dlg.close();mkTutor.closed();return}
if(['add','take','pay'].includes(op)){
const ok=C.budget(x,op,+y);
if(ok&&op==='pay'){dlg.close();X('擴建完成　Lv.'+(+y+1));return}
change(x,ok?'':'未能完成，請核對現金同儲款。');return
}
if(op==='viewsite'){selected=+x;change('buy');return}
if(op==='own'&&tab==='buy'&&selected===+x){
const ok=C.buySite(+x);change('sites',ok?'':'買入未完成，請查看現金同舖位狀態。');return
}
if(op==='upgrade'){
if(mkTutor.active()||tab!=='fit'||!b.isConnected)return;
const ok=C.improvement(+x,+y);
info=ok?'':'未能完成，請核對等級同周轉金。';render();if(ok)C.native('haptic','success');return
}
if((op==='stall'||op==='bay')&&re[+x]?.unlocked){dlg.close();ui(re[+x]);return}
if(op==='frontLayout'){dlg.close();mkEditor.open();return}
if(op==='frontPromo'||op==='floor'){
dlg.close();ui(null,'manage');
de('mk-parts').querySelector('[data-part="'+(op==='frontPromo'?4:1)+'"]').click();
de('upList').scrollTop=0;return
}

if(op==='hire'){dlg.close();desk3.show();return}
if(op==='offer')selected=C.summary().gate.index;
if(op==='visit'||op==='open'){
const ok=op==='open'?tab==='review'&&C.openNext(selected.index,selected.type,selected.mode):C.visit(+x);
if(ok){dlg.close();C.native('haptic','success')}
else change('home','未能完成，請再確認現金同進度。');return
}
if(op==='choose'){selected={id:+x,site:+y};change('recall');return}
if(op==='transfer'){const ok=C.transfer(selected.id,selected.site);change('cats',ok?'已調回後備':'未能調職，請再試');return}
if(op==='export'||op==='exportGuide'){
const old=op==='exportGuide'&&guideArchive();
if(op==='exportGuide'&&!old){change('privacy','未能讀取舊教學店。');return}
const box=list.querySelector('textarea');box.value=old?'MKCHAIN6.'+btoa(unescape(encodeURIComponent(MKRules.pack(old)))):C.exportCode();box.focus();box.select();
list.querySelector('[role=status]').textContent=old?'已選取舊教學店存檔碼。想查看舊店，可以喺「自由練習」備份後還原。':'已選取完整存檔碼，請複製保存。';
if(null)C.native('share',box.value);
return
}
if(op==='restore'){
selected=list.querySelector('textarea').value.trim();
if(!selected.startsWith('MKCHAIN6.')&&!selected.startsWith('MKCHAIN4.')){list.querySelector('[role=status]').textContent='請貼上完整嘅集團存檔碼。';return}
}
if(op==='confirm'){const result=C.receive(selected);selected=null;change(result.ok?'home':'privacy',result.ok?'存檔已還原':result.why);return}
change(op);
};
return {show,restore:code=>{show();change('privacy');const box=list.querySelector('textarea');box.value=(code||'').trim();if(box.value)list.querySelector('[data-mk=restore]').click()}}
}
const mkTrip=(()=>{
const spots=[
['花園街','唐樓茶檔','鳳姐','行完花園街，最掛住你杯奶茶。','鳳姐，照舊留杯熱嘅畀你！',0x176254,'#f8a978'],
['德輔道中','金銅冰室','陳生','趕住返寫字樓，飲啖茶就走喇。','我睇住出餐口，盡快送到！',0x244566,'#479ccb'],
['梳士巴利道','維港夜景','阿晴','等陣去海旁影相，邊度坐好？','靠窗嗰邊望到對岸㗎。',0x49366c,'#383570'],
['城門河','河畔小館','阿傑','踩完單車，啱啱好嚟抖吓。','泊好架車，入嚟飲杯茶啦！',0x326643,'#88cebb'],
['教育路','舊墟茶座','蘇婆婆','趁墟買完餸，聞到陣茶香呀。','啱啱沖起，坐低慢慢嘆啦。',0x964328,'#ffb968'],
['柴灣角','工廈冰室','強哥','收工喇，成班師傅嚟幫襯。','入嚟先，等我睇吓點拼枱。',0x584746,'#cb8d80'],
['海濱長廊','藍灣小店','嘉嘉','跑完海濱，想搵個位坐低。','入嚟抖抖，睇吓想飲咩。',0x155571,'#55b6d0'],
['軒尼詩道','霓虹茶座','美玲','架叮叮一停，我就見到你個招牌！','咁啱路過，梗係入嚟坐吓啦。',0x933c51,'#723676'],
['西貢碼頭','漁港茶室','海叔','啱啱泊好隻艇，想飲杯熱茶。','今日風大，入嚟暖吓身。',0x156b70,'#5dc5df'],
['廣東道','金帆餐室','阿珊','行完一日街，終於搵到喵記！','放低啲袋，慢慢揀餐啦。',0x764929,'#a4625f']
];
let windowMap,site,card,timeout;
const tone=i=>'#'+spots[i][5].toString(16);

function panorama(c,i){skyline(c,i);const box=(x,y,w,h,s)=>{c.fillStyle=s;c.fillRect(x,y,w,h)};
if(i===1){
box(0,229,1280,85,'#40556c');box(0,252,1280,3,'#263748');for(let x=0;x<1280;x+=115)box(x,290,68,4,'#fff0b1');
const g='#00735e';box(850,122,220,122,g);box(846,118,228,9,'#fff0b1');box(850,169,220,20,'#fff0b1');for(let x=858;x<1055;x+=29)for(const y of [132,194])box(x,y,24,31,'#91d8db');
c.fillStyle=g;c.font='bold 16px sans-serif';c.fillText('中 環    CENTRAL',900,185);for(let x of [894,1026])box(x,244,27,10,'#142334')}
if(i===2){const x=987;box(x-26,87,52,147,'#b15c48');for(const j of [61,99,148,209])box(x-31,j,62,6,'#fff0b1');box(x-31,69,62,34,'#eba978');for(let j=0;j<43;j++)box(x-j*.75,20+j,1+j*1.5,1.5,'#128175');c.fillStyle='#fff0b1';c.beginPath();c.arc(x,126,15,0,7);c.fill();box(x,114,3,14,'#263748');box(x-9,126,11,3,'#263748')}}
function skyline(c,i){
const t=mkLook(),color=[tone(i),'#28275d','#ab4c64','#1b5058'][t],night=i===2||i===7,coast=[2,3,6,8,9].includes(i),old=[0,4,5,7].includes(i);
const box=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
const circle=(x,y,r,k)=>{c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
const line=(x,y,a,b,w,k)=>{c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()};
const sky=c.createLinearGradient(0,0,0,290);
sky.addColorStop(0,[spots[i][6],'#1d1b58','#ed98bb','#124565'][t]);sky.addColorStop(1,[night?'#ea7480':'#ffeabd','#ed6696','#ffe4bf','#87c7e0'][t]);
box(0,0,1280,320,sky);circle(861,72,42,'#ffffff33');circle(861,72,32,'#fff4c0');
for(let x=-4;x<1300;x+=8)box(x,171+36*Math.cos(x*.014+i)+9*Math.sin(x*.043),8,250,color+'58');
const base=coast?222:320;
for(let x=0;x<1280;x+=36){
const h=(i===8||i===3?12:43)+((x*3+i*7)%83)*(i===8||i===3 ? .18 : 1);
box(x,base-h,34,h,color+'7a');
}
for(let x=0;x<1280&&i!==8;x+=old?75:58){
const y=(old?74:i===3?165:65)+(x*13+i*29+x*x)%111;
if(y>base)continue;
const w=old?72:53;
box(x,y,w,base-y,color);box(x,y,w-9,base-y,'#ffffff25');
if(old){box(x+6,y-10,21,10,color);box(x-3,y-2,w+7,6,['#f2cd96',x%3?'#44e7eb':'#ff5d9e','#ffb8a8','#f3f6fe'][t])}
for(let a=y+10;a<base-8;a+=old?24:14)
for(let b=x+6;b<x+w-9;b+=old?17:11)
box(b,a,old?12:7,old?14:7,(a+b)%7<3?'#ffe198':'#ffffff55');
if(i===7||i===0){
const t=(x/75)%2===0;
box(x+53,y+21,23,71,t?'#c23847':'#038979');
c.fillStyle='#fff0ad';c.font='bold 18px sans-serif';
[...(t?'冰室':'餅家')].forEach((s,j)=>c.fillText(s,x+56,y+42+j*20));
}
}
if(i===1||i===2){
box(750,40,62,base-40,color);box(758,22,46,26,color);box(767,14,27,13,color);
for(let j=0;j<7;j++)box(755+8*j,45,4,base-45,'#87cee7');
for(let y=69;y<base-46;y+=48){
box(490,y,62,48,color);
for(const d of [0,48])line(490,y+d,552,y+48-d,4,'#ffe4a2');
}
line(490,26,490,100,4,color);line(510,34,510,100,4,color);
}
if(coast){
box(0,222,1280,98,color);box(0,222,1280,98,'#76c6e566');
for(let x=0;x<100;x++)box(x*73%1265,226+x*17%89,28,3,x%5?'#ffffff5a':'#ffd683');
for(const x of i===3?[]:[435,835]){
box(x,264,90,10,'#562f24');
for(let u=0;u<12;u++)box(x+12+u*2,259-u*6,27-u*2,6,'#ffcc83');
for(let u=0;u<15;u++)box(x+40,259-u*6,37-u*2,6,'#ea7145');
}
}
if(t)for(let j=0;j<146;j++){
const x=(j*719)%1279,y=j*j*1387%(t===1?86:317);
if(t===2){c.fillStyle=j%2?'#fff2e8':'#ffb6c8';c.beginPath();c.ellipse(x,y,4,8,j,0,7);c.fill()}
else circle(x,y,j%4+1,t===1?'#ffeec9':'#ffffffc7');
}
if(i===3||i===8)for(let x=0;x<1280;x+=70){if(i===8&&x>360&&x<980)continue;
const h=130+x%57;
box(x,h,9,222-h,'#604634');circle(x,h,35,'#2f8461');circle(x-11,h-18,22,'#66aa64');
}
}

function decorate(g,rail,wall){
const i=mkWorld?.current||0,spot=spots[i],look=mkLook(),tint=[spot[5],0x423378,0xa74263,0x196555][look];
if(site!==10*look+i){
site=10*look+i;
if(!windowMap){
windowMap=bi(1280,320,c=>panorama(c,i));
const pane=new ht(new zn(27.8,6.35),new Yn({map:windowMap}));
pane.position.set(0,6.81,-9.39);pane.name='dyn';K.add(pane);
}else{
panorama(windowMap.image.getContext('2d'),i);windowMap.needsUpdate=true;
}
for(const [sign,title,ink] of [[c0,'喵記 · '+MKRules.sites[i].name,i?tone(i):'#9f3726'],[l0,spot[1],tone(i)]]){
const m=sign.material.map,c=m.image.getContext('2d');
c.fillStyle=[ink,'#312260','#ac3d64','#ac2939'][look];c.fillRect(0,0,640,160);c.strokeStyle=['#efc16b','#40edd9','#ffc69f','#ffd574'][look];c.lineWidth=7;c.strokeRect(10,10,620,140);
c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff0bc';c.font='bold 86px sans-serif';c.fillText(title,320,84,581);
m.needsUpdate=true;
}
}
const wood=i?0x523731:0x864127,gold=0xdca456,classic=[0,4,7].includes(i);
const box=(...args)=>I(g,...args,{cast:false});
for(let x=-12;x<=12;x+=3)box(.1,6.35,.08,x,6.81,-9.34,tint);
box(27.8,.18,.2,0,3.65,-9.22,tint);
for(const side of [-1,1]){
const x=side*rail;
box(.1,1.25,.1,x,1.39,rail,wood);
box(.52,.12,.52,x,1.96,rail,gold);
if(classic){
J(g,.32,x,1.63,rail,0xe05335,{sy:1.16,cast:false});
W(g,.18,.1,x,1.25,rail,gold,{cast:false});
W(g,.036,.23,x,1.08,rail,0xe05335,{cast:false});
}else{
box(.39,.58,.39,x,1.63,rail,0xffebb0);
for(const dx of [-.2,.2])box(.05,.66,.43,x+dx,1.63,rail,tint);
Vl(g,x+side*.72,rail-.19,.9,tint);
}
}
return [[tint,0x973e36,0x365f72,0x784526][wall]||tint,wood,gold,0xffefd1];
}
function skip(){clearTimeout(timeout);card?.remove();card=null}
function arrive(from){
skip();
if(window.mkSlot==='cases'||from==null&&mkWorld.lesson&&!mkWorld.lesson.skip&&!mkWorld.lesson.done)return;
const i=mkWorld.current,[street,style,speaker,says,reply]=spots[i],transfer=from!=null;
const ship=mkWorld.here522()?.mode60==='ship';
const el=card=document.createElement('aside');
el.id='mk-arrival';el.setAttribute('role','status');el.style.setProperty('--district',tone(i));
el.innerHTML='<div><b>'+MKRules.sites[i].name+' · '+street+'</b><button type="button">跳過</button>'+
'<p><strong>'+(ship?'騎手':speaker)+'</strong>'+(ship?'我嚟攞外賣喇！':says)+'</p><p><strong>阿喵</strong>'+(ship?'撳「派送」睇訂單，送到先收錢。':i?mkDistrict.tip(i):reply)+'</p></div>';
if(transfer&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const panel=document.createElement('section');
panel.innerHTML='<h2>'+MKRules.sites[from].area+'　→　'+MKRules.sites[i].area+'</h2><span>'+(i?mkDistrict.name(i):style)+'　·　'+mkDemand.names[mkWorld.period]+'</span>';
const art=windowMap.image.cloneNode(false);
art.getContext('2d').drawImage(windowMap.image,0,0);
panel.prepend(art);el.prepend(panel);panel.onclick=skip;
panel.onanimationend=e=>{if(e.target===panel)panel.remove()};
}
el.querySelector('button').onclick=skip;
document.body.append(el);timeout=setTimeout(skip,transfer?7200:6200);
}
document.addEventListener('pointerdown',e=>{if(card&&!card.contains(e.target))skip()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')skip()});
return {decorate,arrive};
})();

const mkNumberFormat=new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
const mkDollars=n=>'$'+mkNumberFormat.format(n);
function mkPricePreview(s,plan,hidden=false){
const next={...s};
if(hidden)next.hidden++;
else if(plan.kind==='cycle')next.cycle=plan.to;
else next.step=plan.to;
const entry=lc[s.id][next.hidden>0?6+next.hidden:next.step];
next.price=prestigePrice61(next,entry[1]);
const name=entry[0]+(next.cycle>1?' Lv.'+next.cycle:'');
const rate=mkWorld.policy521().price,start=Fa(s)*rate,end=Fa(next)*rate,speed=s.chefHired?boost3(s).speed:1;
const sec=a=>crew70?.enabled()?crew70.estimate(a):mkLookTime(a)*mkCookSeconds(a,speed,s.chefHired&&!(v.chefDebt>Math.max(20,Ur()*30)));
return {name,start,end,delta:+(end-start).toFixed(2),now:sec(s),later:sec(next),menu:next.price}
}
function mkReadyStalls(){
if(!mkWorld)return [];
return re.filter(s=>{
if(!s.unlocked)return mkAmount(s.openCost)&&q>=s.openCost;
const plan=zr(s);
if(mkAmount(plan.cost)&&q>=plan.cost&&(!plan.task||plan.task.done))return true;
const extra=Kf(s);
return !!(extra?.task.done&&mkAmount(extra.cost)&&q>=extra.cost)
})
}
function mkStationRows(){
const budget71=mkWorld.terms521();
const careRate=s=>mkHome67()&&crew70?crew70.shift.rate(s):0;
const net72=(s,fee,menu)=>mkDollars(fee*(1-mkCost71.cost(budget71,menu))-menu*careRate(s));
const line='<div class="mk-explain-ops">每份估價已計定價同即時加成，未計套餐、枱位加成同小費。<br>製作時間唔包排隊同送餐。'+(crew70?.enabled()?'旺角按預計當值廚師計，設備喺「頂更 → 設備」。':'')+'</div>';
const row=(s,hidden=false)=>{
const plan=s.unlocked?(hidden?Kf(s):zr(s)):null;
if(hidden&&!plan)return '';
const p=plan&&mkPricePreview(s,plan,hidden),cost=plan?plan.cost:s.openCost;
const chef=team3.at(s.id),next=team3.next(chef);
const wait=plan?.task&&!plan.task.done;
const valid=mkAmount(cost)&&q>=cost&&!wait;
const tag=crew70?.enabled()?(chef?'優先 '+team3.cats[chef.id].name:'共用廚房'):chef?team3.cats[chef.id].name+' Lv.'+team3.level(chef):'請廚師';
const caption=hidden?'隱藏款':s.unlocked?'進化':'開檔';
const details=p?'<div class="mk-next"><strong>'+caption+' → '+p.name+'</strong><span>每份 '+mkDollars(p.start)+' → '+mkDollars(p.end)+' <b>+'+mkDollars(p.delta)+'</b></span>'+(mkHome67()?'<span>扣食材'+(careRate(s)?'同保養':'')+'後約 '+net72(s,p.start,s.price)+' → '+net72(s,p.end,p.menu)+'</span>':'')+'<span>製作 '+p.now.toFixed(2)+' → '+p.later.toFixed(2)+' 秒</span></div>':
'<div class="mk-next"><span>餐牌價 '+mkDollars(s.price)+'／份</span><span>開檔後'+(crew70?.local()?'全店廚師都可以做':'由老闆頂檔')+'</span></div>';
const need=!mkAmount(cost)?'已達上限':wait?(hidden?plan.task.text:'累計賣出 '+plan.task.sold+'／'+plan.task.soldNeed+' 份'):q<cost?'仲差 '+mkDollars(Math.ceil(cost-q)):'';
return '<article class="mk-prod'+(s===_r?' mc-target':'')+'" '+(hidden?'data-secret':'data-uprow')+'="'+s.idx+'" data-open="'+(s.unlocked?1:0)+'">'+
'<div class="mk-food-title">'+mkIcon(s)+'<div><b>'+s.name+'</b><small>'+mkFoodType(s)+' · '+(s.unlocked?(mkWorld.onSale(s)?'原價 ':'已落架 · 原價 ')+mkDollars(s.price)+'／份'+(mkHome67()?' · 食材 '+(100*mkCost71.cost(budget71,s.price)).toFixed(1)+'%'+(careRate(s)?' · 保養 '+mkDollars(s.price*careRate(s)):''):''):'未開檔')+'</small></div>'+
(s.unlocked&&!hidden?'<button class="mk-assignment" data-paction="chefGo:'+s.idx+'">'+(next?.ready?'可晉升 · ':'')+tag+' ›</button>':'')+'</div>'+
'<div class="mk-offer">'+details+'<button class="upBtn" data-paction="'+(hidden?'hidden:':'evo:')+s.idx+'" '+(valid?'':'disabled')+'>'+caption+'<small>'+(mkAmount(cost)?mkDollars(cost):'已滿級')+'</small></button></div>'+
(need?'<div class="mk-need">'+need+'</div>':'')+'</article>';
};
return line+[...re].sort((a,b)=>a.order-b.order).map(s=>row(s)+row(s,true)).join('');
}
function isDispatch62(){return mkWorld?.here522?.()?.mode60==='ship'}
function mkPay62(level){return mkDollars((42+4*level)*(v.group.stage>=2?.95:1))}
function mkPackingStaff62(){
 const n=$e.length,full=wr()>=Bl(),max=Ft>=19,now=dispatch62(),next=dispatch62(n+1);
 const vacant=re.filter(t=>mkWorld.onSale(t)&&!t.chefHired).length;
 const team='<div class="upSection">打包組 · 家人 '+nh()+' 位 · 受薪 '+wr()+'／'+Bl()+(Hl()?' · 後備 '+Hl()+' 位免薪':'')+'<br>全組人工 '+mkDollars(uM())+'／分'+(vacant?'<br>仲有 '+vacant+' 檔未請廚師，建議先補位。':'')+'</div>';
 const diff=(name,k,unit)=>next[k]===now[k]?'':name+' '+now[k]+' → '+next[k]+' '+unit+'<br>';
 const note=full?'打包位 '+now.desks+' 個 · 騎手 '+now.fleet+' 位':diff('打包位','desks','個')+diff('可派騎手','fleet','位')+diff('接單上限','max','單')+'另付人工 '+mkPay62(Ft)+'／分';
 const hire=full?'<div class="upRow"><div class="upInfo"><b>打包組已滿</b><small>'+note+'</small></div></div>':
 wo('📦',next.desks>now.desks?'聘請打包員':'聘請調度員',0,note,'聘請',zo(),q>=zo(),{btn:'data-upaction="hire"'});
 const effect='打包 2 份 '+now.pack.toFixed(1)+(max?'':' → '+dispatch62(n,Ft+1).pack.toFixed(1))+' 秒<br>每人 '+mkPay62(Ft)+(max?'':' → '+mkPay62(Ft+1))+'／分<br>家人免薪，訓練一樣有效';
 const training=max?'<div class="upRow"><div class="upInfo"><b>打包 Lv.20 · 已滿級</b><small>'+effect+'</small></div></div>':
 wo('⏱️','訓練打包',Ft+1,effect,'訓練',ko(),q>=ko(),{btn:'data-upaction="waiterTrain"'});
 const tip=full?'人手已滿，留意接單上限。':next.desks>now.desks?'成日排隊等打包先加人手。':'成日有袋餐等人攞，先加調度員。';
 return team+hire+training+'<div class="upSection">'+tip+'<br>訓練打包唔會縮短車程。</div>'+mkTrainingRow()
}
function mkStaffRows(){
if(isDispatch62())return mkPackingStaff62();
const full=crew70?.local()?v.serviceCount>=Bl():wr()>=Bl(),max=Ft>=19;
const pay=level=>mkDollars((crew70?.payFactor()??1)*(42+4*level)*(v.group.stage>=2?.95:1));
const team='樓面當值 '+$e.length+' 人 · 受薪 '+wr()+'／'+Bl()+' · 家人 '+nh()+(Hl()?' · 後備 '+Hl():'');
const detail='每人 '+pay(Ft)+'／分 · 只計當值員工';
const hire=full?'<div class="upRow"><div class="upInfo"><b>樓面名額已滿</b>'+ (crew70?.local()?'<small>'+crew70.limits().floorHint+'</small>':'')+'<small>'+detail+'</small></div></div>':
wo('🍽️','聘請樓面',0,detail,'聘請',zo(),q>=zo(),{btn:'data-upaction="hire"'});
const walking=Pr();
const effect='步速 '+walking.toFixed(2)+(max?'':' → '+(walking+3.1*.08).toFixed(2))+' 格／秒<br>每人 '+pay(Ft)+(max?'':' → '+pay(Ft+1))+'／分<br>'+(Ft<4?'Lv.5 可一次送同一單兩份同款餐':'可一次送同一單兩份同款餐');
const training=max?'<div class="upRow"><div class="upInfo"><b>樓面 Lv.20 · 已滿級</b><small>'+effect+'</small></div></div>':
wo('🏃','訓練樓面',Ft+1,effect,'訓練',ko(),q>=ko(),{btn:'data-upaction="waiterTrain"'});
return (crew70?.enabled()?staffLink70(crew70):'')+'<div class="upSection">'+team+'</div>'+hire+training+mkTrainingRow();
}

function mkAutoRows(){
const level=v.autoLv||0,active=level||an,next=Math.min(level+1,5),cost=[800,2000,5000,12000,30000][level];
const rate=x=>+(mkButler[x].fee*100).toFixed(2)+'%';
const show=active?mkPace():null;
const change=k=>show?show[k]+' → '+mkButler[next][k]+' 秒':'每 '+mkButler[next][k]+' 秒';
const diffs=level<5?[
(!show||show.hire!==mkButler[next].hire)?'自動請廚師　'+change('hire'):'',
(!show||show.buy!==mkButler[next].buy)?'開檔或進化　'+change('buy'):'',
next===5?'以每蚊預計增收揀項目':'',
'營業額抽成　'+rate(level)+' → '+rate(next)
].filter(Boolean).join('<br>'):'';
const header='<div class="mk-explain-ops"><b>自動管家 Lv.'+level+'／5　'+(Vt?'運作中':'未啟動')+'</b>'+
(show?'<br>每 '+show.hire+' 秒睇有冇空缺，每 '+show.buy+' 秒揀一次投資。'+(level>=5?'優先揀每蚊預計增收最高嘅項目。':'優先揀較平嘅項目。'):'')+
'<br>只會請廚師、開檔同進化餐品。'+(active?'開啟時按本店營業額收 '+rate(level)+'。':'首次升級會自動開啟。')+'</div>';
const up=cost?nt('⬆','升到 Lv.'+next,diffs+'<br>升級後自動開啟','升級<small>'+mkDollars(cost)+'</small>','autoUp',cost>q):'';
const toggle=active?nt('⏻','管家開關',Vt?'暫停後停止新投資同抽成':'暫停中，唔會自動使錢',Vt?'暫停':'開啟','autoToggle',false):'';
const reserve=nt('🛟','現金儲備',v.reserveOn===false?'管家可以用晒本店現金，留意夠唔夠交租':'預留 '+mkDollars(Ts())+'，包括 90 秒租金、人工同未付開支',v.reserveOn===false?'開啟':'關閉','reserveToggle',false);
const history=document.createElement('div');history.className='mk-log';
const records=mkWorld.purchases;
history.innerHTML='<b>最近開支 · 本店</b><small>管家抽成累計 '+mkDollars(v.autoSalaryPaid||0)+'</small>';
if(!records.length)history.insertAdjacentHTML('beforeend','<p>暫時未有自動購買紀錄</p>');
for(const p of records){
const row=document.createElement('p'),what=document.createElement('span'),amount=document.createElement('b');
what.textContent=p.what.slice(0,95);amount.textContent='−'+mkDollars(p.cost);row.append(what,amount);history.append(row);
}
return header+toggle+up+reserve+history.outerHTML;
}
const mkPages={
stations:['檔口','全部','已開檔','未開檔','可購買'],
manage:['經營','員工訓練','自動管家','經理','推廣名氣','擴建佈置','裝修'],
daily:['日常','里程碑','外賣挑戰','簽到活動','餐品研發','存檔'],
shop:['商店','加速券','服裝','主題','通行證'],
more:['收藏','熟客','成就','食物圖鑑']
};
let mkPart=1,mkLastTab='';
function mkOpsNav(){
const tabs=de('upTabs');
for(const key of ['stations','chefs','manage','daily','shop','more']){
const btn=tabs.querySelector('[data-uptab="'+key+'"]');
btn.textContent=mkPages[key]?.[0]||'廚師';
tabs.append(btn);
}
de('upClose').textContent='✕';de('upClose').setAttribute('aria-label','關閉');
const bar=document.createElement('nav');bar.id='mk-parts';bar.setAttribute('aria-label','分類');
tabs.after(bar);
bar.onclick=e=>{
const btn=e.target.closest('[data-part]');if(!btn)return;
mkPart=+btn.dataset.part;Nr[vt]=0;As(false)
};
}
function mkOrganize(template){
const nav=de('mk-parts'),page=vt==='manage'&&isDispatch62()?mkPages.manage.map((v,i)=>i===5?'擴建派送':v):mkPages[vt];if(!page||!nav)return;
if(vt!==mkLastTab){mkLastTab=vt;mkPart=1}
const navMarkup=page.slice(1).map((t,i)=>'<button data-part="'+(i+1)+'" aria-pressed="'+(i+1===mkPart)+'">'+t+'</button>').join('');
if(nav.innerHTML!==navMarkup)nav.innerHTML=navMarkup;
nav.style.setProperty('--cols',page.length===7?3:page.length-1);
de('upTabs').querySelector('[data-uptab="daily"]').classList.toggle('mk-pending',b0()>0);
de('upTitle').textContent=page[0]+' · '+page[mkPart];
de('upSub').textContent=de('chainName').textContent;
let group=1;
for(const el of [...template.content.children]){
const btn=el.querySelector('[data-paction],[data-upaction]'),key=(btn?.dataset.paction||btn?.dataset.upaction||'').split(':')[0];
const txt=el.textContent,sec=el.classList.contains('upSection');
if(vt==='stations'){
el.hidden=mkPart!==1&&el.dataset.open!=null&&(mkPart===4?!el.querySelector('[data-paction^="evo:"]:enabled,[data-paction^="hidden:"]:enabled'):el.dataset.open!==(mkPart===2?'1':'0'));
continue
}
if(vt==='manage'){
if(sec){
if(/廣告|口碑|名氣/.test(txt))group=4;
if(txt.includes('擴建')){group=5;el.textContent=isDispatch62()?'擴建同派送':'店面空間同傢俬'}
if(txt.includes('裝修 6')){group=6;el.textContent='本店裝修加成'}
if(txt.includes('經理團隊')){group=3;el.textContent='經理 · 聘請後常駐生效'}
if(txt.includes('樓面當值')){el.remove();continue}
}
if(key==='branch'&&txt.includes('星星')){el.remove();continue}
group=({hire:1,chefTrain:1,waiterTrain:1,ad:4,expansion:5,decor:5,branch:5,repInfo:4,reno:6,mgr:3,autoUp:2,autoToggle:2,reserveToggle:2})[key]||group;
if(el.classList.contains('mk-explain-ops')||el.classList.contains('mk-log'))group=2;
}else if(vt==='daily'){
if(sec&&txt.includes('存檔碼'))group=5;
if(sec&&txt.includes('今日推介')){group=2;el.textContent='推介、外賣同挑戰訂單'}
if(sec&&txt.includes('七日簽到'))group=3;
group=({goal:1,milestone:1,saveExport:5,special:2,event:2,delivery:2,challenge:2,tree:3,socks:3,rd:4,checkin7:3,checkin:3})[key]||group;
}else if(vt==='shop'){
if(sec)group=txt.includes('主角')?2:txt.includes('全店主題')?3:1;
group=({boost:1,outfit:2,theme:3,pass:4})[key]||group;
}else if(vt==='more'){
if(sec&&txt.includes('成就'))group=2;
if(sec&&txt.includes('食物圖鑑')){group=3;el.textContent='餐品圖鑑 · '+re.length+' 檔'}
group=({regular:1,ach:2,dex:3})[key]||group;
}
el.hidden=group!==mkPart;
}
if(vt==='manage'&&[1,5,6].includes(mkPart)){
const due=MKRules.upgrades.map((u,id)=>u.prices[mkWorld.tier(id)]).filter(Boolean);
const available=q-mkWorld.fund().reserve,count=due.filter(cost=>cost<=available).length;
const status=!due.length?'已升滿':count?count+' 項可升':'差 '+mkDollars(Math.ceil(Math.min(...due)-available));
const link=document.createElement('button');
link.type='button';link.id='mk-fit-entry';
link.innerHTML='<span><b>店舖投資</b><small>慳食材 · '+(isDispatch62()?'打包快':'送餐快')+' · 加餐價</small></span><strong>'+status+' ›</strong>';
template.content.prepend(link);
}
if(vt==='daily'&&mkPart===1){
const title=[...template.content.children].find(el=>el.classList.contains('upSection')&&el.textContent.includes('里程碑'));
if(title?.nextElementSibling)template.content.prepend(title,title.nextElementSibling)
}
if(vt==='stations'&&mkPart>1&&!template.content.querySelector('.mk-prod:not([hidden])')){
template.innerHTML='<p class="mk-explain-ops">'+(mkPart===3?'全部檔口都開齊喇！':mkPart===4?'未夠現金或者銷量未達標。撳「全部」睇條件。':'暫時未有檔口')+'</p>'
}
}

var mkPage;
function mkReturnHome(){
try{localStorage.setItem('mk.60.main.last',window.mkSlot)}catch{}
const u=new URL(location.href);u.search='?v=073';u.hash='';location.assign(u.href);
}
function bootChain(){
v.serviceCount=0;Er();mkLoadFloor(mkStarter());
mkWorld=createCompany();crew70=setup70();
mkPage=createChainPage(mkWorld);
mkWorld.start();mkWorld.syncRoom();
mkEditor=mkMakeEditor();mkCoach=mkMakeCoach();Es();mkTrip.arrive();
if(!Ca.get("view")){Dr("overview");Object.assign(te,{az:te.tAz,pol:te.tPol,dist:te.tDist,fov:te.tFov});te.target.copy(te.tTarget)}
sc=()=>mkWorld.exportCode();Fr=n=>mkWorld.receive(n);
Object.assign(window.__proto3d,{exportSaveCode:sc,importSaveCode:Fr});
mkOpsNav();mkFlow.mount();business60.mount();
if(window.mkSlot!=='cases'){
const home=document.createElement('button');home.id='mk-home';
home.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 11 12 3l10 8M5 10v11h5v-6h4v6h5V10"/></svg>主選單';
home.onclick=()=>{if(!mkWorld.save()){mkPage.show('privacy');return}mkReturnHome()};
document.body.append(home);
try{localStorage.setItem('mk.60.main.last',window.mkSlot)}catch{}
}
mkInstallHelp();
const period=de('pop');period.setAttribute('aria-label','時段、名氣、即時餐單同客流');
period.setAttribute('role','button');period.tabIndex=0;period.style.pointerEvents='auto';period.style.cursor='pointer';
period.onclick=()=>mkPage.show('orders');period.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();period.click()}};
de('chainName').onclick=()=>mkPage.show();
const earning=de('incomePill');
earning.onclick=()=>mkPage.show('ledger');
earning.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();earning.click()}};
const views=de('mk-views'),lens=de('mk-camera');
views.append(de('soundBtn'),de('quality'));
const toggle=open=>{
views.hidden=!open;lens.setAttribute('aria-expanded',String(open));
document.body.classList.toggle('mk-view-open',open);
};
lens.onclick=()=>toggle(views.hidden);
document.addEventListener('click',e=>{if(e.target!==lens&&e.target.id!=='soundBtn'&&e.target.id!=='quality')toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
de('quality').setAttribute('aria-label','切換省電模式');de('soundBtn').setAttribute('aria-label','聲效開關');
for(const b of document.querySelectorAll('.actions button:not(#mk-camera)')){
if(b.firstChild?.nodeType===3)b.firstChild.data=b.firstChild.data.replace(' ','\n');
}
const wake=()=>{if(!document.hidden){Jy.getDelta();mkWorld.resume()}};
const sleep=()=>mkWorld.pause();
window.MKLifecycle={resume:wake,pause:sleep,storageError:()=>X("裝置備份失敗，請先喺分店頁匯出存檔。")};
Mn.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();sleep();X('暫停顯示，等待 3D 畫面恢復…')});
Mn.domElement.addEventListener('webglcontextrestored',wake);
document.addEventListener('visibilitychange',()=>document.hidden?sleep():wake());
addEventListener('pagehide',sleep);addEventListener('pageshow',wake);
setInterval(()=>{if(!document.hidden&&!mkWorld.sleeping)mkWorld.save()},15000);
window.meowCompany=Object.freeze({summary:mkWorld.summary,economy:mkWorld.change521,visit:mkWorld.visit,openSecond:mkWorld.openSecond,openNext:mkWorld.openNext,improve:mkWorld.improvement,buySite:mkWorld.buySite,transfer:mkWorld.transfer,save:mkWorld.save});
}
Er();init3();bootChain();St();Ir();mkCases=mkShowcases();})();
/*! Bundled license information:

three/build/three.module.js:
(**
* @license
* Copyright 2010-2024 Three.js Authors
* SPDX-License-Identifier: MIT
*)
*/
