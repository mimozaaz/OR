// ===== ผู้ช่วยเลือกการ์ด: แนะนำการ์ดที่ดีที่สุดในกระเป๋าสำหรับของที่ใส่อยู่ + แผน Runeword =====
const CVSL={w:'อาวุธ',a:'เกราะ',h:'หมวก',g:'ถุงมือ',f:'รองเท้า',r:'แหวน',sh:'โล่'};
function cvM(){const a=Math.max(S.atk||0,S.matk||0);return{off:a*(1+(S.crit||0)*.005)*(1+(S.dbl||0)*.004)*(1+(S.boss||0)*.003)/Math.max(.2,S.delay||1),df:(S.maxhp||1)/(1-Math.min(.8,(S.red||0)/100))*(1+((S.def||0)+(S.mdef||0))/400),u:(S.drop||0)+(S.expb||0)+(S.hpr||0)*.2}}
function cvScore(e,ids){const b=cvM(),old=e.c;e.c=(old||[]).concat(ids);calc();const a=cvM(),rw=rwOn().length;e.c=old;calc();const rw0=rwOn().length;return .75*(a.off/b.off-1)+.25*(a.df/b.df-1)+.0005*(a.u-b.u)+(rw>rw0?.05:0)}
function cvInv(){const c={};for(const e of P.inv)if(e&&IT[e.id]&&IT[e.id].t==='card')c[e.id]=(c[e.id]||0)+(e.q||1);return c}
function cvFmt(id){const d=IT[id];return d?Object.entries(d.b||{}).map(([k,v])=>(TRN[k]||k)+' +'+v).join(' · '):''}
function cvWho(el,s){return Object.keys(MB).filter(id=>{const m=MB[id];return(m.el||'neu')===el&&m.card&&m.card[0]===s&&IT['c_'+id]&&!m.wb}).sort((a,b)=>Math.abs(MB[a].lv-PL())-Math.abs(MB[b].lv-PL())).slice(0,2).map(id=>MB[id].n+' Lv'+MB[id].lv+(mapOf(id)>=0?' ('+MAPS[mapOf(id)].n+')':''))}
function cvPlan(lt){const inv=cvInv(),out=[];
 for(const s in P.eq){const e=P.eq[s];if(!e||!IT[e.id])continue;const d=IT[e.id],sl=d.sl||0,cur=e.c||[],free=sl-cur.length;if(sl<=0)continue;const cs=Object.keys(inv).filter(id=>IT[id].s===d.s);const R={s,e,d,free,singles:[],rw:[]};
  if(free>0&&!lt){const sc=cs.map(id=>[id,cvScore(e,[id])]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);R.singles=sc.slice(0,3);
   const use={},fill=[];for(let i=0;i<free;i++){const pick=sc.find(([id])=>(use[id]||0)<inv[id]);if(!pick)break;use[pick[0]]=(use[pick[0]]||0)+1;fill.push(pick[0])}if(fill.length)R.fill=[fill,cvScore(e,fill)]}
  const curEl=cur.map(cardEl);
  for(const w of RW){if(w[1].length!==sl||!curEl.every((x,i)=>x===w[1][i]))continue;if(cur.length===sl)continue;const need=w[1].slice(cur.length),use={},ids=[],miss=[];
   for(const el of need){const c=cs.filter(id=>cardEl(id)===el&&(use[id]||0)<inv[id]).sort((a,b)=>lt?0:cvScore(e,[b])-cvScore(e,[a]))[0];if(c){use[c]=(use[c]||0)+1;ids.push(c)}else miss.push(el)}
   R.rw.push({w,ids,miss,sc:miss.length||lt?0:cvScore(e,ids)})}
  R.rw.sort((a,b)=>a.miss.length-b.miss.length||b.sc-a.sc);if(free>0||R.rw.length)out.push(R)}
 return out}
function cvHTML(){let h='<p class="sub">คำนวณจากการ์ดในกระเป๋า เทียบพลังโจมตี (75%) กับความถึก (25%) ของคุณจริงๆ · การเสียบการ์ดถอดได้แต่เสีย 50,000z ปุ่มเสียบเลยต้องแตะ 2 ครั้ง</p>';const L=cvPlan();
 if(!L.length)return h+'<p class="empty">ของที่ใส่อยู่ไม่มีรูว่าง</p>';const pct=x=>(x>=0?'+':'')+(x*100).toFixed(1)+'%';
 for(const R of L){h+=`<h4>${CVSL[R.s]||R.s}: ${R.d.n} <span class="lv">รู ${(R.e.c||[]).length}/${R.d.sl}</span></h4>`;
  const ok=R.rw.filter(r=>!r.miss.length);
  for(const r of ok){const v=R.s+'|'+r.ids.join(','),cf=RT.cvc===v;h+=row(`<b style="color:#ffd36a">ᚱ ${r.w[0]}</b> <span class="lv">ทำได้เลย!</span>`,r.ids.map(id=>IT[id].n).join(' → ')+' · พลังรวม '+pct(r.sc)+(r.w[3]?' · ✦ '+RWP[r.w[3]]:''),`<button data-a="cvi" data-v="${v}" class="${cf?'on':''}">${cf?'ยืนยัน?':'เสียบตามลำดับ'}</button>`)}
  if(R.fill){const v=R.s+'|'+R.fill[0].join(','),cf=RT.cvc===v;h+=row('💡 ดีที่สุดแบบไม่ใช้รูน',R.fill[0].map(id=>IT[id].n+' ('+cvFmt(id)+')').join(' + ')+' · พลังรวม '+pct(R.fill[1])+(ok.length&&ok[0].sc>R.fill[1]?' <span style="color:#f99">(รูนคุ้มกว่า)</span>':ok.length?' <span style="color:#bfe8a0">(คุ้มกว่ารูน)</span>':''),`<button data-a="cvi" data-v="${v}" class="${cf?'on':''}">${cf?'ยืนยัน?':'เสียบ'}</button>`)}
  else if(R.free>0)h+='<p class="sub">ไม่มีการ์ดในกระเป๋าที่ใส่ช่องนี้ได้แล้วแรงขึ้น</p>';
  for(const r of R.rw.filter(r=>r.miss.length).slice(0,2))h+=row(`<span style="color:#bbb">ᚱ ${r.w[0]}</span> <span class="lv">ขาด ${r.miss.length} ใบ</span>`,'ต้องการ '+r.w[1].map(e=>ELN[e]||e).join(' → ')+' · ขาดการ์ดธาตุ'+[...new Set(r.miss)].map(el=>(ELN[el]||el)+' เช่น '+(cvWho(el,R.d.s).join(', ')||'-')).join(' / '),'')}
 return h}
mw('act',function(next,a,v){if(a==='cvi'){if(RT.cvc!==v){RT.cvc=v;refresh();return}RT.cvc=null;const[s,l]=v.split('|'),e=P.eq[s],d=e&&IT[e.id];if(!d)return;let n=0;
 for(const id of l.split(',')){if((e.c||[]).length>=(d.sl||0))break;const i=P.inv.findIndex(x=>x&&x.id===id);if(i<0)continue;(e.c=e.c||[]).push(id);dec(i);n++}calc();save();const w=rwOn().find(w=>w[1].length===(e.c||[]).length&&w[1].every((x,i)=>x===cardEl(e.c[i])));
 if(w){RT.flash=.2;fx(P.x,P.y,120,'#ffd36a',1.2);ban('ᚱ ปลด Runeword: '+w[0]+'!')}else msg('เสียบการ์ด '+n+' ใบแล้ว','#ff9af0');refresh();return}return next(a,v)});
{const _q=WIN.q;WIN.q=()=>{if(RT.tab==='cadv'){const r=_q.call(null);RT.tab='cadv';const tb=(Array.isArray(r)&&r[1].match(/<div class="tabs">[\s\S]*?<\/div>/))||[''];return['💡 แนะนำการ์ด',tb[0].replace(/ class="on"/g,'').replace('</div>','<button data-a="tab" data-v="cadv" class="on">💡การ์ด</button></div>')+cvHTML()]}
 const r=_q();if(Array.isArray(r)&&r[1].includes('class="tabs"'))r[1]=r[1].replace('</div>','<button data-a="tab" data-v="cadv">💡การ์ด</button></div>');return r}}
// แจ้งเตือนเมื่อการ์ดในกระเป๋าพอทำ Runeword ได้
setInterval(()=>{try{if(!P||!P.name||P.dead)return;const L=cvPlan(1),k=[];for(const R of L)for(const r of R.rw)if(!r.miss.length)k.push(R.s+':'+r.w[0]);const nk=k.filter(x=>!(RT.cvN||[]).includes(x));RT.cvN=k;
 if(nk.length)msg('ᚱ การ์ดในกระเป๋าพอทำ Runeword '+nk.map(x=>x.split(':')[1]).join(', ')+' ได้แล้ว! ดูที่กระดานค่าหัว → แนะนำการ์ด','#ffd36a')}catch(e){}},20000);
// แท็บเยอะเลื่อนได้: เลื่อนแท็บที่เลือกให้อยู่ในจอเสมอ
try{new MutationObserver(()=>{try{const b=document.querySelector('.tabs button.on');if(b){const t=b.parentNode;if(b.offsetLeft+b.offsetWidth>t.scrollLeft+t.clientWidth||b.offsetLeft<t.scrollLeft)t.scrollLeft=b.offsetLeft-8}}catch(e){}}).observe(document.body,{childList:true,subtree:true})}catch(e){}
