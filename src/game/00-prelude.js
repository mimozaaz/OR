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

