// ===== Journey: a ~10-hour path of 30 milestones with rewards + capes I drew; Renown: endless growth after Lv 99 (no reset) =====
Object.assign(GA_GAR,{j_ash:['#4a4a52','#2a2a30','#c8c8d0'],j_ember:['#8a2a14','#4a1208','#ffb04a'],j_royal:['#2a3a8a','#141e4a','#e8c860'],j_jade:['#2a6a4a','#14382a','#c8e8a0'],j_void:['#2a1440','#12081e','#b07aff'],j_dawn:['#e8d8b0','#a89870','#ffd36a']});
const JCAPE={j_ash:'ผ้าคลุมเถ้าเหล็ก',j_ember:'ผ้าคลุมถ่านเพลิง',j_royal:'ผ้าคลุมราชองครักษ์',j_jade:'ผ้าคลุมหยกพราย',j_void:'ผ้าคลุมห้วงลึก',j_dawn:'ผ้าคลุมรุ่งอรุณ',cloak:'ผ้าคลุม',mant:'ผ้าคลุมนักรบ',pharw:'ผ้าคลุมฟาโรห์',frostfang:'หนังเขี้ยวน้ำแข็ง'};
const jt=()=>JOBS[P.job].t,jv=m=>(P.vis||[]).includes(m)?1:0,JL=(n)=>({c:()=>PL()>=n,p:()=>[PL(),n]}),JQ=(f,n)=>({c:()=>f()>=n,p:()=>[Math.min(f(),n),n]});
const JR=[
 {t:'ก้าวแรก',d:'ถึง Base Lv 5',...JL(5),r:{it:[['rpot',15]]}},
 {t:'เลือกเส้นทาง',d:'เปลี่ยนเป็นอาชีพขั้นแรก',...JQ(jt,1),r:{it:[['opot',10],['wing',2]]}},
 {t:'สู่ป่ามอสวูด',d:'ถึง Lv 12 และไปถึงป่ามอสวูด',c:()=>PL()>=12&&jv(2),p:()=>[(PL()>=12)+jv(2),2],r:{it:[['ore',2]]}},
 {t:'นักล่าหน้าใหม่',d:'ปราบมอนรวม 200 ตัว',...JQ(()=>tk(),200),r:{it:[['opot',15],['fly',3]]}},
 {t:'เศษผลึกชิ้นแรก',d:'เนื้อเรื่องถึงบทที่ 4',...JQ(()=>P.story,3),r:{it:[['sc1',2]],cape:'j_ash'}},
 {t:'เติบโต',d:'ถึง Lv 20',...JL(20),r:{it:[['ore2',2],['ypot',5]]}},
 {t:'ช่างตีบวกฝึกหัด',d:'ตีบวกของถึง +4',...JQ(()=>P.maxref||0,4),r:{it:[['ore',3]]}},
 {t:'นักสะสม',d:'เก็บสมุดสะสมครบ 10 แบบ',...JQ(()=>cek(),10),r:{it:[['branch',1],['ypot',10]]}},
 {t:'ผืนทรายสนธยา',d:'ถึง Lv 26 และไปถึงทะเลทราย',c:()=>PL()>=26&&jv(3),p:()=>[(PL()>=26)+jv(3),2],r:{it:[['ore2',3]]}},
 {t:'ผู้โค่นยักษ์',d:'ปราบ MVP ครั้งแรก',...JQ(()=>P.mvpk||0,1),r:{it:[['sc2',1],['ypot',10]],cape:'j_ember'}},
 {t:'ทหารผ่านศึก',d:'ถึง Lv 32',...JL(32),r:{it:[['ore',3],['fly',5]]}},
 {t:'บันไดหอคอย',d:'ไต่หอคอยไร้จุดจบถึงชั้น 5',...JQ(()=>P.twBest||0,5),r:{it:[['branch',2]]}},
 {t:'ยกระดับ',d:'เปลี่ยนเป็นอาชีพขั้นสอง',...JQ(jt,2),r:{it:[['wpot',10],['sc2',1]]}},
 {t:'ถ้ำผลึกลึก',d:'ถึง Lv 42 และไปถึงถ้ำผลึก',c:()=>PL()>=42&&jv(4),p:()=>[(PL()>=42)+jv(4),2],r:{it:[['ore2',4]]}},
 {t:'นักล่าตัวจริง',d:'ปราบมอนรวม 2,000 ตัว',...JQ(()=>tk(),2000),r:{it:[['bbranch',1],['wpot',10]],cape:'j_royal'}},
 {t:'หัวใจสีฟ้า',d:'เนื้อเรื่องถึงบทที่ 8',...JQ(()=>P.story,7),r:{it:[['sc2',2]]}},
 {t:'ครึ่งทาง',d:'ถึง Lv 50',...JL(50),r:{it:[['ore',4],['ore2',4]]}},
 {t:'ช่างฝีมือ',d:'ตีบวกของถึง +7',...JQ(()=>P.maxref||0,7),r:{it:[['sc3',1]]}},
 {t:'นักล่า MVP',d:'ปราบ MVP รวม 5 ครั้ง',...JQ(()=>P.mvpk||0,5),r:{it:[['bbranch',1],['wpot',15]]}},
 {t:'ปราสาทร้าง',d:'ถึง Lv 58 และไปถึงปราสาทร้าง',c:()=>PL()>=58&&jv(5),p:()=>[(PL()>=58)+jv(5),2],r:{it:[['sc2',2]],cape:'j_jade'}},
 {t:'บรรณารักษ์อสูร',d:'เก็บสมุดสะสมครบ 40 แบบ',...JQ(()=>cek(),40),r:{it:[['sc3',1],['ore2',4]]}},
 {t:'เหนือเมฆ',d:'ไต่หอคอยถึงชั้น 15',...JQ(()=>P.twBest||0,15),r:{it:[['branch',3],['wpot',15]]}},
 {t:'ยอดฝีมือ',d:'ถึง Lv 66',...JL(66),r:{it:[['ore',5],['ore2',5]]}},
 {t:'รุ่งอรุณใหม่',d:'จบเนื้อเรื่องภาคแรก',...JQ(()=>P.story,10),r:{it:[['sc3',2]]}},
 {t:'ปากปล่องอัคนี',d:'ถึง Lv 75 และไปถึงภูเขาไฟ',c:()=>PL()>=75&&jv(6),p:()=>[(PL()>=75)+jv(6),2],r:{it:[['bbranch',2]],cape:'j_void'}},
 {t:'ผู้ล่าตำนาน',d:'ปราบ MVP รวม 12 ครั้ง',...JQ(()=>P.mvpk||0,12),r:{it:[['sc3',2],['wpot',20]]}},
 {t:'ระดับปรมาจารย์',d:'ถึง Lv 85',...JL(85),r:{it:[['ore',6],['ore2',6]]}},
 {t:'ยอดหอคอย',d:'ไต่หอคอยถึงชั้น 30',...JQ(()=>P.twBest||0,30),r:{it:[['sc4',1]]}},
 {t:'ใกล้สุดทาง',d:'ถึง Lv 92',...JL(92),r:{it:[['bbranch',2],['wpot',25]]}},
 {t:'ผู้พิทักษ์ผลึก',d:'ถึง Lv 99',...JL(99),r:{it:[['sc4',1],['sc3',2]],cape:'j_dawn'}}];
JR.forEach((j,i)=>j.r.z=Math.round(400*(i+1)**1.45/100)*100);
const jIdx=()=>Math.min(P.jr||0,JR.length),jCur=()=>JR[jIdx()];
const rnNeed=()=>Math.floor((10+8*98**2.4)*2*(1+(P.rn||0)*.1));
{const _gaL=gaLookP;gaLookP=function(){const o=_gaL();if(P.wear&&P.wear.cape!==undefined)o.g=P.wear.cape&&GA_GAR[P.wear.cape]?P.wear.cape:null;return o}}
{const _gn=gain;gain=function(ex,jx){if(P.blv>=MAXLV&&ex>0){P.rnx=(P.rnx||0)+ex;let up=0;while(P.rnx>=rnNeed()){P.rnx-=rnNeed();P.rn=(P.rn||0)+1;up=1;P.stp+=STPL;addItem(['sc2','sc3','ore','ore2','bbranch','wpot'][RI(0,5)],P.rn%5?1:3);if(P.rn%5===0)P.z+=P.rn*2000}if(up){lvup('RENOWN ★ '+P.rn+' · พลังทั้งหมด +'+Math.min(50,P.rn)+'%');calc()}}return _gn(ex,jx)}}
{mw('calc',function(_c){_c();const r=Math.min(50,P.rn||0);if(r&&S){const f=1+r/100;S.atk=Math.floor(S.atk*f);S.matk=Math.floor(S.matk*f);S.maxhp=Math.floor(S.maxhp*f)}})}
{const _ng=nextGoal;nextGoal=function(){const r=_ng(),j=jCur();if(!j)return r;const pri=r&&['st','sk','npc:job'].includes(r[2]);if(j.c()&&!pri)return['★ เส้นทางนักผจญภัย: รับรางวัล "'+j.t+'"','win','journey'];if(!r||!r[0]||r[2]==='daily'||r[0].startsWith('ออกล่ามอนทองคำ')){const p=j.p();return['เส้นทาง '+(jIdx()+1)+'/'+JR.length+': '+j.d+' ('+fmt(p[0])+'/'+fmt(p[1])+')','win','journey']}return r}}
const jRw=r=>[r.z?fmt(r.z)+' z':'',...(r.it||[]).map(([id,q])=>IT[id].n+' ×'+q),r.cape?'<b style="color:#ffd36a">'+JCAPE[r.cape]+'</b>':''].filter(Boolean).join(' · ');
WIN.journey=()=>{const i=jIdx(),done=i>=JR.length;let h=`<p class="sub">เป้าใหญ่ตลอดทางถึง Lv 99 · ทุก 5 ขั้นได้ผ้าคลุมพิเศษ · หลังจบมี Renown ไม่สิ้นสุด</p><div style="height:8px;background:#2a2420;border-radius:4px;margin:6px 0 10px"><div style="height:8px;width:${Math.round(i/JR.length*100)}%;background:#ffd36a;border-radius:4px"></div></div>`;
 if(!done){const j=JR[i],p=j.p();h+=`<div class="item" style="border:1px solid #ffd36a"><div><b>ขั้น ${i+1}: ${j.t}</b><small>${j.d} · ${fmt(p[0])}/${fmt(p[1])}</small><small>รางวัล: ${jRw(j.r)}</small></div><div class="acts"><button data-a="jclaim" ${j.c()?'':'disabled'}>รับ</button></div></div>`;
  h+=JR.slice(i+1,i+4).map((j,k)=>row('ขั้น '+(i+2+k)+': '+j.t,j.d+' · '+jRw(j.r),'<span class="sub">ล็อก</span>')).join('');if(i+4<JR.length)h+=`<p class="sub">…อีก ${JR.length-i-4} ขั้นรออยู่</p>`}
 else h+=`<div class="item" style="border:1px solid #ffd36a"><div><b>เดินครบเส้นทางแล้ว · RENOWN ★ ${P.rn||0}</b><small>หลัง Lv 150 EXP จะสะสมเป็นเลเวล Renown ไม่มีรีเซ็ต · ทุกเลเวลพลังโจมตี/เวท/HP +1% (สูงสุด +50%) และได้ของหายาก ทุก 5 เลเวลได้เงินก้อน</small><small>ความคืบหน้า ${fmt(P.rnx||0)}/${fmt(rnNeed())} EXP</small></div></div>`;
 const cs=(P.capes||[]);h+='<h4>ตู้ผ้าคลุม</h4>'+row('ตามชุดที่สวม','ใช้ผ้าคลุมจากช่องผ้าคลุมจริง',`<button data-a="jcape" data-v="">${P.wear&&P.wear.cape!==undefined?'เลือก':'ใช้อยู่'}</button>`)+row('ไม่ใส่ผ้าคลุม','ซ่อนผ้าคลุม',`<button data-a="jcape" data-v="none">${P.wear&&P.wear.cape===null?'ใช้อยู่':'เลือก'}</button>`)+cs.map(c=>row(JCAPE[c],'รางวัลเส้นทางนักผจญภัย',`<button data-a="jcape" data-v="${c}">${P.wear&&P.wear.cape===c?'ใช้อยู่':'สวม'}</button>`)).join('');
 const sg=P.wear&&P.wear.showGear;h+='<h4>การแสดงผล</h4>'+row('โชว์อุปกรณ์บนตัว','อาวุธสะพายหลัง เกราะไหล่ และลุคจากของบอส',`<button data-a="showgear">${sg?'เปิดอยู่':'ปิดอยู่'}</button>`);
 return['เส้นทางนักผจญภัย',h]};
{mw('act',function(_a,a,v){if(a==='jclaim'){const j=jCur();if(!j||!j.c())return;const r=j.r;P.z+=r.z||0;(r.it||[]).forEach(([id,q])=>addItem(id,q));if(r.cape){P.capes=P.capes||[];if(!P.capes.includes(r.cape))P.capes.push(r.cape);P.wear=P.wear||{};P.wear.cape=r.cape}P.jr=jIdx()+1;RT.gl=null;ban('เส้นทาง ขั้น '+P.jr+': '+j.t);msg('ได้รับ '+jRw(r).replace(/<[^>]+>/g,''),'#ffd36a');if(typeof save==='function')save();refresh();return}
 if(a==='jcape'){P.wear=P.wear||{};if(v==='')delete P.wear.cape;else P.wear.cape=v==='none'?null:v;RT.gl=null;refresh();return}return _a(a,v)})}

