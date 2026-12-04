// ===== casino =====
const SUITS=['♠','♥','♦','♣'],RANKS=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
const card=()=>({r:RI(0,12),s:RI(0,3)});
function deck(){const d=[];for(let r=0;r<13;r++)for(let q=0;q<4;q++)d.push({r,s:q});for(let i=d.length-1;i>0;i--){const j=RI(0,i);[d[i],d[j]]=[d[j],d[i]]}return d}
const cHTML=(c,hid,sel)=>hid?'<span class="pc back">?</span>':`<span class="pc${c.s===1||c.s===2?' red':''}${sel?' hold':''}">${RANKS[c.r]}<i>${SUITS[c.s]}</i></span>`;
const maxBet=()=>Math.max(500,PL()*800),CHIPS=[100,500,2000,10000,50000];
function cBet(){const b=Math.min(P.cbet||100,maxBet());return b}
function cPay(bet,ret,txt0){const C=RT.cas;RT.jk=ret>=bet*8&&(P.cplay||0)>=150&&Math.random()<.3;hidSide('cas');RT.jk=false;P.z+=ret;const tk=Math.floor(bet/1000);P.tok=(P.tok||0)+tk;P.cplay=(P.cplay||0)+1;C.res={t:txt0,w:ret-bet,tk};if(ret-bet>0){P.cwin=(P.cwin||0)+(ret-bet);if(ret>=bet*8)ban('แจ็กพอต! +'+fmt(ret-bet)+' z');fx(P.x,P.y,50,'#ffd36a',.5)}}
function cTake(bet){if(P.z<bet){msg('Zeny ไม่พอ','#f99');return false}P.z-=bet;RT.cas.res=null;return true}
const bjv=h=>{let t=0,a=0;for(const c of h){const v=c.r>=9&&c.r<=11?10:c.r===12?11:c.r+2;t+=v;if(c.r===12)a++}while(t>21&&a){t-=10;a--}return t};
function vpEval(h){const r=h.map(c=>c.r).sort((a,b)=>a-b),fl=h.every(c=>c.s===h[0].s),cnt={};r.forEach(x=>cnt[x]=(cnt[x]||0)+1);const v=Object.values(cnt).sort((a,b)=>b-a);
 const st=(new Set(r).size===5&&(r[4]-r[0]===4))||r.join()==='0,1,2,3,12';if(st&&fl)return r[0]===8?['รอยัลฟลัช',250]:['สเตรทฟลัช',50];if(v[0]===4)return['โฟร์การ์ด',25];if(v[0]===3&&v[1]===2)return['ฟูลเฮาส์',9];if(fl)return['ฟลัช',6];if(st)return['สเตรท',4];if(v[0]===3)return['ตอง',3];if(v[0]===2&&v[1]===2)return['สองคู่',2];
 if(v[0]===2){const pr=+Object.keys(cnt).find(k=>cnt[k]===2);if(pr>=9)return['คู่ J ขึ้นไป',1]}return['ไม่ได้อะไร',0]}
const CSHOP=[['ore',1,40],['ore2',1,50],['branch',1,60],['bpot',5,50],['sc2',1,90],['gemr',1,120],['bbranch',1,700],['a_jack',0,1500],['t_gamb',0,3000]];
function casAct(v){const C=RT.cas||(RT.cas={g:'menu'}),[k,a]=v.split(':'),bet=cBet();
 if(k==='g'){if(C.g==='bj'&&C.st==='play'||C.g==='hl'&&C.st==='play'||C.g==='vp'&&C.st==='hold'||C.g==='coin'&&C.pot)return msg('เล่นตานี้ให้จบก่อน','#f99');RT.cas={g:a};return}
 if(k==='bet'){P.cbet=+a;return}
 if(C.g==='coin'){if(k==='flip'){let stake=C.pot||bet;if(!C.pot&&!cTake(bet))return;const r=Math.random()<.5?'h':'t';C.last=r;if(r===a){C.pot=Math.floor(stake*1.95);C.n=(C.n||0)+1;C.res={t:'ออก'+(r==='h'?'หัว':'ก้อย')+' ถูก! กองเงิน '+fmt(C.pot)+' z',w:0}}else{const b0=C.base||bet;C.pot=0;C.n=0;cPay(b0,0,'ออก'+(r==='h'?'หัว':'ก้อย')+' ผิด เสียเดิมพัน');C.base=0}if(C.pot&&!C.base)C.base=bet}
  else if(k==='keep'&&C.pot){cPay(C.base,C.pot,'เก็บเงิน '+fmt(C.pot)+' z (ถูกติดกัน '+C.n+' ครั้ง)');C.pot=0;C.n=0;C.base=0}return}
 if(C.g==='hl'){if(k==='start'){if(!cTake(bet))return;Object.assign(C,{st:'play',bet,pot:bet,c:card(),n:0})}
  else if(C.st==='play'&&(k==='hi'||k==='lo')){const c=C.c,p=k==='hi'?(12-c.r)/13:c.r/13;if(p<=0)return;const nx=card();C.prev=c;C.c=nx;if(k==='hi'?nx.r>c.r:nx.r<c.r){C.pot=Math.floor(C.pot*.96/p);C.n++;C.res={t:'ถูก! '+RANKS[nx.r]+' · กองเงิน '+fmt(C.pot)+' z',w:0}}else{C.st='end';cPay(C.bet,0,'ผิด ออก '+RANKS[nx.r]+' เสียเดิมพัน')}}
  else if(k==='cash'&&C.st==='play'&&C.n>0){C.st='end';cPay(C.bet,C.pot,'เก็บเงิน '+fmt(C.pot)+' z (ถูก '+C.n+' ครั้ง)')}return}
 if(C.g==='bj'){const fin=()=>{C.st='end';while(bjv(C.d)<17)C.d.push(card());const p=bjv(C.p),d=bjv(C.d);if(p>21)cPay(C.bet,0,'แต้มเกิน 21 แพ้');else if(d>21||p>d)cPay(C.bet,C.bet*2,'ชนะ! '+p+' ต่อ '+d);else if(p===d)cPay(C.bet,C.bet,'เสมอ '+p+' คืนเดิมพัน');else cPay(C.bet,0,'แพ้ '+p+' ต่อ '+d)};
  if(k==='start'){if(!cTake(bet))return;Object.assign(C,{st:'play',bet,p:[card(),card()],d:[card(),card()]});if(bjv(C.p)===21){C.st='end';if(bjv(C.d)===21)cPay(bet,bet,'แบล็กแจ็กทั้งคู่ เสมอ');else cPay(bet,Math.floor(bet*2.5),'แบล็กแจ็ก! จ่าย 3:2')}}
  else if(C.st==='play'&&k==='hit'){C.p.push(card());if(bjv(C.p)>21){C.st='end';cPay(C.bet,0,'แต้มเกิน 21 แพ้')}else if(bjv(C.p)===21)fin()}
  else if(C.st==='play'&&k==='stand')fin();
  else if(C.st==='play'&&k==='dbl'&&C.p.length===2){if(!cTake(C.bet))return;C.bet*=2;C.p.push(card());fin()}return}
 if(C.g==='vp'){if(k==='deal'){if(!cTake(bet))return;const d=deck();Object.assign(C,{st:'hold',bet,dk:d,h:d.splice(0,5),hold:[0,0,0,0,0]})}
  else if(k==='hold'&&C.st==='hold'){C.hold[+a]=1-C.hold[+a]}
  else if(k==='draw'&&C.st==='hold'){C.h=C.h.map((c,i)=>C.hold[i]?c:C.dk.pop());C.st='end';const[nm,m]=vpEval(C.h);cPay(C.bet,C.bet*m,m?nm+'! จ่าย x'+m:'ไม่ได้อะไร')}return}
 if(k==='buy'){const it0=CSHOP[+a];if(!it0)return;const[id,q,c]=it0;if((P.tok||0)<c)return msg('เหรียญคาสิโนไม่พอ','#f99');if(id==='a_jack'){if(P.skins.includes('a_jack'))return msg('มีแล้ว','#aaa');P.skins.push('a_jack')}else if(id==='t_gamb'){P.tgamb=1}else addItem(id,q);P.tok-=c;msg('แลก '+(id==='a_jack'?'ออร่าแจ็กพอต':id==='t_gamb'?'ฉายา เซียนพนัน':IT[id].n+(q>1?' ×'+q:''))+' แล้ว','#ffd36a')}}
function casHTML(){const C=RT.cas||(RT.cas={g:'menu'}),bet=cBet(),G=[['coin','หัวก้อย'],['hl','ไฮโล'],['bj','21 แต้ม'],['vp','โป๊กเกอร์'],['shop','แลกเหรียญ']];
 let h=`<div class="tabs">${G.map(([k,n])=>`<button data-a="cs" data-v="g:${k}" class="${C.g===k?'on':''}">${n}</button>`).join('')}</div><p class="sub">เงิน <b>${fmt(P.z)}</b> z · เหรียญคาสิโน <b style="color:#ffd36a">${fmt(P.tok||0)}</b> (ได้ 1 เหรียญทุกเดิมพัน 1,000 z) · เดิมพันสูงสุด ${fmt(maxBet())} z ตามเลเวล</p>`;
 const chips=`<div class="chips">${CHIPS.filter(c=>c<=maxBet()).map(c=>`<button class="sm ${bet===c?'on':''}" data-a="cs" data-v="bet:${c}">${fmt(c)}</button>`).join('')}</div>`;
 const res=C.res?`<p class="cres ${C.res.w>0?'win':C.res.w<0?'lose':''}">${C.res.t}${C.res.w>0?' · +'+fmt(C.res.w)+' z':C.res.w<0?' · '+fmt(C.res.w)+' z':''}${C.res.tk?' · +'+C.res.tk+' เหรียญ':''}</p>`:'';
 if(C.g==='menu')h+='<p>เลือกเกมด้านบน · เจ้ามือได้เปรียบเล็กน้อยเหมือนคาสิโนจริง เล่นสนุกๆ อย่าเอาเงินค่ายาไปหมดนะ</p>';
 else if(C.g==='coin')h+=(C.pot?`<p class="cbig">กองเงิน ${fmt(C.pot)} z · ถูกติดกัน ${C.n} ครั้ง</p><p class="sub">ทายต่อเพื่อเพิ่มเป็น ~2 เท่า หรือเก็บเงินตอนนี้</p>`:chips+'<p class="sub">ทายถูกได้ 1.95 เท่า แล้วเลือกเสี่ยงต่อหรือเก็บ</p>')+res+`<div class="crow"><button data-a="cs" data-v="flip:h">หัว</button><button data-a="cs" data-v="flip:t">ก้อย</button>${C.pot?'<button class="gold" data-a="cs" data-v="keep">เก็บเงิน</button>':''}</div>`;
 else if(C.g==='hl'){if(C.st==='play'){const c=C.c,ph=(12-c.r)/13,pl=c.r/13;h+=`<div class="cards">${cHTML(c)}</div><p class="cbig">กองเงิน ${fmt(C.pot)} z</p>`+res+`<div class="crow"><button data-a="cs" data-v="hi" ${ph<=0?'disabled':''}>สูงกว่า${ph>0?' x'+(.96/ph).toFixed(2):''}</button><button data-a="cs" data-v="lo" ${pl<=0?'disabled':''}>ต่ำกว่า${pl>0?' x'+(.96/pl).toFixed(2):''}</button>${C.n?'<button class="gold" data-a="cs" data-v="cash">เก็บเงิน</button>':''}</div><p class="sub">ไพ่เท่ากันถือว่าแพ้ · A ใหญ่สุด</p>`}
  else h+=chips+(C.c?`<div class="cards">${C.prev?cHTML(C.prev):''}${cHTML(C.c)}</div>`:'')+res+'<button class="wide" data-a="cs" data-v="start">เริ่ม (เปิดไพ่ใบแรก)</button>'}
 else if(C.g==='bj'){if(C.p){const pl=C.st==='play';h+=`<p class="sub">เจ้ามือ ${pl?'':bjv(C.d)}</p><div class="cards">${C.d.map((c,i)=>cHTML(c,pl&&i===1)).join('')}</div><p class="sub">คุณ ${bjv(C.p)} · เดิมพัน ${fmt(C.bet)} z</p><div class="cards">${C.p.map(c=>cHTML(c)).join('')}</div>`}
  h+=res+(C.st==='play'?`<div class="crow"><button data-a="cs" data-v="hit">จั่ว</button><button data-a="cs" data-v="stand">หยุด</button>${C.p.length===2?'<button data-a="cs" data-v="dbl">ดับเบิ้ล</button>':''}</div>`:chips+'<button class="wide" data-a="cs" data-v="start">แจกไพ่</button><p class="sub">ใกล้ 21 กว่าเจ้ามือชนะ x2 · แบล็กแจ็กจ่าย 3:2 · เจ้ามือจั่วถึง 17</p>')}
 else if(C.g==='vp'){if(C.h)h+=`<div class="cards">${C.h.map((c,i)=>C.st==='hold'?`<button class="pcb" data-a="cs" data-v="hold:${i}">${cHTML(c,0,C.hold[i])}<small>${C.hold[i]?'เก็บ':'แตะเก็บ'}</small></button>`:cHTML(c)).join('')}</div>`;
  h+=res+(C.st==='hold'?'<button class="wide gold" data-a="cs" data-v="draw">จั่วใบที่ไม่เก็บ</button>':chips+'<button class="wide" data-a="cs" data-v="deal">แจกไพ่ 5 ใบ</button>')+'<p class="sub">จ่าย: คู่ J+ x1 · สองคู่ x2 · ตอง x3 · สเตรท x4 · ฟลัช x6 · ฟูลเฮาส์ x9 · โฟร์การ์ด x25 · สเตรทฟลัช x50 · รอยัล x250</p>'}
 else if(C.g==='shop')h+=CSHOP.map(([id,q,c],i)=>{const nm=id==='a_jack'?'ออร่าแจ็กพอต (สกิน)':id==='t_gamb'?'ฉายา «เซียนพนัน» (LUK +5, คริ +2)':IT[id].n+(q>1?' ×'+q:''),own=id==='a_jack'&&P.skins.includes('a_jack')||id==='t_gamb'&&P.tgamb;return row(nm,fmt(c)+' เหรียญ',own?'<span class="lv">มีแล้ว</span>':`<button data-a="cs" data-v="buy:${i}" ${(P.tok||0)>=c?'':'disabled'}>แลก</button>`)}).join('')+`<p class="sub">เล่นไปแล้ว ${fmt(P.cplay||0)} ตา · กำไรรวมจากตาที่ชนะ ${fmt(P.cwin||0)} z</p>`;
 return['คาสิโน',h]}
function eqPool(lv,lo){return Object.keys(IT).filter(id=>{const t=IT[id];return t.t==='eq'&&!t.x&&(t.lv||1)<=lv+6&&(t.lv||1)>=lv-(lo||35)})}
function rollEq(x,y,lv,boost){const L=eqPool(lv);if(L.length){dropLoot(L[RI(0,L.length-1)],x,y);RT.loot[RT.loot.length-1].boost=boost||.6;txt(x,y-50,'ของหายาก!','#ffd36a')}}
function chest(x,y,lv,tier){fx(x,y,90,'#ffd36a',.9);RT.shk=Math.max(RT.shk,7);burst(x,y-10,'crit',26);RT.hs=.09;
 for(let i=0;i<3+tier*2;i++)dropLoot('zeny',x+R(-20,20),y+R(-14,14),Math.round(lv*R(14,24)*tier));
 for(let i=0;i<tier;i++)if(Math.random()<.55)rollEq(x,y,lv);if(Math.random()<.35*tier)dropLoot('sc2',x,y);if(Math.random()<.18*tier)dropLoot('branch',x,y);if(tier>=2&&Math.random()<.25)dropLoot('sc3',x,y)}
function cbAdd(m){} // combo removed: RO has no kill-chain bonus
const ULT={novice:['หมัดสุดแรงเกิด','#ffe08a'],sword:['ดาบพิฆาตพสุธา','#ffd36a'],mage:['อุกกาบาตทลายฟ้า','#ff7a3a'],archer:['ฝนศรพันดอก','#a8f0a0'],acol:['แสงพิพากษา','#fff2a0'],thief:['เงาสังหาร','#b08aff'],merch:['ระเบิดทองคำ','#ffcf4a']};
function ugAdd(v){if(P.dead)return;const o=RT.ug||0;RT.ug=Math.min(100,o+v);if(o<100&&RT.ug>=100){msg('ท่าไม้ตายพร้อมแล้ว! กดปุ่มเรืองแสง','#ffd36a');RT.ugT=gt}}
function ultBase(){const L=line(P.job);return ULT[L[1]]?L[1]:'novice'}
function ult(){if(P.dead||(RT.ug||0)<100||!canAct())return;const near=RT.mobs.filter(m=>!m.dead&&!m.gone&&D(P,m)<340&&(!(m.d.boss||m.d.mini)||m.agg||m===RT.tg));if(!near.length)return msg('ไม่มีมอนในระยะ','#f99');
 RT.ug=0;const b=ultBase(),[nm,col]=ULT[b];ban(nm+'!');RT.flash=.16;RT.hs=.14;RT.shk=12;fx(P.x,P.y,90,col,.6);RT.swing=gt;P.ultN=(P.ultN||0)+1;
 const by=(a,r)=>near.filter(m=>D(P,m)<r).sort((x,y)=>D(P,x)-D(P,y)).slice(0,a);
 if(b==='mage'){by(8,340).forEach((m,i)=>{const x=m.x,y=m.y;tele(x,y,60,col,.35+i*.07);RT.q.push({t:gt+.35+i*.07,f:()=>{fx(x,y,70,col,.5);burst(x,y-10,'fire',14);RT.shk=Math.max(RT.shk,6);near.forEach(o=>{if(!o.dead&&Math.hypot(o.x-x,o.y-y)<70)mag(o,7,'fire')})}})})}
 else if(b==='archer'){for(let k=0;k<4;k++)RT.q.push({t:gt+.15+k*.28,f:()=>{by(10,340).forEach(m=>{RT.fx.push({ar:1,x:m.x+R(-60,60),y:m.y-160,x2:m.x,y2:m.y-10,t:0,d:.12});phys(m,2.2)})}})}
 else if(b==='thief'){by(6,340).forEach((m,i)=>RT.q.push({t:gt+i*.11,f:()=>{if(m.dead)return;vf({k:'slash',x:m.x,y:m.y-16,r:34,a:i%2?-.5:2.6,C:['#ffffff','#d8b0ff','#6a3ab8'],d:.2});phys(m,4.5,0,true);inflictM(m,'poison')}}))}
 else if(b==='acol'){P.hp=S.maxhp;fx(P.x,P.y,260,col,.8);by(12,260).forEach(m=>mag(m,5.5,'holy'))}
 else if(b==='merch'){const z=Math.min(P.z,PL()*40);P.z-=z;fx(P.x,P.y,210,col,.7);burst(P.x,P.y-20,'crit',30);by(12,210).forEach(m=>{phys(m,6,z/4);if(m.dead)dropLoot('zeny',m.x,m.y,Math.round(z/3))});msg('ใช้เงิน '+fmt(z)+' z เป็นพลังระเบิด','#ffcf4a')}
 else{const r=b==='sword'?230:160;fx(P.x,P.y,r,col,.7);vf({k:'slash',x:P.x,y:P.y-16,r:r*.7,a:0,C:['#ffffff',col,'#a07a2a'],d:.3});by(12,r).forEach(m=>{phys(m,b==='sword'?6:5);if(!m.dead&&!m.d.boss)inflictM(m,'stun')})}
 renderUlt()}
function renderUlt(){const e=$('#ultb');if(!e)return;const v=Math.floor(RT.ug||0);if(e._v===v)return;e._v=v;e.style.setProperty('--p',v+'%');e.classList.toggle('full',v>=100);e.querySelector('small').textContent=v>=100?'พร้อม!':v+'%'}
function cbMul(){return 1}
function spawnAround(id,r0,r1){const m=newMob(id),M=MAPS[P.map];for(let i=0;i<20;i++){const a=R(0,6.28),r=R(r0,r1),x=cl(P.x+Math.cos(a)*r,40,M.sz-40),y=cl(P.y+Math.sin(a)*r,40,M.sz-40);if(!blocked(x,y)){m.x=m.hx=x;m.y=m.hy=y;break}}m.sum=1;m.elite=0;RT.mobs.push(m);loadMon(m.d.spr||m.d.id);return m}
function mapPool(M){return(M.mobs||[]).map(x=>x[0]).filter(id=>MB[id]&&!MB[id].boss&&!MB[id].mini&&!MB[id].n2)}
function funTick(dt,M){if(M.town||P.dead||M.secret||M.tower)return;const pool=mapPool(M);if(!pool.length)return;
 RT.trT=(RT.trT==null?R(50,100):RT.trT)-dt;if(RT.trT<=0){RT.trT=R(140,240);if(!RT.mobs.some(m=>m.tr&&!m.gone)){const id=pool.reduce((a,b)=>MB[a].lv<=MB[b].lv?a:b),m=spawnAround(id,280,420);m.tr=1;m.agg=0;m.hp=m.mhp=Math.round(m.mhp*2.5);m.def=0;m.flee=0;m.ttl=gt+36;m.exp*=3;ban('ตัวขนสมบัติโผล่มา! รีบไล่จับ');msg('ตัวขนสมบัติวิ่งหนี ตีโดนทีไรเงินกระเด็น · หายไปใน 30 วิ','#ffd36a')}}
 if(!RT.rush){RT.ruT=(RT.ruT==null?R(120,200):RT.ruT)-dt;if(RT.ruT<=0&&!RT.wev&&!RT.mobs.some(m=>(m.d.boss||m.d.mini)&&m.agg)){RT.ruT=R(220,340);const lv=MB[pool[0]].lv,n=Math.min(14,8+Math.floor(PL()/12));for(let i=0;i<n;i++){const m=spawnAround(pool[RI(0,pool.length-1)],240,420);m.rush=1;m.agg=1}RT.rush={end:gt+60,n,lv};ban('MONSTER RUSH! ปราบ '+n+' ตัวใน 60 วิ');RT.shk=6}}
 else{const left=RT.mobs.filter(m=>m.rush&&!m.dead&&!m.gone).length;RT.rush.left=left;
  if(left===0){const fast=RT.rush.end-gt>25;chest(P.x+R(-30,30),P.y+R(10,30),Math.max(RT.rush.lv,PL()-5),fast?2:1);ban(fast?'เคลียร์ RUSH ไวมาก! หีบใหญ่':'เคลียร์ RUSH! ได้หีบสมบัติ');gain(Math.round(expNext(P.blv)*.03),Math.round(jobNext(P.jlv,JOBS[P.job].t)*.03));P.rushW=(P.rushW||0)+1;RT.rush=null}
  else if(gt>RT.rush.end){RT.mobs.forEach(m=>{if(m.rush&&!m.dead){m.gone=1;fx(m.x,m.y,30,'#888',.4)}});msg('RUSH หมดเวลา มอนที่เหลือถอยกลับไปแล้ว','#aaa');RT.rush=null}}}
function wevTick(dt,M){const W=RT.wev;
 if(!W){if(M.town||M.tower||M.secret||P.dead)return;RT.weT=(RT.weT==null?R(150,270):RT.weT)-dt;if(RT.weT>0)return;RT.weT=R(300,480);const r=Math.random(),k=r<.42?'boss':r<.66?'dxp':r<.86?'meteor':'gold';wevStart(k,M);return}
 if(W.k==='dxp'){if(gt>W.end){msg('อีเวนต์ EXP x2 จบแล้ว','#aaa');RT.wev=null}return}
 if(W.k==='meteor'){if(W.n>0&&gt>W.nt){W.n--;W.nt=gt+R(.6,1.4);const a=R(0,6.28),r=R(80,520),x=cl(P.x+Math.cos(a)*r,60,M.sz-60),y=cl(P.y+Math.sin(a)*r,60,M.sz-60);tele(x,y,40,'#9ad8ff',1.1);RT.q.push({t:gt+1.1,f:()=>{fx(x,y,50,'#bfe8ff',.5);burst(x,y-10,'holy',14);const lv=Math.max(1,PL()),R2=Math.random();dropLoot(R2<.06?'gemr':R2<.25?(lv<45?'rore':'rmith'):R2<.4?(lv<45?'herby':'herbb'):R2<.5?'ore':'zeny',x,y,Math.round(lv*R(6,12)));if(Math.hypot(P.x-x,P.y-y)<40)txt(P.x,P.y-60,'โดนดาวตก!','#bfe8ff')}})}if(W.n<=0&&gt>W.nt+3){msg('ฝนดาวตกจบแล้ว','#aaa');RT.wev=null}return}
 if(W.k==='boss'){const m=W.m;if(P.map!==W.map){wevEnd(false,true);return}
  if(m.dead){wevEnd(true);return}if(gt>W.end){wevEnd(false);return}}}
function wevStart_core(k,M){if(k==='dxp'){RT.wev={k,end:gt+300};ban('อีเวนต์โลก: EXP x2 ห้านาที!');msg('ทุกคนในแดนนี้ได้ EXP สองเท่า 5 นาที','#ffd36a');return}
 if(k==='meteor'){RT.wev={k,n:22,nt:gt+2};ban('อีเวนต์โลก: ฝนดาวตก!');msg('ดาวตกจะร่วงลงมาพร้อมของหายาก วิ่งไปเก็บเร็ว','#bfe8ff');return}
 if(k==='gold'){const pool=mapPool(M);for(let i=0;i<3;i++){const id=pool[0],m=spawnAround(id,250,520);m.tr=1;m.agg=0;m.hp=m.mhp=Math.round(m.mhp*2.5);m.def=0;m.ttl=gt+45;m.exp*=3}ban('อีเวนต์โลก: ฝูงตัวขนสมบัติ!');msg('ตัวขนสมบัติ 3 ตัวโผล่พร้อมกัน','#ffd36a');return}
 const bs=Object.keys(MB).filter(id=>MB[id].boss&&!MB[id].n2).sort((a,b)=>(MB[a].lv>PL()+6?40:0)+Math.abs(MB[a].lv-PL())-((MB[b].lv>PL()+6?40:0)+Math.abs(MB[b].lv-PL()))),id=bs[RI(0,Math.min(1,bs.length-1))],m=spawnAround(id,320,460),gl=Math.max(1,(PL()+2)/m.lv);m.wb=1;m.hp=m.mhp=Math.round(m.mhp*.9*Math.min(6,gl**1.75));m.atk=Math.round(m.atk*.45*Math.min(1,((PL()+3)/m.lv)**1.6)*Math.min(4,gl**1.3));m.lv=Math.max(m.lv,PL()+2);m.agg=0;m.hx=m.x;m.hy=m.y;
 RT.wev={k:'boss',m,map:P.map,end:gt+300,pd:0,bd:0};const nb=RI(3,5);for(let i=0;i<nb;i++){const a=R(0,6.28),b=mkEvBot(m.x+Math.cos(a)*120,m.y+Math.sin(a)*90);RT.bots.push(b);fx(b.x,b.y,40,'#9ad8ff',.6)}
 ban('WORLD BOSS: '+m.d.n+'!');msg('บอสโลกบุกแดนนี้! นักผจญภัยมือเก๋า '+nb+' คนวาร์ปมาช่วย · ดาเมจของคุณยิ่งมากรางวัลยิ่งดี · 5 นาที','#ff9a6a');RT.shk=10}
function wevEnd_core(win,left){const W=RT.wev;RT.bots=RT.bots.filter(b=>!b.ev);if(left){RT.wev=null;return}
 if(win){const tot=W.pd+W.bd,sh=tot?W.pd/tot:0,lv=Math.max(PL(),W.m.lv),tier=sh>=.35?3:sh>=.12?2:1;if(W.pd>0){chest(P.x+R(-20,20),P.y+20,lv,tier);gain(Math.round(expNext(P.blv)*(.04+sh*.12)),Math.round(jobNext(P.jlv,JOBS[P.job].t)*.05));P.wbk=(P.wbk||0)+1}
  ban('ปราบบอสโลกสำเร็จ! ส่วนร่วม '+Math.round(sh*100)+'%');msg(W.pd>0?(tier===3?'คุณคือผู้ทำดาเมจสูงสุด ได้หีบใหญ่พิเศษ!':'ได้หีบรางวัลตามส่วนร่วม'):'คุณไม่ได้ช่วยตี เลยไม่ได้รางวัล','#ffd36a')}
 else{if(!W.m.dead){W.m.gone=1;fx(W.m.x,W.m.y,80,'#888',.6)}msg('บอสโลกหนีไปแล้ว...','#aaa')}RT.wev=null}
function drawFun_core(){const c=RT.cb,y0=H*.3;cx.save();cx.textAlign='left';
 if(c&&c.n>=3&&gt-c.t<5){const a=Math.min(1,(5-(gt-c.t))*1.5),pop=Math.max(0,.25-(gt-c.pop))*2;cx.globalAlpha=a;cx.lineJoin='round';
  cx.font=`700 ${Math.round(30*(1+pop))}px Kanit,sans-serif`;cx.lineWidth=5;cx.strokeStyle='rgba(0,0,0,.8)';cx.strokeText(c.n,12,y0);cx.fillStyle=c.n>=50?'#ff7a4a':c.n>=25?'#ffb34a':'#ffe08a';cx.fillText(c.n,12,y0);
  const w=cx.measureText(c.n).width;cx.font='700 12px Kanit,sans-serif';cx.lineWidth=3;cx.strokeText('COMBO',18+w,y0-12);cx.fillStyle='#fff';cx.fillText('COMBO',18+w,y0-12);cx.fillStyle='#bfe';cx.strokeText('+'+Math.round(Math.min(c.n,BAL.cbMax)*BAL.cbStep*100)+'% EXP',18+w,y0+1);cx.fillText('+'+Math.round(Math.min(c.n,BAL.cbMax)*BAL.cbStep*100)+'% EXP',18+w,y0+1);
  cx.fillStyle='rgba(0,0,0,.55)';cx.fillRect(12,y0+8,92,4);cx.fillStyle='#ffd36a';cx.fillRect(12,y0+8,92*Math.max(0,1-(gt-c.t)/5),4)}
 const ev=RT.wev;if(ev&&(ev.k==='boss'||ev.k==='dxp')){const s=ev.k==='dxp'?'EXP x2 · เหลือ '+Math.ceil((ev.end-gt)/60)+' นาที':'บอสโลก '+ev.m.d.n+' · '+Math.max(0,Math.round(ev.m.hp/ev.m.mhp*100))+'% · ส่วนร่วม '+Math.round(ev.pd/Math.max(1,ev.pd+ev.bd)*100)+'% · '+Math.max(0,Math.ceil(ev.end-gt))+' วิ';cx.globalAlpha=1;cx.font='700 13px Kanit,sans-serif';const w=cx.measureText(s).width+24,yy=y0+92;cx.fillStyle=ev.k==='dxp'?'rgba(60,44,8,.85)':'rgba(70,16,10,.88)';cx.fillRect(12,yy,w,26);cx.strokeStyle=ev.k==='dxp'?'#ffd36a':'#ff6a4a';cx.lineWidth=1.5;cx.strokeRect(12,yy,w,26);cx.fillStyle='#ffe6c8';cx.textAlign='left';cx.fillText(s,24,yy+18)}
 const tw=RT.tw;if(tw){const s=tw.st==='wait'?'หอคอย ชั้น '+tw.f+' · เริ่มใน '+Math.max(0,Math.ceil(tw.t-gt))+' วิ':'หอคอย ชั้น '+tw.f+' · เหลือ '+(tw.left??tw.n)+' ตัว';cx.globalAlpha=1;cx.font='700 14px Kanit,sans-serif';const w=cx.measureText(s).width+24,yy=y0+58;cx.fillStyle='rgba(40,16,60,.85)';cx.fillRect(12,yy,w,26);cx.strokeStyle='#b08aff';cx.lineWidth=1.5;cx.strokeRect(12,yy,w,26);cx.fillStyle='#ecdcff';cx.textAlign='left';cx.fillText(s,24,yy+18)}
 const r=RT.rush;if(r){cx.globalAlpha=1;cx.textAlign='center';const t=Math.max(0,Math.ceil(r.end-gt)),s='RUSH · เหลือ '+(r.left??r.n)+' ตัว · '+t+' วิ';cx.font='700 14px Kanit,sans-serif';const w=cx.measureText(s).width+24;const yy=y0+24;cx.fillStyle='rgba(60,10,10,.82)';cx.fillRect(12,yy,w,26);cx.strokeStyle=t<=10?'#ff6a4a':'#c9a24e';cx.lineWidth=1.5;cx.strokeRect(12,yy,w,26);cx.fillStyle=t<=10?'#ffb0a0':'#ffe6b0';cx.textAlign='left';cx.fillText(s,24,yy+18)}
 cx.restore()}
function kill_core(m){const d=m.d;m.dead=true;ugAdd(d.boss||d.mini?20:5);if(!d.boss)cbAdd(m);if(m.tr){chest(m.x,m.y,m.lv,1);ban('จับตัวขนสมบัติได้!');P.trK=(P.trK||0)+1}else if(d.boss||d.mini||m.elite)RT.hs=.1;m.rt=R(6,11);m.dieT=gt;m.st={};if(RT.tg===m){RT.tg=null;RT.pend=null}
 const ex=Math.round(m.exp*(1+S.expb/100)*(d.boss?1:cbMul())*(RT.wev&&RT.wev.k==='dxp'?2:1)*(d.boss||d.mini?1:BAL.xk*Math.max(BAL.lowMin,1-BAL.lowE*Math.max(0,PL()-m.lv-10))));gain(ex,Math.round(ex*.75));petGain(ex,d);dailyHit('kill');dailyHit('killm',1,d.id);if(d.n2)dailyHit('night');if(d.n2)P.nk=(P.nk||0)+1;P.kc[d.id]=(P.kc[d.id]||0)+1;
 for(const[id,r]of d.drops)if(Math.random()*100<r*(1+S.drop/100))dropLoot(id,m.x,m.y);
 if(m.elite){P.elk=(P.elk||0)+1;dropLoot('zeny',m.x,m.y,Math.round(d.lv*R(40,70)));if(Math.random()<.35){const L=Object.keys(IT).filter(id=>{const t=IT[id];return t.t==='eq'&&!t.x&&(t.lv||1)<=d.lv+10});if(L.length)dropLoot(L[RI(0,L.length-1)],m.x,m.y)}if(Math.random()<.3)dropLoot('sc2',m.x,m.y);ban('ปราบมอนทองคำ!');m.elite=0;m.hp=m.mhp=m.mhp/4|0;m.exp=m.exp/5|0}
 if(m.sum)m.gone=1;if(d.mini){m.gone=1;RT.shk=7;dropLoot('zeny',m.x,m.y,Math.round(d.lv*R(18,30)));if(Math.random()<.25){const L=Object.keys(IT).filter(id=>{const t=IT[id];return t.t==='eq'&&!t.x&&(t.lv||1)<=d.lv+8&&(t.lv||1)>=d.lv-30});if(L.length)dropLoot(L[RI(0,L.length-1)],m.x,m.y)}if(!m.sum){P.minit=P.minit||{};P.minit[P.map]=Date.now()+180000}ban('ปราบมินิบอส '+d.n+'!')}
 else if(!d.boss){if(Math.random()*100<.4*(1+S.drop/100))dropLoot('branch',m.x,m.y);dropLoot('zeny',m.x,m.y,Math.max(1,Math.round(d.lv*R(1.4,2.8)+R(0,4))*(d.n2?2:1)));if(Math.random()*100<.35*(1+S.drop/100)){const L=Object.keys(IT).filter(id=>{const t=IT[id];return t.t==='eq'&&!t.x&&(t.lv||1)<=d.lv+5&&(t.lv||1)>=d.lv-35});if(L.length){const id=L[RI(0,L.length-1)];dropLoot(id,m.x,m.y);txt(m.x,m.y-50,'ของหายาก!','#ffd36a')}}}
 if(d.card&&Math.random()*100<(d.boss?3:d.mini?1:.2)+P.kc[d.id]*.0004){dropLoot('c_'+d.id,m.x,m.y);ban('การ์ดหล่น!');RT.shk=6}
 {const c=STORY[P.story];if(c&&c.g){if(c.g.k==='kill'&&c.g.m===d.id)P.sprog++;if(c.g.k==='mvp'&&c.g.m===d.id&&!P.sdone){P.sdone=1;msg('ได้เศษผลึกต้นกำเนิด! กลับไปหาผู้เฒ่าที่เมือง','#bfeaff')}}}
 P.q.forEach(q=>{if(q.m===d.id&&q.h<q.n){q.h++;if(q.h===q.n)msg('ภารกิจล่า '+d.n+' ครบแล้ว! เปิดเมนูภารกิจเพื่อรับรางวัล','#ffd36a')}});
 if(d.boss){if(Math.random()<.4)dropLoot('sc3',m.x,m.y);if(Math.random()<.06)dropLoot('sc4',m.x,m.y)}if(d.mini&&Math.random()<.08)dropLoot('sc3',m.x,m.y);
 if(d.boss){m.gone=1;RT.shk=10;if(!m.sum)P.mvp[P.map]=Date.now()+(5+P.map*2)*60000;const z=d.lv*500;P.z+=z;P.mvpk=(P.mvpk||0)+1;ban('MVP! ปราบ '+d.n+' สำเร็จ');msg('รางวัล MVP '+fmt(z)+' z','#ffd36a')}}
function mobHit_core(m,mul,aoe){if(P.dead)return;m.atkT=gt;RT.lastHit=m.d.id+(aoe?'*':'');
 if(!aoe&&Math.random()*100>cl(80+m.hit-S.flee,5,95))return txt(P.x,P.y-44,'MISS','#9cf');
 let d=Math.max(1,Math.round((m.atk*R(.85,1.15)*mul*(80/(80+S.def))-S.sdef)*(1-S.red/100)*(m.d.boss||m.d.mini?1:1+Math.min(BAL.gapMax,BAL.gap*Math.max(0,m.lv-PL())))));
 if(RT.shield>0){const a=Math.min(RT.shield,d);RT.shield-=a;d-=a;if(RT.shield<=0){for(const k in RT.bf)if(SK[k].bf(1).shield)delete RT.bf[k];calc()}}
 if(!Number.isFinite(d))d=1;P.hp-=d;RT.hitT=gt;if(d>0){ugAdd(2.5);txt(P.x,P.y-44,d,'#ff6a5a');RT.shk=Math.max(RT.shk,aoe?9:2.5)}if(P.hp<=0)return die();
 const inf=m.d.inf;if(inf&&Math.random()*100<inf[1]*(1-Math.min(.7,S.vit/150))){const k=inf[0];if(!(RT.pst[k]>gt))msg('ติดสถานะ'+STN[k]+'!',STC[k]);RT.pst[k]=gt+STDUR[k];if(k==='stun'||k==='freeze')RT.pend=null}}
function die_core(){P.hp=0;P.dead=true;P.deaths=(P.deaths||0)+1;RT.tg=RT.mv=RT.npc=RT.pend=null;openWin('dead')}
function revive(){const M=MAPS[P.map];if(!M.town)P.bx=Math.max(0,P.bx-Math.floor(expNext(P.blv)*.01));P.dead=false;RT.pst={};enterMap(0,500,620);P.hp=Math.round(S.maxhp*.5);P.sp=Math.round(S.maxsp*.5);hideWin(true)}
function cast(id){if(!id||P.dead||!canAct())return;const s=SK[id],l=P.sk[id];if(!l)return;
 if((RT.cd[id]||0)>gt)return;if(P.sp<s.sp(l))return msg('SP ไม่พอ','#f99');
 if(s.t==='dmg'||(s.t==='aoe'&&!s.self)){const tg=RT.tg&&!RT.tg.dead?RT.tg:nearest(P,450);if(!tg)return msg('ไม่มีเป้าหมายใกล้ๆ','#f99');
  RT.tg=tg;RT.mv=null;RT.npc=null;if(D(P,tg)>(s.rng||S.range)+tg.r){RT.pend=id;return}doCast(id,tg)}
 else doCast(id,null)}
