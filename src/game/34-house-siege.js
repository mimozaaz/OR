// ===== HOUSE + CASTLE SIEGE =====
let CSI=-1;
const FURN=[['fu_bed','เตียงขนสัตว์',{fur:12},6000,15,{hpPct:2},'bed'],['fu_table','โต๊ะไม้โอ๊ค',{leaf:15},4000,8,{hit:3},'table'],['fu_shelf','ชั้นหนังสือ',{leaf:10,herby:3},8000,10,{int:2},'shelf'],['fu_rack','ชั้นวางอาวุธ',{rore:8,coal:4},9000,10,{atk:8},'rack'],
 ['fu_lamp','โคมผลึก',{rmith:3},12000,8,{matkPct:2},'lamp'],['fu_rug','พรมขนสัตว์',{fur:8},5000,6,{flee:3},'rug'],['fu_plant','กระถางสมุนไพร',{herbr:6,herby:2},3000,6,{spPct:3},'plant'],['fu_fire','เตาผิง',{coal:10,rore:6},15000,14,{vit:2},'fire'],
 ['fu_paint','ภาพวาดทุ่งเอลดอร์',{herbw:2},10000,8,{dex:2},'paint'],['fu_aquar','ตู้ปลาหายาก',{f_gtil:2,f_squid:1},20000,12,{luk:3},'aquar'],['fu_altar','แท่นบูชาจันทรา',{nshard:3},25000,14,{matkPct:3},'altar'],
 ['fu_trophy','ถ้วยรางวัลอารีน่า',{HC:40},0,12,{atkPct:2},'trophy'],['fu_banner','ธงลอร์ดปราสาท',{CASTLE:1},50000,16,{hpPct:3,atkPct:2},'banner']];
const HLV=[{n:'บ้านไม้หลังเล็ก',p:30000,f:6,g:4},{n:'บ้านอิฐสองชั้น',p:150000,f:10,g:6},{n:'คฤหาสน์',p:500000,f:14,g:8}];
const HERBT={herbr:20,herby:40,herbw:70,herbb:110},HNEXT={herbr:'herby',herby:'herbw',herbw:'herbb',herbb:'herbb'};
const hComfort=()=>((P.house||{}).f||[]).reduce((a,id)=>a+(FURN.find(f=>f[0]===id)||[0,0,0,0,0])[4],0);
function furnB(){const o={};for(const id of((P.house||{}).f||[])){const f=FURN.find(x=>x[0]===id);if(f)for(const k in f[5])o[k]=(o[k]||0)+f[5][k]}return o}
const restOn=()=>P.rest&&Date.now()<P.rest.u;
// room drawing
function drawRoom(){const c=document.getElementById('roomcv');if(!c||!P.house)return;const g=c.getContext('2d'),W2=c.width,H2=c.height,lv=P.house.lv;g.imageSmoothingEnabled=false;
 g.fillStyle=['#6a4a32','#7a5a48','#5a4a6a'][lv];g.fillRect(0,0,W2,64);for(let x=0;x<W2;x+=22){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x,0,2,64)}g.fillStyle='#3a2a1a';g.fillRect(0,62,W2,4);
 for(let y=66;y<H2;y+=16)for(let x=0;x<W2;x+=32){g.fillStyle=((x/32+y/16)|0)%2?'#8a6a48':'#7a5c3e';g.fillRect(x+(y/16%2?16:0)-16,y,32,16)}
 g.fillStyle='rgba(255,230,160,.07)';g.fillRect(0,0,W2,H2);
 const wallS=[[40,14],[110,10],[190,14],[260,12]],floorS=[[60,128],[150,140],[240,126],[100,96],[200,98],[40,160],[270,160],[150,104],[120,168],[220,170]];let wi=0,fi=0;
 const R2=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x|0,y|0,w,h)};
 for(const id of P.house.f){const f=FURN.find(x=>x[0]===id);if(!f)continue;const t=f[6],wall=['shelf','rack','paint','banner'].includes(t);const s=wall?wallS[wi++%4]:floorS[fi++%floorS.length],x=s[0],y=s[1];
  if(t==='bed'){R2(x-26,y-14,52,24,'#5a3a22');R2(x-24,y-12,48,14,'#d8d0c0');R2(x-24,y-12,14,10,'#f0ece4');R2(x-10,y-6,34,10,'#8a3a3a')}
  else if(t==='table'){R2(x-18,y-10,36,8,'#8a5a2a');R2(x-16,y-2,4,12,'#5a3a1a');R2(x+12,y-2,4,12,'#5a3a1a');R2(x-4,y-16,8,6,'#e8e0c0')}
  else if(t==='shelf'){R2(x-18,y,36,40,'#5a3a1a');for(let k=0;k<3;k++){R2(x-16,y+3+k*12,32,9,'#3a2412');for(let b=0;b<5;b++)R2(x-15+b*6,y+4+k*12,5,8,['#a04040','#4060a0','#40a060','#c0a040','#8040a0'][(b+k)%5])}}
  else if(t==='rack'){R2(x-20,y+4,40,4,'#5a3a1a');R2(x-20,y+30,40,4,'#5a3a1a');R2(x-12,y,3,36,'#c8c8d0');R2(x-1,y-2,3,38,'#d8d8e0');R2(x+10,y+2,3,34,'#b8b8c0');R2(x-14,y+8,7,2,'#8a6a2a');R2(x-3,y+6,7,2,'#8a6a2a')}
  else if(t==='paint'){R2(x-18,y,36,28,'#c8a050');R2(x-15,y+3,30,22,'#7ab8e0');R2(x-15,y+15,30,10,'#5a9a4a');R2(x+4,y+6,6,6,'#fff0a0')}
  else if(t==='banner'){R2(x-1,y-4,2,44,'#8a6a2a');R2(x-12,y,24,34,'#8a1a1a');R2(x-12,y+34,8,6,'#8a1a1a');R2(x+4,y+34,8,6,'#8a1a1a');R2(x-5,y+10,10,10,'#ffd36a')}
  else if(t==='lamp'){R2(x-2,y-30,4,30,'#3a3a4a');R2(x-8,y-2,16,4,'#2a2a3a');g.globalAlpha=.35;g.fillStyle='#9ad8ff';g.beginPath();g.arc(x,y-34,16,0,7);g.fill();g.globalAlpha=1;R2(x-5,y-40,10,10,'#bfe8ff')}
  else if(t==='rug'){R2(x-30,y-8,60,16,'#8a5a3a');R2(x-26,y-5,52,10,'#b07a4a');R2(x-10,y-3,20,6,'#d8a060')}
  else if(t==='plant'){R2(x-8,y-6,16,12,'#8a4a2a');g.fillStyle='#4a9a3a';for(let k=0;k<5;k++){g.beginPath();g.ellipse(x-8+k*4,y-14-Math.abs(2-k)*-3,4,9,(k-2)*.4,0,7);g.fill()}}
  else if(t==='fire'){R2(x-22,y-30,44,36,'#6a6a72');R2(x-14,y-18,28,22,'#1a1210');R2(x-24,y-34,48,6,'#8a8a92');const fl=Math.sin(Date.now()/120)*2;R2(x-8,y-10-fl,16,12,'#ff7a2a');R2(x-4,y-14-fl,8,8,'#ffd36a')}
  else if(t==='aquar'){R2(x-22,y-26,44,30,'#3a2a1a');R2(x-20,y-24,40,24,'#3a7ab0');R2(x-10,y-16,8,4,'#f0c040');R2(x+4,y-10,8,4,'#6a5a9a');R2(x-20,y-4,40,4,'#d8c890')}
  else if(t==='altar'){R2(x-16,y-8,32,14,'#4a4a6a');R2(x-12,y-12,24,4,'#6a6a8a');g.globalAlpha=.5+Math.sin(Date.now()/300)*.2;R2(x-4,y-26,8,12,'#b8a8ff');g.globalAlpha=1}
  else if(t==='trophy'){R2(x-10,y-4,20,8,'#5a3a1a');R2(x-6,y-20,12,14,'#ffd36a');R2(x-10,y-18,4,6,'#ffd36a');R2(x+6,y-18,4,6,'#ffd36a');R2(x-2,y-6,4,4,'#c8a040')}}
 if(!P.house.f.length){g.fillStyle='rgba(255,255,255,.5)';g.font='12px Kanit,sans-serif';g.textAlign='center';g.fillText('บ้านยังว่างอยู่ ไปทำเฟอร์นิเจอร์ที่แท็บ "ช่างไม้"',W2/2,H2/2+20)}}
{const _r=refresh;refresh=function(){_r();if(RT.win==='house')drawRoom()}}
function hsTick(){if(gt>(RT.csd||0)){RT.csd=gt+60;csDaily()}if(P.rest&&!restOn()&&P.rest.on){P.rest.on=0;calc();msg('บัฟพักผ่อนหมดแล้ว','#aaa')}if(restOn()&&!P.rest.on){P.rest.on=1;calc()}
 if(RT.win==='house'&&(RT.tab||'room')==='garden'&&gt>(RT.hsR||0)){RT.hsR=gt+5;refresh()}}
// ---- siege ----
const CS=[{n:'ปราสาทเหยี่ยวเพลิง',lv:40,g:'กิลด์อสูรเหล็ก',c:'#ff8a4a'},{n:'ปราสาทจันทร์เงิน',lv:65,g:'กิลด์เงาราตรี',c:'#b8c8ff'},{n:'ปราสาทมังกรทมิฬ',lv:90,g:'กิลด์ราชันย์มังกร',c:'#c06aff'}];
const CS_DAY=2,CS_JOBS=['knight','wizard','hunter','priest','assassin','merch'].filter(j=>JOBSPR[j]&&JOBS[j]);
const csOwn=k=>!!(P.cs&&P.cs[k]&&P.cs[k].own);
const csAny=()=>CS.some((c,k)=>csOwn(k));
function csB(){const o={};CS.forEach((c,k)=>{if(csOwn(k)){o.atkPct=(o.atkPct||0)+3;o.matkPct=(o.matkPct||0)+3;o.hpPct=(o.hpPct||0)+3}});return o}
function csDaily_core(){P.cs=P.cs||{};const d=dToday();if(P.csDay===d)return;const first=!P.csDay;P.csDay=d;if(first)return;
 CS.forEach((c,k)=>{const s=P.cs[k];if(!s||!s.own)return;if(s.threat){s.own=false;s.threat=false;calc();ban('เสีย'+c.n+'!');msg(c.g+' ยึด'+c.n+'คืนไปแล้ว เพราะไม่ได้ป้องกัน','#f99');return}if(Math.random()<.35){s.threat=true;msg('⚔ '+c.g+' เตรียมบุก'+c.n+'! ไปป้องกันที่กองบัญชาการภายในวันนี้','#ff9a6a');ban(c.n+' ถูกท้าทาย!')}})}
function csMkDef(lv,i){const j=CS_JOBS[i%CS_JOBS.length],id='cs_'+j;if(!MB[id]||MB[id].lv!==lv)mb(id,'ทหาร'+JOBS[j].n,lv,'beast','#aaa',{spr:JOBSPR[j],hpM:1.6,atkM:1,defM:1.2,spd:80,aggro:1,drops:[]});return id}
function csStart_core(k,mode){const c=CS[k];if(!c||PL()<c.lv-15)return;if(mode==='atk'){if(dayUse('csDay2')>=CS_DAY)return;dayAdd('csDay2')}P.auto=false;enterMap(CSI,500,880);hideWin(true);
 const lv=c.lv,st={k,mode,lv,end:gt+(mode==='atk'?240:150),nw:gt+3,w:0};RT.cs=st;
 if(mode==='atk'){mb('cs_emp','เอ็มพีเรียม',lv,'blob','#ffd36a',{spr:'__none',hpM:9,atkM:0,defM:2.5,spd:0,aggro:0,drops:[]});const m=newMob('cs_emp');m.x=m.hx=500;m.y=m.hy=230;m.sum=1;m.emp=1;m.elite=0;m.atk=0;m.r=26;RT.mobs.push(m);st.emp=m;
  ban('บุก'+c.n+'!');msg('ทำลายเอ็มพีเรียม (คริสตัลทองบนสุด) ให้ได้ใน 4 นาที · ทหาร'+c.g+'จะมาเพิ่มเรื่อยๆ','#ffd36a')}
 else{st.hp=st.mhp=100;RT.nodes.push({nd:1,k:'EMP',x:500,y:230,rt:0,ph:0});ban('ป้องกัน'+c.n+'!');msg('ปกป้องเอ็มพีเรียมของคุณ 2.5 นาที · ศัตรูจะเดินไปตีคริสตัล ดึงมันมาสู้กับคุณ!','#ffd36a')}}
function csEnd_core(win){const s=RT.cs;if(!s)return;RT.cs=null;const c=CS[s.k];RT.mobs.forEach(m=>{if(m.csm&&!m.dead){m.dead=true;m.gone=1}});RT.nodes=(RT.nodes||[]).filter(n=>n.k!=='EMP');P.cs=P.cs||{};const st=P.cs[s.k]=P.cs[s.k]||{};
 if(win&&s.mode==='atk'){st.own=true;st.threat=false;st.col='';calc();ban('ยึด'+c.n+'สำเร็จ!');msg('คุณคือลอร์ดแห่ง'+c.n+'! รับรายได้รายวันที่กองบัญชาการ · บัฟลอร์ด ATK/MATK/HP +3%','#ffd36a');chest(P.x,P.y+40,c.lv,2);P.hc=(P.hc||0)+20}
 else if(win){st.threat=false;ban('ป้องกันสำเร็จ!');msg('ป้องกัน'+c.n+'ไว้ได้! +10 เหรียญวีรชน','#ffd36a');P.hc=(P.hc||0)+10;dropLoot('zeny',P.x,P.y+20,c.lv*300)}
 else if(s.mode==='def'){st.own=false;st.threat=false;calc();ban('เสีย'+c.n+'...');msg('เอ็มพีเรียมแตก '+c.g+' ยึดปราสาทคืนไปแล้ว','#f99')}
 else{ban('บุกไม่สำเร็จ');msg('ตีเอ็มพีเรียมไม่แตกทันเวลา ลองใหม่พรุ่งนี้หรือพาเพื่อนร่วมทีมมาช่วย','#f99')}save()}
function csTick_core(dt){const s=RT.cs;if(!s)return;if(P.map!==CSI){RT.cs=null;return}if(P.dead)return;
 if(gt>s.end){csEnd(s.mode==='def');return}
 if(gt>s.nw&&RT.mobs.filter(m=>m.csm&&!m.dead).length<(s.mode==='atk'?10:14)){s.nw=gt+(s.mode==='atk'?18:12);s.w++;const n=s.mode==='atk'?5:6;
  for(let i=0;i<n;i++){const id=csMkDef(s.lv,i+s.w),m=newMob(id);if(s.mode==='atk'){m.x=R(380,620);m.y=R(260,420)}else{m.x=R(300,700);m.y=R(900,970)}m.hx=s.mode==='atk'?m.x:500;m.hy=s.mode==='atk'?m.y:260;m.sum=1;m.csm=1;m.elite=0;m.agg=s.mode==='atk'?0:0;RT.mobs.push(m);loadMon(m.d.spr)}
  msg((s.mode==='atk'?'ทหารป้องกันระลอก ':'ศัตรูระลอก ')+s.w+' มาแล้ว!','#ffb08a')}
 if(s.mode==='atk'){if(s.emp&&s.emp.dead)csEnd(true);return}
 for(const m of RT.mobs){if(!m.csm||m.dead||m.agg)continue;const d=Math.hypot(m.x-500,m.y-240);if(d>50){step(m,500,240,m.d.spd*dt);m.fx=m.x>500?-1:1;m.mv=true}else{s.hp-=dt*.6;if(Math.random()<dt*.8){fx(500,230,30,'#ff6a3a',.25)}}}
 if(s.hp<=0)csEnd(false)}
function csCollect(k){const s=P.cs&&P.cs[k];if(!s||!s.own||s.col===dToday())return;s.col=dToday();const c=CS[k];P.z+=c.lv*500;P.hc=(P.hc||0)+8;msg('เก็บรายได้'+c.n+': +'+fmt(c.lv*500)+' z +8 เหรียญวีรชน','#ffd36a');if(Math.random()<.4){hideWin(true);chest(P.x,P.y+40,c.lv,1)}save();refresh()}
// draw emperium
{const _pc=pixC;pixC=function(o,x,y,s){if(o&&o.emp)return drawEmp(x,y,o.hp/o.mhp);return _pc.apply(this,arguments)}}
function drawEmp(x,y,f){const b=Math.sin(gt*2)*3;cx.globalAlpha=.3;el(x,y,30,10,'#000');cx.globalAlpha=1;cx.fillStyle='#5a4a3a';cx.fillRect(x-22,y-8,44,10);cx.fillStyle='#8a7a6a';cx.fillRect(x-18,y-12,36,6);
 const g=cx.createLinearGradient(x,y-70+b,x,y-14+b);g.addColorStop(0,'#fff6c0');g.addColorStop(1,'#d8a020');cx.fillStyle=g;cx.beginPath();cx.moveTo(x,y-72+b);cx.lineTo(x+16,y-42+b);cx.lineTo(x,y-14+b);cx.lineTo(x-16,y-42+b);cx.closePath();cx.fill();
 cx.globalAlpha=.25+Math.sin(gt*3)*.1;cx.fillStyle='#ffe08a';cx.beginPath();cx.arc(x,y-42+b,30,0,7);cx.fill();cx.globalAlpha=1;if(f<1){cx.fillStyle='#000';cx.fillRect(x-24,y+8,48,5);cx.fillStyle='#ffd36a';cx.fillRect(x-23,y+9,46*Math.max(0,f),3)}}
{const _dn=drawNode;drawNode=function(n){if(n.k!=='EMP')return _dn(n);const s=RT.cs;drawEmp(n.x,n.y,s?s.hp/s.mhp:1);if(s)ptxt(n.x,n.y+26,'เอ็มพีเรียมของคุณ '+Math.ceil(s.hp)+'%','#ffd36a','600 11px Kanit,sans-serif')}}
{const _gt=gatherTick;gatherTick=function(dt,M){if(RT.gn&&RT.gn.k==='EMP')RT.gn=null;return _gt.apply(this,arguments)}}
{mw('updBots',function(_ub,dt,M){hsTick();csTick(dt);_ub(dt,M)})}
{mw('die',function(_die){_die();if(P.dead&&RT.cs){const s=RT.cs;RT.cs=null;RT.mobs.forEach(m=>{if(m.csm&&!m.dead){m.dead=true;m.gone=1}});if(s.mode==='def'){const st=(P.cs||{})[s.k];if(st){st.own=false;st.threat=false;calc()}msg('คุณล้ม ปราสาทถูกยึดคืน','#f99')}else msg('บุกปราสาทล้มเหลว','#f99')}})}
// windows
WIN.house=()=>{const H=P.house;if(!H)return['นายหน้าบ้าน',`<p class="sub">ซื้อบ้านของตัวเอง แต่งด้วยเฟอร์นิเจอร์ที่ให้สเตตัสถาวร · นอนพักรับบัฟ EXP · ปลูกสมุนไพรไว้ทำยาเอง (โตแม้ปิดเกม)</p>`+row(HLV[0].n,`วางเฟอร์นิเจอร์ได้ ${HLV[0].f} ชิ้น · แปลงผัก ${HLV[0].g} แปลง`,`<button data-a="hsbuy" ${P.z>=HLV[0].p?'':'disabled'}>ซื้อ<br>${fmt(HLV[0].p)} z</button>`)];
 const L=HLV[H.lv],tb=['room','craft','garden'].includes(RT.tab)?RT.tab:'room';let h=tabs([['room','ห้อง ('+H.f.length+'/'+L.f+')'],['craft','ช่างไม้'],['garden','แปลงสมุนไพร']],tb);
 if(tb==='room'){const B=furnB(),cf=hComfort();h+=`<canvas id="roomcv" width="320" height="190" style="width:100%;max-width:420px;image-rendering:pixelated;border-radius:8px;border:1px solid #5a4a2a;display:block;margin:4px auto"></canvas>`;
  h+=`<p class="sub">${L.n} · ความสบาย <b>${cf}</b> · โบนัสเฟอร์นิเจอร์: ${Object.keys(B).length?bonusTxt(B):'-'}</p>`;
  h+=H.f.includes('fu_bed')?`<button class="wide" data-a="hsrest">${restOn()?'กำลังได้บัฟพักผ่อน EXP +'+P.rest.x+'% (เหลือ '+Math.ceil((P.rest.u-Date.now())/60000)+' นาที) · นอนต่อ':'🛏 นอนพัก: EXP +'+Math.min(25,5+Math.floor(cf/8))+'% นาน 40 นาที'}</button>`:'<p class="empty">วางเตียงก่อนถึงจะนอนพักรับบัฟ EXP ได้</p>';
  h+=H.f.map((id,i)=>{const f=FURN.find(x=>x[0]===id);return row(f[1],'ความสบาย +'+f[4]+' · '+bonusTxt(f[5]),`<button data-a="hsrm" data-v="${i}">เก็บ</button>`)}).join('');
  const st=(P.furn||[]).filter(id=>true);if(st.length)h+='<h4>ในโกดัง</h4>'+st.map((id,i)=>{const f=FURN.find(x=>x[0]===id);return row(f[1],'ความสบาย +'+f[4]+' · '+bonusTxt(f[5]),`<button data-a="hspl" data-v="${i}" ${H.f.length<L.f?'':'disabled'}>วาง</button>`)}).join('');
  if(H.lv<HLV.length-1){const n=HLV[H.lv+1];h+=row('ขยายเป็น '+n.n,`วางได้ ${n.f} ชิ้น · แปลง ${n.g} แปลง`,`<button data-a="hsup" ${P.z>=n.p?'':'disabled'}>${fmt(n.p)} z</button>`)}}
 if(tb==='craft'){h+='<p class="sub">ทำเฟอร์นิเจอร์จากวัตถุดิบที่ดรอป เก็บ หรือตกได้ · วางในบ้านเพื่อรับสเตตัสถาวร</p>'+FURN.map((f,i)=>{const[id,n,mat,z,cf,b]=f;const own=(H.f.includes(id)||(P.furn||[]).includes(id));
  const ok=Object.entries(mat).every(([k,q])=>k==='HC'?(P.hc||0)>=q:k==='CASTLE'?csAny():cnt(k)>=q)&&P.z>=z;
  const need=Object.entries(mat).map(([k,q])=>k==='HC'?`<span style="color:${(P.hc||0)>=q?'#bfe8a0':'#f99'}">เหรียญวีรชน ${P.hc||0}/${q}</span>`:k==='CASTLE'?`<span style="color:${csAny()?'#bfe8a0':'#f99'}">ต้องเป็นลอร์ดปราสาท</span>`:`<span style="color:${cnt(k)>=q?'#bfe8a0':'#f99'}">${IT[k]?IT[k].n:k} ${cnt(k)}/${q}</span>`).join(' ');
  return row(n+` <span class="lv">สบาย +${cf}</span>`,bonusTxt(b)+'<br>'+need+(z?` · ${fmt(z)} z`:''),own?'<em>มีแล้ว</em>':`<button data-a="hscr" data-v="${i}" ${ok?'':'disabled'}>ทำ</button>`)}).join('')}
 if(tb==='garden'){const G=H.g=H.g||[];h+='<p class="sub">ปลูกสมุนไพรที่มีอยู่ 1 ต้น → เก็บได้ 3-5 ต้น (มีโอกาสได้ขั้นสูงกว่า) · โตตามเวลาจริงแม้ปิดเกม</p>';
  for(let i=0;i<L.g;i++){const p=G[i];if(p){const left=p.t-Date.now();h+=row(icI(p.h)+IT[p.h].n,left>0?'โตอีก '+Math.ceil(left/60000)+' นาที':'<b style="color:#7af08a">พร้อมเก็บ!</b>',left>0?'':`<button data-a="hsharv" data-v="${i}">เก็บ</button>`)}
   else h+=row('แปลงที่ '+(i+1)+' (ว่าง)','เลือกสมุนไพรที่จะปลูก',Object.keys(HERBT).map(k=>`<button data-a="hsplant" data-v="${i},${k}" ${cnt(k)>0?'':'disabled'}>${IT[k].n.replace('สมุนไพร','')}<br>${HERBT[k]}น.</button>`).join(''))}}
 return['บ้านของ '+P.name,h]};
WIN.siege=()=>{csDaily();const u=dayUse('csDay2');let h=`<p class="sub">บุกยึดปราสาทของกิลด์บอท: ฝ่าทหารแล้วทำลายเอ็มพีเรียมใน 4 นาที · บุกได้วันละ ${CS_DAY} ครั้ง (เหลือ ${Math.max(0,CS_DAY-u)}) · เป็นลอร์ดได้บัฟ ATK/MATK/HP +3% ต่อปราสาท + รายได้รายวัน · กิลด์บอทอาจบุกคืน ต้องมาป้องกันภายในวันนั้น ไม่งั้นเสียปราสาท</p>`;
 h+=CS.map((c,k)=>{const s=(P.cs||{})[k]||{},own=s.own;let btn;
  if(own&&s.threat)btn=`<button data-a="csdef" data-v="${k}">ป้องกัน!</button>`;else if(own)btn=`<button data-a="cscol" data-v="${k}" ${s.col===dToday()?'disabled':''}>${s.col===dToday()?'เก็บแล้ว':'เก็บรายได้'}</button>`;else btn=`<button data-a="csatk" data-v="${k}" ${PL()>=c.lv-15&&u<CS_DAY?'':'disabled'}>บุก</button>`;
  return row(`<span style="color:${c.c}">${c.n}</span> <span class="lv">Lv ${c.lv}</span>`,(own?(s.threat?'<b style="color:#ff9a6a">⚔ กำลังถูกท้าทาย! ป้องกันภายในวันนี้</b>':'<b style="color:#7af08a">คุณคือลอร์ด</b> · รายได้ '+fmt(c.lv*500)+' z/วัน'):'ครอบครองโดย '+c.g)+` · แนะนำ Lv ${c.lv}+ (เข้าได้ที่ ${c.lv-15})`,btn)}).join('');
 return['กองบัญชาการสงคราม',h]};
{mw('act',function(_a,a,v){
 if(a==='hsbuy'){if(P.house||P.z<HLV[0].p)return;P.z-=HLV[0].p;P.house={lv:0,f:[],g:[]};P.furn=[];ban('ได้บ้านหลังแรก!');save();refresh();return}
 if(a==='hsup'){const n=HLV[P.house.lv+1];if(!n||P.z<n.p)return;P.z-=n.p;P.house.lv++;ban('ขยายเป็น '+n.n+'!');save();refresh();return}
 if(a==='hscr'){const[id,n,mat,z]=FURN[+v];if(P.house.f.includes(id)||(P.furn||[]).includes(id))return;if(!Object.entries(mat).every(([k,q])=>k==='HC'?(P.hc||0)>=q:k==='CASTLE'?csAny():cnt(k)>=q)||P.z<z)return;
  for(const[k,q]of Object.entries(mat)){if(k==='HC')P.hc-=q;else if(k!=='CASTLE')decId(k,q)}P.z-=z;P.furn=P.furn||[];if(P.house.f.length<HLV[P.house.lv].f){P.house.f.push(id);calc();msg('ทำ '+n+' แล้ว วางในบ้านให้เลย','#ffd36a')}else{P.furn.push(id);msg('ทำ '+n+' แล้ว (เก็บในโกดัง บ้านเต็ม)','#ffd36a')}save();refresh();return}
 if(a==='hsrm'){const id=P.house.f.splice(+v,1)[0];if(id){(P.furn=P.furn||[]).push(id);calc()}save();refresh();return}
 if(a==='hspl'){if(P.house.f.length>=HLV[P.house.lv].f)return;const id=(P.furn||[]).splice(+v,1)[0];if(id){P.house.f.push(id);calc()}save();refresh();return}
 if(a==='hsrest'){if(!P.house.f.includes('fu_bed'))return;const x=Math.min(25,5+Math.floor(hComfort()/8));P.rest={u:Date.now()+2400e3,x,on:0};P.hp=S.maxhp;P.sp=S.maxsp;calc();msg('นอนพักเต็มอิ่ม! EXP +'+x+'% 40 นาที · HP/SP เต็ม','#ffd36a');save();refresh();return}
 if(a==='hsplant'){const[i,k]=v.split(',');const G=P.house.g=P.house.g||[];if(G[+i]||cnt(k)<1)return;decId(k,1);G[+i]={h:k,t:Date.now()+HERBT[k]*60000};save();refresh();return}
 if(a==='hsharv'){const G=P.house.g,p=G[+v];if(!p||p.t>Date.now())return;const n=RI(3,5);addItem(p.h,n);let ex='';if(Math.random()<.3&&HNEXT[p.h]!==p.h){addItem(HNEXT[p.h],1);ex=' + '+IT[HNEXT[p.h]].n+' 1'}G[+v]=null;msg('เก็บ '+IT[p.h].n+' '+n+' ต้น'+ex,'#bfe8a0');save();refresh();return}
 if(a==='csatk'){csStart(+v,'atk');return}
 if(a==='csdef'){csStart(+v,'def');return}
 if(a==='cscol'){csCollect(+v);return}
 return _a(a,v)})}
NPC.push({n:'นายหน้าบ้าน',a:'house',x:700,y:900,c:'#5a4a3a',h:'#8a6a4a'},{n:'กองบัญชาการสงคราม',a:'siege',x:600,y:300,c:'#6a2a2a',h:'#c8c8c8'});NJ.house='merch';NJ.siege='knight';
TITLES.push({id:'t_lord',n:'ลอร์ดแห่งปราสาท',d:'ครอบครองปราสาทได้ 1 แห่ง',c:()=>csAny(),b:{hpPct:4,def:5}},{id:'t_home',n:'นักแต่งบ้าน',d:'ความสบายในบ้านถึง 80',c:()=>hComfort()>=80,b:{vit:3,spPct:5}});

