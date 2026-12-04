// ===== fashion unlocks: gacha / boss 0.01% / secret quests =====
const QREW={};
const QUESTS=[
 ['nk','ผู้ล่าราตรี','ฆ่ามอนสเตอร์ยามค่ำคืน 777 ตัว','มีบางอย่างออกล่าเฉพาะตอนพระจันทร์ขึ้น...',()=>P.nk||0,777,'st32_0'],
 ['tr','นักล่าขุมทรัพย์','จับตัวขนสมบัติ 30 ตัว','เจ้าตัวเล็กที่แบกถุงทองวิ่งหนี...',()=>P.trK||0,30,'st27_0'],
 ['cas','เซียนพนัน','เล่นคาสิโน 300 ตา','โชคชะตาชอบคนที่ไม่ยอมเลิก...',()=>P.cplay||0,300,'au11'],
 ['lg','ผู้ภักดี','ล็อกอินรวม 30 วัน','มาหาฉันทุกวันนะ...',()=>(P.login&&P.login.tot)||0,30,'st10_0'],
 ['kill','สังหารหมื่น','ฆ่ามอนสเตอร์รวม 20,000 ตัว','ดาบที่ไม่เคยได้พัก...',()=>Object.values(P.kc||{}).reduce((a,b)=>a+b,0),20000,'st43_0'],
 ['mvp','ผู้ปราบ MVP','ล้มบอสรวม 100 ตัว','ราชาร้อยองค์ต้องคุกเข่า...',()=>Object.keys(P.kc||{}).reduce((a,k)=>a+(MB[k]&&MB[k].boss?P.kc[k]:0),0),100,'st15_0'],
 ['lv','จุดสูงสุด','เลเวลถึง 99','เมื่อยืนอยู่บนยอดเขา...',()=>P.blv||0,99,'st35_0'],
 ['rich','เศรษฐีหมื่นล้าน','มีเงินในตัว 5,000,000 z','ทองคำส่องแสงเมื่อกองพอสูง...',()=>P.z||0,5e6,'st29_0'],
 ['fish','ราชาคันเบ็ด','ตกปลาได้ 300 ตัว','น้ำนิ่งซ่อนสายรุ้งไว้...',()=>P.fcnt||0,300,'au9'],
 ['col','นักสะสม','ปลดล็อกสกินครบ 100 แบบ','ตู้เสื้อผ้าที่เต็มจนปิดไม่ลง...',()=>Object.keys(P.fu||{}).length,100,'wg7_0'],
 ['elite','ผู้ล่ายอดฝีมือ','ฆ่ามอนสเตอร์ Elite 100 ตัว','ตัวที่ตัวใหญ่และเรืองแสงกว่าเพื่อน...',()=>(P.fq&&P.fq.el)||0,100,'st46_0'],
 ['3am','ผีตีสาม','อยู่ในเมืองช่วงตี 3 (เวลาจริง) รวม 3 นาที','ตอนที่ทุกคนหลับ น้ำพุกลางเมืองกระซิบ...',()=>Math.floor((P.fq&&P.fq.am)||0),180,'st56_0']];
QUESTS.forEach(q=>QREW[q[6]]=q);
const BOSSONLY=s=>s.t===5&&!QREW[s.k];
const gachaPool=()=>SKINS.filter(s=>s.t<=4);
const SRC=s=>s.t===5?(QREW[s.k]?'เควสลับ':'บอส 0.01%'):'กาชา';
const SHV=[0,1,3,8,30,0],SHC=[0,10,30,80,300,0];
const RATE=[[1,35],[2,35],[3,24],[4,6]];
const own=k=>!!(P.fu&&P.fu[k]);
const today_=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function ensure(){if(!P)return;if(!P.fu){P.fu={};for(const s of SKINS)if(s.t===1)P.fu[s.k]=1;const F=P.fash||{};for(const c of['set','head','body','back','weapon','aura','off'])if(F[c])P.fu[F[c]]=1}
 P.fq=P.fq||{el:0,am:0,done:{}};P.fgt=P.fgt||0;P.fsh=P.fsh||0;P.fpity=P.fpity||0;
 if(P.fq.day!==today_()){P.fq.day=today_();P.fgt+=1;setTimeout(()=>msg('ตั๋วกาชาแฟชั่นรายวัน +1 (ช่างตัดชุด)','#ffd36a'),2500)}
 const F=P.fash||{};for(const c of['set','head','body','back','weapon','aura','off'])if(F[c]&&!own(F[c]))delete F[c]}
function unlock(k,src){const s=SKMAP[k];if(!s)return false;if(own(k)){P.fsh+=SHV[s.t]||50;return false}P.fu[k]=1;return true}
function bigWin(s,how){ban((s.t===5?'GOD! ':'LEGENDARY! ')+s.n);msg(how+': ได้ '+s.n+' ['+TIERN[s.t]+']',TCOL[s.t]);try{fx(P.x,P.y,90,TCOL[s.t],.9);burst(P.x,P.y-20,'crit',30);RT.shk=8}catch(e){}}
function checkQuests(){let n=0;for(const q of QUESTS){if(P.fq.done[q[0]])continue;if(q[4]()>=q[5]){P.fq.done[q[0]]=1;unlock(q[6]);bigWin(SKMAP[q[6]],'เควสลับสำเร็จ «'+q[1]+'»');n++}}if(n&&typeof save==='function')save()}
let lastT=Date.now();
setInterval(()=>{try{if(!P||!P.job)return;ensure();const now=Date.now(),dt=(now-lastT)/1000;lastT=now;
 if(new Date().getHours()===3&&MAPS[P.map]&&MAPS[P.map].town&&dt<10)P.fq.am=(P.fq.am||0)+dt;checkQuests()}catch(e){}},2000);
function rollTier(){P.fpity++;if(P.fpity>=80){P.fpity=0;return 4}let r=Math.random()*100;for(const[t,w]of RATE){if((r-=w)<0){if(t===4)P.fpity=0;return t}}return 1}
function pull(n){const out=[];for(let i=0;i<n;i++){const t=rollTier(),L=gachaPool().filter(s=>s.t===t),s=L[Math.random()*L.length|0];const nw=unlock(s.k);out.push([s.k,nw]);if(s.t>=4&&nw)bigWin(s,'กาชา')}return out}
mw('kill',function(_kill,m){const r=_kill(m);try{ensure();const d=m.d;let tk=0;
 if(d.boss){tk=1+(Math.random()<.5?1:0)+(m.wb?2:0);const chance=m.wb?.0005:.0001;if(Math.random()<chance){const ln=LINE(P.job),L=SKINS.filter(s=>BOSSONLY(s)&&!own(s.k)&&(!s.j||s.j.includes(ln)));if(L.length){const s=L[Math.random()*L.length|0];unlock(s.k);bigWin(s,'บอสดรอป 0.01%');save()}}}
 else if(d.mini)tk=Math.random()<.25?1:0;else if(m.elite){P.fq.el=(P.fq.el||0)+1;tk=Math.random()<.08?1:0}else tk=Math.random()*100<.4*(1+((typeof S!=='undefined'&&S.drop)||0)/100)?1:0;
 if(tk){P.fgt+=tk;txt(m.x,m.y-60,'ตั๋วกาชาแฟชั่น +'+tk,'#ff9ae0');msg('ได้ตั๋วกาชาแฟชั่น ×'+tk,'#ff9ae0')}}catch(e){console.error(e)}return r});
// ---- UI ----
let fTab='ward',fOwn=false,fSel=null,fRes=null;
const zCost=()=>5000+PL()*200;
function ftabs(){return`<div class="nxr nxt">${[['ward','ตู้เสื้อผ้า'],['gacha','กาชา'],['quest','เควสลับ']].map(([k,n])=>`<button class="${fTab===k?'on':''}" data-a="nxf" data-v="tab:${k}">${n}</button>`).join('')}<button data-a="nxf" data-v="zm">กล้อง ×${P.zm||1}</button><span class="nxw">ตั๋ว <b>${P.fgt}</b> · เศษผ้า <b>${P.fsh}</b> · มีแล้ว <b>${Object.keys(P.fu).length}</b>/${SKINS.length}</span></div>`}
function card(s,extra){return`<img src="${preview(s)}"><b style="color:${TCOL[s.t]}">${s.n}</b><small>${TIERN[s.t]} · ${SKC[s.cat]}</small>${extra||''}`}
function gachaHTML(){const res=fRes?`<div class="nxres">${fRes.map(([k,nw])=>{const s=SKMAP[k];return`<div class="nxc t${s.t} pop">${nw?'<i>NEW!</i>':''}${card(s,nw?'':`<em>ซ้ำ → เศษผ้า +${SHV[s.t]}</em>`)}</div>`}).join('')}</div>`:'';
 return`<div class="nxgacha"><div class="mach">ตู้กาชาแฟชั่น</div>
 <div class="nxr" style="justify-content:center"><button class="big" data-a="nxf" data-v="pull:1">สุ่ม 1 ครั้ง<br><small>ตั๋ว 1</small></button><button class="big" data-a="nxf" data-v="pull:10">สุ่ม 10 ครั้ง<br><small>ตั๋ว 10</small></button><button class="big" data-a="nxf" data-v="zpull">สุ่มด้วยเงิน<br><small>${fmt(zCost())} z</small></button></div>${res}
 <p class="sub" style="text-align:center">ตั๋วได้จาก: ล็อกอินวันละ 1 · มอนทั่วไป 0.4% · Elite 8% · มินิบอส 25% · บอส 1–2 ใบ · บอสโลก 3–4 ใบ</p>
 <p class="sub">โอกาส: ธรรมดา 35% · หายาก 35% · Epic 24% · <b style="color:${TCOL[4]}">Legendary 6%</b> · การันตี Legendary ภายใน 80 ครั้ง (อีก <b>${80-P.fpity}</b>)<br>ชุด <b style="color:${TCOL[5]}">God</b> ไม่อยู่ในกาชา ได้จากเควสลับหรือบอส (โอกาส 0.01% ต่อตัว · บอสโลก 0.05%) เท่านั้น · ได้ของซ้ำจะกลายเป็นเศษผ้า</p></div>`}
function questHTML(){return`<p class="sub">เควสลับไม่มีใครบอก ทำครบเงื่อนไขเมื่อไรจะปลดล็อกชุดระดับ God ทันที</p><div class="nxq">${QUESTS.map(q=>{const d=P.fq.done[q[0]],v=Math.min(q[4](),q[5]),s=SKMAP[q[6]],pc=v/q[5];const shown=d||pc>=.25;
 return`<div class="q ${d?'ok':''}"><div class="qi">${d||pc>=.5?`<img src="${preview(s)}">`:'<span>?</span>'}</div><div><b>${shown?q[1]:'??? '}</b><small>${shown?q[2]:q[3]}</small><div class="bar"><i style="width:${pc*100}%"></i></div><small>${d?'สำเร็จ · ได้ '+s.n:shown?fmt(Math.floor(v))+' / '+fmt(q[5]):'ความคืบหน้า '+Math.floor(pc*100)+'%'}</small></div></div>`}).join('')}</div>`}
function wardHTML(){const F=P.fash||(P.fash={}),ln=LINE(P.job),w=P.eq&&P.eq.w&&IT[P.eq.w.id],wcls=clsOfWt(w&&w.wt,ln);
 const ok=s=>!s.j||s.j.includes(ln)||ln==='novice'&&s.cat!=='weapon';
 const all=SKINS.filter(s=>(fCat==='all'||s.cat===fCat)&&ok(s)&&(s.cat!=='weapon'||WCLS(s.look.staffT)===wcls)&&(!fOwn||own(s.k))).sort((a,b)=>own(b.k)-own(a.k)),pages=Math.max(1,Math.ceil(all.length/PER));fPage=Math.min(fPage,pages-1);const list=all.slice(fPage*PER,fPage*PER+PER),b=F.body||{};
 return`<p class="sub">สกินไม่เพิ่มสเตตัส · สาย <b>${(JOBS[ln]||{}).n||'โนวิซ'}</b> · สกินอาวุธต้องตรงกับประเภทอาวุธที่ถือ · ชุดที่ยังไม่มีแตะ 2 ครั้งเพื่อแลกด้วยเศษผ้า</p>
 <div class="nxr"><span>ทรงผม</span>${HSTY.map((h,i)=>`<button class="${(b.hs||0)===i?'on':''}" data-a="nxf" data-v="hs:${i}">${h[0]}</button>`).join('')}</div>
 <div class="nxr"><span>สีผิว</span>${SKINC.map((c,i)=>`<button class="sw ${b.skin===c?'on':''}" style="background:${c}" data-a="nxf" data-v="sk:${i}"></button>`).join('')}<button class="${F.hide?'on':''}" data-a="nxf" data-v="hide">ซ่อนหมวกเหล็ก</button><button data-a="nxf" data-v="off">ถอดสกินทั้งหมด</button></div>
 <div class="nxr">${['all',...Object.keys(SKC)].map(k=>`<button class="${fCat===k?'on':''}" data-a="nxf" data-v="cat:${k}">${k==='all'?'ทั้งหมด':SKC[k]}</button>`).join('')}<button class="${fOwn?'on':''}" data-a="nxf" data-v="own">เฉพาะที่มี</button></div>
 <div class="nxg">${list.map(s=>{const o=own(s.k),on=F[s.cat]===s.k,sel=fSel===s.k;const ex=o?'':s.t===5?`<em>🔒 ${SRC(s)}</em>`:`<em>${sel?'แตะอีกครั้ง: แลก '+SHC[s.t]+' เศษ':'🔒 กาชา · '+SHC[s.t]+' เศษ'}</em>`;
  return`<button class="nxc t${s.t} ${on?'on':''} ${o?'':'lk'} ${sel?'sel':''}" data-a="nxf" data-v="w:${s.k}">${on?'<i>ใส่อยู่</i>':''}${card(s,ex)}</button>`}).join('')}</div>
 <div class="nxr" style="justify-content:center"><button data-a="nxf" data-v="pg:-1">◀</button><span>หน้า ${fPage+1}/${pages} · ${all.length} แบบ</span><button data-a="nxf" data-v="pg:1">▶</button></div>`}
WIN.skin=()=>{ensure();return['ชุดแฟชั่น',`<div class="nxf">${ftabs()}${fTab==='gacha'?gachaHTML():fTab==='quest'?questHTML():wardHTML()}</div>`]};
function fashAct2(v){ensure();const F=P.fash||(P.fash={}),[c,arg]=v.split(':');
 if(c==='tab'){fTab=arg;fRes=null;fSel=null;return}
 if(c==='own'){fOwn=!fOwn;fPage=0;return}if(c==='zm'){const Zs=[1,1.3,1.6,2];P.zm=Zs[(Zs.indexOf(P.zm||1)+1)%Zs.length];save();return}
 if(c==='pull'){const n=+arg;if(P.fgt<n)return msg('ตั๋วไม่พอ (มี '+P.fgt+')','#f99');P.fgt-=n;fRes=pull(n);save();return}
 if(c==='zpull'){const z=zCost();if(P.z<z)return msg('Zeny ไม่พอ','#f99');P.z-=z;fRes=pull(1);save();return}
 if(c==='w'){const s=SKMAP[arg];if(!s)return;if(!own(s.k)){if(s.t===5){msg('ชุดนี้ได้จาก'+SRC(s)+'เท่านั้น','#f99');return}if(fSel!==s.k){fSel=s.k;return}if(P.fsh<SHC[s.t]){fSel=null;return msg('เศษผ้าไม่พอ (ต้องใช้ '+SHC[s.t]+')','#f99')}P.fsh-=SHC[s.t];P.fu[s.k]=1;fSel=null;msg('แลกได้ '+s.n,TCOL[s.t])}else fSel=null}
 fashAct(v)}
mw('act',function(_act2,a,v){if(a==='nxf'){fashAct2(v);if(typeof refresh==='function')refresh();return}return _act2(a,v)});
st.textContent+=`.nxt{position:sticky;top:-2px;z-index:2;background:#16141a;padding:4px 0}.nxw{margin-left:auto;font-size:12px}.nxw b{color:#ffd36a}
.nxc.lk img{filter:brightness(.32) saturate(.4)}.nxc.lk b{opacity:.75}.nxc em{font-style:normal;font-size:10px;color:#e8c07a;margin-top:2px}.nxc.sel{border-color:#ffd36a}
.nxgacha .mach{margin:2px auto 8px;width:max-content;padding:8px 18px;border-radius:10px;border:2px solid #f0c060;background:linear-gradient(#ff7ac8,#8a3aa8);color:#fff;font-weight:700;text-shadow:0 2px 0 #4a1a5a;box-shadow:0 0 18px rgba(255,120,200,.45)}
.nxr button.big{padding:8px 14px;font-size:14px;line-height:1.2;background:linear-gradient(#3a2a4a,#1c1622);border-color:#c07aff}.nxr button.big small{font-size:11px;color:#ffd36a}
.nxres{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px;margin-top:6px}.nxres .nxc{animation:nxpop .45s both}.nxres .nxc:nth-child(n){animation-delay:calc(var(--i,0)*1ms)}
@keyframes nxpop{from{transform:scale(.4) rotate(-8deg);opacity:0}to{transform:none;opacity:1}}
.nxq{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:7px}.nxq .q{display:flex;gap:8px;padding:7px;border:1px solid #3a3242;border-radius:8px;background:#141218}.nxq .q.ok{border-color:#ff4a4a;background:radial-gradient(circle at 20% 50%,#3a1414,#141218 70%)}
.nxq .qi{width:62px;height:58px;flex:none;display:grid;place-items:center;background:#0c0b0e;border-radius:6px}.nxq .qi img{width:62px;height:58px;image-rendering:pixelated}.nxq .qi span{font-size:26px;color:#5a5262}
.nxq b{display:block;font-size:13px}.nxq small{display:block;font-size:11px;color:#9a8e7a}.nxq .bar{height:5px;background:#2a2430;border-radius:3px;margin:4px 0}.nxq .bar i{display:block;height:100%;background:linear-gradient(90deg,#c03030,#ffb43a);border-radius:3px}`;

return{human,playerLook,SKINS,SKMAP,fashHTML,fashAct,LINE,QUESTS,pull,ensure,on:true}

})();window.__NX=NX;
// ---- test bridge (read-only accessors for automated regression tests) ----
window.__T={get WIN(){return WIN},wevStart:(...a)=>wevStart(...a),wevEnd:(...a)=>wevEnd(...a),csStart:(...a)=>csStart(...a),csEnd:(...a)=>csEnd(...a),dgStart:(...a)=>dgStart(...a),CS,DGS,get CSI(){return CSI},get DGI(){return DGI},get P(){return P},get RT(){return RT},get S(){return S},MAPS,IT,MB,JOBS,MOUNTS,
 act:(a,v)=>act(a,v),enterMap:(i,x,y)=>enterMap(i,x,y),newMob:id=>newMob(id),pkSpawn:(k,o)=>pkSpawn(k,o),botPow:b=>botPow(b),calc:()=>calc(),save:()=>save(),
 hurt:(m,d)=>hurt(m,d),kill:m=>kill(m),catUse:id=>catUse(id),get CATD(){return CATD},loadMon:k=>loadMon(k),hideWin:()=>hideWin(true),PL:()=>PL(),dz:()=>dzGet(),fps:()=>RT.fpsAvg||0};
window.render_game_to_text=()=>{try{return JSON.stringify({map:P.map,mapName:MAPS[P.map]&&MAPS[P.map].n,x:Math.round(P.x),y:Math.round(P.y),lv:P.blv,job:P.job,hp:P.hp,z:P.z,mnt:P.mnt||null,win:RT.win||null,mobs:RT.mobs.filter(m=>!m.dead).length,bots:RT.bots.length})}catch(e){return'{}'}};

