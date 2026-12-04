// ===== cards show the monster itself: framed portrait drawn from the monster's own sprite =====
const CIC={};
function cardIcon(id){if(CIC[id])return CIC[id];const mid=id.slice(2),d=MB[mid];if(!d)return null;const k=d.spr&&MSPR[d.spr]?d.spr:MSPR[mid]?mid:null;if(!k)return null;loadMon(k);const im=MIMG[k];
 if(!im)return null;if(!im.complete||!im.naturalWidth){if(!im._ci){im._ci=1;im.addEventListener('load',()=>{RT.dirty=1;try{refresh()}catch(e){}})}return null}
 try{const A=MSPR[k].an,f=(A.idle||A.walk||Object.values(A)[0])[0],N=96,c=mkC(N,N),g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const ec=ELC[d.el||'neu']||'#c8b070',bm=d.boss||d.mini,gold=bm?'#ffd36a':'#c8a060';
  const rr2=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  rr2(12,2,72,92,6);g.fillStyle='#2a1e12';g.fill();g.lineWidth=3;g.strokeStyle=gold;g.stroke();
  const bg=g.createLinearGradient(0,8,0,68);bg.addColorStop(0,ec);bg.addColorStop(1,'#140e0a');rr2(17,7,62,60,3);g.fillStyle=bg;g.fill();g.lineWidth=1.5;g.strokeStyle=shade(gold,-.3);g.stroke();
  g.save();rr2(17,7,62,60,3);g.clip();const sc=Math.min(58/f[2],56/f[3])*(d.sz>1.4?1.1:1);const w=f[2]*sc,h=f[3]*sc;g.drawImage(im,f[0],f[1],f[2],f[3],48-w/2,66-h,w,h);g.restore();
  g.fillStyle='#e8dcc0';g.fillRect(19,72,58,4);g.fillStyle='#b8a888';g.fillRect(19,79,40,3);g.fillRect(19,85,30,3);
  g.beginPath();g.arc(70,84,5,0,6.29);g.fillStyle=ec;g.fill();g.strokeStyle=gold;g.lineWidth=1.5;g.stroke();
  if(bm){g.fillStyle='#ffd36a';g.font='700 13px sans-serif';g.textAlign='center';g.fillText('★',48,20)}
  return CIC[id]=c.toDataURL()}catch(e){return CIC[id]=null}}
