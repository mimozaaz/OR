// ===== sprite layers: hurt reaction, fake facing, hats =====
const TS=mkC(8,8),TG=TS.getContext('2d');
function tintF(im,f,k,c,a){if(a<=.01)return;if(TS.width<f[2]||TS.height<f[3]){TS.width=Math.max(TS.width,f[2]);TS.height=Math.max(TS.height,f[3])}
 TG.globalCompositeOperation='source-over';TG.clearRect(0,0,f[2],f[3]);TG.drawImage(im,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);TG.globalCompositeOperation='source-in';TG.fillStyle=c;TG.fillRect(0,0,f[2],f[3]);TG.globalCompositeOperation='source-over';
 const a0=cx.globalAlpha;cx.globalAlpha=a0*a;cx.drawImage(TS,0,0,f[2],f[3],f[4]*k,f[5]*k,f[2]*k,f[3]*k);cx.globalAlpha=a0}
const HATC={},HEADC={};
function hatPix(t){return HATC[t.id]||(HATC[t.id]=pixDraw(1,()=>drawHat(t,0),1))}
// head anchor of one frame in feet space: [x, top, width]
function headScan(im,f,base){try{const W=f[2],H=f[3],c=mkC(W,H),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,f[0],f[1],W,H,0,0,W,H);const d=g.getImageData(0,0,W,H).data,A=(x,y)=>d[(y*W+x)*4+3]>128;
  let x0=0,x1=W,need=H*.13;if(base){const c0=base[0]-f[4];x0=Math.max(0,Math.round(c0-base[2]*.9));x1=Math.min(W,Math.round(c0+base[2]*.9));need=base[2]*.5}
  const run=y=>{let r=0,b=0,bs=0,s0=0;for(let x=x0;x<x1;x++){if(A(x,y)){if(!r)s0=x;r++;if(r>b){b=r;bs=s0}}else r=0}return[b,bs]};
  const den=(y0,c0,hw)=>{let n=0,t=0;const y1=Math.min(H,y0+Math.round(H*.12));for(let y=y0;y<y1;y+=2)for(let x=Math.max(0,Math.round(c0-hw));x<Math.min(W,Math.round(c0+hw));x++){t++;if(A(x,y))n++}return t?n/t:0};
  for(let y=0;y<H*.55;y++){if(base&&f[5]+y<base[1]-base[2]*1.1)continue;const[b,bs]=run(y);if(b<need)continue;const c0=bs+b/2,hw=Math.max(b,need)*.5;if(den(y+2,c0,hw)<.6)continue;const y2=Math.min(H-1,y+Math.round(H*.06)),[b2,s2]=run(y2);const w=base?base[2]:Math.max(b2,H*.17);return[f[4]+(b2?s2+b2/2:c0),f[5]+y,Math.min(w,H*.24)]}}catch(e){}return null}
function headAt(spr,im,f,Q){const C=HEADC[spr]||(HEADC[spr]={}),key=f[0]+','+f[1];if(C[key]!==undefined)return C[key]||C._b;
 if(C._b===undefined){const f0=(Q.an.idle||Q.an.walk)[0];C._b=(HX[spr]?[f0[4]+HX[spr][0],f0[5]+HX[spr][1],HX[spr][2]]:headScan(im,f0,null))||[f0[4]+f0[2]/2,f0[5],f0[3]*.19]}
 let r=HX[spr]?null:headScan(im,f,C._b);if(r&&Math.abs(r[1]-C._b[1])>C._b[2]*1.6)r=null;C[key]=r;return r||C._b}
// manual head anchors (idle frame: x, top, width) where staffs/hats fool the scan
const HX={g_priest:[48,10,22],h_emage:[53,17,32],h_drift:[46,27,30],h_vigil:[64,21,26]};
function drawHatOn(m,Q,im,f,k){const h=headAt(m.d.spr,im,f,Q),r=hatPix(m.hat),g=h[2]/18*k;cx.save();cx.translate(h[0]*k,(h[1]+h[2]*.62)*k);if(m._mo)cx.rotate(m._mo.ht*Math.sign(m._mo.fl||1));cx.scale(-g,g);cx.drawImage(r.c,-r.ax*r.ps,36-r.ay*r.ps,r.w*r.ps,r.h*r.ps);cx.restore()}
