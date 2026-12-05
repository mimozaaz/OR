// ===== PK: open-world PK vs adventurer bots — karma (white/orange/red names), no EXP, item drops on death, stolen-goods revenge, town guards, bounties =====
const PK_RED=100,PK_DARK=300;
const pkK=()=>P.karma||0;
function pkCol(k){return k>=PK_DARK?'#ff2a2a':k>=PK_RED?'#ff5a4a':k>0?'#ffa04a':'#ffffff'}
function pkTag(k){return k>=PK_DARK?'หัวแดงเข้ม':k>=PK_RED?'หัวแดง':k>0?'หัวส้ม':'หัวขาว'}
function pkPCol(){const k=pkK();return k>0?pkCol(k):P.pkOn?'#ffffff':'#f0e6cc'}
function pkPM(){const k=pkK();return k>=PK_RED?2:k>0?1.25:1}
function pkField(){const M=MAPS[P.map];return !!M&&!M.town&&P.map!==ARI&&P.map!==CSI&&P.map!==DGI}
function pkLbl(m){const k=m.pkk;if(k==='guard')return['ทหารเมือง Lv'+m.lv,'#ffd36a'];const tt=PKT[m.tier]||PKT.normal,tg=tt.n?'['+tt.n+'] ':'';if(k==='hunt')return['[นักล่าค่าหัว] '+tg+m.d.n+' Lv'+m.lv,'#7ad0ff'];if(k==='red')return['☠ '+tg+m.d.n+' Lv'+m.lv+(m.stash?' · ถือของคุณ':''),pkCol(m.km)];return['⚔ '+tg+m.d.n+' Lv'+m.lv+(m.fh==='m'?' · ท้าดวล':''),tt.c||'#ffffff']}
const PKT={newbie:{n:'มือใหม่',c:'#a8d0a8',hp:.6,atk:.6},normal:{n:'',c:null,hp:1,atk:1},strong:{n:'มือเก๋า',c:'#ffb070',hp:1.45,atk:1.35},god:{n:'เทพ',c:'#ffd36a',hp:2.6,atk:1.85}};
function pkTier(){const M=MAPS[P.map],m=/^(\d+)-(\d+)$/.exec(M.lv||''),hi=m?+m[2]:PL(),inst=!m;const w=inst?[.05,.4,.35,.2]:hi<20?[.45,.4,.13,.02]:hi<50?[.25,.45,.23,.07]:hi<80?[.15,.45,.28,.12]:[.08,.42,.32,.18];let r=Math.random();const T=['newbie','normal','strong','god'];for(let i=0;i<4;i++){r-=w[i];if(r<=0)return T[i]}return'normal'}
function pkBase(){const M=MAPS[P.map],m=/^(\d+)-(\d+)$/.exec(M.lv||'');return m?cl(PL(),+m[1],+m[2]+5):PL()}
function pkLvT(t){const b=pkBase();return t==='newbie'?Math.max(1,b-RI(5,12)):t==='strong'?Math.max(b,PL())+RI(4,9):t==='god'?Math.max(b,PL())+RI(12,20):b+RI(-3,3)}
function pkSpawn_core(kind,o={}){if(!o.tier&&kind!=='guard')o.tier=pkTier();const T=PKT[o.tier||'normal'];if(!o.lv&&kind!=='guard')o.lv=pkLvT(o.tier);
 const job=o.job&&JOBSPR[o.job]?o.job:kind==='guard'?'knight':AR_JOBS[RI(0,AR_JOBS.length-1)],nm=o.n||(kind==='guard'?'ทหารเมือง':BOTN[RI(0,BOTN.length-1)]);
 RT.pkSeq=(RT.pkSeq||0)+1;const id='pk_'+RT.pkSeq,lv=Math.max(1,Math.min(140,o.lv||PL()+RI(-3,kind==='red'?5:kind==='guard'?10:3)));
 const st={duel:[3.2,1,1],red:[4.2,1.22,1.2],hunt:[4,1.18,1.2],guard:[7,1.45,1.6]}[kind];
 mb(id,nm,lv,'beast','#ccc',{spr:JOBSPR[job],hpM:st[0]*T.hp,atkM:st[1]*T.atk,defM:st[2]*(T.hp>1?1.2:1),spd:kind==='duel'?75:kind==='guard'?100:92,aggro:kind==='duel'?0:1,drops:[]});
 const m=spawnAround(id,kind==='duel'?220:260,kind==='duel'?380:360);m.pkk=kind;m.jb=job;m.tier=o.tier||'normal';m.exp=0;m.hx=null;
 if(kind==='red'){m.km=o.km||RI(PK_RED,520);m.agg=1}
 if(kind==='hunt'||kind==='guard')m.agg=1;
 if(kind==='duel')m.da=Math.random()<.4;
 if(m.tier==='god'&&kind!=='guard')msg('⚠ ผู้เล่นระดับเทพ '+nm+' Lv'+lv+' อยู่ใกล้ ๆ','#ffd36a');fx(m.x,m.y,40,kind==='red'?'#ff4a3a':kind==='hunt'?'#7ad0ff':kind==='guard'?'#ffd36a':'#ffffff',.6);return m}
const PK_RED_MAX=3; // หัวแดง/นักล่าพร้อมกันสูงสุด
function pkTick(dt){
 if(!P||!P.name||P.dead)return;const M=MAPS[P.map];
 RT.pkDec=(RT.pkDec||0)+dt;if(RT.pkDec>=120){RT.pkDec=0;if(P.karma>0)P.karma--}
 if(pkK()>=PK_RED&&!P.pkOn)P.pkOn=1;
 const L=RT.mobs.filter(m=>m.pkk&&!m.dead&&!m.gone);
 for(const m of L){const d=D(m,P);
  if(m.pkk==='duel'&&m.da&&!m.fh&&d<230){m.fh='m';m.agg=1;msg(m.d.n+' ('+JOBS[m.jb].n+') ท้าดวลคุณ! สู้กลับได้โดยไม่เสียค่ากรรม','#ffd8a0')}
  if((m.pkk!=='duel'||m.fh)&&!m.ft)m.agg=1; // m.ft = เป้าที่ไม่ใช่ผู้เล่น (62-pk-ffa)
  if(d>950&&m.pkk!=='guard')m.gone=1}
 if(M.town){
  if(pkK()>=PK_RED&&gt>(RT.pkGrace||0)&&gt>(RT.gdT||0)&&!L.some(m=>m.pkk==='guard')){
   if(!RT.gW){RT.gW=gt+5;msg('ทหารเมืองจำหน้าหัวแดงอย่างคุณได้! (ออกจากเมืองหรือสู้ก็ได้)','#ff8a6a')}
   else if(gt>RT.gW){RT.gW=0;const n=pkK()>=PK_DARK?3:2;for(let i=0;i<n;i++)pkSpawn('guard');ban('ทหารเมืองบุกจับ!')}}
  return}
 if(!P.pkOn||!pkField())return;
 if(!RT.pkT)RT.pkT=gt+8;if(gt<RT.pkT)return;RT.pkT=gt+R(10,18);
 const nd=L.filter(m=>m.pkk==='duel').length,nr=L.filter(m=>m.pkk==='red'||m.pkk==='hunt').length;
 if(nr<PK_RED_MAX){const k=pkK(),st=P.pkStash||[];
  if(k>=PK_RED&&Math.random()<.35){pkSpawn('hunt',{lv:PL()+RI(0,6)});ban('นักล่าค่าหัวตามล่าคุณ!');return}
  if(Math.random()<.3){if(st.length&&Math.random()<.5){const s=st[st.length-1],m=pkSpawn('red',{n:s.n,job:s.job,lv:Math.max(s.lv,PL()-2),km:s.km});m.stash=s;ban('เจอ '+s.n+' ที่ปล้นของคุณ!');msg('ล้มเขาให้ได้เพื่อชิงของคืน','#ffb0a0')}else{const m=pkSpawn('red');msg('☠ '+m.d.n+' หัวแดงกำลังล่าคุณ!','#ff6a5a')}return}}
 if(nd<2&&Math.random()<.75)pkSpawn('duel')}
function pkKill(m){m.dead=true;m.dieT=gt;m.gone=1;m.rt=9;m.st={};if(RT.tg===m){RT.tg=null;RT.pend=null}
 const k=m.pkk,mine=!!m.fh;burst(m.x,m.y-18,'crit',10);
 if(k==='guard'){P.karma=pkK()+20;RT.gdT=gt+30;msg('ล้มทหารเมือง · ค่ากรรม +20 · ทหารชุดใหม่จะมาอีกใน 30 วิ','#ff8a6a');save();return}
 if(!mine)return;
 if(k==='duel'&&m.fh==='p'){const was=pkK();P.karma=was+40;P.pkMur=(P.pkMur||0)+1;msg('ฆ่าคนหัวขาวที่ไม่ได้ลงมือก่อน · ค่ากรรม +40 (รวม '+P.karma+')','#ff8a6a');if(was<PK_RED&&P.karma>=PK_RED){ban('คุณกลายเป็นหัวแดง!');msg('หัวแดง: ปิด PK ไม่ได้ · ร้านขายแพง x2 · ทหารเมืองไล่จับ · นักล่าค่าหัวตามล่า · ตายแล้วของร่วงง่ายขึ้น','#ff6a5a')}}
 else if(k==='duel')msg('ป้องกันตัวสำเร็จ · ไม่เสียค่ากรรม','#bfe8ff');
 const tm={newbie:.6,normal:1,strong:1.6,god:3}[m.tier]||1;let z=Math.round(tm*m.lv*(k==='red'?R(60,110)*(1+(m.km||0)/400):k==='hunt'?R(30,50):R(15,30)));
 if(k==='red'){P.pkB=(P.pkB||0)+1;msg('ค่าหัว '+m.d.n+' · +'+fmt(z)+' z','#ffd36a')}
 dropLoot('zeny',m.x,m.y,z);
 const ich=Math.min(.95,(k==='red'?.45:k==='hunt'?.3:.2)*tm);if(Math.random()<ich){try{const fam=['sword','mage','archer','acol','thief','merch'][RI(0,5)],rar=gRoll(m.tier==='god'?'mini':k==='red'||m.tier==='strong'?'elite':'norm'),id=genItem(m.lv+RI(-2,3),rar,Math.random()<.6?gFam():fam);dropLoot(id,m.x+R(-20,20),m.y+R(-10,10),1);if(rar>=3)fx(m.x,m.y,50,GRC[rar],.8)}catch(e){}}
 if(Math.random()<(k==='red'?.5:.25))dropLoot(PL()>40?'wpot':'ypot',m.x,m.y);
 if(m.stash){const s=m.stash;for(const e of s.items){if(IT[e.id]&&IT[e.id].t==='eq')P.inv.push(e);else if(IT[e.id])addItem(e.id,e.q||1)}if(s.z)P.z+=s.z;P.pkStash=(P.pkStash||[]).filter(x=>x!==s);RT.dirty=1;ban('ชิงของคืนจาก '+s.n+'!');msg('ได้ของคืน '+s.items.length+' อย่าง'+(s.z?' + '+fmt(s.z)+' z':''),'#9fe08f')}
 save()}
function pkLose(by){const k=pkK(),red=k>=PK_RED,lost=[];
 for(let i=0;i<(red?2:1);i++)if(Math.random()<(red?.9:.5)){const L=[];P.inv.forEach((e,j)=>{const d=IT[e.id];if(d&&d.t!=='card')L.push(j)});if(!L.length)break;const j=L[RI(0,L.length-1)],e=P.inv[j],d=IT[e.id];
  if(d.t==='eq'){P.inv.splice(j,1);lost.push(e)}else{const n=Math.max(1,Math.ceil((e.q||1)*R(.3,.6)));e.q=(e.q||1)-n;if(e.q<=0)P.inv.splice(j,1);lost.push({id:e.id,q:n})}}
 if(Math.random()<(red?Math.min(.5,.2+k/2000):.08)){const sl=Object.keys(P.eq).filter(s=>P.eq[s]);if(sl.length){const s=sl[RI(0,sl.length-1)];lost.push(P.eq[s]);P.eq[s]=null;RT.gl=null;calc()}}
 const zl=Math.floor(P.z*(red?.05:.02));P.z-=zl;RT.dirty=1;
 if(lost.length||zl){const st=P.pkStash=P.pkStash||[];st.push({n:by.d.n,job:by.jb,lv:by.lv,km:by.km||RI(PK_RED,300),items:lost,z:zl});while(st.length>6)st.shift();
  const nm=e=>{try{return IT[e.id].t==='eq'?itemName(e):IT[e.id].n+' ×'+e.q}catch(_){return e.id}};
  setTimeout(()=>{msg(by.d.n+' ปล้นไป: '+(lost.map(nm).join(', ')||'-')+(zl?' · '+fmt(zl)+' z':''),'#ff8a6a');msg('เขาจะกลายเป็นหัวแดง ถ้าเจอแล้วล้มได้ ของจะกลับมา (ดูในเมนู PK)','#ffb0a0')},300)}
 save()}
// hooks
{const _n=nearest;nearest=function(o,max,nb){const s=[];for(const m of RT.mobs)if(m.pkk==='duel'&&!m.fh&&!m.dead){s.push(m);m.dead=true}try{return _n(o,max,nb)}finally{for(const m of s)m.dead=false}}}
{mw('hurt',function(_h,m,...a){if(m&&m.pkk&&!m.dead){if(m.pkk==='duel'&&!m.fh){if(RT.tg!==m)return;m.fh='p';msg('คุณลงมือก่อนกับ'+m.d.n+' (หัวขาว) · ถ้าฆ่าจะได้ค่ากรรม +40','#ffb070')}RT.pkCT=gt}return _h(m,...a)})}
{mw('mobHit',function(_mh,m,...a){if(m&&m.pkk){if(!m.fh)m.fh='m';RT.pkBy=m;RT.pkCT=gt}return _mh(m,...a)})}
{mw('kill',function(_k,m){if(m&&m.pkk)return pkKill(m);const r=_k(m);if(P.karma>0)P.karma--;return r})}
{mw('die',function(_d,...a){const M=MAPS[P.map],by=RT.pkBy&&gt-(RT.pkCT||-99)<8?RT.pkBy:null,town=M&&M.town;const r=_d(...a);
 if(P.dead&&by){if(town&&by.pkk==='guard'){const f=Math.min(P.z,Math.round(P.z*.08+pkK()*50));P.z-=f;P.karma=Math.max(0,pkK()-60);RT.mobs.forEach(m=>{if(m.pkk==='guard')m.gone=1});setTimeout(()=>msg('ถูกทหารจับ · เสียค่าปรับ '+fmt(f)+' z · ค่ากรรม -60 (เหลือ '+pkK()+')','#ff8a6a'),300);save()}
  else if(P.pkOn&&pkField())pkLose(by)}
 RT.pkBy=null;return r})}
{const _rv=revive;revive=function(...a){const r=_rv(...a);RT.pkGrace=gt+45;RT.gW=0;return r}}
{mw('enterMap',function(_em,i,x,y){_em(i,x,y);RT.pkT=gt+8;RT.gW=0;for(const k in MB)if(k.startsWith('pk_')&&!RT.mobs.some(m=>m.d.id===k))delete MB[k]})}
{mw('updBots',function(_ub,dt,M){try{pkTick(dt)}catch(e){}_ub(dt,M)})}
{mw('act',function(_a,a,v){
 if(a==='pkt'){if(P.pkOn){if(pkK()>=PK_RED)return msg('หัวแดงปิด PK ไม่ได้ ต้องให้ค่ากรรมต่ำกว่า '+PK_RED+' ก่อน (ฆ่ามอนลดทีละ 1)','#f99');if(gt-(RT.pkCT||-99)<20)return msg('ยังอยู่ในการต่อสู้ รออีก '+Math.ceil(20-(gt-RT.pkCT))+' วิ','#f99');P.pkOn=0;RT.mobs.forEach(m=>{if(m.pkk&&m.pkk!=='guard')m.gone=1});msg('ปิด PK แล้ว','#bfe8ff')}else{P.pkOn=1;RT.pkT=gt+6;ban('เปิด PK!');msg('ตายระหว่างเปิด PK ของอาจร่วงได้ · ในเมืองปลอดภัย','#ffb070')}save();refresh();return}
 if(a==='buy'&&pkK()>=PK_DARK)return msg('พ่อค้า: ข้าไม่ขายให้หัวแดงเข้มอย่างเจ้า!','#f99');
 return _a(a,v)})}
WIN.pk=()=>{const k=pkK(),st=P.pkStash||[];
 let h=`<div class="kv"><span>สถานะ PK</span><b style="color:${P.pkOn?'#ff8a6a':'#9fe08f'}">${P.pkOn?'เปิด':'ปิด'}</b></div><div class="kv"><span>ค่ากรรม</span><b style="color:${pkCol(k)}">${k} · ${pkTag(k)}</b></div>`;
 h+=`<button class="wide" data-a="pkt">${P.pkOn?'ปิด PK':'เปิด PK'}</button>`;
 h+=`<h4>กติกา</h4><p class="sub">• เปิด PK แล้วจะเจอนักผจญภัยที่เปิด PK (⚔ หัวขาว) และหัวแดง (☠) ในแผนที่ล่ามอน ดันเจี้ยน และหอคอย (ในเมืองกับอารีน่าไม่มี) · มีทั้งมือใหม่ ทั่วไป มือเก๋าที่เก่งกว่าคุณ และระดับเทพ ยิ่งแมพสูง/ดันเจี้ยน/หอคอยยิ่งเจอคนเก่งบ่อย · ยิ่งเก่งยิ่งได้ zeny และของดีขึ้น<br>• ฆ่าคนไม่ได้ EXP ได้แค่ zeny กับของดรอป<br>• ลงมือก่อนกับหัวขาวแล้วฆ่าเขา = ค่ากรรม +40 · ถ้าเขาลงมือก่อน = ป้องกันตัว ไม่เสียกรรม<br>• ฆ่าหัวแดงไม่เสียกรรม และได้ค่าหัว · ฆ่ามอน 1 ตัว ค่ากรรม -1 · ทุก 2 นาที -1<br>• ค่ากรรม 1-99 หัวส้ม: ร้านแพงขึ้น 25%<br>• ${PK_RED}+ หัวแดง: ปิด PK ไม่ได้ · ร้านแพง x2 · ทหารเมืองไล่จับ (โดนจับเสียค่าปรับ แต่กรรม -60) · นักล่าค่าหัวตามล่า<br>• ${PK_DARK}+ หัวแดงเข้ม: ร้าน NPC ไม่ขายของให้<br>• ตายเพราะคนขณะเปิด PK: หัวขาว 50% เสียของในกระเป๋า 1 อย่าง, 8% เสียของที่ใส่ · หัวแดงเสียกระเป๋าได้ 2 อย่างและของที่ใส่ 20-50% · เสีย zeny 2% (หัวแดง 5%)</p>`;
 h+=`<h4>ของที่ถูกปล้น (${st.length}/6)</h4>`+(st.length?st.map(s=>row('☠ '+esc(s.n)+' Lv'+s.lv,s.items.map(e=>{try{return IT[e.id].t==='eq'?itemName(e):IT[e.id].n+' ×'+e.q}catch(_){return'?'}}).join(', ')+(s.z?' · '+fmt(s.z)+' z':''),'')).join('')+'<p class="sub">เปิด PK แล้วออกล่ามอน มีโอกาสเจอคนเหล่านี้ ล้มได้ของคืน</p>':'<p class="empty">ยังไม่เคยโดนปล้น</p>');
 h+=`<p class="sub">ฆ่าหัวแดงไปแล้ว ${P.pkB||0} คน · ฆ่าหัวขาว ${P.pkMur||0} คน</p>`;
 return['PK · ค่ากรรม',h]};
{const _m=WIN.menu;WIN.menu=()=>{const r=_m();return[r[0],r[1].replace('</div>',`<button class="tile" data-a="win" data-v="pk"><img src="${GI('sword','#ff6a5a')}" alt="">PK</button></div>`)]}}
{const b=document.createElement('button');b.id='pkb';b.dataset.a='win';b.dataset.v='pk';document.body.appendChild(b);
 const st=document.createElement('style');st.textContent='#pkb{position:fixed;right:8px;z-index:5;font:600 11px Kanit,sans-serif;padding:3px 9px;border-radius:10px;border:1px solid #5a4a2a;background:rgba(20,16,12,.8);color:#e8e2d4;pointer-events:auto}';document.head.appendChild(st);
 let last='';setInterval(()=>{try{const r=$('#mapn').getBoundingClientRect(),k=pkK(),t=P.pkOn?'⚔ PK เปิด'+(k?' · กรรม '+k:''):'PK ปิด'+(k?' · กรรม '+k:'');b.style.top=(r.bottom+4)+'px';if(t!==last){last=t;b.textContent=t}b.style.color=P.pkOn||k?pkCol(k):'#bfb6a4';b.style.borderColor=P.pkOn?pkCol(k):'#5a4a2a'}catch(e){}},400)}
