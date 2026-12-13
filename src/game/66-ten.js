// ===== 10 ระบบใหม่: ห้วงฝัน · Runeword · อาวุธผูกวิญญาณ · ระบบนิเวศ · ราชามอน · ข่าวลือ+ค่าหัว · สองฝ่าย · ภัยพิบัติ · ไพ่ทาโรต์ · แผนที่สมบัติ =====
const TODAY=()=>new Date().toDateString();
function fieldOK(){const M=MAPS[P.map];return M&&!M.town&&!M.secret&&P.map!==TWI&&M.mobs&&M.mobs.length&&!RT.dg}
function news(s){(P.news=P.news||[]).unshift({s,t:Date.now()});if(P.news.length>20)P.news.length=20}
function mobCvt(m,hpMul,atkFrac){m.hp=m.mhp=Math.round(hpMul);if(atkFrac){const per=S.maxhp*atkFrac;m.atk=Math.round((per/Math.max(.1,1-(S.red||0)/100)+(S.sdef||0))*(80+(S.def||0))/80);m.hit=Math.max(m.hit||0,S.flee+15)}}
// ================= 9) ไพ่ทาโรต์รายวัน =================
const TAROT={fool:['คนโง่','ดรอป +25% แต่ HP -10%',{drop:25,hpPct:-10}],magic:['นักมายากล','MATK +15% SP +20%',{matkPct:15,spPct:20}],strength:['พลัง','ATK +15%',{atkPct:15}],chariot:['รถศึก','เดินเร็ว +25% ตีเร็ว +8%',{spd:25,aspd:8}],
 hermit:['ฤๅษี','ลดดาเมจ +12% แต่ EXP -10%',{red:12,expb:-10}],wheel:['กงล้อแห่งโชค','LUK +15 ดรอป +15%',{luk:15,drop:15}],justice:['ความยุติธรรม','ดาเมจบอส +15%',{boss:15}],death:['ความตาย','ATK +12% แต่ HP -15% ศัตรูคู่แค้นมาบ่อยขึ้น',{atkPct:12,hpPct:-15}],
 tower:['หอคอย','ตราหอคอย x2 ทั้งวัน',{}],star:['ดวงดาว','อาวุธตำนานดรอป x3 EXP +10%',{expb:10}],moon:['ดวงจันทร์','คริ +12 FLEE +15',{crit:12,flee:15}],sun:['ดวงอาทิตย์','EXP +25%',{expb:25}]};
function tarotK(){try{const t=P.tarot;return t&&t.d===TODAY()?t.k:null}catch(e){return null}}
function tarotDraw(){if(tarotK())return;const ks=Object.keys(TAROT),k=ks[RI(0,ks.length-1)];P.tarot={d:TODAY(),k,q:0,done:0};fx(P.x,P.y,100,'#c8a0ff',1);ban('🔮 ไพ่วันนี้: '+TAROT[k][0]);news(P.name+' จั่วได้ไพ่ '+TAROT[k][0]);calc();save()}
// ================= 7) สองฝ่าย =================
const FAC={royal:{n:'กองทัพหลวง',c:'#8ac8ff',b:r=>({hpPct:3*r,red:r,def:5*r}),t:'แม่ทัพหลวง'},shadow:{n:'สมาคมเงา',c:'#c08aff',b:r=>({atkPct:2*r,crit:1.5*r,drop:3*r}),t:'เจ้าแห่งเงา'}};
const FRANK=[[0,'สมาชิกใหม่'],[500,'ทหารฝีมือ'],[2000,'ผู้กอง'],[6000,'ขุนพล'],[15000,'ตำนานแห่งฝ่าย']];
function facRank(){const f=P.fac;if(!f)return 0;let r=0;FRANK.forEach(([n],i)=>{if(f.rep>=n)r=i});return r}
function facRep(n){if(!P.fac)return;const r0=facRank();P.fac.rep+=n;const r1=facRank();if(r1>r0){ban(FAC[P.fac.s].n+': เลื่อนเป็น '+FRANK[r1][1]+'!');news(P.name+' ได้เป็น'+FRANK[r1][1]+'แห่ง'+FAC[P.fac.s].n);calc()}}
// ================= 3) อาวุธผูกวิญญาณ =================
const SWT=[100,500,1500,4000,10000],SWN=['ราหู','อสุนี','เขี้ยวเงิน','กาฬ','พญาเงา','ผีเสื้อสมุทร','นิลกาฬ','เพลิงพราย'];
const SWQ=['อีกตัว! ข้ายังหิว','ฟันให้ลึกกว่านี้สิ','ข้าจำเสียงร้องของมันได้ทุกตัว','เจ้าถือข้าได้ดีขึ้นแล้วนะ','เลือดพวกนี้จืดชืด หาตัวที่แรงกว่านี้','อย่าเพิ่งหยุด ข้ากำลังสนุก','ครั้งหน้าลองตัวที่ใหญ่กว่านี้ดู'],SWL=['อย่าเพิ่งตายนะ ข้ายังไม่อิ่ม','ถอยก่อน! ข้าไม่อยากหาเจ้าของใหม่','เลือดเจ้าไหลมากเกินไปแล้ว'];
function swTier(e){const k=(e&&e.sk)||0;let t=0;SWT.forEach((n,i)=>{if(k>=n)t=i+1});return t}
function swOn(e){if(!e)return;e.sk=(e.sk||0)+1;if(e.sk===SWT[0]&&!e.snm){e.snm=SWN[RI(0,SWN.length-1)];ban('🗡 อาวุธของเจ้าตื่นขึ้น... มันชื่อ "'+e.snm+'"');news('อาวุธของ'+P.name+' มีวิญญาณสิงชื่อ '+e.snm);calc()}
 if(SWT.includes(e.sk)&&e.sk>SWT[0]){ban('🗡 '+e.snm+' แข็งแกร่งขึ้น! ขั้น '+swTier(e));calc()}
 if(e.snm&&gt>(RT.swQ||0)&&Math.random()<.02){RT.swQ=gt+70;const L=P.hp<S.maxhp*.3?SWL:SWQ,q=L[RI(0,L.length-1)];txt(P.x,P.y-80,'"'+q+'"','#ffb0b0');msg('🗡 '+e.snm+': '+q,'#ffb0b0')}}
// ================= 2) Runeword =================
const RW=[['พายุเพลิง',['fire','wind'],{atkPct:12,matkPct:12},'burn'],['ธารน้ำแข็ง',['water','wind'],{matkPct:15,spr:5},'freeze'],['ภูผาไม่ไหวติง',['earth','earth'],{hpPct:15,def:30},null],
 ['แสงสุริยัน',['holy','fire'],{boss:15,atkPct:8},'holy'],['รัตติกาล',['shadow','ghost'],{crit:10,atkPct:10},'clone'],['พิษพันปี',['undead','earth'],{pois:20,atkPct:8},null],
 ['เทวาพิทักษ์',['holy','water','earth'],{red:10,hpPct:20,hpr:10},null],['จุดจบ',['undead','shadow','fire'],{atkPct:20,matkPct:20,boss:10},'meteor'],
 ['สายฟ้าฟาด',['wind','wind','holy'],{aspd:12,crit:6},'chain'],['วิญญาณนิรันดร์',['ghost','holy','ghost'],{matkPct:22,spPct:20},'chain']];
const RWP={burn:'ไหม้',freeze:'แช่แข็ง',holy:'แสงพิพากษาต่อบอส',clone:'เงาตีซ้ำ',meteor:'อุกกาบาต',chain:'ฟ้าผ่าโดด'};
function cardEl(cid){const m=MB[String(cid).replace(/^c_/,'')];return m?(m.el||'neu'):null}
function rwOn(){const out=[];for(const s in P.eq){const e=P.eq[s];if(!e||!e.c||e.c.length<2)continue;const els=e.c.map(cardEl);for(const w of RW)if(w[1].length===els.length&&w[1].every((x,i)=>x===els[i]))out.push(w)}return out}
// ================= csB: ทาโรต์ + ฝ่าย + วิญญาณอาวุธ + Runeword + ห้วงฝัน + ภัยพิบัติ =================
{const _cs=csB;csB=function(){const o=Object.assign({},_cs()||{}),A=(b)=>{for(const k in b)o[k]=(o[k]||0)+b[k]};try{
 const t=tarotK();if(t)A(TAROT[t][2]);if(P.fac)A(FAC[P.fac.s].b(facRank()));const tw=swTier(P.eq.w);if(tw)A({atkPct:3*tw,matkPct:3*tw,crit:tw>=5?5:0});
 for(const w of rwOn())A(w[2]);if(RT.dr)for(const k in RT.dr.b){const B=DRB[k];if(B&&B.b)for(const s in B.b)o[s]=(o[s]||0)+B.b[s]*RT.dr.b[k]}
 if(RT.dis&&RT.dis.k==='flood'&&RT.dis.map===P.map)A({spd:-25})}catch(e){}return o}}
TITLES.push({id:'t_fac',n:'แม่ทัพหลวง',d:'ยศสูงสุดของกองทัพหลวง',c:()=>P.fac&&P.fac.s==='royal'&&facRank()>=4,b:{hpPct:5,red:3}},{id:'t_fac2',n:'เจ้าแห่งเงา',d:'ยศสูงสุดของสมาคมเงา',c:()=>P.fac&&P.fac.s==='shadow'&&facRank()>=4,b:{atkPct:5,crit:3}},
 {id:'t_king',n:'ผู้ปลงพระชนม์',d:'ล้มราชามอน 10 ตัว',c:()=>(P.kingK||0)>=10,b:{atkPct:4,matkPct:4,boss:4}},{id:'t_dream',n:'นักฝันไม่รู้ตื่น',d:'ห้วงฝันถึงห้อง 30',c:()=>(P.drBest||0)>=30,b:{atkPct:5,matkPct:5,hpPct:5}},
 {id:'t_soul',n:'ผู้ผูกวิญญาณ',d:'อาวุธวิญญาณขั้น 5',c:()=>swTier(P.eq.w)>=5,b:{crit:4,aspd:4}},{id:'t_treasure',n:'นักล่าสมบัติ',d:'ขุดสมบัติ 10 ครั้ง',c:()=>(P.tmK||0)>=10,b:{drop:8,luk:5}});
// ================= 1) ห้วงฝัน (Rogue-lite) =================
const DRB={atk:{n:'กำลังในฝัน',d:'ATK/MATK +20%',b:{atkPct:20,matkPct:20}},aspd:{n:'เร็วดั่งฝัน',d:'ตีเร็ว +15%',b:{aspd:15}},hp:{n:'ร่างฝันหนา',d:'HP +30%',b:{hpPct:30}},crit:{n:'จุดอ่อนในฝัน',d:'คริ +12',b:{crit:12}},ls:{n:'ดื่มฝัน',d:'ดูดเลือด +4%',b:{ls:4}},red:{n:'เกราะเงา',d:'ลดดาเมจ +8%',b:{red:8}},
 split:{n:'แยกร่าง',d:'ตีแล้ว 25% กระเด็นไปโดนอีกตัว 50%'},boom:{n:'ระเบิดศพ',d:'ฆ่าแล้วระเบิดใส่ตัวรอบๆ'},vamp:{n:'กินวิญญาณ',d:'ฆ่าแล้วฟื้น HP 4%'},frenzy:{n:'บ้าเลือด',d:'ฆ่าแล้ว ATK +2% ในห้องนี้ (สูงสุด 40%)'},chill:{n:'หนาวฝัน',d:'12% แช่แข็งเป้า'},burn:{n:'ไฟฝัน',d:'25% ทำให้ไหม้'},
 exec:{n:'ประหาร',d:'มอนทั่วไป HP ต่ำกว่า 20% ตายทันที'},double:{n:'ตีคู่',d:'20% ดาเมจ x2'},shield:{n:'โล่ฝัน',d:'เริ่มห้องได้โล่ 25% HP'},greed:{n:'ละโมบ',d:'รางวัล +50% แต่มอน HP +20%'}};
function drPool(){const L=PL();return Object.keys(MB).filter(id=>{const d=MB[id];return!d.boss&&!d.mini&&!d.wb&&!d.n2&&!/^(mini_|o_)/.test(id)&&d.lv>=L-15&&d.lv<=L+5&&mapOf(id)>=0});}
function drStart(){if(RT.dr||RT.tw)return;enterMap(TWI,500,520);RT.dr={room:0,b:{},st:'fight',fz:0,end:0};hideWin(true);ban('🌙 ห้วงฝัน: เริ่มจากศูนย์');setTimeout(drRoom,600)}
function drRoom(){const D=RT.dr;if(!D)return;D.room++;D.fz=0;D.st='fight';let pool=drPool();if(!pool.length)pool=Object.keys(MB).filter(id=>!MB[id].boss&&!MB[id].mini).slice(0,10);const g=D.b.greed?1+.2*D.b.greed:1,sc=1+D.room*.12;
 if(D.room%5===0){const bs=Object.keys(MB).filter(id=>MB[id].boss&&!MB[id].wb&&!MB[id].n2).sort((a,b)=>Math.abs(MB[a].lv-PL())-Math.abs(MB[b].lv-PL())).slice(0,4),m=spawnAround(bs[RI(0,bs.length-1)],200,300);m.dr=1;m.agg=1;m.hx=null;mobCvt(m,Math.max(m.mhp*.3,pkDps()*30*(1+D.room*.05))*g,.06+D.room*.003);ban('ห้อง '+D.room+': ฝันร้าย '+m.d.n+'!')}
 const n=Math.min(16,5+D.room);for(let i=0;i<n;i++){const m=spawnAround(pool[RI(0,pool.length-1)],180,380);m.dr=1;m.agg=1;m.hx=null;m.hp=m.mhp=Math.round(m.mhp*sc*g);m.atk=Math.round(m.atk*(1+D.room*.06))}
 if(D.b.shield)RT.shield=Math.round(S.maxhp*.25*D.b.shield);if(D.room%5)ban('🌙 ห้องที่ '+D.room)}
function drEnd(why){const D=RT.dr;if(!D)return;RT.dr=null;const r=D.room-(D.st==='fight'?1:0),g=D.b.greed?1+.5*D.b.greed:1,mk=Math.round((r*r/2+r*3)*g);P.drBest=Math.max(P.drBest||0,r);
 for(const m of RT.mobs)if(m.dr){m.dead=true;m.rt=1e9}RT.mobs=RT.mobs.filter(m=>!m.dr);calc();if(mk>0)addItem('twmark',mk);if(r>=20&&Math.random()<.005*r)lgDrop(P.x,P.y,'ห้วงฝัน');
 msg('🌙 ตื่นจากฝัน ('+why+') ผ่าน '+r+' ห้อง · ตราหอคอย +'+mk+' · สถิติ '+P.drBest,'#c8a0ff');if(r>=15)news(P.name+' ฝ่าห้วงฝันได้ '+r+' ห้อง');save()}
function drOffer(){const ks=Object.keys(DRB),o=[];while(o.length<3){const k=ks[RI(0,ks.length-1)];if(!o.includes(k))o.push(k)}RT.dr.off=o;RT.dr.st='pick';openWin('dream')}
WIN.dream=()=>{const D=RT.dr;if(!D||!D.off)return['ห้วงฝัน','<p class="sub">ไม่ได้อยู่ในห้วงฝัน</p>'];return['🌙 เลือกพร · ผ่านห้อง '+D.room,'<p class="sub">พรซ้อนกันได้ ห้องถัดไปมอนโหดขึ้น · ทุก 5 ห้องเจอฝันร้าย (บอส)</p>'+D.off.map(k=>row(`<b>${DRB[k].n}</b>${D.b[k]?' <span class="lv">มีแล้ว x'+D.b[k]+'</span>':''}`,DRB[k].d,`<button data-a="drp" data-v="${k}">เลือก</button>`)).join('')+`<p class="sub">พรที่มี: ${Object.keys(D.b).map(k=>DRB[k].n+' x'+D.b[k]).join(' · ')||'-'}</p><p><button data-a="drq">ตื่น (จบรอบ รับรางวัล)</button></p>`]};
function drTick(){const D=RT.dr;if(!D)return;if(P.map!==TWI){drEnd('ออกจากฝัน');return}if(D.st==='pick'&&!RT.win)openWin('dream');if(D.st==='fight'&&RT.mobs.filter(m=>m.dr&&!m.dead).length===0&&gt>(D.cl||0)){D.cl=gt+.8;D.st='wait';setTimeout(()=>{if(RT.dr===D)drOffer()},700)}}
// ================= 4) ระบบนิเวศ · 5) ราชามอน =================
function ecoKill(m){if(!fieldOK()||m.sum||m.d.boss||m.d.mini)return;const k=P.map+':'+m.d.id,E=RT.eco||(RT.eco={}),X=RT.ext||(RT.ext={});E[k]=(E[k]||0)+1;
 if(!X[k]&&E[k]>=120){X[k]=gt+480;E[k]=0;ban('🧬 '+m.d.n+' ในแมพนี้ใกล้สูญพันธุ์!');msg('ตัวกลายพันธุ์ของ '+m.d.n+' จะเริ่มโผล่ (8 นาที)','#a0ffa0');news(m.d.n+' ที่'+MAPS[P.map].n+' เกือบสูญพันธุ์เพราะ'+P.name)}
 if(X[k]>gt&&Math.random()<.3&&RT.mobs.filter(o=>o.mut&&!o.dead).length<2){const u=spawnAround(m.d.id,150,300);u.mut=1;u.agg=1;u.d=Object.assign({},u.d,{n:'🧬 '+m.d.n+'กลายพันธุ์',sz:(u.d.sz||1)*1.35});u.hp=u.mhp=Math.round(u.mhp*4);u.atk=Math.round(u.atk*1.6);fx(u.x,u.y,80,'#7aff7a',.8)}}
setInterval(()=>{try{const E=RT.eco;if(E)for(const k in E)E[k]=Math.floor(E[k]*.85)}catch(e){}},60000);
function kingTick(){if(!P||!P.name||P.dead||!RT.mobs||!fieldOK())return;const K=RT.mobs.find(o=>o.king&&!o.dead);
 if(K){if(gt>(K.eat||0)){K.eat=gt+20;const v=RT.mobs.find(o=>o!==K&&!o.dead&&!o.d.boss&&o.d.id===K.d.id&&Math.hypot(o.x-K.x,o.y-K.y)<260);if(v){v.dead=true;v.rt=R(6,11);v.dieT=gt;K.mhp=Math.round(K.mhp*1.1);K.hp=Math.min(K.mhp,K.hp+K.mhp*.15);fx(K.x,K.y,70,'#ffd36a',.6);if(Math.hypot(K.x-P.x,K.y-P.y)<600)msg('👑 '+K.d.n+' กินพวกเดียวกันจนใหญ่ขึ้น!','#ffd36a')}}return}
 if(!RT.kingNext){RT.kingNext=gt+R(240,400);return}if(gt<RT.kingNext)return;RT.kingNext=gt+R(360,540);
 const L=RT.mobs.filter(o=>!o.dead&&!o.sum&&!o.d.boss&&!o.d.mini&&!o.nem&&!o.mut&&Math.hypot(o.x-P.x,o.y-P.y)<700);if(!L.length)return;const m=L[RI(0,L.length-1)];
 m.king=1;m.agg=0;m.d=Object.assign({},m.d,{n:'👑 ราชา'+m.d.n,sz:(m.d.sz||1)*1.9,mini:1});mobCvt(m,Math.max(m.mhp*10,pkDps()*25),.06);fx(m.x,m.y,120,'#ffd36a',1.2);RT.shk=8;ban('👑 '+m.d.n+' ประกาศตัวเป็นราชา!');news(m.d.n+' โผล่ที่'+MAPS[P.map].n)}
// ================= 8) ภัยพิบัติ =================
function disTick(){if(!P||!P.name||!RT.mobs)return;const D=RT.dis;
 if(D){if(gt>D.end||D.map!==P.map){if(D.map===P.map)msg('ภัยพิบัติสงบลงแล้ว','#bfe');RT.dis=null;calc();return}
  if(D.k==='lava'&&gt>(D.tk||0)){D.tk=gt+1;for(const z of D.z){if(Math.hypot(P.x-z.x,(P.y-z.y)*2)<z.r&&!P.dead){const d=Math.round(S.maxhp*.05);P.hp-=d;txt(P.x,P.y-44,d,'#ff8a3a');if(P.hp<=0){P.hp=0;die();return}}for(const m of RT.mobs)if(!m.dead&&Math.hypot(m.x-z.x,(m.y-z.y)*2)<z.r)hurt(m,Math.max(1,Math.round(m.mhp*(m.d.boss?.01:.08))),'#ff8a3a',0,1)}}
  if(D.k==='quake')for(const z of D.z)if(!z.got&&Math.hypot(P.x-z.x,P.y-z.y)<46){z.got=1;chest(z.x,z.y,PL(),1);if(Math.random()<.35){for(let i=0;i<3;i++){const m=spawnAround(RT.mobs.find(o=>!o.dead&&!o.sum)?.d.id||'blob',90,160);m.agg=1}msg('มีบางอย่างคลานออกมาจากรอยแยก!','#f99')}}
  if(D.k==='flood'&&gt>(D.tk||0)){D.tk=gt+4;dropLoot('zeny',P.x+R(-120,120),P.y+R(-120,120),Math.round(PL()*R(30,60)))}return}
 if(!fieldOK())return;if(!RT.disNext){RT.disNext=gt+R(300,480);return}if(gt<RT.disNext)return;RT.disNext=gt+R(540,840);const k=['lava','quake','flood'][RI(0,2)],M=MAPS[P.map],z=[];
 if(k!=='flood')for(let i=0;i<(k==='lava'?6:3);i++)z.push({x:cl(P.x+R(-380,380),60,M.sz-60),y:cl(P.y+R(-300,300),60,M.sz-60),r:k==='lava'?R(60,95):34});
 RT.dis={k,z,map:P.map,end:gt+(k==='flood'?50:45)};RT.shk=12;calc();ban({lava:'🌋 ลาวาปะทุ! อย่ายืนในวงส้ม (ล่อมอนเข้าไปได้)',quake:'🌍 แผ่นดินแยก! รอยแยกมีหีบสมบัติซ่อนอยู่',flood:'🌊 น้ำท่วม! เดินช้าลง แต่น้ำพัดเงินมาให้'}[k]);news({lava:'ลาวาปะทุที่',quake:'แผ่นดินแยกที่',flood:'น้ำท่วมที่'}[k]+M.n)}
function drawZones(){const D=RT.dis;if(D&&D.map===P.map){for(const z of D.z){if(D.k==='lava'){const p=.5+.5*Math.sin(gt*4+z.x);cx.globalAlpha=.35+.15*p;el(z.x,z.y,z.r,z.r*.5,'#ff5a1a');cx.globalAlpha=.5;el(z.x,z.y,z.r*.6,z.r*.3,'#ffb03a');cx.globalAlpha=1}
  else if(D.k==='quake'&&!z.got){cx.strokeStyle='#2a1a0a';cx.lineWidth=4;cx.beginPath();cx.moveTo(z.x-40,z.y-8);cx.lineTo(z.x-12,z.y+4);cx.lineTo(z.x+8,z.y-6);cx.lineTo(z.x+40,z.y+6);cx.stroke();cx.globalAlpha=.5+.5*Math.sin(gt*5);el(z.x,z.y,10,5,'#ffd36a');cx.globalAlpha=1}}
  if(D.k==='flood'){cx.globalAlpha=.12;cx.fillStyle='#3a8aff';const M=MAPS[P.map];cx.fillRect(0,0,M.sz,M.sz);cx.globalAlpha=1}}
 const T=P.tmaps&&P.tmaps[0];if(T&&T.map===P.map&&Math.hypot(P.x-T.x,P.y-T.y)<140){cx.globalAlpha=.3+.2*Math.sin(gt*6);el(T.x,T.y,16,8,'#ffd36a');cx.globalAlpha=1}}
// ================= 10) แผนที่สมบัติ =================
const TQN=(M,x,y)=>{const a=x/M.sz,b=y/M.sz;return(b<.33?'ทางเหนือ':b>.66?'ทางใต้':'กลาง')+(a<.33?'ฝั่งตะวันตก':a>.66?'ฝั่งตะวันออก':'')};
function tmMake(){if(cnt('tmapf')<4)return;ogTake('tmapf',4);const L=MAPS.map((M,i)=>i).filter(i=>{const M=MAPS[i];return M.mobs&&M.mobs.length&&!M.town&&!M.secret&&i!==TWI&&(M.minLv||0)<=PL()});const mi=L[RI(0,L.length-1)],M=MAPS[mi];
 const t={map:mi,x:Math.round(R(.12,.88)*M.sz),y:Math.round(R(.12,.88)*M.sz)};(P.tmaps=P.tmaps||[]).push(t);msg('🗺 ได้แผนที่สมบัติ: '+M.n+' '+TQN(M,t.x,t.y),'#ffd36a');save()}
function tmTick(){const T=P&&P.tmaps&&P.tmaps[0];if(!T||T.map!==P.map||P.dead)return;let d=Math.hypot(P.x-T.x,P.y-T.y);if(d>48&&blocked(T.x,T.y)&&d<120){T.x=Math.round(P.x);T.y=Math.round(P.y);d=0}
 if(d<48){P.tmaps.shift();P.tmK=(P.tmK||0)+1;RT.shk=10;burst(T.x,T.y,'earth',20);chest(T.x,T.y,PL(),1);chest(T.x,T.y,PL(),1);addItem('twmark',10);ban('🗺 ขุดเจอสมบัติ!');news(P.name+' ขุดเจอสมบัติที่'+MAPS[P.map].n);
  if(Math.random()<.03)lgDrop(T.x,T.y,'หีบสมบัติ');if(Math.random()<.2){for(let i=0;i<4;i++){const m=spawnAround(MAPS[P.map].mobs[0][0],80,160);m.agg=1;m.hp=m.mhp=m.mhp*3;m.d=Object.assign({},m.d,{n:'ผู้พิทักษ์สมบัติ'})}msg('ผู้พิทักษ์สมบัติตื่นขึ้น!','#f99')}save()}}
mw('drawFun',function(next,...a){const r=next(...a);try{const T=P.tmaps&&P.tmaps[0];if(T&&T.map===P.map&&!RT.win){const d=Math.hypot(P.x-T.x,P.y-T.y),w=d<100?'🔥 ร้อนมาก!':d<250?'ร้อน':d<500?'อุ่น':'เย็น',an=Math.atan2(T.y-P.y,T.x-P.x);cx.save();cx.font='bold 14px sans-serif';cx.textAlign='center';cx.fillStyle='rgba(0,0,0,.55)';cx.fillRect(W/2-70,H*.16,140,24);cx.fillStyle='#ffd36a';cx.fillText('🗺 '+w+' '+(d<500?'→↗↑↖←↙↓↘'[((Math.round(-an/(Math.PI/4))%8)+8)%8]:''),W/2,H*.16+17);cx.restore()}}catch(e){}return r});
// ================= 6) ข่าวลือ + ค่าหัวรายวัน =================
function btyS(){const d=TODAY();if(!P.bty||P.bty.d!==d){const L=PL(),c=Object.keys(MB).filter(id=>{const m=MB[id];return!m.boss&&!m.mini&&!m.wb&&mapOf(id)>=0&&m.lv>=L-12&&m.lv<=L+5&&(MAPS[mapOf(id)].minLv||0)<=L});const id=c.length?c[RI(0,c.length-1)]:'blob';
 P.bty={d,L:[{k:'kill',m:id,n:80,h:0,ok:0},{k:'king',n:1,h:0,ok:0},{k:'mut',n:2,h:0,ok:0},{k:'tarot',n:250,h:0,ok:0}]}}return P.bty}
function btyAdd(k,m){const B=btyS();for(const q of B.L){if(q.ok||q.k!==k)continue;if(k==='kill'&&m&&m.d.id!==q.m)continue;q.h++;if(q.h>=q.n){q.ok=1;const z=PL()*2500;P.z+=z;addItem('twmark',20);facRep(100);ban('📜 ค่าหัวสำเร็จ!');msg('ค่าหัวสำเร็จ: +'+fmt(z)+'z ตราหอคอย +20 ชื่อเสียงฝ่าย +100','#ffd36a');if(q.k==='tarot'){chest(P.x,P.y,PL(),2)}save()}}}
const GOSS=['ได้ยินมาว่า','เพื่อนข้าเล่าว่า','ลือกันทั่วเมืองว่า','คนที่ร้านเหล้าบอกว่า'];
setInterval(()=>{try{if(!P||!P.name||!MAPS[P.map].town||!P.news||!P.news.length||Math.random()<.4)return;const n=P.news[RI(0,Math.min(7,P.news.length-1))],b=(RT.bots&&RT.bots.length)?RT.bots[RI(0,RT.bots.length-1)].n:'ชาวเมือง';msg('💬 '+b+': '+GOSS[RI(0,GOSS.length-1)]+' '+n.s,'#d8d0b0')}catch(e){}},45000);
// ================= hooks =================
mw('kill',function(next,m,...a){const r=next(m,...a);try{if(!m||!m.d)return r;
 swOn(P.eq.w);if(m.dr&&RT.dr){const D=RT.dr;if(D.b.vamp)P.hp=Math.min(S.maxhp,P.hp+Math.round(S.maxhp*.04*D.b.vamp));if(D.b.frenzy)D.fz=Math.min(20*D.b.frenzy,D.fz+1);if(D.b.boom){fx(m.x,m.y,90,'#ff9a5a',.7);for(const o of RT.mobs)if(o!==m&&!o.dead&&o.dr&&Math.hypot(o.x-m.x,o.y-m.y)<90)hurt(o,Math.round(S.atk*1.2*D.b.boom+S.matk*.8*D.b.boom),'#ff9a5a',0,1)}}
 if(!m.sum)ecoKill(m);if(m.mut){chest(m.x,m.y,m.lv,1);if(IT['c_'+m.d.id]&&Math.random()<.08)dropLoot('c_'+m.d.id,m.x,m.y);btyAdd('mut')}
 if(m.king){P.kingK=(P.kingK||0)+1;chest(m.x,m.y,m.lv,2);chest(m.x,m.y,m.lv,1);addItem('twmark',15);facRep(80);btyAdd('king');RT.flash=.2;ban('👑 โค่นราชาสำเร็จ!');news(P.name+' โค่น'+m.d.n)}
 if(m.agent){facRep(40);msg('จัดการสายลับได้ ชื่อเสียงฝ่าย +40',FAC[P.fac?P.fac.s:'royal'].c)}
 if(!m.dr&&!m.tw){btyAdd('kill',m);if(tarotK())btyAdd('tarot');facRep(m.d.boss?50:1)}
 if(m.d.boss&&!m.sum&&!m.tw&&!m.dr)news(P.name+' ล้ม '+m.d.n);
 if(!m.sum&&!m.d.boss&&m.lv>=30&&Math.random()<.006)dropLoot('tmapf',m.x,m.y)}catch(e){console.error(e)}return r});
mw('hurt',function(next,m,d,c,big,nk){try{if(!RT._lgp&&m&&!m.dead&&d>0){const rw=rwOn().map(w=>w[3]).filter(Boolean);
 if(m.dr&&RT.dr){const B=RT.dr.b;if(B.double&&Math.random()<.2*B.double)d*=2;if(B.frenzy)d=Math.round(d*(1+RT.dr.fz*.02));if(B.exec&&!m.d.boss&&m.hp-d<m.mhp*.2)d=Math.max(d,m.hp);if(B.chill&&Math.random()<.12*B.chill)inflictM(m,'freeze');if(B.burn&&Math.random()<.25*B.burn)inflictM(m,'burn');
  if(B.split&&Math.random()<.25){const o=RT.mobs.find(o=>o!==m&&!o.dead&&o.dr&&Math.hypot(o.x-m.x,o.y-m.y)<200);if(o){RT._lgp=1;try{hurt(o,Math.round(d*.5),'#c8a0ff',0,1)}finally{RT._lgp=0}}}}
 if(rw.length&&gt>(RT.rwT||0)&&Math.random()<.15){RT.rwT=gt+.6;const k=rw[RI(0,rw.length-1)];RT._lgp=1;try{const near=r=>RT.mobs.filter(o=>o!==m&&!o.dead&&Math.hypot(o.x-m.x,o.y-m.y)<r);
  if(k==='burn'||k==='freeze')inflictM(m,k);else if(k==='holy'){if(m.d.boss||m.d.mini)d=Math.round(d*1.8);fx(m.x,m.y,50,'#fff2a0',.6)}else if(k==='clone'){hurt(m,Math.round(d*.6),'#c0a0ff',0,1)}
  else if(k==='meteor'){fx(m.x,m.y,110,'#ff9a3a',.9);for(const o of near(110))hurt(o,Math.round(d*1.2),'#ff9a3a',0,1)}else if(k==='chain'){for(const o of near(200).slice(0,3))hurt(o,Math.round(d*.5),'#bfe0ff',0,1)}}finally{RT._lgp=0}}}}catch(e){RT._lgp=0}return next(m,d,c,big,nk)});
mw('enterMap',function(next,...a){const r=next(...a);try{if(RT.dis&&RT.dis.map!==P.map){RT.dis=null;calc()}if(RT.dr&&P.map!==TWI)drEnd('ออกจากฝัน')}catch(e){}return r});
mw('die',function(next,...a){const r=next(...a);try{if(P.dead&&RT.dr)drEnd('ล้มในฝัน')}catch(e){}return r});
// สายลับฝ่ายตรงข้าม
function agentTick(){if(!P.fac||!fieldOK()||P.dead)return;if(!RT.agNext){RT.agNext=gt+R(180,300);return}if(gt<RT.agNext)return;RT.agNext=gt+R(300,420);
 const H=Object.keys(MB).filter(id=>{const d=MB[id];return(String(d.spr||'').startsWith('h_')||String(d.spr||'').startsWith('g_'))&&!d.boss&&!d.mini}).sort((a,b)=>Math.abs(MB[a].lv-PL())-Math.abs(MB[b].lv-PL())).slice(0,6);if(!H.length)return;
 const en=P.fac.s==='royal'?'shadow':'royal';for(let i=0;i<3;i++){const m=spawnAround(H[RI(0,H.length-1)],260,400);m.agent=1;m.agg=1;m.hx=null;m.d=Object.assign({},m.d,{n:'สายลับ'+FAC[en].n});m.hp=m.mhp=Math.round(m.mhp*2.5);m.atk=Math.round(m.atk*1.3)}msg('⚔ สายลับ'+FAC[en].n+'บุกมา!',FAC[en].c)}
setInterval(()=>{try{if(!P||!P.name||!RT.mobs)return;drTick();kingTick();disTick();tmTick();agentTick();if(tarotK()==='death'&&RT.nemNext&&RT.nemNext-gt>150)RT.nemNext-=60}catch(e){console.error(e)}},500);
// ================= UI: กระดานค่าหัว (หน้าภารกิจ) =================
{const _q=WIN.q;WIN.q=()=>{const T=[['q','ภารกิจ'],['bty','ค่าหัว'],['news','ข่าว'],['tarot','ไพ่'],['fac','ฝ่าย'],['tm','สมบัติ'],['rw','รูน']],tb=T.some(t=>t[0]===RT.tab)?RT.tab:'q',H=tabs(T,tb);
 if(tb==='q'){const r=_q();return Array.isArray(r)?[r[0],H+r[1]]:r}
 if(tb==='bty'){const B=btyS();return['📜 ค่าหัววันนี้',H+'<p class="sub">รีเซ็ตทุกวัน · สำเร็จได้ zeny, ตราหอคอย และชื่อเสียงฝ่าย</p>'+B.L.map(q=>row((q.ok?'✓ ':'')+({kill:'ล่า '+(MB[q.m]||{}).n+' (แมพ '+((MAPS[mapOf(q.m)]||{}).n||'-')+')',king:'โค่นราชามอน',mut:'ล่าตัวกลายพันธุ์',tarot:'ทำภารกิจไพ่วันนี้ (ล่ามอน)'}[q.k]),Math.min(q.h,q.n)+'/'+q.n,'')).join('')]}
 if(tb==='news')return['💬 ข่าวลือ',H+'<p class="sub">เรื่องที่คนในเมืองพูดถึง (ส่วนใหญ่เป็นเรื่องของเจ้า)</p>'+((P.news||[]).map(n=>row(n.s,new Date(n.t).toLocaleString('th-TH'),'')).join('')||'<p class="sub">ยังไม่มีใครพูดถึงเจ้า</p>')];
 if(tb==='tarot'){const k=tarotK();return['🔮 ไพ่ทาโรต์',H+(k?`<h4>ไพ่วันนี้: ${TAROT[k][0]}</h4><p class="sub">${TAROT[k][1]}<br>ภารกิจไพ่: ล่ามอน 250 ตัวในวันนี้ รับหีบใหญ่ (ดูแท็บค่าหัว)</p>`:'<p class="sub">จั่วได้วันละ 1 ใบ ได้พรหรือคำสาปทั้งวัน</p><p><button data-a="tarot">🔮 จั่วไพ่</button></p>')+'<p class="sub">'+Object.values(TAROT).map(t=>t[0]+': '+t[1]).join('<br>')+'</p>']}
 if(tb==='fac'){const F=P.fac;let h=H+'<p class="sub">เลือกข้างได้ทีละฝ่าย ชื่อเสียงได้จากการล่ามอน ค่าหัว ราชามอน และสายลับฝ่ายตรงข้ามที่บุกมาในแมพ · เปลี่ยนฝ่ายแล้วชื่อเสียงเริ่มใหม่</p>';
  if(F){const r=facRank();h+=`<h4 style="color:${FAC[F.s].c}">${FAC[F.s].n} · ${FRANK[r][1]}</h4><p class="sub">ชื่อเสียง ${fmt(F.rep)}${r<4?' / '+fmt(FRANK[r+1][0]):''} · โบนัส: ${Object.entries(FAC[F.s].b(r)).map(([k,v])=>(TRN[k]||k)+' +'+v).join(' · ')||'-'}</p>`}
  for(const s in FAC)if(!F||F.s!==s)h+=row(`<b style="color:${FAC[s].c}">${FAC[s].n}</b>`,'ต่อยศ: '+Object.entries(FAC[s].b(1)).map(([k,v])=>(TRN[k]||k)+' +'+v).join(' · ')+' · ยศสูงสุดได้ฉายา '+FAC[s].t,`<button data-a="facj" data-v="${s}">${F?'ย้ายฝ่าย':'เข้าร่วม'}</button>`);return['⚔ สองฝ่าย',h]}
 if(tb==='tm'){const L=P.tmaps||[];return['🗺 แผนที่สมบัติ',H+`<p class="sub">เศษแผนที่ ${cnt('tmapf')}/4 (ดรอปจากมอน Lv30+) · ขุดแล้ว ${P.tmK||0} ครั้ง<br>ไปที่แมพในแผนที่ จะมีเข็มบอก ร้อน/อุ่น/เย็น และลูกศรบนจอ เดินไปถึงจุดแล้วขุดเอง</p><p><button data-a="tmk" ${cnt('tmapf')>=4?'':'disabled'}>รวมเศษเป็นแผนที่</button></p>`+L.map((t,i)=>row((i===0?'▶ ':'')+MAPS[t.map].n,TQN(MAPS[t.map],t.x,t.y)+(i?' (ขุดหลังแผ่นแรก)':''),'')).join('')]}
 if(tb==='rw'){const on=rwOn();return['ᚱ ศิลาจารึกรูน',H+'<p class="sub">ใส่การ์ดเรียงตามธาตุของมอนเจ้าของการ์ด ลงในของชิ้นเดียวกันให้ตรงลำดับและจำนวนรูพอดี จะปลด Runeword</p>'+RW.map(w=>row(`<b style="color:${on.includes(w)?'#ffd36a':'#bbb'}">${on.includes(w)?'✓ ':''}${w[0]}</b>`,w[1].map(e=>ELN[e]||e).join(' → ')+' · '+Object.entries(w[2]).map(([k,v])=>(TRN[k]||k)+' +'+v).join(' · ')+(w[3]?' · ✦ '+RWP[w[3]]:''),'')).join('')]}
 return _q()}}
{const _w=WIN.tower;WIN.tower=()=>{if(RT.tab!=='dream')return(()=>{const r=_w();if(Array.isArray(r)&&r[1].includes('class="tabs"'))r[1]=r[1].replace('</div>',`<button data-a="tab" data-v="dream">ห้วงฝัน</button></div>`);return r})();
 const r0=_w();let T='';if(Array.isArray(r0)){const mm=r0[1].match(/<div class="tabs">[\s\S]*?<\/div>/);T=mm?mm[0].replace(/ class="on"/g,'').replace('</div>','<button data-a="tab" data-v="dream" class="on">ห้วงฝัน</button></div>'):''}
 const e=P.eq.w,sw=e&&e.snm?`<p class="sub">🗡 อาวุธวิญญาณ "${e.snm}" ขั้น ${swTier(e)} · ฆ่าไป ${fmt(e.sk)} ตัว${swTier(e)<5?' (ขั้นถัดไป '+fmt(SWT[swTier(e)])+')':''}</p>`:`<p class="sub">🗡 อาวุธที่ถืออยู่ฆ่าครบ 100 ตัวจะมีวิญญาณสิง แล้วแรงขึ้นทุกขั้น (${fmt((e&&e.sk)||0)}/100)</p>`;
 return['🌙 ห้วงฝัน',T+`<p class="sub">ดันเจี้ยนสุ่มแบบเริ่มจากศูนย์ ผ่านแต่ละห้องได้เลือกพร 1 ใน 3 อย่าง (ซ้อนได้) ยิ่งลึกยิ่งโหด ทุก 5 ห้องเจอฝันร้าย ล้มหรือตื่นเมื่อไหร่ก็รับตราหอคอยตามจำนวนห้อง ห้อง 20+ มีลุ้นอาวุธตำนาน<br>สถิติสูงสุด <b>${P.drBest||0}</b> ห้อง</p><p><button data-a="drs">🌙 เข้าห้วงฝัน</button></p>`+sw]}}
mw('act',function(next,a,v){
 if(a==='drs'){drStart();return}if(a==='drp'){const D=RT.dr;if(D&&D.st==='pick'&&D.off&&D.off.includes(v)){D.b[v]=(D.b[v]||0)+1;D.off=null;hideWin(true);calc();setTimeout(drRoom,300)}return}
 if(a==='drq'){hideWin(true);drEnd('ตื่นเอง');return}
 if(a==='tarot'){tarotDraw();refresh();return}if(a==='tmk'){tmMake();refresh();return}
 if(a==='facj'){if(!FAC[v])return;P.fac={s:v,rep:0};ban('เข้าร่วม'+FAC[v].n);news(P.name+' เข้าร่วม'+FAC[v].n);calc();save();refresh();return}
 return next(a,v)});
