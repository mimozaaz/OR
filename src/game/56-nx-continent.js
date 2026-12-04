// ===== ทวีปสนธยา Lv100-150 =====
const XC=(()=>{try{
const base=MAPS.findIndex(m=>m.n==='ห้วงอเวจี'),first=MAPS.length;
const DEF=[
 ['ทุ่งเถ้าสงคราม','100-110',3,'sand','rgba(70,40,30,.14)',['rock','bone','grave','tuft','bone'],'#5a4a3a',[['n_gsword',6],['n_garcher',6],['n_gthief',6],['n_htusk',6],['n_gsmith',4],['n_hgale',4]],'n_swarlord','n_hwrath','สมรภูมิที่ไฟสงครามไม่เคยดับ ทหารที่ทิ้งกองทัพกลายเป็นโจร ขุนศึกเถื่อนบรากายังรอคู่ต่อสู้ที่คู่ควร'],
 ['ท่าเรือวิญญาณ','110-120',7,'fog','rgba(20,40,80,.2)',['rock','bone','tuft','grave'],'#2a4a4a',[['n_gmerch',6],['n_hmarau',6],['n_hswordl',6],['n_sronin',6],['n_hdrift',4],['n_hbows',4]],'n_spirate','n_hmirror','ท่าเรือที่เรือทุกลำจอดค้างมาร้อยปี กัปตันมาร์ลาผู้จมน้ำยังเก็บค่าผ่านทางจากคนเป็น'],
 ['อารามจันทราดับ','120-130',5,'spark','rgba(50,40,100,.16)',['pillar','pillar','crystal','grave'],'#3a3a5a',[['n_gacol',6],['n_gpriest',6],['n_hsage',6],['n_spilgrim',6],['n_salch',4],['n_gmage',4]],'n_ssunmage','n_hepriest','อารามที่สวดภาวนาให้ดวงจันทร์จนมันดับไป สุริยเทพผู้หลงทางยึดแท่นบูชาไว้แทน'],
 ['ป่าโลหิตราตรี','130-140',9,'fog','rgba(100,10,30,.18)',['tree','grave','tree','rock','tree'],'#3a1a22',[['n_ghunter',6],['n_hvamp',6],['n_svhunter',6],['n_sdryad',6],['n_srose',4],['n_hjade',4],['n_gassn',4]],'n_sprince','n_hveil','ป่าที่ใบไม้แดงเหมือนเลือด เจ้าชายผู้ถูกเนรเทศสร้างราชสำนักของเขาใหม่ในความมืด'],
 ['บัลลังก์กระดูก','140-150',11,'ember','rgba(50,0,70,.22)',['pillar','grave','rock','vent','pillar'],'#2a1a3a',[['n_gknight',6],['n_heknight',6],['n_hemage',6],['n_heassn',6],['n_sshadow',4],['n_gwizard',4],['n_hcknight',4],['n_hvigil',4]],'n_sboneking','n_hoath','ปลายสุดของทวีปสนธยา ราชากระดูกนิรันดร์นั่งรอบนบัลลังก์ที่สร้างจากผู้ท้าชิงทุกคนก่อนหน้า']];
DEF.forEach(([n,lv,gth,amb,tint,dk,tc,mobs,mvp,night,lore],j)=>{const i=first+j,prev=j?i-1:base;
 const m={n,lv,g:'#333',g2:'#2c2c2c',dk,tc,mobs,mvp,night,sz:1400,minLv:100+j*10,nx:1};m.portals=[{x:700,y:1385,to:prev,tx:700,ty:80}];MAPS.push(m);
 MAPS[prev].portals.push({x:700,y:15,to:i,tx:700,ty:1320});GTH[i]=GTH[gth];AMBK[i]=amb;TINT[i]=tint;LORE[i]=lore});
if(typeof buildMinis==='function')try{buildMinis()}catch(e){}
try{if(P&&P.limbo&&P.limbo.length){const left=[];for(const q of P.limbo){if(!IT[q.e.id]){try{catUse(q.e.id)}catch(_){}}if(IT[q.e.id]){if(q.slot==='stall'){(P.stall=P.stall||[]).push({e:q.e,t:q.t||1})}else if(q.slot&&!P.eq[q.slot])P.eq[q.slot]=q.e;else P.inv.push(q.e)}else left.push(q)}const lost=left.filter(q=>/^g[a-z0-9]{8,}$/.test(q.e.id)),keep=left.filter(q=>!lost.includes(q));if(lost.length){const z=lost.length*80000;P.z+=z;setTimeout(()=>{try{msg('ไอเทมสุ่ม '+lost.length+' ชิ้นที่ข้อมูลเสียหาย ถูกแปลงเป็นเงินชดเชย +'+fmt(z)+' z','#ffd36a')}catch(e){}},3500)}left.length=0;left.push(...keep);P.limbo=left;if(typeof calc==='function')calc();if(left.length)setTimeout(()=>{try{msg('ไอเทมที่ระบบไม่รู้จัก (เก็บไว้ไม่ลบ): '+left.map(q=>q.e.id).join(', '),'#ff9a7a');window.__rep&&window.__rep('ไอเทมที่ระบบไม่รู้จัก (เก็บไว้ ไม่ลบ): '+left.map(q=>(q.slot||'กระเป๋า')+'='+q.e.id).join(', '))}catch(e){}},3000)}}catch(e){console.error(e)}
try{if(P&&P._pm){const[pm,px,py]=P._pm;delete P._pm;if(MAPS[pm])setTimeout(()=>{try{enterMap(pm,px,py)}catch(e){console.error(e)}},0)}}catch(e){}
return{first,base}}catch(e){console.error('continent',e);return null}})();
const _em=enterMap;
enterMap=function(i,x,y){const M=MAPS[i];if(M&&M.minLv&&PL()<M.minLv){msg('ต้องเป็น Lv '+M.minLv+' ขึ้นไปถึงจะเข้า '+M.n+' ได้','#ff8a7a');if(RT.portT!=null)RT.portT=gt+2;P.y=Math.max(P.y,90);P.y=Math.min(P.y,1300);return}
 _em.apply(this,arguments);if(M&&M.nx){[...(M.mobs||[]).map(q=>q[0]),M.mvp,M.night].forEach(k=>k&&MB[k]&&loadMon(MB[k].spr));for(const mm of RT.mobs)if(mm.d&&mm.d.mini&&mm.d.spr)loadMon(mm.d.spr)}};
const _nm=newMob;
newMob=function(id){const m=_nm(id);if(m&&m.d&&m.d.nx){m.exp=Math.round(m.exp*1.6)}return m};


