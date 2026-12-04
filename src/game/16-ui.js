// ================= UI =================
const row=(t,s,b)=>`<div class="item"><div><b>${t}</b>${s?`<small>${s}</small>`:''}</div><div class="acts">${b||''}</div></div>`;
const tabs=(l,c)=>`<div class="tabs">${l.map(([k,n])=>`<button data-a="tab" data-v="${k}" class="${k===c?'on':''}">${n}</button>`).join('')}</div>`;
function msg(s,c='#fff'){const now=performance.now(),L=RT.log[RT.log.length-1];if(L&&L.s===s&&now-L.t<6000){L.n=(L.n||1)+1;L.t=now}else RT.log.push({s,c,t:now});if(RT.log.length>3)RT.log.shift();$('#log').innerHTML=RT.log.map(l=>`<div style="color:${l.c};animation-delay:-${((now-l.t)/1000).toFixed(2)}s">${esc(l.s)}${l.n>1?' <b>×'+l.n+'</b>':''}</div>`).join('')}
let banT=0;function ban(s){const b=$('#ban');b.textContent=s;b.classList.add('show');clearTimeout(banT);banT=setTimeout(()=>b.classList.remove('show'),2200)}
function openWin(k){if(RT.win!==k){RT.tab=null;RT.card=null}RT.win=k;$('#win').hidden=false;$('#wx').hidden=k==='new'||k==='dead';refresh();$('#wb').scrollTop=0}
function hideWin(force){if(!force&&(RT.win==='new'||RT.win==='dead'))return;$('#win').hidden=true;RT.win=null;RT.card=null;RT.rs=0}
function refresh(){if(!RT.win)return;const[t,h]=WIN[RT.win]();$('#wt').textContent=t;$('#wb').innerHTML=h}
const WIN={
 forge:()=>{const tb=RT.tab==='leg'?'leg':RT.tab==='a'?'a':'w',mer=line(P.job).includes('merch');let h=tabs([['w','อาวุธ'],['a','ชุด/เกราะ'],['leg','ของในตำนาน']],tb)+`<p class="sub">ใช้ของดรอปจากมอน + แร่ + Zeny · ของที่ตีจะได้คุณภาพสุ่ม <b>อย่างน้อยระดับดี</b> มีค่าสถานะเสริม 1-4 อย่าง${mer?' · <b style="color:#ffd36a">สายพ่อค้า: โอกาสได้ของคุณภาพสูงขึ้น</b>':''}</p>`;
  const L=Object.keys(IT).filter(id=>{const d=IT[id];if(d.t!=='eq'||d.gen||d.s==='r'&&!d.x)return false;if(tb==='leg')return d.x&&!GEARFX[id];if(d.x)return false;return tb==='w'?d.s==='w':d.s!=='w'}).filter(id=>(IT[id].lv||1)<=PL()+8).sort((a,b)=>(IT[b].lv||1)-(IT[a].lv||1)).slice(0,tb==='leg'?30:14);
  h+=L.length?L.map(id=>{const d=IT[id],c=forgeCost(id),ok=forgeOk(c);return row(icI(id)+`<span style="color:${d.x?'#e8c060':'#e8e2d4'}">${d.n}</span> <span class="lv">Lv ${d.lv||1}</span>`,SL[d.s]+' · '+eqInfo(d)+'<br>'+c.m.map(([k,q])=>`<span style="color:${cnt(k)>=q?'#bfe8a0':'#f99'}">${IT[k].n} ${cnt(k)}/${q}</span>`).join(' + ')+` + <span style="color:${P.z>=c.z?'#bfe8a0':'#f99'}">${fmt(c.z)} z</span>`,`<button data-a="forge" data-v="${id}" ${ok?'':'disabled'}>ตี</button>`)}).join(''):'<p class="empty">ยังไม่มีของที่ตีได้ในเลเวลนี้</p>';
  return['ช่างตีเหล็ก',h]},
 casino:casHTML,
 craft:()=>{const tb=RT.tab==='smelt'?'smelt':'pot',mer=line(P.job).includes('merch');let h=tabs([['pot','ปรุงยา'],['smelt','หลอมแร่']],tb)+`<p class="sub">เก็บสมุนไพร/แร่ได้ตามแมพ (แตะพุ่มไม้เรืองแสงหรือหินมีแร่) · ทักษะเก็บ Lv ${glv()}${mer?' · <b style="color:#ffd36a">สายพ่อค้า: ปรุงยามีโอกาสได้เพิ่ม หลอมแร่ไม่มีวันพลาด</b>':''}</p>`;
  if(tb==='pot')h+=`<p class="sub">ขวดเปล่า ${cnt('vial')} ใบ</p><button class="wide" data-a="buy" data-v="vial,10">ซื้อขวดเปล่า 10 ใบ (${fmt(buyP('vial')*10)} z)</button>`;
  h+=RCP.map((r,i)=>[r,i]).filter(([r])=>(tb==='smelt')===r[0].startsWith('ore')).map(([r,i])=>{const mx=craftMax(r);return row(icI(r[0])+IT[r[0]].n+` <span class="lv">(มี ${cnt(r[0])})</span>`,r[1].map(([id,q])=>`<span style="color:${cnt(id)>=q?'#bfe8a0':'#f99'}">${IT[id].n} ${cnt(id)}/${q}</span>`).join(' + ')+(r[2]?' + '+r[2]+' z':'')+` · ร้านขาย ${fmt(buyP(r[0]))} z`,`<button data-a="craft" data-v="${i},1" ${mx?'':'disabled'}>1</button><button data-a="craft" data-v="${i},max" ${mx?'':'disabled'}>${mx>1?'×'+mx:'หมด'}</button>`)}).join('');
  return['นักปรุงยาและช่างหลอม',h]},
 tower:()=>{const b=P.twBest||0,starts=[1];for(let f=10;f<=b;f+=10)starts.push(f+1);
  return['หอคอยไร้จุดจบ',`<p>ไต่ขึ้นไปเรื่อยๆ ยิ่งสูงมอนยิ่งโหด ทุก 5 ชั้นมีมินิบอส · ผ่านชั้น 5 ได้หีบ ชั้น 10 ได้หีบใหญ่ · ผ่านแต่ละชั้นฟื้น 25%</p><p class="sub">ชั้นสูงสุดที่เคยผ่าน: <b>${b}</b> · ตายแล้วกลับเมือง เก็บสถิติไว้ · ของที่ตกถ้าเก็บไม่ทัน จะเข้ากระเป๋าให้ตอนออก · กดปุ่มท่าไม้ตายเมื่อเกจเต็ม</p>`+starts.slice(-4).map(f=>`<button class="wide" data-a="tws" data-v="${f}">เริ่มที่ชั้น ${f}${f>1?' (ทางลัด)':''}</button>`).join('')]},
 new:()=>['เริ่มการผจญภัย',`<div class="logo">OR<span>ORIGIN REALM</span></div><p>ร้อยปีหลังผลึกต้นกำเนิดแตกสลาย แผ่นดินเต็มไปด้วยอสูร เจ้าคือนักผจญภัยคนใหม่ที่เพิ่งมาถึงเมืองเอลดอร์</p><p class="sub">เก็บเลเวล เปลี่ยนอาชีพ ล่าการ์ด ตีบวก ปราบ MVP และรวบรวมเศษผลึกให้ครบ</p><input id="nm" maxlength="16" placeholder="ตั้งชื่อตัวละคร" autocomplete="off"><button class="wide" data-a="start">เริ่มผจญภัย</button><p class="sub">แตะพื้นเพื่อเดิน · แตะมอนสเตอร์เพื่อตี · แตะ NPC ในเมืองเพื่อคุย</p>`],
 dead:()=>['หมดสติ',`<p>คุณหมดสติไป... ${MAPS[P.map].town?'':'เสีย Base EXP 1%'}</p><button class="wide" data-a="revive">ฟื้นที่เมืองเอลดอร์</button>`],
 st:()=>{let h=`<div class="kv"><span>${esc(P.name)}</span><b>${JOBS[P.job].n}</b></div><p class="sub">Base Lv ${P.blv}${P.pk>P.blv?` <span style="color:#ffd36a">(พลัง Lv ${PL()})</span>`:''} · Job Lv ${P.jlv}/${maxJ()} · แต้มสเตตัส <b>${P.stp}</b> · เพดาน ${statCap()}</p><p class="sub">พรสวรรค์: ${line(P.job).filter(j=>PASV[j]).map(j=>'<b>'+PASV[j][0]+'</b> ('+bonusTxt(PASV[j][1])+')').join(' · ')}</p>`;
  for(const k of STATS){const v=P.st[k],c=scost(v),bn=S[k]-v;h+=`<div class="srow"><b>${SN[k]}</b><span>${v}${bn?`<em>+${bn}</em>`:''}</span><small>${SD[k]}</small><button data-a="st" data-v="${k}" ${P.stp<c||v>=statCap()?'disabled':''}>+ (${c})</button></div>`}
  h+=`<div class="grid2">${[['ATK',S.atk],['ธาตุอาวุธ',ELN[S.wel]],['MATK',S.matk],['DEF',S.def+' + '+S.sdef],['MDEF',S.mdef],['HIT',S.hit],['FLEE',S.flee],['CRIT',S.crit.toFixed(1)],['ตี/วินาที',(1000/S.delay).toFixed(2)],['MaxHP',fmt(S.maxhp)],['MaxSP',fmt(S.maxsp)]].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;
  h+=`<p class="sub">ปราบ MVP แล้ว ${P.mvpk||0} ครั้ง · สะสมการ์ด ${P.inv.filter(e=>IT[e.id].t==='card').length+allEq().reduce((a,[,e])=>a+(e.c||[]).length,0)} ใบ</p><button class="wide" data-a="sreset">รีเซ็ตสเตตัส (${fmt(PL()*300)} z)</button>`;return['สถานะ',h]},
 sk:()=>{let h=`<p class="sub">แต้มสกิล <b>${P.skp}</b> · ได้ 1 แต้มทุก Job Level</p>`;
  for(const j of line(P.job)){h+=`<h4>${JOBS[j].n}</h4>`;for(const id in SK){const s=SK[id];if(s.j!==j)continue;const l=P.sk[id]||0;
   h+=row(`<img class="ic" src="${icS(id)}" alt="">${s.n} <span class="lv">Lv ${l}/${s.m}</span>${s.core?' <span class="core">สกิลหลัก</span>':''}`,s.d+(s.t!=='pas'?` · SP ${s.sp(Math.max(1,l))}`:' · ติดตัว'),(l<s.m?`<button data-a="skup" data-v="${id}" ${P.skp?'':'disabled'}>+</button>`:'')+(s.t!=='pas'&&l?[0,1,2,3].map(i=>`<button class="sm ${P.hot[i]===id?'on':''}" data-a="hot" data-v="${id},${i}">${i+1}</button>`).join(''):''))}}
  return['สกิล',h+'<p class="sub">กดเลข 1–4 เพื่อวางสกิลบนปุ่มลัด · โหมดออโต้จะใช้สกิลทั้ง 4 ช่องเอง (ช่องซ้ายก่อน)</p>']},
 inv:()=>{
  if(RT.card!=null){const c=P.inv[RT.card];if(!c){RT.card=null;return WIN.inv()}const cd=IT[c.id];let h=`<p class="sub">${cd.n} (${bonusTxt(cd.b)}) เสียบได้กับ <b>${SL[cd.s]}</b> ที่ยังมีช่องว่าง · เสียบแล้วถอดไม่ได้</p>`;
   const L=allEq().filter(([r,e])=>IT[e.id].s===cd.s&&(e.c||[]).length<(IT[e.id].sl||0));
   h+=L.length?L.map(([r,e])=>row(ilab(e),cardsTxt(e)+eqInfo(IT[e.id]),`<button data-a="ins" data-v="${r}">เสียบ</button>`)).join(''):'<p class="empty">ไม่มีอุปกรณ์ที่ว่างให้เสียบ</p>';
   return['เสียบการ์ด',h+`<button class="wide" data-a="cardx">ยกเลิก</button>`]}
  const tb=RT.tab||'eq';let h=tabs([['eq','อุปกรณ์'],['use','ใช้'],['card','การ์ด'],['etc','ของ']],tb);
  if(tb==='eq'){h+=`<div class="doll">${dollEl()}<div><b>${esc(P.name||'')}</b><span>${JOBS[P.job].n} · Lv ${P.blv}</span></div></div><h4>กำลังสวม</h4>`;for(const s in SL){const e=P.eq[s];h+=row(`<span class="slot">${SL[s]}</span>${e?ilab(e):'—'}`,e?cardsTxt(e)+eqInfo(IT[e.id])+(e.bx?' · '+bxTxt(e):'')+(e.r?' · <b style="color:#9fe08f">ตีบวก '+refTxt(IT[e.id],e.r)+'</b>':'')+(GEARFX[e.id]?' · <span style="color:#d8b0ff">'+GEARFX[e.id][2]+'</span>':''):'',e?`<button data-a="uneq" data-v="${s}">ถอด</button>`:'')}h+='<h4>ในกระเป๋า</h4>'}
  const L=P.inv.map((e,i)=>[e,i]).filter(([e])=>IT[e.id].t===tb);
  h+=L.length?L.map(([e,i])=>{const d=IT[e.id];const q=e.q>1?' ×'+e.q:'';
   if(tb==='use')return row(icI(e.id)+d.n+q,useTxt(d),`<button data-a="use" data-v="${i}">ใช้</button>`);
   if(tb==='eq')return row(ilab(e),SL[d.s]+' · '+cardsTxt(e)+eqInfo(d)+(e.bx?' · '+bxTxt(e):'')+(e.r?' · <b style="color:#9fe08f">ตีบวก '+refTxt(d,e.r)+'</b>':'')+(canEq(d)?'':' · <em class="no">'+(typeof eqWhy==='function'?eqWhy(d):'ยังสวมไม่ได้')+'</em>'),`<button data-a="eq" data-v="${i}" ${canEq(d)?'':'disabled'}>สวม</button>`);
   if(tb==='card')return row(icI(e.id)+`<span style="color:#f0a0e8">${d.n}</span>`+q,SL[d.s]+' · '+bonusTxt(d.b),`<button data-a="card" data-v="${i}">เสียบ</button>`);
   return row(icI(e.id)+d.n+q,useTxt(d).replace('ใช้ตีบวกที่ช่าง','')||('ขายได้ '+fmt(sellP(d))+' z'),'')}).join(''):'<p class="empty">ว่าง</p>';
  return['กระเป๋า · '+fmt(P.z)+' z',h]},
 q:()=>{if(!P.q.length)newQ();P.q=P.q.map(q=>(String(q.m).startsWith('pk_')||!MB[q.m]||(mapOf(q.m)<0&&!MAPS.some(M=>M.night===q.m||M.mvp===q.m)))?oneQ():q);let h='<p class="sub">ล่าครบแล้วกดรับรางวัลได้ทุกที่</p>'+P.q.map((q,i)=>{const m=MB[q.m];return row(`ล่า ${m.n} <span class="lv">Lv ${m.lv}</span>`,`${q.h}/${q.n} ตัว · ${((MAPS[mapOf(q.m)])||MAPS.find(M=>M.night===q.m||M.mvp===q.m)||{n:'ทั่วไป'}).n} · รางวัล ${fmt(q.e)} EXP + ${fmt(q.z)} z`,q.h>=q.n?`<button data-a="qturn" data-v="${i}">รับ</button>`:'')}).join('');
  return['ภารกิจล่าค่าหัว',h+`<button class="wide" data-a="qnew">สุ่มภารกิจใหม่ทั้งหมด (${fmt(PL()*50)} z)</button>`]},
 sys:()=>{let code='';try{code=btoa(unescape(encodeURIComponent(JSON.stringify(P))))}catch(e){}
  return['ระบบ',`<p class="sub">เกมเซฟอัตโนมัติทุก 15 วินาทีในเครื่องนี้ · ย้ายเครื่องหรือกันเซฟหาย ให้คัดลอกโค้ดเซฟเก็บไว้</p><button class="wide" data-a="save">เซฟตอนนี้</button><h4>ประหยัดแบต</h4>`+row('โหมดประหยัดแบต','30 fps · ลดความละเอียดจอ · ลดเอฟเฟกต์ · เหมาะกับเล่นออโต้นานๆ บนเครื่องบิน',`<button class="${P.eco?'on':''}" data-a="eco">${P.eco?'เปิด':'ปิด'}</button>`)+`<h4>ไฟล์เซฟ (แนะนำ)</h4><p class="sub">${P.bkT?'สำรองล่าสุด '+new Date(P.bkT).toLocaleDateString('th-TH'):'ยังไม่เคยสำรองเซฟ'} · บน iPhone ไฟล์จะไปอยู่ในแอป "ไฟล์"</p><button class="wide" data-a="dlsave">ดาวน์โหลดไฟล์เซฟ</button><button class="wide" data-a="upbtn">โหลดเซฟจากไฟล์</button><input type="file" id="upsave" accept=".json,.txt,application/json,text/plain" hidden><h4>โค้ดเซฟ</h4><textarea id="exp" readonly>${code}</textarea><button class="wide" data-a="copy">คัดลอกโค้ดเซฟ</button><h4>โหลดเซฟจากโค้ด</h4><textarea id="imp" placeholder="วางโค้ดเซฟที่นี่"></textarea><button class="wide" data-a="imp">โหลดเซฟ</button><h4>เริ่มใหม่</h4><button class="wide" data-a="reset">${RT.rs?'แตะอีกครั้งเพื่อยืนยัน ลบตัวละครถาวร':'ลบตัวละครและเริ่มใหม่'}</button>`]},
 shop:()=>{const tb=RT.tab||'use';let h=tabs([['use','ยา/ของใช้'],['eq','อุปกรณ์'],['sell','ขาย']],tb);
  if(tb==='use')h+=['rpot','opot','ypot','wpot','bpot','gpot','wing','fly','sc1','sc2','rsk','ore','ore2','cfire','cwater','cwind','cearth'].map(id=>row(icI(id)+IT[id].n,fmt(buyP(id))+' z · '+useTxt(IT[id]),`<button data-a="buy" data-v="${id},1">1</button><button data-a="buy" data-v="${id},10">10</button>`)).join('');
  if(tb==='eq')h+=Object.keys(IT).filter(id=>IT[id].t==='eq'&&!IT[id].x&&!IT[id].gen).sort((a,b)=>(IT[a].lv||0)-(IT[b].lv||0)).map(id=>{const d=IT[id];return row(icI(id)+d.n+(d.sl?` [${d.sl}]`:''),fmt(buyP(id))+' z · '+SL[d.s]+' · '+eqInfo(d)+(canEq(d)?'':' · <em class="no">ยังใช้ไม่ได้</em>'),`<button data-a="buy" data-v="${id},1">ซื้อ</button>`)}).join('');
  if(tb==='sell'){h+=`<button class="wide" data-a="sellall">ขายของดรอปทั้งหมด (เก็บแร่ไว้)</button>`;const L=P.inv.map((e,i)=>[e,i]).filter(([e])=>IT[e.id].t!=='use'&&!Object.values(P.eq).includes(e));h+=L.length?L.map(([e,i])=>row(ilab(e)+(e.q>1?' ×'+e.q:''),fmt(sellP(IT[e.id])*(e.q||1))+' z',`<button data-a="sell" data-v="${i}">ขาย</button>`)).join(''):'<p class="empty">ไม่มีของให้ขาย</p>'}
  return['ร้านค้า · '+fmt(P.z)+' z',h]},
 ref:()=>{let h=`<p class="sub">ใช้${IT.ore.n} (อาวุธ) หรือ${IT.ore2.n} (ชุด) 1 ชิ้น + Zeny · มีแร่อาวุธ ${cnt('ore')} · แร่ชุด ${cnt('ore2')}</p><p class="sub">ตีจาก <b style="color:#9fe08f">+0~+3 พลาดไม่เสียอะไร</b> · <b style="color:#ffd36a">+4~+7 พลาดแล้วบวกลด 1</b> · <b class="no">+8~+9 พลาดแล้วแตก 50% หรือลด 1</b></p><p class="sub">หินกันแตก ${cnt('abst')} ก้อน${cnt('abst')?` · <button data-a="abtog">${P.abOff?'ไม่ใช้':'ใช้อัตโนมัติ'} (แตะสลับ)</button>`:''} · ใช้ตอนตี +8~+9: พลาดแล้วไม่แตก (ยังลด 1) · ทำได้ที่นักปรุงยาและช่างหลอม ต้องทักษะช่าง Lv 15+</p>`;
  const L=allEq();h+=L.length?L.map(([r,e])=>{if(e.r>=10)return row(ilab(e),'ตีบวกสูงสุดแล้ว','');const rt=rate(e),dd=IT[e.id];return row(ilab(e)+(r[0]==='e'?' <span class="lv">(สวมอยู่)</span>':''),`ไป +${e.r+1} · โอกาส ${rt}% · ${fmt(refZ(e))} z<br><b style="color:#9fe08f">${refDiff(dd,e.r)}</b>${e.r+1===7||e.r+1===9||e.r+1===10?' · <span style="color:#d8b0ff">ได้ออร่าใหม่</span>':''}`,`<button data-a="ref" data-v="${r}">ตีบวก</button>`)}).join(''):'<p class="empty">ไม่มีอุปกรณ์</p>';
  return['ช่างตีบวก · '+fmt(P.z)+' z',h]},
 job:()=>{const J=JOBS[P.job];let h='';
  if(J.t===0)h=P.jlv<10?`<p>มาหาข้าเมื่อ Job Lv ถึง 10 (ตอนนี้ ${P.jlv}) แล้วเจ้าจะเลือกเส้นทางของตัวเองได้</p>`:'<p class="sub">เลือกอาชีพแรกของเจ้า</p>'+['sword','mage','archer','acol','thief','merch'].map(j=>jobCard(j,true)).join('');
  else if(J.t===1){const NX=Object.keys(JOBS).filter(k=>JOBS[k].p===P.job);h=(P.jlv<40?`<p>เมื่อ Job Lv ถึง 40 เจ้าจะเลือกเส้นทางขั้นสองได้ 1 จาก ${NX.length} สาย (ตอนนี้ ${P.jlv})</p>`:'<p class="sub">เลือกเส้นทางขั้นสอง เลือกแล้วเปลี่ยนไม่ได้</p>')+NX.map(nx=>jobCard(nx,P.jlv>=40)).join('')}
  else if(J.t===2){h='<p class="sub">มีเส้นทางลับที่ไม่ได้เปิดให้ทุกคน</p>'+Object.keys(SECRET).map(k=>SECRET[k].c()?jobCard(k,P.jlv>=40):`<div class="jc"><b class="lock">??? เส้นทางที่ยังไม่ถูกเปิดเผย</b><p class="jk">${SECRET[k].h}</p></div>`).join('')+(P.jlv<40?'<p class="sub">เส้นทางที่เปิดแล้วต้องมี Job Lv 40</p>':'')}
  else h='<p>เจ้าเดินบนเส้นทางที่น้อยคนจะได้เห็น</p>';
  return['ปรมาจารย์อาชีพ',h]},
 story:()=>{const c=STORY[P.story],sh=STORY.slice(0,P.story).filter(c=>c.g&&c.g.k==='mvp').length,ok=sReady();
  return[`บทที่ ${P.story+1} · ${c.t}`,`<p>${c.d}</p>`+(c.g?row('เป้าหมาย',sgoal(c),'')+`<p class="sub">รางวัล: ${rewTxt(c.r)}</p><button class="wide" data-a="snext" ${ok?'':'disabled'}>${ok?'รับรางวัล แล้วไปบทต่อไป':'ยังทำไม่สำเร็จ'}</button>`:'')+`<p class="sub">เศษผลึกต้นกำเนิด ${sh}/6</p>`]},
 vend:()=>{const b=RT.vend;if(!b)return['ร้าน',''];const L=b.shop;return[`ร้านของ ${b.n} · ${fmt(P.z)} z`,`<p class="sub">ป้าย "${b.sign}" · ร้านในเมืองเปลี่ยนของทุกครั้งที่กลับเข้าเมือง</p>`+(L.length?L.map((o,i)=>{const d=IT[o.id];return row(icI(o.id)+`<span style="color:${rar({id:o.id,r:o.r||0})}">${(o.r?'+'+o.r+' ':'')+d.n}</span>`+(o.q?' ×'+o.q:''),fmt(o.p)+' z'+(o.q?' /ชิ้น':'')+' · '+(d.t==='eq'?SL[d.s]+' · '+eqInfo(d)+(d.el?' · ธาตุ'+ELN[d.el]:''):d.t==='card'?SL[d.s]+' · '+bonusTxt(d.b):useTxt(d)),`<button data-a="vbuy" data-v="${i}">ซื้อ</button>`)}).join(''):'<p class="empty">ขายหมดแล้ว</p>')]},
 skin:()=>{const K={look:'ร่างนักผจญภัย',dye:'ย้อมสีชุด',hat:'หมวก',fam:'เพื่อนติดตัว',aura:'ออร่า'};let h=`<div class="doll">${dollEl()}<div><b>${esc(P.name)}</b><span>ร่าง${lookOf()?'สกิน':JOBS[P.job].n}${P.wear.dye?' · '+SKINS.find(x=>x.id===P.wear.dye).n:''}${famOf()?' · มีเพื่อนติดตัว':''}</span></div></div><p class="sub">นำของดรอปมาแลก แต่งได้ 5 อย่างพร้อมกัน: ร่าง + สีชุด + หมวก + เพื่อนติดตัว + ออร่า · ย้อมสีได้กับทุกร่าง · เปลี่ยนแค่รูปลักษณ์ ไม่เพิ่มพลัง</p>`;
  for(const k in K){h+=`<h4>${K[k]}</h4>`;for(const sk of SKINS.filter(x=>x.k===k&&!(k==='hat'&&HCUTE.includes(x.sh)&&!P.skins.includes(x.id)))){const own=P.skins.includes(sk.id),on=P.wear[k]===sk.id,ok=sk.cost.every(([id,q])=>cnt(id)>=q);
   h+=row((sk.spr?thumb(sk.spr):`<img class="ic" src="${GI(sk.k==='dye'?'drop':sk.k==='fam'?'wing':sk.k==='look'?'star':sk.k==='body'?'armor':sk.k==='cape'?'cape':sk.k==='aura'?'sun':sk.k==='wing'?'wing':'helm',sk.c.length===7?sk.c:'#d9b46a')}" alt="">`)+sk.n,own?'มีแล้ว':sk.cost.map(([id,q])=>`${IT[id].n} ${Math.min(cnt(id),q)}/${q}`).join(' · '),own?`<button class="${on?'on':''}" data-a="skw" data-v="${sk.id}">${on?'ถอด':'ใส่'}</button>`:`<button data-a="skx" data-v="${sk.id}" ${ok?'':'disabled'}>แลก</button>`)}}
  return['ช่างตัดชุด',h]},
 book:()=>{const tb=RT.tab||'mob';let h=tabs([['mob','มอนสเตอร์'],['card','การ์ด'],['title','ฉายา']],tb);
  if(tb==='mob'){const L=Object.values(MB).sort((a,b)=>a.lv-b.lv);h+=`<p class="sub">ค้นพบ ${L.filter(d=>P.kc[d.id]).length}/${L.length} · ปราบรวม ${fmt(tk())} ตัว</p>`+L.map(d=>{const mi=MAPS.findIndex(m=>(m.mobs||[]).some(x=>x[0]===d.id)||m.mvp===d.id||m.night===d.id),mn=mi>=0?MAPS[mi].n:'';return P.kc[d.id]?row(`${d.n} <span class="lv">Lv ${d.lv}</span>`,`${mn} · ธาตุ${ELN[d.el]}${d.boss?' · MVP':''}${d.n2?' · กลางคืน':''} · ปราบ ${fmt(P.kc[d.id])} · ดรอป: ${d.drops.map(x=>IT[x[0]].n).join(', ')}`,''):row('<span class="lock">???</span>',`Lv ${d.lv} · ${mn}${d.n2?' · กลางคืน':''}${d.boss?' · MVP':''}`,'')}).join('')}
  if(tb==='card'){const L=Object.keys(IT).filter(id=>IT[id].t==='card');h+=`<p class="sub">เก็บได้ ${cek()}/${L.length} แบบ</p>`+L.map(id=>P.ce[id]?row(IT[id].n,SL[IT[id].s]+' · '+bonusTxt(IT[id].b),''):row('<span class="lock">???</span>','ดรอปจาก '+(P.kc[id.slice(2)]?MB[id.slice(2)].n:'มอนที่ยังไม่เคยเจอ'),'')).join('')}
  if(tb==='title')h+='<p class="sub">ใส่ได้ครั้งละ 1 ฉายา โบนัสทำงานตอนใส่</p>'+TITLES.map(t=>{const own=P.tt.includes(t.id);if(t.h&&!own)return row('<span class="lock">??? ฉายาลับ</span>','ยังไม่มีใครรู้ว่าได้มาอย่างไร','');return row(own?t.n:`<span class="lock">${t.n}</span>`,t.d+' · '+bonusTxt(t.b),own?`<button class="${P.title===t.id?'on':''}" data-a="tt" data-v="${t.id}">${P.title===t.id?'ถอด':'ใส่'}</button>`:'')}).join('');
  return['สมุดนักผจญภัย',h]},
 auto:()=>{const M=MAPS[P.map],ids=[...new Set([...(M.mobs||[]).map(x=>x[0]),M.night].filter(Boolean))];
  return['ตั้งค่าออโต้',`<button class="wide ${P.auto?'on':''}" data-a="auto">${P.auto?'ออโต้เปิดอยู่ · แตะเพื่อปิด':'ออโต้ปิดอยู่ · แตะเพื่อเปิด'}</button><h4>มอนที่จะตีใน${M.n}</h4>`+(ids.length?ids.map(id=>{const d=MB[id],on=P.af[id]!==false;return row(`${d.n} <span class="lv">Lv ${d.lv}</span>`,'ธาตุ'+ELN[d.el]+(d.n2?' · ออกกลางคืน':''),`<button class="${on?'on':''}" data-a="af" data-v="${id}">${on?'ตี':'ข้าม'}</button>`)}).join('')+(M.mvp?row('MVP '+MB[M.mvp].n,'ปกติออโต้จะไม่ไปตี MVP และมินิบอสเอง (ยกเว้นมันตีเราก่อน)',`<button class="${P.amvp?'on':''}" data-a="amvp">${P.amvp?'ตี':'ข้าม'}</button>`):''):'<p class="empty">ในเมืองไม่มีมอน</p>')+'<h4>ตัวเลือก</h4>'+row('เก็บของอัตโนมัติ','',`<button class="${P.apick?'on':''}" data-a="apick">${P.apick?'เปิด':'ปิด'}</button>`)+row('ใช้ยาเมื่อ HP ต่ำกว่า','ใช้ทั้งตอนออโต้และตอนเล่นเอง',[30,50,70].map(v=>`<button class="sm ${P.ahp===v?'on':''}" data-a="ahp" data-v="${v}">${v}%</button>`).join(''))+row('เก็บวัตถุดิบระหว่างออโต้','ถ้าไม่มีมอนดุอยู่ใกล้ จะเดินไปเก็บสมุนไพร/แร่เอง',`<button class="${P.agat?'on':''}" data-a="agat">${P.agat?'เก็บ':'ไม่เก็บ'}</button>`)+'<p class="sub">มอนที่ตั้งข้ามไว้ ถ้ามันเข้ามาตีเรา ออโต้จะสู้กลับ · ออโต้ใช้สกิลทั้ง 4 ช่อง และใช้ยาเขียวเมื่อติดสถานะ</p>']},
 daily:()=>{dailyInit();const D=P.daily;let h='<h4>ภารกิจรายวัน</h4><p class="sub">รีเซ็ตทุกวัน · ทำครบ 3 อย่างรับกล่องโบนัส</p>'+D.t.map((t,i)=>row(dailyTxt(t),`${fmt(t.h)}/${fmt(t.n)} · รางวัล EXP + Zeny + ของสุ่ม`,D.cl[i]?'<span class="sub">รับแล้ว</span>':`<button data-a="dclaim" data-v="${i}" ${t.h>=t.n?'':'disabled'}>รับ</button>`)).join('');
  if(D.cl.every(x=>x)&&!D.all)h+=`<button class="wide" data-a="dall">เปิดกล่องโบนัสรายวัน</button>`;
  const L=P.login||{day:0};h+=`<h4>ปฏิทินล็อกอิน · วันที่ ${L.day}/30</h4><div class="cal">${LOGR.map((r,i)=>`<div class="${i<L.day?'ok':''} ${i===L.day-1?'now':''}">${i+1}<br>${r[0]==='z'?fmt(r[1])+'z':IT[r[0]].n.slice(0,6)}</div>`).join('')}</div><p class="sub">เข้าเกมวันละครั้งรับรางวัลอัตโนมัติ วันที่ 30 ได้ผลึกผนึกตำนาน</p>`;
  return['รายวัน',h]},
 pet:()=>{P.pets=P.pets||[];const q=pet();let h=`<p class="sub">ตีมอนให้ HP เหลือไม่ถึง 35% แล้วใช้ <b>ผลึกผนึก</b> (ร้านยา) เพื่อผนึกเป็นภูตพันธะ ภูตจะติดตามและช่วยตี เก่งขึ้นตามเลเวล · บอสผนึกไม่ได้</p>`;
  if(!P.pets.length)h+='<p class="empty">ยังไม่มีภูต</p>';
  h+=P.pets.map((x,i)=>{const d=MB[x.id],on=P.pet===i;return row(`${on?'★ ':''}${d.n} <span class="lv">Lv ${x.lv}</span>`,`พลัง <b>${PSK[x.sk].n}</b>${x.sk2?' + <b>'+PSK[x.sk2].n+'</b>':''} — ${PSK[x.sk].d} · ตี ${fmt(petAtk(x))}<div class="bond"><i style="width:${x.bond||0}%"></i></div>ความผูกพัน ${Math.floor(x.bond||0)}/100${x.aw?' · ปลุกพลังแล้ว':x.pq!=null?' · ภารกิจ: ปราบ '+d.n+' '+Math.min(x.pq,40)+'/40':''}${RT.pread===i?'<br>'+(PSTORY[d.el||'neu']||PSTORY.neu).slice(0,Math.floor((x.bond||0)/25)).map(t=>'「'+t+'」').join('<br>'):''} · ธาตุ${ELN[d.el||'neu']}${x.lv<50?' · EXP '+Math.floor(x.ex/petNext(x.lv)*100)+'%':' · MAX'}`,`<button class="${on?'on':''}" data-a="pset" data-v="${i}">${on?'พัก':'เรียก'}</button><button data-a="pread" data-v="${i}" ${(x.bond||0)>=25?'':'disabled'}>เรื่องราว</button><button data-a="prsk" data-v="${i}" ${cnt('rsk')?'':'disabled'}>ล้างพลัง</button><button data-a="prel" data-v="${i}">ปล่อย</button>`)}).join('');
  return['ภูตพันธะ · '+P.pets.length+'/12',h]},
 menu:()=>['เมนู','<div class="tiles">'+[['st','heart','สถานะ'],['sk','burst','สกิล'],['inv','bag','กระเป๋า'],['daily','sun','รายวัน'],['pet','ghost','ภูตพันธะ'],['q','sword','ภารกิจ'],['book','card','สมุด'],['auto','swirl','ออโต้'],['skin','wing','รูปลักษณ์'],['sys','gem','ระบบ']].map(([k,g,n])=>`<button class="tile" data-a="win" data-v="${k}"><img src="${GI(g,'#e8c66e')}" alt="">${n}</button>`).join('')+'</div>'],
 warp:()=>['ผู้ดูแลวาร์ป','<p class="sub">วาร์ปไปแผนที่ที่เคยไปแล้ว</p>'+MAPS.map((m,i)=>i&&!m.secret&&P.vis.includes(i)?row(m.n,'Lv '+m.lv+' · '+fmt(i*300)+' z',`<button data-a="warp" data-v="${i}">วาร์ป</button>`):'').join('')+(P.vis.length<2?'<p class="empty">ยังไม่เคยไปที่ไหน เดินออกประตูทางขวาของเมืองก่อนนะ</p>':'')],
};
const rate=e=>{const b=(IT[e.id].s==='w'?RATE_W:RATE_A)[e.r];return b>=100?100:Math.min(100,Math.round(b+S.refine))};
const refZ=e=>(IT[e.id].s==='w'?400:600)*(e.r+1);
function openNpc(n){if(n.a==='story')P.met=1;if(n.vend){RT.vend=n.vend;return openWin('vend')}if(n.a==='heal'){P.hp=S.maxhp;P.sp=S.maxsp;RT.bf.bless={l:5,t:gt+240};RT.bf.agiup={l:5,t:gt+240};calc();fx(P.x,P.y,60,'#fff2b0',.8);msg('แม่ชี: ขอพรแห่งแสงคุ้มครองเจ้า (ฟื้นเต็ม + บัฟ)','#fff2b0');return}openWin(n.a==='board'?'q':n.a)}

function act_core(a,v){
 switch(a){
 case'win':RT.win===v?hideWin():openWin(v);break;
 case'close':hideWin();break;
 case'go':goTo(v);break;
 case'forge':doForge(v);break;
 case'cs':casAct(v);refresh();break;
 case'craft':{const[i,n]=v.split(',');doCraft(+i,n);break}
 case'agat':P.agat=!P.agat;refresh();break;
 case'tws':hideWin(true);twStart(+v);break;
 case'ult':ult();break;
 case'atk':{if(P.dead)break;const m=RT.tg&&!RT.tg.dead?RT.tg:nearest(P,520);if(!m){msg('ไม่มีมอนใกล้ๆ','#f99');break}RT.tg=m;RT.mv=RT.npc=null;break}
 case'start':{const n=($('#nm').value||'').trim()||'นักผจญภัย';P.name=n.slice(0,16);P.stv3=1;P.stv4=1;hideWin(true);msg('แตะพื้นเพื่อเดิน แตะมอนสเตอร์เพื่อโจมตี');msg('มีแต้มสเตตัส 48 แต้ม กด "สถานะ" เพื่ออัป','#ffd36a');msg('คุยกับผู้เฒ่าแห่งเอลดอร์ข้างน้ำพุเพื่อเริ่มเนื้อเรื่อง','#bfe');save();RT.dirty=1;break}
 case'revive':revive();break;
 case'st':{const c=scost(P.st[v]);if(P.stp>=c&&P.st[v]<statCap()){P.stp-=c;P.st[v]++;calc();refresh()}break}
 case'sreset':{const z=PL()*300;if(P.z<z)return msg('Zeny ไม่พอ','#f99');P.z-=z;for(const k of STATS){for(let x=1;x<P.st[k];x++)P.stp+=scost(x);P.st[k]=1}calc();refresh();msg('รีเซ็ตสเตตัสแล้ว');break}
 case'skup':{const s=SK[v],l=P.sk[v]||0;if(P.skp>0&&l<s.m){P.sk[v]=l+1;P.skp--;calc();RT.dirty=1;refresh()}break}
 case'hot':{const[id,i]=v.split(',');const was=P.hot[i]===id;P.hot=P.hot.map(x=>x===id?null:x);if(!was)P.hot[i]=id;RT.dirty=1;refresh();break}
 case'cast':cast(P.hot[+v]);break;
 case'pot':usePot(v);break;
 case'auto':P.auto=!P.auto;RT.dirty=1;refresh();msg(P.auto?'เปิดออโต้: ตีมอนใกล้สุด ใช้ยาเมื่อ HP ต่ำกว่า 40% และใช้สกิลบนปุ่มลัด':'ปิดออโต้','#ffd36a');break;
 case'tab':RT.tab=v;refresh();break;
 case'use':useItem(+v);break;
 case'eq':equip(+v);refresh();break;
 case'uneq':if(P.eq[v]){P.inv.push(P.eq[v]);P.eq[v]=null;calc();refresh()}break;
 case'card':RT.card=+v;refresh();break;
 case'cardx':RT.card=null;refresh();break;
 case'ins':{const e=getRef(v),c=P.inv[RT.card];if(e&&c){(e.c=e.c||[]).push(c.id);dec(RT.card);calc();msg('เสียบ '+IT[c.id].n+' แล้ว','#ff9af0')}RT.card=null;refresh();break}
 case'buy':{const[id,q]=v.split(',');const c=buyP(id)*q;if(P.z<c)return msg('Zeny ไม่พอ','#f99');P.z-=c;addItem(id,+q);msg('ซื้อ '+IT[id].n+' ×'+q);refresh();break}
 case'sell':{const e=P.inv[+v];if(!e)break;if(Object.values(P.eq).includes(e)){msg('ของที่ใส่อยู่ขายไม่ได้ ถอดออกก่อน','#f99');break}const z=sellP(IT[e.id])*(e.q||1);P.z+=z;P.inv.splice(+v,1);RT.dirty=1;msg('ขายได้ '+fmt(z)+' z');refresh();break}
 case'bagx':{const n=P.bagX||0;if(n>=10)break;const c=(n+1)*100000;if(P.z<c)return msg('Zeny ไม่พอ','#f99');P.z-=c;P.bagX=n+1;msg('ขยายกระเป๋าเป็น '+bagMax()+' ช่อง','#bfe');save();refresh();break}
 case'sellwk':case'sellnu':{const md=a==='sellwk'?'weak':'nouse';if(RT.sq!==md){RT.sq=md;clearTimeout(RT.sqT);RT.sqT=setTimeout(()=>{RT.sq=null;refresh()},4000);refresh();break}RT.sq=null;const ix=sellCands(md);let z=0;for(const i of ix.sort((x,y)=>y-x)){z+=sellP(IT[P.inv[i].id]);P.inv.splice(i,1)}P.z+=z;RT.isel=null;RT.dirty=1;msg('ขาย '+ix.length+' ชิ้น ได้ '+fmt(z)+' z','#ffd36a');save();refresh();break}
 case'sellall':{let z=0;for(let i=P.inv.length-1;i>=0;i--){const e=P.inv[i];if(IT[e.id].t==='etc'&&!e.id.startsWith('ore')&&!(IT[e.id].fish>=2)&&e.id!=='f_bait'){z+=sellP(IT[e.id])*e.q;P.inv.splice(i,1)}}P.z+=z;msg('ขายของดรอปได้ '+fmt(z)+' z');refresh();break}
 case'ref':{const e=getRef(v);if(!e)break;const d=IT[e.id],ore=d.s==='w'?'ore':'ore2',z=refZ(e);if(!cnt(ore))return msg('ไม่มี'+IT[ore].n,'#f99');if(P.z<z)return msg('Zeny ไม่พอ','#f99');
  P.z-=z;decId(ore);if(Math.random()*100<rate(e)){e.r++;P.maxref=Math.max(P.maxref||0,e.r);ban('ตีบวกสำเร็จ! '+itemName(e));msg('ตีบวกสำเร็จ '+itemName(e)+' · ตอนนี้ได้ '+refTxt(d,e.r),'#ffd36a');fx(P.x,P.y,70,'#ffd36a',.7);burst(P.x,P.y-30,'holy',24);RT.hs=.08}else{refFail(e,v)}calc();refresh();break}
 case'job':{const J=JOBS[v];if(J&&J.t===3){if(JOBS[P.job].t!==2||!SECRET[v].c()||P.jlv<40)break;P.jprev=P.job}else if(!J||J.p!==P.job)break;if(P.jlv<(JOBS[P.job].t?40:10))break;if(J.t===1||J.t===2){P.pk=Math.max(P.pk||0,PL());P.blv=1;P.bx=0;setTimeout(()=>msg('Base Lv กลับเป็น 1 · พลังคงเดิมที่ Lv '+PL()+' · แต้มสเตตัสคงเดิม','#ffe28a'),400)}P.job=v;P.jlv=1;P.jx=0;if(J.g)addItem(J.g);if(J.t===2)addItem('wpot',10);calc();P.hp=S.maxhp;P.sp=S.maxsp;ban('เปลี่ยนอาชีพเป็น '+J.n+'!');msg('เปลี่ยนอาชีพเป็น '+J.n+(J.g?' · ได้รับ '+IT[J.g].n:'')+' · ดูสกิลใหม่ที่เมนูสกิล','#ffd36a');fx(P.x,P.y,80,'#ffe27a',1);refresh();RT.dirty=1;break}
 case'warp':{const i=+v,z=i*300;if(P.z<z)return msg('Zeny ไม่พอ','#f99');P.z-=z;hideWin();enterMap(i,70,700);break}
 case'qturn':{const q=P.q[+v];if(!q||q.h<q.n)break;gain(q.e,Math.round(q.e*.6));P.z+=q.z;msg('รับรางวัล '+fmt(q.e)+' EXP + '+fmt(q.z)+' z','#ffd36a');P.q.splice(+v,1);P.q.push(oneQ());refresh();break}
 case'qnew':{const z=PL()*50;if(P.z<z)return msg('Zeny ไม่พอ','#f99');P.z-=z;newQ();refresh();break}
 case'snext':{const c=STORY[P.story];if(!c||!c.g||!sReady())break;const r=c.r;if(r.e)gain(Math.round(expNext(Math.min(P.blv,98))*r.e),Math.round(jobNext(P.jlv,JOBS[P.job].t)*r.e*.5));if(r.z)P.z+=r.z;(r.i||[]).forEach(([id,q])=>addItem(id,q));P.story++;P.sprog=0;P.sdone=0;ban('จบบท: '+c.t);msg('ได้รับ '+rewTxt(r),'#ffd36a');save();refresh();break}
 case'vbuy':{const b=RT.vend,o=b&&b.shop[+v];if(!o)break;if(P.z<o.p)return msg('Zeny ไม่พอ','#f99');P.z-=o.p;if(IT[o.id].t==='eq'){P.inv.push({id:o.id,r:o.r||0,c:[]});RT.dirty=1}else{addItem(o.id,1);if(IT[o.id].t==='card')P.ce[o.id]=1}msg('ซื้อ '+(o.r?'+'+o.r+' ':'')+IT[o.id].n+' จาก '+b.n);if(!(o.q&&--o.q>0))b.shop.splice(+v,1);refresh();break}
 case'skx':{const k=SKINS.find(x=>x.id===v);if(!k||P.skins.includes(v)||!k.cost.every(([id,q])=>cnt(id)>=q))break;k.cost.forEach(([id,q])=>decId(id,q));P.skins.push(v);P.wear[k.k]=v;ban('ได้สกิน '+k.n);refresh();break}
 case'dclaim':{const i=+v,D=P.daily,t=D&&D.t[i];if(!t||t.h<t.n||D.cl[i])break;D.cl[i]=1;const ex=Math.round(expNext(Math.min(P.blv,98))*.04);gain(ex,Math.round(ex*.6));const z=500+PL()*150;P.z+=z;const it=['branch','sc1','ore','ore2','fly','gpot'][RI(0,5)];addItem(it);msg('รับรางวัลรายวัน: '+fmt(ex)+' EXP · '+fmt(z)+' z · '+IT[it].n,'#ffd36a');refresh();break}
 case'dall':{const D=P.daily;if(!D||!D.cl.every(x=>x)||D.all)break;D.all=1;addItem('sc2',2);addItem('branch',2);if(Math.random()<.3)addItem('bbranch');if(Math.random()<.15)addItem('sc3');ban('เปิดกล่องโบนัสรายวัน');refresh();break}
 case'pread':{const q=P.pets[+v];if(!q)break;RT.pread=RT.pread===+v?null:+v;refresh();break}
 case'pset':{const i=+v;P.pet=P.pet===i?null:i;RT.pet=null;{const q=pet();if(q)loadMon(MB[q.id].spr||q.id)}calc();refresh();break}
 case'prel':{const i=+v,q=P.pets[i];if(!q)break;if(RT.cfm!=='prel'+i){RT.cfm='prel'+i;msg('แตะ "ปล่อย" อีกครั้งเพื่อยืนยัน','#ffd36a');break}RT.cfm=null;P.pets.splice(i,1);if(P.pet===i)P.pet=null;else if(P.pet>i)P.pet--;RT.pet=null;msg('ปล่อย '+MB[q.id].n+' คืนสู่ป่าแล้ว');calc();refresh();break}
 case'prsk':{const q=P.pets[+v];if(!q||!cnt('rsk'))break;decId('rsk');let n;do n=PSKK[RI(0,PSKK.length-1)];while(n===q.sk);q.sk=n;msg('พลังใหม่: '+PSK[n].n,'#bfe8ff');calc();refresh();break}
 case'hairc':P.hair=v;refresh();break;
 case'eyec':P.eye=v;refresh();break;
 case'skw':{const k=SKINS.find(x=>x.id===v);if(k){P.wear[k.k]=P.wear[k.k]===v?null:v;refresh()}break}
 case'tt':P.title=P.title===v?null:v;calc();refresh();break;
 case'af':P.af[v]=P.af[v]===false;refresh();break;
 case'amvp':P.amvp=!P.amvp;refresh();break;
 case'apick':P.apick=!P.apick;refresh();break;
 case'ahp':P.ahp=+v;refresh();break;
 case'eco':P.eco=!P.eco;resize();RT.gen++;refresh();msg(P.eco?'เปิดโหมดประหยัดแบต':'ปิดโหมดประหยัดแบต');break;
 case'save':save();msg('เซฟแล้ว','#bfe');break;
 case'upbtn':{const f=$('#upsave');if(f)f.click();break}
 case'dlsave':{try{P.bkT=Date.now();save();const b=new Blob([JSON.stringify(P)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='OR-save-'+P.name+'-Lv'+P.blv+'-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);msg('ดาวน์โหลดไฟล์เซฟแล้ว','#bfe');refresh()}catch(e){msg('ดาวน์โหลดไม่สำเร็จ ใช้โค้ดเซฟแทน','#f99')}break}
 case'copy':{P.bkT=Date.now();const t=$('#exp');try{navigator.clipboard.writeText(t.value).then(()=>msg('คัดลอกโค้ดเซฟแล้ว','#bfe'),()=>{t.select();msg('กดค้างที่กล่องเพื่อคัดลอก')})}catch(e){t.select()}break}
 case'imp':{try{applySave(JSON.parse(decodeURIComponent(escape(atob($('#imp').value.trim())))))}catch(e){msg('โค้ดเซฟไม่ถูกต้อง','#f99')}break}
 case'reset':if(!RT.rs){RT.rs=1;refresh();break}try{localStorage.removeItem(KEY)}catch(e){}P=newP('');RT.bf={};RT.cd={};calc();enterMap(0,500,620);RT.rs=0;RT.dirty=1;openWin('new');break;
 }}
function applySave(o){if(!o||!o.job||!JOBS[o.job])throw 0;P=Object.assign(newP(o.name),o);P.dead=false;RT.bf={};calc();enterMap(P.map,P.x,P.y);RT.dirty=1;save();hideWin(true);msg('โหลดเซฟสำเร็จ: '+P.name+' Lv '+P.blv,'#bfe')}
document.addEventListener('change',e=>{if(e.target.id!=='upsave')return;const f=e.target.files&&e.target.files[0];if(!f)return;f.text().then(t=>{t=t.trim();let o;try{o=JSON.parse(t)}catch(_){o=JSON.parse(decodeURIComponent(escape(atob(t))))}applySave(o)}).catch(()=>msg('ไฟล์เซฟไม่ถูกต้อง','#f99'))});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)act(b.dataset.a,b.dataset.v)});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;const i='1234'.indexOf(e.key);if(i>=0)cast(P.hot[i]);if(e.key==='q')usePot('hp');if(e.key==='w')usePot('sp')});
cv.addEventListener('pointerdown',e=>{if(!P||P.dead||RT.win==='new')return;if(RT.win)hideWin();
 const z=RT.z||1,x=e.clientX/z+RT.cx,y=e.clientY/z+RT.cy,M=MAPS[P.map];
 let m=null,bd=1e9;for(const o of RT.mobs){if(o.dead)continue;const dd=Math.min(Math.hypot(o.x-x,o.y-14*o.d.sz-y),Math.hypot(o.x-x,o.y-34*o.d.sz-y));if(dd<o.r+38&&dd<bd){bd=dd;m=o}}
 if(m){RT.tg=m;RT.mv=RT.npc=RT.pend=null;return}
 const n=(M.town&&NPC.find(n=>Math.hypot(n.x-x,n.y-22-y)<36))||(()=>{const b=RT.bots.find(b=>b.mode==='vend'&&Math.hypot(b.x-x,b.y-22-y)<36);return b&&{x:b.x,y:b.y,vend:b}})();
 if(n){RT.npc=n;RT.tg=RT.mv=RT.pend=null;return}
 {const nd=(RT.nodes||[]).find(q=>!q.rt&&Math.hypot(q.x-x,q.y-14-y)<34);if(nd){RT.gn=nd;RT.gath=null;RT.mv={x:nd.x,y:nd.y};RT.tg=RT.npc=RT.pend=null;return}}
 RT.mv={x:cl(x,10,M.sz-10),y:cl(y,10,M.sz-10)};RT.tg=RT.npc=RT.pend=null;RT.pauseT=gt+3;RT.click={x:RT.mv.x,y:RT.mv.y,t:gt};RT.hold=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(RT.hold!==e.pointerId||P.dead)return;const z=RT.z||1,M=MAPS[P.map];RT.mv={x:cl(e.clientX/z+RT.cx,10,M.sz-10),y:cl(e.clientY/z+RT.cy,10,M.sz-10)};RT.pauseT=gt+3});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,e=>{if(RT.hold===e.pointerId)RT.hold=null}));

const ARC=[[98,11],[87,58],[52,92],[6,100]];
function renderHot(){let h='';for(let i=0;i<4;i++){const id=P.hot[i],k=id&&SK[id];h+=`<button class="rb sk${k?'':' empty'}" style="right:${ARC[i][0]}px;bottom:${ARC[i][1]}px" data-a="cast" data-v="${i}" aria-label="${k?esc(k.n):'สกิลว่าง'}">${k?`<img class="ri" src="${icS(id)}" alt="">`:'<span class="pl">+</span>'}<i class="cdv"></i><b class="cdt"></b></button>`}
 h+=`<button class="rb auto ${P.auto?'on':''}" data-a="win" data-v="auto" aria-label="ออโต้"><img class="ri" src="${GI('swirl',P.auto?'#ffd36a':'#a89a80')}" alt=""><small>AUTO</small></button>`;$('#rpad').innerHTML=h;
 const hp=bestPot();$('#potw').innerHTML=`<button class="rb atk" data-a="atk" aria-label="โจมตีมอนใกล้สุด"><img class="ri" src="i/strike.png" alt=""><small>โจมตี</small></button>`+`<button class="rb pot" data-a="pot" data-v="hp" aria-label="ยา HP">${hp?`<img class="ri" src="${icIsrc(hp)}" alt="">`:'<span class="pl">–</span>'}<em>${hp?cnt(hp):0}</em></button><button class="rb pot sp" data-a="pot" data-v="sp" aria-label="ยา SP"><img class="ri" src="${icIsrc('bpot')}" alt=""><em>${cnt('bpot')}</em></button>`;
 const mi=$('#menuI');if(mi&&!mi.src)mi.src=GI('bag','#e8c66e')}
let lastHot='';
function hud(){if(P.name)for(const t of TITLES)if(!P.tt.includes(t.id)&&t.c()){P.tt.push(t.id);ban('ได้รับฉายา «'+t.n+'»');msg('ได้รับฉายา «'+t.n+'» ไปใส่ได้ที่เมนูสมุด','#d9b46a')}const hp=P.hp/S.maxhp;
 $('#hHp').style.width=hp*100+'%';$('#tHp').textContent=fmt(P.hp)+' / '+fmt(S.maxhp);
 $('#hSp').style.width=P.sp/S.maxsp*100+'%';$('#tSp').textContent=fmt(P.sp)+' / '+fmt(S.maxsp);
 $('#tB').textContent='Base Lv '+P.blv+' · '+(P.blv>=MAXLV?'MAX':(P.bx/expNext(P.blv)*100).toFixed(1)+'%');$('#plv').textContent='Lv '+P.blv;{const jg={novice:'star',sword:'sword',knight:'shield',mage:'orb',wizard:'flame',archer:'arrow',hunter:'bow',acol:'heart',priest:'sun',thief:'moon',assassin:'moon',merch:'gem',smith:'axe'}[P.job]||'star';const src=GI(jg,'#e8c66e');if($('#pfi').dataset.j!==P.job){$('#pfi').src=src;$('#pfi').dataset.j=P.job}}$('#hB').style.width=(P.blv>=MAXLV?100:P.bx/expNext(P.blv)*100)+'%';
 $('#tJ').textContent='Job Lv '+P.jlv+' · '+(P.jlv>=maxJ()?'MAX':(P.jx/jobNext(P.jlv,JOBS[P.job].t)*100).toFixed(1)+'%');$('#hJ').style.width=(P.jlv>=maxJ()?100:P.jx/jobNext(P.jlv,JOBS[P.job].t)*100)+'%';
 $('#hName').textContent=P.name;$('#hJob').textContent=JOBS[P.job].n;
 $('#tZ').textContent=fmt(P.z)+' z'+(P.stp?' · สเตตัส '+P.stp:'')+(P.skp?' · สกิล '+P.skp:'');
 {const a=[];for(const k in RT.pst)if(RT.pst[k]>gt)a.push(`<span style="color:${STC[k]}">${STN[k]}</span>`);if(RT.endow&&RT.endow.t>gt){const s=RT.endow.t-gt|0;a.push(`<span style="color:${ELC[RT.endow.el]}">ธาตุ${ELN[RT.endow.el]} ${s/60|0}:${String(s%60).padStart(2,'0')}</span>`)}for(const k in RT.bf)a.push(`<span>${SK[k].n}</span>`);const h=a.join('');if(h!==RT.psh){RT.psh=h;$('#pst').innerHTML=h}}
 const M=MAPS[P.map];let mv='';if(M.mvp){const b=RT.mobs.find(m=>m.d.boss&&!m.dead);if(b)mv='MVP '+b.d.n+' อยู่ในแมพ!';else{const s=Math.max(0,(P.mvp[P.map]-Date.now())/1000|0);mv='MVP เกิดใน '+(s/60|0)+':'+String(s%60).padStart(2,'0')}}
 const ng=nextGoal(),qs=`<span class="qs" ${ng[1]?`data-a="${ng[1]}" data-v="${ng[2]}"`:''}>▸ ${ng[0]}</span>`;const mh=`<b>${night()>.5?'<i class="moon">☾</i>':''}${M.n}${M.lv?'<small> Lv '+M.lv+'</small>':''}</b>${mv?'<span class="mvp">'+mv+'</span>':''}${qs}`;if(mh!==lastHot){$('#mapt').innerHTML=mh;lastHot=mh}drawMM();
 {const t=RT.tg&&!RT.tg.dead?RT.tg:null;$('#tgt').hidden=!t;if(t){$('#tgt').style.top=($('#hud').getBoundingClientRect().bottom+6)+'px';$('#tgn').textContent=(t.d.boss?'MVP · ':t.d.mini?'มินิบอส · ':'')+t.d.n+' Lv'+t.lv;const e=t.d.el||'neu',te=$('#tge');te.textContent=ELN[e];te.style.color=ELC[e];$('#tgh').style.width=cl(t.hp/t.mhp,0,1)*100+'%';$('#tgp').textContent=fmt(Math.max(0,t.hp))+' / '+fmt(t.mhp)}}
 const key=P.hot.join()+bestPot()+cnt(bestPot()||'x')+cnt('bpot')+P.auto+P.hot.map(id=>id&&P.sk[id]).join();
 if(RT.dirty||key!==RT.hk){RT.dirty=0;RT.hk=key;renderHot()}
 document.querySelectorAll('#rpad .sk').forEach((b,i)=>{if(i<4){const id=P.hot[i];if(!id)return;const left=(RT.cd[id]||0)-gt,tot=RT.cdt[id]||1,v=b.querySelector('.cdv'),t=b.querySelector('.cdt');if(v)v.style.background=left>0?`conic-gradient(rgba(0,0,0,.7) ${left/tot*360}deg,transparent 0)`:'';if(t)t.textContent=left>.05?left.toFixed(1):'';b.classList.toggle('nosp',P.sp<SK[id].sp(P.sk[id]||1))}})}

