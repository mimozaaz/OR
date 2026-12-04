// ===== WEATHER + DUNGEON + ARENA =====
let DGI=-1,ARI=-1;
const WX={clear:{n:'ฟ้าใส',d:'ปกติ'},rain:{n:'ฝนตก',b:{matkPct:8},d:'MATK +8% · ปลาหายากมาบ่อยขึ้น'},storm:{n:'พายุฝนฟ้าคะนอง',b:{crit:5},d:'คริ +5 · ฟ้าผ่าสุ่ม (หลบวงเหลือง ผ่าโดนมอนด้วย) · มอนทองคำโผล่บ่อย · ปลาหายากมาบ่อยขึ้น'},snow:{n:'หิมะตก',b:{def:10,spd:-10},d:'DEF +10 · เดินช้าลง 10%'},sand:{n:'พายุทราย',b:{flee:10,hit:-8},d:'หลบหลีก +10 · แม่นยำ -8'},ash:{n:'ฝนเถ้าถ่าน',b:{atkPct:8,hpPct:-5},d:'ATK +8% · HP สูงสุด -5%'},fog:{n:'หมอกหนา',b:{flee:12,hit:-6},d:'หลบหลีก +12 · มอนทองคำโผล่บ่อย'}};
function wxTable(M){const n=M.n;if(M.town||M.tower||n.includes('ถ้ำ'))return null;if(n.includes('ทะเลทราย'))return{clear:2,sand:3,storm:.5};if(n.includes('หิมะ'))return{clear:1,snow:4};if(n.includes('อัคนี'))return{clear:1,ash:4};if(n.includes('ชายฝั่ง'))return{clear:2,rain:2,storm:2};if(n.includes('สุสาน')||n.includes('อเวจี'))return{clear:1,fog:3,storm:1};return{clear:3,rain:2,fog:1,storm:.7}}
function wxRoll(M,keep){const T=wxTable(M);if(!T){RT.wx=null;return}if(keep&&RT.wx&&T[RT.wx.k]&&Math.random()<.6)return;let s=Object.values(T).reduce((a,b)=>a+b,0)*Math.random(),k='clear';for(const[kk,w]of Object.entries(T)){s-=w;if(s<=0){k=kk;break}}
 const old=RT.wx&&RT.wx.k;RT.wx={k,t:gt+R(180,360),lt:gt+R(3,6),et:gt+R(40,80)};RT.wxp=null;calc();if(k!==old&&k!=='clear'){ban('สภาพอากาศ: '+WX[k].n);msg(WX[k].n+' — '+WX[k].d,'#bfe8ff')}else if(k!==old&&old)msg('ฟ้าเปิดแล้ว','#bfe8ff')}
function wxTick(dt,M){const w=RT.wx;if(!w)return;if(gt>w.t){wxRoll(M,false);return}if(P.dead||M.town)return;
 if(w.k==='storm'&&gt>w.lt){w.lt=gt+R(2.5,5.5);const a=R(0,6.28),r=R(0,280),x=cl(P.x+Math.cos(a)*r,40,M.sz-40),y=cl(P.y+Math.sin(a)*r,40,M.sz-40);tele(x,y,58,'#ffff8a',1.1);
  RT.q.push({t:gt+1.1,f:()=>{RT.wxF=gt;fx(x,y,70,'#ffffb0',.4);burst(x,y-10,'holy',16);RT.shk=Math.max(RT.shk,8);if(!P.dead&&Math.hypot(P.x-x,P.y-y)<62){const d=Math.round(S.maxhp*.15);P.hp-=d;RT.hitT=gt;txt(P.x,P.y-60,d,'#ff6');if(P.hp<=0)die()}for(const m of RT.mobs)if(!m.dead&&Math.hypot(m.x-x,m.y-y)<62)hurt(m,Math.max(1,Math.round(m.mhp*(m.d.boss||m.d.mini?.03:.3))),'#ffff8a',false,true)}})}
 if((w.k==='storm'||w.k==='fog')&&gt>w.et){w.et=gt+R(60,110);const pool=mapPool(M);if(pool.length&&Math.random()<.6){const m=spawnAround(pool[RI(0,pool.length-1)],260,420);m.elite=1;m.hp=m.mhp=m.mhp*4;m.exp*=5;m.agg=0;msg('มีมอนทองคำโผล่มาท่ามกลาง'+WX[w.k].n+'!','#ffd36a')}}}
function drawWx(M){const w=RT.wx;if(!w||w.k==='clear')return;const k=w.k,eco=P.eco,n0={rain:90,storm:140,snow:70,sand:50,ash:60,fog:4}[k]*(eco?.5:1);
 if(!RT.wxp||RT.wxp.k!==k){RT.wxp={k,a:Array.from({length:n0},()=>({x:Math.random()*W,y:Math.random()*H,s:R(.6,1.4),p:R(0,6)}))}}
 const tint={rain:'rgba(30,50,80,.16)',storm:'rgba(15,20,45,.3)',snow:'rgba(220,235,255,.1)',sand:'rgba(200,150,80,.22)',ash:'rgba(80,30,10,.18)',fog:'rgba(200,205,215,.18)'}[k];cx.fillStyle=tint;cx.fillRect(0,0,W,H);
 const dt=1/60;cx.save();
 for(const a of RT.wxp.a){
  if(k==='rain'||k==='storm'){a.x+=-120*a.s*dt;a.y+=(k==='storm'?900:650)*a.s*dt;cx.strokeStyle=`rgba(190,210,255,${.35*a.s})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(a.x-4,a.y+14*a.s);cx.stroke()}
  else if(k==='snow'){a.x+=Math.sin(gt+a.p)*20*dt;a.y+=40*a.s*dt;cx.fillStyle='rgba(255,255,255,.85)';cx.fillRect(a.x,a.y,2*a.s,2*a.s)}
  else if(k==='sand'){a.x+=420*a.s*dt;a.y+=Math.sin(gt*2+a.p)*20*dt;cx.strokeStyle=`rgba(230,190,120,${.3*a.s})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(a.x-26*a.s,a.y);cx.stroke()}
  else if(k==='ash'){a.x+=Math.sin(gt+a.p)*15*dt;a.y+=26*a.s*dt;cx.fillStyle=(a.p>3)?`rgba(255,${120+a.p*15|0},40,.8)`:'rgba(60,50,50,.7)';cx.fillRect(a.x,a.y,2,2)}
  else if(k==='fog'){a.x+=14*a.s*dt;const r=Math.max(W,H)*.45,g=cx.createRadialGradient(a.x,a.y,0,a.x,a.y,r);g.addColorStop(0,'rgba(230,235,240,.22)');g.addColorStop(1,'rgba(230,235,240,0)');cx.fillStyle=g;cx.fillRect(a.x-r,a.y-r,r*2,r*2)}
  if(a.y>H+20){a.y=-20;a.x=Math.random()*(W+200)}if(a.x>W+260)a.x=-260;if(a.x<-260)a.x=W+200}
 cx.restore();if(k==='storm'&&RT.wxF&&gt-RT.wxF<.18){cx.fillStyle=`rgba(255,255,240,${.5*(1-(gt-RT.wxF)/.18)})`;cx.fillRect(0,0,W,H)}
 cx.font='600 11px Kanit,sans-serif';cx.textAlign='center';cx.fillStyle='rgba(0,0,0,.45)';const tx='☁ '+WX[k].n,tw=cx.measureText(tx).width+14;cx.fillRect(W-tw-8,170,tw,18);cx.fillStyle='#d8eaff';cx.fillText(tx,W-8-tw/2,183)}
// ---- hero coins ----
const HCS=[['sc2',1,15,'ผลึกผนึกบริสุทธิ์'],['sc3',1,40,'ผลึกผนึกราชันย์'],['branch',1,8,'กิ่งไม้ผี'],['bbranch',1,30,'กิ่งไม้ผีโลหิต'],['wpot',10,6,'ยาขาว ×10'],['ore',3,10,'แร่ตีบวกอาวุธ ×3'],['ore2',3,10,'แร่ตีบวกชุด ×3'],['f_bait',20,4,'เหยื่อตกปลา ×20'],['d_royal',1,60,'ซุปราชันย์แห่งสายน้ำ'],['CHEST',1,50,'หีบวีรชน (หีบใหญ่ เปิดทันที)']];
function hcShop(){return`<h4>ร้านเหรียญวีรชน (มี ${P.hc||0} เหรียญ)</h4>`+HCS.map(([id,q,c,n],i)=>row((id!=='CHEST'?icI(id):'🎁 ')+n,c+' เหรียญ',`<button data-a="hcb" data-v="${i}" ${(P.hc||0)>=c?'':'disabled'}>แลก</button>`)).join('')}
const dToday=()=>new Date().toDateString();
const dayUse=k=>{const o=P[k];return o&&o.d===dToday()?o.n:0};
const dayAdd=k=>{const n=dayUse(k);P[k]={d:dToday(),n:n+1}};
// ---- dungeon ----
const DGS=[{n:'สุสานราชาเห็ด',lv:15,min:10,c:'#9ad07a'},{n:'เหมืองผลึกร้าง',lv:36,min:28,c:'#8ad0ff'},{n:'วิหารเพลิงอนธการ',lv:58,min:48,c:'#ff8a4a'},{n:'ห้วงอเวจีชั้นใน',lv:84,min:70,c:'#c08aff'}];
const DG_DAY=3,DG_ROOMS=['ห้องที่ 1 · ฝูงทัพหน้า','ห้องที่ 2 · ผู้คุมกับลูกสมุน','ห้องที่ 3 · ห้องกับดัก (เอาตัวรอด 20 วิ หลบวงแดง!)','ห้องที่ 4 · มินิบอสเฝ้าประตู','ห้องสุดท้าย · บอสดันเจี้ยน'];
function dgStart(k){const g=DGS[k];if(!g||PL()<g.min||dayUse('dgDay')>=DG_DAY)return;dayAdd('dgDay');P.auto=false;enterMap(DGI,500,560);RT.dg={k,room:0,st:'wait',t:gt+2.5,end:gt+600};ban(g.n);msg('ดันเจี้ยน '+g.n+' · 5 ห้อง · เวลา 10 นาที · ตายหรือหมดเวลา = ล้มเหลว','#ffd36a');hideWin(true)}
function dgSpawnRoom(){const d=RT.dg,g=DGS[d.k],pool=twPool(g.lv),sc=1+Math.max(0,PL()-g.lv)*.02,mk=(id,a,b)=>{const m=spawnAround(id,a,b);m.dgm=1;m.agg=1;m.hp=m.mhp=Math.round(m.mhp*sc);m.atk=Math.round(m.atk*sc);return m};
 ban(DG_ROOMS[d.room]);d.st='fight';
 if(d.room===0)for(let i=0;i<9;i++)mk(pool[RI(0,pool.length-1)],160,360);
 else if(d.room===1){for(let i=0;i<9;i++)mk(pool[RI(0,pool.length-1)],160,360);const c=mk(pool[0],200,260);c.hp=c.mhp=c.mhp*5;c.atk=Math.round(c.atk*1.5);c.elite=1;c.exp*=4}
 else if(d.room===2){d.st='trap';d.t=gt+20;d.tt=gt+1}
 else if(d.room===3){const mi=Object.keys(MB).filter(id=>MB[id].mini).sort((a,b)=>Math.abs(MB[a].lv-g.lv)-Math.abs(MB[b].lv-g.lv))[0];const m=mk(mi,200,280);m.hx=null;m.hp=m.mhp=Math.round(m.mhp*1.2)}
 else{const bo=Object.keys(MB).filter(id=>MB[id].boss).sort((a,b)=>Math.abs(MB[a].lv-g.lv)-Math.abs(MB[b].lv-g.lv))[0];const m=mk(bo,220,300);m.hp=m.mhp=Math.round(m.mhp*.55);ban('บอส: '+m.d.n)}}
function dgTick(dt){const d=RT.dg;if(!d)return;if(P.map!==DGI){RT.dg=null;return}if(P.dead)return;
 if(gt>d.end){RT.dg=null;msg('หมดเวลา! ดันเจี้ยนล้มเหลว','#f99');ban('ดันเจี้ยนล้มเหลว');enterMap(0,500,620);return}
 if(d.st==='wait'){if(gt>d.t)dgSpawnRoom();return}
 if(d.st==='trap'){if(gt>d.tt){d.tt=gt+1.6;for(let i=0;i<3;i++){const a=R(0,6.28),r=i?R(60,220):R(0,30),x=cl(P.x+Math.cos(a)*r,40,960),y=cl(P.y+Math.sin(a)*r,40,960);tele(x,y,56,'#ff3a2a',1.2);RT.q.push({t:gt+1.2,f:()=>{if(RT.dg!==d)return;fx(x,y,62,'#ff5a3a',.4);burst(x,y-8,'fire',10);if(!P.dead&&Math.hypot(P.x-x,P.y-y)<58){const dm=Math.round(S.maxhp*.09);P.hp-=dm;RT.hitT=gt;txt(P.x,P.y-60,dm,'#f66');if(P.hp<=0)die()}}})}
   if(Math.random()<.35){const pool=twPool(DGS[d.k].lv),m=spawnAround(pool[RI(0,pool.length-1)],260,380);m.dgm=1;m.agg=1}}
  if(gt>d.t){d.st='fight';RT.mobs.forEach(m=>{if(m.dgm&&!m.dead){m.gone=1;m.dead=true}})}return}
 if(RT.mobs.some(m=>m.dgm&&!m.dead&&!m.gone))return;
 d.room++;P.hp=Math.min(S.maxhp,P.hp+S.maxhp*.3);P.sp=Math.min(S.maxsp,P.sp+S.maxsp*.3);fx(P.x,P.y,80,'#ffd36a',.7);
 if(d.room>=5){const g=DGS[d.k],lv=g.lv;RT.dg=null;P.dgClr=P.dgClr||{};const first=!P.dgClr[d.k];P.dgClr[d.k]=(P.dgClr[d.k]||0)+1;const hc=10+d.k*6+(first?20:0);P.hc=(P.hc||0)+hc;
  dropLoot('zeny',P.x+20,P.y+20,Math.round(lv*R(250,350)));gain(Math.round(expNext(P.blv)*.08),Math.round(jobNext(P.jlv,JOBS[P.job].t)*.08));chest(P.x,P.y+40,lv,2);chest(P.x+60,P.y+30,lv,1);
  ban('พิชิต '+g.n+'!');msg('พิชิตดันเจี้ยน! +'+hc+' เหรียญวีรชน'+(first?' (โบนัสเคลียร์ครั้งแรก)':'')+' · ใช้เวลา '+Math.round(600-(d.end-gt))+' วิ · ออกทางประตูด้านล่าง','#ffd36a');save()}
 else{d.st='wait';d.t=gt+3;msg('ผ่านห้อง! ฟื้น 30% · ห้องต่อไปใน 3 วิ','#ffd36a')}}
// ---- arena ----
const AR_RANK=['ไม้','ทองแดง','เหล็ก','เงิน','ทอง','แพลทินัม','เพชร','ปรมาจารย์','ตำนาน','เทพสงคราม'],AR_DAY=5;
const AR_JOBS=Object.keys(JOBSPR).filter(j=>j!=='novice'&&JOBS[j]);
function arStart(){if(dayUse('arDay')>=AR_DAY||PL()<10)return;dayAdd('arDay');const r=P.arR||0,j=AR_JOBS[RI(0,AR_JOBS.length-1)],nm=BOTN[RI(0,BOTN.length-1)];
 mb('ar_champ',nm+' ('+JOBS[j].n+')',PL(),'beast','#ccc',{mini:1,spr:JOBSPR[j],hpM:3+r*.8,atkM:.9+r*.18,defM:1+r*.1,spd:90,aggro:1,drops:[]});
 P.auto=false;enterMap(ARI,400,560);RT.ar={st:'wait',t:gt+3,end:gt+93,j};hideWin(true);ban('อารีน่า · แรงก์'+AR_RANK[r]);msg('คู่ต่อสู้: '+MB.ar_champ.n+' · ล้มเขาให้ได้ใน 90 วิ · แพ้ในอารีน่าไม่เสีย EXP','#ffd36a')}
function arTick(){const a=RT.ar;if(!a)return;if(P.map!==ARI){RT.ar=null;return}
 if(a.st==='wait'){if(gt>a.t){const m=spawnAround('ar_champ',180,220);m.ar=1;m.agg=1;m.hx=400;m.hy=360;a.m=m;a.st='fight';ban('สู้!')}return}
 if(a.st==='fight'&&gt>a.end){arEnd(false,'หมดเวลา')}}
function arEnd(win,why){const a=RT.ar;if(!a)return;RT.ar=null;if(a.m&&!a.m.dead){a.m.dead=true;a.m.gone=1}const r=P.arR||0;
 if(win){const hc=5+r*2;P.hc=(P.hc||0)+hc;P.arS=(P.arS||0)+1;P.arWin=(P.arWin||0)+1;let up='';if(P.arS>=3&&r<AR_RANK.length-1){P.arR=r+1;P.arS=0;up=' · เลื่อนเป็นแรงก์'+AR_RANK[r+1]+'!'}
  dropLoot('zeny',P.x,P.y+20,Math.round(PL()*R(80,120)*(1+r*.2)));ban('ชนะ!'+(up?up.replace(' · ',' '):''));msg('ชนะในอารีน่า! +'+hc+' เหรียญวีรชน'+up+' · ออกทางประตูด้านล่าง','#ffd36a')}
 else{P.arS=Math.max(0,(P.arS||0)-1);ban('แพ้');msg('แพ้ในอารีน่า ('+why+') · ดาวลด 1 · ไม่เสีย EXP','#f99')}save()}
{const _k=kill;kill=function(m){_k(m);if(m.ar&&RT.ar)arEnd(true)}}
{const _die=die;die=function(){if(P.map===ARI&&RT.ar){arEnd(false,'ล้ม');P.dead=false;P.hp=Math.round(S.maxhp*.5);RT.pst={};RT.tg=null;enterMap(0,500,620);return}_die();if(P.dead&&P.map===DGI&&RT.dg){RT.dg=null;msg('ดันเจี้ยนล้มเหลว...','#f99')}}}
{const _em=enterMap;enterMap=function(i,x,y){_em(i,x,y);wxRoll(MAPS[i],true)}}
{const _ub=updBots;updBots=function(dt,M){wxTick(dt,M);dgTick(dt);arTick();_ub(dt,M)}}
// windows
WIN.dungeon=()=>{const u=dayUse('dgDay');let h=`<p class="sub">5 ห้อง: ฝูงมอน → ผู้คุม → ห้องกับดัก → มินิบอส → บอส · เวลา 10 นาที · วันละ ${DG_DAY} รอบ (เหลือ ${Math.max(0,DG_DAY-u)}) · ผ่านแต่ละห้องฟื้น 30% · จบได้หีบใหญ่ + เหรียญวีรชน (เคลียร์ครั้งแรก +20)</p>`;
 h+=DGS.map((g,i)=>row(`<span style="color:${g.c}">${g.n}</span> <span class="lv">มอน Lv ~${g.lv}</span>`,`ต้องการ Base Lv ${g.min}+`+((P.dgClr||{})[i]?` · เคลียร์แล้ว ${P.dgClr[i]} ครั้ง`:' · ยังไม่เคยเคลียร์'),`<button data-a="dgs" data-v="${i}" ${PL()>=g.min&&u<DG_DAY?'':'disabled'}>เข้า</button>`)).join('');
 return['ประตูดันเจี้ยน',h+hcShop()]};
WIN.arena=()=>{const r=P.arR||0,u=dayUse('arDay');let h=`<p class="sub">ดวลตัวต่อตัวกับบอทตัวท็อป (หลบวงเตือนได้) · ชนะ 3 ครั้งเลื่อนแรงก์ แพ้ดาวลด 1 · <b>แพ้ไม่เสีย EXP</b> · วันละ ${AR_DAY} ครั้ง (เหลือ ${Math.max(0,AR_DAY-u)})</p>`;
 h+=row(`แรงก์: <b style="color:#ffd36a">${AR_RANK[r]}</b>`,`ดาว ${'★'.repeat(P.arS||0)}${'☆'.repeat(3-(P.arS||0))} · ชนะทั้งหมด ${P.arWin||0} ครั้ง · รางวัลต่อครั้ง ${5+r*2} เหรียญ`,`<button data-a="ars" ${u<AR_DAY&&PL()>=10?'':'disabled'}>ท้าดวล</button>`);
 h+='<h4>ลำดับแรงก์</h4><p class="sub">'+AR_RANK.map((n,i)=>i===r?`<b style="color:#ffd36a">${n}</b>`:n).join(' → ')+'</p>';
 return['อารีน่าวีรชน',h+hcShop()]};
{const _a=act;act=function(a,v){
 if(a==='dgs'){dgStart(+v);return}
 if(a==='ars'){arStart();return}
 if(a==='hcb'){const[id,q,c,n]=HCS[+v];if((P.hc||0)<c)return;P.hc-=c;if(id==='CHEST'){hideWin(true);chest(P.x,P.y+40,PL(),2)}else{addItem(id,q);refresh()}msg('แลก '+n+' แล้ว','#ffd36a');save();return}
 return _a(a,v)}}
NPC.push({n:'ประตูดันเจี้ยน',a:'dungeon',x:850,y:400,c:'#4a2a2a',h:'#2a1a1a'},{n:'อารีน่าวีรชน',a:'arena',x:150,y:330,c:'#6a5a2a',h:'#c8a050'});NJ.dungeon='assassin';NJ.arena='sword';
TITLES.push({id:'t_dg',n:'ผู้พิชิตดันเจี้ยน',d:'เคลียร์ดันเจี้ยนครบทั้ง 4 แห่ง',c:()=>DGS.every((g,i)=>(P.dgClr||{})[i]),b:{str:3,int:3,hpPct:6}},{id:'t_ar',n:'เทพสงครามแห่งอารีน่า',d:'ขึ้นแรงก์ตำนานในอารีน่า',c:()=>(P.arR||0)>=8,b:{atkPct:5,matkPct:5,crit:3}});

