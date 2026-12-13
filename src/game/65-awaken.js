// ===== ตื่นรู้ · ต้นไม้ติดตัว Lv100+ · อาวุธในตำนาน · สมุดล่า★ · ศัตรูคู่แค้น (Nemesis) =====
// ---------- ตื่นรู้ ----------
function awJob(){const J=JOBS[P.job]||{};const j=J.t===2?P.job:J.t===3?P.jprev:null;return j&&AWK[j]?j:null}
function awS(){return P.awq||(P.awq={k:0,b:0})}
const AWNEED={k:300,b:1,core:10,z:1000000};
function awReady(){const q=awS();return PL()>=100&&q.k>=AWNEED.k&&q.b>=AWNEED.b&&cnt('duskcore')>=AWNEED.core&&P.z>=AWNEED.z}
function awDo(){const j=awJob();if(!j||(P.awk||{})[j]||!awReady())return;P.awk=P.awk||{};ogTake('duskcore',AWNEED.core);P.z-=AWNEED.z;P.awk[j]=1;P.awq={k:0,b:0};P.skp=(P.skp||0)+15;
 RT.flash=.3;RT.shk=18;RT.hs=.2;fx(P.x,P.y,160,'#ffe08a',1.6);fx(P.x,P.y,90,'#fff',1);ban('⚡ '+JOBS[j].n+' ตื่นรู้!');msg('ได้สกิลตื่นรู้ 3 อย่าง และแต้มสกิล +15 (ดูในแท็บสกิล)','#ffe08a');calc();save()}
function awHTML(){const j=awJob(),q=awS(),A=P.awk||{};let h='<p class="sub">อาชีพขั้น 2 ทุกสายปลุกพลังได้หลัง Lv 100 ได้ Ultimate 1 ท่า + สกิลติดตัว 2 อย่าง และแต้มสกิล +15 (อาชีพลับใช้การตื่นรู้ของอาชีพขั้น 2 เดิม)</p>';
 if(!j)return h+'<p class="sub">ต้องเป็นอาชีพขั้น 2 หรืออาชีพลับก่อน</p>';const[n,,d,p1,p2]=AWK[j];
 h+=`<h4>${JOBS[j].n} → ${n}</h4><p class="sub">⚡ ${d}<br>ติดตัว: ${p1[0]} (${p1[2]}) · ${p2[0]} (${p2[2]})</p>`;
 if(A[j])return h+'<p class="sub" style="color:#ffe08a">✓ ตื่นรู้แล้ว สกิลอยู่ในแท็บสกิล ใต้หัวข้อ '+JOBS[j].n+'</p>';
 const ok=(c,t)=>`<div style="color:${c?'#bfe8a0':'#bbb'}">${c?'✓':'○'} ${t}</div>`;
 h+=ok(PL()>=100,'Lv 100 ขึ้นไป (ตอนนี้ '+PL()+')')+ok(q.k>=AWNEED.k,'ปราบมอน Lv 100+ '+Math.min(q.k,AWNEED.k)+'/'+AWNEED.k)+ok(q.b>=AWNEED.b,'จากนั้นล้ม MVP หรือมินิบอส Lv 100+ '+Math.min(q.b,1)+'/1')+ok(cnt('duskcore')>=AWNEED.core,'แกนสนธยา '+cnt('duskcore')+'/'+AWNEED.core)+ok(P.z>=AWNEED.z,'Zeny '+fmt(P.z)+'/'+fmt(AWNEED.z));
 return h+`<p><button data-a="awk" ${awReady()?'':'disabled'}>⚡ ตื่นรู้</button></p>`}
{const _dc=doCast;doCast=function(id,tg){const s=SK[id];const sp0=P.sp;const r=_dc(id,tg);try{if(s&&s.ult&&P.sp<sp0){RT.flash=.22;RT.shk=Math.max(RT.shk||0,14);RT.hs=.12;fx(P.x,P.y,130,'#ffe08a',1.2);ban('⚡ '+s.n+'!')}}catch(e){}return r}}
// ---------- ต้นไม้ติดตัว ----------
const TREE=[['พลังทำลาย','#ff8a6a',[['ใจนักรบ',{atkPct:2,matkPct:2}],['คมกริบ',{crit:1}],['ล้มยักษ์',{boss:3}],['ทะลวงเกราะ',{atkPct:1,matkPct:1,hit:6}]]],
 ['ทนทาน','#8ad0ff',[['เลือดหนา',{hpPct:3}],['หนังหนา',{red:1}],['กำแพง',{def:8,mdef:4}],['ฟื้นตัว',{hpr:4,spr:1}]]],
 ['คล่องแคล่ว','#bfe8a0',[['มือไว',{aspd:1.5}],['หลบหลีก',{flee:6}],['ฝีเท้า',{spd:2}],['ตาแม่น',{hit:6,crit:.5}]]],
 ['โชคลาภ','#ffd36a',[['นักสะสม',{drop:3}],['ผู้รู้',{expb:3}],['ดวงดี',{luk:2}],['สูบชีวิต',{ls:.6}]]]];
const TRN={atkPct:'ATK%',matkPct:'MATK%',crit:'คริ',boss:'ดาเมจบอส%',hit:'HIT',hpPct:'HP%',red:'ลดดาเมจ%',def:'DEF',mdef:'MDEF',hpr:'ฟื้น HP',spr:'ฟื้น SP',aspd:'ความเร็วตี%',flee:'FLEE',spd:'เดินเร็ว%',drop:'ดรอป%',expb:'EXP%',luk:'LUK',ls:'ดูดเลือด%'};
function trT(){return P.tree||(P.tree={})}
function trTotal(){return Math.max(0,PL()-100)+Math.floor((P.twBest||0)/10)+Object.keys(P.awk||{}).length*2}
function trUsed(){let n=0;const T=trT();for(const k in T)n+=T[k];return n}
function trB(){const o={},T=trT();TREE.forEach((br,bi)=>br[2].forEach((nd,ni)=>{const r=T[bi+'-'+ni]||0;if(r)for(const k in nd[1])o[k]=(o[k]||0)+nd[1][k]*r}));return o}
function trHTML(){const T=trT(),tot=trTotal(),used=trUsed();let h=`<p class="sub">แต้มติดตัว <b>${tot-used}</b> / ${tot} · ได้ 1 แต้มทุกเลเวลหลัง Lv 100, 1 แต้มทุก 10 ชั้นหอคอย, 2 แต้มต่อการตื่นรู้ · ปุ่มถัดไปเปิดเมื่อปุ่มก่อนหน้า ≥3</p>`;
 TREE.forEach(([bn,col,nodes],bi)=>{h+=`<h4 style="color:${col}">${bn}</h4>`;nodes.forEach(([nn,b],ni)=>{const id=bi+'-'+ni,r=T[id]||0,lock=ni>0&&(T[bi+'-'+(ni-1)]||0)<3;
  h+=row(`${lock?'🔒 ':''}${nn} <span class="lv">${r}/5</span>`,Object.keys(b).map(k=>TRN[k]+' +'+(b[k]*Math.max(1,r))+(r?'':' /ขั้น')).join(' · '),`<button data-a="trp" data-v="${id}" ${!lock&&r<5&&used<tot?'':'disabled'}>+</button>`)})});
 return h+`<p><button data-a="trr">รีเซ็ตแต้ม (ฟรีในเมือง)</button></p>`}
// ---------- สมุดล่า ★ ----------
function hbStar(n){return n>=1000?3:n>=500?2:n>=100?1:0}
function hbStars(){let s=0;for(const k in P.kc||{})if(MB[k])s+=hbStar(P.kc[k]);return s}
function hbMaster(){let n=0;for(const k in P.kc||{})if(MB[k]&&P.kc[k]>=1000)n++;return n}
TITLES.push({id:'t_awk',n:'ผู้ตื่นรู้',d:'ตื่นรู้อาชีพใดก็ได้',c:()=>Object.keys(P.awk||{}).length>=1,b:{atkPct:3,matkPct:3,hpPct:3}},
 {id:'t_awk3',n:'สามวิญญาณตื่น',d:'ตื่นรู้ 3 อาชีพ',c:()=>Object.keys(P.awk||{}).length>=3,b:{atkPct:6,matkPct:6,hpPct:6,aspd:3}},
 {id:'t_hb30',n:'นักล่าฝึกหัด',d:'สมุดล่า 30★',c:()=>hbStars()>=30,b:{atkPct:2,matkPct:2,drop:3}},
 {id:'t_hb100',n:'นักล่าผู้ช่ำชอง',d:'สมุดล่า 100★',c:()=>hbStars()>=100,b:{atkPct:4,matkPct:4,drop:6,crit:2}},
 {id:'t_hb250',n:'นักล่าในตำนาน',d:'สมุดล่า 250★',c:()=>hbStars()>=250,b:{atkPct:7,matkPct:7,drop:10,crit:4,boss:5}},
 {id:'t_nem',n:'ผู้ล้างแค้น',d:'ปราบศัตรูคู่แค้น',c:()=>(P.nemK||0)>=1,b:{atkPct:3,matkPct:3,red:2}},
 {id:'t_nem5',n:'ฝันร้ายของฝันร้าย',d:'ปราบศัตรูคู่แค้น 5 ครั้ง',c:()=>(P.nemK||0)>=5,b:{atkPct:6,matkPct:6,red:4,boss:4}},
 {id:'t_lgd',n:'ผู้ถืออาวุธตำนาน',d:'ได้อาวุธในตำนาน',c:()=>((P.lgOwn||[]).length)>=1,b:{atkPct:3,matkPct:3,crit:2}});
{const _cs=csB;csB=function(){const o=Object.assign({},_cs()||{});try{const t=trB();for(const k in t)o[k]=(o[k]||0)+t[k];const hm=Math.min(15,hbMaster()*.15);o.atkPct=(o.atkPct||0)+hm;o.matkPct=(o.matkPct||0)+hm}catch(e){}return o}}
// ---------- อาวุธในตำนาน ----------
(()=>{try{for(const[id,,wt]of LGW){const d=IT[id];d.base=gBase('w',wt,150);d.id=id}
 if(P&&P.limbo&&P.limbo.length){const left=[];for(const q of P.limbo){if(q&&q.e&&IT[q.e.id]&&/^lg_|^aw_/.test(q.e.id)){if(q.slot&&!P.eq[q.slot])P.eq[q.slot]=q.e;else P.inv.push(q.e)}else left.push(q)}P.limbo=left}}catch(e){console.error('lgd',e)}})();
mw('eqInfo',function(next,d,...a){let r=next(d,...a);try{if(d&&d.lgd)r+=' · <span style="color:'+LGFX[d.lgd]+'">✦ '+d.d.replace('ตำนาน · ','')+'</span>'}catch(e){}return r});
function lgW(){const e=P.eq.w,d=e&&IT[e.id];return d&&d.lgd?d.lgd:null}
function lgDrop(x,y,why){const J=JOBS[P.job]||{},mine=LGW.filter(w=>(J.w||[]).includes(w[2])),L=mine.length&&Math.random()<.7?mine:LGW,w=L[RI(0,L.length-1)];dropLoot(w[0],x,y,1);(P.lgOwn=P.lgOwn||[]).includes(w[0])||P.lgOwn.push(w[0]);
 fx(x,y,140,LGFX[w[3]],1.4);RT.flash=.2;RT.shk=14;ban('✦ อาวุธในตำนาน: '+w[1]+'!');msg('✦ '+(why||'')+' ดรอป '+w[1],'#ffd36a')}
mw('hurt',function(next,m,d,c,big,nk){try{const L=lgW();if(L&&m&&!m.dead&&!RT._lgp&&d>0){
 if(L==='execute'&&!m.d.boss&&!m.d.mini&&!m.nem&&m.hp-d<m.mhp*.15){d=Math.max(d,m.hp);txt(m.x,m.y-40,'ปลิดชีพ!','#e0e0e0')}
 else if(L==='holy'&&gt>(RT.lgT||0)&&Math.random()<.2){RT.lgT=gt+.5;d=Math.round(d*(m.d.boss||m.d.mini?2.6:1.3));fx(m.x,m.y-20,60,LGFX.holy,.7);txt(m.x,m.y-50,'พิพากษา!','#fff2a0')}
 else if(gt>(RT.lgT||0)&&Math.random()<.2){RT.lgT=gt+.5;RT._lgp=1;try{const near=(r)=>RT.mobs.filter(o=>o!==m&&!o.dead&&Math.hypot(o.x-m.x,o.y-m.y)<r);
  if(L==='chain'){let pv=m;for(const o of near(220).slice(0,4)){fx((pv.x+o.x)/2,(pv.y+o.y)/2,30,LGFX.chain,.5);burst(o.x,o.y-14,'wind',5);hurt(o,Math.round(d*.6),'#bfe0ff',0,1);pv=o}txt(m.x,m.y-50,'สายฟ้า!','#bfe0ff')}
  else if(L==='meteor'){fx(m.x,m.y,110,LGFX.meteor,1);burst(m.x,m.y,'fire',14);RT.shk=Math.max(RT.shk||0,8);for(const o of near(110))hurt(o,Math.round(d*1.5),'#ff9a3a',0,1);d=Math.round(d*1.5)}
  else if(L==='clone'){const g=RT.gen;RT.q.push({t:gt+.15,f:()=>{if(g!==RT.gen||m.dead)return;RT._lgp=1;try{fx(m.x,m.y-16,40,LGFX.clone,.6);hurt(m,Math.round(d*.8),'#c0a0ff',0,1)}finally{RT._lgp=0}}});txt(m.x,m.y-50,'เงาแฝด!','#c0a0ff')}
  else if(L==='inferno'){fx(m.x,m.y,100,LGFX.inferno,.9);for(const o of near(100)){hurt(o,Math.round(d*.7),'#ff6a2a',0,1);inflictM(o,'burn')}inflictM(m,'burn')}
  else if(L==='frost'){inflictM(m,'freeze');fx(m.x,m.y,90,LGFX.frost,.9);for(const o of near(90))hurt(o,Math.round(d*.5),'#9ae8ff',0,1)}}finally{RT._lgp=0}}}}catch(e){RT._lgp=0}
 return next(m,d,c,big,nk)});
// ---------- ศัตรูคู่แค้น ----------
const NEMN=['ผู้กินวีรชน','เขี้ยวแค้น','ผู้หัวเราะในความตาย','ผู้ไม่เคยลืม','มือเปื้อนเลือด','เงาที่ตามติด','ผู้เก็บกระดูก'];
mw('mobHit',function(next,m,...a){if(m&&!m.dead)RT.lastAtk=m;return next(m,...a)});
mw('die',function(next,...a){const r=next(...a);try{if(P.dead)nemOnDie()}catch(e){console.error(e)}return r});
function nemOK(){const M=MAPS[P.map];return M&&!M.town&&P.map!==TWI&&!RT.dg&&!RT.cs&&!M.arena}
function nemOnDie(){const m=RT.lastAtk;if(!m||m.tw||m.d.wb)return;
 if(m.nem&&P.nem){const N=P.nem;N.rank++;N.w=(N.w||0)+1;const st=Math.round(P.z*.05);P.z-=st;N.loot=(N.loot||0)+st;msg('☠ '+N.n+' ฆ่าเจ้าอีกครั้ง! เก่งขึ้นเป็นขั้น '+N.rank+' และขโมยไป '+fmt(st)+'z','#ff7a7a');despawnNem();return}
 if(P.nem||!nemOK()||m.sum||m.d.boss)return;const ep=NEMN[RI(0,NEMN.length-1)];P.nem={id:m.d.id,n:m.d.n+' '+ep,rank:1,w:1,loot:0,base:m.d.n};RT.nemNext=gt+90;
 const nn=P.nem.n;setTimeout(()=>msg('☠ '+nn+' จำหน้าเจ้าได้แล้ว... มันจะกลับมาตามล่า (ดูที่กระดานล่า)','#ff7a7a'),1500)}
function despawnNem(){const i=RT.mobs.findIndex(o=>o.nem);if(i>=0)RT.mobs.splice(i,1);RT.nemNext=gt+R(150,300)}
function nemTick(){if(!P||!P.nem||P.dead||!RT.mobs)return;const ex=RT.mobs.find(o=>o.nem&&!o.dead);
 if(ex){if(gt>ex.nemEnd){despawnNem();msg('☠ '+P.nem.n+' หายเข้าไปในเงามืด... มันจะกลับมา','#ff9a9a')}return}
 if(!nemOK()||!MB[P.nem.id])return;if(!RT.nemNext){RT.nemNext=gt+60;return}if(gt<RT.nemNext)return;RT.nemNext=gt+R(240,420);
 const N=P.nem,m=spawnAround(N.id,300,420);m.nem=1;m.agg=1;m.hx=null;m.lv=PL()+N.rank;m.nemEnd=gt+180;m.d=Object.assign({},m.d,{n:'☠ '+N.n+' ['+N.rank+']',sz:(m.d.sz||1)*1.55,mini:1,aggro:1,spd:(m.d.spd||60)*1.15});
 m.hp=m.mhp=Math.round(Math.max(m.mhp*3,pkDps()*18*(1+.35*N.rank)));const per=S.maxhp*(.07+.012*N.rank);m.atk=Math.round((per/Math.max(.1,1-(S.red||0)/100)+(S.sdef||0))*(80+(S.def||0))/80);m.hit=Math.max(m.hit||0,S.flee+20);
 RT.shk=10;ban('☠ ศัตรูคู่แค้น '+N.n+' มาตามล่าเจ้า!');msg('☠ ล้มมันภายใน 3 นาที ไม่งั้นมันจะหนีไป','#ff7a7a')}
setInterval(()=>{try{nemTick()}catch(e){}},1000);
// ---------- kill hooks: ตื่นรู้, ดรอปตำนาน, คู่แค้น, ฟีสต์ ----------
mw('kill',function(next,m,...a){const r=next(m,...a);try{if(!m||!m.d||(m.sum&&!m.nem&&!m.tw))return r;
 if(m.lv>=100){const q=awS();if(q.k<AWNEED.k)q.k++;else if((m.d.boss||m.d.mini)&&q.b<AWNEED.b){q.b++;msg('⚡ เงื่อนไขตื่นรู้ครบแล้ว! เปิดสกิล → แท็บตื่นรู้','#ffe08a')}}
 if(lgW()==='feast'){P.hp=Math.min(S.maxhp,P.hp+Math.round(S.maxhp*.08));P.sp=Math.min(S.maxsp,P.sp+Math.round(S.maxsp*.05))}
 if(m.nem&&P.nem){const N=P.nem,back=(N.loot||0)*2;P.nemK=(P.nemK||0)+1;addItem('twmark',30*N.rank);if(back)dropLoot('zeny',m.x,m.y,back);fx(m.x,m.y,150,'#ff5a5a',1.4);RT.flash=.25;ban('☠ ล้างแค้น '+N.n+' สำเร็จ!');msg('ได้ตราหอคอย +'+30*N.rank+(back?' และเงินคืน x2 '+fmt(back)+'z':''),'#ffd36a');
  if(Math.random()<Math.min(.4,.1+.05*N.rank))lgDrop(m.x,m.y,'ศัตรูคู่แค้น');P.nem=null;save()}
 else if(m.twb&&RT.tw&&RT.tw.f>=100&&Math.random()<.02)lgDrop(m.x,m.y,'บอสหอคอย');
 else if(m.d.boss&&!m.d.wb&&m.lv>=80&&Math.random()<.004*(tarotK()==='star'?3:1))lgDrop(m.x,m.y,'MVP')}catch(e){console.error(e)}return r});
// ---------- โบนัสอาชีพลับใหม่ ----------
mw('hurt',function(next,m,d,c,big,nk){try{if(!nk&&m&&d>0){if(P.job==='climb')d=Math.round(d*(1+Math.min(.45,(P.twBest||0)*.003)));else if(P.job==='lhunt')d=Math.round(d*(1+Math.min(.3,((P.kc||{})[m.d.id]||0)/1000*.1)))}}catch(e){}return next(m,d,c,big,nk)});
// ---------- UI ----------
{const _w=WIN.sk;WIN.sk=()=>{const tb=['awk','tree'].includes(RT.tab)?RT.tab:'sk',T=tabs([['sk','สกิล'],['awk','ตื่นรู้'],['tree','ติดตัว Lv100+']],tb);if(tb==='awk')return['ตื่นรู้',T+awHTML()];if(tb==='tree')return['ต้นไม้ติดตัว',T+trHTML()];const r=_w();return Array.isArray(r)?[r[0],T+r[1]]:r}}
{const _o=ogHTML;ogHTML=function(){let h=_o();const N=P.nem;h+='<h4>☠ ศัตรูคู่แค้น</h4>'+(N?`<p class="sub"><b style="color:#ff7a7a">${N.n}</b> ขั้น ${N.rank} · ฆ่าเจ้าไป ${N.w} ครั้ง${N.loot?' · ขโมยเงินไป '+fmt(N.loot)+'z (ล้มมันได้คืน x2)':''}<br>มันจะโผล่มาตามล่าในแมพล่ามอนทุก 4–7 นาที ยิ่งฆ่าเจ้าได้ยิ่งเก่ง ล้มมันได้ตรา อาวุธตำนาน และฉายา</p>`:`<p class="sub">ยังไม่มี · มอนตัวแรกที่ฆ่าเจ้าในแมพล่ามอนจะกลายเป็นศัตรูคู่แค้น (ล้มแล้ว ${P.nemK||0} ตัว)</p>`);
 h+=`<h4>📖 สมุดล่า ${hbStars()}★</h4><p class="sub">ล่ามอนแต่ละชนิด 100/500/1000 ตัว ได้ 1/2/3★ · ครบ 1000 ตัวต่อชนิดได้ ATK/MATK +0.15% (ตอนนี้ ${hbMaster()} ชนิด) · ฉายาที่ 30/100/250★ · 120★ ปลดอาชีพลับนายพรานตำนาน</p>`;
 h+=`<h4>✦ อาวุธในตำนาน (${(P.lgOwn||[]).length}/${LGW.length})</h4><p class="sub">ดรอปจาก MVP Lv80+ (หายากมาก), บอสหอคอยชั้น 100+, และศัตรูคู่แค้น</p>`+LGW.map(w=>row(icI(w[0])+`<span style="color:${(P.lgOwn||[]).includes(w[0])?LGFX[w[3]]:'#999'}">${w[1]}</span>`,w[4],'')).join('');return h}}
mw('act',function(next,a,v){if(a==='awk'){awDo();refresh();return}
 if(a==='trp'){const T=trT(),[bi,ni]=v.split('-').map(Number),r=T[v]||0;if(r<5&&trUsed()<trTotal()&&(ni===0||(T[bi+'-'+(ni-1)]||0)>=3)){T[v]=r+1;calc();save()}refresh();return}
 if(a==='trr'){if(!MAPS[P.map].town){msg('รีเซ็ตได้เฉพาะในเมือง','#f99');return}P.tree={};calc();save();refresh();return}return next(a,v)});
