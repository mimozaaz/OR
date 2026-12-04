const $=s=>document.querySelector(s);
const cv=$('#c');let cx=cv.getContext('2d');
if(!cx.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};
let W=0,H=0;
let DPR=1;function resize(){let eco=false;try{eco=!!(P&&P.eco)}catch(_){}const d=devicePixelRatio||1,r=DPR=eco?Math.min(2,d):Math.min(3,d);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0)}
addEventListener('resize',resize);resize();
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),cl=(v,a,b)=>v<a?a:v>b?b:v,D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const fmt=n=>Math.floor(n).toLocaleString('en-US');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shade=(h,f)=>{const n=parseInt(h.slice(1),16),k=v=>cl(Math.round(f<0?v*(1+f):v+(255-v)*f),0,255);return`rgb(${k(n>>16)},${k(n>>8&255)},${k(n&255)})`};
const hash=(x,y)=>{const s=Math.sin(x*12.9898+y*78.233)*43758.5453;return s-Math.floor(s)};
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

// ---- middleware: features extend core functions by registering layers (mw) instead of re-wrapping them.
// Layers run newest-first, exactly like the old nested wrappers; each layer gets `next` as its first argument.
const MW={},NXB={}; // NXB: ของที่ไฟล์ใน IIFE ส่งออกมาให้ไฟล์อื่น

function mw(name,fn){(MW[name]||(MW[name]=[])).push(fn)}
function mwRun(name,core,args){const L=MW[name]||[];const call=(k,a)=>k<0?core(...a):L[k]((...b)=>call(k-1,b),...a);return call(L.length-1,args)}
function act(...a){return mwRun('act',act_core,a)}
function kill(...a){return mwRun('kill',kill_core,a)}
function die(...a){return mwRun('die',die_core,a)}
function updBots(...a){return mwRun('updBots',updBots_core,a)}
function enterMap(...a){return mwRun('enterMap',enterMap_core,a)}
function hurt(...a){return mwRun('hurt',hurt_core,a)}
function newMob(...a){return mwRun('newMob',newMob_core,a)}
function calc(...a){return mwRun('calc',calc_core,a)}
function mobHit(...a){return mwRun('mobHit',mobHit_core,a)}
function eqInfo(...a){return mwRun('eqInfo',eqInfo_core,a)}
function wevStart(...a){return mwRun('wevStart',wevStart_core,a)}
function wevEnd(...a){return mwRun('wevEnd',wevEnd_core,a)}
function drawFun(...a){return mwRun('drawFun',drawFun_core,a)}
function csStart(...a){return mwRun('csStart',csStart_core,a)}
function csEnd(...a){return mwRun('csEnd',csEnd_core,a)}
function csTick(...a){return mwRun('csTick',csTick_core,a)}
function csDaily(...a){return mwRun('csDaily',csDaily_core,a)}
function dgSpawnRoom(...a){return mwRun('dgSpawnRoom',dgSpawnRoom_core,a)}
function dgTick(...a){return mwRun('dgTick',dgTick_core,a)}
function pkSpawn(...a){return mwRun('pkSpawn',pkSpawn_core,a)}
