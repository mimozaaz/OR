// ===== ตลาดรวม + แผงง่ายขึ้น + บอทเก่งขึ้น =====
(()=>{try{
const CATN={all:'ทั้งหมด',eq:'อุปกรณ์',card:'การ์ด',use:'ยา/ของใช้',etc:'วัตถุดิบ'};
const catOf=d=>d.t==='eq'?'eq':d.t==='card'?'card':d.t==='use'?'use':'etc';
let mf='all',ms='cheap',sf='all';
function mktGen(){const nm=[...BOTN].sort(()=>Math.random()-.5),S=[];for(let i=0;i<12;i++){const st=genStock();S.push({n:nm[i%nm.length],sign:st.sign,L:st.L})}
 // ของจากทวีปสนธยาและ MVP ให้มีโอกาสโผล่
 const hi=Object.keys(IT).filter(id=>IT[id].x&&!IT[id].gen&&IT[id].t==='eq'&&(IT[id].lv||0)>=60);if(hi.length){const L=[];for(let i=0;i<3;i++){const id=hi[RI(0,hi.length-1)];L.push({id,r:Math.random()<.3?RI(1,5):0,p:Math.round(IT[id].p*R(2.2,3.5))})}S.push({n:nm[13%nm.length],sign:'ของหายากระดับสูง',L})}
 RT.mkt={t:Date.now(),S}}
function mktList(){if(!RT.mkt||Date.now()-RT.mkt.t>15*60e3)mktGen();const out=[];RT.mkt.S.forEach((s,si)=>s.L.forEach((o,ii)=>{const d=IT[o.id];if(!d)return;if(mf!=='all'&&catOf(d)!==mf)return;out.push({s,si,ii,o,d})}));
 out.sort((a,b)=>ms==='cheap'?a.o.p-b.o.p:ms==='exp'?b.o.p-a.o.p:(b.d.lv||0)-(a.d.lv||0));return out}
const chips=(k,cur,L)=>`<div class="nxr">${L.map(([v,n])=>`<button class="${cur===v?'on':''}" data-a="${k}" data-v="${v}">${n}</button>`).join('')}</div>`;
WIN.mkt=()=>{const L=mktList(),left=Math.max(0,15-Math.floor((Date.now()-RT.mkt.t)/60e3));
 let h=`<p class="sub">ของจากแผงบอททุกเจ้า ${RT.mkt.S.length} แผง · ของใหม่ทุก ${15} นาที (อีก ${left} นาที) · มี ${fmt(P.z)} z</p>`;
 h+=chips('mkf',mf,Object.entries(CATN))+chips('mks',ms,[['cheap','ถูกสุดก่อน'],['exp','แพงสุดก่อน'],['lv','เลเวลสูงก่อน']]);
 h+=`<div class="nxr"><button data-a="win" data-v="stall" style="border-color:#e8c060">ไปตั้งแผงของฉัน →</button></div>`;
 h+=L.length?L.slice(0,80).map(({s,si,ii,o,d})=>row(icI(o.id)+`<span style="color:${rar({id:o.id,r:o.r||0})}">${(o.r?'+'+o.r+' ':'')+d.n}</span>`+(o.q?' ×'+o.q:''),fmt(o.p)+' z'+(o.q?'/ชิ้น':'')+' · '+s.n+' · '+(d.t==='eq'?SL[d.s]+(d.lv?' Lv'+d.lv:''):d.t==='card'?SL[d.s]+' · '+bonusTxt(d.b):CATN[catOf(d)]),`<button data-a="mkbuy" data-v="${si},${ii}" ${P.z<o.p?'disabled':''}>ซื้อ</button>`)).join(''):'<p class="empty">ไม่มีของหมวดนี้ตอนนี้</p>';
 return['ตลาดรวม',h]};
// --- แผงของฉัน: กรอง + ราคาแนะนำ + ลงอัตโนมัติ ---
const eqd=e=>P.eq&&Object.values(P.eq).includes(e);
const merch=()=>line(P.job).includes('merch')?1.1:1;
WIN.stall=()=>{const tb=RT.tab==='add'?'add':'shop',L=P.stall||[];let h=tabs([['shop','แผงของฉัน ('+L.length+'/'+stlMax()+')'],['add','ลงของขาย']],tb);
 h+=`<p class="sub">บอทแวะซื้อทุก 20 วิ <b>ขายได้แม้ปิดเกม</b> (สูงสุด 8 ชม.) · <b style="color:#ffd36a">ราคาตลาด = ราคาแนะนำ</b> ขายได้ไวและได้มากกว่าร้าน NPC · รายได้รวม ${fmt(P.stE||0)} z</p>`;
 h+=`<div class="nxr"><button data-a="stlauto" data-v="1" style="border-color:#e8c060">⚡ ลงขายอัตโนมัติ (ราคาแนะนำ)</button>${L.length?'<button data-a="stlall" data-v="1">เก็บคืนทั้งหมด</button>':''}<button data-a="win" data-v="mkt">ไปตลาดรวม →</button></div>`;
 if(tb==='shop'){h+=L.length?L.map((s,i)=>row(icI(s.e.id)+(IT[s.e.id].t==='eq'?itemName(s.e):IT[s.e.id].n)+(stlQty(s)>1?' ×'+stlQty(s):''),STL_T[s.t].n+' · '+fmt(stlPrice(s))+' z/ชิ้น',`<button data-a="stlrm" data-v="${i}">เก็บคืน</button>`)).join(''):'<p class="empty">แผงว่าง · กด "ลงขายอัตโนมัติ" หรือไปแท็บ "ลงของขาย"</p>';
  if((P.stLog||[]).length)h+='<h4>ขายล่าสุด</h4>'+P.stLog.map(l=>`<p class="sub">${l.b} ซื้อ ${l.n} · +${fmt(l.z)} z</p>`).join('')}
 else{h+=chips('stlf',sf,Object.entries(CATN));
  const I=P.inv.map((e,i)=>[e,i]).filter(([e])=>IT[e.id]&&IT[e.id].p>0&&!eqd(e)&&(sf==='all'||catOf(IT[e.id])===sf)).sort((a,b)=>stlVal(b[0])*(b[0].q||1)-stlVal(a[0])*(a[0].q||1));
  h+=L.length>=stlMax()?'<p class="empty">แผงเต็มแล้ว</p>':I.length?I.map(([e,i])=>{const v=stlVal(e),q=IT[e.id].t==='eq'?1:(e.q||1);return row(icI(e.id)+(IT[e.id].t==='eq'?itemName(e):IT[e.id].n)+(q>1?' ×'+q:''),'ร้าน NPC '+fmt(sellP(IT[e.id]))+' z · แนะนำ '+fmt(Math.round(v*STL_T[1].m*merch()))+' z',
   `<button data-a="stladd" data-v="${i},1" style="border-color:#e8c060;color:#ffd36a">ขาย<br>${fmt(Math.round(v*STL_T[1].m*merch()))}</button><button data-a="stladd" data-v="${i},0" style="font-size:11px">ขายไว<br>${fmt(Math.round(v*STL_T[0].m*merch()))}</button>`)}).join(''):'<p class="empty">ไม่มีของหมวดนี้</p>'}
 return['แผงขายของของฉัน',h]};
mw('act',function(_a,a,v){
 if(a==='mkf'){mf=v;refresh();return}if(a==='mks'){ms=v;refresh();return}if(a==='stlf'){sf=v;refresh();return}
 if(a==='mkbuy'){const[si,ii]=v.split(',').map(Number),s=RT.mkt&&RT.mkt.S[si],o=s&&s.L[ii];if(!o)return;if(P.z<o.p)return msg('Zeny ไม่พอ','#f99');P.z-=o.p;
  if(IT[o.id].t==='eq'){P.inv.push({id:o.id,r:o.r||0,c:[]});RT.dirty=1}else{addItem(o.id,1);if(IT[o.id].t==='card')P.ce[o.id]=1}msg('ซื้อ '+(o.r?'+'+o.r+' ':'')+IT[o.id].n+' จาก '+s.n,'#bfe8c0');if(!(o.q&&--o.q>0))s.L.splice(ii,1);save();refresh();return}
 if(a==='stlauto'){P.stall=P.stall||[];const free=stlMax()-P.stall.length;if(free<=0)return msg('แผงเต็มแล้ว','#f99');
  const C=P.inv.map((e,i)=>[e,i]).filter(([e])=>{const d=IT[e.id];return d&&d.p>0&&!eqd(e)&&d.t!=='use'&&!e.lk}).sort((x,y)=>stlVal(y[0])*(y[0].q||1)-stlVal(x[0])*(x[0].q||1)).slice(0,free).map(x=>x[1]).sort((x,y)=>y-x);
  if(!C.length)return msg('ไม่มีของที่ลงขายได้ (ไม่รวมยาและของที่ใส่อยู่)','#f99');for(const i of C)_a('stladd',i+',1');msg('ลงขาย '+C.length+' ชิ้น ราคาแนะนำ','#ffd36a');RT.tab='shop';save();refresh();return}
 if(a==='stlall'){const n=(P.stall||[]).length;for(let i=n-1;i>=0;i--)_a('stlrm',String(i));msg('เก็บคืน '+n+' ชิ้น','#bfe8c0');refresh();return}
 return _a(a,v)});
{const _m=WIN.menu;WIN.menu=()=>{const r=_m();return[r[0],r[1].replace('</div>',`<button class="tile" data-a="win" data-v="mkt"><img src="${GI('gem','#ffd36a')}" alt="">ตลาดรวม</button><button class="tile" data-a="win" data-v="stall"><img src="${GI('bag','#ffd36a')}" alt="">แผงของฉัน</button></div>`)]}}
// --- บอทในแมพเก่งขึ้น ---
const _gb=genBots;genBots=function(i){const B=_gb(i);try{const M=MAPS[i],base=parseInt(M.lv)||0;if(!M.town&&base){for(const b of B){if(b.mode!=='fight')continue;const t=b.tier;b.lv=Math.min(150,Math.max(b.lv,t==='god'?base+RI(8,18):t==='vet'?base+RI(2,10):t==='newbie'?b.lv:base+RI(0,8)))}
 for(let k=0;k<2;k++){const e=mkEvBot(R(150,M.sz-150),R(150,M.sz-150));delete e.ev;if(k===0)e.tier='god';e.lv=Math.min(150,Math.max(e.lv,base+RI(5,15)));B.push(e)}}}catch(e){console.error(e)}return B};
const _bp=botPow;botPow=function(b){let d=1;try{d=Math.max(1,dzGet().hp*.75)}catch(e){}const lvP=_bp(b)*d*({god:1.6,vet:1.4,newbie:1}[b.tier]||1.25);let pd=RT.pdA||0;try{if(!pd)pd=Math.max(S.atk||0,S.matk||0)*1.5}catch(e){}const f={god:R(1.1,1.45),vet:R(.7,.95),newbie:.12}[b.tier]||R(.4,.55);return Math.max(lvP,pd*f)};{mw('hurt',function(_h,m,d,...a){try{if(d>0&&isFinite(d)&&!(m.d&&(m.d.boss||m.d.mini)))RT.pdA=RT.pdA?RT.pdA*.95+d*.05:d}catch(e){}return _h(m,d,...a)})}
mw('updBots',function(_ub,dt,M){const _r=_ub(dt,M);try{const PB=RT.tg&&!RT.tg.dead&&RT.tg.d&&(RT.tg.d.boss||RT.tg.d.mini)?RT.tg:null;let WB=null;for(const m of RT.mobs)if(!m.dead&&!m.gone&&(m.d.boss||m.d.mini)){WB=m;if(m.d.boss)break}
 for(const b of RT.bots){if(b.pm||b.mode==='vend'||b.down>gt||!(b.tier==='god'||b.tier==='vet'||b.tier==='normal'))continue;const g=b.tier==='god'||b.tier==='vet',B=PB||(g?WB:null);
  if(b._as&&(!B||B!==b._as)){b.mode=b._m||'fight';b._as=null}
  if(B&&!b._as&&(b.mode==='fight')&&Math.hypot(B.x-b.x,B.y-b.y)<(PB?650:950)){b._m=b.mode;b.mode='idle';b._as=B;if(b.tg&&b.tg.bot===b)b.tg.bot=null;b.tg=null;txt(b.x,b.y-60,PB?['แย่งบอส!','ลาสต์ฮิตเป็นของข้า!','ลุยบอส!'][RI(0,2)]:['เจอบอส!','MVP มาแล้ว!','ของข้า!'][RI(0,2)],'#ffb0a0')}
  if(b._as){const m=b._as,d=Math.hypot(m.x-b.x,m.y-b.y);if(d>m.r+40){step(b,m.x,m.y,(b.tier==='god'?190:150)*dt);b.mv=true}else{b.fx=m.x<b.x?-1:1;b.cd-=dt;if(b.cd<=0){b.cd=b.tier==='god'?R(.4,.6):R(.6,.9);b.sw=gt;b.hc=(b.hc||0)+1;
   let dm=Math.max(1,Math.round(botPow(b)*R(.85,1.15)*.6-m.def*.5));if(b.hc%4===0){dm*=2.2;fx(m.x,m.y,80,(b.skin&&b.skin.aura)||'#9ad8ff',.5);txt(b.x,b.y-60,'สกิล!','#ffd36a')}
   if(dm>0&&!m.dead){m.hp-=dm;m.hf=gt+.1;txt(m.x,m.y-28*m.d.sz-6,dm,b.tier==='god'?'#ffd36a':'#cfe0ff',b.tier==='god');if(m.hp<=0)botKill(b,m)}}}}}}catch(e){console.error(e)}return _r});

// --- บอทใช้สกิล ---
const BSK={novice:[['ฟาดสุดแรง','slash','neu',0,2.2]],
 sword:[['โบว์ลิ่งบาช','slam','fire',110,2],['แม็กนั่มเบรก','explode','fire',120,1.8],['สไปรัลเพียร์ซ','thrust','neu',0,4]],
 mage:[['สตอร์มกัสต์','spike','water',140,1.9],['ลอร์ดออฟเวอร์มิลเลี่ยน','lightning','wind',130,2],['เมทิโอสตอร์ม','meteor','fire',140,2.2],['ไฟร์วอลล์','flame','fire',100,1.7]],
 archer:[['แอร์โรว์ชาวเวอร์','rain','neu',120,1.8],['ชาร์จแอร์โรว์','streak','wind',0,3.6],['ชาร์ปชูตติ้ง','streak','neu',0,4.2]],
 acol:[['แม็กนัสเอ็กซอร์ซิสมุส','holycross','holy',130,2.1],['โฮลี่ไลท์','pillar','holy',0,3.5],['แอสเพอร์ชิโอ','halo','holy',110,1.6]],
 thief:[['โซนิคเบลด','shuri','shadow',0,4.4],['เมทิโอแอสซอลต์','darkvortex','shadow',120,2],['กริมทูธ','whirl','neu',100,1.8]],
 merch:[['แมมโมไนต์','coins','neu',0,4],['คาร์ทรีโวลูชั่น','slam','earth',110,1.9],['แอซิดเดโมสเตรชั่น','flask','poison',0,4.2]]};
const PROJ={shuri:1,flask:1,thrust:1,streak:1};
NXB.BSK=BSK;NXB.PROJ=PROJ; // ส่งออกให้ไฟล์อื่น (ไฟล์นี้อยู่ใน IIFE)
function botCast(b,m){const ln=LINE(b.j),L=BSK[ln]||BSK.novice,sk=L[RI(0,L.length-1)],[nm,k,el,rad,mul]=sk,C=VC[el]||VC.neu,tx=m.x,ty=m.y-12;
 txt(b.x,b.y-72,nm+'!!',b.tier==='god'?'#ffd36a':'#bfe8ff',1);b.sw=gt;b.fx=m.x<b.x?-1:1;
 if(PROJ[k])for(let i=0;i<(k==='shuri'||k==='thrust'?3:1);i++)vf({k,x:b.x,y:b.y-24,x2:tx+R(-6,6),y2:ty+R(-6,6),C,d:.25,dl:i*.06});
 else if(k==='meteor')for(let i=0;i<4;i++)vf({k,x:tx+R(-rad,rad)*.5,y:ty+R(-rad,rad)*.25,r:rad*.4,col:C[1],C,d:.9,dl:i*.15});
 else if(k==='lightning')for(let i=0;i<3;i++)vf({k,x:tx+R(-50,50),y:ty+R(-20,20),C,d:.35,dl:i*.1});
 else vf({k,x:tx,y:ty,r:rad||40,C,d:.7,n:k==='rain'?16:8,ice:k==='spike'?1:0});
 burst(tx,ty,el==='poison'?'neu':el,10);fx(tx,ty,(rad||40)*.6,C[1],.4);
 const pw=botPow(b),TG=rad?RT.mobs.filter(x=>!x.dead&&!x.gone&&Math.hypot(x.x-m.x,x.y-m.y)<rad&&(x===m||(!x.d.boss&&!x.agg&&x!==RT.tg))):[m];
 setTimeout(()=>{for(const x of TG){if(x.dead)continue;let dm=Math.max(1,Math.round(pw*mul*R(.9,1.1)*(x.d.boss||x.d.mini?.6:1)-x.def*.5));if(x.wb){dm=Math.round(dm*.06);if(RT.wev)RT.wev.bd+=dm}if(RT.wev){b.wd=(b.wd||0)+dm;if(x.inv)RT.wev.bd+=dm}
  x.hp-=dm;x.hf=gt+.1;txt(x.x,x.y-28*x.d.sz-6,dm,b.tier==='god'?'#ffd36a':'#ffe0a0',1);
  if(x.hp<=0){if(x.d.boss||x.d.mini)botKill(b,x);else{x.dead=true;x.rt=R(6,11);x.dieT=gt;x.bot=null;if(RT.tg===x)RT.tg=null}}}
  if(b.tg&&b.tg.dead)b.tg=null},k==='meteor'?450:200)}
{mw('updBots',function(_u2,dt,M){const r=_u2(dt,M);try{for(const b of RT.bots){if(b.pm||b.down>gt)continue;const m=b._as||(b.mode==='fight'?b.tg:null);if(!m||m.dead||m.gone)continue;
  if(Math.hypot(m.x-b.x,m.y-b.y)>(PROJ[(BSK[LINE(b.j)]||[[0,'']])[0][1]]?300:m.r+60))continue;
  if(b.skT==null)b.skT=R(1,3);b.skT-=dt;if(b.skT<=0){b.skT=b.tier==='god'?R(1.1,1.9):b.tier==='vet'?R(1.7,2.8):b.tier==='newbie'?R(4,6):R(2.5,4);botCast(b,m)}}}catch(e){console.error(e)}return r})}

// --- PK: บอทในแมพหันมาตีผู้เล่นบ่อยขึ้น ---
{const _pt=pkTick;pkTick=function(dt){_pt(dt);try{if(!P||!P.name||P.dead||!P.pkOn||!pkField())return;
 if(!RT.pkB2)RT.pkB2=gt+R(6,10);if(gt<RT.pkB2)return;RT.pkB2=gt+R(9,16);
 const nAct=RT.mobs.filter(m=>m.pkk&&!m.dead&&!m.gone&&m.agg).length;if(nAct>=3)return;
 const C=RT.bots.filter(b=>!b.pm&&b.mode==='fight'&&!b._as&&!(b.down>gt)&&Math.hypot(b.x-P.x,b.y-P.y)<700);if(!C.length)return;
 const b=C[RI(0,C.length-1)],tier=b.tier==='god'?'god':b.tier==='vet'?'strong':b.tier==='newbie'?'newbie':'normal',red=Math.random()<.45;
 const m=pkSpawn(red?'red':'duel',{n:b.n,job:JOBSPR[b.j]?b.j:undefined,lv:b.lv,tier});m.x=b.x;m.y=b.y;m.agg=1;if(!red){m.da=true;m.fh='m'}
 RT.bots=RT.bots.filter(x=>x!==b);b.tg&&(b.tg.bot=null);
 txt(m.x,m.y-70,['เจอเหยื่อแล้ว!','PK มาเลย!','ของแกเป็นของข้า!','ดวลกัน!'][RI(0,3)],'#ff6a5a',1);
 msg((red?'☠ ':'⚔ ')+b.n+' (Lv'+b.lv+(b.tier==='god'?' ★เทพ':'')+') หันมาโจมตีคุณ!',red?'#ff6a5a':'#ffd8a0')}catch(e){console.error(e)}}}
}catch(e){console.error('market',e)}})();


window.__nxpk=m=>{try{if(!JOBS[m.jb])return false;m._nb=m._nb||{n:m.d.n,j:m.jb,tier:m.tier==='god'?'god':m.tier==='strong'?'vet':m.tier==='newbie'?'newbie':'normal',h:['#3a2a20','#d8c070','#c03a2a','#2a2a3a','#e8e8f0'][HSEED(m.d.n)%5],g:{}};
 const L=botLook(m._nb),dp=m.dead?(gt-m.dieT)/.45:0;if(dp>=1)return true;const a0=cx.globalAlpha;if(dp)cx.globalAlpha=Math.max(0,1-dp);
 if(m.pkk==='red'||m.pkk==='hunt'){cx.globalAlpha*=.3+.15*Math.sin(gt*5);el(m.x,m.y,22,7,m.pkk==='red'?'#ff2a1a':'#3a9aff');cx.globalAlpha=dp?Math.max(0,1-dp):a0}
 drawChar(m,{atkT:m.atkT,hurtT:m.hf>gt?gt:null,fx:m.fx},L,m.x,m.y,false);cx.globalAlpha=a0;return true}catch(e){console.error(e);return false}};
