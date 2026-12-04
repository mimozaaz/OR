// ===== blacksmith =====
const MATS=['jelly','fur','leaf','sting','moss','tusk','spore','needle','shell','scale','band','shard','core','ecto','bone','horn','ember','magma','dscale'];
function forgeCost(id){const d=IT[id],lv=d.lv||1,leg=!!d.x,i=Math.min(MATS.length-2,Math.floor(lv/100*MATS.length)),m=[[MATS[i],leg?20:6+Math.floor(lv/10)],[MATS[i+1],leg?20:4+Math.floor(lv/14)]];
 if(d.s==='w')m.push(['ore',leg?10:1+Math.floor(lv/20)]);else m.push(['ore2',leg?8:1+Math.floor(lv/25)]);if(lv>=35||leg)m.push(['rmith',leg?15:Math.floor(lv/12)]);if(leg)m.push(['gemr',3]);return{m,z:Math.round((d.p||1000)*(leg?.6:.35))}}
function forgeOk(c){return c.m.every(([id,q])=>cnt(id)>=q)&&P.z>=c.z}
function doForge(id){const d=IT[id];if(!d)return;const c=forgeCost(id);if(!forgeOk(c))return msg('วัตถุดิบหรือเงินไม่พอ','#f99');c.m.forEach(([k,q])=>decId(k,q));P.z-=c.z;const mer=line(P.job).includes('merch');
 addItem(id,1,mer?1.6:1.2);const e=P.inv[P.inv.length-1];P.forged=(P.forged||0)+1;fx(P.x,P.y,60,QC[e.q||0],.6);burst(P.x,P.y-20,'fire',18);RT.hs=.08;ban('ตีสำเร็จ! '+itemName(e));msg('ได้ '+itemName(e)+(e.bx?' · '+bonusTxt(e.bx):''),QC[e.q||0]);hidSide('forge');refresh()}
function canCraft(r,n){return r[1].every(([id,q])=>cnt(id)>=q*n)&&P.z>=r[2]*n}
function craftMax(r){let n=0;while(n<99&&canCraft(r,n+1))n++;return n}
function doCraft(i,n){const r=RCP[i];if(!r)return;if(n==='max')n=craftMax(r);n=+n;if(!n||!canCraft(r,n))return msg('วัตถุดิบหรือเงินไม่พอ','#f99');const mer=line(P.job).includes('merch'),smelt=r[0].startsWith('ore');let ok=0,bonus=0;
 for(let k=0;k<n;k++){r[1].forEach(([id,q])=>decId(id,q));P.z-=r[2];if(smelt&&!mer&&Math.random()<.1)continue;ok++;if(!smelt&&(mer||glv()>=10)&&Math.random()<(mer?.25:.1))bonus++}
 addItem(r[0],ok+bonus);P.crafted=(P.crafted||0)+ok;hidSide('craft');msg((smelt?'หลอม':'ปรุง')+' '+IT[r[0]].n+' ได้ '+(ok+bonus)+(bonus?' (โบนัส +'+bonus+')':'')+(n-ok?' · ล้มเหลว '+(n-ok):''),ok?'#bfe8a0':'#f99');refresh()}
