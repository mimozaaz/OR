// ===== cut-out rig: Spine-style head/torso/legs slices with idle, walk and attack curves (spine-animation-ai presets) =====
const RD=Math.PI/180,eio=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);
function rigPose(m,act,AD){const mo=m._mo,t=gt+(m.ph||0);let aT,aH;
 if(act==='attack'){const q=Math.min(1,(gt-m.atkT)/AD),ph=x=>x<.3?eio(x/.3)*8:x<.5?8-eio((x-.3)/.2)*20:-12*(1-eio((x-.5)/.5));aT=ph(q);aH=ph(Math.max(0,q-.08))*.6}
 else if(mo&&mo.mv){const c=Math.PI*mo.ph;aT=Math.sin(c)*2;aH=-Math.sin(c-.5)*1.5}
 else{aT=Math.sin(t*Math.PI)*1;aH=-Math.sin((t-.1)*Math.PI)*1.5}
 if(mo){aH+=-mo.ln/RD*.5;if(m.hurtT!=null){const hq=(gt-m.hurtT)/.25;if(hq<1)aH+=(1-hq)*10}}
 return[aT*RD,aH*RD]}
function rigGeo(m,im,f,Q){const hd=headAt(m.d.spr,im,f,Q),oy=f[5],h=f[3],ny=Math.max(oy+h*.15,Math.min(oy+h*.45,hd[1]+hd[2]*1.05)),hy=Math.max(ny+h*.12,oy+h*.6);return{cxp:hd[0],ny,hy}}
function rigApply(G,a,k,head){cx.translate(G.cxp*k,G.hy*k);cx.rotate(a[0]);cx.translate(-G.cxp*k,-G.hy*k);if(head){cx.translate(G.cxp*k,G.ny*k);cx.rotate(a[1]);cx.translate(-G.cxp*k,-G.ny*k)}}
function drawRig(m,im,f,k,G,a){const sx=f[0],sy=f[1],w=f[2],ox=f[4],oy=f[5],h=f[3],ov=2,band=(y0,y1)=>{y0=Math.max(oy,y0);y1=Math.min(oy+h,y1);if(y1>y0)cx.drawImage(im,sx,sy+(y0-oy),w,y1-y0,ox*k,y0*k,w*k,(y1-y0)*k)};
 band(G.hy,oy+h);cx.save();rigApply(G,a,k,false);band(G.ny,G.hy+ov);cx.save();cx.translate(G.cxp*k,G.ny*k);cx.rotate(a[1]);cx.translate(-G.cxp*k,-G.ny*k);band(oy,G.ny+ov);cx.restore();cx.restore()}
