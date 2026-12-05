// ===== PK FFA: บอท PK ตีกันเอง + ตีบอทในแมพ ไม่ได้รุมแต่ผู้เล่น =====
// ทุก FFA.keep วินาที บอท PK สุ่มเป้าใหม่จากผู้เล่น / PK ตัวอื่น / บอทในแมพ ในระยะ FFA.range (ผู้เล่นมีน้ำหนัก FFA.pW)
// ใครโดนตีจะหันมาตีคืน · m.ft = เป้าที่ไม่ใช่ผู้เล่น (null = ไล่ผู้เล่นตาม AI ปกติ)
const FFA={range:420,pW:2,keep:[6,12],hitCd:1.3,reach:48,pkPct:[.05,.09],botPct:[.18,.32],retal:.7};
function ffaPick(m){const c=[];if(!P.dead&&D(m,P)<FFA.range)for(let i=0;i<FFA.pW;i++)c.push(null);
 for(const x of RT.mobs)if(x!==m&&x.pkk&&x.pkk!=='guard'&&!x.dead&&!x.gone&&Math.hypot(x.x-m.x,x.y-m.y)<FFA.range)c.push(x);
 for(const b of RT.bots)if(!b.pm&&!(b.down>gt)&&Math.hypot(b.x-m.x,b.y-m.y)<FFA.range)c.push(b);
 return c.length?c[RI(0,c.length-1)]:null}
function ffaFoe(t,m){if(!t.ft||Math.random()<FFA.retal){t.ft=m;t.ffT=R(...FFA.keep)}}
function ffaHit(m,t){const big=m.tier==='god'||m.tier==='legend'?1.4:1;
 if(t.pkk){const dm=Math.round(t.mhp*R(...FFA.pkPct)*big);t.hp-=dm;t.hf=gt+.1;txt(t.x,t.y-50,dm,'#ff9a6a');ffaFoe(t,m);
  if(t.hp<=0){t.dead=true;t.dieT=gt;t.rt=99;t.ft=null;fx(t.x,t.y,60,'#ff5a3a',.5);msg('☠ '+m.d.n+' ล้ม '+t.d.n+'!','#ffb08a');RT.q.push({t:gt+.9,f:()=>{t.gone=1}});m.ft=null}}
 else{t.bh=(t.bh==null?1:t.bh)-R(...FFA.botPct)*big;txt(t.x,t.y-50,'โดน!','#ff9a6a');t.tg=m;
  if(t.bh<=0){t.bh=1;t.down=gt+8;t.tg=null;t.emo='…';t.emE=gt+3;txt(t.x,t.y-50,'ล้ม!','#f99');m.ft=null}}}
{mw('updBots',function(next,dt,...a){const r=next(dt,...a);try{for(const m of RT.mobs){
  if(!m.pkk||m.pkk==='guard'||m.dead||m.gone||m.rvB||m.csm)continue;if(m.pkk==='duel'&&!m.fh)continue;
  const t=m.ft;if(t&&(t.dead||t.gone||t.down>gt||Math.hypot(t.x-m.x,t.y-m.y)>FFA.range*1.5))m.ft=null;
  m.ffT=(m.ffT==null?R(1,4):m.ffT)-dt;if(m.ffT<=0){m.ffT=R(...FFA.keep);m.ft=ffaPick(m)}
  if(!m.ft)continue;m.agg=0;const f=m.ft,d=Math.hypot(f.x-m.x,f.y-m.y);m.fx=f.x<m.x?-1:1;
  if(d>FFA.reach){step(m,f.x,f.y,m.d.spd*dt);m.mv=true}else{m.ffh=(m.ffh||0)-dt;if(m.ffh<=0){m.ffh=FFA.hitCd;m.atkT=gt;ffaHit(m,f)}}}}catch(e){console.error(e)}return r})}
// ผู้เล่นตี PK ที่กำลังตีคนอื่น → มีโอกาสหันมาเอาผู้เล่น
{mw('hurt',function(next,m,d,...a){if(m&&m.pkk&&m.ft&&Math.random()<FFA.retal*.3){m.ft=null;m.ffT=R(...FFA.keep)}return next(m,d,...a)})}
