// ================= LIVING SERVER =================
// (IIFE: keeps these helper names out of the shared game scope)
// Persistent bot population (saved in P.lsv), world/guild/whisper chat, bots that
// approach the player (trade, party, duel, guild, begging), grudges + revenge,
// named rivals that keep pace with the player, server ranking, offline catch-up.
;(()=>{
const LS={};NXB.LS=LS;
const pk=a=>a[RI(0,a.length-1)];
const NA=['Dark','Shadow','Kuro','Sora','Neo','Mr.','Lady','King','xX','Sir','Zero','Ice','Fire','Moon','Sun','Night','Silent','Lucky','Baby','Mad','Holy','Death','Kitty','Dragon','Ghost','Red','Blue','Black','Wind','Iron'];
const NB=['Blade','Fang','Wolf','Mage','Heal','Tank','Hunter','Rose','Star','Knight','Slayer','Soul','Cat','Bunny','Hawk','Storm','Edge','Lord','Queen','Boy','Girl','Potion','Sniper','Monk','Ninja','Reaper'];
const TA=['ดาบ','น้อง','พี่','เทพ','ไอ้','ลุง','ป้า','จอม','เจ้า','หนู','ขุน','แม่','พ่อ','มือ','สาว','หนุ่ม'];
const TB=['ฟ้า','มืด','ไฟ','หมอก','เงา','ส้ม','ฮีล','ตี้','คริ','ข้าวผัด','กะเพรา','ยาแดง','ปีศาจ','เหล็ก','จันทร์','สายฟ้า','ซิ่ง','โหด','ขี้เกียจ','นอนดึก','ล่าบอส','เกลือ','ทองคำ','ลมพัด'];
const GN=[['ราชันย์ฟ้า','KING'],['เงาอสูร','DEMON'],['ร้านป้าแดง','MART'],['เด็กหลังห้อง','NOOB'],['ตี้นี้ไม่ทิ้งกัน','BFF'],['หมาป่าราตรี','WOLF'],['Valhalla','VAL'],['ปีศาจโลหิต','BLOOD']];
const RVD=[
 {n:'KaiserX',j:'knight',g:0,off:3,say:['ยังตามข้าไม่ทันหรอก {p}','วันนี้ฟาร์มไปกี่ชั่วโมงล่ะ? ข้า 12','MVP ตัวต่อไปเป็นของข้า','อันดับ 1 มีที่เดียวนะ {p}']},
 {n:'Lilith',j:'warlock',g:1,off:1,say:['...อ่อนแอ','คำสาปของข้ารอเจ้าอยู่','เจ้าน่าสนใจกว่าที่คิดนะ {p}','อย่ามาขวางทางข้า']},
 {n:'หมอกดำ',j:'ninja',g:1,off:-1,say:['เจอเจ้าในแมพไหน ตายแมพนั้น','ข้าจำหน้าเจ้าได้ {p}','หัวเจ้าค่าหัวเท่าไหร่นะ','เปิด PK รอแล้ว']},
 {n:'NoobSlayer',j:'reaver',g:5,off:2,say:['ez','กากจัด 555','{p} ไปฝึกมาใหม่','ใครเก่งจริงมาดวล']},
 {n:'ชิโนะมิยะ',j:'priest',g:4,off:-2,say:['สู้ๆ นะ {p} เดี๋ยวข้าแซง~','ไปดันด้วยกันไหม','ข้าเพิ่งได้ของดีมา อิจฉาไหม','วันนี้ข้าจะขึ้นอันดับ 1 ให้ได้']},
 {n:'ป๋าเปา',j:'smith',g:2,off:0,say:['ของเจ้าราคาเท่าไหร่ ป๋าซื้อหมด','ตีบวก +10 สำเร็จอีกแล้ว ฮ่าๆ','เงินซื้อได้ทุกอย่างนะ {p}','ตลาดนี้ป๋าคุม']}];
const T1=['sword','mage','archer','acol','thief','merch'];
const T2=()=>Object.keys(JOBS).filter(k=>JOBS[k].t===2);
const HEAL=['priest','exorcist','bard','acol','monk'],TANK=['knight','reaver','smith','merc','sword'];
const role=j=>HEAL.includes(j)?'heal':TANK.includes(j)?'tank':'dps';
const fields=()=>MAPS.map((M,i)=>{const m=/^(\d+)-(\d+)$/.exec(M.lv||'');if(m)return{i,a:+m[1],b:+m[2]};if(/^\d+\+$/.test(M.lv||''))return{i,a:parseInt(M.lv),b:parseInt(M.lv)+15};return null}).filter(Boolean);
function homeMap(r){if(r.p==='trade'||r.p==='afk'||(r.t==='idle'))return Math.random()<.75?0:fitMap(r.lv);return fitMap(r.lv)}
function fitMap(lv){const F=fields(),ok=F.filter(f=>f.a<=lv+3&&lv<=f.b+12);if(ok.length)return pk(ok).i;let b=F[0];for(const f of F)if(f.a<=lv&&f.a>=b.a)b=f;return b.i}
function jobFor(lv,r){if(lv<10)return'novice';if(lv<40)return T1.includes(r.j)?r.j:pk(T1);const J=T2();return J.includes(r.j)?r.j:pk(J)}
function mkName(U){for(let k=0;k<60;k++){const s=Math.random(),n=s<.45?pk(TA)+pk(TB):s<.8?pk(NA)+pk(NB)+(Math.random()<.4?RI(1,99):''):pk(NB).toLowerCase()+pk(['_th','007','x','z','จ้า','ไทย',''])+(Math.random()<.5?RI(10,999):'');if(!U.has(n)&&n.length<=14){U.add(n);return n}}return 'ผู้เล่น'+RI(1000,9999)}
function mkMember(U,o={}){const s=Math.random(),p=o.p||(s<.36?'farm':s<.5?'pk':s<.64?'trade':s<.8?'newbie':s<.9?'afk':'god');
 const lv=o.lv||(p==='newbie'?RI(1,25):p==='god'?RI(110,150):RI(15,140)),t=p==='god'?'god':p==='afk'?'idle':p==='newbie'?'newbie':lv>=100&&Math.random()<.4?'vet':'normal';
 const r={n:o.n||mkName(U),p,t,lv,j:'',g:p==='newbie'?-1:Math.random()<.7?RI(0,GN.length-1):-1,rel:0,kp:0,kb:0,sd:RI(1,1e6),on:1,tw:0};r.j=jobFor(lv,r);if(o.j)r.j=o.j;r.m=homeMap(r);return r}
function init(){if(P.lsv&&P.lsv.v===1&&P.lsv.R&&P.lsv.R.length)return;const U=new Set(),R=[];
 RVD.forEach((d,k)=>{U.add(d.n);const r=mkMember(U,{n:d.n,p:'god',lv:cl(PL()+d.off,1,150),j:d.j});r.g=d.g;r.rv=k;r.t='god';r.tw=Math.max(0,(P.twBest||0)+RI(-3,3));R.push(r)});
 BOTN.forEach(n=>{if(!U.has(n)&&R.length<60){U.add(n);R.push(mkMember(U,{n}))}});
 while(R.length<300)R.push(mkMember(U));
 P.lsv={v:1,R,t:Date.now(),gd:-1,hide:0,st:{}};}
const RR=()=>P.lsv.R;
const on=()=>RR().filter(r=>r.on);
const nm=r=>r.n;
// ---------- chat ----------
RT.lsc=RT.lsc||[];
const CH={w:['โลก','#e8e2d4'],g:['กิลด์','#7ae8a0'],p:['กระซิบ','#ff9ae0'],s:['ประกาศ','#ffd36a'],r:['คู่แข่ง','#ff7a6a']};
function say(ch,r,s){if(!s)return;const L={ch,n:r?r.n:'',s,t:Date.now(),tag:r&&r.g>=0?GN[r.g][1]:''};RT.lsc.push(L);if(RT.lsc.length>120)RT.lsc.shift();
 if(r){const b=RT.bots.find(b=>b.rid===RR().indexOf(r));if(b){b.bub=s.length>34?s.slice(0,33)+'…':s;b.bubE=gt+5}}
 feed();if(RT.win==='lschat')refresh()}
LS.say=say;
const cards=()=>LS._c||(LS._c=Object.keys(IT).filter(id=>IT[id].t==='card').map(id=>IT[id].n));
const mvpi=()=>LS._x||(LS._x=Object.keys(IT).filter(id=>IT[id].x&&!IT[id].gen).map(id=>IT[id].n));
const eqi=()=>LS._e||(LS._e=Object.keys(IT).filter(id=>IT[id].t==='eq'&&!IT[id].gen&&!IT[id].x).map(id=>IT[id].n));
const bossFor=lv=>{const B=Object.values(MB).filter(d=>d.boss&&!String(d.id||'').startsWith('pk_')&&Math.abs((d.lv||0)-lv)<25);return B.length?pk(B).n:'MVP'};
const price=lv=>fmt(Math.round((6000+lv*900)*R(.8,3.5)/100)*100);
const TPL={
 farm:['ฟาร์ม {m} มา {h} ชม. ไม่ดรอปสักชิ้น','ได้ {c} แล้วโว้ยยยย','หาตี้ {m} ขาดฮีล 1','{m} มอนเกิดช้าจัด','ใครอยู่ {m} บ้าง ไปด้วยกัน','EXP แมพนี้ดีกว่า {m} ป่ะ','ยาหมด กลับเมืองก่อน','วันนี้จะเก็บให้ถึง Lv {nl}','ดรอปเรทเกมนี้โกง 555','@{n} ไปตี้กันไหม'],
 pk:['ใครอยู่ {m} ระวังตัวด้วย','{n} หนีทำไม 555','เปิด PK แล้วอย่าร้อง','ล่าหัวแดงอยู่ {m} ใครมา','ez','PK คืนนี้ไหมใครกล้า','@{n} มาดวลป่ะ','เมื่อกี้ใครหนีไป 3 คน 555'],
 trade:['S> {c} {z}z','S> {i} ราคาคุยได้','B> {c} ให้ราคาดี','S> {x} ตัวจริง {z}z','ร้านเปิดหน้าเมือง ยาถูกกว่า NPC','B> หินตีบวก จำนวนมาก','S> {i} +7 พร้อมการ์ด','ใครมี {c} กระซิบมา','@{n} ราคานี้โก่งไปนะ','ตลาดวันนี้เงียบจัง'],
 newbie:['เปลี่ยนอาชีพยังไงครับ','ขอ zeny หน่อยครับ 🙏','มอนตัวไหนให้ EXP ดีครับ','หลงทาง ทางไป {m} ไปไงครับ','เพิ่งเริ่มเล่นครับ ฝากตัวด้วย','ตายอีกแล้ว 😭','สเตตัสลงอะไรดีครับ','ใครใจดีพาเก็บเวลบ้าง'],
 afk:['ง่วง','กินข้าวก่อนนะ','zZ','ใครยังไม่นอนบ้าง','เบื่อ ไม่มีอะไรทำ','เปิดทิ้งไว้ก่อน','เมื่อไหร่จะมีอัปเดตใหม่','ฝนตกที่บ้านใครบ้าง'],
 god:['solo {b} สบาย','ตีบวก +10 แตกอีกแล้ว ไป 3 ชิ้น','รับจ้างพาเวล 1-{nl} ราคาถูก','{b} ดรอป {x} แล้ว 🎉','หอคอยชั้น {tw} ใครถึงแล้วบ้าง','ใครแย่ง {b} ข้าอีกจะ PK ทิ้ง','@{n} ของดีนี่ ขายไหม','DPS ข้าตอนนี้ไม่มีใครสู้']};
const GTPL=['ใครว่างไปดันบ้าง','@{p} ไปตีบอสกัน','กิลด์ {rg} มันกวนตีน PK คนเราอีกละ','ศึกปราสาทอาทิตย์นี้ทุกคนมานะ','ใครมียาเหลือแบ่งหน่อย','{p} เวลไวจัด','ยินดีต้อนรับสมาชิกใหม่ 🎉','คืนนี้รวมตัวที่ {m} นะ'];
function fill(s,r){const o=on(),other=pk(o).n;return s.replace(/\{p\}/g,P.name||'เจ้า').replace(/\{n\}/g,other===r.n?pk(o).n:other).replace(/\{m\}/g,MAPS[fitMap(r.lv)].n).replace(/\{c\}/g,pk(cards())).replace(/\{i\}/g,pk(eqi())).replace(/\{x\}/g,pk(mvpi())).replace(/\{z\}/g,price(r.lv)).replace(/\{b\}/g,bossFor(r.lv)).replace(/\{h\}/g,RI(2,9)).replace(/\{nl\}/g,Math.min(150,r.lv+RI(1,5))).replace(/\{tw\}/g,Math.max(10,(r.tw||P.twBest||10))).replace(/\{rg\}/g,pk(GN)[0])}
function chatter(){const o=on();if(!o.length)return;const here=o.filter(r=>r.m===P.map),r=here.length&&Math.random()<.35?pk(here):pk(o);
 const gd=P.lsv.gd;if(gd>=0&&Math.random()<.18){const gm=o.filter(x=>x.g===gd);if(gm.length){const g=pk(gm);say('g',g,fill(pk(GTPL),g));return}}
 if(r.rv!=null&&Math.random()<.6){say('r',r,fill(pk(RVD[r.rv].say),r));return}
 const s=fill(pk(TPL[r.p]||TPL.farm),r);say('w',r,s);
 if(Math.random()<.3){const a=pk(o);if(a!==r)LS.q.push({at:gt+R(2,5),f:()=>say('w',a,pk(['@'+r.n+' '+pk(['จริงดิ','ราคานี้ใครจะซื้อ','กระซิบไปแล้ว','555','ขอด้วย','โม้','ไปด้วยดิ','เดี๋ยวตามไป']),pk(['+1','เหมือนกันเลย','ว่าแล้ว','อย่าโม้']),'@'+r.n+' ดีลๆ']))})}}
// ---------- announcements ----------
function announce(){const o=on();const r=pk(o.filter(x=>x.p!=='newbie'&&x.p!=='afk'))||pk(o);const k=Math.random();
 if(k<.25){const b=bossFor(r.lv);say('s',null,`📢 ${r.n} ล้ม MVP ${b} สำเร็จ!`+(Math.random()<.35?` ได้ ${pk(mvpi())}`:''));LS.q.push({at:gt+R(2,6),f:()=>say('w',pk(o),pk(['ยินดีด้วย','โคตรโหด','แย่งไม่ทันอีกแล้ว','@'+r.n+' ขายไหม','ปล้นข้าอีกแล้ว']))})}
 else if(k<.45){const n=RI(7,10),ok=Math.random()<(n>=9?.25:.5);say('s',null,ok?`⚒ ${r.n} ตีบวก ${pk(eqi())} เป็น +${n} สำเร็จ!`:`💥 ${r.n} ตีบวก +${n} แตก!`);if(!ok)LS.q.push({at:gt+R(2,5),f:()=>say('w',r,pk(['TT','เลิกเล่นละ','ไม่น่าเลย','ใครให้ยืมเงินหน่อย']))})}
 else if(k<.6){const nb=RR().find(x=>!x.on);if(nb){nb.on=1;nb.lv=1;nb.j='novice';nb.p='newbie';nb.t='newbie';nb.m=1;say('s',null,`✨ ${nb.n} เข้าสู่เซิร์ฟเวอร์เป็นครั้งแรก`);LS.q.push({at:gt+R(3,8),f:()=>say('w',nb,'สวัสดีครับ เพิ่งเข้ามาเล่น')})}else chatter()}
 else if(k<.72){const rv=on().filter(x=>x.rv!=null);if(rv.length){const v=pk(rv);v.tw=Math.max(v.tw||0,(P.twBest||0))+RI(1,4);say('s',null,`🗼 ${v.n} พิชิตหอคอยไร้จุดจบชั้น ${v.tw}`)}}
 else if(k<.84){const g1=RI(0,GN.length-1),g2=(g1+RI(1,GN.length-1))%GN.length;say('s',null,`⚔ กิลด์ [${GN[g1][1]}] ปะทะ [${GN[g2][1]}] ที่ ${MAPS[fitMap(r.lv)].n}`)}
 else{r.lv>=150?chatter():(r.lv++,say('s',null,`⬆ ${r.n} เลเวลอัปเป็น Lv ${r.lv}`))}}
// ---------- progression ----------
const RATE={god:1.1,farm:.7,pk:.5,trade:.25,newbie:2.2,afk:0};
function grow(r,h){if(r.rv!=null){if(!r.boot){r.boot=1;const tg=cl(PL()+RVD[r.rv].off,1,150);if(r.lv<tg-4)r.lv=tg-RI(0,3)}const g=h*(r.lv<100?3:r.lv<130?1.2:.5)*R(.6,1.4);if(Math.random()<g%1||g>=1)r.lv=Math.min(150,r.lv+Math.max(1,Math.floor(g)));r.j=jobFor(r.lv,r);return}
 let g=(RATE[r.p]||.5)*h*(r.lv<60?1.6:r.lv<100?.8:r.lv<130?.35:.15)*R(.5,1.5);let n=Math.floor(g)+(Math.random()<g%1?1:0);if(!n)return 0;const o=r.lv;r.lv=Math.min(150,r.lv+n);const oj=r.j;r.j=jobFor(r.lv,r);if(r.p==='newbie'&&r.lv>=30){r.p=pk(['farm','farm','pk','trade']);r.t='normal';if(r.g<0&&Math.random()<.6)r.g=RI(0,GN.length-1)}if(r.lv>=100&&r.t==='normal'&&Math.random()<.2)r.t='vet';return{d:r.lv-o,jc:oj!==r.j}}
function catchUp(){const L=P.lsv,el=Math.min(72,(Date.now()-(L.t||Date.now()))/3.6e6);L.t=Date.now();if(el<.15)return;let up=[],jc=0,quit=0,join=0;
 for(const r of RR()){if(!r.on)continue;if(r.rv==null&&r.p!=='god'&&Math.random()<el*.004){r.on=0;quit++;continue}const x=grow(r,el);if(x&&x.d){up.push([r,x.d]);if(x.jc)jc++}if(Math.random()<.5)r.m=homeMap(r)}
 for(const r of RR())if(!r.on&&Math.random()<el*.01){r.on=1;r.lv=1;r.p='newbie';r.t='newbie';r.j='novice';r.m=1;join++}
 up.sort((a,b)=>b[1]-a[1]);const hh=el>=1?Math.round(el)+' ชม.':Math.round(el*60)+' นาที';
 say('s',null,`🕒 ระหว่างที่คุณไม่อยู่ ${hh}: ${up.length} คนเวลอัป · เปลี่ยนอาชีพ ${jc} คน · คนใหม่ ${join} · เลิกเล่น ${quit}`);
 up.slice(0,3).forEach(([r,d])=>say('s',null,`⬆ ${r.n} +${d} เวล → Lv ${r.lv}`));
 const rv=RR().filter(r=>r.rv!=null).sort((a,b)=>b.lv-a.lv)[0];if(rv&&rv.lv>PL())LS.q.push({at:gt+4,f:()=>say('r',rv,`ข้า Lv ${rv.lv} แล้วนะ ${P.name} ตามมาสิ`)});
 setTimeout(()=>{try{ban(`เซิร์ฟขยับไป ${hh}: ${up.length} คนเวลอัป`)}catch(e){}},1200)}
// ---------- map population ----------
function skinFor(r){const bodies=SKINS.filter(s=>s.k==='body'),hats=SKINS.filter(s=>s.k==='hat'),auras=SKINS.filter(s=>s.k==='aura'),s=r.sd;return{body:bodies[s%bodies.length].c,hat:hats[(s>>3)%hats.length],aura:auras[(s>>7)%auras.length].c,cape:'#16161e'}}
function bind(b,r){b.rid=RR().indexOf(r);b.n=r.n;b.lv=r.lv;b.j=JOBS[r.j]?r.j:b.j;if(b.mode!=='vend'){b.tier=r.t;if(r.t==='idle')b.mode='idle';else if(b.mode==='idle'&&!MAPS[P.map].town)b.mode='fight'}if((r.t==='god'||r.t==='vet')&&!b.skin)b.skin=skinFor(r)}
function populate(i){if(!P.lsv)return;const M=MAPS[i];const bs=RT.bots.filter(b=>!b.pm&&!b.ev&&b.rid==null);const had=new Set(RT.bots.filter(b=>b.rid!=null).map(b=>b.rid));let here=on().filter(r=>r.m===i&&!had.has(RR().indexOf(r))).sort(()=>Math.random()-.5);
 const lo=fields().find(f=>f.i===i);if(here.length<bs.length+3){const pool=on().filter(r=>r.m!==i&&(M.town?(r.p==='trade'||r.p==='afk'||Math.random()<.15):lo&&r.lv>=lo.a-3&&r.lv<=lo.b+12)).sort(()=>Math.random()-.5);for(const r of pool.slice(0,bs.length+3-here.length)){r.m=i;here.push(r)}}
 const used=new Set();bs.forEach((b,k)=>{let r=b.mode==='vend'?here.find(x=>!used.has(x)&&x.p==='trade'):null;r=r||here.find(x=>!used.has(x));if(!r)return;used.add(r);bind(b,r)});
 // extra people so maps feel populated (fields only, never instances)
 if(!M.town&&lo){const tpl=RT.bots.find(b=>b.rid!=null&&b.mode==='fight')||RT.bots.find(b=>b.mode==='fight');if(tpl)for(const r of here.filter(x=>!used.has(x)).slice(0,3)){const b={...tpl,tg:null,bub:null,skin:tpl.skin,x:R(100,M.sz-100),y:R(100,M.sz-100),cd:R(0,1),wt:R(0,3),emT:R(4,20),hc:0,down:0,_as:null};delete b.skin;bind(b,r);for(let t=0;t<40&&blocked(b.x,b.y);t++){b.x=R(100,M.sz-100);b.y=R(100,M.sz-100)}RT.bots.push(b);used.add(r)}}}
function spawnOne(r,x,y){const M=MAPS[P.map],tpl=RT.bots.find(b=>b.mode==='fight'&&!b.pm&&!b.ev)||RT.bots.find(b=>!b.pm&&!b.ev&&b.mode!=='vend');if(!tpl)return null;const b={...tpl,tg:null,bub:null,_as:null,_ks:null,_lt:null,_ex:null,lhp:0,dead2:0,x,y,cd:R(0,1),wt:R(0,3),emT:R(4,20),hc:0,down:0,rid:null};delete b.skin;b.mode=M.town?'walk':'fight';bind(b,r);RT.bots.push(b);return b}
LS.populate=populate;LS.spawnOne=spawnOne;LS.bind=bind;LS.fitMap=fitMap;LS.fields=fields;LS.interact=interact;LS.announce=announce;LS.chatter=chatter;LS.catchUp=catchUp;LS.yes=yes;LS.revTick=revTick;LS.rev_=()=>LS.rev;
// ---------- interactions (whisper cards) ----------
function card(o){RT.lsi=o;o.end=gt+(o.dur||25);const el=$('#lsi');el.innerHTML=`<div class="lsh"><b style="color:${o.c||'#ff9ae0'}">${o.h}</b><span>${o.sub||''}</span></div><div class="lst">${o.s}</div>`+(o.k==='info'?`<div class="lsb"><button data-a="lsn">ปิด</button></div>`:`<div class="lsb"><button data-a="lsy" class="y">${o.yes||'ตกลง'}</button><button data-a="lsn">${o.no||'ไม่'}</button></div>`);el.hidden=false;say('p',o.r,o.s)}
function closeCard(){RT.lsi=null;const el=$('#lsi');if(el)el.hidden=true}
function sellable(){return P.inv.map((e,i)=>[e,i]).filter(([e])=>{const d=IT[e.id];return d&&!e.lk&&(d.t==='card'||(d.t==='eq'&&(d.x||e.r>=4||(e.q||0)>=2)))})}
function interact(){if(!P.lsv||P.dead||RT.win||RT.lsi)return;const M=MAPS[P.map],here=on().filter(r=>r.m===P.map&&r.rv==null),any=on();const opts=[];
 const S=sellable();if(S.length)opts.push('buy','buy');
 if(!M.town&&(P.party||[]).length<PT_MAX&&here.some(r=>Math.abs(r.lv-PL())<=20&&r.p!=='afk'))opts.push('party');
 if(!M.town&&here.some(r=>r.p==='pk'||r.t==='god'||r.t==='vet'))opts.push('duel');
 if(P.lsv.gd<0)opts.push('guild');
 if(any.some(r=>r.p==='newbie')&&P.z>5000)opts.push('beg');
 if(Math.random()<.2||!opts.length)opts.push('rival');const k=pk(opts);
 if(k==='buy'){const [e,i]=pk(S),d=IT[e.id],r=pk(any.filter(x=>x.p==='trade'||x.p==='god'||x.t==='vet'))||pk(any),p=Math.round((d.p||500)*R(1.4,2.6)*(1+(e.r||0)*.45)*(d.x?2:1)/10)*10;
  card({k,r,h:r.n+' กระซิบ',sub:JOBS[r.j].n+' Lv'+r.lv,s:`ขอซื้อ <b>${itemName(e)}</b> ราคา <b style="color:#ffd36a">${fmt(p)} z</b> ได้ไหม`,yes:'ขาย',no:'ไม่ขาย',e,p})}
 else if(k==='party'){const r=pk(here.filter(r=>Math.abs(r.lv-PL())<=20&&r.p!=='afk'));card({k,r,h:r.n+' กระซิบ',sub:JOBS[r.j].n+' Lv'+r.lv,s:pk(['ขอตี้ด้วยครับ เก็บเวลแมพเดียวกัน','ตี้กันไหม ข้าเป็น '+JOBS[r.j].n,'ขาดคนตี้พอดี เข้าด้วยกันไหม']),yes:'รับเข้าตี้',no:'ไม่'})}
 else if(k==='duel'){const r=pk(here.filter(r=>r.p==='pk'||r.t==='god'||r.t==='vet'));card({k,r,h:r.n+' ท้าดวล',sub:JOBS[r.j].n+' Lv'+r.lv,c:'#ff7a6a',s:pk(['มาดวลกันตัวต่อตัว แพ้ห้ามร้อง','เห็นเดินกร่างอยู่ มาลองกันหน่อย','ดวลไหม คนแพ้เสียหน้า']),yes:'รับคำท้า',no:'หนี'})}
 else if(k==='guild'){const g=RI(0,GN.length-1),r=pk(any.filter(x=>x.g===g))||pk(any);r.g=g;card({k,r,g,h:r.n+' ชวนเข้ากิลด์',sub:'['+GN[g][1]+'] '+GN[g][0],c:'#7ae8a0',s:`กิลด์ <b>${GN[g][0]}</b> มี ${RR().filter(x=>x.on&&x.g===g).length} คน สนใจเข้าไหม`,yes:'เข้ากิลด์',no:'ไม่'})}
 else if(k==='beg'){const r=pk(any.filter(x=>x.p==='newbie')),a=Math.round(Math.min(P.z*.02,500+r.lv*300)/10)*10;card({k,r,a,h:r.n+' กระซิบ',sub:'มือใหม่ Lv'+r.lv,s:pk(['ขอ '+fmt(a)+' z ซื้อยาหน่อยได้ไหมครับ 🙏','พี่ครับ ขอยืม '+fmt(a)+' z เดี๋ยวคืน','ใจดีให้ '+fmt(a)+' z ได้ไหมครับ']),yes:'ให้',no:'ไม่ให้'})}
 else{const rv=any.filter(r=>r.rv!=null),r=pk(rv);if(!r)return;card({k:'info',r,h:r.n+' [คู่แข่ง]',sub:JOBS[r.j].n+' Lv'+r.lv,c:'#ff7a6a',s:fill(pk(RVD[r.rv].say),r),dur:9})}}
function yes(){const o=RT.lsi;if(!o)return;closeCard();const r=o.r;
 if(o.k==='buy'){const i=P.inv.indexOf(o.e);if(i<0){msg('ไอเทมนั้นไม่อยู่ในกระเป๋าแล้ว','#aaa');return}if(IT[o.e.id].t==='card'&&o.e.q>1)o.e.q--;else P.inv.splice(i,1);P.z+=o.p;r.rel+=5;RT.dirty=1;txt(P.x,P.y-62,'+'+fmt(o.p)+' z','#ffd36a');msg('ขายให้ '+r.n+' ได้ '+fmt(o.p)+' z','#ffd36a');say('p',r,'ขอบคุณครับ ดีลดี 👍')}
 else if(o.k==='party'){if((P.party||[]).length>=PT_MAX){msg('ปาร์ตี้เต็มแล้ว','#aaa');return}addParty(r);say('w',r,'ได้ตี้แล้ว ไปกัน!')}
 else if(o.k==='duel'){if(MAPS[P.map].town){msg('ดวลในเมืองไม่ได้','#aaa');return}const m=pkSpawn('duel',{n:r.n,lv:Math.min(140,r.lv),tier:r.t==='god'?'god':r.t==='vet'?'strong':'normal',job:r.j});if(m){m.rid=RR().indexOf(r);m.lsduel=1;ban('⚔ ดวลกับ '+r.n+'!')}}
 else if(o.k==='guild'){P.lsv.gd=o.g;ban('เข้ากิลด์ ['+GN[o.g][1]+'] '+GN[o.g][0]+' แล้ว');LS.q.push({at:gt+2,f:()=>say('g',r,'ยินดีต้อนรับ '+P.name+' 🎉')},{at:gt+5,f:()=>{const g=pk(on().filter(x=>x.g===o.g));g&&say('g',g,'ยินดีต้อนรับครับ มีอะไรถามได้')}})}
 else if(o.k==='beg'){if(P.z<o.a)return;P.z-=o.a;r.rel+=25;say('p',r,'ขอบคุณมากครับพี่!! 🙏');if(Math.random()<.4)LS.q.push({at:gt+R(90,240),f:()=>{addItem(pk(['wpot','bpot','ypot']),RI(5,15));card({k:'info',r,h:r.n+' กระซิบ',sub:'Lv'+r.lv,s:'ฟาร์มได้ยามาเยอะ แบ่งให้พี่ครับ ขอบคุณที่ช่วยวันนั้น',dur:9})}})}
 save()}
function no(){const o=RT.lsi;if(!o)return;closeCard();const r=o.r;if(o.k==='duel'){r.rel-=5;say('w',r,pk([P.name+' ปอดแหก 555','หนีอีกแล้ว','ไม่กล้าดวลกับข้า '+P.name]))}else if(o.k==='beg'){say('w',r,'ขี้เหนียวจัง')}else if(o.k==='buy'&&Math.random()<.4)say('p',r,pk(['ไม่ขายก็ได้ ไปหาที่อื่น','งั้นเพิ่มให้ไม่ได้แล้วนะ']))}
function addParty(r){const rl=role(r.j);let R0=ROSTER.find(x=>x.n===r.n);if(!R0){R0={n:r.n,role:rl,j:JOBS[r.j]&&JOBS[r.j].t>=1?r.j:'knight',bio:'ผู้เล่นในเซิร์ฟ ('+JOBS[r.j].n+' Lv'+r.lv+')',say:['ไปต่อ!','มาอีกฝูง','ยาหมดแล้ว แป๊บ','ตี้นี้ดีจัง'],lsv:1};ROSTER.push(R0)}
 P.party=P.party||[];const pm={n:r.n,role:rl,left:900,lsv:1};P.party.push(pm);const b=ptMk(pm);RT.bots.push(b);fx(b.x,b.y,40,'#9ad8ff',.6)}
// restore saved bot party members into ROSTER (ptMk needs them)
const fixParty=lsFixParty;
// ---------- revenge ----------
function revenge(r){LS.rev={r,at:gt+R(80,200)}}
function revTick(){const v=LS.rev;if(!v||gt<v.at)return;const M=MAPS[P.map];if(M.town||!/^\d+-\d+$|^\d+\+$/.test(M.lv||'')||P.dead){v.at=gt+30;return}LS.rev=null;const r=v.r;
 const mk=(x,t)=>{const m=pkSpawn('hunt',{n:x.n,lv:cl(Math.max(x.lv,PL()+RI(-2,4)),1,140),tier:t,job:x.j});if(m)m.rid=RR().indexOf(x);return m};
 mk(r,r.t==='god'?'god':'strong');const fr=on().filter(x=>x!==r&&x.g>=0&&x.g===r.g&&x.g!==P.lsv.gd&&x.p!=='newbie').slice(0,RI(1,2));fr.forEach(x=>mk(x,'normal'));
 ban('☠ '+r.n+(fr.length?' พาเพื่อนกิลด์ '+fr.length+' คน':'')+' มาแก้แค้น!');say('w',r,pk(['เจอตัวแล้ว '+P.name,'ครั้งนี้ไม่รอด '+P.name,'จำข้าได้ไหม '+P.name]))}
// ---------- hooks ----------
mw('pkSpawn',function(next,kind,o){o=o||{};let rid=null;try{if(P.lsv&&kind!=='guard'&&kind!=='duel'&&!o.n){const o2=on().filter(r=>r.g<0||r.g!==P.lsv.gd);const gr=o2.filter(r=>r.rel<=-30&&r.kb>0);const r=gr.length&&Math.random()<.5?pk(gr):pk(o2.filter(r=>r.p==='pk'||r.t==='god'||r.t==='vet'))||pk(o2);if(r){o.n=r.n;if(!o.job&&JOBS[r.j]&&JOBS[r.j].t>=1)o.job=r.j;rid=RR().indexOf(r)}}}catch(e){}
 const m=next(kind,o);if(m&&rid!=null&&m.rid==null){m.rid=rid;if(Math.random()<.35)LS.q.push({at:gt+1,f:()=>say('w',RR()[rid],pk(['เจอเหยื่อแล้ว','ใครอยู่ '+MAPS[P.map].n+' หนีไป','ล่าละ']))})}return m});
mw('kill',function(next,m){const res=next(m);try{if(!P.lsv)return res;const d=m.d;
 if(m.rid!=null){const r=RR()[m.rid];if(r){if(m.lsduel){r.rel+=15;say('w',r,pk(['ยอมรับว่าเก่ง '+P.name,'แพ้ก็แพ้ ไว้แก้มือ','GG']))}else{r.kb++;r.rel-=35;say('w',r,pk(['เดี๋ยวเจอกัน '+P.name,P.name+' จำไว้','ไปเรียกเพื่อนก่อน','โกงป่ะเนี่ย']));if(Math.random()<.65)revenge(r)}}}
 else if(d.boss&&!m.pkk){say('s',null,`📢 ${P.name} ล้ม MVP ${d.n} สำเร็จ!`);P.lsv.st.mvp=(P.lsv.st.mvp||0)+1;const o=on();for(let k=0;k<RI(1,3);k++)LS.q.push({at:gt+R(1.5,7),f:()=>say('w',pk(o),pk(['@'+P.name+' โหดจัด','ใครคือ '+P.name+' วะ','แย่งไม่ทันอีกแล้ว','@'+P.name+' ดรอปอะไร ขายไหม','GZ '+P.name,'ปีหน้าข้าล้มบ้าง']))});
  const rv=o.filter(r=>r.rv!=null);if(rv.length&&Math.random()<.5){const r=pk(rv);LS.q.push({at:gt+R(4,9),f:()=>say('r',r,pk(['ตัวนั้นข้าเล็งไว้ '+P.name,'ฟลุ๊ค','ครั้งหน้าข้าเอาคืน']))})}}}catch(e){console.error(e)}return res});
mw('die',function(next,...a){try{if(P.lsv){const id=String(RT.lastHit||'').replace('*',''),m=RT.mobs.find(x=>x.d&&x.d.id===id);if(m&&m.rid!=null){const r=RR()[m.rid];if(r){r.kp++;r.rel-=5;LS.q.push({at:gt+1.5,f:()=>say('w',r,pk(['ez '+P.name,'กากจัด','ไปเกิดใหม่นะ '+P.name,'ฆ่า '+P.name+' ได้อีกแล้ว ('+r.kp+')']))})}}}}catch(e){}return next(...a)});
mw('enterMap',function(next,i,...a){try{if(P&&P.party)fixParty()}catch(e){}const res=next(i,...a);try{if(P&&P.name&&P.lsv&&P.map===i)populate(i)}catch(e){console.error(e)}return res});
mw('updBots',function(next,dt,M){const res=next(dt,M);try{tick(dt)}catch(e){console.error(e)}return res});
LS.q=[];let tC=6,tA=50,tI=90,tS=60,tR=0,booted=0;
function tick(dt){if(!P||!P.name)return;if(!P.lsv)init();if(!booted){booted=1;fixParty();for(const r of RR())if(r.rv!=null)grow(r,0);catchUp();populate(P.map);feed()}
 for(const b of RT.bots)if(b.rid!=null){const r=RR()[b.rid];if(r)b.lv=r.lv}
 if(LS.q.length){const now=LS.q.filter(x=>gt>=x.at);LS.q=LS.q.filter(x=>gt<x.at);now.forEach(x=>{try{x.f()}catch(e){}})}
 if((tC-=dt)<=0){tC=R(5,14);chatter()}
 if((tA-=dt)<=0){tA=R(60,150);announce()}
 if((tI-=dt)<=0){tI=R(110,220);interact()}
 if((tS-=dt)<=0){tS=60;P.lsv.t=Date.now();for(const r of on())grow(r,1/60)}
 if(RT.lsi&&gt>RT.lsi.end)closeCard();revTick()}
// ---------- UI ----------
const css=document.createElement('style');css.textContent=`
#lsc{position:fixed;left:8px;bottom:calc(env(safe-area-inset-bottom) + 186px);width:min(300px,70vw);font-size:11px;line-height:1.35;color:#ddd;text-shadow:0 1px 2px #000,0 0 4px #000;z-index:2;background:linear-gradient(90deg,rgba(0,0,0,.38),transparent);padding:3px 6px;border-left:2px solid #3a5a7a;border-radius:0 4px 4px 0}
#lsc div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#lsc i{font-style:normal;opacity:.8}#lsc:empty{display:none}
#lsi{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 64px);width:min(320px,86vw);background:rgba(18,16,24,.94);border:1px solid #6a4a7a;border-radius:8px;padding:8px 10px;z-index:4;box-shadow:0 6px 24px rgba(0,0,0,.7);font-size:13px;color:#eee}
#lsi .lsh{display:flex;justify-content:space-between;gap:6px;font-size:12px}#lsi .lsh span{color:#aaa}#lsi .lst{margin:6px 0 8px}
#lsi .lsb{display:flex;gap:8px;justify-content:flex-end}#lsi button{font:inherit;font-size:12px;padding:5px 12px;border-radius:5px;border:1px solid #555;background:#2a2630;color:#ddd}#lsi button.y{background:#5a3a6a;border-color:#a07ac0;color:#fff}
.lsl{font-size:12px;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.05)}.lsl b{font-weight:600}.lsl small{color:#888}
.lsr{display:grid;grid-template-columns:28px 1fr 54px 44px;gap:4px;font-size:12px;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.05)}.lsr.me{color:#ffd36a}
@media (max-height:520px){#lsc{display:none}}`;document.head.appendChild(css);
const fe=document.createElement('div');fe.id='lsc';fe.dataset.a='win';fe.dataset.v='lschat';document.body.appendChild(fe);
const ce=document.createElement('div');ce.id='lsi';ce.hidden=true;document.body.appendChild(ce);
const esc=s=>String(s).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
function line(L,full){const c=CH[L.ch]||CH.w;return`<span style="color:${c[1]}">[${c[0]}]</span> `+(L.n?`<b style="color:${L.ch==='r'?'#ff9a8a':'#bcd8ff'}">${L.tag&&full?'['+L.tag+'] ':''}${esc(L.n)}</b>: `:'')+`<i>${L.s.includes('<b')?L.s.replace(/<[^>]+>/g,''):esc(L.s)}</i>`}
function feed(){if(!P||!P.lsv)return;fe.style.display=P.lsv.hide?'none':'';fe.innerHTML=RT.lsc.slice(-3).map(L=>'<div>'+line(L)+'</div>').join('')}
LS.feed=feed;
function rank(){const L=on().map(r=>({n:r.n,lv:r.lv,j:JOBS[r.j].n,tw:r.tw||0,tag:r.g>=0?GN[r.g][1]:'',rv:r.rv!=null})).concat([{n:P.name,lv:PL(),j:JOBS[P.job].n,tw:P.twBest||0,tag:P.lsv.gd>=0?GN[P.lsv.gd][1]:'',me:1}]);
 L.sort((a,b)=>b.lv-a.lv||b.tw-a.tw);const mi=L.findIndex(x=>x.me);let h=`<div style="font-size:12px;color:#aaa;margin-bottom:4px">ออนไลน์ ${on().length} คน · อันดับคุณ <b style="color:#ffd36a">#${mi+1}</b></div><div class="lsr" style="color:#888"><span>#</span><span>ชื่อ</span><span>Lv</span><span>หอคอย</span></div>`;
 L.slice(0,25).forEach((x,k)=>h+=`<div class="lsr${x.me?' me':''}"><span>${k+1}</span><span>${x.tag?'<small style="color:#7ae8a0">['+x.tag+']</small> ':''}${esc(x.n)}${x.rv?' <small style="color:#ff7a6a">คู่แข่ง</small>':''}<br><small>${x.j}</small></span><span>${x.lv}</span><span>${x.tw||'-'}</span></div>`);
 if(mi>=25)h+=`<div class="lsr me"><span>${mi+1}</span><span>${esc(P.name)}</span><span>${PL()}</span><span>${P.twBest||'-'}</span></div>`;return h}
function people(){const L=on().filter(r=>r.m===P.map);let h=`<div style="font-size:12px;color:#aaa;margin-bottom:4px">${MAPS[P.map].n}: ${L.length} คน</div>`;
 L.sort((a,b)=>b.lv-a.lv).slice(0,40).forEach(r=>{const rel=r.rel<=-30?'<small style="color:#ff6a5a">แค้นคุณ</small>':r.rel>=20?'<small style="color:#7ae8a0">ชอบคุณ</small>':'';h+=`<div class="lsl">${r.g>=0?'<small style="color:#7ae8a0">['+GN[r.g][1]+']</small> ':''}<b>${esc(r.n)}</b> <small>${JOBS[r.j].n} Lv${r.lv}${r.kp?' · ฆ่าคุณ '+r.kp:''}${r.kb?' · โดนคุณฆ่า '+r.kb:''}</small> ${rel}</div>`});return h}
function guild(){const g=P.lsv.gd;if(g<0)return'<div style="color:#aaa;font-size:13px;padding:6px 0">ยังไม่มีกิลด์ · รอคนกระซิบชวน หรือ ดูกิลด์ด้านล่าง</div>'+GN.map((G,k)=>`<div class="lsl"><b>[${G[1]}] ${G[0]}</b> <small>${RR().filter(r=>r.on&&r.g===k).length} คน</small></div>`).join('');
 const M=RR().filter(r=>r.on&&r.g===g).sort((a,b)=>b.lv-a.lv);return`<div class="lsl"><b style="color:#7ae8a0">[${GN[g][1]}] ${GN[g][0]}</b> <small>${M.length+1} คน</small> <button data-a="lsleave" style="float:right;font-size:11px">ออกกิลด์</button></div>`+M.slice(0,30).map(r=>`<div class="lsl">${esc(r.n)} <small>${JOBS[r.j].n} Lv${r.lv} · อยู่ ${MAPS[r.m].n}</small></div>`).join('')}
WIN.lschat=()=>{const t=RT.lstab||'w',T=[['w','แชท'],['g','กิลด์'],['p','กระซิบ'],['s','ประกาศ'],['here','คนในแมพ'],['rank','อันดับ']];
 let h=`<div class="tabs">${T.map(([k,n])=>`<button data-a="lstab" data-v="${k}" class="${k===t?'on':''}">${n}</button>`).join('')}</div>`;
 if(t==='rank')h+=rank();else if(t==='here')h+=people();else{if(t==='g')h+=guild();const L=RT.lsc.filter(L=>t==='w'?true:t==='p'?L.ch==='p'||L.ch==='r':L.ch===t).slice(-60).reverse();h+=L.length?L.map(L=>`<div class="lsl">${line(L,1)} <small>${new Date(L.t).toTimeString().slice(0,5)}</small></div>`).join(''):'<div style="color:#888;font-size:12px;padding:8px 0">ยังไม่มีข้อความ</div>'}
 h+=`<div style="margin-top:8px;text-align:right"><button data-a="lshide" style="font-size:11px">${P.lsv.hide?'แสดง':'ซ่อน'}แชทบนจอ</button></div>`;return['เซิร์ฟเวอร์ · '+on().length+' ออนไลน์',h]};
{const _m=WIN.menu;WIN.menu=()=>{const r=_m();return[r[0],r[1].replace('</div>',`<button class="tile" data-a="win" data-v="lschat"><img src="${GI('swirl','#9ad8ff')}" alt="">เซิร์ฟ/แชท</button></div>`)]}}
mw('act',function(next,a,v){if(a==='lsy'){yes();return}if(a==='lsn'){no();return}if(a==='lstab'){RT.lstab=v;refresh();return}if(a==='lshide'){P.lsv.hide=P.lsv.hide?0:1;feed();save();refresh();return}if(a==='lsleave'){P.lsv.gd=-1;save();refresh();return}return next(a,v)});
mw('drawFun',function(next,...a){const res=next(...a);try{const Z=RT.z||1;cx.save();for(const b of RT.bots){if(!b.bub||!(b.bubE>gt))continue;const x=(b.x-RT.cx)*Z,y=(b.y-RT.cy)*Z-62*Z;if(x<-100||x>W+100||y<60||y>H-150)continue;cx.font='600 11px Kanit,sans-serif';const w=Math.min(220,cx.measureText(b.bub).width+12);cx.globalAlpha=Math.min(1,(b.bubE-gt)*1.5);rr(x-w/2,y-16,w,19,6,'rgba(255,255,255,.93)','#333');cx.beginPath();cx.moveTo(x-4,y+3);cx.lineTo(x+4,y+3);cx.lineTo(x,y+8);cx.fillStyle='rgba(255,255,255,.93)';cx.fill();cx.textAlign='center';cx.fillStyle='#222';cx.fillText(b.bub,x,y-2,w-8)}cx.restore()}catch(e){}return res});
})();
