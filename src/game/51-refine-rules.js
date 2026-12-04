// ===== refine rules: +0~3 safe, +4~7 drop 1 on fail, +8~9 break 50% / drop 1; anti-break stone from crafting (craft Lv 15+) =====
it('abst',{n:'หินกันแตก',t:'etc',p:150000});
const crlv=()=>Math.min(20,1+Math.floor(Math.sqrt(((P.crafted||0)+(P.forged||0)*5)/6)));
const crNext=()=>{const l=crlv();return l>=20?0:l*l*6-((P.crafted||0)+(P.forged||0)*5)};
function refFail(e,v){const r0=e.r,nm=itemName(e);
 if(r0<=3){msg('ตีบวกไม่สำเร็จ แต่ไม่เสียอะไร','#bfe8ff');return}
 if(r0<=7){e.r--;ban('บวกลด! '+itemName(e));msg('ตีบวกล้มเหลว '+nm+' ลดเหลือ +'+e.r,'#ffb070');return}
 const ab=!P.abOff&&cnt('abst')>0;if(ab){e.r--;ban('หินกันแตกทำงาน!');msg('หินกันแตกช่วยไว้ ไม่แตก แต่ลดเหลือ +'+e.r,'#9fe08f');return}
 if(Math.random()<.5){e.r--;ban('บวกลด! '+itemName(e));msg('ตีบวกล้มเหลว รอดจากการแตก แต่ลดเหลือ +'+e.r,'#ffb070');return}
 P.rfail=(P.rfail||0)+1;delRef(v);ban('แตก! '+nm);msg(nm+' แตกหายไป...','#ff6a5a')}
// the stone is used up on every +8/+9 attempt while switched on
{const _a=act;act=function(a,v){if(a==='ref'){const e=getRef(v);if(e&&e.r>=8&&!P.abOff&&cnt('abst')>0){const d=IT[e.id],ore=d.s==='w'?'ore':'ore2';if(cnt(ore)&&P.z>=refZ(e)){const r=_a(a,v);decId('abst');RT.dirty=1;refresh();return r}}}
 if(a==='abtog'){P.abOff=!P.abOff;refresh();return}
 if(a==='abcraft'){if(crlv()<15)return msg('ต้องทักษะช่าง Lv 15 ขึ้นไป','#f99');const need=[['rmith',12],['gemr',3],['ore2',5]];if(!need.every(([id,q])=>cnt(id)>=q)||P.z<80000)return msg('วัตถุดิบหรือเงินไม่พอ','#f99');need.forEach(([id,q])=>decId(id,q));P.z-=80000;P.crafted=(P.crafted||0)+5;addItem('abst',1);ban('ได้หินกันแตก!');save();refresh();return}
 return _a(a,v)}}
{const _f=WIN.craft;WIN.craft=()=>{const r=_f();let h=r[1].replace(/ทักษะเก็บ Lv (\d+)/,`ทักษะเก็บ Lv $1 · <b style="color:#ffd36a">ทักษะช่าง Lv ${crlv()}/20</b>${crNext()?` (อีก ${fmt(crNext())} แต้ม · ปรุง/หลอม 1 = 1 แต้ม · ตีของ 1 = 5 แต้ม)`:''}`);
 if(RT.tab==='smelt'){const need=[['rmith',12],['gemr',3],['ore2',5]],ok=crlv()>=15&&need.every(([id,q])=>cnt(id)>=q)&&P.z>=80000;h+=`<h4>ของช่างระดับสูง</h4>`+row(icI('abst')+'หินกันแตก <span class="lv">(มี '+cnt('abst')+')</span>',(crlv()>=15?'':'<b class="no">ต้องทักษะช่าง Lv 15</b> · ')+need.map(([id,q])=>`<span style="color:${cnt(id)>=q?'#bfe8a0':'#f99'}">${IT[id].n} ${cnt(id)}/${q}</span>`).join(' + ')+' + 80,000 z · กันแตกตอนตี +8~+9',`<button data-a="abcraft" ${ok?'':'disabled'}>ทำ</button>`)}
 return[r[0],h]}}
// side-job guide
WIN.side=()=>{const go=(a,n)=>`<button data-a="go" data-v="npc:${a}">ไปหา ${n}</button>`;let h='<p class="sub">อาชีพเสริมทำได้ทุกอาชีพหลัก · ยิ่งทำมาก Lv ยิ่งสูง · บางทางปลดอาชีพลับได้</p>';
 h+=row('🌿 เก็บสมุนไพร / ขุดแร่ · Lv '+glv()+'/20','อยู่ในแมพล่ามอน (ไม่ใช่ในเมือง): แตะ<span style="color:#ffd36a">พุ่มไม้เรืองแสง</span> = สมุนไพร · แตะ<span style="color:#ffd36a">หินมีแร่</span> = แร่ดิบ · แมพยิ่งสูงยิ่งได้ของดี','');
 h+=row('⚗️ ปรุงยา / หลอมแร่ · ทักษะช่าง Lv '+crlv()+'/20','ในเมือง ที่ <span style="color:#ffd36a">นักปรุงยาและช่างหลอม</span>: สมุนไพร+ขวด = ยา · แร่ดิบ+ถ่าน = แร่ตีบวก · Lv 15 ทำ<span style="color:#ffd36a">หินกันแตก</span>ได้',go('craft','นักปรุงยา'));
 h+=row('🔨 ตีเหล็ก','ในเมือง ที่ <span style="color:#ffd36a">ช่างตีเหล็ก</span>: ใช้ของดรอปจากมอน + แร่ ตีอาวุธ/ชุด · ตีของ 1 ชิ้นได้แต้มทักษะช่าง 5',go('forge','ช่างตีเหล็ก'));
 h+=row('🎣 ตกปลา','ในแมพที่มีน้ำ: เดินไปริมน้ำที่มีฟองแล้วแตะ · ซื้อเหยื่อ/เบ็ด และทำอาหารที่ <span style="color:#ffd36a">ชาวประมงเฒ่า</span>',go('fish','ชาวประมงเฒ่า'));
 h+=row('⚒️ ตีบวก','ในเมือง ที่ <span style="color:#ffd36a">ช่างตีบวก</span> · +0~3 ปลอดภัย · +4~7 พลาดลด 1 · +8~9 พลาดแตก/ลด',go('ref','ช่างตีบวก'));
 return['อาชีพเสริม',h]};
{const _m=WIN.menu;WIN.menu=()=>{const r=_m();return[r[0],r[1].replace('</div>',`<button class="tile" data-a="win" data-v="side"><img src="${GI('gem','#9fe08f')}" alt="">อาชีพเสริม</button></div>`)]}}
{const _c=calc;calc=function(){try{return _c.apply(this,arguments)}catch(e){const st=(e.stack||'').split('\n').slice(0,3).join(' | ');try{window.__rep('calc: '+e.message+' | '+st)}catch(_){}}}}
try{const reg=e=>{if(e&&typeof CATD!=='undefined'&&CATD[e.id]&&!IT[e.id])catUse(e.id)};(P.inv||[]).forEach(reg);Object.values(P.eq||{}).forEach(reg);(P.stash||[]).forEach&&(P.stash||[]).forEach(reg);calc()}catch(e){console.error('reg',e)}
dailyInit();buildMinis();renderHot();hud();
addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
requestAnimationFrame(loop);

/* ===== NX: new character renderer + fashion (ported from OR town preview) ===== */
const NX=(()=>{
'use strict';
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
