// ===== PK SCALE: บอท PK โหดตามพลังผู้เล่น =====
// วัด DPS เป้าเดียวของผู้เล่น (นับเฉพาะเวลาที่กำลังตี, AoE ในเฟรมเดียวนับแค่ทีแรงสุด) แล้วตั้ง HP/ATK ของบอท PK
// ให้ผู้เล่นใช้เวลาฆ่าตาม PKS.ttk และบอทฆ่าผู้เล่นที่ยืนเฉย ๆ ได้ใน PKS.ttd (วินาที)
const PKS={ttk:{newbie:4,normal:9,strong:16,god:32,legend:80},ttd:{newbie:60,normal:32,strong:20,god:10,legend:6}};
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
const PKSPD={newbie:92,normal:108,strong:124,god:140,legend:165},PKRC={newbie:4.2,normal:3.4,strong:2.8,god:2.2,legend:1.6};
{mw('pkSpawn',function(next,kind,o){const m=next(kind,o);if(m&&kind!=='guard'&&kind!=='duel')m.d.spd=PKSPD[m.tier]||108;return m})}
{mw('updBots',function(next,dt,...a){const r=next(dt,...a);try{if(!P.dead)for(const m of RT.mobs){if(!m.pkk||m.pkk==='guard'||m.dead||m.gone||!m.agg)continue;if(m.pkk==='duel'&&!m.fh)continue;
  const dp=D(m,P);m.pkr=(m.pkr==null?1.5:m.pkr)-dt;if(m.pkr>0||dp<70||dp>380)continue;m.pkr=PKRC[m.tier]||3.4;m.atkT=gt;m.fx=P.x<m.x?-1:1;
  const tx=P.x,ty=P.y,col=m.tier==='god'||m.tier==='legend'?'#ffd36a':'#ff5a3a',L=NXB.BSK[NXB.LINE(m.jb)]||NXB.BSK.novice,[nm,k,el]=L[RI(0,L.length-1)],C=VC[el]||VC.neu;
  txt(m.x,m.y-72,nm+'!!',col,1);tele(tx,ty,58,col,.7);
  RT.q.push({t:gt+.7,f:()=>{if(m.dead||m.gone)return;try{if(NXB.PROJ[k])vf({k,x:m.x,y:m.y-24,x2:tx,y2:ty-12,C,d:.25});else vf({k,x:tx,y:ty-12,r:60,col:C[1],C,d:.7,n:8})}catch(e){}
   if(!P.dead&&Math.hypot(P.x-tx,P.y-ty)<62){fx(tx,ty,70,col,.5);RT.shk=7;mobHit(m,1.25,true)}else{fx(tx,ty,50,'#888',.3);txt(P.x,P.y-60,'หลบได้!','#9cf')}}})}}catch(e){console.error(e)}return r})}
// ===== RIVAL: ผู้เล่นระดับตำนาน (เก่งกว่าผู้เล่น) โผล่มาแย่งบอส และไล่ฆ่าผู้เล่น =====
PKT.legend={n:'ตำนาน',c:'#ff5ad0',hp:3.5,atk:2.4};
const RIV={boss:.5,mini:.3,chip:.014,steal:.1};
function rivSpawn(B){const r=pkSpawn('red',{tier:'legend',lv:PL()+3});if(!r)return null;const a=Math.random()*6.28;r.x=cl(B.x+Math.cos(a)*320,40,MAPS[P.map].sz-40);r.y=cl(B.y+Math.sin(a)*320,40,MAPS[P.map].sz-40);
 r.rvB=B;r.km=Math.max(r.km||0,600);B.rival=r;ban('☠ '+r.d.n+' [ตำนาน] มาแย่ง '+B.d.n+'!');msg(r.d.n+' เก่งกว่าคุณ · จะฆ่าคุณแล้วชิงลาสต์ฮิต','#ff5ad0');fx(r.x,r.y,90,'#ff5ad0',.9);return r}
{mw('hurt',function(next,m,d,c,big,nk){if(!nk&&m&&!m.dead&&m.d&&(m.d.boss||m.d.mini)&&!m.rvChk&&!m.sum){m.rvChk=1;if(P.pkOn&&pkField()&&Math.random()<(m.d.boss?RIV.boss:RIV.mini))try{rivSpawn(m)}catch(e){console.error(e)}}return next(m,d,c,big,nk)})}
{mw('updBots',function(next,dt,...a){const res=next(dt,...a);try{for(const r of RT.mobs){const B=r.rvB;if(!B||r.dead||r.gone)continue;
  if(B.dead||B.gone){r.rvB=null;r.agg=1;continue}
  const db=Math.hypot(B.x-r.x,B.y-r.y);
  if(P.dead&&db>B.r+60){step(r,B.x,B.y,r.d.spd*dt);r.mv=true;r.fx=B.x<r.x?-1:1}
  if(db<B.r+90){r.rvC=(r.rvC||0)-dt;if(r.rvC<=0){r.rvC=.5;r.atkT=gt;const dm=Math.max(1,Math.round(B.mhp*RIV.chip*R(.8,1.2)));B.hp-=dm;B.hf=gt+.1;txt(B.x,B.y-28*(B.d.sz||1)-6,dm,'#ff5ad0',true);
    if(B.hp<=0||B.hp/B.mhp<RIV.steal&&Math.random()<.35)botKill({n:'☠ '+r.d.n,lv:r.lv,x:r.x,y:r.y},B)}}}}catch(e){console.error(e)}return res})}
