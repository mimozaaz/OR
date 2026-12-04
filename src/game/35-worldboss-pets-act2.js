// ===== WORLD BOSS + PET EVOLUTION + SWORN COMPANION + STORY ACT 2 =====
it('evost',{n:'ศิลาวิวัฒน์',t:'etc',p:40000,mc:'#ffd36a'});
{const _we=wevEnd;wevEnd=function(win,left){const W=RT.wev;if(win&&!left&&W&&W.k==='boss'&&W.pd>0){const tot=W.pd+W.bd,sh=tot?W.pd/tot:0;if(sh>=.15||Math.random()<.4){addItem('evost',1);msg('ได้ศิลาวิวัฒน์จากบอสโลก! (ใช้วิวัฒน์ภูต)','#ffd36a')}}return _we(win,left)}}
// ---- pet evolution ----
{const _wp=WIN.pet;WIN.pet=()=>{const[t,h]=_wp(),q=pet();if(!q)return[t,h];const d=MB[q.id];let x='<h4>วิวัฒนาการภูต</h4>';
 if(q.ev)x+=`<p class="sub"><b style="color:#ffd36a">${d.n} ร่างวิวัฒน์</b> · ตัวใหญ่ขึ้น มีออร่าทอง · ตีแรงขึ้น 50% · ทุกสเตตัส +3</p>`;
 else{const ok=q.lv>=50&&q.aw&&cnt('evost')>=1&&P.z>=100000;x+=row('วิวัฒน์ '+d.n,`ต้องการ: <span style="color:${q.lv>=50?'#bfe8a0':'#f99'}">Lv 50 (${q.lv})</span> · <span style="color:${q.aw?'#bfe8a0':'#f99'}">ปลุกพลังแฝงแล้ว</span> · <span style="color:${cnt('evost')?'#bfe8a0':'#f99'}">ศิลาวิวัฒน์ ${cnt('evost')}/1</span> (ได้จากการร่วมล้มบอสโลกในอีเวนต์โลก) · 100,000 z<br>ผล: ตีแรงขึ้น 50% · ทุกสเตตัส +3 · ร่างใหญ่ขึ้นพร้อมออร่าทอง`,`<button data-a="pevo" ${ok?'':'disabled'}>วิวัฒน์</button>`)}
 return[t,h+x]}}
// ---- sworn companion ----
{const _wp=WIN.party;WIN.party=()=>{const[t,h]=_wp();let x='<h4>คู่หูสาบาน</h4><p class="sub">เมื่อสนิทถึง Lv 10 สาบานเป็นคู่หูได้ 1 คน: <b>อยู่กับคุณถาวรไม่ต้องจ่ายค่าจ้าง</b> และแรงขึ้นอีก 10%</p>';
 if(P.sworn)x+=`<p class="sub">คู่หูของคุณ: <b style="color:#ffd36a">♥ ${P.sworn}</b></p>`;else x+=ROSTER.filter(r=>ptBond(r.n)>=10).map(r=>row(r.n,'สนิทสูงสุดแล้ว · พิธีสาบาน 200,000 z',`<button data-a="ptsw" data-v="${r.n}" ${P.z>=200000?'':'disabled'}>สาบาน</button>`)).join('')||'<p class="empty">ยังไม่มีใครสนิทถึง Lv 10</p>';
 return[t,h+x]}}
{const _pp=ptPow;ptPow=function(b,mul){return _pp(b,mul)*(P.sworn===b.n?1.1:1)}}
{const _pt=ptTick;ptTick=function(dt,M){if(P.sworn&&P.party)for(const pm of P.party)if(pm.n===P.sworn)pm.left=Math.max(pm.left,PT_DUR);_pt(dt,M)}}
// ---- story act 2 ----
{const last=STORY[STORY.length-1];last.d+=' ...แต่เดี๋ยวก่อน ลมหนาวผิดปกติพัดมาจากแดนหิมะทางเหนือ หมาป่าที่นั่นตาเรืองแสงสีเดียวกับรอยแยก';last.g={k:'kill',m:'xrimestalker',n:30};last.r={e:.4,z:80000,i:[['sc2',3]]};
 STORY.push({t:'เสียงกระซิบใต้หลุมศพ',d:'หมาป่าเหล่านั้นถูกรอยแยกเรียกหา และเสียงเดียวกันดังจากสุสานไร้นาม อัศวินไร้หัวลุกขึ้นมาเฝ้าประตูที่ไม่ควรมีอยู่ กำจัดพวกมัน',g:{k:'kill',m:'xseveredknight',n:30},r:{e:.4,z:120000,i:[['wpot',20]]}},
  {t:'ประตูสู่ความลึก',d:'ประตูในสุสานนำลงไปสู่ดันเจี้ยนใต้แผ่นดิน ที่นั่นมีบันทึกของผู้ที่ปิดรอยแยกเมื่อร้อยปีก่อน ฝ่าเข้าไปให้ถึงห้องสุดท้ายให้ได้',g:{k:'dg',n:1},r:{e:.3,i:[['sc3',1],['bbranch',1]]}},
  {t:'บททดสอบวีรชน',d:'บันทึกกล่าวว่า มีเพียงผู้ที่ได้รับการยอมรับจากวีรชนเท่านั้นที่จะเข้าใกล้รอยแยกได้ ไปพิสูจน์ตัวที่อารีน่า ขึ้นให้ถึงแรงก์ทอง',g:{k:'ar',n:4},r:{e:.3,z:200000}},
  {t:'ราชันแห่งนภา',d:'เกาะลอยฟ้าคือที่ที่รอยแยกเปิดครั้งแรก เหยี่ยววายุที่นั่นพาเศษพลังไปทั่วแผ่นดิน หยุดพวกมันเสีย',g:{k:'kill',m:'xgalehawk',n:30},r:{e:.4,z:250000,i:[['evost',1]]}},
  {t:'ภัยพิบัติจากรอยแยก',d:'รอยแยกเริ่มคายสิ่งมีชีวิตขนาดยักษ์ออกมาสุ่มทั่วแผ่นดิน เมื่อมันปรากฏ จงร่วมกับผู้กล้าคนอื่นล้มมันให้ได้',g:{k:'wb',n:1},r:{e:.4,i:[['sc3',2]]}},
  {t:'ธงเหนือกำแพง',d:'การจะบุกรอยแยกต้องมีฐานที่มั่น กิลด์ทั้งหลายไม่ยอมให้ใครผ่าน ยึดปราสาทมาสักแห่งเพื่อรวบรวมกำลัง',g:{k:'cs'},r:{e:.3,z:400000}},
  {t:'ราชามังกรรอยแยก',d:'ทุกอย่างพร้อมแล้ว ห้วงอเวจีคือหัวใจของรอยแยก ราชามังกรรอยแยกนอนรออยู่ที่นั่น ปราบมันแล้วผนึกรอยแยกให้สิ้นซาก',g:{k:'mvp',m:'xriftdragonking'},r:{e:1,z:1000000,i:[['evost',2],['sc4',1]]}},
  {t:'ผู้พิทักษ์ผลึก',d:'รอยแยกปิดลงแล้ว ชื่อของเจ้าถูกจารึกไว้ในหอวีรชน แต่ผลึกยังคงเรียกหาผู้พิทักษ์ จงฝึกฝนต่อไป ล่าบอสโลก ครองปราสาท และไต่หอคอยให้สูงที่สุด'})}
{const _r=sReady;sReady=function(){const c=STORY[P.story];if(c&&c.g){const g=c.g;if(g.k==='dg')return Object.values(P.dgClr||{}).reduce((a,b)=>a+b,0)>=g.n;if(g.k==='ar')return(P.arR||0)>=g.n;if(g.k==='wb')return(P.wbk||0)>=g.n;if(g.k==='cs')return csAny()}return _r()}}
{const _g=sgoal;sgoal=function(c){const g=c.g;if(g.k==='dg')return'เคลียร์ดันเจี้ยนใดก็ได้ 1 ครั้ง';if(g.k==='ar')return'ขึ้นแรงก์ '+AR_RANK[g.n]+' ในอารีน่า (ตอนนี้ '+AR_RANK[P.arR||0]+')';if(g.k==='wb')return'ร่วมล้มบอสโลก 1 ตัว (อีเวนต์โลก)';if(g.k==='cs')return'ยึดปราสาท 1 แห่ง';return _g(c)}}
{const _a=act;act=function(a,v){
 if(a==='pevo'){const q=pet();if(!q||q.ev||q.lv<50||!q.aw||cnt('evost')<1||P.z<100000)return;decId('evost',1);P.z-=100000;q.ev=1;calc();RT.pet=null;fx(P.x,P.y,120,'#ffd36a',1.2);ban(MB[q.id].n+' วิวัฒนาการ!');save();refresh();return}
 if(a==='ptsw'){if(P.sworn||P.z<200000||ptBond(v)<10)return;P.z-=200000;P.sworn=v;fx(P.x,P.y,100,'#ffb0d0',1);ban('สาบานเป็นคู่หูกับ '+v+'!');msg(v+': ต่อจากนี้ ข้าจะอยู่ข้างเจ้าเสมอ','#ffc8e0');if(!(P.party||[]).some(p=>p.n===v)&&(P.party||[]).length<PT_MAX){const r=ROSTER.find(x=>x.n===v);const pm={n:v,role:r.role,left:PT_DUR};(P.party=P.party||[]).push(pm);RT.bots.push(ptMk(pm))}save();refresh();return}
 return _a(a,v)}}
TITLES.push({id:'t_wb',n:'ผู้ล้มภัยพิบัติ',d:'ล้มบอสโลกได้ 5 ตัว',c:()=>(P.wbk||0)>=5,b:{atkPct:3,matkPct:3,hpPct:3}},{id:'t_guard',n:'ผู้พิทักษ์ผลึก',d:'จบเนื้อเรื่องภาค 2',c:()=>P.story>=STORY.length-1,b:{str:3,agi:3,vit:3,int:3,dex:3,luk:3}});

