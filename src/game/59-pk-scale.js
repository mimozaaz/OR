// ===== PK SCALE: บอท PK โหดตามพลังผู้เล่น =====
// วัด DPS เป้าเดียวของผู้เล่น (นับเฉพาะเวลาที่กำลังตี, AoE ในเฟรมเดียวนับแค่ทีแรงสุด) แล้วตั้ง HP/ATK ของบอท PK
// ให้ผู้เล่นใช้เวลาฆ่าตาม PKS.ttk และบอทฆ่าผู้เล่นที่ยืนเฉย ๆ ได้ใน PKS.ttd (วินาที)
const PKS={ttk:{newbie:4,normal:9,strong:16,god:32},ttd:{newbie:60,normal:32,strong:20,god:13}};
{mw('hurt',function(next,m,d,c,big,nk){
  if(!nk&&d>0&&isFinite(d)&&!m.dead&&!(m.d&&(m.d.boss||m.d.mini))){if(gt===RT.dpsLast){if(d>RT.dpsMax){RT.dpsAcc+=d-RT.dpsMax;RT.dpsMax=d}return next(m,d,c,big,nk)}const dt=Math.min(1,gt-(RT.dpsLast||0));RT.dpsLast=gt;RT.dpsMax=d;RT.dpsAcc=(RT.dpsAcc||0)+d;RT.dpsTm=(RT.dpsTm||0)+dt;
   if(RT.dpsTm>=4){const v=RT.dpsAcc/RT.dpsTm;P.pDps=P.pDps?P.pDps*.6+v*.4:v;RT.dpsAcc=0;RT.dpsTm=0}}
  return next(m,d,c,big,nk)})}
function pkDps(){if(P.pDps>0)return P.pDps;let a=0;try{a=Math.max(S.atk||0,S.matk||0)}catch(e){}return Math.max(RT.pdA||0,a)*2.5}
{mw('pkSpawn',function(next,kind,o){const m=next(kind,o);if(!m||kind==='guard')return m;try{
  const t=m.tier||'normal',hp=Math.round(pkDps()*(PKS.ttk[t]||9)*(kind==='duel'?.7:1));
  if(hp>m.mhp)m.hp=m.mhp=hp;m.lv=Math.min(m.lv,PL()+3);
  // ตีธรรมดาทุก 2 วิ: ดาเมจต่อทีเป้า = maxhp*2/ttd แล้วย้อนสูตร mobHit (หัก DEF/SDEF/RED)
  const per=S.maxhp*2/(PKS.ttd[t]||50)*(kind==='duel'?.7:1),atk=Math.round((per/Math.max(.1,1-(S.red||0)/100)+(S.sdef||0))*(80+(S.def||0))/80);
  if(atk>m.atk)m.atk=atk;m.hit=Math.max(m.hit||0,S.flee+20)}catch(e){console.error(e)}return m})}
// เร็วขึ้นตามระดับ + สกิลระยะไกลมีวงเตือน (หลบได้) เพื่อไม่ให้ขี่เมาท์ตีไกลแล้วหนีได้ฟรี
const PKSPD={newbie:92,normal:108,strong:124,god:140},PKRC={newbie:4.2,normal:3.4,strong:2.8,god:2.2};
{mw('pkSpawn',function(next,kind,o){const m=next(kind,o);if(m&&kind!=='guard'&&kind!=='duel')m.d.spd=PKSPD[m.tier]||108;return m})}
{mw('updBots',function(next,dt,...a){const r=next(dt,...a);try{if(!P.dead)for(const m of RT.mobs){if(!m.pkk||m.pkk==='guard'||m.dead||m.gone||!m.agg)continue;if(m.pkk==='duel'&&!m.fh)continue;
  const dp=D(m,P);m.pkr=(m.pkr==null?1.5:m.pkr)-dt;if(m.pkr>0||dp<70||dp>380)continue;m.pkr=PKRC[m.tier]||3.4;m.atkT=gt;m.fx=P.x<m.x?-1:1;
  const tx=P.x,ty=P.y,col=m.tier==='god'?'#ffd36a':'#ff5a3a';tele(tx,ty,58,col,.7);
  RT.q.push({t:gt+.7,f:()=>{if(!m.dead&&!m.gone&&!P.dead&&Math.hypot(P.x-tx,P.y-ty)<62){fx(tx,ty,70,col,.5);RT.shk=7;mobHit(m,1.25,true)}else fx(tx,ty,50,'#888',.3)}})}}catch(e){console.error(e)}return r})}
