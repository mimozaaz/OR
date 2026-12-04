// ===== ENDGAME: อีเวนต์บุกแดน + กระดานอันดับ · สงครามกิลด์ Lv120/145 · ดันเจี้ยนเรด =====

// ---------- อีเวนต์โลก: บุกแดน + กระดานอันดับสด ----------
const INV={waves:3,gap:12,dur:300,bossChance:.4};
function wevRank(E){const L=[{n:P.name||'คุณ',v:E.pd||0,me:1}];for(const b of RT.bots)if(b.ev)L.push({n:b.n,v:b.wd||0});return L.sort((a,b)=>b.v-a.v)}
function nearestMB(f,lv){return Object.keys(MB).filter(id=>f(MB[id])&&!MB[id].n2).sort((a,b)=>Math.abs(MB[a].lv-lv)-Math.abs(MB[b].lv-lv))[0]}
{mw('wevStart',function(next,k,M){if(k==='boss'&&Math.random()<INV.bossChance)k='inv';if(k!=='inv')return next(k,M);
  RT.wev={k:'inv',w:0,nt:gt+3,end:gt+INV.dur,pd:0,bd:0,M,map:P.map,lv:Math.max(PL(),parseInt(M.lv)||1)};
  const nb=RI(4,6);for(let i=0;i<nb;i++){const a=R(0,6.28),b=mkEvBot(P.x+Math.cos(a)*170,P.y+Math.sin(a)*120);b.lv=Math.min(150,Math.max(b.lv,RT.wev.lv+RI(-3,6)));RT.bots.push(b);fx(b.x,b.y,40,'#9ad8ff',.6)}
  ban('อีเวนต์โลก: กองทัพมอนบุกแดน!');msg('มอน '+INV.waves+' ระลอก แล้วแม่ทัพใหญ่จะออกมา · นักผจญภัย '+nb+' คนมาช่วย · ทำแต้มให้ติดอันดับ!','#ff9a6a');RT.shk=8})}
function invTick(dt){const E=RT.wev;if(!E||E.k!=='inv')return;if(P.map!==E.map){wevEnd(false,true);return}if(gt>E.end){wevEnd(false);return}
 if(E.gen){if(E.gen.dead||E.gen.gone)wevEnd(true);return}
 const alive=RT.mobs.filter(m=>m.inv&&!m.dead&&!m.gone).length;if(gt<E.nt||alive>3)return;
 if(E.w<INV.waves){E.w++;E.nt=gt+INV.gap;const pool=mapPool(E.M),n=8+E.w*3;
  for(let i=0;i<n;i++){const m=spawnAround(pool[RI(0,pool.length-1)],220,420);m.inv=1;m.agg=1;m.hx=null;m.hp=m.mhp=Math.round(m.mhp*3.5);m.atk=Math.round(m.atk*1.3)}
  if(E.w===INV.waves){const c=spawnAround(nearestMB(d=>d.mini,E.lv),200,320);c.inv=1;c.agg=1;c.hx=null;msg('แม่ทัพ '+c.d.n+' นำระลอกสุดท้าย!','#ffb08a')}
  ban('ระลอก '+E.w+'/'+INV.waves+'!');return}
 if(!alive){const g=spawnAround(nearestMB(d=>d.boss,E.lv),200,300);g.inv=1;g.agg=1;g.hx=null;E.gen=g;E.end=Math.max(E.end,gt+150);ban('แม่ทัพใหญ่ '+g.d.n+' ปรากฏตัว!');RT.shk=12}}
{mw('wevEnd',function(next,win,left){const E=RT.wev;if(!E||E.k!=='inv')return next(win,left);
  const rk=wevRank(E),pos=rk.findIndex(r=>r.me)+1;RT.bots=RT.bots.filter(b=>!b.ev);RT.mobs.forEach(m=>{if(m.inv&&!m.dead)m.gone=1});RT.wev=null;if(left)return;
  if(!win){msg('กองทัพมอนถอยทัพไปแล้ว...','#aaa');return}
  if(E.pd>0){const tier=pos===1?3:pos<=3?2:1,hc=pos===1?15:pos<=3?8:3;chest(P.x,P.y+30,E.lv,tier);P.hc=(P.hc||0)+hc;gain(Math.round(expNext(P.blv)*(pos===1?.12:.06)),Math.round(jobNext(P.jlv,JOBS[P.job].t)*.05));
   ban('ป้องกันแดนสำเร็จ! อันดับ '+pos+'/'+rk.length);msg((pos===1?'คุณคืออันดับ 1! ':'')+'ได้หีบรางวัล + '+hc+' เหรียญวีรชน','#ffd36a')}
  else{ban('ป้องกันแดนสำเร็จ');msg('คุณไม่ได้ช่วยตี เลยไม่ได้รางวัล','#aaa')}save()})}
{mw('drawFun',function(next,...a){const r=next(...a);try{const E=RT.wev;if(E&&(E.k==='boss'||E.k==='inv')&&P.map===E.map){const L=wevRank(E).slice(0,6),tot=L.reduce((s,x)=>s+x.v,0)||1,w=150,x0=8,y0=H*.19;
   cx.save();cx.globalAlpha=.82;cx.fillStyle='#120c18';cx.fillRect(x0,y0,w,22+L.length*15);cx.globalAlpha=1;cx.textAlign='left';cx.font='bold 11px sans-serif';
   cx.fillStyle='#ffd36a';cx.fillText((E.k==='inv'?(E.gen?'แม่ทัพใหญ่':'ระลอก '+E.w+'/'+INV.waves):'บอสโลก')+' · '+Math.max(0,Math.ceil(E.end-gt))+'วิ',x0+6,y0+14);
   L.forEach((e,i)=>{cx.fillStyle=e.me?'#ffd36a':'#d8d0e0';cx.fillText((i+1)+'. '+String(e.n).slice(0,12),x0+6,y0+30+i*15);cx.textAlign='right';cx.fillText(Math.round(e.v/tot*100)+'%',x0+w-6,y0+30+i*15);cx.textAlign='left'});cx.restore()}}catch(e){console.error(e)}return r})}

// ---------- สงครามกิลด์: ปราสาท Lv120/145 · ทหารฝั่งเรา · แชมเปี้ยนกิลด์ศัตรู · กิลด์บอทผลัดกันยึด ----------
CS.push({n:'ปราสาทเถ้าอัคคี',lv:120,g:'กิลด์สุริยันดำ',c:'#ff6a3a'},{n:'ปราสาทบัลลังก์อเวจี',lv:145,g:'กิลด์ราชาเงา',c:'#ff4ad0'});
const CSW={empTtk:75,champMax:2}; // เอ็มพีเรียม: วินาทีที่ผู้เล่นตีคนเดียวจนแตก
const CS_G=['กิลด์อสูรเหล็ก','กิลด์เงาราตรี','กิลด์ราชันย์มังกร','กิลด์สุริยันดำ','กิลด์ราชาเงา','กิลด์พยัคฆ์คราม','กิลด์ดาบอัสดง'];
function csApplyG(){const g=P.csG||{};CS.forEach((c,k)=>{if(g[k])c.g=g[k]})}
{mw('csDaily',function(next,...a){const fresh=P.csDay!==dToday();csApplyG();const r=next(...a);
  if(fresh&&P.csDay){const k=RI(0,CS.length-1);if(!csOwn(k)){const o=CS[k].g,L=CS_G.filter(x=>x!==o),ng=L[RI(0,L.length-1)];P.csG=P.csG||{};P.csG[k]=ng;CS[k].g=ng;msg('ข่าวสงคราม: '+ng+' ยึด'+CS[k].n+'จาก'+o+'!','#ffb08a')}}return r})}
{mw('csStart',function(next,k,mode){const r=next(k,mode),s=RT.cs;if(!s||s.al)return r;s.al=1;const c=CS[k],nb=mode==='atk'?3:4;
  for(let i=0;i<nb;i++){const b=mkEvBot(P.x+R(-90,90),P.y+R(-50,50));b.csA=1;b.lv=Math.min(150,Math.max(c.lv,PL())+RI(-4,4));b.n=b.n+' ⚑';RT.bots.push(b);fx(b.x,b.y,40,'#9ad8ff',.6)}
  if(s.emp){const hp=Math.round(pkDps()*CSW.empTtk);if(hp>s.emp.mhp)s.emp.hp=s.emp.mhp=hp}
  msg('สมาชิกกิลด์ของคุณ '+nb+' คนมาร่วมรบ!','#9ad8ff');return r})}
{mw('csTick',function(next,dt){const s=RT.cs,w0=s&&s.w,r=next(dt),t=RT.cs;
  if(t&&t===s&&t.w!==w0&&t.w%2===1&&RT.mobs.filter(m=>m.csm&&m.pkk&&!m.dead&&!m.gone).length<CSW.champMax){const c=CS[t.k],tier=c.lv>=100?'god':c.lv>=60?'strong':'normal',m=pkSpawn('red',{tier,lv:Math.max(c.lv,PL()-2)});
   if(m){m.csm=1;m.agg=1;m.d.n='['+c.g+'] '+m.d.n;ban('แชมเปี้ยน'+c.g+'บุก!');msg(m.d.n+' ('+JOBS[m.jb].n+') ล่าตัวคุณ!','#ff8a6a')}}return r})}
{mw('csEnd',function(next,...a){RT.bots=RT.bots.filter(b=>!b.csA);return next(...a)})}

// ---------- ดันเจี้ยนเรด: ทีมบอท 3 คน · บอส 3 เฟส ----------
DGS.push({n:'ป้อมราชันย์เถ้า [เรด]',lv:110,min:100,c:'#ff6a3a',raid:1},{n:'บัลลังก์อเวจีนิรันดร์ [เรด]',lv:135,min:125,c:'#ff4ad0',raid:1});
const RAID={hpX:4,mobX:2.5,p2:.7,p3:.4,p4:.15,nukeCd:8,nukeT:2.6,nukeDmg:.65};
{mw('dgSpawnRoom',function(next,...a){const r=next(...a),d=RT.dg;if(!d||!DGS[d.k].raid)return r;
  if(!d.al){d.al=1;for(let i=0;i<3;i++){const b=mkEvBot(P.x+R(-70,70),P.y+R(20,70));b.rdA=1;b.lv=Math.min(150,PL()+RI(-3,4));RT.bots.push(b)}msg('ทีมเรด 3 คนเข้าร่วม!','#9ad8ff')}
  if(d.room<4)RT.mobs.forEach(m=>{if(m.dgm&&!m.rdS){m.rdS=1;m.hp=m.mhp=Math.round(m.mhp*RAID.mobX)}});
  if(d.room===4){const B=RT.mobs.find(m=>m.dgm&&m.d.boss&&!m.raid);if(B){B.raid=1;B.ph=1;B.hp=B.mhp=Math.round(B.mhp/.55*RAID.hpX);ban('บอสเรด: '+B.d.n)}}return r})}
function raidTick(){const d=RT.dg;if(!d||!DGS[d.k].raid||P.map!==DGI)return;const B=RT.mobs.find(m=>m.raid&&!m.dead&&!m.gone);if(!B)return;const f=B.hp/B.mhp;
 if(B.shield){B.hp=Math.max(B.hp,B.shHp);if(!RT.mobs.some(m=>m.rg&&!m.dead&&!m.gone)){B.shield=0;fx(B.x,B.y,90,'#9ad8ff',.6);msg('โล่แตก! ตีบอสต่อ','#ffd36a')}return}
 if(B.ph===1&&f<RAID.p2){B.ph=2;B.shield=1;B.shHp=B.hp;ban('เฟส 2: '+B.d.n+' เรียกองครักษ์!');msg('บอสมีโล่ ทำลายองครักษ์ 6 ตัวก่อน','#ffb08a');const pool=twPool(DGS[d.k].lv);
  for(let i=0;i<6;i++){const m=spawnAround(pool[RI(0,pool.length-1)],140,260);m.dgm=1;m.agg=1;m.rg=1;m.hp=m.mhp=Math.round(m.mhp*2)}return}
 if(B.ph===2&&f<RAID.p3){B.ph=3;B.nk=gt+2;ban('เฟส 3: ระเบิดทำลายล้าง!');msg('วงแดงใหญ่ = ตาย · วิ่งเข้าวงเขียวให้ทัน','#ff8a6a')}
 if(B.ph===3&&f<RAID.p4){B.ph=4;B.atk=Math.round(B.atk*1.5);B.d=Object.assign({},B.d,{spd:(B.d.spd||60)*1.4});ban('เฟสสุดท้าย: '+B.d.n+' คลั่ง!');RT.shk=12}
 if(B.ph>=3&&gt>B.nk){B.nk=gt+RAID.nukeCd*(B.ph===4?.75:1);const sz=MAPS[P.map].sz,safe=[0,1].map(()=>({x:cl(P.x+R(-240,240),80,sz-80),y:cl(P.y+R(-180,180),80,sz-80)}));
  tele(P.x,P.y,330,'#ff3a2a',RAID.nukeT);safe.forEach(s=>tele(s.x,s.y,62,'#6aff8a',RAID.nukeT));txt(B.x,B.y-80,'ทำลายล้าง!!','#ff5a3a',1);
  RT.q.push({t:gt+RAID.nukeT,f:()=>{if(RT.dg!==d||B.dead)return;RT.shk=14;fx(P.x,P.y,320,'#ff3a2a',.6);
   if(!P.dead&&!safe.some(s=>Math.hypot(P.x-s.x,P.y-s.y)<64)){const dm=Math.round(S.maxhp*RAID.nukeDmg);P.hp-=dm;RT.hitT=gt;txt(P.x,P.y-60,dm,'#f66');if(P.hp<=0)die()}else txt(P.x,P.y-60,'รอด!','#6aff8a')}})}}
{mw('dgTick',function(next,dt){const d=RT.dg,r=next(dt);if(d&&DGS[d.k].raid&&!RT.dg&&d.room>=5){const lv=DGS[d.k].lv;P.hc=(P.hc||0)+30;chest(P.x-60,P.y+30,lv,3);msg('โบนัสเรด: +30 เหรียญวีรชน + หีบใหญ่พิเศษ','#ffd36a');save()}return r})}

// ---------- hook รวม ----------
{mw('hurt',function(next,m,d,...a){if(m&&m.shield){if(!m.shT||gt-m.shT>.6){m.shT=gt;txt(m.x,m.y-50,'โล่!','#9ad8ff')}return}
  if(m&&m.inv&&RT.wev&&RT.wev.k==='inv'&&d>0)RT.wev.pd+=d;return next(m,d,...a)})}
{mw('updBots',function(next,dt,...a){const r=next(dt,...a);try{invTick(dt);raidTick()}catch(e){console.error(e)}return r})}
